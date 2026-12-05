#!/usr/bin/env python3
"""Turso (libSQL) tracker database client, schema manager, topic claim/lock, and CLI.

Replaces TRACKER.json with a shared Turso database accessed over the Hrana HTTP v2
pipeline API using only the Python standard library (zero pip dependencies). Also
supports local SQLite URLs (``sqlite:///...`` and ``sqlite://:memory:``) so offline
unit tests run against real SQLite with identical SQL semantics.

Credentials resolve through ``env_loader.py`` (Doppler REST API primary, per-key
fallback to root ``.env``):
  - ``TURSO_DATABASE_URL`` (``libsql://...``, ``https://...``, or ``sqlite:///...``)
  - ``TURSO_AUTH_TOKEN`` (required for remote Turso URLs; omitted for local SQLite)
"""
from __future__ import annotations

import argparse
import base64
from dataclasses import dataclass
from datetime import datetime, timedelta, timezone
import json
from pathlib import Path
import re
import sqlite3
import sys
from typing import Any, Sequence
import urllib.error
import urllib.parse
import urllib.request

_SCRIPTS_DIR = str(Path(__file__).resolve().parent)
if _SCRIPTS_DIR not in sys.path:
    sys.path.insert(0, _SCRIPTS_DIR)
import env_loader


USER_AGENT = 'content-engine/1.0'
DEFAULT_HTTP_TIMEOUT = 20
DEFAULT_CLAIM_TTL_MINUTES = 180

TURSO_URL_PLACEHOLDERS = {
    '',
    'your-turso-database-url',
    'libsql://your-db-your-org.turso.io',
    'https://your-db-your-org.turso.io',
}
TURSO_TOKEN_PLACEHOLDERS = {
    '',
    'your-turso-auth-token',
}

BOARD_STATUSES = ('draft', 'awaiting_review', 'approved', 'archived')
PRODUCTION_STAGES = (
    'brief',
    'research',
    'script',
    'storyboard',
    'audio',
    'production',
    'verification',
    'preview',
    'export',
    'content_package',
    'drive_upload',
    'publishing',  # legacy historical stage
)
PRODUCTION_STATUSES = (
    'in_progress',
    'awaiting_review',
    'needs_revision',
    'complete',
    'blocked',
)
AUTO_RELEASE_STATUSES = ('complete', 'awaiting_review', 'blocked')
SLUG_RE = re.compile(r'^[a-z0-9]+(?:-[a-z0-9]+)*$')

SCHEMA_STATEMENTS: tuple[str, ...] = (
    """
    CREATE TABLE IF NOT EXISTS boards (
        slug TEXT PRIMARY KEY,
        status TEXT NOT NULL CHECK (status IN ('draft', 'awaiting_review', 'approved', 'archived')),
        path TEXT NOT NULL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )
    """.strip(),
    """
    CREATE TABLE IF NOT EXISTS productions (
        slug TEXT PRIMARY KEY,
        topic TEXT NOT NULL,
        board TEXT REFERENCES boards(slug) ON UPDATE CASCADE ON DELETE RESTRICT,
        stage TEXT NOT NULL CHECK (stage IN (
            'brief', 'research', 'script', 'storyboard', 'audio',
            'production', 'verification', 'preview', 'export',
            'content_package', 'drive_upload', 'publishing'
        )),
        status TEXT NOT NULL CHECK (status IN (
            'in_progress', 'awaiting_review', 'needs_revision', 'complete', 'blocked'
        )),
        path TEXT NOT NULL,
        claimed_by TEXT,
        claimed_at TEXT,
        claim_expires_at TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL
    )
    """.strip(),
    'CREATE INDEX IF NOT EXISTS idx_productions_board ON productions(board)',
    'CREATE INDEX IF NOT EXISTS idx_productions_stage_status ON productions(stage, status)',
    'CREATE INDEX IF NOT EXISTS idx_productions_claim ON productions(claimed_by, claim_expires_at)',
)

BOARD_COLUMNS = ('slug', 'status', 'path', 'created_at', 'updated_at')
PRODUCTION_COLUMNS = (
    'slug',
    'topic',
    'board',
    'stage',
    'status',
    'path',
    'claimed_by',
    'claimed_at',
    'claim_expires_at',
    'created_at',
    'updated_at',
)
_BOARD_SELECT = ', '.join(BOARD_COLUMNS)
_PRODUCTION_SELECT = ', '.join(PRODUCTION_COLUMNS)


class TrackerDBError(RuntimeError):
    """Base error for tracker database configuration, transport, or SQL failures."""


class TrackerConfigError(TrackerDBError):
    """Raised when TURSO_DATABASE_URL or TURSO_AUTH_TOKEN is missing or invalid."""


class NotFoundError(TrackerDBError):
    """Raised when a board or production slug does not exist."""


class ClaimConflictError(TrackerDBError):
    """Raised when a slug already exists or is actively claimed by another owner."""

    def __init__(self, message: str, *, existing: dict[str, Any] | None = None) -> None:
        super().__init__(message)
        self.existing = existing


def now_utc() -> datetime:
    return datetime.now(timezone.utc).replace(microsecond=0)


def format_iso_utc(dt: datetime) -> str:
    return dt.astimezone(timezone.utc).replace(microsecond=0).isoformat().replace('+00:00', 'Z')


def _validate_slug(slug: str, label: str = 'slug') -> str:
    cleaned = (slug or '').strip()
    if not cleaned or not SLUG_RE.match(cleaned):
        raise ValueError(f'Invalid {label} {slug!r}: use lowercase letters, digits, and hyphens only')
    return cleaned


def _validate_board_status(status: str) -> str:
    cleaned = (status or '').strip()
    if cleaned not in BOARD_STATUSES:
        raise ValueError(f'Invalid board status {status!r}; expected one of {", ".join(BOARD_STATUSES)}')
    return cleaned


def _validate_production_stage(stage: str) -> str:
    cleaned = (stage or '').strip()
    if cleaned not in PRODUCTION_STAGES:
        raise ValueError(f'Invalid production stage {stage!r}; expected one of {", ".join(PRODUCTION_STAGES)}')
    return cleaned


def _validate_production_status(status: str) -> str:
    cleaned = (status or '').strip()
    if cleaned not in PRODUCTION_STATUSES:
        raise ValueError(f'Invalid production status {status!r}; expected one of {", ".join(PRODUCTION_STATUSES)}')
    return cleaned


def _validate_owner(owner: str) -> str:
    cleaned = (owner or '').strip()
    if not cleaned:
        raise ValueError('Claim owner must be a non-empty string')
    return cleaned


def _validate_ttl_minutes(ttl_minutes: int) -> int:
    if isinstance(ttl_minutes, bool) or not isinstance(ttl_minutes, int) or ttl_minutes <= 0:
        raise ValueError('ttl_minutes must be a positive integer')
    return ttl_minutes


def is_claim_active(row: dict[str, Any], *, now_iso: str | None = None) -> bool:
    claimed_by = row.get('claimed_by')
    expires_at = row.get('claim_expires_at')
    if not claimed_by or not expires_at:
        return False
    ref = now_iso or format_iso_utc(now_utc())
    return str(expires_at) > ref


def _annotate_production(row: dict[str, Any], *, now_iso: str | None = None) -> dict[str, Any]:
    out = dict(row)
    out['claim_active'] = is_claim_active(out, now_iso=now_iso)
    return out


