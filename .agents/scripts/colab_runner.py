#!/usr/bin/env python3
"""Unified Google Colab compute offload runner for content-engine.

Wraps Google's official `google-colab-cli` (`colab`) to offload heavy workloads
(HyperFrames render/snapshot/WebGL, Blender 5.2 LTS, rea-video OCR/ASR,
align_narration ML, heavy FFmpeg, and Playwright DOM checks) onto Google AI Pro
Colab runtimes while keeping secrets, editorial state, and API calls local.

Design guarantees:
- Pure Python standard library (shells out to the installed `colab` CLI).
- Headless OAuth2 token hydration from Doppler (primary) with per-key fallback
  to root `.env` via `env_loader.py` (never prints tokens or client secrets).
- Warm shared sessions (`ce-cpu`, `ce-gpu`) with smart routing, active GPU
  reuse, per-job workspace isolation (`/content/ce/<scope>/`), file locks,
  and idle auto-teardown to conserve monthly Compute Units (CCU).
- Modular on-demand tool bootstrapping in `/content/.ce-tools/` (no interactive
  `colab drivemount`, zero secrets sent to Colab).
- Scoped incremental file sync via SHA-256 manifest diff + streaming `tar` over
  `colab ssh` with secret-file exclusion and path-traversal protection.
- 1x automatic retry on runtime disconnect + smart fallback policy (fail-fast
  for GPU/heavy tasks to avoid OOM on low-RAM VMs; warned local fallback for
  medium CPU tasks unless `--strict-remote` is set).
"""
from __future__ import annotations

import argparse
import base64
from contextlib import contextmanager
from dataclasses import dataclass
from datetime import datetime, timezone
import fcntl
import hashlib
import io
import json
import os
from pathlib import Path
import re
import secrets
import shlex
import shutil
import subprocess
import sys
import tarfile
import tempfile
import time
from typing import Iterator, Sequence
import urllib.error
import urllib.parse
import urllib.request


_REPO_SCRIPTS = Path(__file__).resolve().parent.parent / 'skills' / 'shortform-production' / 'scripts'
if str(_REPO_SCRIPTS) not in sys.path:
    sys.path.insert(0, str(_REPO_SCRIPTS))
import env_loader  # noqa: E402


# Official public OAuth client bundled in google-colab-cli (Cloud SDK desktop client).
DEFAULT_COLAB_CLIENT_ID = (
    '764086051850-6qr4p6gpi6hn506pt8ejuq83di341hur.apps.googleusercontent.com'
)
DEFAULT_COLAB_CLIENT_SECRET = 'd-FL95Q19q7MQmFpd7hHD0Ty'
OAUTH_AUTH_URL = 'https://accounts.google.com/o/oauth2/auth'
OAUTH_TOKEN_URL = 'https://oauth2.googleapis.com/token'
REMOTE_REDIRECT_URI = 'https://sdk.cloud.google.com/applicationdefaultauthcode.html'
COLAB_PUBLIC_SCOPES = (
    'openid',
    'https://www.googleapis.com/auth/userinfo.profile',
    'https://www.googleapis.com/auth/userinfo.email',
    'https://www.googleapis.com/auth/cloud-platform',
    'https://www.googleapis.com/auth/colaboratory',
    'https://www.googleapis.com/auth/drive.file',
)
USER_AGENT = 'content-engine/1.0'

PLACEHOLDER_VALUES = {
    '',
    'your-colab-refresh-token',
    'your-colab-oauth-token-json',
    'your-colab-client-id',
    'your-colab-client-secret',
}

SESSION_CPU = 'ce-cpu'
SESSION_GPU = 'ce-gpu'
SUPPORTED_GPUS = ('T4', 'L4', 'G4', 'A100', 'H100')
SINGLE_SHAPE_GPUS = {'L4'}
DEFAULT_GPU = 'T4'
DEFAULT_IDLE_MINUTES = 12
BLENDER_VERSION = '5.2.5'
BLENDER_SERIES = 'Blender5.2'
REMOTE_TOOLS_ROOT = '/content/.ce-tools'
REMOTE_WORK_ROOT = '/content/ce'
MANIFEST_FILENAME = '.ce_manifest.json'

# Files and directories that must NEVER be uploaded to Colab.
SYNC_EXCLUDED_DIRS = {
    '.git',
    '.hg',
    '.svn',
    'node_modules',
    '__pycache__',
    '.venv',
    'venv',
    '.mypy_cache',
    '.pytest_cache',
    '.ruff_cache',
    '.colab_cache',
}
SYNC_EXCLUDED_FILES = {
    '.DS_Store',
    'Thumbs.db',
    'desktop.ini',
    '.env',
    'token.json',
    'sessions.json',
}
SYNC_SECRET_PATTERNS = (
    re.compile(r'^\.env(\..+)?$', re.IGNORECASE),
    re.compile(r'^id_(ed25519|ecdsa|rsa)(\.pub)?$', re.IGNORECASE),
    re.compile(r'.*\.(pem|key|p12|pfx)$', re.IGNORECASE),
    re.compile(r'^credentials.*\.json$', re.IGNORECASE),
)

DISCONNECT_MARKERS = (
    'connection closed',
    'connection reset',
    'broken pipe',
    'websocket',
    'runtime disconnected',
    'session not found',
    'not found in local state',
    'no active session',
    '502 bad gateway',
    '503 service unavailable',
    '504 gateway timeout',
    'timed out',
    'kex_exchange_identification',
    'ssh_exchange_identification',
)

QUOTA_MARKERS = (
    'cannot connect to gpu backend',
    'usage limit',
    'compute units',
    'too many sessions',
    'toomanyassignmentserror',
    'quota',
    'resource exhausted',
)

WEBGL_HINT_PATTERNS = (
    re.compile(r'\bthree\b', re.IGNORECASE),
    re.compile(r'webgl', re.IGNORECASE),
    re.compile(r'THREE\.WebGLRenderer'),
    re.compile(r'@react-three/fiber'),
)


@dataclass(frozen=True)
class WorkloadSpec:
    name: str
    default_tier: str  # 'cpu' or 'gpu'
    bootstraps: tuple[str, ...]
    allow_local_fallback: bool
    description: str


WORKLOAD_SPECS: dict[str, WorkloadSpec] = {
    'hyperframes': WorkloadSpec(
        name='hyperframes',
        default_tier='cpu',
        bootstraps=('hyperframes',),
        allow_local_fallback=True,
        description='HyperFrames video render / snapshot (auto-upgrades to GPU for WebGL/Three.js)',
    ),
    'blender': WorkloadSpec(
        name='blender',
        default_tier='gpu',
        bootstraps=('blender',),
        allow_local_fallback=False,
        description='Headless Blender 5.2 LTS 3D rendering, baking, or playblasts',
    ),
    'rea-video': WorkloadSpec(
        name='rea-video',
        default_tier='gpu',
        bootstraps=('rea-video',),
        allow_local_fallback=False,
        description='Reference video decomposition via rea-video[ocr,asr] (Whisper + OCR)',
    ),
    'align': WorkloadSpec(
        name='align',
        default_tier='gpu',
        bootstraps=('align',),
        allow_local_fallback=True,
        description='ML forced narration alignment (faster-whisper / Wav2Vec2 CTC)',
    ),
    'ffmpeg': WorkloadSpec(
        name='ffmpeg',
        default_tier='cpu',
        bootstraps=(),
        allow_local_fallback=True,
        description='Heavy FFmpeg transcoding, filtering, or media compositing',
    ),
    'dom-lint': WorkloadSpec(
        name='dom-lint',
        default_tier='cpu',
        bootstraps=('playwright',),
        allow_local_fallback=True,
        description='Headless Playwright DOM lint / frame capture',
    ),
    'custom': WorkloadSpec(
        name='custom',
        default_tier='cpu',
        bootstraps=(),
        allow_local_fallback=False,
        description='Arbitrary remote command executed inside scoped Colab workspace',
    ),
}


@dataclass(frozen=True)
class ColabConfig:
    auth_mode: str  # 'adc_hydrated' | 'oauth2_local' | 'unconfigured'
    refresh_token: str | None
    client_id: str
    client_secret: str
    token_uri: str
    offload_mode: str  # 'auto' | 'off'
    default_gpu: str
    idle_minutes: int
    env_source: str
    high_mem_mode: str = 'auto'  # 'auto' | 'on' | 'off'
    doppler_error: str | None = None


class ColabRunnerError(RuntimeError):
    def __init__(self, message: str, *, kind: str = 'error', returncode: int = 1):
        super().__init__(message)
        self.kind = kind
        self.returncode = returncode


def _utc_now() -> datetime:
    return datetime.now(timezone.utc)


def _utc_iso() -> str:
    return _utc_now().isoformat()


def _cache_dir() -> Path:
    raw = os.environ.get('COLAB_RUNNER_STATE_DIR', '').strip()
    base = Path(raw).expanduser() if raw else (Path.home() / '.cache' / 'content-engine-colab')
    base.mkdir(parents=True, exist_ok=True)
    return base


def _colab_config_dir() -> Path:
    path = Path.home() / '.config' / 'colab-cli'
    path.mkdir(parents=True, exist_ok=True)
    return path


def _clean_secret(env: dict[str, str], key: str) -> str:
    val = env.get(key, '').strip()
    if val.lower() in PLACEHOLDER_VALUES:
        return ''
    return val


def _parse_int(value: str | None, default: int, *, minimum: int = 1, maximum: int = 240) -> int:
    if not value:
        return default
    try:
        parsed = int(value.strip())
    except ValueError:
        return default
    return max(minimum, min(maximum, parsed))


def normalize_gpu(gpu: str | None) -> str | None:
    if not gpu:
        return None
    cleaned = gpu.strip().upper()
    if cleaned in {'NONE', 'CPU', 'OFF'}:
        return None
    if cleaned not in SUPPORTED_GPUS:
        raise ValueError(
            f'Unsupported GPU accelerator {gpu!r}. Supported: {", ".join(SUPPORTED_GPUS)}'
        )
    return cleaned


