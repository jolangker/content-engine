#!/usr/bin/env python3
"""Platform insights fetcher, Turso store, episode matcher, and performance brief generator.

Fetches official analytics directly from:
  - Instagram Reels & Facebook Page Reels via Meta Graph API (one Business Portfolio System User token)
  - YouTube Shorts & Videos via YouTube Data API v3 + YouTube Analytics API v2 (supports per-account refresh tokens)

Uses only the Python standard library, loads credentials via ``env_loader.py`` (Doppler primary,
root ``.env`` fallback), stores normalized snapshots in the shared Turso/SQLite tracker database
via ``tracker_db.py``, keeps ``boards/*/ACCOUNTS.json`` provider-free, and produces board-level
performance digests for topic discovery and hook writing.
"""
from __future__ import annotations

import argparse
import csv
from datetime import datetime, timedelta, timezone
from difflib import SequenceMatcher
import json
from pathlib import Path
import re
import statistics
import sys
from typing import Any
import urllib.parse

_SCRIPTS_DIR = Path(__file__).resolve().parent
_PROD_SCRIPTS_DIR = _SCRIPTS_DIR.parents[1] / 'shortform-production' / 'scripts'
for _dir in (_SCRIPTS_DIR, _PROD_SCRIPTS_DIR):
    _dir_str = str(_dir)
    if _dir_str not in sys.path:
        sys.path.insert(0, _dir_str)

import env_loader
from insight_adapters import (
    ChannelInfo,
    CommentRecord,
    InsightsAdapterError,
    MetaInsightsAdapter,
    PostRecord,
    YouTubeInsightsAdapter,
    normalize_env_suffix,
    normalize_handle,
)
import script_lint
import tracker_db
from tracker_db import TrackerDB, format_iso_utc, now_utc


VALID_PLATFORMS = ('instagram', 'youtube', 'facebook')

INSIGHTS_SCHEMA_STATEMENTS: tuple[str, ...] = (
    """
    CREATE TABLE IF NOT EXISTS social_channels (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        board TEXT REFERENCES boards(slug) ON UPDATE CASCADE ON DELETE SET NULL,
        platform TEXT NOT NULL CHECK (platform IN ('instagram', 'youtube', 'facebook')),
        handle TEXT NOT NULL,
        external_id TEXT NOT NULL,
        display_name TEXT,
        token_env_key TEXT,
        extra_json TEXT,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        UNIQUE(platform, external_id)
    )
    """.strip(),
    """
    CREATE TABLE IF NOT EXISTS published_posts (
        post_key TEXT PRIMARY KEY,
        channel_id INTEGER REFERENCES social_channels(id) ON DELETE SET NULL,
        board TEXT REFERENCES boards(slug) ON UPDATE CASCADE ON DELETE SET NULL,
        production_slug TEXT REFERENCES productions(slug) ON UPDATE CASCADE ON DELETE SET NULL,
        platform TEXT NOT NULL CHECK (platform IN ('instagram', 'youtube', 'facebook')),
        external_post_id TEXT NOT NULL,
        handle TEXT NOT NULL,
        title TEXT,
        caption TEXT,
        permalink TEXT,
        published_at TEXT,
        duration_sec REAL,
        match_method TEXT,
        match_score REAL,
        created_at TEXT NOT NULL,
        updated_at TEXT NOT NULL,
        UNIQUE(platform, external_post_id)
    )
    """.strip(),
    """
    CREATE TABLE IF NOT EXISTS post_metrics (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        post_key TEXT NOT NULL REFERENCES published_posts(post_key) ON DELETE CASCADE,
        captured_at TEXT NOT NULL,
        views INTEGER,
        reach INTEGER,
        likes INTEGER,
        comments INTEGER,
        shares INTEGER,
        saves INTEGER,
        replays INTEGER,
        avg_watch_sec REAL,
        avg_view_pct REAL,
        total_watch_sec REAL,
        skip_rate_3s REAL,
        subs_gained INTEGER,
        raw_json TEXT
    )
    """.strip(),
    """
    CREATE TABLE IF NOT EXISTS post_comments (
        comment_key TEXT PRIMARY KEY,
        post_key TEXT NOT NULL REFERENCES published_posts(post_key) ON DELETE CASCADE,
        platform TEXT NOT NULL CHECK (platform IN ('instagram', 'youtube', 'facebook')),
        external_comment_id TEXT NOT NULL,
        parent_comment_id TEXT,
        author TEXT,
        text TEXT NOT NULL,
        like_count INTEGER,
        reply_count INTEGER,
        published_at TEXT,
        fetched_at TEXT NOT NULL,
        raw_json TEXT,
        UNIQUE(platform, external_comment_id)
    )
    """.strip(),
    'CREATE INDEX IF NOT EXISTS idx_social_channels_board ON social_channels(board, platform)',
    'CREATE INDEX IF NOT EXISTS idx_published_posts_board ON published_posts(board, published_at)',
    'CREATE INDEX IF NOT EXISTS idx_published_posts_slug ON published_posts(production_slug)',
    'CREATE INDEX IF NOT EXISTS idx_post_metrics_post_captured ON post_metrics(post_key, captured_at)',
    'CREATE INDEX IF NOT EXISTS idx_post_comments_post_published ON post_comments(post_key, published_at)',
    'CREATE INDEX IF NOT EXISTS idx_post_comments_parent ON post_comments(platform, parent_comment_id)',
)

STOPWORDS = {
    'di', 'ke', 'dari', 'dan', 'yang', 'untuk', 'buat', 'biar', 'agar', 'ini', 'itu',
    'dengan', 'pada', 'bisa', 'kamu', 'kita', 'jadi', 'cara', 'bikin', 'halaman',
    'rumah', 'pojok', 'sudut', 'pakai', 'modal', 'cuma', 'dalam', 'the', 'and', 'for',
    'how', 'to', 'of', 'in', 'on', 'with', 'from', 'a', 'an', 'is', 'are',
}


def ensure_insights_schema(db: TrackerDB) -> dict[str, Any]:
    """Ensure core tracker tables and insights tables exist in the database."""
    db.init_schema()
    db.batch([(stmt, ()) for stmt in INSIGHTS_SCHEMA_STATEMENTS], transactional=False)
    return {
        'status': 'ok',
        'backend': db.backend_kind,
        'config_source': db.config_source,
        'tables': ['social_channels', 'published_posts', 'post_metrics', 'post_comments'],
    }


def load_board_accounts(root: Path, *, board_filter: str | None = None) -> list[dict[str, str]]:
    """Read provider-free destination accounts from ``boards/*/ACCOUNTS.json``."""
    boards_dir = root / 'boards'
    if not boards_dir.is_dir():
        return []
    records: list[dict[str, str]] = []
    for board_dir in sorted(boards_dir.iterdir()):
        if not board_dir.is_dir():
            continue
        board_slug = board_dir.name
        if board_filter and board_slug != board_filter:
            continue
        accounts_file = board_dir / 'ACCOUNTS.json'
        if not accounts_file.is_file():
            continue
        try:
            payload = json.loads(accounts_file.read_text(encoding='utf-8'))
        except (OSError, json.JSONDecodeError):
            continue
        accounts = payload.get('accounts')
        if not isinstance(accounts, list):
            continue
        for item in accounts:
            if not isinstance(item, dict):
                continue
            platform = str(item.get('platform') or item.get('service') or '').strip().lower()
            handle = str(item.get('handle') or '').strip()
            if platform in VALID_PLATFORMS and handle:
                records.append(
                    {
                        'board': board_slug,
                        'platform': platform,
                        'handle': handle,
                        'normalized_handle': normalize_handle(handle),
                    }
                )
    return records


def upsert_channel(
    db: TrackerDB,
    *,
    board: str | None,
    platform: str,
    handle: str,
    external_id: str,
    display_name: str | None = None,
    token_env_key: str | None = None,
    extra: dict[str, Any] | None = None,
    now: datetime | None = None,
) -> dict[str, Any]:
    if platform not in VALID_PLATFORMS:
        raise ValueError(f'Unsupported platform {platform!r}; expected one of {", ".join(VALID_PLATFORMS)}')
    ts = format_iso_utc(now or now_utc())
    extra_json = json.dumps(extra or {}, ensure_ascii=False, sort_keys=True)

    # Ensure board row exists if a board slug was supplied and is missing in a fresh DB.
    if board:
        existing_board = db.get_board(board)
        if existing_board is None:
            board = None

    db.query(
        """
        INSERT INTO social_channels (
            board, platform, handle, external_id, display_name, token_env_key, extra_json, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(platform, external_id) DO UPDATE SET
            board = COALESCE(excluded.board, social_channels.board),
            handle = excluded.handle,
            display_name = COALESCE(excluded.display_name, social_channels.display_name),
            token_env_key = COALESCE(excluded.token_env_key, social_channels.token_env_key),
            extra_json = excluded.extra_json,
            updated_at = excluded.updated_at
        """,
        (board, platform, handle, external_id, display_name, token_env_key, extra_json, ts, ts),
    )
    res = db.query(
        'SELECT * FROM social_channels WHERE platform = ? AND external_id = ?',
        (platform, external_id),
    )
    return res.rows[0]


def list_channels(
    db: TrackerDB,
    *,
    board: str | None = None,
    platform: str | None = None,
) -> list[dict[str, Any]]:
    clauses: list[str] = []
    params: list[Any] = []
    if board:
        clauses.append('board = ?')
        params.append(board)
    if platform and platform != 'all':
        clauses.append('platform = ?')
        params.append(platform)
    where = f'WHERE {" AND ".join(clauses)}' if clauses else ''
    res = db.query(
        f'SELECT * FROM social_channels {where} ORDER BY board ASC, platform ASC, handle ASC',
        params,
    )
    return res.rows


def _match_discovered_channel_to_board(
    channel: ChannelInfo,
    board_accounts: list[dict[str, str]],
    *,
    fallback_board: str | None = None,
) -> tuple[str | None, str]:
    """Return ``(board_slug, canonical_handle)`` by matching against ``ACCOUNTS.json``."""
    candidates = [
        normalize_handle(channel.handle),
        normalize_handle(channel.display_name),
    ]
    for acc in board_accounts:
        if acc['platform'] != channel.platform:
            continue
        if acc['normalized_handle'] in candidates:
            return acc['board'], acc['handle']
    # Secondary loose match (ignore punctuation/underscores/dots/spaces)
    compact_candidates = {re.sub(r'[^a-z0-9]+', '', c) for c in candidates if c}
    for acc in board_accounts:
        if acc['platform'] != channel.platform:
            continue
        compact_acc = re.sub(r'[^a-z0-9]+', '', acc['normalized_handle'])
        if compact_acc and compact_acc in compact_candidates:
            return acc['board'], acc['handle']
    return fallback_board, channel.handle


def discover_and_register_channels(
    db: TrackerDB,
    root: Path,
    env: dict[str, str],
    *,
    board: str | None = None,
    platform: str = 'all',
    youtube_alias: str | None = None,
    meta_alias: str | None = None,
    timeout: int = 30,
    opener=None,
) -> dict[str, Any]:
    ensure_insights_schema(db)
    board_accounts = load_board_accounts(root, board_filter=board)

    # Auto-register board rows from disk if needed so FK constraints succeed cleanly.
    if board and (root / 'boards' / board).is_dir() and db.get_board(board) is None:
        db.upsert_board(board, status='approved')
    for acc in board_accounts:
        if db.get_board(acc['board']) is None and (root / 'boards' / acc['board']).is_dir():
            db.upsert_board(acc['board'], status='approved')

    discovered: list[dict[str, Any]] = []
    errors: list[dict[str, str]] = []

    if platform in ('all', 'meta', 'instagram', 'facebook'):
        meta_adapter = MetaInsightsAdapter(env, timeout=timeout, opener=opener)
        meta_aliases = tuple(x for x in (meta_alias, board) if x)
        try:
            meta_channels = meta_adapter.discover_channels(aliases=meta_aliases)
            for ch in meta_channels:
                if platform in ('instagram', 'facebook') and ch.platform != platform:
                    continue
                matched_board, canonical_handle = _match_discovered_channel_to_board(
                    ch,
                    board_accounts,
                    fallback_board=None,
                )
                if board and matched_board != board:
                    continue
                row = upsert_channel(
                    db,
                    board=matched_board,
                    platform=ch.platform,
                    handle=canonical_handle,
                    external_id=ch.external_id,
                    display_name=ch.display_name,
                    token_env_key=ch.token_env_key,
                    extra=ch.extra,
                )
                discovered.append(
                    {
                        'id': row['id'],
                        'board': row['board'],
                        'platform': row['platform'],
                        'handle': row['handle'],
                        'external_id': row['external_id'],
                        'display_name': row['display_name'],
                        'token_env_key': row['token_env_key'],
                        'matched_from_accounts_json': matched_board is not None,
                    }
                )
        except InsightsAdapterError as exc:
            errors.append({'platform': 'meta', 'message': str(exc)})

    if platform in ('all', 'youtube'):
        yt_adapter = YouTubeInsightsAdapter(env, timeout=timeout, opener=opener)
        yt_handles = [acc['handle'] for acc in board_accounts if acc['platform'] == 'youtube']
        token_keys_to_scan: list[str] = []
        if youtube_alias:
            suffix = normalize_env_suffix(youtube_alias)
            token_keys_to_scan.append(f'YOUTUBE_REFRESH_TOKEN_{suffix}' if suffix else 'YOUTUBE_REFRESH_TOKEN')
        else:
            # Scan all configured YOUTUBE_REFRESH_TOKEN and YOUTUBE_REFRESH_TOKEN_* keys
            # (each YouTube Brand Account has its own OAuth refresh token under the same Google login).
            configured_yt_keys = sorted(
                k
                for k, v in env.items()
                if (k == 'YOUTUBE_REFRESH_TOKEN' or k.startswith('YOUTUBE_REFRESH_TOKEN_'))
                and v.strip()
                and not v.strip().lower().startswith(('your-', 'replace-with-', '<'))
            )
            if configured_yt_keys:
                token_keys_to_scan.extend(configured_yt_keys)
            else:
                token_keys_to_scan.append('YOUTUBE_REFRESH_TOKEN')

        yt_aliases = tuple(
            dict.fromkeys(
                x
                for x in (
                    youtube_alias,
                    *(yt_handles),
                    *(re.sub(r'_id$', '', h, flags=re.IGNORECASE) for h in yt_handles),
                    board,
                )
                if x
            )
        )
        for token_key in token_keys_to_scan:
            try:
                yt_channels = yt_adapter.discover_channels(
                    token_env_key=token_key,
                    aliases=yt_aliases if youtube_alias else (),
                )
                for ch in yt_channels:
                    matched_board, canonical_handle = _match_discovered_channel_to_board(
                        ch,
                        board_accounts,
                        fallback_board=board if len(yt_channels) == 1 and board and len(token_keys_to_scan) == 1 else None,
                    )
                    if board and matched_board != board:
                        continue
                    row = upsert_channel(
                        db,
                        board=matched_board,
                        platform=ch.platform,
                        handle=canonical_handle,
                        external_id=ch.external_id,
                        display_name=ch.display_name,
                        token_env_key=ch.token_env_key,
                        extra=ch.extra,
                    )
                    discovered.append(
                        {
                            'id': row['id'],
                            'board': row['board'],
                            'platform': row['platform'],
                            'handle': row['handle'],
                            'external_id': row['external_id'],
                            'display_name': row['display_name'],
                            'token_env_key': row['token_env_key'],
                            'matched_from_accounts_json': matched_board is not None,
                        }
                    )
            except InsightsAdapterError as exc:
                errors.append({'platform': 'youtube', 'token_env_key': token_key, 'message': str(exc)})

    status = 'ok' if discovered or not errors else 'error'
    return {
        'status': status,
        'board_filter': board,
        'discovered_count': len(discovered),
        'channels': discovered,
        'errors': errors,
    }