def _normalize_turso_http_url(url: str) -> str:
    cleaned = url.strip()
    if cleaned.startswith('libsql://'):
        cleaned = 'https://' + cleaned[len('libsql://'):]
    elif cleaned.startswith('wss://'):
        cleaned = 'https://' + cleaned[len('wss://'):]
    elif cleaned.startswith('ws://'):
        cleaned = 'http://' + cleaned[len('ws://'):]
    cleaned = cleaned.rstrip('/')
    if not cleaned.endswith('/v2/pipeline'):
        cleaned = f'{cleaned}/v2/pipeline'
    return cleaned


def _parse_sqlite_path(url: str, *, root: Path | None = None) -> str:
    cleaned = url.strip()
    if cleaned in ('sqlite://:memory:', 'sqlite:///:memory:', ':memory:'):
        return ':memory:'
    if cleaned.startswith('sqlite:///'):
        raw = cleaned[len('sqlite:///'):]
    elif cleaned.startswith('sqlite://'):
        raw = cleaned[len('sqlite://'):]
    elif cleaned.startswith('file:'):
        raw = cleaned[len('file:'):]
    else:
        raise TrackerConfigError(f'Unsupported SQLite URL: {url!r}')
    raw = urllib.parse.unquote(raw)
    # Handle POSIX absolute paths encoded as sqlite:////abs/path
    if raw.startswith('/') and len(raw) >= 3 and raw[2] == ':':
        # Windows drive like /C:/foo -> C:/foo
        raw = raw[1:]
    path = Path(raw)
    if not path.is_absolute() and root is not None:
        path = (root / path).resolve()
    return str(path)


def is_sqlite_url(url: str) -> bool:
    cleaned = (url or '').strip().lower()
    return cleaned.startswith('sqlite:') or cleaned.startswith('file:') or cleaned == ':memory:'


def _encode_hrana_arg(value: Any) -> dict[str, Any]:
    if value is None:
        return {'type': 'null'}
    if isinstance(value, bool):
        return {'type': 'integer', 'value': '1' if value else '0'}
    if isinstance(value, int):
        return {'type': 'integer', 'value': str(value)}
    if isinstance(value, float):
        return {'type': 'float', 'value': value}
    if isinstance(value, (bytes, bytearray)):
        return {'type': 'blob', 'base64': base64.b64encode(bytes(value)).decode('ascii')}
    return {'type': 'text', 'value': str(value)}


def _decode_hrana_cell(cell: dict[str, Any]) -> Any:
    cell_type = cell.get('type')
    if cell_type == 'null':
        return None
    if cell_type == 'integer':
        raw = cell.get('value')
        return int(raw) if raw is not None else None
    if cell_type == 'float':
        raw = cell.get('value')
        return float(raw) if raw is not None else None
    if cell_type == 'blob':
        b64 = cell.get('base64')
        return base64.b64decode(b64) if b64 is not None else None
    if cell_type == 'text':
        return cell.get('value')
    return cell.get('value')


@dataclass
class QueryResult:
    columns: list[str]
    rows: list[dict[str, Any]]
    affected_row_count: int = 0


class _SqliteBackend:
    """Local SQLite backend for offline tests and local development."""

    def __init__(self, db_path: str) -> None:
        self.db_path = db_path
        if db_path != ':memory:':
            Path(db_path).parent.mkdir(parents=True, exist_ok=True)
        self._conn = sqlite3.connect(db_path)
        self._conn.row_factory = sqlite3.Row
        self._conn.execute('PRAGMA foreign_keys = ON')

    def execute_many(
        self,
        statements: Sequence[tuple[str, Sequence[Any]]],
        *,
        transactional: bool = False,
    ) -> list[QueryResult]:
        results: list[QueryResult] = []
        try:
            if transactional:
                self._conn.execute('BEGIN IMMEDIATE')
            for sql, params in statements:
                cursor = self._conn.execute(sql, tuple(params))
                cols = [desc[0] for desc in (cursor.description or ())]
                rows = [dict(zip(cols, row)) for row in cursor.fetchall()] if cols else []
                affected = cursor.rowcount if cursor.rowcount is not None and cursor.rowcount >= 0 else len(rows)
                results.append(QueryResult(columns=cols, rows=rows, affected_row_count=affected))
            if transactional:
                self._conn.commit()
            else:
                self._conn.commit()
        except sqlite3.Error as exc:
            if transactional:
                self._conn.rollback()
            raise TrackerDBError(f'SQLite error: {exc}') from exc
        return results

    def close(self) -> None:
        self._conn.close()


class _TursoHttpBackend:
    """Turso Hrana HTTP v2 pipeline backend using Python stdlib urllib only."""

    def __init__(
        self,
        database_url: str,
        auth_token: str,
        *,
        timeout: int = DEFAULT_HTTP_TIMEOUT,
        opener=None,
    ) -> None:
        self.pipeline_url = _normalize_turso_http_url(database_url)
        self._auth_token = auth_token.strip()
        self.timeout = timeout
        self._opener = opener or urllib.request.urlopen

    def execute_many(
        self,
        statements: Sequence[tuple[str, Sequence[Any]]],
        *,
        transactional: bool = False,
    ) -> list[QueryResult]:
        requests_payload: list[dict[str, Any]] = [
            {'type': 'execute', 'stmt': {'sql': 'PRAGMA foreign_keys = ON'}},
        ]
        user_indices: list[int] = []

        if transactional:
            requests_payload.append({'type': 'execute', 'stmt': {'sql': 'BEGIN IMMEDIATE'}})

        for sql, params in statements:
            stmt: dict[str, Any] = {'sql': sql}
            if params:
                stmt['args'] = [_encode_hrana_arg(val) for val in params]
            user_indices.append(len(requests_payload))
            requests_payload.append({'type': 'execute', 'stmt': stmt})

        if transactional:
            requests_payload.append({'type': 'execute', 'stmt': {'sql': 'COMMIT'}})

        requests_payload.append({'type': 'close'})
        payload_bytes = json.dumps({'baton': None, 'requests': requests_payload}).encode('utf-8')
        req = urllib.request.Request(
            self.pipeline_url,
            data=payload_bytes,
            method='POST',
            headers={
                'Authorization': f'Bearer {self._auth_token}',
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'User-Agent': USER_AGENT,
            },
        )
        try:
            with self._opener(req, timeout=self.timeout) as resp:
                raw_body = resp.read().decode('utf-8')
        except urllib.error.HTTPError as exc:
            detail = ''
            try:
                detail = exc.read().decode('utf-8', errors='replace').strip()
            except Exception:
                detail = ''
            if exc.code in (401, 403):
                raise TrackerDBError(
                    'Turso authentication failed (HTTP 401/403). Check TURSO_AUTH_TOKEN in Doppler or .env.'
                ) from None
            if exc.code == 404:
                raise TrackerDBError(
                    f'Turso endpoint not found (HTTP 404) at {self.pipeline_url}. Check TURSO_DATABASE_URL.'
                ) from None
            snippet = f': {detail[:300]}' if detail else ''
            raise TrackerDBError(f'Turso HTTP {exc.code} error{snippet}') from None
        except urllib.error.URLError as exc:
            raise TrackerDBError(f'Turso network error: {exc.reason}') from None

        try:
            parsed = json.loads(raw_body)
        except json.JSONDecodeError as exc:
            raise TrackerDBError(f'Invalid JSON response from Turso: {exc}') from None

        raw_results = parsed.get('results')
        if not isinstance(raw_results, list):
            raise TrackerDBError('Unexpected Turso pipeline response: missing results list')

        for idx, item in enumerate(raw_results):
            if not isinstance(item, dict):
                raise TrackerDBError(f'Malformed Turso pipeline item at index {idx}')
            if item.get('type') == 'error':
                err = item.get('error') if isinstance(item.get('error'), dict) else {}
                msg = err.get('message') or 'Unknown Turso SQL error'
                code = err.get('code')
                prefix = f'[{code}] ' if code else ''
                raise TrackerDBError(f'Turso SQL error: {prefix}{msg}')

        out: list[QueryResult] = []
        for idx in user_indices:
            if idx >= len(raw_results):
                raise TrackerDBError(f'Missing Turso result for statement index {idx}')
            resp_obj = raw_results[idx].get('response') or {}
            res = resp_obj.get('result') or {}
            raw_cols = res.get('cols') or []
            cols = [str(c.get('name') or '') for c in raw_cols]
            raw_rows = res.get('rows') or []
            rows: list[dict[str, Any]] = []
            for raw_row in raw_rows:
                decoded = [_decode_hrana_cell(cell) for cell in raw_row]
                rows.append(dict(zip(cols, decoded)))
            affected = int(res.get('affected_row_count') or 0)
            out.append(QueryResult(columns=cols, rows=rows, affected_row_count=affected))
        return out

    def close(self) -> None:
        return None


