"""Shopee affiliate catalog manager, portal browser query CLI, and package validator.

Manages per-board `AFFILIATE.json` catalogs, optionally queries the user's own
authenticated `affiliate.shopee.co.id` portal via Playwright (`shopee_browser.py`,
no public scraping and no anti-bot/CAPTCHA bypass), and enforces strict valid
Shopee URL, no-placeholder, disclosure, caption-length, and hashtag rules on
`CONTENT_PACKAGE.md` when affiliate mode is active.
"""
from __future__ import annotations

import argparse
from datetime import date
import hashlib
import json
from pathlib import Path
import re
import sys
import urllib.parse

import shopee_browser

ALLOWED_SHOPEE_HOSTS = frozenset({
    's.shopee.co.id',
    'shopee.co.id',
    'www.shopee.co.id',
    'shp.ee',
})

SLUG_RE = re.compile(r'^[a-z0-9][a-z0-9-]{0,63}$')
URL_RE = re.compile(r'https?://[^\s<>)\]`"\']+', re.I)
HASHTAG_RE = re.compile(r'(?<!\w)#([A-Za-z0-9_]+)')
FORBIDDEN_AD_HASHTAGS = frozenset({'ad', 'ads', 'affiliate', 'afiliasi', 'shopeeaffiliate'})
PLACEHOLDER_RE = re.compile(
    r'(\[[^\]]*(?:isi|link|url|shopee|produk|placeholder|tbd|todo)[^\]]*\]'
    r'|\{\{[^}]*\}\}'
    r'|<(?:link|url|shopee)[^>]*>'
    r'|\b(?:TBD|TODO|PLACEHOLDER|ISI_LINK_SHOPEE)\b'
    r'|https?://(?:example\.com|your-[^\s/]+))',
    re.I,
)
PRICE_RE = re.compile(r'\b(?:rp\.?\s*\d[\d.,]*|\d+\s*(?:rb|ribu|k)\b)', re.I)
DISCLOSURE_RE = re.compile(r'(?:afiliasi|affiliate).*shopee|shopee.*(?:afiliasi|affiliate)', re.I)
WORD_TOKEN_RE = re.compile(r'[a-z0-9]+')

MAX_EPISODE_PRODUCTS = 3
DEFAULT_MAX_CAPTION_CHARS = 2200
DEFAULT_MAX_HASHTAGS = 5


def find_project_root(start: Path | None = None) -> Path:
    cur = (start or Path.cwd()).resolve()
    for candidate in (cur, *cur.parents):
        if (
            (candidate / 'AGENTS.md').is_file()
            or (candidate / '.env.example').is_file()
            or (candidate / '.agents').is_dir()
            or (candidate / 'TRACKER.json').is_file()
        ):
            return candidate
    return cur


def resolve_catalog_path(target: str | Path, root: Path | None = None) -> Path:
    path = Path(target)
    if path.suffix.lower() == '.json' or path.is_file():
        return path.resolve()
    if path.is_dir():
        return (path / 'AFFILIATE.json').resolve()
    base = find_project_root(root)
    board_path = base / 'boards' / str(target) / 'AFFILIATE.json'
    if board_path.parent.is_dir():
        return board_path.resolve()
    return (base / path).resolve()


def file_sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def is_valid_shopee_url(url: str) -> tuple[bool, str | None]:
    if not isinstance(url, str) or not url.strip():
        return False, 'URL must be a non-empty string'
    cleaned = url.strip()
    if PLACEHOLDER_RE.search(cleaned):
        return False, f'URL contains placeholder text: {cleaned!r}'
    parsed = urllib.parse.urlparse(cleaned)
    if parsed.scheme.lower() != 'https':
        return False, f'URL must use https: {cleaned!r}'
    host = (parsed.hostname or '').lower()
    if host not in ALLOWED_SHOPEE_HOSTS:
        allowed = ', '.join(sorted(ALLOWED_SHOPEE_HOSTS))
        return False, f'URL host {host!r} is not an allowed Shopee domain ({allowed})'
    if not parsed.path or parsed.path.strip('/') == '':
        return False, f'URL must include a product or shortlink path: {cleaned!r}'
    if any(ch.isspace() for ch in cleaned):
        return False, f'URL must not contain whitespace: {cleaned!r}'
    return True, None


