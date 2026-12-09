#!/usr/bin/env python3
"""package_lint.py - multi-platform, bilingual (id + en) title, cover/thumbnail, caption, and chapters linter.

Supports Instagram Reels, Facebook Reels, TikTok, YouTube Shorts, and YouTube Long-Form (16:9).
Automatically reads destination platforms from CONTRACT.json / boards/<slug>/ACCOUNTS.json and
enforces the strictest applicable limits for shared packages.

Examples:
    python package_lint.py --title "Kolam Lele di Halaman Tanpa Bau" --cover "AIR TETAP JERNIH" --platforms instagram,youtube_shorts
    python package_lint.py --titles-file candidates.txt --cover "PANEN 5 KG" --platforms youtube_shorts
    python package_lint.py --production productions/apartemen-kepiting-bakau-halaman --json
    python package_lint.py --chapters-from productions/my-doc/video/timing.json
    python package_lint.py --audit-board budidaya-di-halaman --limit 10
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path
import re
import sys
from typing import Any

HERE = Path(__file__).resolve().parent
if str(HERE) not in sys.path:
    sys.path.insert(0, str(HERE))

from script_lint import (  # noqa: E402
    ALL_STOPWORDS,
    CONCRETE_RE,
    _find_phrase_hits,
    _find_vague_hits,
    classify_formula,
    content_tokens,
    detect_lang,
    tokenize,
)

YOUTUBE_HARD_LIMIT = 100
YOUTUBE_DESKTOP_CUT = 60
YOUTUBE_MOBILE_CUT = 40

CAPTION_FOLD = {
    'instagram': 125,
    'facebook': 125,
    'tiktok': 100,
    'youtube_shorts': 125,
    'youtube_long': 240,
}

KNOWN_ACRONYMS = {
    'AI', 'RAS', 'BSF', 'PVC', 'URL', 'VPN', 'SIM', 'QR', 'USA', 'FTC', 'DIY', 'LED', 'FPS',
    'GPS', '2FA', 'SMS', 'OTP', 'ATM', 'KTP', 'SNI', 'BPOM', 'WIB', 'WITA', 'WIT', 'PDF', 'API',
    'CLI', 'SQL', 'CSV', 'SRT', 'MP4', 'PNG', 'SVG', 'TTS', 'BGM', 'SFX', 'CTA', 'CTR', 'SEO',
    'POV', 'NFT', 'GPU', 'CPU', 'RAM', 'SSD', 'USB', 'DNS', 'ISP', 'HTTP', 'HTTPS', 'UK', 'US',
    'ID', 'KG', 'CM', 'MM', 'ML', 'RP', 'PPT', 'GDP', 'NATO', 'USSR', 'WW1', 'WW2', 'BCE', 'CE',
}

GENERIC_CHAPTER_RE = re.compile(
    r'^(?:intro|introduction|pembuka|pendahuluan|outro|penutup|conclusion|kesimpulan|'
    r'(?:part|section|chapter|bagian|bab)\s*\d+)$',
    re.I,
)

TIMESTAMP_LINE_RE = re.compile(r'^\s*(?:[-*]\s*)?(?:(\d{1,2}):)?(\d{1,2}):(\d{2})\s*(?:[-–—:|]\s*)?(.+?)\s*$')


def _is_shouting_word(word: str) -> bool:
    clean = re.sub(r'^[^A-Za-z0-9]+|[^A-Za-z0-9]+$', '', word)
    if len(clean) <= 2 or not any(c.isalpha() for c in clean):
        return False
    if clean.upper() in KNOWN_ACRONYMS:
        return False
    return clean.isupper()


def _normalize_platforms(
    platforms: list[str] | None,
    *,
    is_long_form: bool = False,
) -> list[str]:
    if not platforms:
        return ['neutral']
    out: list[str] = []
    for raw in platforms:
        p = str(raw).strip().lower().replace('-', '_')
        if not p:
            continue
        if p == 'youtube':
            p = 'youtube_long' if is_long_form else 'youtube_shorts'
        elif p in ('yt', 'yt_shorts', 'shorts'):
            p = 'youtube_shorts'
        elif p in ('yt_long', 'youtube_longform'):
            p = 'youtube_long'
        elif p in ('ig', 'ig_reels', 'reels'):
            p = 'instagram'
        elif p in ('fb', 'fb_reels'):
            p = 'facebook'
        if p not in out:
            out.append(p)
    return out or ['neutral']


def check_title(
    title: str,
    *,
    cover: str | None = None,
    platforms: list[str] | None = None,
    lang: str = 'auto',
    max_title_chars: int | None = None,
    max_cover_words: int = 4,
    title_case: str | None = None,
    banned_phrases: list[str] | None = None,
    wont_claim: list[str] | None = None,
) -> dict[str, Any]:
    """Lint a single title (or caption hook line) and optional cover/thumbnail text pairing."""
    t = re.sub(r'\s+', ' ', title.strip())
    plats = _normalize_platforms(platforms)
    resolved_lang = detect_lang(t, None if lang == 'auto' else lang)
    chars = len(t)
    toks = tokenize(t)

    issues: list[dict[str, str]] = []
    good: list[str] = []

    has_yt = any(p in ('youtube_shorts', 'youtube_long') for p in plats)
    has_social = any(p in ('instagram', 'facebook', 'tiktok') for p in plats)
    hard_cap = max_title_chars or YOUTUBE_HARD_LIMIT

    if chars == 0:
        issues.append({'rule': 'empty-title', 'severity': 'FAIL', 'detail': 'Title is empty.'})
    elif chars > hard_cap:
        issues.append({'rule': 'length', 'severity': 'FAIL', 'detail': f'{chars} chars exceeds hard ceiling ({hard_cap}).'})
    elif chars > YOUTUBE_DESKTOP_CUT and (has_yt or plats == ['neutral']):
        issues.append({'rule': 'length', 'severity': 'WARN', 'detail': f'{chars} chars — desktop search cuts near {YOUTUBE_DESKTOP_CUT} chars.'})
    else:
        good.append(f'{chars} chars (fits desktop cut <= {YOUTUBE_DESKTOP_CUT})')

    mobile_preview = t
    if chars > YOUTUBE_MOBILE_CUT:
        head = t[:YOUTUBE_MOBILE_CUT].rsplit(' ', 1)[0] or t[:YOUTUBE_MOBILE_CUT]
        mobile_preview = f'{head}...'
        if has_yt:
            good.append(f'mobile feed preview: "{mobile_preview}" (verify core subject survives)')
    elif chars > 0:
        good.append(f'fits inside {YOUTUBE_MOBILE_CUT}-char mobile feed without truncation')

    if has_social:
        strictest_fold = min(CAPTION_FOLD[p] for p in plats if p in CAPTION_FOLD)
        if chars > strictest_fold:
            issues.append({'rule': 'caption-fold', 'severity': 'WARN', 'detail': f'{chars} chars exceeds {strictest_fold}-char social feed fold ("...more").'})

    # Front-load check: first 3 words should not all be stopwords
    first_three = toks[:3]
    front_content = [w for w in first_three if w not in ALL_STOPWORDS and len(w) >= 2]
    if toks and not front_content:
        issues.append({'rule': 'front-load', 'severity': 'WARN', 'detail': 'First 3 words are all filler/stopwords — push the concrete subject forward.'})
    elif front_content:
        good.append(f'front-loaded subject ({", ".join(front_content[:2])})')

    # Title casing / ALL-CAPS policy
    if title_case == 'upper':
        alpha_chars = [c for c in t if c.isalpha()]
        if alpha_chars:
            upper_ratio = sum(1 for c in alpha_chars if c.isupper()) / len(alpha_chars)
            if upper_ratio < 0.85:
                issues.append({
                    'rule': 'title-case',
                    'severity': 'FAIL',
                    'detail': f'Board contract requires ALL-CAPS (CAPSLOCK) titles (only {int(upper_ratio * 100)}% uppercase).',
                })
            else:
                good.append('ALL-CAPS title matches board style')
    else:
        caps = [w for w in t.split() if _is_shouting_word(w)]
        if len(caps) > 4:
            issues.append({'rule': 'shouting', 'severity': 'FAIL', 'detail': f'{len(caps)} all-caps words ({", ".join(caps[:5])}) — reads as spam.'})
        elif len(caps) > 2:
            issues.append({'rule': 'shouting', 'severity': 'WARN', 'detail': f'{len(caps)} all-caps words — two is the ceiling before it reads as spam.'})
        elif caps:
            good.append(f'{len(caps)} all-caps emphasis word(s)')

    # Concrete anchor vs vague hype
    vague = _find_vague_hits(t, resolved_lang)
    if vague:
        issues.append({'rule': 'vague', 'severity': 'WARN', 'detail': f'Vague hype terms ({", ".join(vague)}) — swap for a number, named object, or date.'})

    nums = CONCRETE_RE.findall(t)
    if nums:
        good.append(f'concrete figure/anchor ({", ".join(n.strip() for n in nums[:3])})')
    elif t.endswith('?'):
        good.append('open question title')

    # Guardrails
    for bp in _find_phrase_hits(t, banned_phrases or []):
        issues.append({'rule': 'banned-phrase', 'severity': 'FAIL', 'detail': f'Title uses board-banned phrase "{bp}".'})
    for wc in _find_phrase_hits(t, wont_claim or []):
        issues.append({'rule': 'wont-claim', 'severity': 'FAIL', 'detail': f'Title crosses board claim boundary "{wc}".'})

    # Cover / Thumbnail pairing check (universal across IG/FB/TikTok/YT!)
    cover_clean = re.sub(r'\s+', ' ', cover.strip()) if cover else ''
    cover_overlap: dict[str, Any] | None = None
    if cover_clean:
        cover_words = tokenize(cover_clean)
        t_content = content_tokens(t)
        c_content = content_tokens(cover_clean)
        shared = sorted(t_content & c_content)
        overlap_ratio = round(len(shared) / max(1, len(c_content)), 3) if c_content else 0.0
        cover_overlap = {'cover': cover_clean, 'cover_words': len(cover_words), 'shared_terms': shared, 'overlap_ratio': overlap_ratio}

        if len(cover_words) > max(6, max_cover_words + 2):
            issues.append({
                'rule': 'cover-length',
                'severity': 'FAIL',
                'detail': f'{len(cover_words)} words on cover/thumbnail — unreadable at feed size (keep <= {max_cover_words} words).',
            })
        elif len(cover_words) > max_cover_words:
            issues.append({
                'rule': 'cover-length',
                'severity': 'WARN',
                'detail': f'{len(cover_words)} words on cover/thumbnail — ceiling is {max_cover_words} words (3 ideal at feed size).',
            })
        else:
            good.append(f'cover text concise ({len(cover_words)} words)')

        if (overlap_ratio >= 0.7 and len(shared) >= 2) or (overlap_ratio >= 1.0 and len(shared) >= 2):
            issues.append({
                'rule': 'cover-duplicate',
                'severity': 'FAIL',
                'detail': f'Cover/thumbnail repeats {int(overlap_ratio * 100)}% of its words from the title ({", ".join(shared)}) — use different words for the same promise.',
            })
        elif (overlap_ratio >= 0.5 and len(shared) >= 2) or (overlap_ratio == 1.0 and len(shared) == 1):
            issues.append({
                'rule': 'cover-duplicate',
                'severity': 'WARN',
                'detail': f'Cover/thumbnail overlaps heavily with title on {", ".join(shared)} — tighten so cover adds new visual/emotional tension.',
            })
        else:
            good.append('cover/thumbnail complements title without echoing it')

        for wc in _find_phrase_hits(cover_clean, wont_claim or []):
            issues.append({'rule': 'wont-claim', 'severity': 'FAIL', 'detail': f'Cover text crosses board claim boundary "{wc}".'})

    fail_count = sum(1 for i in issues if i['severity'] == 'FAIL')
    warn_count = sum(1 for i in issues if i['severity'] == 'WARN')
    score = max(0, min(100, 92 - 22 * fail_count - 10 * warn_count + min(12, 3 * len(good))))
    formula = classify_formula(t, resolved_lang)

    return {
        'title': t,
        'lang': resolved_lang,
        'platforms': plats,
        'chars': chars,
        'mobile_preview': mobile_preview,
        'score': score,
        'formula': formula,
        'cover_pairing': cover_overlap,
        'issues': issues,
        'good': good,
    }


def _parse_ts_seconds(hours: str | None, minutes: str, seconds: str) -> int:
    return (int(hours) * 3600 if hours else 0) + int(minutes) * 60 + int(seconds)


def _format_ts(seconds: float) -> str:
    sec = max(0, int(round(seconds)))
    h, rem = divmod(sec, 3600)
    m, s = divmod(rem, 60)
    return f'{h:02d}:{m:02d}:{s:02d}' if h > 0 else f'{m:02d}:{s:02d}'


def validate_chapters(text_or_rows: str | list[dict[str, Any]], *, duration_s: float | None = None) -> dict[str, Any]:
    """Validate YouTube chapter rules: starts at 00:00, >=3 entries, strictly ascending, each >=10s."""
    entries: list[dict[str, Any]] = []
    if isinstance(text_or_rows, str):
        for line in text_or_rows.splitlines():
            m = TIMESTAMP_LINE_RE.match(line)
            if m:
                sec = _parse_ts_seconds(m.group(1), m.group(2), m.group(3))
                title = m.group(4).strip()
                entries.append({'seconds': sec, 'timestamp': _format_ts(sec), 'title': title})
    else:
        for row in text_or_rows:
            sec = int(round(float(row['seconds'])))
            entries.append({'seconds': sec, 'timestamp': _format_ts(sec), 'title': str(row['title']).strip()})

    issues: list[dict[str, str]] = []
    if len(entries) < 3:
        issues.append({'rule': 'chapters-count', 'severity': 'FAIL', 'detail': f'Found {len(entries)} chapter(s); YouTube requires at least 3 chapters to render.'})
    if entries and entries[0]['seconds'] != 0:
        issues.append({'rule': 'chapters-start', 'severity': 'FAIL', 'detail': f'First chapter starts at {entries[0]["timestamp"]}; YouTube requires 00:00.'})

    for i in range(1, len(entries)):
        gap = entries[i]['seconds'] - entries[i - 1]['seconds']
        if gap <= 0:
            issues.append({'rule': 'chapters-order', 'severity': 'FAIL', 'detail': f'Chapter {i + 1} ({entries[i]["timestamp"]}) is not strictly after {entries[i - 1]["timestamp"]}.'})
        elif gap < 10:
            issues.append({'rule': 'chapters-min-duration', 'severity': 'FAIL', 'detail': f'Chapter "{entries[i - 1]["title"]}" is only {gap}s (< 10s YouTube minimum).'})

    if duration_s is not None and entries:
        last_span = float(duration_s) - entries[-1]['seconds']
        if last_span < 10:
            issues.append({'rule': 'chapters-min-duration', 'severity': 'FAIL', 'detail': f'Final chapter "{entries[-1]["title"]}" runs {last_span:.1f}s (< 10s YouTube minimum).'})

    for e in entries:
        if GENERIC_CHAPTER_RE.match(e['title']):
            issues.append({'rule': 'chapters-generic-title', 'severity': 'WARN', 'detail': f'Chapter "{e["title"]}" is a generic label — rewrite as a 3-5 word promise.'})
        elif len(e['title'].split()) > 7:
            issues.append({'rule': 'chapters-verbose-title', 'severity': 'WARN', 'detail': f'Chapter "{e["title"]}" has {len(e["title"].split())} words — keep to 3-5 crisp words.'})

    failed = any(i['severity'] == 'FAIL' for i in issues)
    return {
        'status': 'failed' if failed else 'passed',
        'count': len(entries),
        'entries': entries,
        'issues': issues,
        'rendered_block': '\n'.join(f'{e["timestamp"]} {e["title"]}' for e in entries),
    }


def chapters_from_timing(timing_path: Path, *, min_gap_s: float = 10.0) -> dict[str, Any]:
    """Generate draft YouTube chapter timestamps from video/timing.json chapters or scenes."""
    data = json.loads(Path(timing_path).read_text(encoding='utf-8-sig'))
    duration_s = data.get('duration_s')
    raw_items = data.get('chapters') or data.get('acts') or data.get('scenes') or []
    rows: list[dict[str, Any]] = []
    last_sec = -999
    for idx, item in enumerate(raw_items):
        sec = 0 if idx == 0 else int(round(float(item.get('start', 0))))
        if idx > 0 and sec - last_sec < min_gap_s:
            continue
        label = str(item.get('title') or item.get('label') or item.get('id') or f'Chapter {idx + 1}').strip()
        rows.append({'seconds': sec, 'title': label})
        last_sec = sec
    return validate_chapters(rows, duration_s=duration_s)


def check_search_queries(
    queries: list[str],
    *,
    title: str,
    caption: str = '',
    cover: str = '',
    platforms: list[str] | None = None,
) -> dict[str, Any]:
    """3-Query Search Test: verify target search queries appear in primary platform search surfaces."""
    plats = _normalize_platforms(platforms)
    has_yt = any(p in ('youtube_shorts', 'youtube_long') for p in plats)
    non_empty_lines = [ln.strip() for ln in (caption or '').splitlines() if ln.strip()]
    first_two = ' '.join(non_empty_lines[:2])
    first_one = non_empty_lines[0] if non_empty_lines else ''

    # YouTube indexes title + top 2 description lines; IG/FB/TikTok index caption opener + cover/on-screen copy.
    primary_surface = f'{title} {first_two}' if has_yt else f'{title} {first_one} {cover}'
    primary_tokens = content_tokens(primary_surface)
    full_tokens = content_tokens(f'{title} {caption} {cover}')

    results: list[dict[str, Any]] = []
    missing_primary = 0
    for q in [x.strip() for x in queries if x.strip()]:
        q_toks = content_tokens(q)
        if not q_toks:
            continue
        hit_primary = sorted(q_toks & primary_tokens)
        hit_full = sorted(q_toks & full_tokens)
        cov_primary = round(len(hit_primary) / len(q_toks), 2)
        cov_full = round(len(hit_full) / len(q_toks), 2)
        ok = cov_primary >= 0.5
        if not ok:
            missing_primary += 1
        results.append({
            'query': q,
            'primary_coverage': cov_primary,
            'full_coverage': cov_full,
            'matched_primary': hit_primary,
            'missing_primary': sorted(q_toks - primary_tokens),
            'passed': ok,
        })

    return {
        'status': 'passed' if missing_primary == 0 else 'warn',
        'queries_checked': len(results),
        'missing_primary_count': missing_primary,
        'results': results,
    }


def _extract_fenced_after_heading(text: str, heading_pattern: str) -> str | None:
    m = re.search(
        rf'^#{{2,3}}\s*{heading_pattern}[^\n]*\n(.*?)(?=\n#{{2,3}}\s+|\n---|\Z)',
        text,
        re.M | re.S | re.I,
    )
    if not m:
        return None
    block = m.group(1)
    fenced = re.search(r'```[^\n]*\n(.*?)```', block, re.S)
    if fenced:
        return fenced.group(1).strip()
    return block.strip()


def parse_content_package_md(text: str) -> dict[str, Any]:
    """Parse real content-engine CONTENT_PACKAGE.md layouts (fenced, inline-markdown, and long-form)."""
    title: str | None = None
    alternatives: list[str] = []

    # 1. Recommended Title (fenced section OR inline Recommended: **...** / `...`)
    rec_fenced = _extract_fenced_after_heading(text, r'Recommended\s+Title\b')
    if rec_fenced:
        first_line = next((ln.strip() for ln in rec_fenced.splitlines() if ln.strip()), '')
        if first_line:
            title = first_line
    if not title:
        m = re.search(
            r'(?:^[-*]\s*)?\*{0,2}Recommended(?:\s+Title)?(?:\s*\([^)]*\))?\s*:\*{0,2}\s*(?:`([^`\n]+)`|\*\*([^*\n]+)\*\*|([^\n*`]+))',
            text,
            re.M | re.I,
        )
        if m:
            title = (m.group(1) or m.group(2) or m.group(3) or '').strip()

    # Alternative titles
    alt_block = _extract_fenced_after_heading(text, r'Alternative\s+Titles?\b')
    if alt_block:
        for fenced in re.findall(r'```[^\n]*\n(.*?)```', text[text.lower().find('alternative'):text.lower().find('alternative') + 1500], re.S):
            ln = fenced.strip().splitlines()[0].strip() if fenced.strip() else ''
            if ln and ln != title and ln not in alternatives:
                alternatives.append(ln)
    for m in re.finditer(r'Alternative\s+\d+(?:\s*\([^)]*\))?\s*:\s*(?:`([^`\n]+)`|\*\*([^*\n]+)\*\*|([^\n*`]+))', text, re.I):
        val = (m.group(1) or m.group(2) or m.group(3) or '').strip()
        if val and val not in alternatives:
            alternatives.append(val)

    # 2. Caption / Description
    caption = _extract_fenced_after_heading(text, r'(?:(?:Shared|Ready-to-Paste|YouTube|Instagram|Facebook|TikTok)\s+)*(?:Caption|Description)\b') or ''
    if not caption:
        # Platform-specific section like "## Instagram @eliansatya — ready to paste"
        m_plat = re.search(
            r'^##\s+(?:Instagram|Facebook|YouTube|TikTok)[^\n]*\n(.*?)(?=\n##\s+|\Z)',
            text,
            re.M | re.S | re.I,
        )
        if m_plat:
            body = m_plat.group(1).strip()
            fenced = re.search(r'```[^\n]*\n(.*?)```', body, re.S)
            caption = fenced.group(1).strip() if fenced else body

    # 3. Cover / Thumbnail text
    cover: str | None = None
    m_head = re.search(r'Headline[^\n]*:\s*(.+)$', text, re.M | re.I)
    if m_head:
        bolds = re.findall(r'\*\*([^*]+)\*\*', m_head.group(1))
        if bolds:
            cover = ' '.join(b.strip(' `') for b in bolds)
    if not cover:
        m_cov = re.search(r'Cover\s+text\s*:\s*\*\*([^*]+)\*\*', text, re.I)
        if m_cov:
            cover = m_cov.group(1).strip()
    if not cover:
        cov_sec = _extract_fenced_after_heading(text, r'Cover\s+text\b')
        if cov_sec:
            # Handle lines like "- **Implemented in [exports/thumbnail.png](...):** `LINE 1` / `LINE 2` paired with..."
            m_impl = re.search(r'(?::\*\*|\*\*:)\s*(.+?)(?:\s+paired\s+with|\s+over\s+|\.\s|$)', cov_sec, re.I)
            if m_impl:
                ticks = re.findall(r'`([^`]+)`', m_impl.group(1))
                if ticks:
                    cover = ' '.join(t.strip() for t in ticks)
            if not cover:
                first_ln = next((ln.strip(' -*') for ln in cov_sec.splitlines() if ln.strip()), '')
                if first_ln and len(first_ln.split()) <= 12:
                    cover = first_ln

    # 4. Hashtags
    hashtags = sorted(set(re.findall(r'#[A-Za-z0-9_]+', caption or text)))

    # 5. Tags / Editorial Keywords
    tags_raw = _extract_fenced_after_heading(text, r'(?:Tags|Editorial\s+Keywords?|Keywords?)\b') or ''
    if not tags_raw:
        m_kw = re.search(r'(?:Editorial\s+keywords|Tags)\s*:\s*([^\n.]+)', text, re.I)
        if m_kw:
            tags_raw = m_kw.group(1)
    tags = [t.strip() for t in re.split(r'[,\n]+', tags_raw) if t.strip() and not t.strip().startswith('#')]

    # 6. Chapters (either dedicated ### Chapters section or timestamp lines inside caption/description)
    chapters_raw = _extract_fenced_after_heading(text, r'Chapters?\b') or ''
    if not chapters_raw and caption:
        ts_lines = [ln for ln in caption.splitlines() if TIMESTAMP_LINE_RE.match(ln)]
        if len(ts_lines) >= 2:
            chapters_raw = '\n'.join(ts_lines)

    # 7. Target search queries (optional 3-Query Search Test block)
    queries_raw = _extract_fenced_after_heading(text, r'(?:Target\s+)?Search\s+Queries?\b') or ''
    search_queries = [
        re.sub(r'^\s*(?:[-*]|\d+[.)])\s*', '', ln).strip(' "\'“”`')
        for ln in queries_raw.splitlines()
        if ln.strip()
    ]

    return {
        'title': title,
        'alternatives': alternatives,
        'caption': caption,
        'cover': cover,
        'hashtags': hashtags,
        'tags': tags,
        'chapters_raw': chapters_raw,
        'search_queries': search_queries,
    }


def resolve_production_platforms(production_dir: Path, contract: dict[str, Any] | None = None) -> list[str]:
    """Detect target platforms from CONTRACT.json, board ACCOUNTS.json, or CONTENT_PACKAGE.md."""
    contract = contract or {}
    fmt = contract.get('format') or {}
    dur = contract.get('duration_seconds') or {}
    pkg_cfg = contract.get('packaging') or {}
    is_long = (
        (isinstance(fmt.get('width'), (int, float)) and isinstance(fmt.get('height'), (int, float)) and fmt['width'] > fmt['height'])
        or (isinstance(dur.get('max'), (int, float)) and dur['max'] > 180)
        or bool(pkg_cfg.get('require_chapters'))
    )

    if pkg_cfg.get('platforms'):
        return _normalize_platforms(pkg_cfg['platforms'], is_long_form=is_long)

    # Check board ACCOUNTS.json (note: episode_qa.load_contract strips top-level 'board', so also inspect raw CONTRACT.json)
    board = contract.get('board')
    if not board:
        raw_cpath = production_dir / 'CONTRACT.json'
        if raw_cpath.is_file():
            try:
                board = json.loads(raw_cpath.read_text(encoding='utf-8-sig')).get('board')
            except (ValueError, OSError):
                pass
    project_root = production_dir.parent.parent if production_dir.parent.name == 'productions' else None
    if board and project_root:
        acc_path = project_root / 'boards' / board / 'ACCOUNTS.json'
        if acc_path.is_file():
            try:
                acc = json.loads(acc_path.read_text(encoding='utf-8-sig'))
                plats = [a.get('platform') or a.get('service') for a in acc.get('accounts', []) if a.get('platform') or a.get('service')]
                if plats:
                    return _normalize_platforms(plats, is_long_form=is_long)
            except (ValueError, OSError):
                pass

    # Fallback: scan CONTENT_PACKAGE.md for explicit platform mentions in metadata/headings
    pkg_path = production_dir / 'CONTENT_PACKAGE.md'
    if pkg_path.is_file():
        txt = pkg_path.read_text(encoding='utf-8', errors='replace').lower()
        found = []
        for p in ('instagram', 'facebook', 'tiktok', 'youtube'):
            if re.search(rf'\b{p}\b', txt):
                found.append(p)
        if found:
            return _normalize_platforms(found, is_long_form=is_long)

    return ['neutral']


def lint_production_package(
    production_dir: Path,
    contract: dict[str, Any] | None = None,
    *,
    platforms: list[str] | None = None,
) -> dict[str, Any]:
    """Lint productions/<slug>/CONTENT_PACKAGE.md across all active destination platforms."""
    production_dir = Path(production_dir).resolve()
    pkg_path = production_dir / 'CONTENT_PACKAGE.md'
    if not pkg_path.is_file():
        return {
            'status': 'failed',
            'checks': [{'id': 'package-file', 'status': 'failed', 'measured': None, 'limit': 'CONTENT_PACKAGE.md', 'detail': f'Missing {pkg_path}'}],
            'warnings': [],
        }

    if contract is None:
        cpath = production_dir / 'CONTRACT.json'
        contract = json.loads(cpath.read_text(encoding='utf-8-sig')) if cpath.is_file() else {}

    parsed = parse_content_package_md(pkg_path.read_text(encoding='utf-8-sig'))
    plats = _normalize_platforms(platforms) if platforms else resolve_production_platforms(production_dir, contract)
    voice_cfg = contract.get('voice') or {}
    pkg_cfg = contract.get('packaging') or {}
    banned = list(voice_cfg.get('banned_phrases') or [])
    wont_claim = list(voice_cfg.get('wont_claim') or [])
    lang = voice_cfg.get('lang') or 'auto'

    # If Instagram-only without a dedicated Title, fall back to caption line 1
    first_caption_line = next((ln.strip() for ln in (parsed['caption'] or '').splitlines() if ln.strip()), '')
    primary_title = parsed['title'] or first_caption_line

    title_res = check_title(
        primary_title,
        cover=parsed['cover'],
        platforms=plats,
        lang=lang,
        max_title_chars=pkg_cfg.get('max_title_chars'),
        max_cover_words=int(pkg_cfg.get('max_cover_words') or 4),
        title_case=pkg_cfg.get('title_case'),
        banned_phrases=banned,
        wont_claim=wont_claim,
    )

    checks: list[dict[str, Any]] = []
    warnings: list[dict[str, Any]] = []

    # 1. Title length & formatting
    title_fails = [i for i in title_res['issues'] if i['severity'] == 'FAIL' and i['rule'] in ('empty-title', 'length', 'shouting', 'title-case')]
    checks.append({
        'id': 'title-format',
        'status': 'failed' if title_fails else 'passed',
        'measured': {'chars': title_res['chars'], 'score': title_res['score'], 'mobile_preview': title_res['mobile_preview']},
        'limit': {'desktop': YOUTUBE_DESKTOP_CUT, 'hard': pkg_cfg.get('max_title_chars') or YOUTUBE_HARD_LIMIT},
        'detail': '; '.join(i['detail'] for i in title_fails),
    })

    # 2. Title <-> Cover/Thumbnail pairing
    cover_fails = [i for i in title_res['issues'] if i['severity'] == 'FAIL' and i['rule'] in ('cover-duplicate', 'cover-length')]
    checks.append({
        'id': 'title-cover-pair',
        'status': 'failed' if cover_fails else 'passed',
        'measured': title_res['cover_pairing'] or 'no cover text parsed',
        'limit': {'max_cover_words': int(pkg_cfg.get('max_cover_words') or 4), 'max_overlap': '<70%'},
        'detail': '; '.join(i['detail'] for i in cover_fails),
    })

    # Surface title/cover warnings
    for iss in title_res['issues']:
        if iss['severity'] == 'WARN':
            warnings.append({'rule': iss['rule'], 'detail': iss['detail']})

    # 3. Caption / Description fold check (social platforms + YouTube long-form)
    caption = parsed['caption']
    if caption:
        non_empty = [ln.strip() for ln in caption.splitlines() if ln.strip()]
        opener = non_empty[0] if non_empty else ''
        social_plats = [p for p in plats if p in ('instagram', 'facebook', 'tiktok')]
        if social_plats:
            fold = min(CAPTION_FOLD[p] for p in social_plats)
            if len(opener) > fold:
                warnings.append({
                    'rule': 'caption-fold',
                    'detail': f'First caption line is {len(opener)} chars (> {fold} char fold on {", ".join(social_plats)}); keep the hook above "...more".',
                })
        if 'youtube_long' in plats:
            top2 = ' '.join(non_empty[:2])
            if len(top2) < 25:
                warnings.append({'rule': 'yt-description-lead', 'detail': 'First 2 description lines are very thin; summarize the video payoff above "...more".'})

    # 4. Voice guardrails across full package (title + cover + caption)
    full_copy = '\n'.join(x for x in (primary_title, parsed['cover'] or '', caption) if x)
    guard_hits = [f'banned "{p}"' for p in _find_phrase_hits(full_copy, banned)] + [f'wont_claim "{p}"' for p in _find_phrase_hits(full_copy, wont_claim)]
    checks.append({
        'id': 'voice-guardrails',
        'status': 'failed' if guard_hits else 'passed',
        'measured': guard_hits or 'clean',
        'limit': {'banned_phrases': len(banned), 'wont_claim': len(wont_claim)},
        'detail': '; '.join(guard_hits[:6]),
    })

    # 5. Hashtags & YouTube Tags hygiene
    if any(p in ('instagram', 'facebook', 'tiktok') for p in plats) and len(parsed['hashtags']) > 10:
        warnings.append({'rule': 'hashtag-count', 'detail': f'{len(parsed["hashtags"])} hashtags — keep to a concise 3-8 tag set.'})
    if any(p in ('youtube_shorts', 'youtube_long') for p in plats):
        if len(parsed['tags']) > 30:
            checks.append({
                'id': 'youtube-tags',
                'status': 'failed',
                'measured': len(parsed['tags']),
                'limit': '<= 15 recommended (30 max)',
                'detail': f'{len(parsed["tags"])} tags looks like tag stuffing; keep <= 15 disambiguation terms.',
            })
        elif len(parsed['tags']) > 15:
            warnings.append({'rule': 'youtube-tags', 'detail': f'{len(parsed["tags"])} tags/keywords — YouTube recommends <= 15 focused disambiguation terms.'})

    # 6. YouTube Chapters validation (conditional on youtube_long or explicit chapters block)
    chapters_res: dict[str, Any] | None = None
    require_chapters = bool(pkg_cfg.get('require_chapters'))
    if parsed['chapters_raw'] or (require_chapters and 'youtube_long' in plats):
        dur_s = None
        timing_path = production_dir / 'video' / 'timing.json'
        if timing_path.is_file():
            try:
                dur_s = json.loads(timing_path.read_text(encoding='utf-8-sig')).get('duration_s')
            except (ValueError, OSError):
                pass
        chapters_res = validate_chapters(parsed['chapters_raw'], duration_s=dur_s)
        chap_fails = [i['detail'] for i in chapters_res['issues'] if i['severity'] == 'FAIL']
        checks.append({
            'id': 'youtube-chapters',
            'status': chapters_res['status'],
            'measured': chapters_res['count'],
            'limit': 'starts 00:00, >= 3 chapters, each >= 10s',
            'detail': '; '.join(chap_fails),
        })
        for iss in chapters_res['issues']:
            if iss['severity'] == 'WARN':
                warnings.append({'rule': iss['rule'], 'detail': iss['detail']})

    # 7. Optional 3-Query Search Test (runs if queries recorded in CONTENT_PACKAGE.md)
    search_res: dict[str, Any] | None = None
    if parsed['search_queries']:
        search_res = check_search_queries(
            parsed['search_queries'],
            title=primary_title,
            caption=caption,
            cover=parsed['cover'] or '',
            platforms=plats,
        )
        if search_res['missing_primary_count'] > 0:
            missed = [r['query'] for r in search_res['results'] if not r['passed']]
            warnings.append({
                'rule': 'search-queries',
                'detail': f'Target search queries weak in primary surface (title/top-caption): {", ".join(missed)}.',
            })

    failed = any(c['status'] == 'failed' for c in checks)
    return {
        'status': 'failed' if failed else 'passed',
        'platforms': plats,
        'title': title_res,
        'chapters': chapters_res,
        'search_test': search_res,
        'hashtags_count': len(parsed['hashtags']),
        'tags_count': len(parsed['tags']),
        'checks': checks,
        'warnings': warnings,
    }


def audit_board_titles(project_root: Path, board_slug: str, *, limit: int = 10) -> dict[str, Any]:
    """Audit the most recent episode titles for a board as a set to catch format monotony."""
    prods_dir = Path(project_root) / 'productions'
    rows: list[dict[str, Any]] = []
    if prods_dir.is_dir():
        candidates = sorted(
            [p for p in prods_dir.iterdir() if p.is_dir()],
            key=lambda p: p.stat().st_mtime,
            reverse=True,
        )
        for pdir in candidates:
            cpath = pdir / 'CONTRACT.json'
            b_name = None
            if cpath.is_file():
                try:
                    b_name = json.loads(cpath.read_text(encoding='utf-8-sig')).get('board')
                except (ValueError, OSError):
                    pass
            pkg_path = pdir / 'CONTENT_PACKAGE.md'
            if b_name is None and pkg_path.is_file():
                txt = pkg_path.read_text(encoding='utf-8', errors='replace')
                if f'`{board_slug}`' in txt or f'boards/{board_slug}' in txt:
                    b_name = board_slug
            if b_name != board_slug or not pkg_path.is_file():
                continue
            parsed = parse_content_package_md(pkg_path.read_text(encoding='utf-8-sig'))
            if not parsed['title']:
                continue
            ep_title_case = None
            if cpath.is_file():
                try:
                    ep_title_case = (json.loads(cpath.read_text(encoding='utf-8-sig')).get('packaging') or {}).get('title_case')
                except (ValueError, OSError):
                    pass
            t_res = check_title(parsed['title'], cover=parsed['cover'], title_case=ep_title_case)
            opener = ' '.join(tokenize(parsed['title'])[:2])
            rows.append({
                'slug': pdir.name,
                'title': parsed['title'],
                'chars': t_res['chars'],
                'score': t_res['score'],
                'formula': t_res['formula']['name'],
                'opener': opener,
                'cover_duplicate': any(i['rule'] == 'cover-duplicate' for i in t_res['issues']),
            })
            if len(rows) >= limit:
                break

    formula_counts: dict[str, int] = {}
    opener_counts: dict[str, int] = {}
    first_word_counts: dict[str, int] = {}
    for r in rows:
        formula_counts[r['formula']] = formula_counts.get(r['formula'], 0) + 1
        if r['opener']:
            opener_counts[r['opener']] = opener_counts.get(r['opener'], 0) + 1
            fw = r['opener'].split()[0]
            first_word_counts[fw] = first_word_counts.get(fw, 0) + 1

    monotony_warnings: list[str] = []
    n = len(rows)
    if n >= 4:
        top_opener, top_o_cnt = max(opener_counts.items(), key=lambda kv: kv[1])
        if top_o_cnt / n >= 0.6:
            monotony_warnings.append(f'{top_o_cnt}/{n} titles open with "{top_opener}" — vary opening syntax across episodes.')
        elif first_word_counts:
            top_fw, top_fw_cnt = max(first_word_counts.items(), key=lambda kv: kv[1])
            if top_fw_cnt / n >= 0.75:
                monotony_warnings.append(f'{top_fw_cnt}/{n} titles start with the same word "{top_fw}" — vary title entry angles.')
        top_formula, top_f_cnt = max(formula_counts.items(), key=lambda kv: kv[1])
        if top_f_cnt / n >= 0.6:
            monotony_warnings.append(f'{top_f_cnt}/{n} titles share formula "{top_formula}" — test alternative mechanisms.')

    return {
        'board': board_slug,
        'audited_count': n,
        'avg_score': round(sum(r['score'] for r in rows) / n, 1) if n else None,
        'formula_distribution': dict(sorted(formula_counts.items(), key=lambda kv: -kv[1])),
        'opener_distribution': dict(sorted(opener_counts.items(), key=lambda kv: -kv[1])),
        'monotony_warnings': monotony_warnings,
        'titles': rows,
    }


def _print_title_report(r: dict[str, Any]) -> None:
    print(f'\n  "{r["title"]}"')
    print(f'  {r["chars"]} chars | score {r["score"]}/100 | formula: {r["formula"]["name"]} | platforms: {", ".join(r["platforms"])}')
    for iss in r['issues']:
        print(f'    [{iss["severity"]}] {iss["rule"]:<16} {iss["detail"]}')
    for g in r['good']:
        print(f'    [OK]   {g}')


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description='Multi-platform bilingual title, cover, caption, and chapters linter.')
    parser.add_argument('--title', help='Single title or caption hook line to lint')
    parser.add_argument('--titles-file', type=Path, help='One candidate title per line, ranked by score')
    parser.add_argument('--cover', help='Cover or thumbnail text paired with the title')
    parser.add_argument('--caption', help='Caption/description text for fold and search-query checks')
    parser.add_argument('--platforms', help='Comma-separated platforms (instagram,facebook,tiktok,youtube_shorts,youtube_long)')
    parser.add_argument('--queries', help='Semicolon-separated target search queries for the 3-Query Search Test')
    parser.add_argument('--lang', choices=('auto', 'id', 'en'), default='auto')
    parser.add_argument('--title-case', choices=('default', 'upper'), default=None, help='Override title casing policy (upper allows/enforces ALL-CAPS)')
    parser.add_argument('--production', type=Path, help='Lint productions/<slug>/CONTENT_PACKAGE.md')
    parser.add_argument('--chapters-from', type=Path, help='Generate and validate YouTube chapters from timing.json')
    parser.add_argument('--audit-board', help='Audit recent episode titles for a board slug')
    parser.add_argument('--limit', type=int, default=10, help='Max recent episodes for --audit-board')
    parser.add_argument('--project-root', type=Path, default=HERE.parents[3])
    parser.add_argument('--json', action='store_true', dest='as_json')
    args = parser.parse_args(argv)
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8')

    plats = [p.strip() for p in args.platforms.split(',')] if args.platforms else None

    if args.chapters_from:
        res = chapters_from_timing(args.chapters_from)
        print(json.dumps(res, ensure_ascii=False, indent=2) if args.as_json else res['rendered_block'])
        return 0 if res['status'] == 'passed' else 1

    if args.audit_board:
        res = audit_board_titles(args.project_root, args.audit_board, limit=args.limit)
        if args.as_json:
            print(json.dumps(res, ensure_ascii=False, indent=2))
        else:
            print(f'\n  Board title audit: {res["board"]} ({res["audited_count"]} titles, avg score {res["avg_score"]})')
            for w in res['monotony_warnings']:
                print(f'    [WARN] {w}')
            for row in res['titles']:
                print(f'    {row["score"]:3d}/100  [{row["chars"]:2d}ch]  {row["title"]}  ({row["formula"]})')
        return 0

    if args.production:
        res = lint_production_package(args.production, platforms=plats)
        if args.as_json:
            print(json.dumps(res, ensure_ascii=False, indent=2))
        else:
            _print_title_report(res['title'])
            print(f'\n  PACKAGE STATUS: {res["status"].upper()} (platforms={", ".join(res["platforms"])})')
            for c in res['checks']:
                if c['status'] != 'passed':
                    print(f'    [FAIL] {c["id"]}: {c["detail"]}')
            for w in res['warnings']:
                print(f'    [WARN] {w["rule"]}: {w["detail"]}')
        return 0 if res['status'] == 'passed' else 1

    titles: list[str] = []
    if args.title:
        titles = [args.title]
    elif args.titles_file:
        titles = [ln.strip() for ln in args.titles_file.read_text(encoding='utf-8-sig').splitlines() if ln.strip()]
    else:
        parser.error('Provide --title, --titles-file, --production, --chapters-from, or --audit-board')

    rows = [check_title(t, cover=args.cover, platforms=plats, lang=args.lang, title_case=args.title_case) for t in titles]
    rows.sort(key=lambda r: -r['score'])
    search_res = None
    if args.queries and rows:
        qlist = [q.strip() for q in args.queries.split(';') if q.strip()]
        search_res = check_search_queries(qlist, title=rows[0]['title'], caption=args.caption or '', cover=args.cover or '', platforms=plats)

    if args.as_json:
        payload: Any = rows[0] if len(rows) == 1 else rows
        if search_res:
            payload = {'results': payload, 'search_test': search_res}
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    else:
        for r in rows:
            _print_title_report(r)
        if search_res:
            print(f'\n  3-Query Search Test: {search_res["status"].upper()} ({search_res["queries_checked"]} queries)')
            for qr in search_res['results']:
                flag = 'OK' if qr['passed'] else 'MISS'
                print(f'    [{flag}] "{qr["query"]}" ({int(qr["primary_coverage"] * 100)}% in primary surface)')
    has_fail = any(any(i['severity'] == 'FAIL' for i in r['issues']) for r in rows)
    return 1 if has_fail else 0


if __name__ == '__main__':
    raise SystemExit(main())
