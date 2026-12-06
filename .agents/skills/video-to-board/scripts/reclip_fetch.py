#!/usr/bin/env python3
"""Self-hosted ReClip API client for fetching reference videos into video-to-board.

Wraps the ReClip REST API (reclip-api.yaml) using only the Python standard library:
- POST /api/info          -> video metadata & resolution list (60s timeout)
- POST /api/playlist      -> extract video URLs from a playlist (60s timeout)
- POST /api/download      -> start async yt-dlp + ffmpeg download job
- GET  /api/status/{id}   -> poll job state (downloading | done | error)
- GET  /api/file/{id}     -> stream finished mp4/mp3 binary attachment

Loads RECLIP_BASE_URL and RECLIP_API_KEY via env_loader.py (Doppler REST API first,
per-key fallback to root .env) and never prints or leaks RECLIP_API_KEY.
"""
from __future__ import annotations

import argparse
from dataclasses import dataclass
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import sys
import time
from typing import Callable, Sequence
import urllib.error
import urllib.parse
import urllib.request

_SHARED_SCRIPTS_DIR = Path(__file__).resolve().parents[2] / 'shortform-production' / 'scripts'
if str(_SHARED_SCRIPTS_DIR) not in sys.path:
    sys.path.insert(0, str(_SHARED_SCRIPTS_DIR))
import env_loader  # noqa: E402


USER_AGENT = 'content-engine/1.0'
DEFAULT_INFO_TIMEOUT = 60.0
DEFAULT_DOWNLOAD_TIMEOUT = 300.0
DEFAULT_POLL_INTERVAL = 2.0
DEFAULT_FILE_TIMEOUT = 120.0
DEFAULT_CHUNK_SIZE = 64 * 1024

CONFIG_KEYS = (
    'RECLIP_BASE_URL',
    'RECLIP_API_KEY',
)
PLACEHOLDER_VALUES = {
    '',
    'your-reclip-base-url',
    'https://your-reclip-host',
    'your-reclip-api-key',
    '<bearer_token>',
}
INVALID_FILENAME_CHARS = re.compile(r'[\\/:*?"<>|\x00-\x1f]+')
CONTENT_DISPOSITION_STAR = re.compile(r"filename\*\s*=\s*([^']*)''([^;]+)", re.IGNORECASE)
CONTENT_DISPOSITION_PLAIN = re.compile(r'filename\s*=\s*"([^"]+)"|filename\s*=\s*([^;]+)', re.IGNORECASE)


class ReClipError(RuntimeError):
    def __init__(self, message: str, *, status: int | None = None, body: object = None):
        super().__init__(message)
        self.status = status
        self.body = body


@dataclass(frozen=True)
class ReClipConfig:
    base_url: str
    api_key: str
    env_source: str = 'unknown'
    doppler_ok: bool = False
    doppler_error: str | None = None


def _clean_value(env: dict[str, str], key: str) -> str:
    raw = env.get(key, '').strip()
    if raw.lower() in PLACEHOLDER_VALUES:
        return ''
    return raw


def normalize_base_url(url: str) -> str:
    cleaned = url.strip().rstrip('/')
    parsed = urllib.parse.urlparse(cleaned)
    if parsed.scheme not in ('http', 'https') or not parsed.netloc:
        raise ReClipError(f'Invalid RECLIP_BASE_URL (must be http:// or https://): {url!r}')
    return cleaned


def load_config(root: Path | None = None, *, opener=None) -> tuple[ReClipConfig | None, dict[str, object]]:
    project_root = (root or env_loader.find_project_root()).resolve()
    env, meta = env_loader.load_env(project_root, opener=opener)
    base_url = _clean_value(env, 'RECLIP_BASE_URL')
    api_key = _clean_value(env, 'RECLIP_API_KEY')
    missing = [
        key
        for key, val in (('RECLIP_BASE_URL', base_url), ('RECLIP_API_KEY', api_key))
        if not val
    ]
    report: dict[str, object] = {
        'root': str(project_root),
        'env_source': meta.get('source', 'none'),
        'doppler_ok': bool(meta.get('doppler_ok', False)),
        'dotenv_loaded': bool(meta.get('dotenv_loaded', False)),
        'doppler_error': meta.get('doppler_error'),
        'base_url': base_url or None,
        'api_key_configured': bool(api_key),
        'missing_keys': missing,
        'configured': not missing,
    }
    if missing:
        return None, report
    normalized = normalize_base_url(base_url)
    report['base_url'] = normalized
    config = ReClipConfig(
        base_url=normalized,
        api_key=api_key,
        env_source=str(meta.get('source', 'unknown')),
        doppler_ok=bool(meta.get('doppler_ok', False)),
        doppler_error=meta.get('doppler_error') if isinstance(meta.get('doppler_error'), str) else None,
    )
    return config, report


