"""Offline unit tests for .agents/scripts/colab_runner.py (no network or live Colab calls)."""
from __future__ import annotations

import io
import json
import os
from pathlib import Path
import stat
import subprocess
import sys
import tarfile
import tempfile
import unittest
from unittest import mock

_SCRIPTS_DIR = Path(__file__).resolve().parent
if str(_SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(_SCRIPTS_DIR))
import colab_runner  # noqa: E402
import env_loader  # noqa: E402


class FakeBackend:
    """In-memory mock ColabBackend for testing sync, bootstrap, retry, and teardown."""

    def __init__(
        self,
        *,
        initial_sessions: dict[str, dict[str, str]] | None = None,
        remote_manifest: dict[str, dict[str, object]] | None = None,
        fail_first_run_with: tuple[int, str] | None = None,
        fail_run_with: tuple[int, str] | None = None,
        pull_files: dict[str, bytes] | None = None,
    ):
        self.sessions = dict(initial_sessions or {})
        self.remote_manifest = dict(remote_manifest or {})
        self.fail_first_run_with = fail_first_run_with
        self.fail_run_with = fail_run_with
        self.pull_files = dict(pull_files or {})
        self.created_calls: list[tuple[str, str, str | None]] = []
        self.stopped_calls: list[str] = []
        self.ssh_commands: list[str] = []
        self.uploaded_tars: list[bytes] = []
        self.exec_attempts = 0

    def list_sessions(self) -> dict[str, dict[str, str]]:
        return dict(self.sessions)

    def create_session(self, session: str, *, tier: str, gpu: str | None) -> str:
        self.created_calls.append((session, tier, gpu))
        self.sessions[session] = {
            'endpoint': f'ep-{session}',
            'hardware': gpu or 'CPU',
            'shape': 'High-RAM',
            'variant': 'GPU' if gpu else 'DEFAULT',
        }
        return f'Created {session}'

    def stop_session(self, session: str) -> str:
        self.stopped_calls.append(session)
        self.sessions.pop(session, None)
        return f'Stopped {session}'

    def ssh_run(
        self,
        session: str,
        shell_cmd: str,
        *,
        input_bytes: bytes | None = None,
        binary_stdout: bool = False,
        stream: bool = False,
        timeout: int | None = None,
    ) -> subprocess.CompletedProcess:
        self.ssh_commands.append(shell_cmd)

        # 1. Remote manifest probe
        if colab_runner.MANIFEST_FILENAME in shell_cmd and 'cat' in shell_cmd:
            return subprocess.CompletedProcess(
                args=['colab'],
                returncode=0,
                stdout=json.dumps(self.remote_manifest),
                stderr='',
            )

        # 2. Incremental tar upload
        if input_bytes is not None and 'tar -xzf -' in shell_cmd:
            self.uploaded_tars.append(input_bytes)
            with tarfile.open(fileobj=io.BytesIO(input_bytes), mode='r:gz') as tf:
                try:
                    mf = tf.extractfile(colab_runner.MANIFEST_FILENAME)
                    if mf is not None:
                        self.remote_manifest = json.loads(mf.read().decode('utf-8'))
                except KeyError:
                    pass
            return subprocess.CompletedProcess(args=['colab'], returncode=0, stdout=b'', stderr=b'')

        # 3. Output tar pull
        if binary_stdout and 'tar -czf -' in shell_cmd:
            buf = io.BytesIO()
            with tarfile.open(fileobj=buf, mode='w:gz') as tf:
                for rel, raw in self.pull_files.items():
                    info = tarfile.TarInfo(name=rel)
                    info.size = len(raw)
                    tf.addfile(info, io.BytesIO(raw))
            return subprocess.CompletedProcess(
                args=['colab'],
                returncode=0,
                stdout=buf.getvalue(),
                stderr=b'',
            )

        # 4. Bootstrap command
        if '[ce-bootstrap]' in shell_cmd:
            return subprocess.CompletedProcess(args=['colab'], returncode=0, stdout='bootstrapped', stderr='')

        # 5. Actual job execution
        self.exec_attempts += 1
        if self.fail_first_run_with and self.exec_attempts == 1:
            rc, msg = self.fail_first_run_with
            return subprocess.CompletedProcess(args=['colab'], returncode=rc, stdout='', stderr=msg)
        if self.fail_run_with:
            rc, msg = self.fail_run_with
            return subprocess.CompletedProcess(args=['colab'], returncode=rc, stdout='', stderr=msg)
        return subprocess.CompletedProcess(args=['colab'], returncode=0, stdout='ok', stderr='')