# -- Production metadata & auto-matching --

def _normalize_text(text: str) -> str:
    lowered = (text or '').lower()
    lowered = re.sub(r'#\w+', ' ', lowered)
    lowered = re.sub(r'[^a-z0-9\s]+', ' ', lowered)
    return re.sub(r'\s+', ' ', lowered).strip()


def _extract_tokens(text: str) -> set[str]:
    return {tok for tok in _normalize_text(text).split() if len(tok) >= 3 and tok not in STOPWORDS}


def _extract_hashtags(text: str) -> set[str]:
    return {tag.lower() for tag in re.findall(r'#[A-Za-z0-9_]+', text or '')}


def _parse_content_package(path: Path) -> dict[str, Any]:
    if not path.is_file():
        return {}
    text = path.read_text(encoding='utf-8', errors='replace')
    titles: list[str] = []
    heading_match = re.search(r'^#\s+(?:Content package:\s*)?(.+)$', text, re.MULTILINE)
    if heading_match:
        titles.append(heading_match.group(1).strip())

    for match in re.finditer(r'^\s*-\s+\*\*(?:Recommended|Alternative\s*\d+)[^*]*:\*\*\s*(.+)$', text, re.MULTILINE):
        candidate = match.group(1).strip()
        if candidate and candidate not in titles:
            titles.append(candidate)

    caption_block = ''
    cap_match = re.search(r'##\s+Shared caption[^\n]*\n+```(?:text)?\n(.*?)\n```', text, re.DOTALL | re.IGNORECASE)
    if cap_match:
        caption_block = cap_match.group(1).strip()
    else:
        any_code = re.search(r'```(?:text)?\n(.*?)\n```', text, re.DOTALL)
        if any_code:
            caption_block = any_code.group(1).strip()

    board_match = re.search(r'Production slug / board\s*\|\s*`([^`]+)`\s*/\s*`([^`]+)`', text)
    board_from_pkg = board_match.group(2).strip() if board_match else None

    return {
        'titles': titles,
        'caption': caption_block,
        'hashtags': _extract_hashtags(text),
        'board': board_from_pkg,
    }


def _extract_episode_context(root: Path, slug: str) -> dict[str, Any]:
    prod_dir = root / 'productions' / slug
    episode_path = prod_dir / 'EPISODE.md'
    context: dict[str, Any] = {
        'slug': slug,
        'title': slug.replace('-', ' '),
        'board': None,
        'hook_option': None,
        'hook_mechanism': None,
        'hook_formula_id': None,
        'hook_formula_name': None,
        'hook_formula_source': None,
        'hook_line': None,
    }
    if not episode_path.is_file():
        return context

    text = episode_path.read_text(encoding='utf-8', errors='replace')
    h1 = re.search(r'^#\s+(.+)$', text, re.MULTILINE)
    if h1:
        context['title'] = h1.group(1).strip()

    board_m = re.search(r'\*\*Board:\*\*\s*`([^`]+)`', text)
    if board_m:
        context['board'] = board_m.group(1).strip()

    # Detect selected option number (e.g. "selected **Option 2**", "Selected hook: Option 1", "Option 2")
    selected_opt: str | None = None
    sel_patterns = (
        r'selected\s+\*\*Option\s+(\d+)\*\*',
        r'selected\s+Option\s+(\d+)',
        r'Selected hook[^:\n]*\(Option\s+(\d+)\)',
        r'built around Option\s+(\d+)',
        r'\*\*Recommendation:\*\*\s*Option\s+(\d+)',
    )
    for pat in sel_patterns:
        m = re.search(pat, text, re.IGNORECASE)
        if m:
            selected_opt = m.group(1)
            break
    context['hook_option'] = f'Option {selected_opt}' if selected_opt else None

    if selected_opt:
        opt_section = re.search(
            rf'###\s+Option\s+{selected_opt}\b[^\n]*\n(.*?)(?=\n###\s+Option\s+|\n\*\*Recommendation:|\n##\s+|\Z)',
            text,
            re.DOTALL | re.IGNORECASE,
        )
        opt_heading = re.search(rf'###\s+Option\s+{selected_opt}\b(?:\s*\([^)]*\))?\s*[—:-]\s*(.+)$', text, re.MULTILINE)
        if opt_section:
            body = opt_section.group(1)
            mech = re.search(r'\*\*Mechanism:\*\*\s*(.+)', body)
            if mech:
                context['hook_mechanism'] = mech.group(1).strip()
            elif opt_heading:
                context['hook_mechanism'] = opt_heading.group(1).strip()
            fm = re.search(r'(?:\*\*Formula(?:\s+ID)?:\*\*|formula_id\s*:)\s*`?([a-z0-9-]+)`?', body, re.I)
            if fm:
                context['hook_formula_id'] = fm.group(1).strip().lower()
            quote = re.search(r'^>\s*[“"]?(.+?)[”"]?\s*$', body, re.MULTILINE)
            if quote:
                context['hook_line'] = quote.group(1).strip()
        elif opt_heading:
            context['hook_mechanism'] = opt_heading.group(1).strip()

    if not context['hook_formula_id']:
        fm_any = re.search(r'(?:\*\*Formula(?:\s+ID)?:\*\*|formula_id\s*:)\s*`?([a-z0-9-]+)`?', text, re.I)
        if fm_any:
            context['hook_formula_id'] = fm_any.group(1).strip().lower()

    if not context['hook_line']:
        spoken_m = re.search(r'\*Spoken line:\*\s*[“"]?(.+?)[”"]?$', text, re.MULTILINE)
        if spoken_m:
            context['hook_line'] = spoken_m.group(1).strip()

    bank_by_id = {f['id']: f for f in script_lint.load_formula_bank().get('formulas', [])}
    if context['hook_formula_id'] and context['hook_formula_id'] in bank_by_id:
        context['hook_formula_name'] = bank_by_id[context['hook_formula_id']]['name']
        context['hook_formula_source'] = 'recorded'
    elif context['hook_line'] or context['title']:
        classified = script_lint.classify_formula(context['hook_line'] or context['title'] or '')
        context['hook_formula_id'] = classified['id']
        context['hook_formula_name'] = classified['name']
        context['hook_formula_source'] = 'classified'

    return context


def collect_local_productions(
    root: Path,
    db: TrackerDB | None = None,
    *,
    board_filter: str | None = None,
) -> list[dict[str, Any]]:
    """Build candidate production index from tracker DB + local ``productions/*`` folders."""
    by_slug: dict[str, dict[str, Any]] = {}
    if db is not None:
        try:
            for row in db.list_productions(board=board_filter):
                by_slug[row['slug']] = {
                    'slug': row['slug'],
                    'topic': row['topic'],
                    'board': row['board'],
                    'titles': [row['topic']] if row.get('topic') else [],
                    'caption': '',
                    'hashtags': set(),
                }
        except Exception:
            pass

    prods_dir = root / 'productions'
    if prods_dir.is_dir():
        for prod_dir in sorted(prods_dir.iterdir()):
            if not prod_dir.is_dir():
                continue
            slug = prod_dir.name
            ep_ctx = _extract_episode_context(root, slug)
            pkg = _parse_content_package(prod_dir / 'CONTENT_PACKAGE.md')
            resolved_board = (
                (by_slug.get(slug) or {}).get('board')
                or pkg.get('board')
                or ep_ctx.get('board')
            )
            if board_filter and resolved_board and resolved_board != board_filter:
                continue
            if board_filter and not resolved_board and slug not in by_slug:
                continue

            entry = by_slug.setdefault(
                slug,
                {
                    'slug': slug,
                    'topic': ep_ctx.get('title') or slug.replace('-', ' '),
                    'board': resolved_board,
                    'titles': [],
                    'caption': '',
                    'hashtags': set(),
                },
            )
            if resolved_board and not entry.get('board'):
                entry['board'] = resolved_board
            for title in [ep_ctx.get('title'), *(pkg.get('titles') or [])]:
                if title and title not in entry['titles']:
                    entry['titles'].append(title)
            if pkg.get('caption'):
                entry['caption'] = pkg['caption']
            if pkg.get('hashtags'):
                entry['hashtags'] = set(entry['hashtags']) | set(pkg['hashtags'])

    return list(by_slug.values())


def score_post_against_production(post_title: str, post_caption: str, prod: dict[str, Any]) -> float:
    """Compute a 0..1 similarity score between a platform post and a local production."""
    norm_post_title = _normalize_text(post_title)
    first_caption_line = ''
    for line in (post_caption or '').splitlines():
        if line.strip():
            first_caption_line = _normalize_text(line)
            break
    post_headline = norm_post_title or first_caption_line
    post_full_tokens = _extract_tokens(f'{post_title} {post_caption[:400]}')
    post_hashtags = _extract_hashtags(f'{post_title} {post_caption}')

    best_title_sim = 0.0
    for candidate_title in prod.get('titles') or []:
        norm_cand = _normalize_text(candidate_title)
        if not norm_cand:
            continue
        if post_headline and (norm_cand == post_headline or norm_cand in post_headline or post_headline in norm_cand):
            min_len = min(len(norm_cand), len(post_headline))
            if min_len >= 12:
                best_title_sim = max(best_title_sim, 0.96 if norm_cand == post_headline else 0.88)
        if post_headline:
            ratio = SequenceMatcher(None, post_headline, norm_cand).ratio()
            best_title_sim = max(best_title_sim, ratio)

    # Token Jaccard overlap against slug + titles
    slug_phrase = prod['slug'].replace('-', ' ')
    prod_tokens = _extract_tokens(' '.join([slug_phrase, *(prod.get('titles') or [])]))
    token_overlap = 0.0
    if prod_tokens and post_full_tokens:
        inter = len(prod_tokens & post_full_tokens)
        union = len(prod_tokens | post_full_tokens)
        # Recall against production keywords matters more because captions contain extra boilerplate
        recall = inter / len(prod_tokens)
        jaccard = inter / union
        token_overlap = 0.65 * recall + 0.35 * jaccard

    # Caption opening similarity
    caption_sim = 0.0
    prod_caption = _normalize_text(prod.get('caption') or '')
    post_caption_norm = _normalize_text(post_caption or '')
    if prod_caption and post_caption_norm:
        caption_sim = SequenceMatcher(None, prod_caption[:260], post_caption_norm[:260]).ratio()

    # Hashtag bonus (specific tags excluding generic board tag like #bikindihalaman)
    prod_tags = {t for t in (prod.get('hashtags') or set()) if t not in {'#bikindihalaman', '#shorts', '#reels'}}
    tag_bonus = 0.0
    if prod_tags and post_hashtags:
        shared_tags = len(prod_tags & post_hashtags)
        tag_bonus = min(0.15, (shared_tags / len(prod_tags)) * 0.15)

    combined = max(best_title_sim, 0.55 * best_title_sim + 0.35 * token_overlap + 0.25 * caption_sim) + tag_bonus
    return round(min(1.0, combined), 4)


def match_post_to_productions(
    post_title: str,
    post_caption: str,
    productions: list[dict[str, Any]],
    *,
    min_score: float = 0.62,
    min_gap: float = 0.08,
) -> tuple[str | None, float]:
    if not productions:
        return None, 0.0
    scored: list[tuple[float, str]] = []
    for prod in productions:
        sc = score_post_against_production(post_title, post_caption, prod)
        scored.append((sc, prod['slug']))
    scored.sort(reverse=True)
    best_score, best_slug = scored[0]
    second_score = scored[1][0] if len(scored) > 1 else 0.0
    if best_score >= min_score and (best_score - second_score >= min_gap or best_score >= 0.90):
        return best_slug, best_score
    return None, best_score