def require_config(root: Path | None = None, *, opener=None) -> ReClipConfig:
    config, report = load_config(root, opener=opener)
    if config is not None:
        return config
    missing = ', '.join(report['missing_keys']) if isinstance(report.get('missing_keys'), list) else 'RECLIP_BASE_URL, RECLIP_API_KEY'
    detail = f" (Doppler error: {report['doppler_error']})" if report.get('doppler_error') else ''
    raise ReClipError(
        f'ReClip configuration incomplete: missing {missing}. '
        f'Set them in Doppler (primary) or project root .env{detail}.'
    )


def sanitize_filename(name: str, *, default_ext: str = '.mp4', fallback_stem: str = 'reference') -> str:
    leaf = Path(name.replace('\\', '/')).name.strip()
    cleaned = INVALID_FILENAME_CHARS.sub(' ', leaf)
    cleaned = re.sub(r'\s+', ' ', cleaned).strip(' .')
    if not cleaned:
        cleaned = fallback_stem
    stem = Path(cleaned).stem.strip(' .')
    suffix = Path(cleaned).suffix.lower()
    if not stem:
        stem = fallback_stem
    if not suffix:
        suffix = default_ext if default_ext.startswith('.') else f'.{default_ext}'
    if len(stem) > 120:
        stem = stem[:120].rstrip(' .')
    return f'{stem}{suffix}'


def extract_filename_from_content_disposition(header: str | None) -> str | None:
    if not header:
        return None
    star = CONTENT_DISPOSITION_STAR.search(header)
    if star:
        raw_val = star.group(2).strip().strip('"')
        decoded = urllib.parse.unquote(raw_val)
        if decoded:
            return decoded
    plain = CONTENT_DISPOSITION_PLAIN.search(header)
    if plain:
        raw_val = (plain.group(1) or plain.group(2) or '').strip()
        if raw_val:
            return raw_val
    return None


def resolve_output_path(dest_dir: Path, filename: str, *, overwrite: bool = False) -> Path:
    dest_dir.mkdir(parents=True, exist_ok=True)
    candidate = dest_dir / filename
    if overwrite or not candidate.exists():
        return candidate
    stem = candidate.stem
    suffix = candidate.suffix
    index = 2
    while True:
        alt = dest_dir / f'{stem}-{index}{suffix}'
        if not alt.exists():
            return alt
        index += 1


def select_format_id(formats: Sequence[dict[str, object]], max_height: int | None) -> str | None:
    if not max_height or not formats:
        return None
    valid: list[tuple[int, str]] = []
    for item in formats:
        if not isinstance(item, dict):
            continue
        fmt_id = item.get('id')
        height = item.get('height')
        if isinstance(fmt_id, str) and fmt_id.strip() and isinstance(height, (int, float)) and height > 0:
            valid.append((int(height), fmt_id.strip()))
    if not valid:
        return None
    within_cap = [pair for pair in valid if pair[0] <= max_height]
    if within_cap:
        within_cap.sort(key=lambda pair: pair[0], reverse=True)
        return within_cap[0][1]
    valid.sort(key=lambda pair: pair[0])
    return valid[0][1]


def deduplicate_urls(urls: Sequence[str]) -> list[str]:
    seen: set[str] = set()
    ordered: list[str] = []
    for raw in urls:
        cleaned = raw.strip()
        if cleaned and cleaned not in seen:
            seen.add(cleaned)
            ordered.append(cleaned)
    return ordered