def resolve_connection_config(
    root: Path | None = None,
    *,
    db_url: str | None = None,
    auth_token: str | None = None,
) -> tuple[str, str | None, str]:
    """Resolve (database_url, auth_token, source_label) without printing secrets."""
    resolved_root = env_loader.find_project_root(root)
    if db_url is not None:
        cleaned_url = db_url.strip()
        if not cleaned_url or cleaned_url.lower() in TURSO_URL_PLACEHOLDERS:
            raise TrackerConfigError('Explicit --db-url is empty or a placeholder')
        if is_sqlite_url(cleaned_url):
            return cleaned_url, None, 'explicit'
        token = (auth_token or '').strip()
        if not token:
            env = env_loader.read_env(resolved_root)
            token = (env.get('TURSO_AUTH_TOKEN') or '').strip()
        if not token or token.lower() in TURSO_TOKEN_PLACEHOLDERS:
            raise TrackerConfigError(
                'TURSO_AUTH_TOKEN is missing or placeholder for remote Turso URL. '
                'Set TURSO_AUTH_TOKEN in Doppler or project root .env.'
            )
        return cleaned_url, token, 'explicit'

    env, meta = env_loader.load_env(resolved_root)
    raw_url = (env.get('TURSO_DATABASE_URL') or '').strip()
    raw_token = (env.get('TURSO_AUTH_TOKEN') or '').strip()
    url_source = str(meta.get('source') or 'none')
    doppler_error = meta.get('doppler_error')

    if not raw_url or raw_url.lower() in TURSO_URL_PLACEHOLDERS:
        extra = f' (Doppler note: {doppler_error})' if doppler_error else ''
        raise TrackerConfigError(
            'TURSO_DATABASE_URL is not configured. Add TURSO_DATABASE_URL and TURSO_AUTH_TOKEN '
            f'to Doppler or project root .env.{extra}'
        )

    if is_sqlite_url(raw_url):
        return raw_url, None, url_source

    if not raw_token or raw_token.lower() in TURSO_TOKEN_PLACEHOLDERS:
        extra = f' (Doppler note: {doppler_error})' if doppler_error else ''
        raise TrackerConfigError(
            'TURSO_AUTH_TOKEN is not configured for Turso database URL. Add TURSO_AUTH_TOKEN '
            f'to Doppler or project root .env.{extra}'
        )
    return raw_url, raw_token, url_source