def store_post_and_snapshot(
    db: TrackerDB,
    post: PostRecord,
    *,
    channel_id: int | None,
    board: str | None,
    production_slug: str | None = None,
    match_method: str | None = None,
    match_score: float | None = None,
    captured_at: datetime | None = None,
) -> dict[str, Any]:
    ts = format_iso_utc(captured_at or now_utc())

    # Preserve existing manual link if post already exists.
    existing = db.query(
        'SELECT production_slug, match_method, match_score FROM published_posts WHERE post_key = ?',
        (post.post_key,),
    ).rows
    if existing and existing[0].get('match_method') == 'manual':
        production_slug = existing[0]['production_slug']
        match_method = 'manual'
        match_score = existing[0]['match_score']

    # Verify production_slug exists in productions table before storing FK; if local-only, keep NULL until registered.
    resolved_slug = production_slug
    if resolved_slug:
        if db.get_production(resolved_slug) is None:
            resolved_slug = None
            if match_method == 'auto':
                match_method = 'unregistered_local_match'

    db.query(
        """
        INSERT INTO published_posts (
            post_key, channel_id, board, production_slug, platform, external_post_id,
            handle, title, caption, permalink, published_at, duration_sec,
            match_method, match_score, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ON CONFLICT(post_key) DO UPDATE SET
            channel_id = COALESCE(excluded.channel_id, published_posts.channel_id),
            board = COALESCE(excluded.board, published_posts.board),
            production_slug = CASE
                WHEN published_posts.match_method = 'manual' THEN published_posts.production_slug
                ELSE COALESCE(excluded.production_slug, published_posts.production_slug)
            END,
            handle = excluded.handle,
            title = CASE WHEN excluded.title != '' THEN excluded.title ELSE published_posts.title END,
            caption = CASE WHEN excluded.caption != '' THEN excluded.caption ELSE published_posts.caption END,
            permalink = CASE WHEN excluded.permalink != '' THEN excluded.permalink ELSE published_posts.permalink END,
            published_at = COALESCE(excluded.published_at, published_posts.published_at),
            duration_sec = COALESCE(excluded.duration_sec, published_posts.duration_sec),
            match_method = CASE
                WHEN published_posts.match_method = 'manual' THEN 'manual'
                ELSE COALESCE(excluded.match_method, published_posts.match_method)
            END,
            match_score = CASE
                WHEN published_posts.match_method = 'manual' THEN published_posts.match_score
                ELSE COALESCE(excluded.match_score, published_posts.match_score)
            END,
            updated_at = excluded.updated_at
        """,
        (
            post.post_key,
            channel_id,
            board,
            resolved_slug,
            post.platform,
            post.external_post_id,
            post.handle,
            post.title,
            post.caption,
            post.permalink,
            post.published_at,
            post.duration_sec,
            match_method,
            match_score,
            ts,
            ts,
        ),
    )

    m = post.metrics
    raw_json = json.dumps(m.raw, ensure_ascii=False, sort_keys=True)
    db.query(
        """
        INSERT INTO post_metrics (
            post_key, captured_at, views, reach, likes, comments, shares, saves, replays,
            avg_watch_sec, avg_view_pct, total_watch_sec, skip_rate_3s, subs_gained, raw_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """,
        (
            post.post_key,
            ts,
            m.views,
            m.reach,
            m.likes,
            m.comments,
            m.shares,
            m.saves,
            m.replays,
            m.avg_watch_sec,
            m.avg_view_pct,
            m.total_watch_sec,
            m.skip_rate_3s,
            m.subs_gained,
            raw_json,
        ),
    )
    return {
        'post_key': post.post_key,
        'platform': post.platform,
        'production_slug': resolved_slug,
        'match_method': match_method,
        'match_score': match_score,
        'views': m.views,
    }


def sync_channels(
    db: TrackerDB,
    root: Path,
    env: dict[str, str],
    *,
    board: str | None = None,
    platform: str = 'all',
    limit: int = 25,
    since_days: int = 90,
    auto_match: bool = True,
    timeout: int = 30,
    opener=None,
) -> dict[str, Any]:
    ensure_insights_schema(db)
    channels = list_channels(db, board=board, platform=platform)
    if not channels:
        return {
            'status': 'no_channels',
            'board_filter': board,
            'platform_filter': platform,
            'message': 'No registered social channels found. Run `insights.py discover` first.',
            'synced_posts': 0,
            'channel_results': [],
        }

    meta_adapter = MetaInsightsAdapter(env, timeout=timeout, opener=opener)
    yt_adapter = YouTubeInsightsAdapter(env, timeout=timeout, opener=opener)

    prods_cache: dict[str | None, list[dict[str, Any]]] = {}

    def _get_prods(b: str | None) -> list[dict[str, Any]]:
        if b not in prods_cache:
            prods_cache[b] = collect_local_productions(root, db, board_filter=b)
        return prods_cache[b]

    channel_results: list[dict[str, Any]] = []
    total_posts = 0
    total_matched = 0
    errors = 0

    for ch in channels:
        ch_platform = ch['platform']
        ch_board = ch.get('board')
        ch_handle = ch['handle']
        ch_ext_id = ch['external_id']
        token_key = ch.get('token_env_key')
        extra = {}
        try:
            extra = json.loads(ch.get('extra_json') or '{}')
        except json.JSONDecodeError:
            extra = {}

        aliases = tuple(
            x
            for x in (
                ch_handle,
                re.sub(r'_id$', '', ch_handle, flags=re.IGNORECASE),
                ch_board,
            )
            if x
        )
        try:
            if ch_platform == 'instagram':
                posts = meta_adapter.fetch_instagram_posts(
                    ch_ext_id,
                    handle=ch_handle,
                    token_env_key=token_key,
                    aliases=aliases,
                    limit=limit,
                    since_days=since_days,
                )
            elif ch_platform == 'facebook':
                posts = meta_adapter.fetch_facebook_posts(
                    ch_ext_id,
                    handle=ch_handle,
                    token_env_key=token_key,
                    aliases=aliases,
                    limit=limit,
                    since_days=since_days,
                )
            elif ch_platform == 'youtube':
                posts = yt_adapter.fetch_youtube_posts(
                    ch_ext_id,
                    handle=ch_handle,
                    token_env_key=token_key,
                    aliases=aliases,
                    uploads_playlist_id=extra.get('uploads_playlist_id'),
                    limit=limit,
                    since_days=since_days,
                )
            else:
                continue

            prods = _get_prods(ch_board) if auto_match else []
            matched_in_ch = 0
            for post in posts:
                slug = None
                method = None
                score = None
                if auto_match and prods:
                    slug, score = match_post_to_productions(post.title, post.caption, prods)
                    if slug:
                        method = 'auto'
                        matched_in_ch += 1
                store_post_and_snapshot(
                    db,
                    post,
                    channel_id=ch['id'],
                    board=ch_board,
                    production_slug=slug,
                    match_method=method,
                    match_score=score,
                )

            total_posts += len(posts)
            total_matched += matched_in_ch
            channel_results.append(
                {
                    'status': 'ok',
                    'board': ch_board,
                    'platform': ch_platform,
                    'handle': ch_handle,
                    'posts_synced': len(posts),
                    'auto_matched': matched_in_ch,
                }
            )
        except InsightsAdapterError as exc:
            errors += 1
            channel_results.append(
                {
                    'status': 'error',
                    'board': ch_board,
                    'platform': ch_platform,
                    'handle': ch_handle,
                    'message': str(exc),
                }
            )

    return {
        'status': 'ok' if errors == 0 else ('partial' if total_posts > 0 else 'error'),
        'board_filter': board,
        'platform_filter': platform,
        'synced_posts': total_posts,
        'auto_matched': total_matched,
        'error_count': errors,
        'channel_results': channel_results,
    }


def _extract_post_identifier(raw_ref: str) -> tuple[str | None, str]:
    """Parse a post_key (``youtube:abc``) or platform URL into ``(platform_or_None, id_or_url)``."""
    ref = raw_ref.strip()
    if ':' in ref and ref.split(':', 1)[0] in VALID_PLATFORMS and not ref.startswith('http'):
        plat, ext_id = ref.split(':', 1)
        return plat, ext_id.strip()

    parsed = urllib.parse.urlparse(ref)
    host = parsed.netloc.lower()
    if 'youtube.com' in host or 'youtu.be' in host:
        if 'youtu.be' in host:
            vid = parsed.path.strip('/').split('/')[0]
            if vid:
                return 'youtube', vid
        if '/shorts/' in parsed.path:
            vid = parsed.path.split('/shorts/', 1)[1].strip('/').split('/')[0]
            if vid:
                return 'youtube', vid
        qs = urllib.parse.parse_qs(parsed.query)
        if qs.get('v'):
            return 'youtube', qs['v'][0]
    return None, ref


def _resolve_post_row(db: TrackerDB, post_ref: str) -> dict[str, Any] | None:
    plat, ident = _extract_post_identifier(post_ref)
    if plat and ident:
        res = db.query('SELECT * FROM published_posts WHERE post_key = ?', (f'{plat}:{ident}',))
        if res.rows:
            return res.rows[0]
    res = db.query(
        'SELECT * FROM published_posts WHERE permalink = ? OR external_post_id = ? OR post_key = ? LIMIT 1',
        (post_ref.strip(), ident, post_ref.strip()),
    )
    return res.rows[0] if res.rows else None


def link_post_to_production(
    db: TrackerDB,
    production_slug: str,
    post_ref: str,
) -> dict[str, Any]:
    ensure_insights_schema(db)
    prod = db.get_production(production_slug)
    if prod is None:
        raise ValueError(f'Production slug {production_slug!r} does not exist in tracker DB.')

    row = _resolve_post_row(db, post_ref)

    if row is None:
        raise ValueError(
            f'No synced post found matching {post_ref!r}. Run `insights.py sync` first or pass the exact post_key/permalink.'
        )

    ts = format_iso_utc(now_utc())
    db.query(
        """
        UPDATE published_posts
        SET production_slug = ?, board = COALESCE(?, board), match_method = 'manual', match_score = 1.0, updated_at = ?
        WHERE post_key = ?
        """,
        (production_slug, prod.get('board'), ts, row['post_key']),
    )
    return {
        'status': 'ok',
        'post_key': row['post_key'],
        'platform': row['platform'],
        'production_slug': production_slug,
        'title': row.get('title'),
        'permalink': row.get('permalink'),
    }


def rematch_unlinked_posts(
    db: TrackerDB,
    root: Path,
    *,
    board: str | None = None,
    apply: bool = False,
) -> dict[str, Any]:
    ensure_insights_schema(db)
    where = 'WHERE production_slug IS NULL'
    params: list[Any] = []
    if board:
        where += ' AND board = ?'
        params.append(board)
    rows = db.query(f'SELECT * FROM published_posts {where} ORDER BY published_at DESC', params).rows
    prods = collect_local_productions(root, db, board_filter=board)

    matches: list[dict[str, Any]] = []
    unmatched: list[dict[str, Any]] = []
    ts = format_iso_utc(now_utc())
    for row in rows:
        slug, score = match_post_to_productions(row.get('title') or '', row.get('caption') or '', prods)
        if slug:
            registered = db.get_production(slug) is not None
            if apply and registered:
                db.query(
                    'UPDATE published_posts SET production_slug = ?, match_method = ?, match_score = ?, updated_at = ? WHERE post_key = ?',
                    (slug, 'auto', score, ts, row['post_key']),
                )
            matches.append(
                {
                    'post_key': row['post_key'],
                    'platform': row['platform'],
                    'title': row.get('title'),
                    'matched_slug': slug,
                    'score': score,
                    'applied': bool(apply and registered),
                    'in_tracker_db': registered,
                }
            )
        else:
            unmatched.append(
                {
                    'post_key': row['post_key'],
                    'platform': row['platform'],
                    'title': row.get('title'),
                    'best_score': score,
                }
            )

    return {
        'status': 'ok',
        'applied': apply,
        'matched_count': len(matches),
        'unmatched_count': len(unmatched),
        'matches': matches,
        'unmatched': unmatched,
    }


# -- Audience Comments Sync & Query --

_UPSERT_COMMENT_SQL = """
INSERT INTO post_comments (
    comment_key, post_key, platform, external_comment_id, parent_comment_id,
    author, text, like_count, reply_count, published_at, fetched_at, raw_json
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
ON CONFLICT(platform, external_comment_id) DO UPDATE SET
    parent_comment_id = COALESCE(excluded.parent_comment_id, post_comments.parent_comment_id),
    author = COALESCE(excluded.author, post_comments.author),
    text = excluded.text,
    like_count = COALESCE(excluded.like_count, post_comments.like_count),
    reply_count = COALESCE(excluded.reply_count, post_comments.reply_count),
    published_at = COALESCE(excluded.published_at, post_comments.published_at),
    fetched_at = excluded.fetched_at,
    raw_json = excluded.raw_json
""".strip()


def store_comments(
    db: TrackerDB,
    post_key: str,
    comments: list[CommentRecord],
    *,
    now: datetime | None = None,
) -> int:
    """Upsert fetched CommentRecord rows for a synced post into ``post_comments``."""
    if not comments:
        return 0
    ts = format_iso_utc(now or now_utc())
    stmts: list[tuple[str, tuple[Any, ...]]] = []
    for item in comments:
        stmts.append(
            (
                _UPSERT_COMMENT_SQL,
                (
                    item.comment_key,
                    post_key,
                    item.platform,
                    item.external_comment_id,
                    item.parent_comment_id,
                    item.author,
                    item.text,
                    item.like_count,
                    item.reply_count,
                    item.published_at,
                    ts,
                    json.dumps(item.raw or {}, ensure_ascii=False, sort_keys=True),
                ),
            )
        )
    chunk_size = 50
    for idx in range(0, len(stmts), chunk_size):
        db.batch(stmts[idx : idx + chunk_size], transactional=False)
    return len(stmts)