class ReClipClient:
    def __init__(
        self,
        config: ReClipConfig,
        *,
        opener=None,
        sleep_fn: Callable[[float], None] = time.sleep,
        monotonic_fn: Callable[[], float] = time.monotonic,
    ):
        self.config = config
        self._opener = opener or urllib.request.urlopen
        self._sleep = sleep_fn
        self._monotonic = monotonic_fn

    def _headers(self, *, accept: str = 'application/json', content_type: str | None = None) -> dict[str, str]:
        headers = {
            'Authorization': f'Bearer {self.config.api_key}',
            'Accept': accept,
            'User-Agent': USER_AGENT,
        }
        if content_type:
            headers['Content-Type'] = content_type
        return headers

    def _url(self, path: str) -> str:
        rel = path if path.startswith('/') else f'/{path}'
        return f'{self.config.base_url}{rel}'

    def _parse_error(self, exc: urllib.error.HTTPError) -> ReClipError:
        raw = ''
        parsed: object = None
        try:
            raw = exc.read().decode('utf-8', errors='replace')
            parsed = json.loads(raw) if raw.strip() else None
        except Exception:
            parsed = raw or None

        server_msg = ''
        if isinstance(parsed, dict) and parsed.get('error'):
            server_msg = str(parsed['error'])
        elif isinstance(raw, str) and raw.strip():
            server_msg = raw.strip()[:240]

        if exc.code == 401:
            return ReClipError(
                'ReClip authentication failed (HTTP 401): check RECLIP_API_KEY in Doppler or .env',
                status=401,
                body=parsed,
            )
        if exc.code == 404:
            detail = f': {server_msg}' if server_msg else ''
            return ReClipError(
                f'ReClip resource not found (HTTP 404){detail} '
                '(job state is in-memory and files expire after 24h)',
                status=404,
                body=parsed,
            )
        if exc.code == 400:
            detail = f': {server_msg}' if server_msg else ''
            return ReClipError(f'ReClip request failed (HTTP 400){detail}', status=400, body=parsed)
        detail = f': {server_msg}' if server_msg else ''
        return ReClipError(f'ReClip API error (HTTP {exc.code}){detail}', status=exc.code, body=parsed)

    def _request_json(
        self,
        method: str,
        path: str,
        *,
        payload: dict[str, object] | None = None,
        timeout: float = DEFAULT_INFO_TIMEOUT,
    ) -> dict[str, object]:
        data = None
        content_type = None
        if payload is not None:
            data = json.dumps(payload).encode('utf-8')
            content_type = 'application/json'
        req = urllib.request.Request(
            self._url(path),
            data=data,
            method=method,
            headers=self._headers(accept='application/json', content_type=content_type),
        )
        try:
            with self._opener(req, timeout=timeout) as resp:
                raw = resp.read().decode('utf-8', errors='replace')
        except urllib.error.HTTPError as exc:
            raise self._parse_error(exc) from None
        except urllib.error.URLError as exc:
            raise ReClipError(f'ReClip API unreachable at {self.config.base_url}: {exc.reason}') from None
        except TimeoutError:
            raise ReClipError(f'ReClip API request timed out after {timeout:.0f}s ({method} {path})') from None

        try:
            parsed = json.loads(raw)
        except json.JSONDecodeError:
            raise ReClipError(f'ReClip API returned invalid JSON for {method} {path}') from None
        if not isinstance(parsed, dict):
            raise ReClipError(f'ReClip API returned unexpected JSON type for {method} {path}')
        return parsed

    def ping(self, *, timeout: float = 15.0) -> dict[str, object]:
        """Verify reachability and Bearer auth using GET /api/status/{probe_id}.

        A valid RECLIP_API_KEY passes auth middleware and returns HTTP 404 for the
        non-existent probe job_id; an invalid key returns HTTP 401.
        """
        probe_path = '/api/status/__reclip_auth_probe__'
        req = urllib.request.Request(
            self._url(probe_path),
            method='GET',
            headers=self._headers(accept='application/json'),
        )
        try:
            with self._opener(req, timeout=timeout) as resp:
                status = getattr(resp, 'status', 200)
                return {'ok': True, 'status': int(status), 'detail': 'Reachable and authenticated'}
        except urllib.error.HTTPError as exc:
            if exc.code == 404:
                return {'ok': True, 'status': 404, 'detail': 'Reachable and authenticated (probe job not found as expected)'}
            if exc.code == 401:
                return {'ok': False, 'status': 401, 'detail': 'Authentication failed (HTTP 401): check RECLIP_API_KEY'}
            return {'ok': False, 'status': exc.code, 'detail': f'Unexpected HTTP {exc.code} from ReClip'}
        except urllib.error.URLError as exc:
            return {'ok': False, 'status': None, 'detail': f'Unreachable: {exc.reason}'}
        except TimeoutError:
            return {'ok': False, 'status': None, 'detail': f'Timed out after {timeout:.0f}s'}

    def get_info(self, url: str, *, timeout: float = DEFAULT_INFO_TIMEOUT) -> dict[str, object]:
        cleaned = url.strip()
        if not cleaned:
            raise ValueError('URL must not be empty')
        return self._request_json('POST', '/api/info', payload={'url': cleaned}, timeout=timeout)

    def get_playlist(self, url: str, *, timeout: float = DEFAULT_INFO_TIMEOUT) -> list[str]:
        cleaned = url.strip()
        if not cleaned:
            raise ValueError('Playlist URL must not be empty')
        data = self._request_json('POST', '/api/playlist', payload={'url': cleaned}, timeout=timeout)
        raw_urls = data.get('urls')
        if not isinstance(raw_urls, list):
            return []
        return deduplicate_urls([str(item) for item in raw_urls if isinstance(item, str)])

    def start_download(
        self,
        url: str,
        *,
        fmt: str = 'video',
        format_id: str | None = None,
        title: str | None = None,
        timeout: float = DEFAULT_INFO_TIMEOUT,
    ) -> str:
        cleaned = url.strip()
        if not cleaned:
            raise ValueError('URL must not be empty')
        if fmt not in ('video', 'audio'):
            raise ValueError(f'Unsupported format {fmt!r}; expected "video" or "audio"')
        body: dict[str, object] = {'url': cleaned, 'format': fmt}
        if format_id:
            body['format_id'] = format_id
        if title:
            body['title'] = title
        data = self._request_json('POST', '/api/download', payload=body, timeout=timeout)
        job_id = data.get('job_id')
        if not isinstance(job_id, str) or not job_id.strip():
            raise ReClipError('ReClip /api/download response missing job_id', body=data)
        return job_id.strip()

    def get_status(self, job_id: str, *, timeout: float = 30.0) -> dict[str, object]:
        quoted = urllib.parse.quote(job_id, safe='')
        return self._request_json('GET', f'/api/status/{quoted}', timeout=timeout)

    def wait_for_job(
        self,
        job_id: str,
        *,
        poll_interval: float = DEFAULT_POLL_INTERVAL,
        timeout: float = DEFAULT_DOWNLOAD_TIMEOUT,
    ) -> dict[str, object]:
        deadline = self._monotonic() + max(1.0, timeout)
        interval = max(0.1, poll_interval)
        while True:
            status_data = self.get_status(job_id)
            state = str(status_data.get('status', '')).strip().lower()
            if state == 'done':
                return status_data
            if state == 'error':
                err_msg = status_data.get('error') or 'Unknown download error'
                raise ReClipError(f'ReClip job {job_id} failed: {err_msg}', body=status_data)
            remaining = deadline - self._monotonic()
            if remaining <= 0:
                raise ReClipError(
                    f'ReClip job {job_id} timed out after {timeout:.0f}s (last status: {state or "unknown"})',
                    body=status_data,
                )
            self._sleep(min(interval, remaining))

    def download_file(
        self,
        job_id: str,
        dest_dir: Path,
        *,
        fmt: str = 'video',
        preferred_filename: str | None = None,
        fallback_filename: str | None = None,
        overwrite: bool = False,
        timeout: float = DEFAULT_FILE_TIMEOUT,
    ) -> tuple[Path, int]:
        quoted = urllib.parse.quote(job_id, safe='')
        req = urllib.request.Request(
            self._url(f'/api/file/{quoted}'),
            method='GET',
            headers=self._headers(accept='*/*'),
        )
        default_ext = '.mp3' if fmt == 'audio' else '.mp4'
        dest_dir.mkdir(parents=True, exist_ok=True)
        part_path = dest_dir / f'.reclip-{job_id}.part'
        total_bytes = 0

        try:
            with self._opener(req, timeout=timeout) as resp:
                header_name = None
                headers_obj = getattr(resp, 'headers', None)
                if headers_obj is not None and hasattr(headers_obj, 'get'):
                    header_name = extract_filename_from_content_disposition(
                        headers_obj.get('Content-Disposition')
                    )
                chosen_raw = preferred_filename or header_name or fallback_filename or f'{job_id}{default_ext}'
                safe_name = sanitize_filename(chosen_raw, default_ext=default_ext, fallback_stem=job_id)
                final_path = resolve_output_path(dest_dir, safe_name, overwrite=overwrite)

                with part_path.open('wb') as handle:
                    while True:
                        chunk = resp.read(DEFAULT_CHUNK_SIZE)
                        if not chunk:
                            break
                        handle.write(chunk)
                        total_bytes += len(chunk)

            if total_bytes == 0:
                raise ReClipError(f'ReClip returned empty file for job {job_id}')
            part_path.replace(final_path)
            return final_path, total_bytes
        except urllib.error.HTTPError as exc:
            part_path.unlink(missing_ok=True)
            raise self._parse_error(exc) from None
        except urllib.error.URLError as exc:
            part_path.unlink(missing_ok=True)
            raise ReClipError(f'ReClip file transfer failed for job {job_id}: {exc.reason}') from None
        except Exception:
            part_path.unlink(missing_ok=True)
            raise

    def fetch_url(
        self,
        url: str,
        dest_dir: Path,
        *,
        fmt: str = 'video',
        format_id: str | None = None,
        max_height: int | None = None,
        preferred_filename: str | None = None,
        fetch_info: bool = True,
        poll_interval: float = DEFAULT_POLL_INTERVAL,
        download_timeout: float = DEFAULT_DOWNLOAD_TIMEOUT,
        overwrite: bool = False,
    ) -> dict[str, object]:
        info: dict[str, object] | None = None
        selected_format_id = format_id
        title: str | None = None

        need_info = fetch_info or (fmt == 'video' and max_height is not None and not format_id)
        if need_info:
            info = self.get_info(url)
            raw_title = info.get('title')
            if isinstance(raw_title, str) and raw_title.strip():
                title = raw_title.strip()
            if fmt == 'video' and not selected_format_id and max_height is not None:
                raw_formats = info.get('formats')
                if isinstance(raw_formats, list):
                    selected_format_id = select_format_id(raw_formats, max_height)

        job_id = self.start_download(
            url,
            fmt=fmt,
            format_id=selected_format_id,
            title=title,
        )
        status_data = self.wait_for_job(
            job_id,
            poll_interval=poll_interval,
            timeout=download_timeout,
        )
        status_filename = status_data.get('filename') if isinstance(status_data.get('filename'), str) else None
        fallback_name = status_filename or (f'{title}.mp3' if (title and fmt == 'audio') else (f'{title}.mp4' if title else None))
        saved_path, byte_count = self.download_file(
            job_id,
            dest_dir,
            fmt=fmt,
            preferred_filename=preferred_filename,
            fallback_filename=fallback_name,
            overwrite=overwrite,
        )
        return {
            'ok': True,
            'url': url,
            'job_id': job_id,
            'format': fmt,
            'format_id': selected_format_id,
            'path': str(saved_path),
            'filename': saved_path.name,
            'bytes': byte_count,
            'title': info.get('title') if info else title,
            'uploader': info.get('uploader') if info else None,
            'duration': info.get('duration') if info else None,
            'thumbnail': info.get('thumbnail') if info else None,
        }