def resolve_config(root: Path, *, opener=None) -> ColabConfig:
    env, meta = env_loader.load_env(root, opener=opener)

    # Offload toggle can be overridden in the current shell for quick opt-out.
    shell_toggle = os.environ.get('COLAB_OFFLOAD', '').strip().lower()
    env_toggle = env.get('COLAB_OFFLOAD', '').strip().lower()
    raw_toggle = shell_toggle or env_toggle or 'auto'
    offload_mode = 'off' if raw_toggle in {'0', 'false', 'off', 'no', 'local', 'disabled'} else 'auto'

    raw_gpu = (
        os.environ.get('COLAB_DEFAULT_GPU', '').strip()
        or env.get('COLAB_DEFAULT_GPU', '').strip()
        or DEFAULT_GPU
    )
    default_gpu = normalize_gpu(raw_gpu) or DEFAULT_GPU
    idle_minutes = _parse_int(
        os.environ.get('COLAB_IDLE_TIMEOUT_MINUTES') or env.get('COLAB_IDLE_TIMEOUT_MINUTES'),
        DEFAULT_IDLE_MINUTES,
    )

    client_id = _clean_secret(env, 'COLAB_CLIENT_ID') or DEFAULT_COLAB_CLIENT_ID
    client_secret = _clean_secret(env, 'COLAB_CLIENT_SECRET') or DEFAULT_COLAB_CLIENT_SECRET
    token_uri = OAUTH_TOKEN_URL
    refresh_token = _clean_secret(env, 'COLAB_REFRESH_TOKEN') or None

    raw_token_json = _clean_secret(env, 'COLAB_OAUTH_TOKEN_JSON')
    if raw_token_json and not refresh_token:
        try:
            parsed = json.loads(raw_token_json)
        except json.JSONDecodeError as exc:
            raise ValueError(f'Invalid COLAB_OAUTH_TOKEN_JSON in Doppler/.env: {exc}') from None
        if not isinstance(parsed, dict):
            raise ValueError('COLAB_OAUTH_TOKEN_JSON must be a JSON object')
        refresh_token = str(parsed.get('refresh_token', '')).strip() or None
        if parsed.get('client_id'):
            client_id = str(parsed['client_id']).strip()
        if parsed.get('client_secret'):
            client_secret = str(parsed['client_secret']).strip()
        if parsed.get('token_uri'):
            token_uri = str(parsed['token_uri']).strip()

    legacy_token_path = _colab_config_dir() / 'token.json'
    if refresh_token:
        auth_mode = 'adc_hydrated'
    elif legacy_token_path.is_file():
        auth_mode = 'oauth2_local'
    else:
        auth_mode = 'unconfigured'

    raw_hm = (
        os.environ.get('COLAB_HIGH_MEM', '').strip().lower()
        or env.get('COLAB_HIGH_MEM', '').strip().lower()
        or 'auto'
    )
    if raw_hm in {'1', 'true', 'on', 'yes'}:
        high_mem_mode = 'on'
    elif raw_hm in {'0', 'false', 'off', 'no'}:
        high_mem_mode = 'off'
    else:
        high_mem_mode = 'auto'

    return ColabConfig(
        auth_mode=auth_mode,
        refresh_token=refresh_token,
        client_id=client_id,
        client_secret=client_secret,
        token_uri=token_uri,
        offload_mode=offload_mode,
        default_gpu=default_gpu,
        idle_minutes=idle_minutes,
        env_source=str(meta.get('source', 'none')),
        high_mem_mode=high_mem_mode,
        doppler_error=meta.get('doppler_error') if isinstance(meta.get('doppler_error'), str) else None,
    )


def find_colab_binary() -> str | None:
    override = os.environ.get('COLAB_CLI_BIN', '').strip()
    if override:
        return override if Path(override).exists() or shutil.which(override) else None
    found = shutil.which('colab')
    if found:
        return found
    candidate = Path.home() / '.local' / 'bin' / 'colab'
    if candidate.is_file() and os.access(candidate, os.X_OK):
        return str(candidate)
    return None


def ensure_ssh_key(key_path: Path | None = None) -> Path:
    """Ensure an Ed25519 SSH keypair exists for `colab ssh`."""
    target = key_path or (_colab_config_dir() / 'id_ed25519')
    pub = target.with_suffix('.pub')
    if target.is_file() and pub.is_file():
        try:
            os.chmod(target, 0o600)
        except OSError:
            pass
        return target
    target.parent.mkdir(parents=True, exist_ok=True)
    if target.exists() and not pub.exists():
        # Derive public key from existing private key.
        res = subprocess.run(
            ['ssh-keygen', '-y', '-f', str(target)],
            capture_output=True,
            text=True,
            check=False,
        )
        if res.returncode == 0 and res.stdout.strip():
            pub.write_text(res.stdout.strip() + '\n', encoding='utf-8')
            return target
    if target.exists():
        target.unlink()
    if pub.exists():
        pub.unlink()
    res = subprocess.run(
        ['ssh-keygen', '-t', 'ed25519', '-N', '', '-C', 'content-engine-colab', '-f', str(target)],
        capture_output=True,
        text=True,
        check=False,
    )
    if res.returncode != 0:
        raise ColabRunnerError(
            f'Failed to generate Ed25519 SSH key at {target}: {res.stderr.strip() or res.stdout.strip()}'
        )
    os.chmod(target, 0o600)
    return target


@contextmanager
def colab_auth_env(config: ColabConfig) -> Iterator[tuple[list[str], dict[str, str]]]:
    """Yield `(global_colab_flags, subprocess_env)` with ephemeral 0600 ADC hydration.

    When `COLAB_REFRESH_TOKEN` / `COLAB_OAUTH_TOKEN_JSON` is configured, writes an
    ephemeral `authorized_user` credentials file (mode 0600), sets
    `GOOGLE_APPLICATION_CREDENTIALS`, and invokes `colab --auth adc` so Linux
    D-Bus/SecretService keyring is bypassed cleanly and no plaintext token remains
    on disk after the process exits.
    """
    env = dict(os.environ)
    env.setdefault('TERM', 'dumb')
    env['NO_COLOR'] = '1'
    env['CLICOLOR'] = '0'

    if config.auth_mode == 'adc_hydrated' and config.refresh_token:
        payload = {
            'type': 'authorized_user',
            'client_id': config.client_id,
            'client_secret': config.client_secret,
            'refresh_token': config.refresh_token,
            'token_uri': config.token_uri,
            'scopes': list(COLAB_PUBLIC_SCOPES),
        }
        fd, tmp_name = tempfile.mkstemp(prefix='ce-colab-adc-', suffix='.json')
        tmp_path = Path(tmp_name)
        try:
            os.chmod(tmp_path, 0o600)
            with os.fdopen(fd, 'w', encoding='utf-8') as handle:
                json.dump(payload, handle)
            env['GOOGLE_APPLICATION_CREDENTIALS'] = str(tmp_path)
            yield ['--auth', 'adc'], env
        finally:
            try:
                tmp_path.unlink(missing_ok=True)
            except OSError:
                pass
        return

    if config.auth_mode == 'oauth2_local':
        yield ['--auth', 'oauth2'], env
        return

    raise ColabRunnerError(
        'Google Colab credentials are not configured in Doppler or .env. '
        'Run `python3 .agents/scripts/colab_runner.py auth` once to obtain COLAB_REFRESH_TOKEN.',
        kind='not_configured',
    )


class StateManager:
    """File-locked local state for warm sessions, bootstrap markers, and idle leases."""

    def __init__(self, state_dir: Path | None = None):
        self.state_dir = state_dir or _cache_dir()
        self.state_dir.mkdir(parents=True, exist_ok=True)
        self.state_path = self.state_dir / 'state.json'
        self._meta_lock = self.state_dir / 'state.lock'

    @contextmanager
    def _locked_state(self) -> Iterator[dict[str, object]]:
        with open(self._meta_lock, 'a+', encoding='utf-8') as lock_file:
            fcntl.flock(lock_file.fileno(), fcntl.LOCK_EX)
            try:
                data: dict[str, object]
                if self.state_path.is_file():
                    try:
                        parsed = json.loads(self.state_path.read_text(encoding='utf-8'))
                        data = parsed if isinstance(parsed, dict) else {}
                    except json.JSONDecodeError:
                        data = {}
                else:
                    data = {}
                data.setdefault('sessions', {})
                yield data
                tmp = self.state_path.with_suffix('.tmp')
                tmp.write_text(json.dumps(data, indent=2, sort_keys=True) + '\n', encoding='utf-8')
                os.replace(tmp, self.state_path)
            finally:
                fcntl.flock(lock_file.fileno(), fcntl.LOCK_UN)

    def snapshot(self) -> dict[str, object]:
        if not self.state_path.is_file():
            return {'sessions': {}}
        try:
            parsed = json.loads(self.state_path.read_text(encoding='utf-8'))
            return parsed if isinstance(parsed, dict) else {'sessions': {}}
        except json.JSONDecodeError:
            return {'sessions': {}}

    def record_session_up(
        self,
        session: str,
        *,
        tier: str,
        gpu: str | None,
        idle_minutes: int,
    ) -> None:
        now = _utc_iso()
        with self._locked_state() as data:
            sessions = data.setdefault('sessions', {})
            assert isinstance(sessions, dict)
            entry = sessions.get(session)
            if not isinstance(entry, dict):
                entry = {'created_at': now, 'bootstrapped': [], 'active_jobs': 0}
            entry.update(
                {
                    'tier': tier,
                    'gpu': gpu,
                    'last_used_at': now,
                    'idle_minutes': idle_minutes,
                }
            )
            sessions[session] = entry

    def mark_bootstrapped(self, session: str, module: str) -> None:
        with self._locked_state() as data:
            sessions = data.setdefault('sessions', {})
            assert isinstance(sessions, dict)
            entry = sessions.setdefault(session, {'created_at': _utc_iso(), 'bootstrapped': [], 'active_jobs': 0})
            assert isinstance(entry, dict)
            mods = list(entry.get('bootstrapped') or [])
            if module not in mods:
                mods.append(module)
            entry['bootstrapped'] = mods
            entry['last_used_at'] = _utc_iso()

    def touch_session(self, session: str, *, idle_minutes: int | None = None) -> None:
        with self._locked_state() as data:
            sessions = data.setdefault('sessions', {})
            assert isinstance(sessions, dict)
            entry = sessions.get(session)
            if isinstance(entry, dict):
                entry['last_used_at'] = _utc_iso()
                if idle_minutes is not None:
                    entry['idle_minutes'] = idle_minutes

    def increment_jobs(self, session: str, delta: int) -> int:
        with self._locked_state() as data:
            sessions = data.setdefault('sessions', {})
            assert isinstance(sessions, dict)
            entry = sessions.setdefault(session, {'created_at': _utc_iso(), 'bootstrapped': [], 'active_jobs': 0})
            assert isinstance(entry, dict)
            count = max(0, int(entry.get('active_jobs', 0)) + delta)
            entry['active_jobs'] = count
            entry['last_used_at'] = _utc_iso()
            return count

    def remove_session(self, session: str) -> None:
        with self._locked_state() as data:
            sessions = data.setdefault('sessions', {})
            assert isinstance(sessions, dict)
            sessions.pop(session, None)

    @contextmanager
    def session_lock(self, session: str) -> Iterator[None]:
        """Serialize concurrent jobs targeting the same shared warm session."""
        lock_path = self.state_dir / f'session-{sanitize_scope(session)}.lock'
        with open(lock_path, 'a+', encoding='utf-8') as lock_file:
            fcntl.flock(lock_file.fileno(), fcntl.LOCK_EX)
            try:
                yield
            finally:
                fcntl.flock(lock_file.fileno(), fcntl.LOCK_UN)


def sanitize_scope(name: str) -> str:
    cleaned = re.sub(r'[^a-zA-Z0-9._-]+', '-', name.strip()).strip('.-')
    return cleaned or 'default'


def is_secret_or_excluded(rel_path: Path) -> bool:
    for part in rel_path.parts:
        if part in SYNC_EXCLUDED_DIRS:
            return True
    filename = rel_path.name
    if filename in SYNC_EXCLUDED_FILES:
        return True
    return any(pat.match(filename) for pat in SYNC_SECRET_PATTERNS)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open('rb') as handle:
        for chunk in iter(lambda: handle.read(1024 * 1024), b''):
            digest.update(chunk)
    return digest.hexdigest()


def _is_under_excluded_prefix(rel_posix: str, excluded_prefixes: Sequence[str]) -> bool:
    for prefix in excluded_prefixes:
        clean = Path(prefix).as_posix().strip('/')
        if not clean:
            continue
        if rel_posix == clean or rel_posix.startswith(clean + '/'):
            return True
    return False