def sync_comments(
    db: TrackerDB,
    root: Path,
    env: dict[str, str],
    *,
    board: str | None = None,
    platform: str = 'all',
    post_ref: str | None = None,
    production_slug: str | None = None,
    since_days: int = 90,
    limit_posts: int = 50,
    limit_comments: int = 200,
    include_replies: bool = True,
    include_zero_comment_posts: bool = False,
    timeout: int = 30,
    opener=None,
) -> dict[str, Any]:
    """Fetch comments & replies from official APIs for synced posts and persist them to ``post_comments``."""
    del root
    ensure_insights_schema(db)

    clauses: list[str] = []
    params: list[Any] = []
    if post_ref:
        resolved = _resolve_post_row(db, post_ref)
        if resolved is None:
            raise ValueError(
                f'No synced post found matching {post_ref!r}. Run `insights.py sync` first or pass an exact post_key/permalink.'
            )
        clauses.append('p.post_key = ?')
        params.append(resolved['post_key'])
    else:
        if board:
            clauses.append('p.board = ?')
            params.append(board)
        if platform and platform != 'all':
            clauses.append('p.platform = ?')
            params.append(platform)
        if production_slug:
            clauses.append('p.production_slug = ?')
            params.append(production_slug)
        if since_days and since_days > 0:
            cutoff_iso = format_iso_utc(now_utc() - timedelta(days=since_days))
            clauses.append('(p.published_at IS NULL OR p.published_at >= ?)')
            params.append(cutoff_iso)

    where = f'WHERE {" AND ".join(clauses)}' if clauses else ''
    sql = f"""
        SELECT
            p.post_key, p.channel_id, p.board, p.production_slug, p.platform,
            p.external_post_id, p.handle, p.title, p.permalink, p.published_at,
            c.external_id AS channel_external_id,
            c.token_env_key AS token_env_key,
            (
                SELECT m.comments
                FROM post_metrics m
                WHERE m.post_key = p.post_key
                ORDER BY m.captured_at DESC, m.id DESC
                LIMIT 1
            ) AS latest_comments_count
        FROM published_posts p
        LEFT JOIN social_channels c ON c.id = p.channel_id
        {where}
        ORDER BY COALESCE(latest_comments_count, 0) DESC, p.published_at DESC
        LIMIT ?
    """
    params.append(max(1, int(limit_posts)))
    rows = db.query(sql, params).rows

    if not rows:
        return {
            'status': 'no_posts',
            'board_filter': board,
            'platform_filter': platform,
            'message': 'No matching synced posts found. Run `insights.py sync` first.',
            'posts_checked': 0,
            'posts_skipped_zero': 0,
            'comments_synced': 0,
            'top_level_synced': 0,
            'replies_synced': 0,
            'error_count': 0,
            'post_results': [],
        }

    meta_adapter = MetaInsightsAdapter(env, timeout=timeout, opener=opener)
    yt_adapter = YouTubeInsightsAdapter(env, timeout=timeout, opener=opener)

    explicit_target = bool(post_ref or production_slug)
    post_results: list[dict[str, Any]] = []
    posts_checked = 0
    posts_skipped_zero = 0
    comments_synced = 0
    top_level_synced = 0
    replies_synced = 0
    error_count = 0

    for row in rows:
        latest_cnt = row.get('latest_comments_count')
        if not explicit_target and not include_zero_comment_posts and latest_cnt is not None and int(latest_cnt) == 0:
            posts_skipped_zero += 1
            continue

        posts_checked += 1
        plat = row['platform']
        ext_post_id = str(row['external_post_id'])
        token_key = row.get('token_env_key')
        handle = row.get('handle') or ''
        row_board = row.get('board')
        aliases = tuple(
            x
            for x in (
                handle,
                re.sub(r'_id$', '', handle, flags=re.IGNORECASE),
                row_board,
            )
            if x
        )

        try:
            if plat == 'instagram':
                fetched = meta_adapter.fetch_instagram_comments(
                    ext_post_id,
                    token_env_key=token_key,
                    aliases=aliases,
                    limit=limit_comments,
                    include_replies=include_replies,
                )
            elif plat == 'facebook':
                fetched = meta_adapter.fetch_facebook_comments(
                    ext_post_id,
                    page_id=row.get('channel_external_id'),
                    token_env_key=token_key,
                    aliases=aliases,
                    limit=limit_comments,
                    include_replies=include_replies,
                )
            elif plat == 'youtube':
                fetched = yt_adapter.fetch_youtube_comments(
                    ext_post_id,
                    token_env_key=token_key,
                    aliases=aliases,
                    limit=limit_comments,
                    include_replies=include_replies,
                )
            else:
                continue

            stored = store_comments(db, row['post_key'], fetched)
            top_cnt = sum(1 for c in fetched if not c.parent_comment_id)
            rep_cnt = len(fetched) - top_cnt
            comments_synced += stored
            top_level_synced += top_cnt
            replies_synced += rep_cnt
            post_results.append(
                {
                    'status': 'ok',
                    'post_key': row['post_key'],
                    'platform': plat,
                    'production_slug': row.get('production_slug'),
                    'title': row.get('title'),
                    'top_level': top_cnt,
                    'replies': rep_cnt,
                    'stored': stored,
                }
            )
        except InsightsAdapterError as exc:
            error_count += 1
            post_results.append(
                {
                    'status': 'error',
                    'post_key': row['post_key'],
                    'platform': plat,
                    'production_slug': row.get('production_slug'),
                    'title': row.get('title'),
                    'message': str(exc),
                }
            )

    if error_count == 0:
        status = 'ok'
    elif posts_checked > error_count:
        status = 'partial'
    else:
        status = 'error'

    return {
        'status': status,
        'board_filter': board,
        'platform_filter': platform,
        'posts_checked': posts_checked,
        'posts_skipped_zero': posts_skipped_zero,
        'comments_synced': comments_synced,
        'top_level_synced': top_level_synced,
        'replies_synced': replies_synced,
        'error_count': error_count,
        'post_results': post_results,
    }


def list_comments(
    db: TrackerDB,
    *,
    board: str | None = None,
    platform: str = 'all',
    post_ref: str | None = None,
    production_slug: str | None = None,
    since_days: int | None = None,
    include_replies: bool = True,
    limit: int = 500,
) -> dict[str, Any]:
    """Read stored comments from ``post_comments`` grouped by post with threaded replies."""
    ensure_insights_schema(db)

    clauses: list[str] = []
    params: list[Any] = []
    if post_ref:
        resolved = _resolve_post_row(db, post_ref)
        if resolved is None:
            return {
                'status': 'no_data',
                'board_filter': board,
                'platform_filter': platform,
                'total_posts': 0,
                'total_top_level': 0,
                'total_replies': 0,
                'total_comments': 0,
                'by_platform': {},
                'posts': [],
            }
        clauses.append('c.post_key = ?')
        params.append(resolved['post_key'])
    else:
        if board:
            clauses.append('p.board = ?')
            params.append(board)
        if platform and platform != 'all':
            clauses.append('c.platform = ?')
            params.append(platform)
        if production_slug:
            clauses.append('p.production_slug = ?')
            params.append(production_slug)
        if since_days and since_days > 0:
            cutoff_iso = format_iso_utc(now_utc() - timedelta(days=since_days))
            clauses.append('(c.published_at IS NULL OR c.published_at >= ?)')
            params.append(cutoff_iso)
    if not include_replies:
        clauses.append('c.parent_comment_id IS NULL')

    where = f'WHERE {" AND ".join(clauses)}' if clauses else ''
    sql = f"""
        SELECT
            c.comment_key, c.post_key, c.platform, c.external_comment_id, c.parent_comment_id,
            c.author, c.text, c.like_count, c.reply_count, c.published_at, c.fetched_at,
            p.board, p.production_slug, p.handle, p.title, p.permalink,
            (
                SELECT m.views
                FROM post_metrics m
                WHERE m.post_key = p.post_key
                ORDER BY m.captured_at DESC, m.id DESC
                LIMIT 1
            ) AS views
        FROM post_comments c
        JOIN published_posts p ON p.post_key = c.post_key
        {where}
        ORDER BY c.published_at DESC, c.comment_key ASC
        LIMIT ?
    """
    params.append(max(1, int(limit)))
    rows = db.query(sql, params).rows

    if not rows:
        return {
            'status': 'no_data',
            'board_filter': board,
            'platform_filter': platform,
            'total_posts': 0,
            'total_top_level': 0,
            'total_replies': 0,
            'total_comments': 0,
            'by_platform': {},
            'posts': [],
        }

    posts_map: dict[str, dict[str, Any]] = {}
    by_platform: dict[str, dict[str, int]] = {}
    top_by_post_and_id: dict[tuple[str, str], dict[str, Any]] = {}
    orphan_replies: list[tuple[str, dict[str, Any]]] = []

    for r in rows:
        pk = r['post_key']
        plat = r['platform']
        if pk not in posts_map:
            posts_map[pk] = {
                'post_key': pk,
                'platform': plat,
                'board': r.get('board'),
                'production_slug': r.get('production_slug'),
                'handle': r.get('handle'),
                'title': r.get('title') or '',
                'permalink': r.get('permalink') or '',
                'views': r.get('views'),
                'top_level_count': 0,
                'reply_count': 0,
                'total_comments': 0,
                'comments': [],
            }
        if plat not in by_platform:
            by_platform[plat] = {'posts': 0, 'top_level': 0, 'replies': 0, 'total': 0}

        if not r.get('parent_comment_id'):
            entry = {
                'comment_key': r['comment_key'],
                'external_comment_id': r['external_comment_id'],
                'author': r.get('author'),
                'text': r.get('text') or '',
                'like_count': r.get('like_count') or 0,
                'published_at': r.get('published_at'),
                'replies': [],
            }
            posts_map[pk]['comments'].append(entry)
            posts_map[pk]['top_level_count'] += 1
            posts_map[pk]['total_comments'] += 1
            by_platform[plat]['top_level'] += 1
            by_platform[plat]['total'] += 1
            top_by_post_and_id[(pk, str(r['external_comment_id']))] = entry

    for r in rows:
        parent_id = r.get('parent_comment_id')
        if not parent_id:
            continue
        pk = r['post_key']
        plat = r['platform']
        rep_entry = {
            'comment_key': r['comment_key'],
            'external_comment_id': r['external_comment_id'],
            'parent_comment_id': parent_id,
            'author': r.get('author'),
            'text': r.get('text') or '',
            'like_count': r.get('like_count') or 0,
            'published_at': r.get('published_at'),
        }
        parent = top_by_post_and_id.get((pk, str(parent_id)))
        if parent is not None:
            parent['replies'].append(rep_entry)
        else:
            orphan_replies.append((pk, rep_entry))
        posts_map[pk]['reply_count'] += 1
        posts_map[pk]['total_comments'] += 1
        by_platform[plat]['replies'] += 1
        by_platform[plat]['total'] += 1

    for pk, rep_entry in orphan_replies:
        posts_map[pk]['comments'].append({**rep_entry, 'replies': []})

    posts_list = sorted(posts_map.values(), key=lambda p: (p['total_comments'], p.get('views') or 0), reverse=True)
    for p in posts_list:
        by_platform[p['platform']]['posts'] += 1
        p['comments'].sort(key=lambda c: (c.get('like_count') or 0, str(c.get('published_at') or '')), reverse=True)
        for c in p['comments']:
            c['replies'].sort(key=lambda rp: str(rp.get('published_at') or ''))

    total_top = sum(p['top_level_count'] for p in posts_list)
    total_rep = sum(p['reply_count'] for p in posts_list)
    return {
        'status': 'ok',
        'board_filter': board,
        'platform_filter': platform,
        'total_posts': len(posts_list),
        'total_top_level': total_top,
        'total_replies': total_rep,
        'total_comments': total_top + total_rep,
        'by_platform': by_platform,
        'posts': posts_list,
    }


def format_comments_markdown(report: dict[str, Any]) -> str:
    """Format a ``list_comments`` payload as compact, analysis-ready Markdown."""
    if report.get('status') != 'ok' or not report.get('posts'):
        return '_No stored comments matched the filter. Run `insights.py comments sync` first._\n'

    header_parts = ['## Synced Audience Comments']
    if report.get('board_filter'):
        header_parts.append(f"(`{report['board_filter']}`)")
    lines = [
        ' '.join(header_parts),
        '',
        (
            f"- **Total:** {report['total_comments']} comments "
            f"({report['total_top_level']} top-level + {report['total_replies']} replies) "
            f"across {report['total_posts']} post(s)"
        ),
    ]
    plat_parts = [
        f"{plat}: {stats['total']} ({stats['top_level']} top + {stats['replies']} rep, {stats['posts']} posts)"
        for plat, stats in sorted((report.get('by_platform') or {}).items())
    ]
    if plat_parts:
        lines.append(f"- **By platform:** {' | '.join(plat_parts)}")

    for p in report['posts']:
        slug = p.get('production_slug') or '(unlinked)'
        views_txt = f"{p['views']:,} views" if p.get('views') is not None else 'views n/a'
        lines.extend(
            [
                '',
                f"### [{p['platform'].upper()}] `{slug}` — {p.get('title') or p['post_key']}",
                f"- `{p['post_key']}` | {views_txt} | {p['top_level_count']} top + {p['reply_count']} replies",
            ]
        )
        for idx, c in enumerate(p['comments'], 1):
            who = c.get('author') or 'anon'
            likes = c.get('like_count') or 0
            date_s = str(c.get('published_at') or '')[:10]
            txt = (c.get('text') or '').replace('\r', ' ').replace('\n', ' / ').strip()
            lines.append(f"  {idx}. **[{who} | ♥{likes} | {date_s}]** {txt}")
            for ridx, r in enumerate(c.get('replies') or [], 1):
                rwho = r.get('author') or 'anon'
                rlikes = r.get('like_count') or 0
                rdate = str(r.get('published_at') or '')[:10]
                rtxt = (r.get('text') or '').replace('\r', ' ').replace('\n', ' / ').strip()
                lines.append(f"     - ↳ {idx}.{ridx} [{rwho} | ♥{rlikes} | {rdate}] {rtxt}")
    return '\n'.join(lines) + '\n'