def _build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        prog='reclip_fetch.py',
        description='Fetch reference videos or audio through self-hosted ReClip API.',
    )
    parser.add_argument('--root', type=Path, default=None, help='Project root for .env/Doppler lookup')
    sub = parser.add_subparsers(dest='command', required=True)

    p_check = sub.add_parser('check', help='Verify ReClip configuration from Doppler/.env')
    p_check.add_argument('--ping', action='store_true', help='Also test server reachability and Bearer auth')
    p_check.add_argument('--json', action='store_true', dest='as_json', help='Emit machine-readable JSON')

    p_info = sub.add_parser('info', help='Fetch metadata and available resolutions via POST /api/info')
    p_info.add_argument('url', help='Video URL to inspect')
    p_info.add_argument('--timeout', type=float, default=DEFAULT_INFO_TIMEOUT, help='HTTP timeout in seconds')
    p_info.add_argument('--json', action='store_true', dest='as_json', help='Emit machine-readable JSON')

    p_pl = sub.add_parser('playlist', help='Expand playlist URL into clip URLs via POST /api/playlist')
    p_pl.add_argument('url', help='Playlist URL to expand')
    p_pl.add_argument('--timeout', type=float, default=DEFAULT_INFO_TIMEOUT, help='HTTP timeout in seconds')
    p_pl.add_argument('--json', action='store_true', dest='as_json', help='Emit machine-readable JSON')

    p_dl = sub.add_parser('download', help='Download one or more reference URLs (or playlists) via ReClip')
    p_dl.add_argument('urls', nargs='+', help='One or more video or playlist URLs')
    p_dl.add_argument(
        '--out',
        type=Path,
        default=Path('references') / '_inbox',
        help='Destination directory for downloaded files (default: references/_inbox)',
    )
    p_dl.add_argument('--format', choices=('video', 'audio'), default='video', dest='fmt', help='Download format')
    p_dl.add_argument('--format-id', default=None, help='Explicit format_id from /api/info')
    p_dl.add_argument('--max-height', type=int, default=None, help='Select highest resolution <= N pixels via /api/info')
    p_dl.add_argument('--filename', default=None, help='Explicit output filename (single URL only)')
    p_dl.add_argument('--playlist', action='store_true', help='Expand input URLs through /api/playlist first')
    p_dl.add_argument('--max-items', type=int, default=None, help='Cap total clips downloaded (useful with --playlist)')
    p_dl.add_argument('--no-info', action='store_true', help='Skip /api/info preflight unless needed for --max-height')
    p_dl.add_argument('--poll-interval', type=float, default=DEFAULT_POLL_INTERVAL, help='Status poll interval (seconds)')
    p_dl.add_argument('--timeout', type=float, default=DEFAULT_DOWNLOAD_TIMEOUT, help='Per-job download timeout (seconds)')
    p_dl.add_argument('--overwrite', action='store_true', help='Overwrite existing files with the same name')
    p_dl.add_argument('--manifest', type=Path, default=None, help='Optional path to write JSON provenance manifest')
    p_dl.add_argument('--json', action='store_true', dest='as_json', help='Emit machine-readable JSON')

    return parser