def validate_product_entry(entry: object, index: int = 0) -> list[str]:
    errors: list[str] = []
    prefix = f'products[{index}]'
    if not isinstance(entry, dict):
        return [f'{prefix}: must be a JSON object']

    pid = entry.get('id')
    if not isinstance(pid, str) or not SLUG_RE.match(pid):
        errors.append(f'{prefix}.id: must be a lowercase slug matching {SLUG_RE.pattern}')

    name = entry.get('name')
    if not isinstance(name, str) or not name.strip():
        errors.append(f'{prefix}.name: must be a non-empty string')
    elif PRICE_RE.search(name):
        errors.append(f'{prefix}.name: omit rupiah prices from product names ({name!r})')

    category = entry.get('category')
    if not isinstance(category, str) or not category.strip():
        errors.append(f'{prefix}.category: must be a non-empty string')

    use_cases = entry.get('use_cases')
    if (
        not isinstance(use_cases, list)
        or not use_cases
        or not all(isinstance(u, str) and u.strip() for u in use_cases)
    ):
        errors.append(f'{prefix}.use_cases: must be a non-empty list of non-empty strings')

    url = entry.get('shopee_url')
    ok, url_err = is_valid_shopee_url(url if isinstance(url, str) else '')
    if not ok:
        errors.append(f'{prefix}.shopee_url: {url_err}')

    specs = entry.get('functional_specs')
    if not isinstance(specs, str) or not specs.strip():
        errors.append(f'{prefix}.functional_specs: must be a non-empty string')

    visual_notes = entry.get('visual_notes', '')
    if visual_notes is not None and not isinstance(visual_notes, str):
        errors.append(f'{prefix}.visual_notes: must be a string when present')

    active = entry.get('active', True)
    if not isinstance(active, bool):
        errors.append(f'{prefix}.active: must be a boolean')

    added_at = entry.get('added_at')
    if added_at is not None:
        if not isinstance(added_at, str) or not re.match(r'^\d{4}-\d{2}-\d{2}$', added_at):
            errors.append(f'{prefix}.added_at: must be YYYY-MM-DD when present')

    return errors


def validate_catalog_data(data: object) -> list[str]:
    if not isinstance(data, dict):
        return ['Catalog root must be a JSON object']
    errors: list[str] = []
    if data.get('schema_version') != 1:
        errors.append('schema_version must be 1')
    if data.get('provider') != 'shopee':
        errors.append('provider must be "shopee"')
    board = data.get('board')
    if not isinstance(board, str) or not SLUG_RE.match(board):
        errors.append('board must be a valid lowercase board slug')

    products = data.get('products')
    if not isinstance(products, list):
        errors.append('products must be a JSON array')
        return errors

    seen_ids: set[str] = set()
    for idx, entry in enumerate(products):
        entry_errors = validate_product_entry(entry, idx)
        errors.extend(entry_errors)
        if isinstance(entry, dict) and isinstance(entry.get('id'), str):
            pid = entry['id']
            if pid in seen_ids:
                errors.append(f'products[{idx}].id: duplicate product id {pid!r}')
            seen_ids.add(pid)
    return errors


def load_catalog(path: Path) -> dict:
    if not path.is_file():
        raise FileNotFoundError(f'Affiliate catalog not found: {path}')
    raw = json.loads(path.read_text(encoding='utf-8-sig'))
    errors = validate_catalog_data(raw)
    if errors:
        raise ValueError('; '.join(errors))
    return raw


def save_catalog(path: Path, data: dict) -> None:
    errors = validate_catalog_data(data)
    if errors:
        raise ValueError('; '.join(errors))
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def _tokenize(text: str) -> set[str]:
    return {tok for tok in WORD_TOKEN_RE.findall(text.lower()) if len(tok) >= 2}


def match_products(catalog: dict, query: str, *, limit: int = MAX_EPISODE_PRODUCTS,
                   include_inactive: bool = False) -> list[dict]:
    q_tokens = _tokenize(query)
    if not q_tokens:
        return []
    scored: list[tuple[int, str, dict]] = []
    for entry in catalog.get('products', []):
        if not include_inactive and not entry.get('active', True):
            continue
        id_toks = _tokenize(entry.get('id', ''))
        name_toks = _tokenize(entry.get('name', ''))
        cat_toks = _tokenize(entry.get('category', ''))
        uc_toks = _tokenize(' '.join(entry.get('use_cases', [])))
        spec_toks = _tokenize(entry.get('functional_specs', ''))

        score = (
            len(q_tokens & id_toks) * 4
            + len(q_tokens & name_toks) * 3
            + len(q_tokens & uc_toks) * 3
            + len(q_tokens & cat_toks) * 2
            + len(q_tokens & spec_toks) * 1
        )
        if score > 0:
            scored.append((score, entry['id'], entry))

    scored.sort(key=lambda item: (-item[0], item[1]))
    results: list[dict] = []
    for score, _, entry in scored[: max(1, min(limit, MAX_EPISODE_PRODUCTS))]:
        results.append({'score': score, 'product': entry})
    return results