# -- Performance Brief / Feedback Loop --

def _median(values: list[float]) -> float | None:
    clean = [float(v) for v in values if v is not None]
    if not clean:
        return None
    return round(statistics.median(clean), 2)


def _rate_pct(numerator: int | None, denominator: int | None) -> float | None:
    if numerator is None or not denominator or denominator <= 0:
        return None
    return round((numerator / denominator) * 100.0, 2)


def _fetch_latest_board_posts(
    db: TrackerDB,
    board: str,
    *,
    days: int = 90,
) -> list[dict[str, Any]]:
    cutoff = format_iso_utc(now_utc() - timedelta(days=days)) if days > 0 else '1970-01-01T00:00:00Z'
    res = db.query(
        """
        SELECT
            p.post_key, p.board, p.production_slug, p.platform, p.external_post_id,
            p.handle, p.title, p.permalink, p.published_at, p.duration_sec,
            p.match_method, p.match_score,
            m.captured_at, m.views, m.reach, m.likes, m.comments, m.shares, m.saves,
            m.replays, m.avg_watch_sec, m.avg_view_pct, m.total_watch_sec,
            m.skip_rate_3s, m.subs_gained
        FROM published_posts p
        JOIN post_metrics m ON m.id = (
            SELECT MAX(m2.id) FROM post_metrics m2 WHERE m2.post_key = p.post_key
        )
        WHERE p.board = ? AND (p.published_at IS NULL OR p.published_at >= ?)
        ORDER BY COALESCE(p.published_at, m.captured_at) DESC
        """,
        (board, cutoff),
    )
    return res.rows


def _diagnose_episode(ep: dict[str, Any], platform_summary: dict[str, dict[str, Any]]) -> str:
    """Return a single concrete editorial diagnosis across Instagram, Facebook, and YouTube metrics."""
    holds = [p['hook_hold_3s_pct'] for p in ep['platforms'].values() if p.get('hook_hold_3s_pct') is not None]
    rets = [p['avg_view_pct'] for p in ep['platforms'].values() if p.get('avg_view_pct') is not None]
    mults = [p['relative_views_vs_median'] for p in ep['platforms'].values() if p.get('relative_views_vs_median') is not None]

    if holds and min(holds) < 65.0:
        return f'hook_leak (3s hold {min(holds)}% < 65% — tighten first 3s spoken line & Frame 0)'
    if rets and min(rets) < 40.0:
        return f'retention_drop (avg retention {min(rets)}% < 40% — audit hook & mid-video pacing)'
    if mults and max(mults) < 0.7:
        healthy_hold = not holds or min(holds) >= 70.0
        healthy_ret = not rets or min(rets) >= 50.0
        if healthy_hold and healthy_ret and (holds or rets):
            return 'packaging_friction (retention/hold healthy but reach < 0.7x median — revise Title + Cover pairing)'
    return 'on_track_or_mixed'


# -- Audience Comment Signals for Brief --

_COMMENT_NOISE_REPEAT_RE = re.compile(r'(.)\1{4,}')
_COMMENT_URL_RE = re.compile(r'https?://|s\.shopee\.co\.id|shp\.ee', re.IGNORECASE)
_COMMENT_TOPIC_REQ_RE = re.compile(
    r'\b(request|bikinin|bikin(?:kan)?\b|coba\s+versi|coba\s+bikin|tolong\s+buat|pingin\b|pengen\b|mau\s+dibikinin|buatkan\b|(?:kandang|kolam|kebun|budidaya|ternak)\s+\w+(?:\s+\w+){0,3}\s+dong\b|please\b|can\s+you\s+make|do\s+one\s+on|next\s+video|part\s*2)\b',
    re.IGNORECASE,
)
_COMMENT_TOPIC_REQ_EXCLUDE_RE = re.compile(
    r'\b(bikin\s+(?:animasi|video|cerita|konten|pusing|ribet|kurang|lubang|sarang\s+di|masalah)|di\s*bikin\s+(?:dari\s+apa|kan\s+suami)|apa\s+lagi\s+yang)\b',
    re.IGNORECASE,
)
_COMMENT_QUESTION_RE = re.compile(
    r'\?|\b(gimana|gmn|bagaimana|berapa|apaan|apa\s+itu|cara\s+\w+|bisa\s+diganti|bisa\s+ga|bisa\s+nggak|lewat\s+m(?:ana|n)|ukuran|mohon\s+penjelasan|how\s+do|what\s+is|where\s+do|why\s+not)\b',
    re.IGNORECASE,
)
_COMMENT_OBJECTION_RE = re.compile(
    r'\b(tidak\s+semudah|tak\s+semudah|tdk\s+semudah|ga\s+semudah|gk\s+semudah|dak\s+semudah|teori|praktek|realita|fakta\s+lapangan|dongeng|menghayal|boong|bohong|penipuan|bodohi|sok\s+tau|ngawur|harga|anjlok|murah|modal|rugi|pakan|pengepul|bakul|balik\s+modal|biaya|listrik|unrealistic|in\s+reality|too\s+expensive)\b',
    re.IGNORECASE,
)


def _is_noise_comment(text: str) -> bool:
    cleaned = re.sub(r'\s+', ' ', (text or '').strip())
    if len(cleaned) < 4:
        return True
    if re.fullmatch(r'[\W\d_]+', cleaned):
        return True
    if _COMMENT_URL_RE.search(cleaned):
        return True
    letters = [ch.lower() for ch in cleaned if ch.isalpha()]
    if len(letters) < 3:
        return True
    # Catch single-character / keysmash spam (e.g., "qqqqqQqq", "jknbnkkoppppp")
    if len(set(letters)) <= 2 and len(letters) >= 4:
        return True
    if _COMMENT_NOISE_REPEAT_RE.search(cleaned.lower()) and len(cleaned.split()) <= 2:
        return True
    # Catch bare tag-a-friend name-only comments (2-4 Title-Case words, no punctuation/question/keywords)
    words = cleaned.split()
    if (
        1 <= len(words) <= 4
        and '?' not in cleaned
        and not _COMMENT_TOPIC_REQ_RE.search(cleaned)
        and not _COMMENT_OBJECTION_RE.search(cleaned)
        and all(w[0].isupper() and w[1:].islower() for w in words if len(w) >= 2 and w.isalpha())
        and all(w.isalpha() for w in words)
        and len(words) >= 2
    ):
        return True
    return False


def _summarize_board_comments(
    db: TrackerDB,
    board: str,
    *,
    days: int = 90,
    max_items_per_bucket: int = 5,
) -> dict[str, Any] | None:
    """Build a compact, noise-filtered summary of cached ``post_comments`` for one board."""
    cutoff_iso = format_iso_utc(now_utc() - timedelta(days=days)) if days and days > 0 else None
    clauses = ['p.board = ?']
    params: list[Any] = [board]
    if cutoff_iso:
        clauses.append('(c.published_at IS NULL OR c.published_at >= ?)')
        params.append(cutoff_iso)

    rows = db.query(
        f"""
        SELECT
            c.comment_key, c.post_key, c.platform, c.parent_comment_id,
            c.author, c.text, c.like_count, c.reply_count, c.published_at, c.fetched_at,
            p.production_slug, p.title
        FROM post_comments c
        JOIN published_posts p ON p.post_key = c.post_key
        WHERE {' AND '.join(clauses)}
        ORDER BY COALESCE(c.like_count, 0) DESC, c.published_at DESC
        """,
        params,
    ).rows
    if not rows:
        return None

    by_platform: dict[str, int] = {}
    post_counts: dict[str, dict[str, Any]] = {}
    latest_fetched_at: str | None = None

    # Detect repeat-spam non-anonymous authors on a single post (>=5 short low-entropy comments)
    author_post_short: dict[tuple[str, str], int] = {}
    for r in rows:
        author = (r.get('author') or '').strip().lower()
        txt = (r.get('text') or '').strip()
        if author and len(txt) <= 25:
            key = (r['post_key'], author)
            author_post_short[key] = author_post_short.get(key, 0) + 1
    spam_author_posts = {k for k, cnt in author_post_short.items() if cnt >= 5}

    organic_rows: list[dict[str, Any]] = []
    filtered_noise = 0
    for r in rows:
        plat = r['platform']
        by_platform[plat] = by_platform.get(plat, 0) + 1
        fetched = r.get('fetched_at')
        if fetched and (latest_fetched_at is None or str(fetched) > latest_fetched_at):
            latest_fetched_at = str(fetched)

        pk = r['post_key']
        if pk not in post_counts:
            post_counts[pk] = {
                'post_key': pk,
                'platform': plat,
                'production_slug': r.get('production_slug'),
                'title': r.get('title') or '',
                'comments': 0,
            }
        post_counts[pk]['comments'] += 1

        author = (r.get('author') or '').strip().lower()
        txt = re.sub(r'\s+', ' ', (r.get('text') or '').strip())
        if (pk, author) in spam_author_posts or _is_noise_comment(txt):
            filtered_noise += 1
            continue
        organic_rows.append({**r, '_clean_text': txt})

    def _entry(r: dict[str, Any]) -> dict[str, Any]:
        txt = r['_clean_text']
        if len(txt) > 180:
            txt = txt[:177].rstrip() + '...'
        return {
            'platform': r['platform'],
            'production_slug': r.get('production_slug'),
            'post_key': r['post_key'],
            'likes': int(r.get('like_count') or 0),
            'replies': int(r.get('reply_count') or 0),
            'is_reply': bool(r.get('parent_comment_id')),
            'text': txt,
        }

    # Prefer top-level comments for topic_requests & questions, include high-signal replies for objections
    sorted_organic = sorted(
        organic_rows,
        key=lambda r: (
            0 if not r.get('parent_comment_id') else 1,
            -int(r.get('like_count') or 0),
            -int(r.get('reply_count') or 0),
            str(r.get('published_at') or ''),
        ),
    )

    topic_requests: list[dict[str, Any]] = []
    questions: list[dict[str, Any]] = []
    objections: list[dict[str, Any]] = []
    seen_req: set[str] = set()
    seen_q: set[str] = set()
    seen_obj: set[str] = set()

    for r in sorted_organic:
        txt = r['_clean_text']
        norm = re.sub(r'[^a-z0-9]+', ' ', txt.lower()).strip()
        if not norm:
            continue
        is_topic_req = (
            not r.get('parent_comment_id')
            and len(txt) <= 140
            and _COMMENT_TOPIC_REQ_RE.search(txt)
            and not _COMMENT_TOPIC_REQ_EXCLUDE_RE.search(txt)
            and not _COMMENT_OBJECTION_RE.search(txt)
            and '?' not in txt
        )
        if is_topic_req and norm not in seen_req:
            seen_req.add(norm)
            topic_requests.append(_entry(r))

        if (
            not is_topic_req
            and _COMMENT_QUESTION_RE.search(txt)
            and not _COMMENT_OBJECTION_RE.search(txt)
            and norm not in seen_q
        ):
            seen_q.add(norm)
            questions.append(_entry(r))

        if _COMMENT_OBJECTION_RE.search(txt) and norm not in seen_obj:
            seen_obj.add(norm)
            objections.append(_entry(r))

    # Re-sort objections by likes + reply engagement so the most-resonating field pushback rises to top
    objections.sort(key=lambda x: (x['likes'], x['replies'], not x['is_reply']), reverse=True)
    questions.sort(key=lambda x: (x['likes'], x['replies'], not x['is_reply']), reverse=True)
    topic_requests.sort(key=lambda x: (x['likes'], x['replies']), reverse=True)

    top_discussed = sorted(post_counts.values(), key=lambda x: x['comments'], reverse=True)[:3]

    return {
        'total_comments': len(rows),
        'organic_comments': len(organic_rows),
        'filtered_noise': filtered_noise,
        'posts_with_comments': len(post_counts),
        'by_platform': dict(sorted(by_platform.items())),
        'latest_fetched_at': latest_fetched_at,
        'top_discussed_posts': top_discussed,
        'topic_requests_count': len(topic_requests),
        'questions_count': len(questions),
        'objections_count': len(objections),
        'topic_requests': topic_requests[:max_items_per_bucket],
        'questions': questions[:max_items_per_bucket],
        'objections_and_economics': objections[:max_items_per_bucket],
    }


