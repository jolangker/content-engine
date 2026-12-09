"""Shared models, credential helpers, and HTTP transport for platform insight adapters.

Uses only the Python standard library and never prints or embeds access tokens in error messages.
"""
from __future__ import annotations

from dataclasses import dataclass, field
import json
import re
from typing import Any
import urllib.error
import urllib.parse
import urllib.request


USER_AGENT = 'content-engine/1.0'
DEFAULT_HTTP_TIMEOUT = 30
PLACEHOLDER_PREFIXES = ('your-', 'replace-with-', '<')


class InsightsAdapterError(RuntimeError):
    """Raised when a platform insights API call or credential lookup fails."""

    def __init__(
        self,
        message: str,
        *,
        platform: str | None = None,
        status: int | None = None,
        body: object = None,
    ) -> None:
        super().__init__(message)
        self.platform = platform
        self.status = status
        self.body = body


@dataclass(frozen=True)
class ChannelInfo:
    platform: str
    handle: str
    external_id: str
    display_name: str
    token_env_key: str
    extra: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class MetricSnapshot:
    views: int | None = None
    reach: int | None = None
    likes: int | None = None
    comments: int | None = None
    shares: int | None = None
    saves: int | None = None
    replays: int | None = None
    avg_watch_sec: float | None = None
    avg_view_pct: float | None = None
    total_watch_sec: float | None = None
    skip_rate_3s: float | None = None
    subs_gained: int | None = None
    raw: dict[str, Any] = field(default_factory=dict)


@dataclass(frozen=True)
class PostRecord:
    platform: str
    external_post_id: str
    handle: str
    title: str
    caption: str
    permalink: str
    published_at: str | None
    duration_sec: float | None
    metrics: MetricSnapshot

    @property
    def post_key(self) -> str:
        return f'{self.platform}:{self.external_post_id}'


@dataclass(frozen=True)
class CommentRecord:
    platform: str
    external_post_id: str
    external_comment_id: str
    parent_comment_id: str | None = None
    author: str | None = None
    text: str = ''
    like_count: int | None = None
    reply_count: int | None = None
    published_at: str | None = None
    raw: dict[str, Any] = field(default_factory=dict)

    @property
    def post_key(self) -> str:
        return f'{self.platform}:{self.external_post_id}'

    @property
    def comment_key(self) -> str:
        return f'{self.platform}:{self.external_comment_id}'


def normalize_handle(value: str | None) -> str:
    """Normalize a channel handle or page name for case-insensitive matching."""
    cleaned = (value or '').strip().lstrip('@')
    cleaned = re.sub(r'\s+', ' ', cleaned)
    return cleaned.lower()


def normalize_env_suffix(alias: str | None) -> str:
    """Convert an alias, board slug, or handle into an uppercase env var suffix."""
    cleaned = re.sub(r'[^A-Za-z0-9]+', '_', (alias or '').strip()).strip('_').upper()
    return cleaned


def is_placeholder_value(value: str | None) -> bool:
    cleaned = (value or '').strip()
    if not cleaned:
        return True
    lowered = cleaned.lower()
    return any(lowered.startswith(prefix) for prefix in PLACEHOLDER_PREFIXES)


def resolve_aliased_secret(
    env: dict[str, str],
    base_key: str,
    *,
    token_env_key: str | None = None,
    aliases: tuple[str | None, ...] = (),
) -> tuple[str | None, str | None]:
    """Resolve a credential from env with explicit key -> aliased key(s) -> base key precedence.

    Returns ``(secret_value, resolved_env_key)`` or ``(None, None)``.
    """
    candidates: list[str] = []
    if token_env_key and token_env_key.strip():
        candidates.append(token_env_key.strip())
    for alias in aliases:
        suffix = normalize_env_suffix(alias)
        if suffix:
            key = f'{base_key}_{suffix}'
            if key not in candidates:
                candidates.append(key)
    if base_key not in candidates:
        candidates.append(base_key)

    for key in candidates:
        raw = env.get(key, '').strip()
        if not is_placeholder_value(raw):
            return raw, key
    return None, None


def redact_url(url: str) -> str:
    """Remove sensitive query parameters such as access_token before formatting errors."""
    parsed = urllib.parse.urlsplit(url)
    if not parsed.query:
        return url
    pairs = urllib.parse.parse_qsl(parsed.query, keep_blank_values=True)
    redacted = [
        (k, '<redacted>' if k.lower() in {'access_token', 'client_secret', 'refresh_token', 'key'} else v)
        for k, v in pairs
    ]
    return urllib.parse.urlunsplit(
        (parsed.scheme, parsed.netloc, parsed.path, urllib.parse.urlencode(redacted), parsed.fragment)
    )


def parse_json_body(raw: bytes) -> object:
    text = raw.decode('utf-8', errors='replace').strip()
    if not text:
        return None
    try:
        return json.loads(text)
    except json.JSONDecodeError:
        return text


def http_json(
    url: str,
    *,
    method: str = 'GET',
    headers: dict[str, str] | None = None,
    form_data: dict[str, str] | None = None,
    timeout: int = DEFAULT_HTTP_TIMEOUT,
    opener=None,
    platform: str | None = None,
) -> Any:
    """Perform an HTTP request expecting JSON, raising InsightsAdapterError on failure."""
    req_headers = {
        'Accept': 'application/json',
        'User-Agent': USER_AGENT,
    }
    if headers:
        req_headers.update(headers)

    body_bytes: bytes | None = None
    if form_data is not None:
        body_bytes = urllib.parse.urlencode(form_data).encode('utf-8')
        req_headers.setdefault('Content-Type', 'application/x-www-form-urlencoded')

    request = urllib.request.Request(url, data=body_bytes, headers=req_headers, method=method)
    open_fn = opener or urllib.request.urlopen
    try:
        with open_fn(request, timeout=timeout) as response:
            parsed = parse_json_body(response.read())
    except urllib.error.HTTPError as exc:
        parsed_err = parse_json_body(exc.read())
        detail = _extract_error_detail(parsed_err)
        suffix = f': {detail}' if detail else ''
        raise InsightsAdapterError(
            f'HTTP {exc.code} calling {redact_url(url)}{suffix}',
            platform=platform,
            status=exc.code,
            body=parsed_err,
        ) from None
    except urllib.error.URLError as exc:
        raise InsightsAdapterError(
            f'Network error calling {redact_url(url)}: {exc.reason}',
            platform=platform,
        ) from None

    return parsed


def _extract_error_detail(body: object) -> str:
    if isinstance(body, dict):
        err = body.get('error')
        if isinstance(err, dict):
            msg = err.get('message') or err.get('status') or ''
            code = err.get('code')
            subcode = err.get('error_subcode')
            parts = [str(msg).strip()] if msg else []
            if code is not None:
                parts.append(f'code={code}')
            if subcode is not None:
                parts.append(f'subcode={subcode}')
            return ' '.join(parts)
        if isinstance(err, str):
            desc = body.get('error_description')
            return f'{err}: {desc}' if desc else err
    if isinstance(body, str):
        return body[:240]
    return ''


def safe_int(value: Any) -> int | None:
    if value is None or value == '':
        return None
    try:
        return int(round(float(value)))
    except (TypeError, ValueError):
        return None


def safe_float(value: Any) -> float | None:
    if value is None or value == '':
        return None
    try:
        return float(value)
    except (TypeError, ValueError):
        return None