def _extract_section_code_block(markdown: str, heading_pattern: re.Pattern[str]) -> str | None:
    lines = markdown.splitlines()
    for i, line in enumerate(lines):
        if heading_pattern.match(line.strip()):
            j = i + 1
            while j < len(lines):
                stripped = lines[j].strip()
                if stripped.startswith('#'):
                    return None
                if stripped.startswith('```'):
                    body: list[str] = []
                    j += 1
                    while j < len(lines) and not lines[j].strip().startswith('```'):
                        body.append(lines[j])
                        j += 1
                    return '\n'.join(body).strip()
                j += 1
    return None


def _extract_urls(text: str) -> list[str]:
    urls: list[str] = []
    for match in URL_RE.findall(text):
        cleaned = match.rstrip('.,;:!?')
        if cleaned not in urls:
            urls.append(cleaned)
    return urls


def check_package_markdown(
    markdown: str,
    *,
    expected_urls: list[str] | None = None,
    max_caption_chars: int = DEFAULT_MAX_CAPTION_CHARS,
    max_hashtags: int = DEFAULT_MAX_HASHTAGS,
    forbid_ad_hashtags: bool = True,
) -> dict:
    errors: list[str] = []
    warnings: list[str] = []

    caption = _extract_section_code_block(
        markdown, re.compile(r'^#{2,4}\s+(?:Shared\s+Caption|Description\s*/\s*Caption|Caption)\b', re.I)
    )
    pinned = _extract_section_code_block(
        markdown, re.compile(r'^#{2,4}\s+Pinned\s+Comment\b', re.I)
    )

    if caption is None:
        errors.append('Missing Shared Caption fenced code block in CONTENT_PACKAGE.md')
    if pinned is None:
        errors.append('Missing Pinned Comment fenced code block in CONTENT_PACKAGE.md')

    caption_urls: list[str] = []
    pinned_urls: list[str] = []
    hashtags: list[str] = []

    if caption is not None:
        if len(caption) > max_caption_chars:
            errors.append(
                f'Shared Caption length {len(caption)} exceeds max {max_caption_chars} characters'
            )
        if PLACEHOLDER_RE.search(caption):
            errors.append('Shared Caption contains unresolved placeholder text')

        caption_urls = _extract_urls(caption)
        valid_caption_urls: list[str] = []
        for url in caption_urls:
            ok, err = is_valid_shopee_url(url)
            if ok:
                valid_caption_urls.append(url)
            else:
                errors.append(f'Shared Caption has non-Shopee or invalid URL: {err}')

        if not valid_caption_urls:
            errors.append('Shared Caption must include 1 to 3 valid Shopee affiliate URLs')
        elif len(valid_caption_urls) > MAX_EPISODE_PRODUCTS:
            errors.append(
                f'Shared Caption has {len(valid_caption_urls)} Shopee URLs; maximum allowed is {MAX_EPISODE_PRODUCTS}'
            )

        for line in caption.splitlines():
            if any(u in line for u in valid_caption_urls) and PRICE_RE.search(line):
                errors.append(f'Affiliate product line must omit rupiah prices: {line.strip()!r}')

        if not DISCLOSURE_RE.search(caption):
            errors.append('Shared Caption is missing Shopee affiliate disclosure text')

        hashtags = HASHTAG_RE.findall(caption)
        if len(hashtags) > max_hashtags:
            errors.append(f'Shared Caption has {len(hashtags)} hashtags; maximum is {max_hashtags}')
        if forbid_ad_hashtags:
            bad_tags = [f'#{t}' for t in hashtags if t.lower() in FORBIDDEN_AD_HASHTAGS]
            if bad_tags:
                errors.append(f'Shared Caption must not include ad/affiliate hashtags: {", ".join(bad_tags)}')

    if pinned is not None:
        if PLACEHOLDER_RE.search(pinned):
            errors.append('Pinned Comment contains unresolved placeholder text')
        pinned_urls = _extract_urls(pinned)
        valid_pinned_urls: list[str] = []
        for url in pinned_urls:
            ok, err = is_valid_shopee_url(url)
            if ok:
                valid_pinned_urls.append(url)
            else:
                errors.append(f'Pinned Comment has non-Shopee or invalid URL: {err}')
        if not valid_pinned_urls:
            errors.append('Pinned Comment must include 1 to 3 valid Shopee affiliate URLs')
        elif len(valid_pinned_urls) > MAX_EPISODE_PRODUCTS:
            errors.append(
                f'Pinned Comment has {len(valid_pinned_urls)} Shopee URLs; maximum allowed is {MAX_EPISODE_PRODUCTS}'
            )
        for line in pinned.splitlines():
            if any(u in line for u in valid_pinned_urls) and PRICE_RE.search(line):
                errors.append(f'Pinned Comment product line must omit rupiah prices: {line.strip()!r}')

    for expected in expected_urls or []:
        ok, err = is_valid_shopee_url(expected)
        if not ok:
            errors.append(f'Expected URL is invalid: {err}')
            continue
        if caption is not None and expected not in caption_urls:
            errors.append(f'Expected affiliate URL missing from Shared Caption: {expected}')
        if pinned is not None and expected not in pinned_urls:
            errors.append(f'Expected affiliate URL missing from Pinned Comment: {expected}')

    if caption is not None and pinned is not None and set(caption_urls) != set(pinned_urls):
        warnings.append('Shared Caption and Pinned Comment contain different sets of Shopee URLs')

    return {
        'status': 'ok' if not errors else 'error',
        'caption_chars': len(caption) if caption is not None else 0,
        'hashtag_count': len(hashtags),
        'caption_urls': caption_urls,
        'pinned_comment_urls': pinned_urls,
        'errors': errors,
        'warnings': warnings,
    }