def build_board_brief(
    db: TrackerDB,
    root: Path,
    board: str,
    *,
    days: int = 90,
    limit: int = 5,
) -> dict[str, Any]:
    ensure_insights_schema(db)
    channels = list_channels(db, board=board)
    rows = _fetch_latest_board_posts(db, board, days=days)

    if not rows:
        return {
            'status': 'no_data',
            'board': board,
            'days': days,
            'registered_channels': [
                {'platform': c['platform'], 'handle': c['handle'], 'external_id': c['external_id']}
                for c in channels
            ],
            'message': (
                f'No synced insights yet for board {board!r}. '
                f'Run `insights.py discover --board {board}` then `insights.py sync --board {board}`.'
            ),
        }

    # 1. Per-platform summary benchmarks (medians resist single-viral skew)
    platform_groups: dict[str, list[dict[str, Any]]] = {}
    for r in rows:
        platform_groups.setdefault(r['platform'], []).append(r)

    platform_summary: dict[str, dict[str, Any]] = {}
    for plat, items in sorted(platform_groups.items()):
        views_list = [r['views'] for r in items if r.get('views') is not None]
        retention_list = [r['avg_view_pct'] for r in items if r.get('avg_view_pct') is not None]
        watch_sec_list = [r['avg_watch_sec'] for r in items if r.get('avg_watch_sec') is not None]
        hold_3s_list = [round(100.0 - r['skip_rate_3s'], 2) for r in items if r.get('skip_rate_3s') is not None]
        save_share_rates = [
            _rate_pct((r.get('saves') or 0) + (r.get('shares') or 0), r.get('views'))
            for r in items
            if r.get('views')
        ]
        platform_summary[plat] = {
            'posts_tracked': len(items),
            'total_views': sum(views_list) if views_list else 0,
            'median_views': _median(views_list),
            'median_avg_watch_sec': _median(watch_sec_list),
            'median_avg_view_pct': _median(retention_list),
            'median_hook_hold_3s_pct': _median(hold_3s_list),
            'median_save_share_rate_pct': _median([v for v in save_share_rates if v is not None]),
        }

    # 2. Group posts by production_slug (or individual post_key when unlinked)
    episode_buckets: dict[str, dict[str, Any]] = {}
    for r in rows:
        slug = r.get('production_slug')
        bucket_key = slug or r['post_key']
        if bucket_key not in episode_buckets:
            ep_ctx = _extract_episode_context(root, slug) if slug else {}
            ep_title = ep_ctx.get('title') or r.get('title') or bucket_key
            formula_id = ep_ctx.get('hook_formula_id')
            formula_name = ep_ctx.get('hook_formula_name')
            formula_source = ep_ctx.get('hook_formula_source')
            if not formula_id and ep_title:
                classified = script_lint.classify_formula(ep_title)
                formula_id = classified['id']
                formula_name = classified['name']
                formula_source = 'classified_title'
            episode_buckets[bucket_key] = {
                'key': bucket_key,
                'production_slug': slug,
                'title': ep_title,
                'hook_option': ep_ctx.get('hook_option'),
                'hook_mechanism': ep_ctx.get('hook_mechanism'),
                'hook_formula_id': formula_id,
                'hook_formula_name': formula_name,
                'hook_formula_source': formula_source,
                'hook_line': ep_ctx.get('hook_line'),
                'published_at': r.get('published_at'),
                'platforms': {},
                'total_views': 0,
            }

        plat = r['platform']
        views = r.get('views') or 0
        hold_3s = round(100.0 - r['skip_rate_3s'], 2) if r.get('skip_rate_3s') is not None else None
        save_share_pct = _rate_pct((r.get('saves') or 0) + (r.get('shares') or 0), r.get('views'))
        eng_pct = _rate_pct(
            (r.get('likes') or 0) + (r.get('comments') or 0) + (r.get('shares') or 0) + (r.get('saves') or 0),
            r.get('views'),
        )

        # Normalize view ratio against that platform's median so IG/YT/FB are comparable
        plat_med_views = platform_summary[plat]['median_views'] or 1.0
        rel_views = round(views / max(plat_med_views, 1.0), 2) if r.get('views') is not None else None

        episode_buckets[bucket_key]['platforms'][plat] = {
            'post_key': r['post_key'],
            'permalink': r.get('permalink'),
            'views': r.get('views'),
            'relative_views_vs_median': rel_views,
            'avg_watch_sec': r.get('avg_watch_sec'),
            'avg_view_pct': r.get('avg_view_pct'),
            'hook_hold_3s_pct': hold_3s,
            'skip_rate_3s_pct': r.get('skip_rate_3s'),
            'likes': r.get('likes'),
            'comments': r.get('comments'),
            'shares': r.get('shares'),
            'saves': r.get('saves'),
            'save_share_rate_pct': save_share_pct,
            'engagement_rate_pct': eng_pct,
            'subs_gained': r.get('subs_gained'),
        }
        episode_buckets[bucket_key]['total_views'] += views

    # 3. Compute transparent composite score per episode for ranking
    episodes: list[dict[str, Any]] = []
    for ep in episode_buckets.values():
        rel_views_vals = [
            p['relative_views_vs_median']
            for p in ep['platforms'].values()
            if p.get('relative_views_vs_median') is not None
        ]
        retention_vals = [
            p['avg_view_pct']
            for p in ep['platforms'].values()
            if p.get('avg_view_pct') is not None
        ]
        hold_vals = [
            p['hook_hold_3s_pct']
            for p in ep['platforms'].values()
            if p.get('hook_hold_3s_pct') is not None
        ]
        save_share_vals = [
            p['save_share_rate_pct']
            for p in ep['platforms'].values()
            if p.get('save_share_rate_pct') is not None
        ]

        # Score emphasizes retention + 3s hook hold + save/share utility + relative reach
        score_parts: list[tuple[float, float]] = []
        if rel_views_vals:
            avg_rel = sum(rel_views_vals) / len(rel_views_vals)
            score_parts.append((min(avg_rel, 3.0) / 3.0 * 100.0, 0.35))
        if retention_vals:
            avg_ret = sum(retention_vals) / len(retention_vals)
            score_parts.append((min(avg_ret, 100.0), 0.30))
        if hold_vals:
            avg_hold = sum(hold_vals) / len(hold_vals)
            score_parts.append((min(avg_hold, 100.0), 0.20))
        if save_share_vals:
            avg_ss = sum(save_share_vals) / len(save_share_vals)
            score_parts.append((min(avg_ss * 10.0, 100.0), 0.15))

        if score_parts:
            total_w = sum(w for _, w in score_parts)
            composite = round(sum(val * w for val, w in score_parts) / total_w, 1)
        else:
            composite = 0.0

        ep['performance_score'] = composite
        ep['median_multiple'] = round(sum(rel_views_vals) / len(rel_views_vals), 2) if rel_views_vals else None
        ep['diagnosis'] = _diagnose_episode(ep, platform_summary)
        episodes.append(ep)

    episodes.sort(key=lambda e: (e['performance_score'], e['total_views']), reverse=True)
    top_episodes = episodes[:limit]
    bottom_episodes = list(reversed(episodes[-min(limit, max(0, len(episodes) - len(top_episodes))):])) if len(episodes) > 1 else []
    if not bottom_episodes and len(episodes) > 1:
        bottom_episodes = [episodes[-1]]

    # 4. Formula performance breakdown & qualified outliers (>= 1.5x platform median with >= 4 posts)
    formula_buckets: dict[str, list[dict[str, Any]]] = {}
    for ep in episodes:
        fname = ep.get('hook_formula_name') or 'Unclassified'
        formula_buckets.setdefault(fname, []).append(ep)

    formula_breakdown: list[dict[str, Any]] = []
    for fname, items in formula_buckets.items():
        mults = [e['median_multiple'] for e in items if e.get('median_multiple') is not None]
        rets = [p['avg_view_pct'] for e in items for p in e['platforms'].values() if p.get('avg_view_pct') is not None]
        holds = [p['hook_hold_3s_pct'] for e in items for p in e['platforms'].values() if p.get('hook_hold_3s_pct') is not None]
        saves = [p['save_share_rate_pct'] for e in items for p in e['platforms'].values() if p.get('save_share_rate_pct') is not None]
        formula_breakdown.append({
            'formula': fname,
            'episodes': len(items),
            'median_multiple': _median(mults),
            'median_retention_pct': _median(rets),
            'median_hook_hold_3s_pct': _median(holds),
            'median_save_share_rate_pct': _median(saves),
            'avg_score': round(sum(e['performance_score'] for e in items) / len(items), 1),
        })
    formula_breakdown.sort(key=lambda x: ((x['median_multiple'] or 0.0), x['avg_score'], x['episodes']), reverse=True)

    outliers: list[dict[str, Any]] = []
    for ep in episodes:
        qualified = [
            (plat, pm['relative_views_vs_median'])
            for plat, pm in ep['platforms'].items()
            if pm.get('relative_views_vs_median') is not None
            and platform_summary.get(plat, {}).get('posts_tracked', 0) >= 4
            and pm['relative_views_vs_median'] >= 1.5
        ]
        if qualified:
            best_plat, best_mult = max(qualified, key=lambda kv: kv[1])
            outliers.append({
                'production_slug': ep['production_slug'],
                'title': ep['title'],
                'platform': best_plat,
                'multiple': best_mult,
                'views': ep['platforms'][best_plat].get('views'),
                'formula': ep.get('hook_formula_name') or 'Unclassified',
            })
    outliers.sort(key=lambda o: -o['multiple'])

    comment_signals = _summarize_board_comments(db, board, days=days)

    caveats: list[str] = []
    if len(episodes) < 5:
        caveats.append(
            f'Sample size is small ({len(episodes)} tracked episodes); treat patterns as directional signals, not hard rules.'
        )
    unlinked_count = sum(1 for r in rows if not r.get('production_slug'))
    if unlinked_count:
        caveats.append(
            f'{unlinked_count} post(s) are not yet linked to a production_slug (run `insights.py match --board {board} --apply` or `insights.py link`).'
        )
    caveats.append('Formula classifications describe text/hook structure, not causal proof of why a post outperformed.')
    caveats.append('Meta & YouTube Analytics retention metrics can lag up to 48 hours on newly published posts.')
    if comment_signals is None:
        caveats.append(
            f'No cached audience comments found in `post_comments` for `{board}` (run `insights.py comments sync --board {board}` to include audience questions, requests, and objections).'
        )

    return {
        'status': 'ok',
        'board': board,
        'days': days,
        'episodes_tracked': len(episodes),
        'posts_tracked': len(rows),
        'linked_posts': len(rows) - unlinked_count,
        'platform_summary': platform_summary,
        'formula_breakdown': formula_breakdown,
        'outliers': outliers,
        'top_episodes': top_episodes,
        'bottom_episodes': bottom_episodes,
        'comment_signals': comment_signals,
        'caveats': caveats,
    }