class TrackerDB:
    """High-level interface to the shared Turso/SQLite tracker registry."""

    def __init__(
        self,
        *,
        root: Path | None = None,
        db_url: str | None = None,
        auth_token: str | None = None,
        timeout: int = DEFAULT_HTTP_TIMEOUT,
        opener=None,
    ) -> None:
        self.root = env_loader.find_project_root(root)
        resolved_url, resolved_token, source = resolve_connection_config(
            self.root,
            db_url=db_url,
            auth_token=auth_token,
        )
        self.db_url = resolved_url
        self.config_source = source
        self.backend_kind = 'sqlite' if is_sqlite_url(resolved_url) else 'turso_http'
        if self.backend_kind == 'sqlite':
            sqlite_path = _parse_sqlite_path(resolved_url, root=self.root)
            self._backend: Any = _SqliteBackend(sqlite_path)
        else:
            assert resolved_token is not None
            self._backend = _TursoHttpBackend(
                resolved_url,
                resolved_token,
                timeout=timeout,
                opener=opener,
            )

    def close(self) -> None:
        self._backend.close()

    def __enter__(self) -> 'TrackerDB':
        return self

    def __exit__(self, *exc: Any) -> None:
        self.close()

    def _query(self, sql: str, params: Sequence[Any] = ()) -> QueryResult:
        return self._backend.execute_many([(sql, params)], transactional=False)[0]

    def _batch(
        self,
        statements: Sequence[tuple[str, Sequence[Any]]],
        *,
        transactional: bool = False,
    ) -> list[QueryResult]:
        return self._backend.execute_many(statements, transactional=transactional)

    def query(self, sql: str, params: Sequence[Any] = ()) -> QueryResult:
        """Execute a single SQL statement against the configured Turso/SQLite backend."""
        return self._query(sql, params)

    def batch(
        self,
        statements: Sequence[tuple[str, Sequence[Any]]],
        *,
        transactional: bool = False,
    ) -> list[QueryResult]:
        """Execute multiple SQL statements in one round-trip."""
        return self._batch(statements, transactional=transactional)

    # -- Schema & health --

    def init_schema(self) -> dict[str, Any]:
        self._batch([(stmt, ()) for stmt in SCHEMA_STATEMENTS], transactional=False)
        return {
            'status': 'ok',
            'backend': self.backend_kind,
            'config_source': self.config_source,
            'tables': ['boards', 'productions'],
        }

    def health_check(self) -> dict[str, Any]:
        tables_res = self._query(
            "SELECT name FROM sqlite_master WHERE type = 'table' AND name IN ('boards', 'productions') ORDER BY name"
        )
        present = [row['name'] for row in tables_res.rows]
        counts: dict[str, int] = {}
        if 'boards' in present:
            counts['boards'] = int(self._query('SELECT COUNT(*) AS cnt FROM boards').rows[0]['cnt'])
        if 'productions' in present:
            counts['productions'] = int(self._query('SELECT COUNT(*) AS cnt FROM productions').rows[0]['cnt'])
            now_iso = format_iso_utc(now_utc())
            counts['active_claims'] = int(
                self._query(
                    'SELECT COUNT(*) AS cnt FROM productions '
                    'WHERE claimed_by IS NOT NULL AND claim_expires_at > ?',
                    (now_iso,),
                ).rows[0]['cnt']
            )
        return {
            'status': 'ok',
            'backend': self.backend_kind,
            'config_source': self.config_source,
            'schema_ready': present == ['boards', 'productions'],
            'tables': present,
            'counts': counts,
        }

    # -- Boards --

    def list_boards(self, *, status: str | None = None) -> list[dict[str, Any]]:
        if status is not None:
            checked = _validate_board_status(status)
            res = self._query(
                f'SELECT {_BOARD_SELECT} FROM boards WHERE status = ? ORDER BY slug ASC',
                (checked,),
            )
        else:
            res = self._query(f'SELECT {_BOARD_SELECT} FROM boards ORDER BY slug ASC')
        return res.rows

    def get_board(self, slug: str) -> dict[str, Any] | None:
        cleaned = _validate_slug(slug, 'board slug')
        res = self._query(f'SELECT {_BOARD_SELECT} FROM boards WHERE slug = ?', (cleaned,))
        return res.rows[0] if res.rows else None

    def upsert_board(
        self,
        slug: str,
        *,
        status: str,
        path: str | None = None,
        now: datetime | None = None,
    ) -> dict[str, Any]:
        cleaned = _validate_slug(slug, 'board slug')
        checked_status = _validate_board_status(status)
        rel_path = (path or f'boards/{cleaned}').strip()
        if not rel_path:
            raise ValueError('Board path must be non-empty')
        ts = format_iso_utc(now or now_utc())
        res = self._query(
            f"""
            INSERT INTO boards (slug, status, path, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?)
            ON CONFLICT(slug) DO UPDATE SET
                status = excluded.status,
                path = excluded.path,
                updated_at = excluded.updated_at
            RETURNING {_BOARD_SELECT}
            """.strip(),
            (cleaned, checked_status, rel_path, ts, ts),
        )
        return res.rows[0]

    # -- Productions --

    def list_productions(
        self,
        *,
        board: str | None = None,
        stage: str | None = None,
        status: str | None = None,
        claimed_only: bool = False,
        now: datetime | None = None,
    ) -> list[dict[str, Any]]:
        now_iso = format_iso_utc(now or now_utc())
        clauses: list[str] = []
        params: list[Any] = []
        if board is not None:
            clauses.append('board = ?')
            params.append(_validate_slug(board, 'board slug'))
        if stage is not None:
            clauses.append('stage = ?')
            params.append(_validate_production_stage(stage))
        if status is not None:
            clauses.append('status = ?')
            params.append(_validate_production_status(status))
        if claimed_only:
            clauses.append('claimed_by IS NOT NULL AND claim_expires_at > ?')
            params.append(now_iso)
        where = f'WHERE {" AND ".join(clauses)}' if clauses else ''
        res = self._query(
            f'SELECT {_PRODUCTION_SELECT} FROM productions {where} ORDER BY created_at ASC, slug ASC',
            params,
        )
        return [_annotate_production(row, now_iso=now_iso) for row in res.rows]

    def get_production(self, slug: str, *, now: datetime | None = None) -> dict[str, Any] | None:
        cleaned = _validate_slug(slug, 'production slug')
        now_iso = format_iso_utc(now or now_utc())
        res = self._query(f'SELECT {_PRODUCTION_SELECT} FROM productions WHERE slug = ?', (cleaned,))
        return _annotate_production(res.rows[0], now_iso=now_iso) if res.rows else None

    def upsert_production(
        self,
        slug: str,
        *,
        topic: str,
        board: str | None,
        stage: str,
        status: str,
        path: str | None = None,
        owner: str | None = None,
        ttl_minutes: int = DEFAULT_CLAIM_TTL_MINUTES,
        keep_claim: bool = False,
        now: datetime | None = None,
    ) -> dict[str, Any]:
        cleaned = _validate_slug(slug, 'production slug')
        cleaned_topic = (topic or '').strip()
        if not cleaned_topic:
            raise ValueError('Production topic must be non-empty')
        cleaned_board = _validate_slug(board, 'board slug') if board is not None and str(board).strip() else None
        checked_stage = _validate_production_stage(stage)
        checked_status = _validate_production_status(status)
        rel_path = (path or f'productions/{cleaned}').strip()
        if not rel_path:
            raise ValueError('Production path must be non-empty')
        current_dt = now or now_utc()
        ts = format_iso_utc(current_dt)

        if cleaned_board is not None and self.get_board(cleaned_board) is None:
            raise NotFoundError(f'Board {cleaned_board!r} is not registered in tracker DB')

        should_release = checked_status in AUTO_RELEASE_STATUSES and not keep_claim
        if owner is not None and not should_release:
            clean_owner = _validate_owner(owner)
            ttl = _validate_ttl_minutes(ttl_minutes)
            exp = format_iso_utc(current_dt + timedelta(minutes=ttl))
            res = self._query(
                f"""
                INSERT INTO productions (
                    slug, topic, board, stage, status, path,
                    claimed_by, claimed_at, claim_expires_at, created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(slug) DO UPDATE SET
                    topic = excluded.topic,
                    board = excluded.board,
                    stage = excluded.stage,
                    status = excluded.status,
                    path = excluded.path,
                    claimed_by = excluded.claimed_by,
                    claimed_at = COALESCE(productions.claimed_at, excluded.claimed_at),
                    claim_expires_at = excluded.claim_expires_at,
                    updated_at = excluded.updated_at
                RETURNING {_PRODUCTION_SELECT}
                """.strip(),
                (cleaned, cleaned_topic, cleaned_board, checked_stage, checked_status, rel_path,
                 clean_owner, ts, exp, ts, ts),
            )
        elif should_release:
            res = self._query(
                f"""
                INSERT INTO productions (
                    slug, topic, board, stage, status, path,
                    claimed_by, claimed_at, claim_expires_at, created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, NULL, NULL, NULL, ?, ?)
                ON CONFLICT(slug) DO UPDATE SET
                    topic = excluded.topic,
                    board = excluded.board,
                    stage = excluded.stage,
                    status = excluded.status,
                    path = excluded.path,
                    claimed_by = NULL,
                    claimed_at = NULL,
                    claim_expires_at = NULL,
                    updated_at = excluded.updated_at
                RETURNING {_PRODUCTION_SELECT}
                """.strip(),
                (cleaned, cleaned_topic, cleaned_board, checked_stage, checked_status, rel_path, ts, ts),
            )
        else:
            res = self._query(
                f"""
                INSERT INTO productions (
                    slug, topic, board, stage, status, path,
                    claimed_by, claimed_at, claim_expires_at, created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, NULL, NULL, NULL, ?, ?)
                ON CONFLICT(slug) DO UPDATE SET
                    topic = excluded.topic,
                    board = excluded.board,
                    stage = excluded.stage,
                    status = excluded.status,
                    path = excluded.path,
                    updated_at = excluded.updated_at
                RETURNING {_PRODUCTION_SELECT}
                """.strip(),
                (cleaned, cleaned_topic, cleaned_board, checked_stage, checked_status, rel_path, ts, ts),
            )
        return _annotate_production(res.rows[0], now_iso=ts)

    def update_production(
        self,
        slug: str,
        *,
        topic: str | None = None,
        board: str | None = None,
        clear_board: bool = False,
        stage: str | None = None,
        status: str | None = None,
        path: str | None = None,
        owner: str | None = None,
        ttl_minutes: int = DEFAULT_CLAIM_TTL_MINUTES,
        keep_claim: bool = False,
        force: bool = False,
        now: datetime | None = None,
    ) -> dict[str, Any]:
        cleaned = _validate_slug(slug, 'production slug')
        current_dt = now or now_utc()
        ts = format_iso_utc(current_dt)
        existing = self.get_production(cleaned, now=current_dt)
        if existing is None:
            raise NotFoundError(f'Production {cleaned!r} not found in tracker DB')

        if owner is not None and not force and existing['claim_active'] and existing['claimed_by'] != owner.strip():
            raise ClaimConflictError(
                f'Production {cleaned!r} is actively claimed by {existing["claimed_by"]!r} '
                f'until {existing["claim_expires_at"]}',
                existing=existing,
            )

        sets: list[str] = []
        params: list[Any] = []
        if topic is not None:
            cleaned_topic = topic.strip()
            if not cleaned_topic:
                raise ValueError('Production topic must be non-empty')
            sets.append('topic = ?')
            params.append(cleaned_topic)
        if clear_board:
            sets.append('board = NULL')
        elif board is not None:
            cleaned_board = _validate_slug(board, 'board slug')
            if self.get_board(cleaned_board) is None:
                raise NotFoundError(f'Board {cleaned_board!r} is not registered in tracker DB')
            sets.append('board = ?')
            params.append(cleaned_board)
        if stage is not None:
            sets.append('stage = ?')
            params.append(_validate_production_stage(stage))
        checked_status: str | None = None
        if status is not None:
            checked_status = _validate_production_status(status)
            sets.append('status = ?')
            params.append(checked_status)
        if path is not None:
            cleaned_path = path.strip()
            if not cleaned_path:
                raise ValueError('Production path must be non-empty')
            sets.append('path = ?')
            params.append(cleaned_path)

        effective_status = checked_status or existing['status']
        if checked_status in AUTO_RELEASE_STATUSES and not keep_claim:
            sets.extend(['claimed_by = NULL', 'claimed_at = NULL', 'claim_expires_at = NULL'])
        elif owner is not None and effective_status not in AUTO_RELEASE_STATUSES:
            clean_owner = _validate_owner(owner)
            ttl = _validate_ttl_minutes(ttl_minutes)
            exp = format_iso_utc(current_dt + timedelta(minutes=ttl))
            sets.append('claimed_by = ?')
            params.append(clean_owner)
            sets.append('claimed_at = COALESCE(claimed_at, ?)')
            params.append(ts)
            sets.append('claim_expires_at = ?')
            params.append(exp)

        if not sets:
            return existing

        sets.append('updated_at = ?')
        params.append(ts)
        params.append(cleaned)

        where = 'slug = ?'
        if owner is not None and not force:
            clean_owner = _validate_owner(owner)
            where += ' AND (claimed_by IS NULL OR claimed_by = ? OR claim_expires_at IS NULL OR claim_expires_at <= ?)'
            params.extend([clean_owner, ts])

        res = self._query(
            f'UPDATE productions SET {", ".join(sets)} WHERE {where} RETURNING {_PRODUCTION_SELECT}',
            params,
        )
        if not res.rows:
            latest = self.get_production(cleaned, now=current_dt)
            if latest is None:
                raise NotFoundError(f'Production {cleaned!r} not found in tracker DB')
            raise ClaimConflictError(
                f'Production {cleaned!r} is actively claimed by {latest["claimed_by"]!r} '
                f'until {latest["claim_expires_at"]}',
                existing=latest,
            )
        return _annotate_production(res.rows[0], now_iso=ts)

    # -- Atomic Topic Claim / Lock --

    def claim_production(
        self,
        slug: str,
        *,
        owner: str,
        topic: str | None = None,
        board: str | None = None,
        stage: str = 'brief',
        status: str = 'in_progress',
        path: str | None = None,
        ttl_minutes: int = DEFAULT_CLAIM_TTL_MINUTES,
        resume: bool = False,
        force: bool = False,
        now: datetime | None = None,
    ) -> dict[str, Any]:
        """Atomically claim a new production slug (create+lock) or lock an existing one (--resume)."""
        cleaned = _validate_slug(slug, 'production slug')
        clean_owner = _validate_owner(owner)
        ttl = _validate_ttl_minutes(ttl_minutes)
        current_dt = now or now_utc()
        ts = format_iso_utc(current_dt)
        exp = format_iso_utc(current_dt + timedelta(minutes=ttl))

        if not resume:
            cleaned_topic = (topic or '').strip()
            if not cleaned_topic:
                raise ValueError('Claiming a new production requires --topic (or pass --resume for an existing slug)')
            cleaned_board = _validate_slug(board, 'board slug') if board is not None and str(board).strip() else None
            if cleaned_board is not None and self.get_board(cleaned_board) is None:
                raise NotFoundError(f'Board {cleaned_board!r} is not registered in tracker DB')
            checked_stage = _validate_production_stage(stage)
            checked_status = _validate_production_status(status)
            rel_path = (path or f'productions/{cleaned}').strip()
            res = self._query(
                f"""
                INSERT INTO productions (
                    slug, topic, board, stage, status, path,
                    claimed_by, claimed_at, claim_expires_at, created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON CONFLICT(slug) DO NOTHING
                RETURNING {_PRODUCTION_SELECT}
                """.strip(),
                (cleaned, cleaned_topic, cleaned_board, checked_stage, checked_status, rel_path,
                 clean_owner, ts, exp, ts, ts),
            )
            if res.rows:
                return _annotate_production(res.rows[0], now_iso=ts)

            existing = self.get_production(cleaned, now=current_dt)
            if existing is None:
                raise TrackerDBError(f'Failed to claim production {cleaned!r}')
            claim_note = (
                f'claimed by {existing["claimed_by"]!r} until {existing["claim_expires_at"]}'
                if existing['claim_active']
                else 'not currently claimed'
            )
            raise ClaimConflictError(
                f'Production {cleaned!r} already exists ({existing["stage"]}:{existing["status"]}, {claim_note}). '
                'Choose a distinct slug for a new episode, or pass --resume to lock and continue it.',
                existing=existing,
            )

        # Resume / lock an existing production atomically.
        if force:
            res = self._query(
                f"""
                UPDATE productions
                SET claimed_by = ?, claimed_at = ?, claim_expires_at = ?, updated_at = ?
                WHERE slug = ?
                RETURNING {_PRODUCTION_SELECT}
                """.strip(),
                (clean_owner, ts, exp, ts, cleaned),
            )
        else:
            res = self._query(
                f"""
                UPDATE productions
                SET claimed_by = ?, claimed_at = ?, claim_expires_at = ?, updated_at = ?
                WHERE slug = ?
                  AND (
                      claimed_by IS NULL
                      OR claimed_by = ?
                      OR claim_expires_at IS NULL
                      OR claim_expires_at <= ?
                  )
                RETURNING {_PRODUCTION_SELECT}
                """.strip(),
                (clean_owner, ts, exp, ts, cleaned, clean_owner, ts),
            )
        if res.rows:
            return _annotate_production(res.rows[0], now_iso=ts)

        existing = self.get_production(cleaned, now=current_dt)
        if existing is None:
            raise NotFoundError(f'Production {cleaned!r} not found in tracker DB')
        raise ClaimConflictError(
            f'Production {cleaned!r} is actively claimed by {existing["claimed_by"]!r} '
            f'until {existing["claim_expires_at"]}. Wait for release/expiry or pass --force if abandoned.',
            existing=existing,
        )

    def heartbeat_production(
        self,
        slug: str,
        *,
        owner: str,
        ttl_minutes: int = DEFAULT_CLAIM_TTL_MINUTES,
        now: datetime | None = None,
    ) -> dict[str, Any]:
        cleaned = _validate_slug(slug, 'production slug')
        clean_owner = _validate_owner(owner)
        ttl = _validate_ttl_minutes(ttl_minutes)
        current_dt = now or now_utc()
        ts = format_iso_utc(current_dt)
        exp = format_iso_utc(current_dt + timedelta(minutes=ttl))

        res = self._query(
            f"""
            UPDATE productions
            SET claim_expires_at = ?, updated_at = ?
            WHERE slug = ? AND claimed_by = ?
            RETURNING {_PRODUCTION_SELECT}
            """.strip(),
            (exp, ts, cleaned, clean_owner),
        )
        if res.rows:
            return _annotate_production(res.rows[0], now_iso=ts)

        existing = self.get_production(cleaned, now=current_dt)
        if existing is None:
            raise NotFoundError(f'Production {cleaned!r} not found in tracker DB')
        raise ClaimConflictError(
            f'Cannot extend claim on {cleaned!r} for {clean_owner!r}: '
            f'current owner is {existing["claimed_by"]!r} (expires {existing["claim_expires_at"]})',
            existing=existing,
        )

    def release_production(
        self,
        slug: str,
        *,
        owner: str | None = None,
        force: bool = False,
        now: datetime | None = None,
    ) -> dict[str, Any]:
        cleaned = _validate_slug(slug, 'production slug')
        current_dt = now or now_utc()
        ts = format_iso_utc(current_dt)

        if owner is not None and not force:
            clean_owner = _validate_owner(owner)
            res = self._query(
                f"""
                UPDATE productions
                SET claimed_by = NULL, claimed_at = NULL, claim_expires_at = NULL, updated_at = ?
                WHERE slug = ? AND (claimed_by IS NULL OR claimed_by = ?)
                RETURNING {_PRODUCTION_SELECT}
                """.strip(),
                (ts, cleaned, clean_owner),
            )
        else:
            res = self._query(
                f"""
                UPDATE productions
                SET claimed_by = NULL, claimed_at = NULL, claim_expires_at = NULL, updated_at = ?
                WHERE slug = ?
                RETURNING {_PRODUCTION_SELECT}
                """.strip(),
                (ts, cleaned),
            )
        if res.rows:
            return _annotate_production(res.rows[0], now_iso=ts)

        existing = self.get_production(cleaned, now=current_dt)
        if existing is None:
            raise NotFoundError(f'Production {cleaned!r} not found in tracker DB')
        raise ClaimConflictError(
            f'Cannot release {cleaned!r} for {owner!r}: currently claimed by {existing["claimed_by"]!r} '
            f'until {existing["claim_expires_at"]}. Pass --force to override.',
            existing=existing,
        )

    # -- Registry helpers & JSON migration --

    def load_registry(self, *, now: datetime | None = None) -> dict[str, list[dict[str, Any]]]:
        return {
            'boards': self.list_boards(),
            'productions': self.list_productions(now=now),
        }

    def migrate_from_json(
        self,
        json_path: Path,
        *,
        dry_run: bool = False,
        now: datetime | None = None,
    ) -> dict[str, Any]:
        if not json_path.is_file():
            raise FileNotFoundError(f'Tracker JSON file not found: {json_path}')
        raw = json.loads(json_path.read_text(encoding='utf-8-sig'))
        if not isinstance(raw, dict):
            raise ValueError('Tracker JSON root must be a JSON object')
        boards = raw.get('boards', [])
        productions = raw.get('productions', [])
        if not isinstance(boards, list) or not isinstance(productions, list):
            raise ValueError('Tracker JSON must contain "boards" and "productions" lists')

        # Validate every row up front before touching the DB.
        parsed_boards: list[tuple[str, str, str]] = []
        seen_boards: set[str] = set()
        for entry in boards:
            if not isinstance(entry, dict):
                raise ValueError(f'Invalid board entry: {entry!r}')
            slug = _validate_slug(str(entry.get('slug') or ''), 'board slug')
            if slug in seen_boards:
                raise ValueError(f'Duplicate board slug in JSON: {slug!r}')
            seen_boards.add(slug)
            status = _validate_board_status(str(entry.get('status') or 'draft'))
            rel_path = str(entry.get('path') or f'boards/{slug}').strip()
            parsed_boards.append((slug, status, rel_path))

        parsed_prods: list[tuple[str, str, str | None, str, str, str]] = []
        seen_prods: set[str] = set()
        for entry in productions:
            if not isinstance(entry, dict):
                raise ValueError(f'Invalid production entry: {entry!r}')
            slug = _validate_slug(str(entry.get('slug') or ''), 'production slug')
            if slug in seen_prods:
                raise ValueError(f'Duplicate production slug in JSON: {slug!r}')
            seen_prods.add(slug)
            topic = str(entry.get('topic') or '').strip()
            if not topic:
                raise ValueError(f'Missing topic for production {slug!r}')
            raw_board = entry.get('board')
            board = _validate_slug(str(raw_board), 'board slug') if raw_board is not None and str(raw_board).strip() else None
            if board is not None and board not in seen_boards:
                raise ValueError(f'Production {slug!r} references unregistered board {board!r}')
            stage = _validate_production_stage(str(entry.get('stage') or 'brief'))
            status = _validate_production_status(str(entry.get('status') or 'in_progress'))
            rel_path = str(entry.get('path') or f'productions/{slug}').strip()
            parsed_prods.append((slug, topic, board, stage, status, rel_path))

        if dry_run:
            return {
                'status': 'dry_run',
                'source': str(json_path),
                'boards_count': len(parsed_boards),
                'productions_count': len(parsed_prods),
            }

        self.init_schema()
        base_dt = now or now_utc()
        # Preserve original JSON order via monotonic 1-second offsets on initial created_at.
        statements: list[tuple[str, Sequence[Any]]] = []
        for idx, (slug, status, rel_path) in enumerate(parsed_boards):
            ts = format_iso_utc(base_dt + timedelta(seconds=idx))
            statements.append((
                """
                INSERT INTO boards (slug, status, path, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?)
                ON CONFLICT(slug) DO UPDATE SET
                    status = excluded.status,
                    path = excluded.path,
                    updated_at = excluded.updated_at
                """.strip(),
                (slug, status, rel_path, ts, ts),
            ))
        for idx, (slug, topic, board, stage, status, rel_path) in enumerate(parsed_prods):
            ts = format_iso_utc(base_dt + timedelta(seconds=idx))
            statements.append((
                """
                INSERT INTO productions (
                    slug, topic, board, stage, status, path,
                    claimed_by, claimed_at, claim_expires_at, created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, NULL, NULL, NULL, ?, ?)
                ON CONFLICT(slug) DO UPDATE SET
                    topic = excluded.topic,
                    board = excluded.board,
                    stage = excluded.stage,
                    status = excluded.status,
                    path = excluded.path,
                    updated_at = excluded.updated_at
                """.strip(),
                (slug, topic, board, stage, status, rel_path, ts, ts),
            ))
        self._batch(statements, transactional=True)

        # Verify parity after migration.
        db_boards = {row['slug']: row for row in self.list_boards()}
        db_prods = {row['slug']: row for row in self.list_productions(now=base_dt)}
        mismatches: list[str] = []
        for slug, status, rel_path in parsed_boards:
            got = db_boards.get(slug)
            if not got or got['status'] != status or got['path'] != rel_path:
                mismatches.append(f'board:{slug}')
        for slug, topic, board, stage, status, rel_path in parsed_prods:
            got = db_prods.get(slug)
            if (
                not got
                or got['topic'] != topic
                or got['board'] != board
                or got['stage'] != stage
                or got['status'] != status
                or got['path'] != rel_path
            ):
                mismatches.append(f'production:{slug}')
        if mismatches:
            raise TrackerDBError(f'Post-migration verification mismatches: {", ".join(mismatches)}')

        return {
            'status': 'ok',
            'source': str(json_path),
            'boards_migrated': len(parsed_boards),
            'productions_migrated': len(parsed_prods),
            'verified': True,
        }