def build_local_manifest(
    root: Path,
    sync_paths: Sequence[Path],
    *,
    exclude_paths: Sequence[str] = (),
) -> dict[str, dict[str, object]]:
    """Build a relative-path SHA-256 manifest for scoped sync paths under `root`."""
    resolved_root = root.resolve()
    manifest: dict[str, dict[str, object]] = {}

    for raw_path in sync_paths:
        target = raw_path if raw_path.is_absolute() else (resolved_root / raw_path)
        target = target.resolve()
        try:
            rel_base = target.relative_to(resolved_root)
        except ValueError as exc:
            raise ValueError(f'Sync path must be inside project root ({resolved_root}): {raw_path}') from exc

        if not target.exists():
            continue

        if target.is_file():
            rel_posix = rel_base.as_posix()
            if not is_secret_or_excluded(rel_base) and not _is_under_excluded_prefix(rel_posix, exclude_paths):
                stat = target.stat()
                manifest[rel_posix] = {
                    'size': stat.st_size,
                    'sha256': sha256_file(target),
                    'mode': stat.st_mode & 0o777,
                }
            continue

        for dirpath, dirnames, filenames in os.walk(target):
            rel_dir = Path(dirpath).relative_to(resolved_root).as_posix()
            kept_dirs = []
            for d in sorted(dirnames):
                if d in SYNC_EXCLUDED_DIRS:
                    continue
                child_rel = d if rel_dir == '.' else f'{rel_dir}/{d}'
                if _is_under_excluded_prefix(child_rel, exclude_paths):
                    continue
                kept_dirs.append(d)
            dirnames[:] = kept_dirs
            for fname in sorted(filenames):
                fpath = Path(dirpath) / fname
                if fpath.is_symlink() or not fpath.is_file():
                    continue
                rel = fpath.relative_to(resolved_root)
                rel_posix = rel.as_posix()
                if is_secret_or_excluded(rel) or _is_under_excluded_prefix(rel_posix, exclude_paths):
                    continue
                stat = fpath.stat()
                manifest[rel_posix] = {
                    'size': stat.st_size,
                    'sha256': sha256_file(fpath),
                    'mode': stat.st_mode & 0o777,
                }
    return manifest


def diff_manifests(
    local_manifest: dict[str, dict[str, object]],
    remote_manifest: dict[str, dict[str, object]],
) -> tuple[list[str], list[str], list[str]]:
    """Return `(changed_or_added, unchanged, removed)` relative paths."""
    changed: list[str] = []
    unchanged: list[str] = []
    for rel, meta in sorted(local_manifest.items()):
        remote_meta = remote_manifest.get(rel)
        if (
            isinstance(remote_meta, dict)
            and remote_meta.get('sha256') == meta.get('sha256')
            and remote_meta.get('size') == meta.get('size')
        ):
            unchanged.append(rel)
        else:
            changed.append(rel)
    removed = sorted(rel for rel in remote_manifest if rel not in local_manifest)
    return changed, unchanged, removed


def create_tar_bytes(root: Path, rel_paths: Sequence[str], *, manifest_json: str | None = None) -> bytes:
    """Create an in-memory gzipped tar archive of `rel_paths` relative to `root`."""
    buf = io.BytesIO()
    with tarfile.open(fileobj=buf, mode='w:gz') as tf:
        for rel in rel_paths:
            full = root / rel
            if full.is_file():
                tf.add(full, arcname=rel, recursive=False)
        if manifest_json is not None:
            raw = manifest_json.encode('utf-8')
            info = tarfile.TarInfo(name=MANIFEST_FILENAME)
            info.size = len(raw)
            info.mode = 0o644
            tf.addfile(info, io.BytesIO(raw))
    return buf.getvalue()


def safe_extract_tar_bytes(tar_bytes: bytes, dest_root: Path) -> list[str]:
    """Safely extract gzipped tar bytes under `dest_root`, rejecting path traversal."""
    if not tar_bytes:
        return []
    resolved_root = dest_root.resolve()
    extracted: list[str] = []
    with tarfile.open(fileobj=io.BytesIO(tar_bytes), mode='r:gz') as tf:
        for member in tf.getmembers():
            member_path = Path(member.name)
            if member_path.is_absolute() or '..' in member_path.parts:
                raise ColabRunnerError(f'Unsafe tar member path rejected: {member.name}')
            if member.issym() or member.islnk():
                continue
            target = (resolved_root / member_path).resolve()
            try:
                target.relative_to(resolved_root)
            except ValueError as exc:
                raise ColabRunnerError(f'Tar member escapes root: {member.name}') from exc
            if member.isdir():
                target.mkdir(parents=True, exist_ok=True)
            elif member.isfile():
                target.parent.mkdir(parents=True, exist_ok=True)
                src = tf.extractfile(member)
                if src is not None:
                    with target.open('wb') as out:
                        shutil.copyfileobj(src, out)
                    extracted.append(member_path.as_posix())
    return extracted


def detect_webgl_project(video_dir: Path) -> bool:
    """Heuristically detect Three.js / WebGL usage inside a HyperFrames `video/` folder."""
    if not video_dir.is_dir():
        return False
    code_exts = {'.html', '.htm', '.js', '.mjs', '.ts', '.tsx', '.jsx', '.json'}
    for dirpath, dirnames, filenames in os.walk(video_dir):
        dirnames[:] = [d for d in dirnames if d not in SYNC_EXCLUDED_DIRS]
        for fname in filenames:
            fpath = Path(dirpath) / fname
            if fpath.suffix.lower() not in code_exts:
                continue
            if fpath.stat().st_size > 1024 * 1024:
                continue
            try:
                text = fpath.read_text(encoding='utf-8', errors='ignore')
            except OSError:
                continue
            if any(pat.search(text) for pat in WEBGL_HINT_PATTERNS):
                return True
    return False


def choose_session_plan(
    *,
    workload: str,
    requested_gpu: str | None,
    requested_tier: str | None,
    default_gpu: str,
    active_sessions: dict[str, dict[str, str]],
    webgl: bool = False,
) -> tuple[str, str, str | None]:
    """Return `(session_name, tier, gpu_or_none)` honoring smart routing & GPU reuse."""
    spec = WORKLOAD_SPECS.get(workload, WORKLOAD_SPECS['custom'])
    explicit_gpu = normalize_gpu(requested_gpu)

    if explicit_gpu:
        return SESSION_GPU, 'gpu', explicit_gpu
    if requested_tier == 'gpu' or webgl or spec.default_tier == 'gpu':
        return SESSION_GPU, 'gpu', default_gpu

    # Light/CPU workload: if a warm GPU session is already alive, piggyback on it
    # instead of provisioning a second Colab runtime.
    if SESSION_GPU in active_sessions:
        existing_gpu = active_sessions[SESSION_GPU].get('hardware')
        gpu_val = existing_gpu if existing_gpu in SUPPORTED_GPUS else default_gpu
        return SESSION_GPU, 'gpu', gpu_val

    return SESSION_CPU, 'cpu', None


def parse_sessions_output(output: str) -> dict[str, dict[str, str]]:
    """Parse `colab sessions` display lines into `{name: {endpoint, hardware, shape, variant}}`."""
    sessions: dict[str, dict[str, str]] = {}
    pattern = re.compile(
        r'^\[(?P<name>[^\]]+)\]\s+(?P<endpoint>\S+)\s*\|\s*Hardware:\s*(?P<hardware>[^|]+)'
        r'(?:\|\s*Shape:\s*(?P<shape>[^|]+))?(?:\|\s*Variant:\s*(?P<variant>[^|]+))?'
    )
    for raw_line in output.splitlines():
        line = raw_line.strip()
        match = pattern.match(line)
        if not match:
            continue
        name = match.group('name').strip()
        if name == '?':
            continue
        sessions[name] = {
            'endpoint': match.group('endpoint').strip(),
            'hardware': match.group('hardware').strip(),
            'shape': (match.group('shape') or '').strip(),
            'variant': (match.group('variant') or '').strip(),
        }
    return sessions


def parse_orphaned_sessions(output: str) -> list[dict[str, str]]:
    """Parse orphaned server-side `[?]` assignments from `colab sessions` output."""
    orphans: list[dict[str, str]] = []
    pattern = re.compile(
        r'^\[\?\]\s+(?P<endpoint>\S+)\s*\|\s*Hardware:\s*(?P<hardware>[^|]+)'
        r'(?:\|\s*Shape:\s*(?P<shape>[^|]+))?(?:\|\s*Variant:\s*(?P<variant>[^|]+))?'
    )
    for raw_line in output.splitlines():
        match = pattern.match(raw_line.strip())
        if not match:
            continue
        orphans.append(
            {
                'endpoint': match.group('endpoint').strip(),
                'hardware': match.group('hardware').strip(),
                'shape': (match.group('shape') or '').strip(),
                'variant': (match.group('variant') or '').strip(),
            }
        )
    return orphans


def parse_ccu_balance(usage_text: str) -> float | None:
    match = re.search(r'Current balance:\s*([0-9]+(?:\.[0-9]+)?)\s*compute units', usage_text, re.IGNORECASE)
    if not match:
        return None
    try:
        return float(match.group(1))
    except ValueError:
        return None


def classify_failure(text: str, returncode: int) -> str:
    lower = text.lower()
    if any(marker in lower for marker in QUOTA_MARKERS):
        return 'quota_exhausted'
    if returncode == 255 or any(marker in lower for marker in DISCONNECT_MARKERS):
        return 'disconnected'
    return 'command_failed'