class ColabRunnerTests(unittest.TestCase):
    def setUp(self) -> None:
        env_loader.clear_cache()
        self._tmp = tempfile.TemporaryDirectory()
        self.root = Path(self._tmp.name)
        (self.root / 'AGENTS.md').write_text('# test root\n', encoding='utf-8')
        self.state_dir = self.root / '.test_state'
        self._orig_env = dict(os.environ)
        for key in (
            'DOPPLER_TOKEN',
            'DOPPLER_PROJECT',
            'DOPPLER_CONFIG',
            'COLAB_OFFLOAD',
            'COLAB_DEFAULT_GPU',
            'COLAB_IDLE_TIMEOUT_MINUTES',
            'COLAB_DISABLE_REAPER',
        ):
            os.environ.pop(key, None)
        os.environ['COLAB_DISABLE_REAPER'] = '1'

    def tearDown(self) -> None:
        os.environ.clear()
        os.environ.update(self._orig_env)
        env_loader.clear_cache()
        self._tmp.cleanup()

    def test_resolve_config_unconfigured_and_placeholders(self) -> None:
        (self.root / '.env').write_text(
            'COLAB_REFRESH_TOKEN=your-colab-refresh-token\nCOLAB_IDLE_TIMEOUT_MINUTES=15\n',
            encoding='utf-8',
        )
        with mock.patch.object(colab_runner, '_colab_config_dir', return_value=self.root / 'no-colab-cfg'):
            cfg = colab_runner.resolve_config(self.root)
        self.assertEqual(cfg.auth_mode, 'unconfigured')
        self.assertIsNone(cfg.refresh_token)
        self.assertEqual(cfg.idle_minutes, 15)
        self.assertEqual(cfg.offload_mode, 'auto')

    def test_resolve_config_from_dotenv_refresh_token_and_offload_override(self) -> None:
        (self.root / '.env').write_text(
            'COLAB_REFRESH_TOKEN=1//fake-refresh-token\nCOLAB_DEFAULT_GPU=l4\n',
            encoding='utf-8',
        )
        os.environ['COLAB_OFFLOAD'] = 'off'
        cfg = colab_runner.resolve_config(self.root)
        self.assertEqual(cfg.auth_mode, 'adc_hydrated')
        self.assertEqual(cfg.refresh_token, '1//fake-refresh-token')
        self.assertEqual(cfg.default_gpu, 'L4')
        self.assertEqual(cfg.offload_mode, 'off')

    def test_resolve_config_from_oauth_json(self) -> None:
        token_blob = json.dumps(
            {
                'refresh_token': '1//from-json',
                'client_id': 'custom-cid',
                'client_secret': 'custom-csec',
            }
        )
        (self.root / '.env').write_text(f"COLAB_OAUTH_TOKEN_JSON='{token_blob}'\n", encoding='utf-8')
        cfg = colab_runner.resolve_config(self.root)
        self.assertEqual(cfg.auth_mode, 'adc_hydrated')
        self.assertEqual(cfg.refresh_token, '1//from-json')
        self.assertEqual(cfg.client_id, 'custom-cid')
        self.assertEqual(cfg.client_secret, 'custom-csec')

    def test_colab_auth_env_hydrates_0600_adc_file_and_cleans_up(self) -> None:
        (self.root / '.env').write_text('COLAB_REFRESH_TOKEN=1//secret-refresh\n', encoding='utf-8')
        cfg = colab_runner.resolve_config(self.root)
        captured_path: Path | None = None
        with colab_runner.colab_auth_env(cfg) as (flags, child_env):
            self.assertEqual(flags, ['--auth', 'adc'])
            captured_path = Path(child_env['GOOGLE_APPLICATION_CREDENTIALS'])
            self.assertTrue(captured_path.is_file())
            mode = stat.S_IMODE(captured_path.stat().st_mode)
            self.assertEqual(mode, 0o600)
            data = json.loads(captured_path.read_text(encoding='utf-8'))
            self.assertEqual(data['type'], 'authorized_user')
            self.assertEqual(data['refresh_token'], '1//secret-refresh')
            self.assertIn('https://www.googleapis.com/auth/colaboratory', data['scopes'])
        assert captured_path is not None
        self.assertFalse(captured_path.exists())

    def test_smart_session_routing_and_gpu_reuse(self) -> None:
        # 2D HyperFrames defaults to CPU when no GPU session is alive.
        self.assertEqual(
            colab_runner.choose_session_plan(
                workload='hyperframes',
                requested_gpu=None,
                requested_tier=None,
                default_gpu='T4',
                active_sessions={},
                webgl=False,
            ),
            ('ce-cpu', 'cpu', None),
        )
        # If ce-gpu is already running, 2D HyperFrames piggybacks on ce-gpu.
        self.assertEqual(
            colab_runner.choose_session_plan(
                workload='hyperframes',
                requested_gpu=None,
                requested_tier=None,
                default_gpu='T4',
                active_sessions={'ce-gpu': {'hardware': 'T4'}},
                webgl=False,
            ),
            ('ce-gpu', 'gpu', 'T4'),
        )
        # WebGL HyperFrames and Blender require GPU.
        self.assertEqual(
            colab_runner.choose_session_plan(
                workload='hyperframes',
                requested_gpu=None,
                requested_tier=None,
                default_gpu='T4',
                active_sessions={},
                webgl=True,
            ),
            ('ce-gpu', 'gpu', 'T4'),
        )
        self.assertEqual(
            colab_runner.choose_session_plan(
                workload='blender',
                requested_gpu='a100',
                requested_tier=None,
                default_gpu='T4',
                active_sessions={},
            ),
            ('ce-gpu', 'gpu', 'A100'),
        )

    def test_parse_sessions_output(self) -> None:
        sample = (
            '[ce-gpu] m-s-abc123 | Hardware: T4 | Shape: High-RAM | Variant: GPU\n'
            '[ce-cpu] m-s-def456 | Hardware: CPU | Shape: High-RAM | Variant: DEFAULT\n'
            '[?] m-s-orphan | Hardware: T4 | Shape: Standard | Variant: GPU\n'
        )
        parsed = colab_runner.parse_sessions_output(sample)
        self.assertEqual(set(parsed.keys()), {'ce-gpu', 'ce-cpu'})
        self.assertEqual(parsed['ce-gpu']['hardware'], 'T4')
        self.assertEqual(parsed['ce-cpu']['hardware'], 'CPU')
        orphans = colab_runner.parse_orphaned_sessions(sample)
        self.assertEqual(len(orphans), 1)
        self.assertEqual(orphans[0]['endpoint'], 'm-s-orphan')
        self.assertEqual(colab_runner.parse_ccu_balance('Current balance: 0.00 compute units\n'), 0.0)
        self.assertEqual(colab_runner.parse_ccu_balance('Current balance: 98.50 compute units\n'), 98.5)

    def test_manifest_excludes_secrets_and_diffs_incrementally(self) -> None:
        ep = self.root / 'productions' / 'demo'
        (ep / 'video').mkdir(parents=True)
        (ep / 'video' / 'index.html').write_text('<h1>v1</h1>', encoding='utf-8')
        (ep / 'video' / 'audio.mp3').write_bytes(b'audio-bytes')
        # Secret files that must NEVER enter the manifest.
        (ep / '.env').write_text('ELEVENLABS_API_KEY=secret\n', encoding='utf-8')
        (ep / 'private.pem').write_text('SECRET KEY', encoding='utf-8')
        (ep / 'id_ed25519').write_text('SSH KEY', encoding='utf-8')
        (ep / 'video' / 'node_modules').mkdir()
        (ep / 'video' / 'node_modules' / 'pkg.js').write_text('ignored', encoding='utf-8')

        m1 = colab_runner.build_local_manifest(self.root, [Path('productions/demo')])
        self.assertEqual(
            sorted(m1.keys()),
            ['productions/demo/video/audio.mp3', 'productions/demo/video/index.html'],
        )

        # Modify only index.html -> audio.mp3 must be skipped as unchanged.
        (ep / 'video' / 'index.html').write_text('<h1>v2</h1>', encoding='utf-8')
        m2 = colab_runner.build_local_manifest(self.root, [Path('productions/demo')])
        changed, unchanged, removed = colab_runner.diff_manifests(m2, m1)
        self.assertEqual(changed, ['productions/demo/video/index.html'])
        self.assertEqual(unchanged, ['productions/demo/video/audio.mp3'])
        self.assertEqual(removed, [])

    def test_safe_extract_tar_rejects_path_traversal(self) -> None:
        buf = io.BytesIO()
        with tarfile.open(fileobj=buf, mode='w:gz') as tf:
            data = b'evil'
            info = tarfile.TarInfo(name='../escape.txt')
            info.size = len(data)
            tf.addfile(info, io.BytesIO(data))
        with self.assertRaises(colab_runner.ColabRunnerError):
            colab_runner.safe_extract_tar_bytes(buf.getvalue(), self.root)

    def test_detect_webgl_project(self) -> None:
        vid = self.root / 'productions' / 'ep1' / 'video'
        vid.mkdir(parents=True)
        (vid / 'index.html').write_text('<div>2d scene</div>', encoding='utf-8')
        self.assertFalse(colab_runner.detect_webgl_project(vid))
        (vid / 'scene.js').write_text('const r = new THREE.WebGLRenderer();', encoding='utf-8')
        self.assertTrue(colab_runner.detect_webgl_project(vid))

    def test_run_offload_job_incremental_sync_and_pull(self) -> None:
        (self.root / '.env').write_text('COLAB_REFRESH_TOKEN=1//tok\n', encoding='utf-8')
        ep = self.root / 'productions' / 'ep-a'
        (ep / 'video').mkdir(parents=True)
        (ep / 'video' / 'index.html').write_text('<div>hello</div>', encoding='utf-8')
        (ep / 'video' / 'bg.mp3').write_bytes(b'1234567890')

        fake = FakeBackend(
            pull_files={'productions/ep-a/exports/ep-a.mp4': b'rendered-mp4-bytes'},
        )
        state = colab_runner.StateManager(self.state_dir)

        res1 = colab_runner.run_offload_job(
            root=self.root,
            workload='hyperframes',
            scope='prod-ep-a',
            remote_cmd='hyperframes render',
            sync_paths=[Path('productions/ep-a')],
            pull_paths=['productions/ep-a/exports'],
            exclude_paths=['productions/ep-a/exports'],
            backend_factory=lambda _cfg: fake,
            state_manager=state,
            stream_output=False,
        )
        self.assertEqual(res1['status'], 'ok')
        self.assertEqual(res1['session'], 'ce-cpu')
        self.assertEqual(res1['sync']['uploaded_files'], 2)
        self.assertEqual(res1['sync']['skipped_unchanged'], 0)
        self.assertEqual(
            (self.root / 'productions/ep-a/exports/ep-a.mp4').read_bytes(),
            b'rendered-mp4-bytes',
        )

        # Second revision in warm session: only index.html changes -> bg.mp3 skipped, exports/ excluded!
        (ep / 'video' / 'index.html').write_text('<div>hello v2</div>', encoding='utf-8')
        res2 = colab_runner.run_offload_job(
            root=self.root,
            workload='hyperframes',
            scope='prod-ep-a',
            remote_cmd='hyperframes render',
            sync_paths=[Path('productions/ep-a')],
            pull_paths=['productions/ep-a/exports'],
            exclude_paths=['productions/ep-a/exports'],
            backend_factory=lambda _cfg: fake,
            state_manager=state,
            stream_output=False,
        )
        self.assertEqual(res2['status'], 'ok')
        self.assertFalse(res2['session_created'])
        self.assertEqual(res2['sync']['uploaded_files'], 1)
        self.assertEqual(res2['sync']['skipped_unchanged'], 1)

    def test_run_offload_job_retries_once_on_disconnect(self) -> None:
        (self.root / '.env').write_text('COLAB_REFRESH_TOKEN=1//tok\n', encoding='utf-8')
        (self.root / 'productions' / 'ep-b').mkdir(parents=True)
        (self.root / 'productions' / 'ep-b' / 'scene.blend').write_bytes(b'BLEND')

        fake = FakeBackend(
            fail_first_run_with=(255, 'ssh: Connection closed by remote host'),
            pull_files={'productions/ep-b/out.png': b'PNGDATA'},
        )
        state = colab_runner.StateManager(self.state_dir)

        res = colab_runner.run_offload_job(
            root=self.root,
            workload='blender',
            scope='blender-ep-b',
            remote_cmd='blender -b productions/ep-b/scene.blend -f 1',
            sync_paths=[Path('productions/ep-b')],
            pull_paths=['productions/ep-b/out.png'],
            backend_factory=lambda _cfg: fake,
            state_manager=state,
            stream_output=False,
            teardown=True,
        )
        self.assertEqual(res['status'], 'ok')
        self.assertEqual(res['attempt'], 2)
        self.assertEqual(len(fake.created_calls), 2)
        self.assertIn('ce-gpu', fake.stopped_calls)

    def test_smart_fallback_blocks_blender_but_allows_hyperframes_2d(self) -> None:
        # Unconfigured Colab credentials:
        with mock.patch.object(colab_runner, '_colab_config_dir', return_value=self.root / 'empty-cfg'):
            # Blender must fail-fast (blocked) to protect 3.8GB local VM.
            res_bl = colab_runner.run_offload_job(
                root=self.root,
                workload='blender',
                scope='blender-test',
                remote_cmd='blender --version',
                sync_paths=[],
                pull_paths=[],
                local_cmd=[sys.executable, '-c', 'print("should-not-run")'],
                state_manager=colab_runner.StateManager(self.state_dir),
            )
            self.assertEqual(res_bl['status'], 'blocked')
            self.assertEqual(res_bl['reason'], 'not_configured')

            # HyperFrames 2D falls back locally with warning unless --strict-remote.
            res_hf = colab_runner.run_offload_job(
                root=self.root,
                workload='hyperframes',
                scope='prod-2d',
                remote_cmd='hyperframes render',
                sync_paths=[],
                pull_paths=[],
                local_cmd=[sys.executable, '-c', 'pass'],
                state_manager=colab_runner.StateManager(self.state_dir),
            )
            self.assertEqual(res_hf['status'], 'ok')
            self.assertEqual(res_hf['execution_mode'], 'local_fallback')

            # HyperFrames WebGL or --strict-remote must block instead of falling back.
            res_webgl = colab_runner.run_offload_job(
                root=self.root,
                workload='hyperframes',
                scope='prod-3d',
                remote_cmd='hyperframes render',
                sync_paths=[],
                pull_paths=[],
                local_cmd=[sys.executable, '-c', 'pass'],
                webgl=True,
                state_manager=colab_runner.StateManager(self.state_dir),
            )
            self.assertEqual(res_webgl['status'], 'blocked')

    def test_force_local_flag_bypasses_colab(self) -> None:
        (self.root / '.env').write_text('COLAB_REFRESH_TOKEN=1//tok\n', encoding='utf-8')
        res = colab_runner.run_offload_job(
            root=self.root,
            workload='ffmpeg',
            scope='prod-ff',
            remote_cmd='ffmpeg -version',
            sync_paths=[],
            pull_paths=[],
            local_cmd=[sys.executable, '-c', 'pass'],
            force_local=True,
            state_manager=colab_runner.StateManager(self.state_dir),
        )
        self.assertEqual(res['status'], 'ok')
        self.assertEqual(res['execution_mode'], 'local')

    def test_build_oauth_request_uses_pkce_and_colab_auth_uri(self) -> None:
        url, verifier = colab_runner.build_oauth_request(colab_runner.DEFAULT_COLAB_CLIENT_ID)
        self.assertTrue(url.startswith('https://accounts.google.com/o/oauth2/auth?'))
        self.assertIn('code_challenge=', url)
        self.assertIn('code_challenge_method=S256', url)
        self.assertIn('token_usage=remote', url)
        self.assertIn('state=', url)
        self.assertGreaterEqual(len(verifier), 43)

    def test_cache_dir_defaults_outside_repo_when_env_unset(self) -> None:
        os.environ.pop('COLAB_RUNNER_STATE_DIR', None)
        cache_dir = colab_runner._cache_dir()
        self.assertEqual(cache_dir, Path.home() / '.cache' / 'content-engine-colab')

    def test_upsert_dotenv_key_preserves_existing_keys_and_0600_mode(self) -> None:
        env_path = self.root / '.env'
        env_path.write_text('ELEVENLABS_API_KEY=abc\nCOLAB_REFRESH_TOKEN=old\n', encoding='utf-8')
        colab_runner.upsert_dotenv_key(env_path, 'COLAB_REFRESH_TOKEN', 'new-tok')
        text = env_path.read_text(encoding='utf-8')
        self.assertIn('ELEVENLABS_API_KEY=abc', text)
        self.assertIn('COLAB_REFRESH_TOKEN=new-tok', text)
        self.assertNotIn('=old', text)
        self.assertEqual(stat.S_IMODE(env_path.stat().st_mode), 0o600)

    def test_cli_parser_supports_flags_after_slug_with_and_without_dashdash(self) -> None:
        parser = colab_runner.build_parser()

        # Exact documented pattern: flags after <slug>, `--` before remote command.
        a1 = parser.parse_args([
            'hyperframes', 'my-ep',
            '--board', 'budidaya-di-halaman',
            '--pull', 'productions/my-ep/video/verification/proof.mp4',
            '--webgl', '--gpu', 'T4',
            '--', 'render', '--fps', '24', '--gpu', '--output', 'verification/proof.mp4',
        ])
        self.assertEqual(a1.slug, 'my-ep')
        self.assertEqual(a1.board, 'budidaya-di-halaman')
        self.assertEqual(a1.pull, ['productions/my-ep/video/verification/proof.mp4'])
        self.assertTrue(a1.webgl)
        self.assertEqual(a1.gpu, 'T4')
        self.assertEqual(a1.command, ['render', '--fps', '24', '--gpu', '--output', 'verification/proof.mp4'])

        # Without `--`: flags after <slug> still belong to colab_runner, remote command starts at `render`.
        a2 = parser.parse_args([
            'hyperframes', 'my-ep',
            '--board=budidaya-di-halaman',
            '--pull', 'productions/my-ep/video/verification/proof.mp4',
            'render', '--fps', '24', '--quality', 'draft', '--output', 'verification/proof.mp4',
        ])
        self.assertEqual(a2.slug, 'my-ep')
        self.assertEqual(a2.board, 'budidaya-di-halaman')
        self.assertEqual(a2.pull, ['productions/my-ep/video/verification/proof.mp4'])
        self.assertEqual(a2.command, ['render', '--fps', '24', '--quality', 'draft', '--output', 'verification/proof.mp4'])

        # Flags before <slug> and top-level --root still work.
        a3 = parser.parse_args([
            '--root', '/tmp/ws',
            'hyperframes', '--board', 'b1', 'my-ep', '--', 'render', '--help',
        ])
        self.assertEqual(a3.root, Path('/tmp/ws'))
        self.assertEqual(a3.board, 'b1')
        self.assertEqual(a3.slug, 'my-ep')
        self.assertEqual(a3.command, ['render', '--help'])

        # rea-video without `--` keeps `--out` and `--gpu` instead of swallowing them into command.
        a4 = parser.parse_args([
            'rea-video', 'references/clip.mp4', '--out', 'references/_analysis', '--gpu', 'L4',
        ])
        self.assertEqual(a4.target, 'references/clip.mp4')
        self.assertEqual(a4.out, 'references/_analysis')
        self.assertEqual(a4.gpu, 'L4')
        self.assertEqual(a4.command, [])

        # blender / align / ffmpeg / run with flags after positional.
        a5 = parser.parse_args(['blender', 'my-ep', '--gpu', 'L4', '--', '-b', 'scene.blend', '-a'])
        self.assertEqual(a5.slug, 'my-ep')
        self.assertEqual(a5.gpu, 'L4')
        self.assertEqual(a5.command, ['-b', 'scene.blend', '-a'])

        a6 = parser.parse_args(['blender', 'my-ep', '--gpu', 'L4', '-b', 'scene.blend', '-a'])
        self.assertEqual(a6.gpu, 'L4')
        self.assertEqual(a6.command, ['-b', 'scene.blend', '-a'])

        a7 = parser.parse_args(['ffmpeg', 'my-ep', '--pull', 'productions/my-ep/exports/out.mp4', '--', '-y', '-i', 'in.mp4'])
        self.assertEqual(a7.pull, ['productions/my-ep/exports/out.mp4'])
        self.assertEqual(a7.command, ['-y', '-i', 'in.mp4'])

        a8 = parser.parse_args(['run', '--scope', 's1', '--sync', 'a', '--', 'echo', '--foo'])
        self.assertEqual(a8.scope, 's1')
        self.assertEqual(a8.sync, ['a'])
        self.assertEqual(a8.command, ['echo', '--foo'])

        # Unknown runner flag before `--` must still fail argparse cleanly.
        with mock.patch('sys.stderr', new=io.StringIO()):
            with self.assertRaises(SystemExit) as ctx:
                parser.parse_args(['hyperframes', 'my-ep', '--typo-flag', '--', 'render'])
        self.assertEqual(ctx.exception.code, 2)

    def test_preset_hyperframes_parses_flags_and_auto_pulls_explicit_output(self) -> None:
        (self.root / 'productions' / 'ep-z' / 'video').mkdir(parents=True)
        (self.root / 'boards' / 'b-z').mkdir(parents=True)
        parser = colab_runner.build_parser()
        args = parser.parse_args([
            'hyperframes', 'ep-z',
            '--board', 'b-z',
            'render', '--fps', '24', '--quality', 'draft', '--output', 'verification/proof.mp4',
        ])
        captured: dict[str, object] = {}

        def _fake_offload(**kwargs: object) -> dict[str, object]:
            captured.update(kwargs)
            return {'status': 'ok', 'returncode': 0}

        with mock.patch.object(colab_runner, 'run_offload_job', side_effect=_fake_offload):
            res = colab_runner._preset_hyperframes(args, self.root)

        self.assertEqual(res['status'], 'ok')
        self.assertIn(Path('boards/b-z'), captured['sync_paths'])
        self.assertIn('productions/ep-z/video/verification/proof.mp4', captured['pull_paths'])
        self.assertIn(
            'hyperframes render --fps 24 --quality draft --output verification/proof.mp4',
            str(captured['remote_cmd']),
        )

    def test_preset_blender_auto_syncs_internal_blender_kit(self) -> None:
        (self.root / 'productions' / 'ep-3d').mkdir(parents=True)
        kit_rel = Path('.agents/skills/shortform-production/scripts/blender_kit')
        (self.root / kit_rel).mkdir(parents=True)
        parser = colab_runner.build_parser()
        args = parser.parse_args([
            'blender', 'ep-3d', '--gpu', 'T4', '--',
            '-b', '--factory-startup', '-P', 'productions/ep-3d/build.py',
        ])
        captured: dict[str, object] = {}

        def _fake_offload(**kwargs: object) -> dict[str, object]:
            captured.update(kwargs)
            return {'status': 'ok', 'returncode': 0}

        with mock.patch.object(colab_runner, 'run_offload_job', side_effect=_fake_offload):
            res = colab_runner._preset_blender(args, self.root)

        self.assertEqual(res['status'], 'ok')
        self.assertIn(Path('productions/ep-3d'), captured['sync_paths'])
        self.assertIn(kit_rel, captured['sync_paths'])


if __name__ == '__main__':
    unittest.main()