# -- Convenience module-level functions for sibling scripts --

def open_tracker(
    root: Path | None = None,
    *,
    db_url: str | None = None,
    auth_token: str | None = None,
    timeout: int = DEFAULT_HTTP_TIMEOUT,
    opener=None,
) -> TrackerDB:
    return TrackerDB(root=root, db_url=db_url, auth_token=auth_token, timeout=timeout, opener=opener)


def load_registry(root: Path | None = None, *, db_url: str | None = None) -> dict[str, list[dict[str, Any]]]:
    with open_tracker(root, db_url=db_url) as db:
        return db.load_registry()


def get_board(root: Path | None, slug: str, *, db_url: str | None = None) -> dict[str, Any] | None:
    with open_tracker(root, db_url=db_url) as db:
        return db.get_board(slug)


def get_production(root: Path | None, slug: str, *, db_url: str | None = None) -> dict[str, Any] | None:
    with open_tracker(root, db_url=db_url) as db:
        return db.get_production(slug)


# -- Human-readable CLI formatters --

def _format_board_line(row: dict[str, Any]) -> str:
    return f'  - {row["slug"]} ({row["status"]}) -> {row["path"]}'


def _format_production_line(row: dict[str, Any]) -> str:
    board = row['board'] or 'standalone'
    claim = ''
    if row.get('claim_active'):
        claim = f' [CLAIMED by {row["claimed_by"]} until {row["claim_expires_at"]}]'
    elif row.get('claimed_by'):
        claim = f' [expired claim: {row["claimed_by"]} @ {row["claim_expires_at"]}]'
    return f'  - {row["slug"]} ({board}, {row["stage"]}:{row["status"]}){claim} — {row["topic"]}'