def bootstrap_script_for(module: str) -> str:
    """Return an idempotent bash bootstrap script installed under `/content/.ce-tools/`."""
    marker = f'{REMOTE_TOOLS_ROOT}/.ready-{module}'
    common_header = (
        'set -euo pipefail\n'
        f'mkdir -p {REMOTE_TOOLS_ROOT}/bin\n'
        f'export PATH="{REMOTE_TOOLS_ROOT}/bin:$HOME/.local/bin:$PATH"\n'
        f'if [ -f "{marker}" ]; then echo "[ce-bootstrap] {module} ready (cached)"; exit 0; fi\n'
    )
    if module == 'hyperframes':
        return (
            common_header
            + 'echo "[ce-bootstrap] Installing HyperFrames + Playwright Chromium + fonts..."\n'
            + 'if ! command -v node >/dev/null 2>&1 || [ "$(node -v | sed \'s/^v//;s/\\..*//\')" -lt 20 ]; then\n'
            + '  curl -fsSL https://deb.nodesource.com/setup_22.x | bash - >/dev/null 2>&1\n'
            + '  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq nodejs >/dev/null 2>&1\n'
            + 'fi\n'
            + 'DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1\n'
            + 'DEBIAN_FRONTEND=noninteractive apt-get install -y -qq --no-install-recommends '
            + 'fonts-noto-core fonts-liberation fonts-dejavu-core fontconfig >/dev/null 2>&1 || true\n'
            + 'if [ -f /usr/lib64-nvidia/libEGL_nvidia.so.0 ]; then\n'
            + '  mkdir -p /usr/share/glvnd/egl_vendor.d /etc/ld.so.conf.d\n'
            + '  printf \'{"file_format_version": "1.0.0", "ICD": {"library_path": "/usr/lib64-nvidia/libEGL_nvidia.so.0"}}\\n\' > /usr/share/glvnd/egl_vendor.d/10_nvidia.json\n'
            + '  echo "/usr/lib64-nvidia" > /etc/ld.so.conf.d/nvidia-colab.conf\n'
            + '  ldconfig >/dev/null 2>&1 || true\n'
            + 'fi\n'
            + 'npm install -g --no-audit --no-fund hyperframes >/dev/null\n'
            + 'python3 -m pip install -q playwright >/dev/null\n'
            + 'python3 -m playwright install chromium --with-deps >/dev/null 2>&1 || python3 -m playwright install chromium >/dev/null\n'
            + f'touch "{marker}"\n'
            + 'echo "[ce-bootstrap] hyperframes ready"\n'
        )
    if module == 'blender':
        return (
            common_header
            + f'echo "[ce-bootstrap] Installing Blender {BLENDER_VERSION} LTS..."\n'
            + 'if ! command -v xz >/dev/null 2>&1; then\n'
            + '  DEBIAN_FRONTEND=noninteractive apt-get update -qq >/dev/null 2>&1\n'
            + '  DEBIAN_FRONTEND=noninteractive apt-get install -y -qq xz-utils libxi6 libxxf86vm1 libxfixes3 libxrender1 libgl1 libegl1 >/dev/null 2>&1 || true\n'
            + 'fi\n'
            + f'BL_DIR="{REMOTE_TOOLS_ROOT}/blender-{BLENDER_VERSION}"\n'
            + 'if [ ! -x "$BL_DIR/blender" ]; then\n'
            + '  TMP_TAR="$(mktemp /tmp/blender-XXXXXX.tar.xz)"\n'
            + f'  curl -fsSL "https://download.blender.org/release/{BLENDER_SERIES}/blender-{BLENDER_VERSION}-linux-x64.tar.xz" -o "$TMP_TAR"\n'
            + '  rm -rf "$BL_DIR" && mkdir -p "$BL_DIR"\n'
            + '  tar -xJf "$TMP_TAR" --strip-components=1 -C "$BL_DIR"\n'
            + '  rm -f "$TMP_TAR"\n'
            + 'fi\n'
            + f'ln -sfn "$BL_DIR/blender" "{REMOTE_TOOLS_ROOT}/bin/blender"\n'
            + f'touch "{marker}"\n'
            + f'echo "[ce-bootstrap] $("{REMOTE_TOOLS_ROOT}/bin/blender" --version | head -n 1)"\n'
        )
    if module == 'rea-video':
        return (
            common_header
            + 'echo "[ce-bootstrap] Installing rea-video[ocr,asr] (preserving Colab CUDA PyTorch)..."\n'
            + 'python3 -m pip install -q "rea-video[ocr,asr] @ git+https://github.com/JuneYaooo/rea-video"\n'
            + 'if python3 -m pip show opencv-python >/dev/null 2>&1; then\n'
            + '  python3 -m pip uninstall -y -q opencv-python || true\n'
            + '  python3 -m pip install -q --force-reinstall --no-deps "opencv-python-headless>=4.8,<5"\n'
            + 'fi\n'
            + f'touch "{marker}"\n'
            + 'echo "[ce-bootstrap] rea-video ready"\n'
        )
    if module == 'align':
        return (
            common_header
            + 'echo "[ce-bootstrap] Installing faster-whisper + transformers + librosa..."\n'
            + 'python3 -m pip install -q faster-whisper transformers librosa soundfile\n'
            + f'touch "{marker}"\n'
            + 'echo "[ce-bootstrap] align ready"\n'
        )
    if module == 'playwright':
        return (
            common_header
            + 'echo "[ce-bootstrap] Installing Playwright Chromium + Pillow + fonttools..."\n'
            + 'python3 -m pip install -q playwright pillow fonttools numpy librosa\n'
            + 'python3 -m playwright install chromium --with-deps >/dev/null 2>&1 || python3 -m playwright install chromium >/dev/null\n'
            + f'touch "{marker}"\n'
            + 'echo "[ce-bootstrap] playwright ready"\n'
        )
    raise ValueError(f'Unknown bootstrap module: {module!r}')


class ColabBackend:
    """Thin subprocess bridge to the official `colab` CLI."""

    def __init__(
        self,
        config: ColabConfig,
        *,
        colab_bin: str | None = None,
        ssh_key: Path | None = None,
        runner=subprocess.run,
    ):
        self.config = config
        self.colab_bin = colab_bin or find_colab_binary()
        if not self.colab_bin:
            raise ColabRunnerError(
                'The `colab` CLI (`google-colab-cli`) is not installed on PATH. '
                'Install it with `uv tool install google-colab-cli` or `pip install google-colab-cli`.',
                kind='missing_binary',
            )
        self._ssh_key = ssh_key
        self._runner = runner

    def ssh_key_path(self) -> Path:
        if self._ssh_key is None:
            self._ssh_key = ensure_ssh_key()
        return self._ssh_key

    def _exec_colab(
        self,
        args: Sequence[str],
        *,
        input_bytes: bytes | None = None,
        capture_output: bool = True,
        text: bool = True,
        timeout: int | None = None,
        extra_env: dict[str, str] | None = None,
    ) -> subprocess.CompletedProcess:
        with colab_auth_env(self.config) as (global_flags, env):
            if extra_env:
                env.update(extra_env)
            cmd = [self.colab_bin, *global_flags, *args]
            kwargs: dict[str, object] = {
                'env': env,
                'check': False,
                'capture_output': capture_output,
                'timeout': timeout,
            }
            if input_bytes is not None:
                kwargs['input'] = input_bytes
                kwargs['text'] = False
            else:
                kwargs['text'] = text
            try:
                return self._runner(cmd, **kwargs)
            except subprocess.TimeoutExpired as exc:
                raise ColabRunnerError(
                    f'Colab CLI command timed out after {timeout}s: {" ".join(args[:4])}',
                    kind='timeout',
                    returncode=124,
                ) from exc

    def list_sessions_raw(self) -> str:
        res = self._exec_colab(['sessions'], timeout=60)
        combined = f'{res.stdout or ""}\n{res.stderr or ""}'
        if res.returncode != 0:
            raise ColabRunnerError(
                f'`colab sessions` failed: {combined.strip()}',
                kind=classify_failure(combined, res.returncode),
                returncode=res.returncode,
            )
        return res.stdout or ''

    def list_sessions(self) -> dict[str, dict[str, str]]:
        return parse_sessions_output(self.list_sessions_raw())

    def list_orphans(self) -> list[dict[str, str]]:
        return parse_orphaned_sessions(self.list_sessions_raw())

    def unassign_orphans(self) -> list[str]:
        """Unassign any orphaned server-side `[?]` Colab assignments to prevent CCU leaks."""
        orphans = self.list_orphans()
        if not orphans:
            return []
        colab_py = Path(self.colab_bin).resolve().parent / 'python'
        if not colab_py.is_file():
            # Fallback to reading shebang of `colab` script (uv tool venv python).
            try:
                first_line = Path(self.colab_bin).read_text(encoding='utf-8', errors='ignore').splitlines()[0]
                if first_line.startswith('#!'):
                    cand = Path(first_line[2:].strip().split()[0])
                    if cand.is_file():
                        colab_py = cand
            except OSError:
                pass
        if not colab_py.is_file():
            return []
        endpoints = [o['endpoint'] for o in orphans if o.get('endpoint')]
        if not endpoints:
            return []
        code = (
            'import json, sys\n'
            'from colab_cli.auth import AuthProvider\n'
            'from colab_cli.common import state\n'
            'state.auth_provider = AuthProvider(sys.argv[1])\n'
            'removed = []\n'
            'for ep in json.loads(sys.argv[2]):\n'
            '    state.client.unassign(ep)\n'
            '    removed.append(ep)\n'
            'print(json.dumps(removed))\n'
        )
        with colab_auth_env(self.config) as (global_flags, env):
            auth_val = global_flags[1] if len(global_flags) >= 2 else 'oauth2'
            res = self._runner(
                [str(colab_py), '-c', code, auth_val, json.dumps(endpoints)],
                env=env,
                capture_output=True,
                text=True,
                timeout=60,
                check=False,
            )
        if res.returncode == 0:
            try:
                parsed = json.loads((res.stdout or '[]').strip() or '[]')
                if isinstance(parsed, list):
                    return [str(x) for x in parsed]
            except json.JSONDecodeError:
                pass
        return []

    def _should_request_high_mem(self, gpu: str | None) -> bool:
        if gpu and gpu in SINGLE_SHAPE_GPUS:
            return False
        if self.config.high_mem_mode == 'off':
            return False
        if self.config.high_mem_mode == 'on':
            return True
        # Auto mode: only request high-RAM when account shows positive compute unit balance.
        try:
            bal = parse_ccu_balance(self.usage())
            if bal is not None and bal <= 0.0:
                return False
        except ColabRunnerError:
            pass
        return True

    def usage(self) -> str:
        res = self._exec_colab(['usage'], timeout=60)
        if res.returncode != 0:
            combined = f'{res.stdout or ""}\n{res.stderr or ""}'.strip()
            raise ColabRunnerError(f'`colab usage` failed: {combined}', returncode=res.returncode)
        return (res.stdout or '').strip()

    def create_session(self, session: str, *, tier: str, gpu: str | None) -> str:
        args = ['new', '-s', session]
        if tier == 'gpu' and gpu:
            args.extend(['--gpu', gpu])
        if self._should_request_high_mem(gpu if tier == 'gpu' else None):
            args.append('--high-mem')

        fast_probe_env = {'COLAB_CLI_ASSIGN_RETRIES': '1', 'COLAB_CLI_RETRY_BACKOFF': '3'}
        res = self._exec_colab(
            args,
            timeout=90 if '--high-mem' in args else 180,
            extra_env=fast_probe_env if '--high-mem' in args else None,
        )
        combined = f'{res.stdout or ""}\n{res.stderr or ""}'.strip()
        if res.returncode != 0 and '--high-mem' in args:
            # Graceful fallback to standard shape when high-RAM entitlement/capacity is unavailable.
            retry_args = [a for a in args if a != '--high-mem']
            res = self._exec_colab(retry_args, timeout=180, extra_env=fast_probe_env)
            combined = f'{res.stdout or ""}\n{res.stderr or ""}'.strip()
        if res.returncode != 0:
            raise ColabRunnerError(
                f'Failed to create Colab session {session!r}: {combined}',
                kind=classify_failure(combined, res.returncode),
                returncode=res.returncode,
            )
        return combined

    def stop_session(self, session: str) -> str:
        res = self._exec_colab(['stop', '-s', session], timeout=60)
        return f'{res.stdout or ""}\n{res.stderr or ""}'.strip()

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
        key = str(self.ssh_key_path())
        args = ['ssh', '-s', session, '-i', key, '--', shell_cmd]
        if stream:
            return self._exec_colab(args, capture_output=False, text=True, timeout=timeout)
        return self._exec_colab(
            args,
            input_bytes=input_bytes,
            capture_output=True,
            text=not binary_stdout and input_bytes is None,
            timeout=timeout,
        )