def _upsert_catalog_entry(path: Path, entry: dict, *, update: bool) -> dict:
    if path.is_file():
        catalog = load_catalog(path)
    else:
        board_slug = path.parent.name
        catalog = {
            'schema_version': 1,
            'provider': 'shopee',
            'board': board_slug,
            'products': [],
        }

    entry_errors = validate_product_entry(entry, len(catalog['products']))
    if entry_errors:
        raise ValueError('; '.join(entry_errors))

    existing_idx = next(
        (i for i, p in enumerate(catalog['products']) if p['id'] == entry['id']),
        None,
    )
    action = 'added'
    if existing_idx is not None:
        if not update:
            raise ValueError(
                f'Product id {entry["id"]!r} already exists; pass --update to overwrite'
            )
        catalog['products'][existing_idx] = entry
        action = 'updated'
    else:
        catalog['products'].append(entry)

    save_catalog(path, catalog)
    return {
        'status': 'ok',
        'action': action,
        'path': str(path),
        'catalog_sha256': file_sha256(path),
        'product': entry,
    }


def _add_browser_args(parser: argparse.ArgumentParser, *, include_headless: bool = True) -> None:
    parser.add_argument(
        '--cdp-url',
        default=None,
        help='Connect to a running Chrome instance via CDP (e.g. http://127.0.0.1:9222; defaults to SHOPEE_BROWSER_CDP_URL)',
    )
    parser.add_argument(
        '--profile-dir',
        type=Path,
        default=None,
        help='Local persistent Playwright profile directory (defaults to SHOPEE_BROWSER_PROFILE_DIR or ~/.cache/...)',
    )
    if include_headless:
        parser.add_argument(
            '--headless',
            action='store_true',
            help='Run local profile browser headless (ignored in CDP mode)',
        )
    parser.add_argument(
        '--timeout-ms',
        type=int,
        default=shopee_browser.DEFAULT_TIMEOUT_MS,
        help=f'Per-step Playwright timeout in milliseconds (default: {shopee_browser.DEFAULT_TIMEOUT_MS})',
    )
    parser.add_argument(
        '--keep-tab',
        action='store_true',
        help='Keep newly opened tab open in CDP Chrome after command finishes',
    )