def _print_json(data: object) -> None:
    print(json.dumps(data, indent=2, ensure_ascii=False))


def main(argv: Sequence[str] | None = None, *, opener=None) -> int:
    parser = _build_parser()
    args = parser.parse_args(argv)
    root = args.root.resolve() if args.root else env_loader.find_project_root()

    try:
        if args.command == 'check':
            config, report = load_config(root, opener=opener)
            if args.ping:
                if config is None:
                    report['ping'] = {'ok': False, 'status': None, 'detail': 'Skipped: configuration incomplete'}
                else:
                    report['ping'] = ReClipClient(config, opener=opener).ping()
            if args.as_json:
                _print_json(report)
            else:
                print(f"ReClip configured: {report['configured']} (source: {report['env_source']})")
                print(f"Base URL: {report['base_url'] or '(missing)'}")
                print(f"API key configured: {report['api_key_configured']}")
                if report.get('missing_keys'):
                    print(f"Missing keys: {', '.join(report['missing_keys'])}")
                if report.get('doppler_error'):
                    print(f"Doppler note: {report['doppler_error']}")
                if 'ping' in report:
                    ping = report['ping']
                    print(f"Ping: ok={ping['ok']} status={ping['status']} ({ping['detail']})")
            if not report['configured']:
                return 1
            if args.ping and not report['ping']['ok']:
                return 1
            return 0

        config = require_config(root, opener=opener)
        client = ReClipClient(config, opener=opener)

        if args.command == 'info':
            info = client.get_info(args.url, timeout=args.timeout)
            if args.as_json:
                _print_json(info)
            else:
                print(f"Title: {info.get('title') or '(untitled)'}")
                print(f"Uploader: {info.get('uploader') or '(unknown)'}")
                print(f"Duration: {info.get('duration')}s")
                formats = info.get('formats') or []
                if isinstance(formats, list) and formats:
                    labels = ', '.join(f"{f.get('label')} ({f.get('id')})" for f in formats if isinstance(f, dict))
                    print(f'Formats: {labels}')
            return 0

        if args.command == 'playlist':
            urls = client.get_playlist(args.url, timeout=args.timeout)
            if args.as_json:
                _print_json({'url': args.url, 'count': len(urls), 'urls': urls})
            else:
                print(f'Found {len(urls)} URL(s):')
                for idx, item in enumerate(urls, 1):
                    print(f'  {idx}. {item}')
            return 0

        if args.command == 'download':
            if args.filename and (len(args.urls) > 1 or args.playlist):
                raise ValueError('--filename can only be used with a single non-playlist URL')
            if args.max_items is not None and args.max_items < 1:
                raise ValueError('--max-items must be >= 1')

            target_urls: list[str] = []
            if args.playlist:
                for raw_url in deduplicate_urls(args.urls):
                    expanded = client.get_playlist(raw_url)
                    target_urls.extend(expanded if expanded else [raw_url])
                target_urls = deduplicate_urls(target_urls)
            else:
                target_urls = deduplicate_urls(args.urls)

            if args.max_items is not None:
                target_urls = target_urls[:args.max_items]

            dest_dir = args.out if args.out.is_absolute() else (root / args.out)
            results: list[dict[str, object]] = []
            errors: list[dict[str, object]] = []

            for target_url in target_urls:
                try:
                    item = client.fetch_url(
                        target_url,
                        dest_dir,
                        fmt=args.fmt,
                        format_id=args.format_id,
                        max_height=args.max_height,
                        preferred_filename=args.filename,
                        fetch_info=not args.no_info,
                        poll_interval=args.poll_interval,
                        download_timeout=args.timeout,
                        overwrite=args.overwrite,
                    )
                    results.append(item)
                except (ReClipError, ValueError) as exc:
                    errors.append({'ok': False, 'url': target_url, 'error': str(exc)})

            summary: dict[str, object] = {
                'fetched_at': datetime.now(timezone.utc).isoformat(),
                'base_url': config.base_url,
                'out_dir': str(dest_dir),
                'requested_count': len(target_urls),
                'downloaded_count': len(results),
                'failed_count': len(errors),
                'items': results,
                'errors': errors,
            }
            if args.manifest:
                manifest_path = args.manifest if args.manifest.is_absolute() else (root / args.manifest)
                manifest_path.parent.mkdir(parents=True, exist_ok=True)
                manifest_path.write_text(json.dumps(summary, indent=2, ensure_ascii=False) + '\n', encoding='utf-8')
                summary['manifest'] = str(manifest_path)

            if args.as_json:
                _print_json(summary)
            else:
                for item in results:
                    size_mb = float(item['bytes']) / (1024 * 1024)
                    print(f"Downloaded: {item['path']} ({size_mb:.2f} MiB) <- {item['url']}")
                for err in errors:
                    print(f"Failed: {err['url']} -> {err['error']}", file=sys.stderr)
                if args.manifest:
                    print(f"Manifest: {summary['manifest']}")
            return 0 if not errors else 1

        raise ValueError(f'Unknown command: {args.command}')
    except (ReClipError, ValueError) as exc:
        if getattr(args, 'as_json', False):
            _print_json({'ok': False, 'error': str(exc)})
        else:
            print(f'Error: {exc}', file=sys.stderr)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