def sync_to_remote(
    backend: ColabBackend,
    session: str,
    root: Path,
    sync_paths: Sequence[Path],
    remote_dir: str,
    *,
    exclude_paths: Sequence[str] = (),
) -> dict[str, object]:
    """Incrementally sync `sync_paths` under `root` to `remote_dir` via streaming tar."""
    local_manifest = build_local_manifest(root, sync_paths, exclude_paths=exclude_paths)
    remote_manifest_path = f'{remote_dir.rstrip("/")}/{MANIFEST_FILENAME}'

    probe = backend.ssh_run(
        session,
        f'if [ -f {shlex.quote(remote_manifest_path)} ]; then cat {shlex.quote(remote_manifest_path)}; else echo "{{}}"; fi',
        timeout=60,
    )
    if probe.returncode != 0:
        err = f'{probe.stdout or ""}\n{probe.stderr or ""}'.strip()
        raise ColabRunnerError(
            f'Remote manifest check failed on {session}: {err}',
            kind=classify_failure(err, probe.returncode),
            returncode=probe.returncode,
        )

    try:
        parsed_remote = json.loads((probe.stdout or '{}').strip() or '{}')
        remote_manifest = parsed_remote if isinstance(parsed_remote, dict) else {}
    except json.JSONDecodeError:
        remote_manifest = {}

    changed, unchanged, removed = diff_manifests(local_manifest, remote_manifest)
    uploaded_bytes = 0

    if changed or removed or not remote_manifest:
        manifest_text = json.dumps(local_manifest, indent=2, sort_keys=True) + '\n'
        tar_bytes = create_tar_bytes(root, changed, manifest_json=manifest_text)
        uploaded_bytes = len(tar_bytes)
        rm_clause = ''
        if removed:
            quoted = ' '.join(shlex.quote(f'{remote_dir.rstrip("/")}/{rel}') for rel in removed)
            rm_clause = f' && rm -f -- {quoted}'
        upload_cmd = (
            f'mkdir -p {shlex.quote(remote_dir)} '
            f'&& tar -xzf - -C {shlex.quote(remote_dir)}{rm_clause}'
        )
        res = backend.ssh_run(session, upload_cmd, input_bytes=tar_bytes, timeout=600)
        if res.returncode != 0:
            err = (res.stderr.decode('utf-8', errors='replace') if isinstance(res.stderr, bytes) else str(res.stderr or '')).strip()
            raise ColabRunnerError(
                f'Incremental upload failed on {session}: {err}',
                kind=classify_failure(err, res.returncode),
                returncode=res.returncode,
            )

    return {
        'remote_dir': remote_dir,
        'uploaded_files': len(changed),
        'skipped_unchanged': len(unchanged),
        'removed_files': len(removed),
        'uploaded_bytes': uploaded_bytes,
    }


def pull_from_remote(
    backend: ColabBackend,
    session: str,
    root: Path,
    remote_dir: str,
    pull_paths: Sequence[str],
) -> list[str]:
    """Pull output files/directories back from `remote_dir` into `root`."""
    if not pull_paths:
        return []
    cleaned = []
    for p in pull_paths:
        norm = Path(p).as_posix().lstrip('/')
        if '..' in Path(norm).parts or not norm:
            raise ValueError(f'Invalid pull path: {p!r}')
        cleaned.append(norm)

    quoted_paths = ' '.join(shlex.quote(p) for p in cleaned)
    # Build tar only for existing pull paths so optional outputs don't abort transfer.
    pull_script = (
        f'cd {shlex.quote(remote_dir)} && '
        'EXISTING=(); '
        f'for p in {quoted_paths}; do [ -e "$p" ] && EXISTING+=("$p"); done; '
        'if [ "${#EXISTING[@]}" -gt 0 ]; then tar -czf - -- "${EXISTING[@]}"; fi'
    )
    res = backend.ssh_run(session, f'bash -lc {shlex.quote(pull_script)}', binary_stdout=True, timeout=600)
    if res.returncode != 0:
        err = (res.stderr.decode('utf-8', errors='replace') if isinstance(res.stderr, bytes) else str(res.stderr or '')).strip()
        raise ColabRunnerError(
            f'Output download failed on {session}: {err}',
            kind=classify_failure(err, res.returncode),
            returncode=res.returncode,
        )
    tar_bytes = res.stdout if isinstance(res.stdout, bytes) else b''
    return safe_extract_tar_bytes(tar_bytes, root)


def spawn_idle_reaper(session: str, idle_minutes: int, root: Path) -> None:
    """Spawn a detached idle-watchdog process that stops the session after inactivity."""
    if idle_minutes <= 0 or os.environ.get('COLAB_DISABLE_REAPER') == '1':
        return
    cmd = [
        sys.executable,
        str(Path(__file__).resolve()),
        '--root',
        str(root),
        '_reap',
        '--session',
        session,
        '--idle-minutes',
        str(idle_minutes),
    ]
    try:
        subprocess.Popen(
            cmd,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
            close_fds=True,
        )
    except OSError:
        pass


def build_remote_exec_command(
    remote_dir: str,
    remote_cmd: str,
    *,
    install_local_fonts: bool = False,
    prefer_full_chrome: bool = False,
) -> str:
    """Build remote bash command with tool PATH, NVIDIA EGL, browser path, and optional font registration."""
    browser_find = (
        'find /root/.cache/ms-playwright /opt/ms-playwright -maxdepth 4 -name chrome -type f 2>/dev/null | head -n 1'
        if prefer_full_chrome
        else 'find /root/.cache/ms-playwright /opt/ms-playwright -maxdepth 4 \\( -name chrome-headless-shell -o -name chrome \\) -type f 2>/dev/null | head -n 1'
    )
    lines = [
        'set -euo pipefail',
        f'export PATH="{REMOTE_TOOLS_ROOT}/bin:$HOME/.local/bin:$PATH"',
        'if [ -d /usr/lib64-nvidia ]; then export LD_LIBRARY_PATH="/usr/lib64-nvidia:${LD_LIBRARY_PATH:-}"; fi',
        'if [ -z "${HYPERFRAMES_BROWSER_PATH:-}" ]; then',
        f'  _hf_b="$({browser_find} || true)"',
        '  if [ -n "$_hf_b" ]; then export HYPERFRAMES_BROWSER_PATH="$_hf_b"; fi',
        'fi',
        f'cd {shlex.quote(remote_dir)}',
    ]
    if install_local_fonts:
        lines.extend(
            [
                'mkdir -p "$HOME/.local/share/fonts"',
                'find . -maxdepth 5 -type f \\( -iname "*.ttf" -o -iname "*.otf" -o -iname "*.woff2" \\) -exec cp -n {} "$HOME/.local/share/fonts/" \\; 2>/dev/null || true',
                'command -v fc-cache >/dev/null 2>&1 && fc-cache -f "$HOME/.local/share/fonts" >/dev/null 2>&1 || true',
            ]
        )
    lines.append(remote_cmd)
    script = '\n'.join(lines)
    return f'bash -lc {shlex.quote(script)}'


def run_offload_job(
    *,
    root: Path,
    workload: str,
    scope: str,
    remote_cmd: str,
    sync_paths: Sequence[Path],
    pull_paths: Sequence[str],
    exclude_paths: Sequence[str] = (),
    local_cmd: Sequence[str] | None = None,
    requested_gpu: str | None = None,
    requested_tier: str | None = None,
    extra_bootstraps: Sequence[str] = (),
    force_local: bool = False,
    strict_remote: bool = False,
    teardown: bool = False,
    webgl: bool = False,
    install_local_fonts: bool = False,
    stream_output: bool = True,
    backend_factory=None,
    state_manager: StateManager | None = None,
    opener=None,
) -> dict[str, object]:
    """Execute a workload via Colab with 1x disconnect retry and smart fallback."""
    spec = WORKLOAD_SPECS.get(workload, WORKLOAD_SPECS['custom'])
    allow_fallback = spec.allow_local_fallback and not webgl and not strict_remote
    config = resolve_config(root, opener=opener)
    state = state_manager or StateManager()

    def _run_local(reason: str, mode: str) -> dict[str, object]:
        if not local_cmd:
            raise ColabRunnerError(
                f'Cannot run {workload!r} locally ({reason}): no local command available.',
                kind='blocked',
            )
        if mode == 'local_fallback':
            print(
                f'[colab-runner] WARNING: {reason}. Falling back to local execution for {workload}.',
                file=sys.stderr,
            )
        res = subprocess.run(list(local_cmd), cwd=str(root), check=False)
        return {
            'status': 'ok' if res.returncode == 0 else 'error',
            'execution_mode': mode,
            'workload': workload,
            'reason': reason,
            'returncode': res.returncode,
        }

    if force_local or config.offload_mode == 'off':
        reason = 'explicit --local flag' if force_local else 'COLAB_OFFLOAD=off'
        return _run_local(reason, 'local')

    if config.auth_mode == 'unconfigured':
        msg = (
            'Colab credentials not configured (missing COLAB_REFRESH_TOKEN in Doppler/.env). '
            'Run `python3 .agents/scripts/colab_runner.py auth` once.'
        )
        if allow_fallback and local_cmd:
            return _run_local(msg, 'local_fallback')
        return {
            'status': 'blocked',
            'execution_mode': 'blocked',
            'workload': workload,
            'reason': 'not_configured',
            'message': msg,
            'returncode': 2,
        }

    try:
        backend = (backend_factory or ColabBackend)(config)
    except ColabRunnerError as exc:
        if allow_fallback and local_cmd:
            return _run_local(str(exc), 'local_fallback')
        return {
            'status': 'blocked',
            'execution_mode': 'blocked',
            'workload': workload,
            'reason': exc.kind,
            'message': str(exc),
            'returncode': exc.returncode or 2,
        }

    bootstraps: list[str] = list(spec.bootstraps)
    for mod in extra_bootstraps:
        if mod and mod not in bootstraps:
            bootstraps.append(mod)

    safe_scope = sanitize_scope(scope)
    remote_dir = f'{REMOTE_WORK_ROOT}/{safe_scope}'

    last_error: ColabRunnerError | None = None
    for attempt in (1, 2):
        session_name: str | None = None
        try:
            active_sessions = backend.list_sessions()
            session_name, tier, gpu = choose_session_plan(
                workload=workload,
                requested_gpu=requested_gpu,
                requested_tier=requested_tier,
                default_gpu=config.default_gpu,
                active_sessions=active_sessions,
                webgl=webgl,
            )

            with state.session_lock(session_name):
                state.increment_jobs(session_name, +1)
                try:
                    # Re-check active sessions under lock in case another process created/stopped it.
                    active_sessions = backend.list_sessions()
                    created = False
                    if session_name not in active_sessions:
                        print(
                            f'[colab-runner] Provisioning warm session {session_name} '
                            f'({gpu or "CPU/High-RAM"})...',
                            file=sys.stderr,
                        )
                        backend.create_session(session_name, tier=tier, gpu=gpu)
                        state.record_session_up(
                            session_name,
                            tier=tier,
                            gpu=gpu,
                            idle_minutes=config.idle_minutes,
                        )
                        created = True
                    else:
                        state.touch_session(session_name, idle_minutes=config.idle_minutes)

                    # Modular on-demand bootstrap inside /content/.ce-tools/.
                    for module in bootstraps:
                        script = bootstrap_script_for(module)
                        bres = backend.ssh_run(
                            session_name,
                            f'bash -lc {shlex.quote(script)}',
                            stream=stream_output,
                            timeout=900,
                        )
                        if bres.returncode != 0:
                            err = f'{bres.stdout or ""}\n{bres.stderr or ""}'.strip()
                            raise ColabRunnerError(
                                f'Bootstrap {module!r} failed on {session_name}: {err}',
                                kind=classify_failure(err, bres.returncode),
                                returncode=bres.returncode,
                            )
                        state.mark_bootstrapped(session_name, module)

                    sync_stats = sync_to_remote(
                        backend,
                        session_name,
                        root,
                        sync_paths,
                        remote_dir,
                        exclude_paths=exclude_paths,
                    )
                    exec_cmd = build_remote_exec_command(
                        remote_dir,
                        remote_cmd,
                        install_local_fonts=install_local_fonts,
                        prefer_full_chrome=bool(webgl and tier == 'gpu'),
                    )
                    run_res = backend.ssh_run(
                        session_name,
                        exec_cmd,
                        stream=stream_output,
                        timeout=3600,
                    )
                    if run_res.returncode != 0:
                        err = f'{run_res.stdout or ""}\n{run_res.stderr or ""}'.strip()
                        kind = classify_failure(err, run_res.returncode)
                        if kind == 'disconnected':
                            raise ColabRunnerError(
                                f'Colab session {session_name} disconnected mid-job: {err}',
                                kind='disconnected',
                                returncode=run_res.returncode,
                            )
                        # Still pull partial outputs if any exist before reporting command failure.
                        pulled = []
                        try:
                            pulled = pull_from_remote(backend, session_name, root, remote_dir, pull_paths)
                        except Exception:
                            pass
                        return {
                            'status': 'error',
                            'execution_mode': 'colab',
                            'workload': workload,
                            'session': session_name,
                            'tier': tier,
                            'gpu': gpu,
                            'attempt': attempt,
                            'sync': sync_stats,
                            'pulled_files': pulled,
                            'returncode': run_res.returncode,
                            'message': err or f'Remote command exited with code {run_res.returncode}',
                        }

                    pulled = pull_from_remote(backend, session_name, root, remote_dir, pull_paths)
                    state.touch_session(session_name, idle_minutes=config.idle_minutes)
                    return {
                        'status': 'ok',
                        'execution_mode': 'colab',
                        'workload': workload,
                        'session': session_name,
                        'tier': tier,
                        'gpu': gpu,
                        'session_created': created,
                        'attempt': attempt,
                        'sync': sync_stats,
                        'pulled_files': pulled,
                        'returncode': 0,
                    }
                finally:
                    remaining = state.increment_jobs(session_name, -1)
                    if teardown and remaining == 0:
                        backend.stop_session(session_name)
                        state.remove_session(session_name)
                    elif remaining == 0:
                        spawn_idle_reaper(session_name, config.idle_minutes, root)

        except ColabRunnerError as exc:
            last_error = exc
            if exc.kind == 'disconnected' and attempt == 1:
                print(
                    f'[colab-runner] Session disconnected ({exc}); retrying once on a fresh runtime...',
                    file=sys.stderr,
                )
                if session_name:
                    try:
                        backend.stop_session(session_name)
                    except Exception:
                        pass
                    state.remove_session(session_name)
                continue
            break

    assert last_error is not None
    if allow_fallback and local_cmd:
        return _run_local(f'Colab offload failed ({last_error.kind}): {last_error}', 'local_fallback')
    return {
        'status': 'blocked',
        'execution_mode': 'blocked',
        'workload': workload,
        'reason': last_error.kind,
        'message': str(last_error),
        'returncode': last_error.returncode or 1,
    }