def _print_output(data: Any, *, as_json: bool, text: str | None = None) -> None:
    if as_json or text is None:
        print(json.dumps(data, indent=2, ensure_ascii=False))
    else:
        print(text)


def _build_parser() -> argparse.ArgumentParser:
    sub_common = argparse.ArgumentParser(add_help=False)
    sub_common.add_argument('--root', type=Path, default=argparse.SUPPRESS, help=argparse.SUPPRESS)
    sub_common.add_argument('--db-url', default=argparse.SUPPRESS, help=argparse.SUPPRESS)
    sub_common.add_argument('--json', action='store_true', default=argparse.SUPPRESS, help='Emit machine-readable JSON output.')

    parser = argparse.ArgumentParser(
        description='Manage the shared Turso/SQLite tracker registry for boards, productions, and topic claims.'
    )
    parser.add_argument('--root', type=Path, default=None, help='Project root (defaults to auto-detected workspace root).')
    parser.add_argument('--db-url', default=None, help='Override TURSO_DATABASE_URL (supports libsql://, https://, sqlite:///...).')
    parser.add_argument('--json', action='store_true', default=False, help='Emit machine-readable JSON output.')

    sub = parser.add_subparsers(dest='command', required=True)

    sub.add_parser('check', parents=[sub_common], help='Verify Turso credentials, connectivity, and schema status.')
    sub.add_parser('init', parents=[sub_common], help='Create tracker tables and indexes idempotently.')

    # boards
    p_boards = sub.add_parser('boards', help='Read or upsert registered boards.')
    b_sub = p_boards.add_subparsers(dest='boards_cmd', required=True)

    pb_list = b_sub.add_parser('list', parents=[sub_common], help='List registered boards.')
    pb_list.add_argument('--status', choices=BOARD_STATUSES, default=None)

    pb_get = b_sub.add_parser('get', parents=[sub_common], help='Get a single board by slug.')
    pb_get.add_argument('slug')

    pb_upsert = b_sub.add_parser('upsert', parents=[sub_common], help='Insert or update a board.')
    pb_upsert.add_argument('slug')
    pb_upsert.add_argument('--status', required=True, choices=BOARD_STATUSES)
    pb_upsert.add_argument('--path', default=None, help='Root-relative path (defaults to boards/<slug>).')

    # productions
    p_prods = sub.add_parser('productions', help='Read, upsert, or update registered productions.')
    pr_sub = p_prods.add_subparsers(dest='prods_cmd', required=True)

    pp_list = pr_sub.add_parser('list', parents=[sub_common], help='List productions.')
    pp_list.add_argument('--board', default=None)
    pp_list.add_argument('--stage', choices=PRODUCTION_STAGES, default=None)
    pp_list.add_argument('--status', choices=PRODUCTION_STATUSES, default=None)
    pp_list.add_argument('--claimed-only', action='store_true', help='Only show productions with active claims.')

    pp_get = pr_sub.add_parser('get', parents=[sub_common], help='Get a single production by slug.')
    pp_get.add_argument('slug')

    pp_upsert = pr_sub.add_parser('upsert', parents=[sub_common], help='Insert or replace core fields of a production.')
    pp_upsert.add_argument('slug')
    pp_upsert.add_argument('--topic', required=True)
    board_grp = pp_upsert.add_mutually_exclusive_group()
    board_grp.add_argument('--board', default=None)
    board_grp.add_argument('--no-board', action='store_true')
    pp_upsert.add_argument('--stage', required=True, choices=PRODUCTION_STAGES)
    pp_upsert.add_argument('--status', required=True, choices=PRODUCTION_STATUSES)
    pp_upsert.add_argument('--path', default=None)
    pp_upsert.add_argument('--owner', default=None, help='Claim owner to set/refresh while active.')
    pp_upsert.add_argument('--ttl-minutes', type=int, default=DEFAULT_CLAIM_TTL_MINUTES)
    pp_upsert.add_argument('--keep-claim', action='store_true', help='Do not auto-release claim on complete/awaiting_review/blocked.')

    pp_update = pr_sub.add_parser('update', parents=[sub_common], help='Partially update an existing production.')
    pp_update.add_argument('slug')
    pp_update.add_argument('--topic', default=None)
    upd_board_grp = pp_update.add_mutually_exclusive_group()
    upd_board_grp.add_argument('--board', default=None)
    upd_board_grp.add_argument('--no-board', action='store_true')
    pp_update.add_argument('--stage', choices=PRODUCTION_STAGES, default=None)
    pp_update.add_argument('--status', choices=PRODUCTION_STATUSES, default=None)
    pp_update.add_argument('--path', default=None)
    pp_update.add_argument('--owner', default=None, help='Verify/refresh claim for this owner.')
    pp_update.add_argument('--ttl-minutes', type=int, default=DEFAULT_CLAIM_TTL_MINUTES)
    pp_update.add_argument('--keep-claim', action='store_true', help='Do not auto-release claim on complete/awaiting_review/blocked.')
    pp_update.add_argument('--force', action='store_true', help='Allow update even if claimed by another owner.')

    # claim / heartbeat / release
    p_claim = sub.add_parser('claim', parents=[sub_common], help='Atomically claim a new production slug or lock an existing one (--resume).')
    p_claim.add_argument('slug')
    p_claim.add_argument('--owner', required=True, help='Unique agent/run/branch owner identifier.')
    p_claim.add_argument('--topic', default=None, help='Required when claiming a brand-new production.')
    p_claim.add_argument('--board', default=None, help='Registered board slug (optional for standalone).')
    p_claim.add_argument('--stage', choices=PRODUCTION_STAGES, default='brief')
    p_claim.add_argument('--status', choices=PRODUCTION_STATUSES, default='in_progress')
    p_claim.add_argument('--path', default=None)
    p_claim.add_argument('--ttl-minutes', type=int, default=DEFAULT_CLAIM_TTL_MINUTES)
    p_claim.add_argument('--resume', action='store_true', help='Lock an existing production instead of creating a new one.')
    p_claim.add_argument('--force', action='store_true', help='Force takeover of an active claim (only with --resume).')

    p_hb = sub.add_parser('heartbeat', parents=[sub_common], help='Extend the claim TTL for an active production lock.')
    p_hb.add_argument('slug')
    p_hb.add_argument('--owner', required=True)
    p_hb.add_argument('--ttl-minutes', type=int, default=DEFAULT_CLAIM_TTL_MINUTES)

    p_rel = sub.add_parser('release', parents=[sub_common], help='Release an active claim on a production.')
    p_rel.add_argument('slug')
    p_rel.add_argument('--owner', default=None, help='Expected current owner (recommended for safety).')
    p_rel.add_argument('--force', action='store_true', help='Release regardless of current owner.')

    # migration & export
    p_mig = sub.add_parser('migrate-json', parents=[sub_common], help='Migrate boards and productions from a TRACKER.json file into Turso.')
    p_mig.add_argument('source', nargs='?', type=Path, default=None, help='Path to TRACKER.json (defaults to <root>/TRACKER.json).')
    p_mig.add_argument('--dry-run', action='store_true', help='Validate JSON without writing to the database.')

    p_exp = sub.add_parser('export-json', parents=[sub_common], help='Export current database contents as TRACKER.json-compatible JSON.')
    p_exp.add_argument('--output', type=Path, default=None, help='Optional output file path (prints to stdout if omitted).')
    p_exp.add_argument('--include-metadata', action='store_true', help='Include claim and timestamp fields in export.')

    return parser