def format_brief_markdown(brief: dict[str, Any]) -> str:
    if brief.get('status') != 'ok':
        return f"## Performance Brief: `{brief.get('board')}`\n\n{brief.get('message', 'No data available.')}\n"

    lines: list[str] = [
        f"## Performance Brief: `{brief['board']}` (last {brief['days']} days)",
        '',
        f"- **Tracked:** {brief['episodes_tracked']} episodes across {brief['posts_tracked']} platform posts ({brief['linked_posts']} linked to local productions).",
        '',
        '### Platform Benchmarks (Medians)',
        '',
        '| Platform | Posts | Total Views | Median Views | Median Avg Watch | Median Retention % | Median 3s Hook Hold % | Median Save+Share % |',
        '| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ]

    def _fmt(val: Any, suffix: str = '') -> str:
        if val is None:
            return '—'
        if isinstance(val, float) and val.is_integer():
            return f'{int(val):,}{suffix}'
        if isinstance(val, int):
            return f'{val:,}{suffix}'
        return f'{val}{suffix}'

    for plat, stats in brief['platform_summary'].items():
        lines.append(
            f"| {plat} | {stats['posts_tracked']} | {_fmt(stats['total_views'])} | "
            f"{_fmt(stats['median_views'])} | {_fmt(stats['median_avg_watch_sec'], 's')} | "
            f"{_fmt(stats['median_avg_view_pct'], '%')} | {_fmt(stats['median_hook_hold_3s_pct'], '%')} | "
            f"{_fmt(stats['median_save_share_rate_pct'], '%')} |"
        )

    def _render_episode_section(heading: str, items: list[dict[str, Any]], *, show_diagnosis: bool = False) -> None:
        if not items:
            return
        lines.extend(['', f'### {heading}', ''])
        for idx, ep in enumerate(items, 1):
            slug_badge = f" (`{ep['production_slug']}`)" if ep.get('production_slug') else ' *(unlinked)*'
            mult_str = f", multiple `{ep['median_multiple']}x`" if ep.get('median_multiple') is not None else ''
            lines.append(
                f"{idx}. **{ep['title']}**{slug_badge} — score `{ep['performance_score']}`{mult_str}, total views `{ep['total_views']:,}`"
            )
            if ep.get('hook_formula_name'):
                src_tag = f" ({ep['hook_formula_source']})" if ep.get('hook_formula_source') else ''
                lines.append(f"   - *Hook formula:* {ep['hook_formula_name']}{src_tag}")
            if ep.get('hook_mechanism'):
                lines.append(f"   - *Hook mechanism:* {ep['hook_mechanism']}")
            if ep.get('hook_line'):
                lines.append(f"   - *Opening line:* “{ep['hook_line']}”")
            if show_diagnosis and ep.get('diagnosis'):
                lines.append(f"   - *Diagnosis:* {ep['diagnosis']}")
            plat_bits: list[str] = []
            for plat, pm in sorted(ep['platforms'].items()):
                parts = [f"views={_fmt(pm.get('views'))}"]
                if pm.get('relative_views_vs_median') is not None:
                    parts.append(f"{pm['relative_views_vs_median']}x")
                if pm.get('avg_view_pct') is not None:
                    parts.append(f"ret={pm['avg_view_pct']}%")
                elif pm.get('avg_watch_sec') is not None:
                    parts.append(f"watch={pm['avg_watch_sec']}s")
                if pm.get('hook_hold_3s_pct') is not None:
                    parts.append(f"3s_hold={pm['hook_hold_3s_pct']}%")
                if pm.get('save_share_rate_pct') is not None:
                    parts.append(f"save+share={pm['save_share_rate_pct']}%")
                plat_bits.append(f"{plat}({', '.join(parts)})")
            lines.append(f"   - *Metrics:* {' · '.join(plat_bits)}")

    if brief.get('formula_breakdown'):
        lines.extend([
            '',
            '### Hook & Title Formula Breakdown',
            '',
            '| Formula | Episodes | Median Multiple | Median Retention % | Median 3s Hold % | Median Save+Share % |',
            '| --- | ---: | ---: | ---: | ---: | ---: |',
        ])
        for fb in brief['formula_breakdown']:
            lines.append(
                f"| {fb['formula']} | {fb['episodes']} | {_fmt(fb['median_multiple'], 'x')} | "
                f"{_fmt(fb['median_retention_pct'], '%')} | {_fmt(fb['median_hook_hold_3s_pct'], '%')} | "
                f"{_fmt(fb['median_save_share_rate_pct'], '%')} |"
            )

    if brief.get('outliers'):
        lines.extend(['', '### Outliers (>= 1.5x Platform Median)', ''])
        for o in brief['outliers'][:5]:
            lines.append(f"- **{o['multiple']}x** on `{o['platform']}` ({_fmt(o['views'])} views) — {o['title']} *(formula: {o['formula']})*")

    _render_episode_section('Top Performers (replicate angle / hook mechanics)', brief['top_episodes'])
    _render_episode_section('Underperformers (diagnose hook / topic friction)', brief['bottom_episodes'], show_diagnosis=True)

    cs = brief.get('comment_signals')
    if isinstance(cs, dict) and cs.get('total_comments'):
        plat_bits = ' | '.join(f"{p}: {n}" for p, n in sorted((cs.get('by_platform') or {}).items()))
        sync_date = str(cs.get('latest_fetched_at') or '')[:10]
        sync_note = f"; last synced {sync_date}" if sync_date else ''
        lines.extend([
            '',
            '### Audience Comment Signals (cached)',
            '',
            (
                f"- **Stored:** {cs['total_comments']} comments across {cs['posts_with_comments']} post(s) "
                f"({plat_bits}; {cs['organic_comments']} organic after noise filter{sync_note})"
            ),
        ])
        if cs.get('top_discussed_posts'):
            disc_bits = ' · '.join(
                f"`{d.get('production_slug') or d['post_key']}` ({d['platform']}: {d['comments']})"
                for d in cs['top_discussed_posts']
            )
            lines.append(f"- **Most discussed:** {disc_bits}")

        def _render_comment_bucket(label: str, items: list[dict[str, Any]], total_cnt: int) -> None:
            if not items:
                return
            suffix = f' (showing {len(items)} of {total_cnt})' if total_cnt > len(items) else ''
            lines.append(f"- **{label}{suffix}:**")
            for item in items:
                src = item.get('production_slug') or item['post_key']
                likes_tag = f" · ♥{item['likes']}" if item.get('likes') else ''
                lines.append(f"  - [{item['platform']} · `{src}`{likes_tag}] “{item['text']}”")

        _render_comment_bucket('Topic requests', cs.get('topic_requests') or [], cs.get('topic_requests_count') or 0)
        _render_comment_bucket('Technical questions', cs.get('questions') or [], cs.get('questions_count') or 0)
        _render_comment_bucket(
            'Field objections & pricing pushback',
            cs.get('objections_and_economics') or [],
            cs.get('objections_count') or 0,
        )

    if brief.get('caveats'):
        lines.extend(['', '### Data Caveats', ''])
        for note in brief['caveats']:
            lines.append(f'- {note}')

    return '\n'.join(lines) + '\n'


# -- Retention Curve Diagnostic (CSV -> timing.json / SRT alignment) --

_SRT_TIME_RE = re.compile(r'(\d{2}):(\d{2}):(\d{2})[,.](\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})[,.](\d{3})')


def _load_srt_cues(path: Path) -> list[tuple[float, float, str]]:
    text = path.read_text(encoding='utf-8-sig', errors='replace')
    cues: list[tuple[float, float, str]] = []
    for block in re.split(r'\n\s*\n', text):
        m = _SRT_TIME_RE.search(block)
        if not m:
            continue
        start = int(m.group(1)) * 3600 + int(m.group(2)) * 60 + int(m.group(3)) + int(m.group(4)) / 1000.0
        end = int(m.group(5)) * 3600 + int(m.group(6)) * 60 + int(m.group(7)) + int(m.group(8)) / 1000.0
        body = block[m.end():].strip()
        spoken = re.sub(r'<[^>]+>', '', re.sub(r'\s+', ' ', body)).strip()
        if spoken:
            cues.append((start, end, spoken))
    return cues


def _lookup_speech_at(
    second: float,
    *,
    timing: dict[str, Any] | None = None,
    srt_cues: list[tuple[float, float, str]] | None = None,
    window: float = 4.0,
) -> dict[str, Any]:
    out: dict[str, Any] = {'scene_id': None, 'spoken': ''}
    if timing:
        for sc in timing.get('scenes') or []:
            if float(sc.get('start', 0)) <= second <= float(sc.get('end', 0)):
                out['scene_id'] = str(sc.get('id'))
                break
        words = [
            str(w.get('text', w.get('word', ''))).strip()
            for w in (timing.get('words') or [])
            if float(w.get('start', 0)) <= second + window and float(w.get('end', 0)) >= second - window
        ]
        if words:
            out['spoken'] = ' '.join(words)[:160]
            return out
    if srt_cues:
        near = [txt for s, e, txt in srt_cues if s <= second + window and e >= second - window]
        if near:
            out['spoken'] = ' '.join(near)[:160]
    return out


def analyze_retention_csv(
    csv_path: Path,
    *,
    duration_s: float | None = None,
    timing_path: Path | None = None,
    srt_path: Path | None = None,
    production_dir: Path | None = None,
) -> dict[str, Any]:
    """Read an exported audience-retention CSV and separate Hook Leak, Cliffs, and Middle Slide."""
    rows: list[tuple[float, float]] = []
    with Path(csv_path).open(newline='', encoding='utf-8-sig', errors='replace') as fh:
        for r in csv.reader(fh):
            vals = []
            for cell in r:
                cleaned = cell.strip().replace('%', '').replace(',', '')
                try:
                    vals.append(float(cleaned))
                except ValueError:
                    pass
            if len(vals) >= 2:
                rows.append((vals[0], vals[1]))
    if len(rows) < 8:
        raise ValueError(f'Could not read at least 8 numeric retention points from {csv_path}')

    timing = None
    srt_cues = None
    if production_dir:
        pdir = Path(production_dir)
        if timing_path is None and (pdir / 'video' / 'timing.json').is_file():
            timing_path = pdir / 'video' / 'timing.json'
        if srt_path is None and (pdir / 'exports').is_dir():
            srts = sorted((pdir / 'exports').glob('*.srt'))
            if srts:
                srt_path = srts[0]
    if timing_path and Path(timing_path).is_file():
        timing = json.loads(Path(timing_path).read_text(encoding='utf-8-sig'))
        if duration_s is None and timing.get('duration_s'):
            duration_s = float(timing['duration_s'])
    if srt_path and Path(srt_path).is_file():
        srt_cues = _load_srt_cues(Path(srt_path))

    xs = [r[0] for r in rows]
    ys = [r[1] for r in rows]
    pct_axis = max(xs) <= 100.5

    def to_sec(x: float) -> float | None:
        if not pct_axis:
            return round(x, 1)
        if duration_s:
            return round(x / 100.0 * duration_s, 1)
        return None

    is_short = duration_s is not None and duration_s <= 120.0
    hook_window_s = 5.0 if is_short else 30.0
    cutoff = hook_window_s if not pct_axis else (hook_window_s / duration_s * 100.0 if duration_s else 10.0)

    start = ys[0] or 100.0
    hook_end = min((y for x, y in rows if x <= cutoff), default=start)
    hook_leak = round(start - hook_end, 2)
    hook_verdict = 'healthy' if hook_leak < 25.0 else ('leaking' if hook_leak < 40.0 else 'severe')

    drops: list[tuple[float, float, float, float]] = []
    for i in range(1, len(rows)):
        delta = ys[i - 1] - ys[i]
        span = max(1e-6, xs[i] - xs[i - 1])
        drops.append((delta / span, xs[i - 1], xs[i], delta))
    drops.sort(reverse=True)

    cliffs: list[dict[str, Any]] = []
    for _, x0, x1, lost in drops[:5]:
        if lost <= 0.8:
            continue
        sec = to_sec(x0)
        entry: dict[str, Any] = {'from': round(x0, 2), 'to': round(x1, 2), 'lost_pct': round(lost, 2), 'at_seconds': sec}
        if sec is not None and (timing or srt_cues):
            aligned = _lookup_speech_at(sec, timing=timing, srt_cues=srt_cues)
            if aligned['scene_id']:
                entry['scene_id'] = aligned['scene_id']
            if aligned['spoken']:
                entry['spoken'] = aligned['spoken']
        cliffs.append(entry)

    mid_rates = [rate for rate, x0, _, _ in drops if x0 > cutoff]
    slide = round(sum(mid_rates) / len(mid_rates), 3) if mid_rates else 0.0

    # Single prioritized editorial fix (avoid dumping 20 fixes)
    if hook_leak >= 25.0:
        primary_fix = f'Fix HOOK LEAK first ({hook_leak}% lost in opening {hook_window_s:g}s): tighten sentence 1 & Frame 0 before touching middle scenes.'
    elif cliffs:
        top_c = cliffs[0]
        where = f'{top_c["at_seconds"]}s' if top_c['at_seconds'] is not None else f'{top_c["from"]}%'
        sc = f' ({top_c["scene_id"]})' if top_c.get('scene_id') else ''
        quote = f' — "{top_c["spoken"]}"' if top_c.get('spoken') else ''
        primary_fix = f'Fix the steepest CLIFF (-{top_c["lost_pct"]}% at {where}{sc}{quote}): remove setup friction or add an explicit turn/visual change.'
    elif slide > 0.35:
        primary_fix = f'Tighten middle pacing (SLIDE {slide}%/unit): trim filler beats rather than rewriting the topic.'
    else:
        primary_fix = 'Retention curve looks healthy — if views are underperforming, the bottleneck is packaging (Title + Cover via package_lint.py).'

    return {
        'status': 'ok',
        'file': str(csv_path),
        'points': len(rows),
        'duration_s': duration_s,
        'start_pct': round(ys[0], 2),
        'end_pct': round(ys[-1], 2),
        'hook_window_s': hook_window_s,
        'hook_leak_pct': hook_leak,
        'hook_verdict': hook_verdict,
        'cliffs': cliffs,
        'slide_per_unit': slide,
        'primary_fix': primary_fix,
    }


def format_retention_markdown(rep: dict[str, Any]) -> str:
    lines = [
        f"## Retention Diagnostic (`{Path(rep['file']).name}`)",
        '',
        f"- **Curve:** {rep['start_pct']}% → {rep['end_pct']}% ({rep['points']} points)",
        f"- **HOOK LEAK (first {rep['hook_window_s']:g}s):** `{rep['hook_leak_pct']}%` lost **[{rep['hook_verdict']}]**",
        f"- **SLIDE (middle bleed):** `{rep['slide_per_unit']}%` per axis unit",
        f"- **Primary Fix:** {rep['primary_fix']}",
        '',
        '### Steepest Cliffs',
        '',
    ]
    if not rep['cliffs']:
        lines.append('- None steeper than 0.8% — loss is steady slide rather than isolated drop-off moments.')
    else:
        for c in rep['cliffs']:
            where = f"{c['at_seconds']}s" if c['at_seconds'] is not None else f"{c['from']}%"
            sc = f" `{c['scene_id']}`" if c.get('scene_id') else ''
            sp = f' — “{c["spoken"]}”' if c.get('spoken') else ''
            lines.append(f"- **-{c['lost_pct']}%** at `{where}`{sc}{sp}")
    return '\n'.join(lines) + '\n'


# -- Multi-Platform Competitor Swipe-File Outlier Analysis --

def analyze_competitor_outliers(collected_path: Path, *, min_multiple: float = 1.5) -> dict[str, Any]:
    """Rank collected videos across any platform by multiple over each channel's OWN median (>= 4 videos/channel)."""
    raw = json.loads(Path(collected_path).read_text(encoding='utf-8-sig'))
    rows = raw.get('videos', []) if isinstance(raw, dict) else raw
    by_channel: dict[tuple[str, str], list[dict[str, Any]]] = {}
    for r in rows:
        ch = str(r.get('channel') or r.get('handle') or '?').strip()
        plat = str(r.get('platform') or 'unspecified').strip().lower()
        by_channel.setdefault((ch, plat), []).append(r)

    outliers: list[dict[str, Any]] = []
    skipped_thin: list[dict[str, Any]] = []
    for (ch, plat), vids in by_channel.items():
        if len(vids) < 4:
            skipped_thin.append({'channel': ch, 'platform': plat, 'videos': len(vids)})
            continue
        views_list = [float(v.get('views') or 0) for v in vids]
        med = statistics.median(views_list) if views_list else 0.0
        for v in vids:
            v_views = float(v.get('views') or 0)
            mult = round(v_views / med, 2) if med > 0 else 0.0
            if mult < min_multiple:
                continue
            title = str(v.get('title') or v.get('caption') or '').strip().splitlines()[0] if (v.get('title') or v.get('caption')) else ''
            formula = script_lint.classify_formula(title)
            outliers.append({
                'channel': ch,
                'platform': plat,
                'title': title,
                'views': int(v_views),
                'channel_median': int(med),
                'multiple': mult,
                'formula_id': formula['id'],
                'formula': formula['name'],
                'url': v.get('url') or '',
            })

    outliers.sort(key=lambda r: (-r['multiple'], -r['views']))
    formula_counts: dict[str, int] = {}
    for o in outliers:
        formula_counts[o['formula']] = formula_counts.get(o['formula'], 0) + 1

    return {
        'status': 'ok',
        'total_items': len(rows),
        'channels_seen': len(by_channel),
        'min_multiple': min_multiple,
        'outliers': outliers,
        'formula_counts': dict(sorted(formula_counts.items(), key=lambda kv: -kv[1])),
        'skipped_thin_channels': skipped_thin,
        'caveat': 'Formula labels classify the visible title/opener text only, not causal proof of why an outlier got views.',
    }


def format_outliers_markdown(rep: dict[str, Any]) -> str:
    lines = [
        f"## Multi-Platform Outlier Swipe Analysis (>={rep['min_multiple']}x own-channel median)",
        '',
        f"- **Analyzed:** {rep['total_items']} posts across {rep['channels_seen']} channel(s); **{len(rep['outliers'])}** outlier(s) found.",
        '',
    ]
    if rep['outliers']:
        lines.extend([
            '| Multiple | Platform | Channel | Views vs Median | Formula | Title / Opener |',
            '| ---: | --- | --- | ---: | --- | --- |',
        ])
        for o in rep['outliers'][:25]:
            lines.append(
                f"| **{o['multiple']}x** | {o['platform']} | {o['channel']} | {o['views']:,} vs {o['channel_median']:,} | {o['formula']} | {o['title'][:70]} |"
            )
    else:
        lines.append('_No posts cleared the multiple threshold — collect more posts per channel or lower `--min`._')

    if rep['formula_counts']:
        lines.extend(['', '### Formulas Among Outliers', ''])
        for f, n in rep['formula_counts'].items():
            lines.append(f'- `{n}x` {f}')
    if rep['skipped_thin_channels']:
        skipped = ', '.join(f"{c['channel']} ({c['platform']}: {c['videos']})" for c in rep['skipped_thin_channels'][:8])
        lines.extend(['', f"- **Skipped thin channels (< 4 videos, median unreliable):** {skipped}"])
    lines.extend(['', f"> {rep['caveat']}"])
    return '\n'.join(lines) + '\n'


# -- CLI --

def _build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description='Direct official platform insights CLI (Instagram, Facebook, YouTube) backed by Turso DB.'
    )
    parser.add_argument('--root', type=Path, default=None, help='Project root directory')
    parser.add_argument('--db-url', default=None, help='Optional override for TURSO_DATABASE_URL')
    parser.add_argument('--timeout', type=int, default=30, help='HTTP timeout in seconds')
    sub = parser.add_subparsers(dest='command', required=True)

    sub.add_parser('init', help='Initialize insights tables (social_channels, published_posts, post_metrics) in Turso/SQLite')

    p_yt = sub.add_parser('youtube', help='YouTube OAuth helper commands')
    yt_sub = p_yt.add_subparsers(dest='yt_command', required=True)
    p_yt_auth = yt_sub.add_parser('auth', help='Run browser OAuth 2.0 flow to obtain a YouTube refresh token')
    p_yt_auth.add_argument('--alias', default=None, help='Account alias suffix (e.g. bikindihalaman -> YOUTUBE_REFRESH_TOKEN_BIKINDIHALAMAN)')
    p_yt_auth.add_argument('--client-id', default=None)
    p_yt_auth.add_argument('--client-secret', default=None)
    p_yt_auth.add_argument('--port', type=int, default=0)
    p_yt_auth.add_argument('--no-browser', action='store_true')

    p_disc = sub.add_parser('discover', help='Discover Meta (IG+FB) and YouTube channels via API and register them')
    p_disc.add_argument('--board', default=None, help='Filter discovery/registration to one board slug')
    p_disc.add_argument('--platform', default='all', choices=('all', 'meta', 'instagram', 'facebook', 'youtube'))
    p_disc.add_argument('--youtube-alias', default=None, help='Explicit alias for YOUTUBE_REFRESH_TOKEN_<ALIAS>')
    p_disc.add_argument('--meta-alias', default=None, help='Explicit alias for META_ACCESS_TOKEN_<ALIAS>')

    p_ch = sub.add_parser('channels', help='List or manually register social channels')
    ch_sub = p_ch.add_subparsers(dest='ch_command', required=True)
    p_ch_list = ch_sub.add_parser('list', help='List registered social channels')
    p_ch_list.add_argument('--board', default=None)
    p_ch_list.add_argument('--platform', default='all', choices=('all', *VALID_PLATFORMS))

    p_ch_reg = ch_sub.add_parser('register', help='Manually register one social channel')
    p_ch_reg.add_argument('--board', default=None)
    p_ch_reg.add_argument('--platform', required=True, choices=VALID_PLATFORMS)
    p_ch_reg.add_argument('--handle', required=True)
    p_ch_reg.add_argument('--external-id', required=True)
    p_ch_reg.add_argument('--display-name', default=None)
    p_ch_reg.add_argument('--token-env-key', default=None)

    p_sync = sub.add_parser('sync', help='Fetch latest posts & metric snapshots from registered channels')
    p_sync.add_argument('--board', default=None, help='Filter to one board slug')
    p_sync.add_argument('--platform', default='all', choices=('all', *VALID_PLATFORMS))
    p_sync.add_argument('--limit', type=int, default=25, help='Max posts per channel')
    p_sync.add_argument('--since-days', type=int, default=90, help='Lookback window in days (0 = no cutoff)')
    p_sync.add_argument('--no-auto-match', action='store_true', help='Skip automatic CONTENT_PACKAGE.md matching')

    p_cmts = sub.add_parser('comments', help='Sync or list audience comments & replies from Instagram, Facebook, and YouTube')
    cmts_sub = p_cmts.add_subparsers(dest='cmts_command', required=True)

    p_cmts_sync = cmts_sub.add_parser('sync', help='Pull comments & replies from platform APIs and store in post_comments')
    p_cmts_sync.add_argument('--board', default=None, help='Filter to one board slug')
    p_cmts_sync.add_argument('--platform', default='all', choices=('all', *VALID_PLATFORMS))
    p_cmts_sync.add_argument('--post', dest='post_ref', default=None, help='Target one post permalink, post_key, or external_post_id')
    p_cmts_sync.add_argument('--production', dest='production_slug', default=None, help='Target posts linked to one production slug')
    p_cmts_sync.add_argument('--since-days', type=int, default=90, help='Lookback window on post published_at in days (0 = no cutoff)')
    p_cmts_sync.add_argument('--limit-posts', type=int, default=50, help='Maximum synced posts to scan (default 50)')
    p_cmts_sync.add_argument('--limit-comments', type=int, default=200, help='Maximum top-level comments per post (default 200)')
    p_cmts_sync.add_argument('--all-posts', action='store_true', help='Also query posts whose latest metric snapshot reported 0 comments')
    p_cmts_sync.add_argument('--no-replies', action='store_true', help='Fetch only top-level comments without nested replies')

    p_cmts_list = cmts_sub.add_parser('list', help='List stored comments & replies grouped by post')
    p_cmts_list.add_argument('--board', default=None, help='Filter to one board slug')
    p_cmts_list.add_argument('--platform', default='all', choices=('all', *VALID_PLATFORMS))
    p_cmts_list.add_argument('--post', dest='post_ref', default=None, help='Target one post permalink, post_key, or external_post_id')
    p_cmts_list.add_argument('--production', dest='production_slug', default=None, help='Target posts linked to one production slug')
    p_cmts_list.add_argument('--since-days', type=int, default=0, help='Only comments published within the last N days (0 = all)')
    p_cmts_list.add_argument('--limit', type=int, default=500, help='Maximum comment rows returned (default 500)')
    p_cmts_list.add_argument('--no-replies', action='store_true', help='Exclude nested replies')
    p_cmts_list.add_argument('--format', default='markdown', choices=('markdown', 'json'))

    p_match = sub.add_parser('match', help='Auto-match unlinked platform posts to local productions')
    p_match.add_argument('--board', default=None)
    p_match.add_argument('--apply', action='store_true', help='Persist matched production_slug links to DB')

    p_link = sub.add_parser('link', help='Manually link a synced post URL or post_key to a production slug')
    p_link.add_argument('production_slug', help='Production slug in tracker DB')
    p_link.add_argument('post_ref', help='Post permalink URL, post_key (e.g. youtube:abc123), or external_post_id')

    p_brief = sub.add_parser('brief', help='Generate a board performance digest for topic selection and hook writing')
    p_brief.add_argument('--board', required=True, help='Board slug (e.g. budidaya-di-halaman)')
    p_brief.add_argument('--days', type=int, default=90, help='Lookback window in days')
    p_brief.add_argument('--limit', type=int, default=5, help='Max top/bottom episodes to display')
    p_brief.add_argument('--format', default='markdown', choices=('markdown', 'json'))

    p_ret = sub.add_parser('retention', help='Diagnose an exported audience-retention CSV and map cliffs to timing.json or SRT')
    p_ret.add_argument('csv_path', type=Path, help='Audience retention CSV export (e.g. from YouTube Studio)')
    p_ret.add_argument('--production', type=Path, default=None, help='Optional productions/<slug> folder to auto-locate timing.json / SRT')
    p_ret.add_argument('--timing', type=Path, default=None, help='Optional video/timing.json path')
    p_ret.add_argument('--srt', type=Path, default=None, help='Optional .srt subtitle path')
    p_ret.add_argument('--duration', type=float, default=None, help='Video duration in seconds (required if CSV X-axis is percentage and no timing.json)')
    p_ret.add_argument('--format', default='markdown', choices=('markdown', 'json'))

    p_out = sub.add_parser('outliers', help='Rank competitor/niche swipe-file posts across any platform by multiple over own-channel median')
    p_out.add_argument('collected_json', type=Path, help='JSON list of {channel, platform, title, views, url}')
    p_out.add_argument('--min', dest='min_multiple', type=float, default=1.5, help='Minimum own-channel median multiple (default 1.5)')
    p_out.add_argument('--format', default='markdown', choices=('markdown', 'json'))

    return parser