def upsert_dotenv_key(env_path: Path, key: str, value: str) -> None:
    lines: list[str] = []
    replaced = False
    if env_path.is_file():
        for raw in env_path.read_text(encoding='utf-8').splitlines():
            stripped = raw.strip().removeprefix('export ')
            if stripped.startswith(f'{key}='):
                lines.append(f'{key}={value}')
                replaced = True
            else:
                lines.append(raw)
    if not replaced:
        lines.append(f'{key}={value}')
    content = '\n'.join(lines) + '\n'
    fd, tmp_name = tempfile.mkstemp(prefix='.env.tmp.', dir=str(env_path.parent))
    tmp_path = Path(tmp_name)
    try:
        os.chmod(tmp_path, 0o600)
        with os.fdopen(fd, 'w', encoding='utf-8') as handle:
            handle.write(content)
        os.replace(tmp_path, env_path)
    finally:
        tmp_path.unlink(missing_ok=True)


def build_oauth_request(client_id: str) -> tuple[str, str]:
    """Build Google Cloud SDK remote copy-paste OAuth2 URL with PKCE S256.

    Returns `(auth_url, code_verifier)`.
    """
    code_verifier = secrets.token_urlsafe(48)
    code_challenge = (
        base64.urlsafe_b64encode(hashlib.sha256(code_verifier.encode('ascii')).digest())
        .rstrip(b'=')
        .decode('ascii')
    )
    params = {
        'response_type': 'code',
        'client_id': client_id,
        'redirect_uri': REMOTE_REDIRECT_URI,
        'scope': ' '.join(COLAB_PUBLIC_SCOPES),
        'state': secrets.token_urlsafe(24),
        'code_challenge': code_challenge,
        'code_challenge_method': 'S256',
        'prompt': 'consent',
        'token_usage': 'remote',
        'access_type': 'offline',
    }
    return f'{OAUTH_AUTH_URL}?{urllib.parse.urlencode(params)}', code_verifier


def run_interactive_auth(root: Path, *, write_env: bool = False, opener=None) -> int:
    """One-time remote copy-paste OAuth2 flow for personal Google AI Pro Colab."""
    config = resolve_config(root, opener=opener)
    auth_url, code_verifier = build_oauth_request(config.client_id)
    print('\nOpen this URL in any browser and approve access with your Google AI Pro account:\n', file=sys.stderr)
    print(f'  {auth_url}\n', file=sys.stderr)
    print('Copy the authorization code shown on Google\'s page and paste it below.', file=sys.stderr)
    code = input('Authorization code: ').strip()
    if not code:
        print('Aborted: empty authorization code.', file=sys.stderr)
        return 1

    body = urllib.parse.urlencode(
        {
            'code': code,
            'client_id': config.client_id,
            'client_secret': config.client_secret,
            'redirect_uri': REMOTE_REDIRECT_URI,
            'code_verifier': code_verifier,
            'grant_type': 'authorization_code',
        }
    ).encode('utf-8')
    req = urllib.request.Request(
        OAUTH_TOKEN_URL,
        data=body,
        method='POST',
        headers={
            'Content-Type': 'application/x-www-form-urlencoded',
            'Accept': 'application/json',
            'User-Agent': USER_AGENT,
        },
    )
    open_fn = opener or urllib.request.urlopen
    try:
        with open_fn(req, timeout=30) as resp:
            payload = json.loads(resp.read().decode('utf-8'))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode('utf-8', errors='replace')
        print(f'OAuth token exchange failed (HTTP {exc.code}): {detail}', file=sys.stderr)
        return 1
    except urllib.error.URLError as exc:
        print(f'OAuth token endpoint unreachable: {exc.reason}', file=sys.stderr)
        return 1

    refresh_token = str(payload.get('refresh_token', '')).strip()
    if not refresh_token:
        print('OAuth response did not include a refresh_token. Re-run and ensure consent is granted.', file=sys.stderr)
        return 1

    if write_env:
        env_path = root / '.env'
        upsert_dotenv_key(env_path, 'COLAB_REFRESH_TOKEN', refresh_token)
        print(f'\nSaved COLAB_REFRESH_TOKEN to {env_path} (mode 0600).', file=sys.stderr)
        print('To share across all Orca VMs automatically, also store COLAB_REFRESH_TOKEN in Doppler.', file=sys.stderr)
    else:
        print('\nSave this secret in Doppler (primary) or root .env (fallback):\n', file=sys.stderr)
        print(f'COLAB_REFRESH_TOKEN={refresh_token}')
        print('\nThen verify with: python3 .agents/scripts/colab_runner.py check', file=sys.stderr)
    return 0


def cmd_check(root: Path, *, opener=None) -> int:
    config = resolve_config(root, opener=opener)
    colab_bin = find_colab_binary()
    result: dict[str, object] = {
        'status': 'ok',
        'colab_binary': colab_bin,
        'auth_mode': config.auth_mode,
        'offload_mode': config.offload_mode,
        'default_gpu': config.default_gpu,
        'idle_minutes': config.idle_minutes,
        'env_source': config.env_source,
        'doppler_error': config.doppler_error,
    }
    if not colab_bin:
        result['status'] = 'missing_binary'
        result['hint'] = 'Install google-colab-cli via `uv tool install google-colab-cli` or `pip install google-colab-cli`.'
        print(json.dumps(result, indent=2))
        return 1
    if config.auth_mode == 'unconfigured':
        result['status'] = 'not_configured'
        result['hint'] = 'Run `python3 .agents/scripts/colab_runner.py auth` once and store COLAB_REFRESH_TOKEN in Doppler or .env.'
        print(json.dumps(result, indent=2))
        return 2

    try:
        backend = ColabBackend(config, colab_bin=colab_bin)
        key_path = backend.ssh_key_path()
        result['ssh_key'] = str(key_path)
        result['sessions'] = backend.list_sessions()
        result['usage'] = backend.usage()
    except ColabRunnerError as exc:
        result['status'] = 'error'
        result['reason'] = exc.kind
        result['message'] = str(exc)
        print(json.dumps(result, indent=2))
        return 1

    print(json.dumps(result, indent=2))
    return 0


def cmd_status(root: Path, *, opener=None) -> int:
    state = StateManager().snapshot()
    config = resolve_config(root, opener=opener)
    payload: dict[str, object] = {
        'offload_mode': config.offload_mode,
        'auth_mode': config.auth_mode,
        'local_state': state,
    }
    if config.auth_mode != 'unconfigured' and find_colab_binary():
        try:
            backend = ColabBackend(config)
            raw_sessions = backend.list_sessions_raw()
            payload['live_sessions'] = parse_sessions_output(raw_sessions)
            orphans = parse_orphaned_sessions(raw_sessions)
            if orphans:
                payload['orphaned_assignments'] = orphans
            payload['usage'] = backend.usage()
        except ColabRunnerError as exc:
            payload['live_error'] = str(exc)
    print(json.dumps(payload, indent=2))
    return 0


def cmd_up(args: argparse.Namespace, root: Path) -> int:
    config = resolve_config(root)
    backend = ColabBackend(config)
    state = StateManager()
    gpu = normalize_gpu(args.gpu)
    tier = 'gpu' if (args.tier == 'gpu' or gpu) else 'cpu'
    if tier == 'gpu' and not gpu:
        gpu = config.default_gpu
    session = SESSION_GPU if tier == 'gpu' else SESSION_CPU

    with state.session_lock(session):
        active = backend.list_sessions()
        created = False
        if session not in active:
            backend.create_session(session, tier=tier, gpu=gpu)
            state.record_session_up(session, tier=tier, gpu=gpu, idle_minutes=config.idle_minutes)
            created = True
        else:
            state.touch_session(session, idle_minutes=config.idle_minutes)

        bootstrapped = []
        for mod in [m.strip() for m in (args.bootstrap or '').split(',') if m.strip()]:
            script = bootstrap_script_for(mod)
            res = backend.ssh_run(session, f'bash -lc {shlex.quote(script)}', stream=True, timeout=900)
            if res.returncode != 0:
                raise ColabRunnerError(f'Bootstrap {mod!r} failed on {session}', returncode=res.returncode)
            state.mark_bootstrapped(session, mod)
            bootstrapped.append(mod)

    spawn_idle_reaper(session, config.idle_minutes, root)
    print(
        json.dumps(
            {
                'status': 'ok',
                'session': session,
                'tier': tier,
                'gpu': gpu,
                'created': created,
                'bootstrapped': bootstrapped,
                'idle_minutes': config.idle_minutes,
            },
            indent=2,
        )
    )
    return 0