def main(argv: list[str] | None = None) -> int:
    parser = _build_parser()
    args = parser.parse_args(argv)

    try:
        with open_tracker(args.root, db_url=args.db_url) as db:
            if args.command == 'check':
                info = db.health_check()
                lines = [
                    f'Tracker DB: {info["backend"]} (source: {info["config_source"]})',
                    f'Schema ready: {info["schema_ready"]}',
                ]
                if info['counts']:
                    counts = info['counts']
                    lines.append(
                        f'Counts: boards={counts.get("boards", 0)}, '
                        f'productions={counts.get("productions", 0)}, '
                        f'active_claims={counts.get("active_claims", 0)}'
                    )
                _print_output(info, as_json=args.json, text='\n'.join(lines))
                return 0

            if args.command == 'init':
                info = db.init_schema()
                _print_output(info, as_json=args.json, text=f'Initialized tracker schema ({info["backend"]}).')
                return 0

            if args.command == 'boards':
                if args.boards_cmd == 'list':
                    rows = db.list_boards(status=args.status)
                    text = f'Boards ({len(rows)}):\n' + '\n'.join(_format_board_line(r) for r in rows)
                    _print_output(rows, as_json=args.json, text=text)
                    return 0
                if args.boards_cmd == 'get':
                    row = db.get_board(args.slug)
                    if row is None:
                        raise NotFoundError(f'Board {args.slug!r} not found')
                    _print_output(row, as_json=args.json, text=_format_board_line(row).strip())
                    return 0
                if args.boards_cmd == 'upsert':
                    row = db.upsert_board(args.slug, status=args.status, path=args.path)
                    _print_output(row, as_json=args.json, text=f'Saved board: {_format_board_line(row).strip()}')
                    return 0

            if args.command == 'productions':
                if args.prods_cmd == 'list':
                    rows = db.list_productions(
                        board=args.board,
                        stage=args.stage,
                        status=args.status,
                        claimed_only=args.claimed_only,
                    )
                    text = f'Productions ({len(rows)}):\n' + '\n'.join(_format_production_line(r) for r in rows)
                    _print_output(rows, as_json=args.json, text=text)
                    return 0
                if args.prods_cmd == 'get':
                    row = db.get_production(args.slug)
                    if row is None:
                        raise NotFoundError(f'Production {args.slug!r} not found')
                    _print_output(row, as_json=args.json, text=_format_production_line(row).strip())
                    return 0
                if args.prods_cmd == 'upsert':
                    board_val = None if args.no_board else args.board
                    row = db.upsert_production(
                        args.slug,
                        topic=args.topic,
                        board=board_val,
                        stage=args.stage,
                        status=args.status,
                        path=args.path,
                        owner=args.owner,
                        ttl_minutes=args.ttl_minutes,
                        keep_claim=args.keep_claim,
                    )
                    _print_output(row, as_json=args.json, text=f'Saved production: {_format_production_line(row).strip()}')
                    return 0
                if args.prods_cmd == 'update':
                    row = db.update_production(
                        args.slug,
                        topic=args.topic,
                        board=args.board,
                        clear_board=args.no_board,
                        stage=args.stage,
                        status=args.status,
                        path=args.path,
                        owner=args.owner,
                        ttl_minutes=args.ttl_minutes,
                        keep_claim=args.keep_claim,
                        force=args.force,
                    )
                    _print_output(row, as_json=args.json, text=f'Updated production: {_format_production_line(row).strip()}')
                    return 0

            if args.command == 'claim':
                row = db.claim_production(
                    args.slug,
                    owner=args.owner,
                    topic=args.topic,
                    board=args.board,
                    stage=args.stage,
                    status=args.status,
                    path=args.path,
                    ttl_minutes=args.ttl_minutes,
                    resume=args.resume,
                    force=args.force,
                )
                _print_output(row, as_json=args.json, text=f'Claimed: {_format_production_line(row).strip()}')
                return 0

            if args.command == 'heartbeat':
                row = db.heartbeat_production(args.slug, owner=args.owner, ttl_minutes=args.ttl_minutes)
                _print_output(row, as_json=args.json, text=f'Extended claim: {_format_production_line(row).strip()}')
                return 0

            if args.command == 'release':
                row = db.release_production(args.slug, owner=args.owner, force=args.force)
                _print_output(row, as_json=args.json, text=f'Released claim: {_format_production_line(row).strip()}')
                return 0

            if args.command == 'migrate-json':
                src = args.source if args.source is not None else (db.root / 'TRACKER.json')
                report = db.migrate_from_json(src, dry_run=args.dry_run)
                if args.dry_run:
                    text = (
                        f'Dry run OK for {report["source"]}: '
                        f'{report["boards_count"]} boards, {report["productions_count"]} productions.'
                    )
                else:
                    text = (
                        f'Migrated {report["boards_migrated"]} boards and '
                        f'{report["productions_migrated"]} productions from {report["source"]} (verified).'
                    )
                _print_output(report, as_json=args.json, text=text)
                return 0

            if args.command == 'export-json':
                reg = db.load_registry()
                if not args.include_metadata:
                    payload = {
                        'boards': [
                            {'slug': b['slug'], 'status': b['status'], 'path': b['path']}
                            for b in reg['boards']
                        ],
                        'productions': [
                            {
                                'slug': p['slug'],
                                'topic': p['topic'],
                                'board': p['board'],
                                'stage': p['stage'],
                                'status': p['status'],
                                'path': p['path'],
                            }
                            for p in reg['productions']
                        ],
                    }
                else:
                    payload = reg
                rendered = json.dumps(payload, indent=2, ensure_ascii=False) + '\n'
                if args.output is not None:
                    args.output.write_text(rendered, encoding='utf-8')
                    _print_output(
                        {'status': 'ok', 'output': str(args.output),
                         'boards': len(payload['boards']), 'productions': len(payload['productions'])},
                        as_json=args.json,
                        text=f'Exported {len(payload["boards"])} boards and {len(payload["productions"])} productions to {args.output}',
                    )
                else:
                    print(rendered, end='')
                return 0

    except ClaimConflictError as exc:
        if args.json:
            print(json.dumps({'error': 'claim_conflict', 'message': str(exc), 'existing': exc.existing}, indent=2, ensure_ascii=False))
        else:
            print(f'ERROR (claim conflict): {exc}', file=sys.stderr)
        return 2
    except (TrackerDBError, ValueError, FileNotFoundError) as exc:
        if args.json:
            print(json.dumps({'error': type(exc).__name__, 'message': str(exc)}, indent=2, ensure_ascii=False))
        else:
            print(f'ERROR: {exc}', file=sys.stderr)
        return 1

    return 1


if __name__ == '__main__':
    sys.exit(main())