def _resolve_origin_url(url: str | None, shop_id: str | None, item_id: str | None) -> str:
    if url and url.strip():
        ok, err = is_valid_shopee_url(url.strip())
        if not ok:
            raise ValueError(f'Invalid Shopee URL: {err}')
        return url.strip()
    if shop_id and item_id:
        if not (str(shop_id).isdigit() and str(item_id).isdigit()):
            raise ValueError('--shop-id and --item-id must be numeric')
        return shopee_browser.canonical_product_url(shop_id, item_id)
    raise ValueError('Provide --url or both --shop-id and --item-id')


def _build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description='Manage board Shopee AFFILIATE.json catalogs, query the affiliate portal, and verify CONTENT_PACKAGE.md.'
    )
    parser.add_argument('--root', type=Path, default=None, help='Project root directory (defaults to auto-detected workspace root)')
    sub = parser.add_subparsers(dest='command', required=True)

    p_val = sub.add_parser('validate', help='Validate a board AFFILIATE.json catalog')
    p_val.add_argument('target', help='Board slug, board directory, or AFFILIATE.json path')

    p_list = sub.add_parser('list', help='List products in a board AFFILIATE.json catalog')
    p_list.add_argument('target', help='Board slug, board directory, or AFFILIATE.json path')
    p_list.add_argument('--all', action='store_true', dest='include_inactive', help='Include inactive products')

    p_add = sub.add_parser('add', help='Add or update a Shopee affiliate product in AFFILIATE.json')
    p_add.add_argument('target', help='Board slug, board directory, or AFFILIATE.json path')
    p_add.add_argument('--id', required=True, dest='product_id', help='Unique lowercase product slug')
    p_add.add_argument('--name', required=True, help='Clean product name without rupiah price')
    p_add.add_argument('--category', required=True, help='Functional category (e.g. shading, aeration, plumbing)')
    p_add.add_argument('--url', required=True, dest='shopee_url', help='Valid https Shopee affiliate URL')
    p_add.add_argument('--specs', required=True, dest='functional_specs', help='Concise functional specifications')
    p_add.add_argument('--use-case', action='append', dest='use_cases', required=True,
                       help='Repeatable build use case tag')
    p_add.add_argument('--visual-notes', default='', help='Physical shape/color cues for illustration')
    p_add.add_argument('--inactive', action='store_true', help='Mark entry inactive')
    p_add.add_argument('--update', action='store_true', help='Update existing entry with matching id')

    p_match = sub.add_parser('match', help='Match active catalog products against a topic/build query')
    p_match.add_argument('target', help='Board slug, board directory, or AFFILIATE.json path')
    p_match.add_argument('--query', required=True, help='Topic or build components query')
    p_match.add_argument('--limit', type=int, default=MAX_EPISODE_PRODUCTS, help='Max results (1..3)')

    p_pkg = sub.add_parser('check-package', help='Validate affiliate rules on a CONTENT_PACKAGE.md file')
    p_pkg.add_argument('package_path', type=Path, help='Path to productions/<slug>/CONTENT_PACKAGE.md')
    p_pkg.add_argument('--expected-url', action='append', dest='expected_urls', default=[],
                       help='Repeatable Shopee URL expected in Shared Caption and Pinned Comment')
    p_pkg.add_argument('--max-caption-chars', type=int, default=DEFAULT_MAX_CAPTION_CHARS)
    p_pkg.add_argument('--max-hashtags', type=int, default=DEFAULT_MAX_HASHTAGS)
    p_pkg.add_argument('--allow-ad-hashtags', action='store_true',
                       help='Allow #ad / #affiliate hashtags (disabled by default for budidaya-di-halaman)')

    # Playwright portal browser commands (authenticated affiliate.shopee.co.id only)
    p_bstatus = sub.add_parser('browser-status', help='Check Playwright browser connection and Shopee Affiliate login state')
    _add_browser_args(p_bstatus)
    p_bstatus.add_argument('--no-navigate', action='store_true',
                           help='Inspect an already-open affiliate.shopee.co.id tab without navigating')

    p_blogin = sub.add_parser('browser-login', help='Open a headed browser profile for manual Shopee Affiliate login')
    _add_browser_args(p_blogin, include_headless=False)
    p_blogin.add_argument('--wait-seconds', type=int, default=300,
                          help='Max seconds to wait for manual login completion (default: 300)')

    p_bprobe = sub.add_parser('browser-probe', help='Inspect sanitized portal JSON endpoints and UI selectors for calibration')
    _add_browser_args(p_bprobe)
    p_bprobe.add_argument('--keyword', default=None, help='Optional test keyword to submit on product_offer')
    p_bprobe.add_argument('--include-custom-link', action='store_true', help='Also inspect /offer/custom_link controls')
    p_bprobe.add_argument('--out', type=Path, default=None, help='Optional file path to save sanitized probe JSON')

    p_search = sub.add_parser('search', help='Query products on your logged-in Shopee Affiliate portal via Playwright')
    _add_browser_args(p_search)
    p_search.add_argument('--keyword', required=True, help='Shopee Indonesia search keyword')
    p_search.add_argument('--sort', choices=shopee_browser.SORT_CHOICES, default='relevance',
                          help='Sort order for returned products (default: relevance)')
    p_search.add_argument('--limit', type=int, default=shopee_browser.DEFAULT_SEARCH_LIMIT,
                          help=f'Max results to return (1..{shopee_browser.MAX_SEARCH_LIMIT}, default: {shopee_browser.DEFAULT_SEARCH_LIMIT})')
    p_search.add_argument('--min-rating', type=float, default=None, help='Minimum star rating (e.g. 4.7)')
    p_search.add_argument('--min-sales', type=int, default=None, help='Minimum units sold (e.g. 50)')
    p_search.add_argument('--min-price', type=int, default=None, dest='min_price_idr', help='Minimum price in IDR')
    p_search.add_argument('--max-price', type=int, default=None, dest='max_price_idr', help='Maximum price in IDR')
    p_search.add_argument('--min-commission', type=float, default=None, dest='min_commission_pct',
                          help='Minimum commission rate in percent (e.g. 5.0)')
    p_search.add_argument('--xtra-only', action='store_true', help='Only return products with Seller/Komisi XTRA')
    p_search.add_argument('--shop-type', action='append', dest='shop_types', choices=shopee_browser.SHOP_TYPE_CHOICES,
                          default=[], help='Repeatable shop type filter (mall, star_plus, star, regular)')
    p_search.add_argument('--download-images', type=Path, default=None,
                          help='Optional local folder to download product thumbnails for visual inspection')

    p_shorten = sub.add_parser('shorten', help='Generate a tracked s.shopee.co.id link via the portal Custom Link page')
    _add_browser_args(p_shorten)
    p_shorten.add_argument('--url', default=None, help='Shopee product URL to convert')
    p_shorten.add_argument('--shop-id', default=None, help='Shopee numeric shop_id (used with --item-id)')
    p_shorten.add_argument('--item-id', default=None, help='Shopee numeric item_id (used with --shop-id)')
    p_shorten.add_argument('--sub-id', action='append', dest='sub_ids', default=[],
                           help=f'Repeatable Sub_id tracking tag (up to {shopee_browser.MAX_SUB_IDS})')

    p_import = sub.add_parser('import-item', help='Generate a tracked affiliate shortlink (if needed) and save to AFFILIATE.json')
    _add_browser_args(p_import)
    p_import.add_argument('target', help='Board slug, board directory, or AFFILIATE.json path')
    p_import.add_argument('--id', required=True, dest='product_id', help='Unique lowercase product slug')
    p_import.add_argument('--name', required=True, help='Product name (rupiah price tokens auto-stripped unless --no-clean-name)')
    p_import.add_argument('--category', required=True, help='Functional category (e.g. shading, aeration, plumbing)')
    p_import.add_argument('--specs', required=True, dest='functional_specs', help='Verified concise functional specifications')
    p_import.add_argument('--use-case', action='append', dest='use_cases', required=True,
                          help='Repeatable build use case tag')
    p_import.add_argument('--visual-notes', default='', help='Physical shape/color cues for illustration')
    p_import.add_argument('--url', default=None, help='Shopee product URL or existing s.shopee.co.id shortlink')
    p_import.add_argument('--shop-id', default=None, help='Shopee numeric shop_id (used with --item-id)')
    p_import.add_argument('--item-id', default=None, help='Shopee numeric item_id (used with --shop-id)')
    p_import.add_argument('--sub-id', action='append', dest='sub_ids', default=[],
                          help=f'Repeatable Sub_id tag (up to {shopee_browser.MAX_SUB_IDS}; defaults to [board_slug] or [board_slug, episode])')
    p_import.add_argument('--episode', default=None, help='Optional episode slug added as Sub_id 2 when --sub-id is omitted')
    p_import.add_argument('--no-sub-ids', action='store_true', help='Do not attach default board/episode Sub_id tags')
    p_import.add_argument('--force-shorten', action='store_true', help='Always regenerate shortlink via portal even if --url is already a shortlink')
    p_import.add_argument('--no-clean-name', action='store_true', help='Keep --name exact instead of stripping rupiah price tokens')
    p_import.add_argument('--inactive', action='store_true', help='Mark entry inactive')
    p_import.add_argument('--update', action='store_true', help='Update existing entry with matching id')

    return parser