def cmd_down(args: argparse.Namespace, root: Path) -> int:
    config = resolve_config(root)
    backend = ColabBackend(config)
    state = StateManager()
    targets = [SESSION_CPU, SESSION_GPU] if args.session == 'all' else [args.session]
    stopped: dict[str, str] = {}
    for session in targets:
        with state.session_lock(session):
            stopped[session] = backend.stop_session(session)
            state.remove_session(session)
    unassigned_orphans = backend.unassign_orphans() if args.session == 'all' else []
    print(
        json.dumps(
            {
                'status': 'ok',
                'stopped': stopped,
                'unassigned_orphans': unassigned_orphans,
            },
            indent=2,
        )
    )
    return 0


def cmd_reap(args: argparse.Namespace, root: Path) -> int:
    """Internal idle watchdog: sleep `idle_minutes`, then stop session if still unused."""
    idle_seconds = max(60, int(args.idle_minutes) * 60)
    time.sleep(idle_seconds)

    state = StateManager()
    with state.session_lock(args.session):
        snap = state.snapshot()
        sessions = snap.get('sessions', {})
        if not isinstance(sessions, dict) or args.session not in sessions:
            return 0
        entry = sessions[args.session]
        if not isinstance(entry, dict):
            return 0
        if int(entry.get('active_jobs', 0)) > 0:
            return 0
        last_used_raw = entry.get('last_used_at')
        if isinstance(last_used_raw, str):
            try:
                last_used = datetime.fromisoformat(last_used_raw)
                elapsed = (_utc_now() - last_used).total_seconds()
                if elapsed < idle_seconds - 5:
                    return 0
            except ValueError:
                pass
        try:
            config = resolve_config(root)
            if config.auth_mode != 'unconfigured':
                backend = ColabBackend(config)
                backend.stop_session(args.session)
        except Exception:
            pass
        state.remove_session(args.session)
    return 0


def _strip_leading_dashdash(items: Sequence[str]) -> list[str]:
    result = list(items)
    if result and result[0] == '--':
        return result[1:]
    return result


def _extract_hyperframes_output_path(hf_args: Sequence[str], video_dir: Path, root: Path) -> str | None:
    out_raw: str | None = None
    i = 0
    while i < len(hf_args):
        tok = hf_args[i]
        if tok in ('-o', '--output') and i + 1 < len(hf_args):
            out_raw = hf_args[i + 1]
            i += 2
            continue
        if tok.startswith('--output='):
            out_raw = tok.split('=', 1)[1]
        i += 1
    if not out_raw:
        return None
    out_path = Path(out_raw)
    if out_path.is_absolute():
        return None
    resolved_root = root.resolve()
    candidate = (resolved_root / video_dir / out_path).resolve()
    try:
        rel = candidate.relative_to(resolved_root)
    except ValueError:
        return None
    return rel.as_posix()


def _preset_hyperframes(args: argparse.Namespace, root: Path) -> dict[str, object]:
    hf_args = _strip_leading_dashdash(args.command)
    if not hf_args:
        raise ValueError('Provide HyperFrames arguments after `--`, e.g. `-- render`')
    slug = args.slug
    prod_dir = Path('productions') / slug
    video_dir = prod_dir / 'video'
    sync_paths: list[Path] = [prod_dir]
    if args.board:
        board_dir = Path('boards') / args.board
        if (root / board_dir).exists():
            sync_paths.append(board_dir)
    for extra in args.sync:
        sync_paths.append(Path(extra))

    webgl = bool(args.webgl or detect_webgl_project(root / video_dir))
    if args.pull:
        pull_paths = list(args.pull)
    else:
        pull_paths = [
            (prod_dir / 'exports').as_posix(),
            (video_dir / 'out').as_posix(),
            (prod_dir / 'frames').as_posix(),
        ]
        explicit_out = _extract_hyperframes_output_path(hf_args, video_dir, root)
        if explicit_out and explicit_out not in pull_paths:
            pull_paths.append(explicit_out)
    remote_hf_args = list(hf_args)
    if webgl and remote_hf_args and remote_hf_args[0] == 'render':
        if '--browser-gpu' not in remote_hf_args and '--no-browser-gpu' not in remote_hf_args:
            remote_hf_args.append('--browser-gpu')
        if '--gpu' not in remote_hf_args:
            remote_hf_args.append('--gpu')
    quoted_remote = shlex.join(['hyperframes', *remote_hf_args])
    quoted_local = shlex.join(['hyperframes', *hf_args])
    remote_cmd = f'cd {shlex.quote(video_dir.as_posix())} && {quoted_remote}'
    local_cmd = ['bash', '-lc', f'cd {shlex.quote((root / video_dir).as_posix())} && {quoted_local}']

    return run_offload_job(
        root=root,
        workload='hyperframes',
        scope=f'prod-{slug}',
        remote_cmd=remote_cmd,
        sync_paths=sync_paths,
        pull_paths=pull_paths,
        exclude_paths=[(prod_dir / 'exports').as_posix(), (video_dir / 'out').as_posix()],
        local_cmd=local_cmd,
        requested_gpu=args.gpu,
        force_local=args.local,
        strict_remote=args.strict_remote,
        teardown=args.teardown,
        webgl=webgl,
        install_local_fonts=True,
    )


def _preset_blender(args: argparse.Namespace, root: Path) -> dict[str, object]:
    bl_args = _strip_leading_dashdash(args.command)
    if not bl_args:
        raise ValueError('Provide Blender arguments after `--`, e.g. `-- -b scene.blend -a`')
    slug = args.slug
    prod_dir = Path('productions') / slug
    sync_paths = [Path(p) for p in args.sync] if args.sync else [prod_dir]
    kit_rel = Path('.agents/skills/shortform-production/scripts/blender_kit')
    if (root / kit_rel).is_dir() and kit_rel not in sync_paths:
        sync_paths.append(kit_rel)
    pull_paths = list(args.pull) if args.pull else [prod_dir.as_posix()]
    remote_cmd = shlex.join(['blender', *bl_args])
    local_cmd = ['blender', *bl_args]
    return run_offload_job(
        root=root,
        workload='blender',
        scope=f'blender-{slug}',
        remote_cmd=remote_cmd,
        sync_paths=sync_paths,
        pull_paths=pull_paths,
        local_cmd=local_cmd,
        requested_gpu=args.gpu,
        force_local=args.local,
        strict_remote=True if not args.local else False,
        teardown=args.teardown,
    )


def _preset_rea_video(args: argparse.Namespace, root: Path) -> dict[str, object]:
    rv_args = _strip_leading_dashdash(args.command)
    target = Path(args.target)
    out_dir = Path(args.out) if args.out else Path('references') / '_analysis'
    sync_paths = [target, *(Path(p) for p in args.sync)]
    pull_paths = [out_dir.as_posix(), *args.pull]
    if rv_args:
        remote_cmd = shlex.join(['rea-video', *rv_args])
        local_cmd = ['rea-video', *rv_args]
    else:
        remote_cmd = shlex.join(['rea-video', target.as_posix(), '-o', out_dir.as_posix()])
        local_cmd = ['rea-video', target.as_posix(), '-o', out_dir.as_posix()]
    return run_offload_job(
        root=root,
        workload='rea-video',
        scope=f'reavideo-{target.stem}',
        remote_cmd=remote_cmd,
        sync_paths=sync_paths,
        pull_paths=pull_paths,
        local_cmd=local_cmd,
        requested_gpu=args.gpu,
        force_local=args.local,
        strict_remote=True if not args.local else False,
        teardown=args.teardown,
    )


def _preset_align(args: argparse.Namespace, root: Path) -> dict[str, object]:
    al_args = _strip_leading_dashdash(args.command)
    if not al_args:
        raise ValueError('Provide align_narration.py arguments after `--`')
    slug = args.slug
    prod_dir = Path('productions') / slug
    script_rel = Path('.agents/skills/shortform-production/scripts/align_narration.py')
    sync_paths = [prod_dir, script_rel, *(Path(p) for p in args.sync)]
    pull_paths = list(args.pull) or [(prod_dir / 'audio').as_posix()]
    remote_cmd = shlex.join(['python3', script_rel.as_posix(), *al_args])
    local_cmd = [sys.executable, (root / script_rel).as_posix(), *al_args]
    return run_offload_job(
        root=root,
        workload='align',
        scope=f'prod-{slug}',
        remote_cmd=remote_cmd,
        sync_paths=sync_paths,
        pull_paths=pull_paths,
        local_cmd=local_cmd,
        requested_gpu=args.gpu,
        force_local=args.local,
        strict_remote=args.strict_remote,
        teardown=args.teardown,
    )


def _preset_ffmpeg(args: argparse.Namespace, root: Path) -> dict[str, object]:
    ff_args = _strip_leading_dashdash(args.command)
    if not ff_args:
        raise ValueError('Provide ffmpeg arguments after `--`')
    slug = args.slug
    prod_dir = Path('productions') / slug
    sync_paths = [Path(p) for p in args.sync] if args.sync else [prod_dir]
    pull_paths = list(args.pull) if args.pull else [(prod_dir / 'exports').as_posix()]
    remote_cmd = shlex.join(['ffmpeg', *ff_args])
    local_cmd = ['ffmpeg', *ff_args]
    return run_offload_job(
        root=root,
        workload='ffmpeg',
        scope=f'prod-{slug}',
        remote_cmd=remote_cmd,
        sync_paths=sync_paths,
        pull_paths=pull_paths,
        local_cmd=local_cmd,
        requested_gpu=args.gpu,
        force_local=args.local,
        strict_remote=args.strict_remote,
        teardown=args.teardown,
    )


_COMMAND_SUBCOMMAND_LEADING_POSITIONALS: dict[str, int] = {
    'run': 0,
    'hyperframes': 1,
    'blender': 1,
    'rea-video': 1,
    'align': 1,
    'ffmpeg': 1,
}


def _option_takes_value_map(parser: argparse.ArgumentParser) -> dict[str, bool]:
    opts: dict[str, bool] = {}
    for action in parser._actions:
        if not action.option_strings:
            continue
        takes_val = action.nargs != 0
        for opt in action.option_strings:
            opts[opt] = takes_val
    return opts