def main(argv: list[str] | None = None) -> int:
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')
    args = _build_parser().parse_args(argv)
    if args.command == 'retention':
        try:
            rep = analyze_retention_csv(
                args.csv_path,
                duration_s=args.duration,
                timing_path=args.timing,
                srt_path=args.srt,
                production_dir=args.production,
            )
        except (ValueError, OSError) as exc:
            print(json.dumps({'status': 'error', 'message': str(exc)}, ensure_ascii=False, indent=2), file=sys.stderr)
            return 1
        print(format_retention_markdown(rep) if args.format == 'markdown' else json.dumps(rep, ensure_ascii=False, indent=2), end='' if args.format == 'markdown' else '\n')
        return 0
    if args.command == 'outliers':
        try:
            rep = analyze_competitor_outliers(args.collected_json, min_multiple=args.min_multiple)
        except (ValueError, OSError) as exc:
            print(json.dumps({'status': 'error', 'message': str(exc)}, ensure_ascii=False, indent=2), file=sys.stderr)
            return 1
        print(format_outliers_markdown(rep) if args.format == 'markdown' else json.dumps(rep, ensure_ascii=False, indent=2), end='' if args.format == 'markdown' else '\n')
        return 0

    root = env_loader.find_project_root(args.root)
    env, env_meta = env_loader.load_env(root)

    if args.command == 'youtube' and args.yt_command == 'auth':
        yt = YouTubeInsightsAdapter(env, timeout=args.timeout)
        return yt.run_interactive_auth(
            alias=args.alias,
            client_id=args.client_id,
            client_secret=args.client_secret,
            port=args.port,
            no_browser=args.no_browser,
        )

    try:
        with TrackerDB(root=root, db_url=args.db_url, timeout=args.timeout) as db:
            if args.command == 'init':
                result = ensure_insights_schema(db)
            elif args.command == 'discover':
                result = discover_and_register_channels(
                    db,
                    root,
                    env,
                    board=args.board,
                    platform=args.platform,
                    youtube_alias=args.youtube_alias,
                    meta_alias=args.meta_alias,
                    timeout=args.timeout,
                )
            elif args.command == 'channels':
                ensure_insights_schema(db)
                if args.ch_command == 'list':
                    channels = list_channels(db, board=args.board, platform=args.platform)
                    result = {'status': 'ok', 'count': len(channels), 'channels': channels}
                elif args.ch_command == 'register':
                    row = upsert_channel(
                        db,
                        board=args.board,
                        platform=args.platform,
                        handle=args.handle,
                        external_id=args.external_id,
                        display_name=args.display_name,
                        token_env_key=args.token_env_key,
                    )
                    result = {'status': 'ok', 'channel': row}
                else:
                    raise ValueError(f'Unknown channels subcommand: {args.ch_command}')
            elif args.command == 'sync':
                result = sync_channels(
                    db,
                    root,
                    env,
                    board=args.board,
                    platform=args.platform,
                    limit=args.limit,
                    since_days=args.since_days,
                    auto_match=not args.no_auto_match,
                    timeout=args.timeout,
                )
            elif args.command == 'comments':
                if args.cmts_command == 'sync':
                    result = sync_comments(
                        db,
                        root,
                        env,
                        board=args.board,
                        platform=args.platform,
                        post_ref=args.post_ref,
                        production_slug=args.production_slug,
                        since_days=args.since_days,
                        limit_posts=args.limit_posts,
                        limit_comments=args.limit_comments,
                        include_replies=not args.no_replies,
                        include_zero_comment_posts=args.all_posts,
                        timeout=args.timeout,
                    )
                elif args.cmts_command == 'list':
                    report = list_comments(
                        db,
                        board=args.board,
                        platform=args.platform,
                        post_ref=args.post_ref,
                        production_slug=args.production_slug,
                        since_days=args.since_days or None,
                        include_replies=not args.no_replies,
                        limit=args.limit,
                    )
                    if args.format == 'markdown':
                        print(format_comments_markdown(report), end='')
                        return 0
                    result = report
                else:
                    raise ValueError(f'Unknown comments subcommand: {args.cmts_command}')
            elif args.command == 'match':
                result = rematch_unlinked_posts(db, root, board=args.board, apply=args.apply)
            elif args.command == 'link':
                result = link_post_to_production(db, args.production_slug, args.post_ref)
            elif args.command == 'brief':
                brief = build_board_brief(db, root, args.board, days=args.days, limit=args.limit)
                if args.format == 'markdown':
                    print(format_brief_markdown(brief), end='')
                    return 0
                result = brief
            else:
                raise ValueError(f'Unknown command: {args.command}')
    except Exception as exc:
        err = {'status': 'error', 'env_source': env_meta.get('source'), 'message': str(exc)}
        print(json.dumps(err, ensure_ascii=False, indent=2), file=sys.stderr)
        return 1

    result['env_source'] = env_meta.get('source')
    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0 if result.get('status') != 'error' else 1


if __name__ == '__main__':
    raise SystemExit(main())