def main(argv: list[str] | None = None) -> int:
    args = _build_parser().parse_args(argv)
    cmd = args.command
    try:
        if cmd == 'validate':
            path = resolve_catalog_path(args.target, args.root)
            catalog = load_catalog(path)
            products = catalog['products']
            result: object = {
                'status': 'ok',
                'path': str(path),
                'board': catalog['board'],
                'provider': catalog['provider'],
                'catalog_sha256': file_sha256(path),
                'total_products': len(products),
                'active_products': sum(1 for p in products if p.get('active', True)),
            }
        elif cmd == 'list':
            path = resolve_catalog_path(args.target, args.root)
            catalog = load_catalog(path)
            items = [
                p for p in catalog['products']
                if args.include_inactive or p.get('active', True)
            ]
            result = {
                'status': 'ok',
                'path': str(path),
                'board': catalog['board'],
                'catalog_sha256': file_sha256(path),
                'products': items,
            }
        elif cmd == 'add':
            path = resolve_catalog_path(args.target, args.root)
            entry = {
                'id': args.product_id.strip(),
                'name': args.name.strip(),
                'category': args.category.strip(),
                'use_cases': [u.strip() for u in args.use_cases if u.strip()],
                'shopee_url': args.shopee_url.strip(),
                'functional_specs': args.functional_specs.strip(),
                'visual_notes': args.visual_notes.strip(),
                'active': not args.inactive,
                'added_at': date.today().isoformat(),
            }
            result = _upsert_catalog_entry(path, entry, update=args.update)
        elif cmd == 'match':
            path = resolve_catalog_path(args.target, args.root)
            catalog = load_catalog(path)
            matches = match_products(catalog, args.query, limit=args.limit)
            result = {
                'status': 'ok',
                'path': str(path),
                'board': catalog['board'],
                'catalog_sha256': file_sha256(path),
                'query': args.query,
                'matches': matches,
            }
        elif cmd == 'check-package':
            pkg_path = args.package_path.resolve()
            if not pkg_path.is_file():
                raise FileNotFoundError(f'Content package not found: {pkg_path}')
            report = check_package_markdown(
                pkg_path.read_text(encoding='utf-8-sig'),
                expected_urls=args.expected_urls,
                max_caption_chars=args.max_caption_chars,
                max_hashtags=args.max_hashtags,
                forbid_ad_hashtags=not args.allow_ad_hashtags,
            )
            report['path'] = str(pkg_path)
            print(json.dumps(report, ensure_ascii=False, indent=2))
            return 0 if report['status'] == 'ok' else 1
        elif cmd == 'browser-status':
            cfg = shopee_browser.resolve_browser_config(
                root=args.root,
                cdp_url=args.cdp_url,
                profile_dir=args.profile_dir,
                headless=args.headless,
                timeout_ms=args.timeout_ms,
                keep_tab=args.keep_tab,
            )
            result = shopee_browser.check_browser_status(cfg, navigate=not args.no_navigate)
        elif cmd == 'browser-login':
            cfg = shopee_browser.resolve_browser_config(
                root=args.root,
                cdp_url=args.cdp_url,
                profile_dir=args.profile_dir,
                headless=False,
                timeout_ms=args.timeout_ms,
                keep_tab=args.keep_tab,
            )
            result = shopee_browser.interactive_profile_login(cfg, wait_seconds=args.wait_seconds)
        elif cmd == 'browser-probe':
            cfg = shopee_browser.resolve_browser_config(
                root=args.root,
                cdp_url=args.cdp_url,
                profile_dir=args.profile_dir,
                headless=args.headless,
                timeout_ms=args.timeout_ms,
                keep_tab=args.keep_tab,
            )
            result = shopee_browser.probe_portal(
                cfg,
                keyword=args.keyword,
                include_custom_link=args.include_custom_link,
            )
            if args.out is not None:
                args.out.parent.mkdir(parents=True, exist_ok=True)
                args.out.write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
                result['saved_to'] = str(args.out.resolve())
        elif cmd == 'search':
            cfg = shopee_browser.resolve_browser_config(
                root=args.root,
                cdp_url=args.cdp_url,
                profile_dir=args.profile_dir,
                headless=args.headless,
                timeout_ms=args.timeout_ms,
                keep_tab=args.keep_tab,
            )
            result = shopee_browser.search_portal_products(
                cfg,
                keyword=args.keyword,
                sort_by=args.sort,
                limit=args.limit,
                min_rating=args.min_rating,
                min_sales=args.min_sales,
                min_price_idr=args.min_price_idr,
                max_price_idr=args.max_price_idr,
                min_commission_pct=args.min_commission_pct,
                xtra_only=args.xtra_only,
                shop_types=args.shop_types,
                download_images_dir=args.download_images,
            )
        elif cmd == 'shorten':
            origin_url = _resolve_origin_url(args.url, args.shop_id, args.item_id)
            cfg = shopee_browser.resolve_browser_config(
                root=args.root,
                cdp_url=args.cdp_url,
                profile_dir=args.profile_dir,
                headless=args.headless,
                timeout_ms=args.timeout_ms,
                keep_tab=args.keep_tab,
            )
            short_report = shopee_browser.generate_shortlink_in_browser(
                cfg,
                origin_url=origin_url,
                sub_ids=args.sub_ids,
            )
            ok, err = is_valid_shopee_url(short_report['short_url'])
            if not ok:
                raise ValueError(f'Portal returned invalid Shopee shortlink: {err}')
            result = short_report
        elif cmd == 'import-item':
            path = resolve_catalog_path(args.target, args.root)
            board_slug = load_catalog(path)['board'] if path.is_file() else path.parent.name
            origin_url = _resolve_origin_url(args.url, args.shop_id, args.item_id)
            host = (urllib.parse.urlparse(origin_url).hostname or '').lower()
            already_shortlink = host in shopee_browser.ALLOWED_SHORTLINK_HOSTS

            sub_ids: list[str] = []
            if not args.no_sub_ids:
                if args.sub_ids:
                    sub_ids = list(args.sub_ids)
                else:
                    sub_ids = [board_slug]
                    if args.episode:
                        sub_ids.append(args.episode)

            shortlink_meta: dict | None = None
            final_url = origin_url
            if args.force_shorten or not already_shortlink:
                cfg = shopee_browser.resolve_browser_config(
                    root=args.root,
                    cdp_url=args.cdp_url,
                    profile_dir=args.profile_dir,
                    headless=args.headless,
                    timeout_ms=args.timeout_ms,
                    keep_tab=args.keep_tab,
                )
                shortlink_meta = shopee_browser.generate_shortlink_in_browser(
                    cfg,
                    origin_url=origin_url,
                    sub_ids=sub_ids,
                )
                final_url = shortlink_meta['short_url']

            raw_name = args.name.strip()
            final_name = raw_name if args.no_clean_name else shopee_browser.clean_product_name(raw_name)
            entry = {
                'id': args.product_id.strip(),
                'name': final_name,
                'category': args.category.strip(),
                'use_cases': [u.strip() for u in args.use_cases if u.strip()],
                'shopee_url': final_url,
                'functional_specs': args.functional_specs.strip(),
                'visual_notes': args.visual_notes.strip(),
                'active': not args.inactive,
                'added_at': date.today().isoformat(),
            }
            upsert = _upsert_catalog_entry(path, entry, update=args.update)
            if shortlink_meta is not None:
                upsert['shortlink'] = shortlink_meta
            result = upsert
        else:
            raise ValueError(f'Unknown command: {cmd}')
    except shopee_browser.HumanActionRequiredError as exc:
        print(json.dumps(exc.to_dict(), ensure_ascii=False, indent=2))
        return shopee_browser.EXIT_HUMAN_ACTION_REQUIRED
    except Exception as exc:
        err = {'status': 'error', 'message': str(exc)}
        print(json.dumps(err, ensure_ascii=False, indent=2), file=sys.stderr)
        return 1

    print(json.dumps(result, ensure_ascii=False, indent=2))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
