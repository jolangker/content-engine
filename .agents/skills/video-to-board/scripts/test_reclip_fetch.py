"""Offline unit tests for reclip_fetch.py (self-hosted ReClip API client)."""
from __future__ import annotations

import io
import json
import os
from pathlib import Path
import sys
import tempfile
import unittest
import urllib.error
from unittest.mock import patch

_THIS_DIR = Path(__file__).resolve().parent
if str(_THIS_DIR) not in sys.path:
    sys.path.insert(0, str(_THIS_DIR))

import reclip_fetch  # noqa: E402
import env_loader  # noqa: E402


class _FakeHTTPResponse:
    def __init__(
        self,
        body: bytes | str | dict,
        *,
        status: int = 200,
        headers: dict[str, str] | None = None,
    ):
        if isinstance(body, dict):
            raw = json.dumps(body).encode('utf-8')
        elif isinstance(body, str):
            raw = body.encode('utf-8')
        else:
            raw = body
        self._buf = io.BytesIO(raw)
        self.status = status
        self.headers = headers or {}

    def read(self, size: int = -1) -> bytes:
        return self._buf.read(size)

    def __enter__(self):
        return self

    def __exit__(self, *args):
        return False


class ReClipFetchTests(unittest.TestCase):
    def setUp(self):
        env_loader.clear_cache()
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)

    def tearDown(self):
        env_loader.clear_cache()

    def test_load_config_from_dotenv_and_doppler_layering(self):
        (self.root / '.env').write_text(
            'RECLIP_BASE_URL="https://reclip.example.com/"\n'
            'RECLIP_API_KEY="local-secret-token"\n',
            encoding='utf-8',
        )
        with patch.dict(os.environ, {'DOPPLER_TOKEN': ''}, clear=False):
            cfg, report = reclip_fetch.load_config(self.root)

        self.assertIsNotNone(cfg)
        assert cfg is not None
        self.assertEqual(cfg.base_url, 'https://reclip.example.com')
        self.assertEqual(cfg.api_key, 'local-secret-token')
        self.assertTrue(report['configured'])
        self.assertTrue(report['api_key_configured'])
        self.assertNotIn('local-secret-token', json.dumps(report))

        # Doppler overrides .env per key
        def fake_doppler(req, timeout=15):
            return _FakeHTTPResponse({
                'RECLIP_BASE_URL': 'https://reclip.jolt.website/',
                'RECLIP_API_KEY': 'doppler-live-key',
            })

        with patch.dict(os.environ, {'DOPPLER_TOKEN': 'dp.st.prd.fake'}, clear=False):
            cfg2, report2 = reclip_fetch.load_config(self.root, opener=fake_doppler)

        self.assertIsNotNone(cfg2)
        assert cfg2 is not None
        self.assertEqual(cfg2.base_url, 'https://reclip.jolt.website')
        self.assertEqual(cfg2.api_key, 'doppler-live-key')
        self.assertEqual(report2['env_source'], 'doppler+dotenv')
        self.assertNotIn('doppler-live-key', json.dumps(report2))

    def test_load_config_rejects_placeholders_and_bad_scheme(self):
        (self.root / '.env').write_text(
            'RECLIP_BASE_URL="https://your-reclip-host"\n'
            'RECLIP_API_KEY="<bearer_token>"\n',
            encoding='utf-8',
        )
        with patch.dict(os.environ, {'DOPPLER_TOKEN': ''}, clear=False):
            cfg, report = reclip_fetch.load_config(self.root)

        self.assertIsNone(cfg)
        self.assertFalse(report['configured'])
        self.assertEqual(report['missing_keys'], ['RECLIP_BASE_URL', 'RECLIP_API_KEY'])

        (self.root / '.env').write_text(
            'RECLIP_BASE_URL="ftp://reclip.example.com"\n'
            'RECLIP_API_KEY="valid-key"\n',
            encoding='utf-8',
        )
        with patch.dict(os.environ, {'DOPPLER_TOKEN': ''}, clear=False):
            with self.assertRaises(reclip_fetch.ReClipError):
                reclip_fetch.load_config(self.root)

    def test_filename_sanitization_and_content_disposition_parsing(self):
        self.assertEqual(
            reclip_fetch.extract_filename_from_content_disposition(
                'attachment; filename="fallback.mp4"; filename*=UTF-8\'\'My%20Clip%20%231.mp4'
            ),
            'My Clip #1.mp4',
        )
        self.assertEqual(
            reclip_fetch.extract_filename_from_content_disposition('attachment; filename="demo.mp4"'),
            'demo.mp4',
        )
        # Path traversal & illegal characters stripped
        self.assertEqual(
            reclip_fetch.sanitize_filename('../../evil:clip*?.mp4'),
            'evil clip .mp4'.replace(' .mp4', '.mp4'),
        )
        self.assertEqual(
            reclip_fetch.sanitize_filename('no-extension-title', default_ext='.mp3'),
            'no-extension-title.mp3',
        )

    def test_select_format_id_respects_max_height(self):
        formats = [
            {'id': '299', 'label': '1080p', 'height': 1080},
            {'id': '298', 'label': '720p', 'height': 720},
            {'id': '135', 'label': '480p', 'height': 480},
        ]
        self.assertEqual(reclip_fetch.select_format_id(formats, 1080), '299')
        self.assertEqual(reclip_fetch.select_format_id(formats, 900), '298')
        # When all formats exceed cap, picks smallest available
        self.assertEqual(reclip_fetch.select_format_id(formats, 360), '135')
        self.assertIsNone(reclip_fetch.select_format_id([], 1080))

    def test_ping_treats_404_as_authenticated_and_401_as_failure(self):
        cfg = reclip_fetch.ReClipConfig(base_url='https://reclip.jolt.website', api_key='secret-token-xyz')

        def opener_404(req, timeout=15):
            self.assertEqual(req.get_header('Authorization'), 'Bearer secret-token-xyz')
            raise urllib.error.HTTPError(
                req.full_url, 404, 'Not Found', {}, io.BytesIO(b'{"error":"Job not found"}')
            )

        res_ok = reclip_fetch.ReClipClient(cfg, opener=opener_404).ping()
        self.assertTrue(res_ok['ok'])
        self.assertEqual(res_ok['status'], 404)

        def opener_401(req, timeout=15):
            raise urllib.error.HTTPError(
                req.full_url, 401, 'Unauthorized', {}, io.BytesIO(b'{"error":"Unauthorized"}')
            )

        res_bad = reclip_fetch.ReClipClient(cfg, opener=opener_401).ping()
        self.assertFalse(res_bad['ok'])
        self.assertEqual(res_bad['status'], 401)
        self.assertNotIn('secret-token-xyz', json.dumps(res_bad))

    def test_full_fetch_url_flow_with_polling_and_collision_handling(self):
        cfg = reclip_fetch.ReClipConfig(base_url='https://reclip.jolt.website', api_key='top-secret-key')
        calls: list[tuple[str, str, dict | None]] = []
        status_polls = [
            {'status': 'downloading', 'filename': None, 'error': None},
            {'status': 'done', 'filename': 'Creator Clip.mp4', 'error': None},
        ]
        clock = {'t': 0.0}

        def fake_sleep(dt: float):
            clock['t'] += dt

        def fake_opener(req, timeout=60):
            self.assertEqual(req.get_header('Authorization'), 'Bearer top-secret-key')
            body = json.loads(req.data.decode('utf-8')) if req.data else None
            path = req.full_url.removeprefix(cfg.base_url)
            calls.append((req.get_method(), path, body))

            if path == '/api/info':
                return _FakeHTTPResponse({
                    'title': 'Creator Clip: Part 1?',
                    'thumbnail': 'https://img.example/thumb.jpg',
                    'duration': 42,
                    'uploader': 'DemoCreator',
                    'formats': [
                        {'id': '2160', 'label': '2160p', 'height': 2160},
                        {'id': '1080', 'label': '1080p', 'height': 1080},
                        {'id': '720', 'label': '720p', 'height': 720},
                    ],
                })
            if path == '/api/download':
                return _FakeHTTPResponse({'job_id': 'job1234567'})
            if path == '/api/status/job1234567':
                return _FakeHTTPResponse(status_polls.pop(0))
            if path == '/api/file/job1234567':
                return _FakeHTTPResponse(
                    b'FAKE_MP4_BINARY_CONTENT',
                    headers={'Content-Disposition': 'attachment; filename="Creator Clip.mp4"'},
                )
            raise AssertionError(f'Unexpected request: {req.get_method()} {path}')

        out_dir = self.root / 'references' / 'demo-creator'
        out_dir.mkdir(parents=True, exist_ok=True)
        # Pre-create same filename to verify collision suffix (-2) when overwrite=False
        (out_dir / 'Creator Clip.mp4').write_bytes(b'EXISTING')

        client = reclip_fetch.ReClipClient(
            cfg,
            opener=fake_opener,
            sleep_fn=fake_sleep,
            monotonic_fn=lambda: clock['t'],
        )
        result = client.fetch_url(
            'https://youtu.be/dQw4w9WgXcQ',
            out_dir,
            max_height=1080,
            poll_interval=1.5,
        )

        self.assertTrue(result['ok'])
        self.assertEqual(result['job_id'], 'job1234567')
        self.assertEqual(result['format_id'], '1080')
        self.assertEqual(result['filename'], 'Creator Clip-2.mp4')
        self.assertEqual(result['bytes'], len(b'FAKE_MP4_BINARY_CONTENT'))
        self.assertEqual((out_dir / 'Creator Clip-2.mp4').read_bytes(), b'FAKE_MP4_BINARY_CONTENT')
        self.assertEqual((out_dir / 'Creator Clip.mp4').read_bytes(), b'EXISTING')
        self.assertEqual(calls[1][2], {
            'url': 'https://youtu.be/dQw4w9WgXcQ',
            'format': 'video',
            'format_id': '1080',
            'title': 'Creator Clip: Part 1?',
        })

    def test_error_handling_401_job_error_and_timeout_never_leak_key(self):
        cfg = reclip_fetch.ReClipConfig(base_url='https://reclip.jolt.website', api_key='SUPER_SECRET_RECLIP_KEY')

        def opener_401(req, timeout=60):
            raise urllib.error.HTTPError(
                req.full_url, 401, 'Unauthorized', {}, io.BytesIO(b'{"error":"Invalid API key"}')
            )

        client_401 = reclip_fetch.ReClipClient(cfg, opener=opener_401)
        with self.assertRaises(reclip_fetch.ReClipError) as ctx:
            client_401.get_info('https://youtu.be/abc')
        self.assertEqual(ctx.exception.status, 401)
        self.assertNotIn('SUPER_SECRET_RECLIP_KEY', str(ctx.exception))

        def opener_job_error(req, timeout=60):
            return _FakeHTTPResponse({'status': 'error', 'filename': None, 'error': 'Sign in to confirm age'})

        client_err = reclip_fetch.ReClipClient(cfg, opener=opener_job_error)
        with self.assertRaises(reclip_fetch.ReClipError) as ctx2:
            client_err.wait_for_job('job-fail')
        self.assertIn('Sign in to confirm age', str(ctx2.exception))

        clock = {'t': 0.0}

        def opener_stuck(req, timeout=60):
            return _FakeHTTPResponse({'status': 'downloading', 'filename': None, 'error': None})

        client_timeout = reclip_fetch.ReClipClient(
            cfg,
            opener=opener_stuck,
            sleep_fn=lambda dt: clock.__setitem__('t', clock['t'] + dt),
            monotonic_fn=lambda: clock['t'],
        )
        with self.assertRaises(reclip_fetch.ReClipError) as ctx3:
            client_timeout.wait_for_job('job-slow', poll_interval=1.0, timeout=3.0)
        self.assertIn('timed out', str(ctx3.exception))

    def test_cli_download_playlist_with_max_items_and_manifest(self):
        (self.root / '.env').write_text(
            'RECLIP_BASE_URL="https://reclip.jolt.website"\n'
            'RECLIP_API_KEY="cli-secret-token"\n',
            encoding='utf-8',
        )
        job_counter = {'n': 0}

        def fake_opener(req, timeout=60):
            path = req.full_url.removeprefix('https://reclip.jolt.website')
            if path == '/api/playlist':
                return _FakeHTTPResponse({
                    'urls': [
                        'https://youtu.be/clip1',
                        'https://youtu.be/clip2',
                        'https://youtu.be/clip3',
                    ]
                })
            if path == '/api/download':
                job_counter['n'] += 1
                return _FakeHTTPResponse({'job_id': f'job-{job_counter["n"]}'})
            if path.startswith('/api/status/job-'):
                jid = path.rsplit('/', 1)[-1]
                return _FakeHTTPResponse({'status': 'done', 'filename': f'{jid}.mp4', 'error': None})
            if path.startswith('/api/file/job-'):
                return _FakeHTTPResponse(b'MP4DATA')
            raise AssertionError(f'Unexpected path: {path}')

        stdout = io.StringIO()
        manifest = self.root / 'references' / 'creator' / '_analysis' / 'reclip_manifest.json'
        with (
            patch.dict(os.environ, {'DOPPLER_TOKEN': ''}, clear=False),
            patch('sys.stdout', stdout),
        ):
            code = reclip_fetch.main(
                [
                    '--root', str(self.root),
                    'download',
                    'https://youtube.com/playlist?list=PL123',
                    '--playlist',
                    '--max-items', '2',
                    '--no-info',
                    '--out', 'references/creator',
                    '--manifest', str(manifest),
                    '--json',
                ],
                opener=fake_opener,
            )

        self.assertEqual(code, 0)
        parsed = json.loads(stdout.getvalue())
        self.assertEqual(parsed['requested_count'], 2)
        self.assertEqual(parsed['downloaded_count'], 2)
        self.assertEqual(parsed['failed_count'], 0)
        self.assertTrue((self.root / 'references' / 'creator' / 'job-1.mp4').is_file())
        self.assertTrue((self.root / 'references' / 'creator' / 'job-2.mp4').is_file())
        self.assertTrue(manifest.is_file())
        self.assertNotIn('cli-secret-token', stdout.getvalue())


if __name__ == '__main__':
    unittest.main()