class _ColabArgumentParser(argparse.ArgumentParser):
    """ArgumentParser that supports colab_runner flags both before and after `<slug>`/`<target>`
    and passes trailing remote commands (after `--` or first remote token) verbatim."""

    def __init__(self, *args: object, **kwargs: object) -> None:
        super().__init__(*args, **kwargs)
        self._subparser_map: dict[str, argparse.ArgumentParser] = {}

    def _split_passthrough(self, tokens: list[str]) -> tuple[list[str], list[str] | None]:
        top_opts = _option_takes_value_map(self)
        idx = 0
        sub_name: str | None = None
        while idx < len(tokens):
            tok = tokens[idx]
            if tok in ('--', '-h', '--help'):
                return tokens, None
            if tok.startswith('-'):
                opt_name = tok.split('=', 1)[0]
                if top_opts.get(opt_name, False) and '=' not in tok:
                    idx += 2
                else:
                    idx += 1
                continue
            sub_name = tok
            break

        if sub_name is None or sub_name not in _COMMAND_SUBCOMMAND_LEADING_POSITIONALS:
            return tokens, None

        subparser = self._subparser_map.get(sub_name)
        if subparser is None:
            return tokens, None

        prefix = tokens[: idx + 1]
        rest = tokens[idx + 1 :]
        sub_opts = _option_takes_value_map(subparser)
        expected_pos = _COMMAND_SUBCOMMAND_LEADING_POSITIONALS[sub_name]

        head_rest: list[str] = []
        pos_seen = 0
        i = 0
        while i < len(rest):
            tok = rest[i]
            if tok == '--':
                return prefix + head_rest, rest[i + 1 :]
            if tok in ('-h', '--help'):
                head_rest.append(tok)
                i += 1
                continue
            if tok.startswith('-'):
                opt_name = tok.split('=', 1)[0]
                if opt_name in sub_opts:
                    head_rest.append(tok)
                    if sub_opts[opt_name] and '=' not in tok and i + 1 < len(rest):
                        head_rest.append(rest[i + 1])
                        i += 2
                    else:
                        i += 1
                    continue
                if pos_seen >= expected_pos and '--' not in rest[i:]:
                    return prefix + head_rest, rest[i:]
                head_rest.append(tok)
                i += 1
                continue
            if pos_seen < expected_pos:
                head_rest.append(tok)
                pos_seen += 1
                i += 1
                continue
            return prefix + head_rest, rest[i:]

        return prefix + head_rest, []

    def parse_args(  # type: ignore[override]
        self,
        args: Sequence[str] | None = None,
        namespace: argparse.Namespace | None = None,
    ) -> argparse.Namespace:
        tokens = list(sys.argv[1:] if args is None else args)
        head, tail = self._split_passthrough(tokens)
        ns = super().parse_args(head, namespace)
        if tail is not None:
            existing = list(getattr(ns, 'command', []) or [])
            ns.command = [*existing, *tail]
        return ns


def build_parser() -> argparse.ArgumentParser:
    parser = _ColabArgumentParser(
        prog='colab_runner.py',
        description='Unified Google Colab compute offload runner for content-engine.',
    )
    parser.add_argument('--root', type=Path, default=None, help='Workspace root directory (auto-detected by default)')
    sub = parser.add_subparsers(dest='subcommand', required=True)

    p_auth = sub.add_parser('auth', help='One-time OAuth2 login for personal Google AI Pro Colab')
    p_auth.add_argument('--write-env', action='store_true', help='Save COLAB_REFRESH_TOKEN directly into root .env (0600)')

    sub.add_parser('check', help='Verify colab CLI, credentials, SSH key, sessions, and CCU balance')
    sub.add_parser('status', help='Show local warm-session state and live Colab sessions')

    p_up = sub.add_parser('up', help='Warm up a shared Colab session proactively')
    p_up.add_argument('--tier', choices=('cpu', 'gpu'), default='cpu')
    p_up.add_argument('--gpu', default=None, help='GPU accelerator (T4, L4, G4, A100, H100)')
    p_up.add_argument('--bootstrap', default='', help='Comma-separated bootstrap modules (hyperframes,blender,rea-video,align,playwright)')

    p_down = sub.add_parser('down', help='Stop warm Colab session(s) immediately to conserve CCU')
    p_down.add_argument('--session', default='all', help='Session name (ce-cpu, ce-gpu, or all)')

    p_run = sub.add_parser('run', help='Run an arbitrary command on Colab with incremental sync')
    p_run.add_argument('--workload', choices=tuple(WORKLOAD_SPECS.keys()), default='custom')
    p_run.add_argument('--scope', required=True, help='Isolated remote workspace scope name (e.g. episode slug)')
    p_run.add_argument('--sync', action='append', default=[], help='Relative path under root to sync up (repeatable)')
    p_run.add_argument('--pull', action='append', default=[], help='Relative path under remote scope to pull back (repeatable)')
    p_run.add_argument('--tier', choices=('cpu', 'gpu'), default=None)
    p_run.add_argument('--gpu', default=None, help='Explicit GPU accelerator override (T4, L4, G4, A100, H100)')
    p_run.add_argument('--bootstrap', default='', help='Extra comma-separated bootstrap modules')
    p_run.add_argument('--local', action='store_true', help='Force local execution instead of Colab')
    p_run.add_argument('--strict-remote', action='store_true', help='Disable local fallback when Colab is unavailable')
    p_run.add_argument('--teardown', action='store_true', help='Stop the Colab session immediately after this job')
    p_run.add_argument('--webgl', action='store_true', help='Treat job as WebGL/GPU-required')
    p_run.add_argument('--install-fonts', action='store_true', help='Register synced font files on remote Colab')
    p_run.add_argument('--local-cmd', default=None, help='Optional shell command used for local fallback / --local')
    p_run.add_argument('command', nargs='*', help='Remote command after `--`')

    p_hf = sub.add_parser('hyperframes', help='Offload HyperFrames render/snapshot for an episode')
    p_hf.add_argument('slug', help='Production slug under productions/<slug>')
    p_hf.add_argument('--board', default=None, help='Optional board slug to sync shared fonts/assets')
    p_hf.add_argument('--webgl', action='store_true', help='Force GPU runtime for Three.js / WebGL scenes')
    p_hf.add_argument('--gpu', default=None, help='GPU override (T4, L4, A100)')
    p_hf.add_argument('--sync', action='append', default=[])
    p_hf.add_argument('--pull', action='append', default=[])
    p_hf.add_argument('--local', action='store_true')
    p_hf.add_argument('--strict-remote', action='store_true')
    p_hf.add_argument('--teardown', action='store_true')
    p_hf.add_argument('command', nargs='*', help='HyperFrames command after `--` (e.g. `-- render`)')

    p_bl = sub.add_parser('blender', help='Offload Blender 5.2 LTS headless execution')
    p_bl.add_argument('slug', help='Production or asset slug')
    p_bl.add_argument('--gpu', default=None, help='GPU override (default T4; supports L4, A100)')
    p_bl.add_argument('--sync', action='append', default=[])
    p_bl.add_argument('--pull', action='append', default=[])
    p_bl.add_argument('--local', action='store_true')
    p_bl.add_argument('--teardown', action='store_true')
    p_bl.add_argument('command', nargs='*', help='Blender arguments after `--`')

    p_rv = sub.add_parser('rea-video', help='Offload rea-video[ocr,asr] reference video analysis')
    p_rv.add_argument('target', help='Relative path to reference video file or folder')
    p_rv.add_argument('--out', default=None, help='Relative output directory (default references/_analysis)')
    p_rv.add_argument('--gpu', default=None, help='GPU override (default T4)')
    p_rv.add_argument('--sync', action='append', default=[])
    p_rv.add_argument('--pull', action='append', default=[])
    p_rv.add_argument('--local', action='store_true')
    p_rv.add_argument('--teardown', action='store_true')
    p_rv.add_argument('command', nargs='*', help='Optional raw rea-video arguments after `--`')

    p_al = sub.add_parser('align', help='Offload align_narration.py ML forced alignment')
    p_al.add_argument('slug', help='Production slug under productions/<slug>')
    p_al.add_argument('--gpu', default=None, help='GPU override (default T4)')
    p_al.add_argument('--sync', action='append', default=[])
    p_al.add_argument('--pull', action='append', default=[])
    p_al.add_argument('--local', action='store_true')
    p_al.add_argument('--strict-remote', action='store_true')
    p_al.add_argument('--teardown', action='store_true')
    p_al.add_argument('command', nargs='*', help='align_narration.py arguments after `--`')

    p_ff = sub.add_parser('ffmpeg', help='Offload heavy FFmpeg processing')
    p_ff.add_argument('slug', help='Production slug')
    p_ff.add_argument('--gpu', default=None)
    p_ff.add_argument('--sync', action='append', default=[])
    p_ff.add_argument('--pull', action='append', default=[])
    p_ff.add_argument('--local', action='store_true')
    p_ff.add_argument('--strict-remote', action='store_true')
    p_ff.add_argument('--teardown', action='store_true')
    p_ff.add_argument('command', nargs='*', help='FFmpeg arguments after `--`')

    parser._subparser_map = {
        'run': p_run,
        'hyperframes': p_hf,
        'blender': p_bl,
        'rea-video': p_rv,
        'align': p_al,
        'ffmpeg': p_ff,
    }

    p_reap = sub.add_parser('_reap', help=argparse.SUPPRESS)
    p_reap.add_argument('--session', required=True)
    p_reap.add_argument('--idle-minutes', type=int, default=DEFAULT_IDLE_MINUTES)

    return parser


def main(argv: Sequence[str] | None = None) -> int:
    parser = build_parser()
    args = parser.parse_args(argv)
    root = (args.root or env_loader.find_project_root()).resolve()

    try:
        if args.subcommand == 'auth':
            return run_interactive_auth(root, write_env=args.write_env)
        if args.subcommand == 'check':
            return cmd_check(root)
        if args.subcommand == 'status':
            return cmd_status(root)
        if args.subcommand == 'up':
            return cmd_up(args, root)
        if args.subcommand == 'down':
            return cmd_down(args, root)
        if args.subcommand == '_reap':
            return cmd_reap(args, root)

        if args.subcommand == 'run':
            cmd_tokens = _strip_leading_dashdash(args.command)
            if not cmd_tokens:
                raise ValueError('Provide the remote command after `--`')
            remote_cmd = cmd_tokens[0] if len(cmd_tokens) == 1 else shlex.join(cmd_tokens)
            local_cmd = ['bash', '-lc', args.local_cmd] if args.local_cmd else None
            extra_boot = [m.strip() for m in args.bootstrap.split(',') if m.strip()]
            res = run_offload_job(
                root=root,
                workload=args.workload,
                scope=args.scope,
                remote_cmd=remote_cmd,
                sync_paths=[Path(p) for p in args.sync],
                pull_paths=list(args.pull),
                local_cmd=local_cmd,
                requested_gpu=args.gpu,
                requested_tier=args.tier,
                extra_bootstraps=extra_boot,
                force_local=args.local,
                strict_remote=args.strict_remote,
                teardown=args.teardown,
                webgl=args.webgl,
                install_local_fonts=args.install_fonts,
            )
        elif args.subcommand == 'hyperframes':
            res = _preset_hyperframes(args, root)
        elif args.subcommand == 'blender':
            res = _preset_blender(args, root)
        elif args.subcommand == 'rea-video':
            res = _preset_rea_video(args, root)
        elif args.subcommand == 'align':
            res = _preset_align(args, root)
        elif args.subcommand == 'ffmpeg':
            res = _preset_ffmpeg(args, root)
        else:
            parser.error(f'Unknown subcommand: {args.subcommand}')
            return 2

        print(json.dumps(res, indent=2))
        return int(res.get('returncode', 0))
    except (ValueError, ColabRunnerError) as exc:
        print(json.dumps({'status': 'error', 'message': str(exc)}, indent=2))
        return getattr(exc, 'returncode', 1) or 1


if __name__ == '__main__':
    raise SystemExit(main())
