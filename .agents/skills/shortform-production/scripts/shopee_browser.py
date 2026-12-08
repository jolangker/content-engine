"""Playwright browser automation for querying the user's own Shopee Affiliate portal.

Operates strictly against an authenticated user session on `affiliate.shopee.co.id`
(either by connecting to the user's running Chrome via CDP `--cdp-url`, or via a local
persistent Playwright profile `--profile-dir` where the user logs in manually).

Safety boundaries:
- No anti-bot evasion, fingerprint spoofing, or stealth patching.
- No CAPTCHA/verification solving or bypassing. Whenever a login, OTP, or CAPTCHA
  gate is detected, execution stops immediately with `HumanActionRequiredError`
  (CLI exit code 2, JSON status `needs_human_action`) so the user can handle it
  directly in their visible browser window.
- Prefers observing JSON responses already loaded by the portal tab, with a DOM
  card fallback when needed.

Playwright is imported lazily only when a live browser action runs; all normalization,
blocker detection, filtering, and DOM parsing helpers use the Python standard library.
"""
from __future__ import annotations

from contextlib import contextmanager
from dataclasses import dataclass
import json
import os
from pathlib import Path
import re
import sys
import time
from typing import Any, Iterator
import urllib.error
import urllib.parse
import urllib.request

from env_loader import find_project_root, read_env

PORTAL_ORIGIN = 'https://affiliate.shopee.co.id'
PRODUCT_OFFER_URL = f'{PORTAL_ORIGIN}/offer/product_offer'
CUSTOM_LINK_URL = f'{PORTAL_ORIGIN}/offer/custom_link'
ALLOWED_PORTAL_HOSTS = frozenset({'affiliate.shopee.co.id'})
ALLOWED_SHOPEE_HOSTS = frozenset({
    's.shopee.co.id',
    'shopee.co.id',
    'www.shopee.co.id',
    'shp.ee',
})
ALLOWED_SHORTLINK_HOSTS = frozenset({'s.shopee.co.id', 'shp.ee'})
IMAGE_CDN_BASE = 'https://down-id.img.susercontent.com/file/'

DEFAULT_PROFILE_DIR = Path.home() / '.cache' / 'content-engine' / 'shopee-affiliate-profile'
DEFAULT_TIMEOUT_MS = 25000
DEFAULT_SEARCH_LIMIT = 10
MAX_SEARCH_LIMIT = 30
MAX_SUB_IDS = 5

EXIT_OK = 0
EXIT_ERROR = 1
EXIT_HUMAN_ACTION_REQUIRED = 2

SORT_CHOICES = ('relevance', 'sales', 'commission', 'rating', 'price-asc', 'price-desc')
SHOP_TYPE_CHOICES = ('mall', 'star_plus', 'star', 'regular')

# Portal sort/filter UI labels (Indonesian + English)
PORTAL_SORT_LABELS: dict[str, tuple[str, ...]] = {
    'relevance': ('Relevan', 'Terkait', 'Relevance', 'Recommended'),
    'sales': ('Terlaris', 'Penjualan Tertinggi', 'Top Sales', 'Best Selling', 'Sales'),
    'commission': ('Komisi Tertinggi', 'Komisi Terbesar', 'Top Commission', 'Highest Commission', 'Commission'),
    'price-asc': ('Harga Terendah', 'Price: Low to High'),
    'price-desc': ('Harga Tertinggi', 'Price: High to Low'),
}
XTRA_FILTER_LABELS = (
    'Komisi XTRA',
    'Komisi Xtra',
    'Komisi Ekstra',
    'Commission XTRA',
    'Extra Commission',
)

PORTAL_NAV_LABELS: dict[str, tuple[str, ...]] = {
    '/offer/product_offer': ('Penawaran Produk', 'Product Offer', 'Penawaran'),
    '/offer/custom_link': ('Link Khusus (Custom Link)', 'Link Khusus', 'Tautan Khusus', 'Custom Link'),
}

SEARCH_INPUT_SELECTORS = (
    'input[placeholder*="Cari" i]',
    'input[placeholder*="Search" i]',
    'input[placeholder*="produk" i]',
    'input[placeholder*="product" i]',
    'input[type="search"]',
    '.ant-input-search input',
)
CUSTOM_LINK_TEXTAREA_SELECTORS = (
    'textarea[placeholder*="https" i]',
    'textarea[placeholder*="tautan" i]',
    'textarea[placeholder*="link" i]',
    'textarea[placeholder*="URL" i]',
    'textarea',
)
CUSTOM_LINK_SUBMIT_LABELS = (
    'Buat Link',
    'Dapatkan Tautan',
    'Buat Tautan',
    'Get Link',
    'Generate Link',
    'Confirm',
    'Konfirmasi',
)
SUB_ID_INPUT_SELECTORS = (
    'input[id^="customLink_sub_id"]',
    'input[placeholder*="Sub_id" i]',
    'input[placeholder*="Sub ID" i]',
    'input[id*="sub_id" i]',
    'input[name*="sub_id" i]',
)

PRICE_TOKEN_RE = re.compile(r'\b(?:rp\.?\s*\d[\d.,]*|\d+(?:[.,]\d+)?\s*(?:rb|ribu|k)\b)', re.I)
PRODUCT_URL_I_RE = re.compile(r'-i\.(\d+)\.(\d+)(?:[/?#]|$)')
PRODUCT_URL_PATH_RE = re.compile(r'/product/(\d+)/(\d+)(?:[/?#]|$)')
SHORTLINK_URL_RE = re.compile(r'https://(?:s\.shopee\.co\.id|shp\.ee)/[A-Za-z0-9_~.%-]+')
SUB_ID_CLEAN_RE = re.compile(r'^[A-Za-z0-9_-]{1,64}$')

CAPTCHA_URL_PATTERNS = (
    re.compile(r'/verify(?:/|$|\?)', re.I),
    re.compile(r'captcha', re.I),
    re.compile(r'security[_-]?check', re.I),
    re.compile(r'anti[_-]?fraud', re.I),
    re.compile(r'90309999'),
)
LOGIN_URL_PATTERNS = (
    re.compile(r'/buyer/login', re.I),
    re.compile(r'/account/login', re.I),
    re.compile(r'/signin(?:/|$|\?)', re.I),
    re.compile(r'/login(?:/|$|\?)', re.I),
    re.compile(r'accounts\.shopee\.', re.I),
)
CAPTCHA_TEXT_PATTERNS = (
    re.compile(r'geser\s+untuk\s+verifikasi', re.I),
    re.compile(r'slide\s+to\s+complete\s+the\s+puzzle', re.I),
    re.compile(r'verify\s+you\s+are\s+(?:a\s+)?human', re.I),
    re.compile(r'verify\s+you\s+are\s+not\s+a\s+robot', re.I),
    re.compile(r'bukan\s+robot', re.I),
    re.compile(r'pemeriksaan\s+keamanan', re.I),
    re.compile(r'verifikasi\s+keamanan', re.I),
    re.compile(r'verifikasi\s+puzzle', re.I),
    re.compile(r'security\s+verification', re.I),
    re.compile(r'aktivitas\s+mencurigakan', re.I),
    re.compile(r'traffic\s+error', re.I),
    re.compile(r'\b90309999\b'),
)
OTP_TEXT_PATTERNS = (
    re.compile(r'masukkan\s+kode\s+verifikasi', re.I),
    re.compile(r'enter\s+(?:the\s+)?verification\s+code', re.I),
    re.compile(r'kode\s+otp', re.I),
    re.compile(r'verifikasi\s+whatsapp|verifikasi\s+sms', re.I),
)
LOGIN_TEXT_PATTERNS = (
    re.compile(r'log\s*in\s+dengan\s+qr', re.I),
    re.compile(r'masuk\s+dengan\s+qr', re.I),
    re.compile(r'scan\s+qr\s+code\s+to\s+log\s*in', re.I),
    re.compile(r'belum\s+punya\s+akun\s+shopee', re.I),
    re.compile(r'new\s+to\s+shopee\?', re.I),
)

PRODUCT_JSON_KEY_HINTS = frozenset({
    'item_id', 'itemid', 'productname', 'product_name', 'batch_item_for_item_card_full',
    'offerlink', 'offer_link', 'commissionrate', 'commission_rate',
    'default_commission_rate', 'seller_commission_rate',
})
SHORTLINK_JSON_KEY_HINTS = frozenset({
    'shortlink', 'short_link', 'shorturl', 'short_url', 'offerlink', 'offer_link',
    'customlink', 'custom_link', 'affiliatelink', 'affiliate_link', 'link', 'url',
})

DOM_CARD_EXTRACT_JS = r"""() => {
  const results = [];
  const seen = new Set();
  const links = Array.from(document.querySelectorAll('a[href]'));
  for (const a of links) {
    const href = a.href || '';
    const isProductHref = /shopee\.co\.id\/(?:product\/\d+\/\d+|.*-i\.\d+\.\d+)/i.test(href)
      || /\/offer\/product_offer\/\d+/i.test(href);
    if (!isProductHref) continue;

    let card = a;
    for (let depth = 0; depth < 6 && card.parentElement; depth++) {
      const parent = card.parentElement;
      const text = (parent.innerText || '').trim();
      if (text.length >= 25 && text.length <= 1200) {
        card = parent;
        if (/rp\s*\d/i.test(text) || /%/.test(text)) break;
      } else {
        break;
      }
    }
    const text = (card.innerText || '').trim();
    const img = card.querySelector('img[src]');
    const key = href + '::' + text.slice(0, 80);
    if (seen.has(key)) continue;
    seen.add(key);
    results.push({
      href,
      text,
      title: (a.getAttribute('title') || a.innerText || '').trim(),
      image_url: img ? img.src : '',
    });
    if (results.length >= 60) break;
  }
  return results;
}"""

DOM_PROBE_JS = r"""() => {
  const summarize = (el) => ({
    tag: el.tagName.toLowerCase(),
    type: el.getAttribute('type') || '',
    id: el.id || '',
    name: el.getAttribute('name') || '',
    placeholder: el.getAttribute('placeholder') || '',
    aria_label: el.getAttribute('aria-label') || '',
    text: (el.innerText || el.value || '').trim().slice(0, 80),
    class_hint: (el.className && typeof el.className === 'string') ? el.className.slice(0, 80) : '',
  });
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  return {
    inputs: Array.from(document.querySelectorAll('input')).filter(visible).slice(0, 20).map(summarize),
    textareas: Array.from(document.querySelectorAll('textarea')).filter(visible).slice(0, 10).map(summarize),
    buttons: Array.from(document.querySelectorAll('button, [role="button"]')).filter(visible).slice(0, 30).map(summarize),
    product_link_count: Array.from(document.querySelectorAll('a[href]')).filter(
      (a) => /shopee\.co\.id\/(?:product\/\d+\/\d+|.*-i\.\d+\.\d+)|\/offer\/product_offer\/\d+/i.test(a.href || '')
    ).length,
  };
}"""


class BrowserSetupError(RuntimeError):
    """Raised when Playwright, CDP, or display prerequisites are unavailable."""


class HumanActionRequiredError(RuntimeError):
    """Raised whenever Shopee presents a login, OTP, or CAPTCHA gate.

    Callers must never attempt to bypass or solve the gate automatically; stop
    and let the user resolve it directly in their visible browser window.
    """

    def __init__(self, blocker: str, reason: str, url: str = '', guidance: str = ''):
        super().__init__(reason)
        self.blocker = blocker
        self.reason = reason
        self.url = url
        self.guidance = guidance or default_blocker_guidance(blocker)

    def to_dict(self) -> dict[str, Any]:
        return {
            'status': 'needs_human_action',
            'blocker': self.blocker,
            'url': self.url,
            'message': self.reason,
            'action_required': self.guidance,
        }


@dataclass(frozen=True)
class BrowserConfig:
    cdp_url: str | None = None
    profile_dir: Path = DEFAULT_PROFILE_DIR
    headless: bool = False
    timeout_ms: int = DEFAULT_TIMEOUT_MS
    keep_tab: bool = False

    @property
    def mode(self) -> str:
        return 'cdp' if self.cdp_url else 'profile'


def default_blocker_guidance(blocker: str) -> str:
    if blocker == 'captcha':
        return (
            'Shopee menampilkan verifikasi/CAPTCHA. Selesaikan langsung di jendela Chrome '
            'kamu (jangan auto-bypass), lalu jalankan ulang perintah ini.'
        )
    if blocker == 'verification':
        return (
            'Shopee meminta verifikasi tambahan (OTP/kode keamanan). Selesaikan langsung di '
            'jendela browser kamu, lalu jalankan ulang perintah ini.'
        )
    return (
        'Sesi Shopee Affiliate belum login atau sudah kedaluwarsa. Login ke '
        'https://affiliate.shopee.co.id di Chrome kamu (atau jalankan `affiliate.py browser-login` '
        'untuk mode profil lokal), lalu ulangi perintah ini.'
    )


def has_gui_display() -> bool:
    if sys.platform in ('win32', 'darwin'):
        return True
    return bool(os.environ.get('DISPLAY') or os.environ.get('WAYLAND_DISPLAY'))


def resolve_browser_config(
    *,
    root: Path | None = None,
    cdp_url: str | None = None,
    profile_dir: str | Path | None = None,
    headless: bool | None = None,
    timeout_ms: int = DEFAULT_TIMEOUT_MS,
    keep_tab: bool = False,
) -> BrowserConfig:
    """Resolve browser connection config: explicit CLI flags override Doppler/.env defaults."""
    base = find_project_root(root)
    env_vals = read_env(base)

    resolved_cdp = (cdp_url or '').strip()
    if not resolved_cdp:
        env_cdp = env_vals.get('SHOPEE_BROWSER_CDP_URL', '').strip()
        if env_cdp and not env_cdp.lower().startswith('your-'):
            resolved_cdp = env_cdp

    raw_profile = str(profile_dir).strip() if profile_dir is not None else ''
    if not raw_profile:
        raw_profile = env_vals.get('SHOPEE_BROWSER_PROFILE_DIR', '').strip()
    resolved_profile = Path(raw_profile).expanduser() if raw_profile else DEFAULT_PROFILE_DIR

    # If user explicitly specifies --profile-dir without --cdp-url, honor profile mode
    if profile_dir is not None and not (cdp_url or '').strip():
        resolved_cdp = ''

    resolved_headless = bool(headless) if headless is not None else False
    return BrowserConfig(
        cdp_url=resolved_cdp or None,
        profile_dir=resolved_profile,
        headless=resolved_headless,
        timeout_ms=max(3000, int(timeout_ms)),
        keep_tab=keep_tab,
    )


def detect_blocker(
    url: str,
    *,
    title: str = '',
    body_text: str = '',
    status_code: int | None = None,
) -> dict[str, str] | None:
    """Detect Shopee login, OTP, or CAPTCHA/verification gates without bypassing them."""
    clean_url = (url or '').strip()
    combined_text = f'{title or ""}\n{(body_text or "")[:6000]}'

    if status_code in (403, 429):
        return {
            'blocker': 'captcha',
            'reason': f'Shopee returned HTTP {status_code} on {clean_url}',
            'guidance': default_blocker_guidance('captcha'),
        }

    for pattern in CAPTCHA_URL_PATTERNS:
        if pattern.search(clean_url):
            return {
                'blocker': 'captcha',
                'reason': f'Shopee verification/CAPTCHA gate detected at {clean_url}',
                'guidance': default_blocker_guidance('captcha'),
            }

    for pattern in LOGIN_URL_PATTERNS:
        if pattern.search(clean_url):
            return {
                'blocker': 'login',
                'reason': f'Shopee redirected to login page ({clean_url})',
                'guidance': default_blocker_guidance('login'),
            }

    for pattern in CAPTCHA_TEXT_PATTERNS:
        if pattern.search(combined_text):
            return {
                'blocker': 'captcha',
                'reason': f'Shopee verification/CAPTCHA prompt detected on page ({pattern.pattern})',
                'guidance': default_blocker_guidance('captcha'),
            }

    for pattern in OTP_TEXT_PATTERNS:
        if pattern.search(combined_text):
            return {
                'blocker': 'verification',
                'reason': 'Shopee OTP / security verification prompt detected on page',
                'guidance': default_blocker_guidance('verification'),
            }

    for pattern in LOGIN_TEXT_PATTERNS:
        if pattern.search(combined_text):
            return {
                'blocker': 'login',
                'reason': 'Shopee login prompt detected on page',
                'guidance': default_blocker_guidance('login'),
            }

    return None


def parse_shopee_product_ids(url: str) -> tuple[str | None, str | None]:
    """Extract (shop_id, item_id) from a standard shopee.co.id product URL."""
    if not isinstance(url, str):
        return None, None
    for regex in (PRODUCT_URL_I_RE, PRODUCT_URL_PATH_RE):
        match = regex.search(url.strip())
        if match:
            return match.group(1), match.group(2)
    return None, None


def canonical_product_url(shop_id: str | int | None, item_id: str | int | None) -> str:
    if shop_id and item_id:
        return f'https://shopee.co.id/product/{shop_id}/{item_id}'
    return ''


def clean_product_name(name: str) -> str:
    """Remove rupiah price fragments so product titles pass AFFILIATE.json validation."""
    if not isinstance(name, str):
        return ''
    cleaned = PRICE_TOKEN_RE.sub('', name)
    cleaned = re.sub(r'\s{2,}', ' ', cleaned)
    cleaned = re.sub(r'\s+([,./)])', r'\1', cleaned)
    cleaned = cleaned.strip(' -|/,')
    return cleaned


def normalize_price_idr(value: Any, *, scaled_1e5: bool = False) -> int | None:
    """Normalize Shopee IDR price from int/float/1e5-scaled integer/Rp-formatted string."""
    if value is None or isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        num = float(value)
        if num <= 0:
            return None
        if scaled_1e5:
            return int(round(num / 100000.0))
        if isinstance(value, int) and value >= 10_000_000 and value % 100000 == 0:
            return value // 100000
        return int(round(num))

    if isinstance(value, str):
        text = value.strip()
        if not text:
            return None
        # Handle "Rp45.000", "Rp 125.000", "45.000"
        if re.search(r'rp', text, re.I) or re.match(r'^\d{1,3}(?:\.\d{3})+$', text):
            digits = re.sub(r'[^\d]', '', text)
            return int(digits) if digits else None
        # Handle decimal strings like "45000.00" or "45000"
        cleaned = re.sub(r'[^\d.]', '', text.replace(',', '.'))
        if not cleaned or cleaned.count('.') > 1:
            digits = re.sub(r'[^\d]', '', text)
            return int(digits) if digits else None
        try:
            num = float(cleaned)
        except ValueError:
            return None
        if num <= 0:
            return None
        if scaled_1e5:
            return int(round(num / 100000.0))
        if num >= 10_000_000 and int(num) % 100000 == 0 and '.' not in cleaned:
            return int(num) // 100000
        return int(round(num))
    return None


def normalize_commission_pct(value: Any) -> float | None:
    """Normalize commission rate to percentage points (e.g. 12.5 for 12.5%)."""
    if value is None or isinstance(value, bool):
        return None
    if isinstance(value, str):
        text = value.strip()
        if not text:
            return None
        has_percent = '%' in text
        match = re.search(r'\d+(?:[.,]\d+)?', text)
        if not match:
            return None
        num = float(match.group(0).replace(',', '.'))
        if has_percent:
            return round(num, 2)
    elif isinstance(value, (int, float)):
        num = float(value)
    else:
        return None

    if num < 0:
        return None
    if num == 0:
        return 0.0
    if 0 < num < 1.0:
        return round(num * 100.0, 2)
    if 1.0 <= num <= 100.0:
        return round(num, 2)
    # Internal Shopee v3 API often uses 1e5 scale (100000 == 100%, so 12500 == 12.5%)
    if num <= 100000:
        return round(num / 1000.0, 2)
    return round(num / 100000.0, 2)


def normalize_sales(value: Any) -> int | None:
    """Parse sales counts from ints or Indonesian/English display labels ('4,2RB terjual')."""
    if value is None or isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        return max(0, int(round(value)))
    if not isinstance(value, str):
        return None
    text = value.strip().lower()
    if not text:
        return None
    match = re.search(r'(\d+(?:[.,]\d+)?)\s*(rb|ribu|k|jt|juta|m)?\+?', text)
    if not match:
        return None
    raw_num, unit = match.group(1), match.group(2)
    if unit:
        num = float(raw_num.replace(',', '.'))
        mult = 1_000_000 if unit in ('jt', 'juta', 'm') else 1_000
        return int(round(num * mult))
    # Plain number: handle "1.200" vs "1200"
    if re.match(r'^\d{1,3}(?:\.\d{3})+$', raw_num):
        return int(raw_num.replace('.', ''))
    return int(round(float(raw_num.replace(',', '.'))))


def normalize_rating(value: Any) -> float | None:
    if value is None or isinstance(value, bool):
        return None
    if isinstance(value, dict):
        value = value.get('rating_star') or value.get('ratingStar') or value.get('score')
    if isinstance(value, (int, float)):
        num = float(value)
    elif isinstance(value, str):
        match = re.search(r'\d+(?:[.,]\d+)?', value)
        if not match:
            return None
        num = float(match.group(0).replace(',', '.'))
    else:
        return None
    if 0.0 <= num <= 5.0:
        return round(num, 2)
    return None


def normalize_shop_type(record: dict[str, Any]) -> str:
    """Map Shopee shop metadata/badges to mall | star_plus | star | regular."""
    card = record.get('batch_item_for_item_card_full')
    sources = [record] + ([card] if isinstance(card, dict) else [])

    for src in sources:
        if src.get('is_official_shop') or src.get('isOfficialShop'):
            return 'mall'
        if src.get('is_preferred_plus_seller') or src.get('isPreferredPlusSeller'):
            return 'star_plus'
        if src.get('shopee_verified') or src.get('shopeeVerified'):
            return 'star'

        shop_type = src.get('shopType', src.get('shop_type'))
        values = shop_type if isinstance(shop_type, list) else [shop_type]
        for val in values:
            if val in (1, '1', 'mall', 'MALL', 'Shopee Mall'):
                return 'mall'
            if val in (4, '4', 'star_plus', 'star+', 'STAR_PLUS', 'Star+'):
                return 'star_plus'
            if val in (2, '2', 'star', 'STAR', 'Star'):
                return 'star'
    return 'regular'


def normalize_image_url(value: Any) -> str:
    if not isinstance(value, str):
        return ''
    cleaned = value.strip()
    if not cleaned:
        return ''
    if cleaned.startswith(('https://', 'http://')):
        return cleaned
    if re.match(r'^[A-Za-z0-9._-]+$', cleaned):
        return f'{IMAGE_CDN_BASE}{cleaned}'
    return ''


def _first_present_with_flag(
    sources: list[tuple[dict[str, Any], bool]],
    keys: tuple[str, ...],
) -> tuple[Any, bool]:
    for src, is_scaled in sources:
        for key in keys:
            val = src.get(key)
            if val is not None and val != '':
                return val, is_scaled
    return None, False


def _first_present(sources: list[dict[str, Any]], keys: tuple[str, ...]) -> Any:
    for src in sources:
        for key in keys:
            val = src.get(key)
            if val is not None and val != '':
                return val
    return None


def normalize_product_record(raw: dict[str, Any], *, source: str = 'network_json') -> dict[str, Any] | None:
    """Normalize a raw Shopee Affiliate portal product dict into a consistent schema."""
    if not isinstance(raw, dict):
        return None
    card = raw.get('batch_item_for_item_card_full')
    if not isinstance(card, dict):
        card = raw.get('item_card_full') if isinstance(raw.get('item_card_full'), dict) else None
    item_basic = raw.get('item_basic') if isinstance(raw.get('item_basic'), dict) else None

    sources: list[dict[str, Any]] = [raw]
    flagged_sources: list[tuple[dict[str, Any], bool]] = [(raw, False)]
    if card:
        sources.append(card)
        flagged_sources.append((card, True))
    if item_basic:
        sources.append(item_basic)
        flagged_sources.append((item_basic, True))

    raw_product_url = _first_present(sources, ('productLink', 'product_link', 'item_url', 'url'))
    raw_offer_url = _first_present(sources, ('offerLink', 'offer_link', 'shortLink', 'short_link', 'custom_link'))
    raw_long_url = _first_present(sources, ('long_link', 'longLink'))

    item_id = _first_present(sources, ('itemId', 'item_id', 'itemid'))
    shop_id = _first_present(sources, ('shopId', 'shop_id', 'shopid'))
    if (not shop_id or not item_id) and isinstance(raw_product_url, str):
        url_shop, url_item = parse_shopee_product_ids(raw_product_url)
        shop_id = shop_id or url_shop
        item_id = item_id or url_item

    name = _first_present(sources, ('productName', 'product_name', 'name', 'title'))
    if not isinstance(name, str) or not name.strip():
        return None
    if not item_id and not raw_product_url and not raw_offer_url:
        return None

    raw_pmin, pmin_scaled = _first_present_with_flag(
        flagged_sources, ('priceMin', 'price_min', 'price', 'price_min_before_discount')
    )
    raw_pmax, pmax_scaled = _first_present_with_flag(
        flagged_sources, ('priceMax', 'price_max', 'price')
    )
    price_min = normalize_price_idr(raw_pmin, scaled_1e5=pmin_scaled)
    price_max = normalize_price_idr(raw_pmax, scaled_1e5=pmax_scaled)
    if price_min is not None and price_max is None:
        price_max = price_min

    # Commission fields differ slightly between GraphQL productOfferV2 and portal v3 API:
    # - GraphQL provides commissionRate (total), shopeeCommissionRate (base), sellerCommissionRate (extra).
    # - Portal v3 provides default_commission_rate (already total = base + seller extra),
    #   seller_commission_rate (seller extra), and max_commission_rate (0% unless tiered campaign applies).
    gql_total_comm = normalize_commission_pct(
        _first_present(sources, ('commissionRate', 'commission_rate', 'total_commission_rate'))
    )
    default_v3_comm = normalize_commission_pct(
        _first_present(sources, ('default_commission_rate', 'defaultCommissionRate'))
    )
    max_v3_comm = normalize_commission_pct(
        _first_present(sources, ('max_commission_rate', 'maxCommissionRate'))
    )
    explicit_shopee_comm = normalize_commission_pct(
        _first_present(sources, ('shopeeCommissionRate', 'shopee_commission_rate'))
    )
    seller_comm = normalize_commission_pct(
        _first_present(sources, ('sellerCommissionRate', 'seller_commission_rate', 'extra_commission_rate'))
    )

    if gql_total_comm is not None and gql_total_comm > 0:
        total_comm = gql_total_comm
        shopee_comm = explicit_shopee_comm
    elif default_v3_comm is not None:
        total_comm = max(default_v3_comm, max_v3_comm or 0.0)
        if explicit_shopee_comm is not None:
            shopee_comm = explicit_shopee_comm
        elif seller_comm is not None and total_comm >= seller_comm:
            shopee_comm = round(total_comm - seller_comm, 2)
        else:
            shopee_comm = total_comm
    else:
        shopee_comm = explicit_shopee_comm
        candidates = [c for c in (max_v3_comm, gql_total_comm) if c is not None and c > 0]
        if candidates:
            total_comm = max(candidates)
        elif shopee_comm is not None or seller_comm is not None:
            total_comm = round((shopee_comm or 0.0) + (seller_comm or 0.0), 2)
        else:
            total_comm = gql_total_comm

    raw_xtra = _first_present(sources, ('isAMSAOffer', 'is_amsa_offer', 'is_extra_commission', 'has_seller_commission'))
    is_xtra = bool(raw_xtra) or (seller_comm is not None and seller_comm > 0)

    raw_comm_idr, comm_scaled = _first_present_with_flag(
        flagged_sources, ('commission', 'max_commission', 'default_commission')
    )
    comm_idr = normalize_price_idr(raw_comm_idr, scaled_1e5=comm_scaled)
    if (comm_idr is None or comm_idr == 0) and price_min is not None and total_comm is not None and total_comm > 0:
        comm_idr = int(round(price_min * (total_comm / 100.0)))

    sales = normalize_sales(
        _first_present(sources, ('sales', 'historical_sold', 'sold', 'global_sold_count', 'monthly_sales'))
    )
    rating = normalize_rating(
        _first_present(sources, ('ratingStar', 'rating_star', 'item_rating', 'rating'))
    )
    shop_name = _first_present(sources, ('shopName', 'shop_name')) or ''
    image_val = _first_present(sources, ('imageUrl', 'image_url', 'image'))
    if not image_val:
        images = _first_present(sources, ('images',))
        if isinstance(images, list) and images:
            image_val = images[0]

    product_url = (
        str(raw_product_url).strip()
        if isinstance(raw_product_url, str) and raw_product_url.strip().startswith('https://')
        else canonical_product_url(shop_id, item_id)
    )
    offer_url = (
        str(raw_offer_url).strip()
        if isinstance(raw_offer_url, str) and raw_offer_url.strip().startswith('https://')
        else ''
    )

    return {
        'item_id': str(item_id) if item_id is not None else '',
        'shop_id': str(shop_id) if shop_id is not None else '',
        'name': name.strip(),
        'clean_name': clean_product_name(name),
        'price_min_idr': price_min,
        'price_max_idr': price_max,
        'commission_rate_pct': total_comm,
        'shopee_commission_rate_pct': shopee_comm,
        'seller_commission_rate_pct': seller_comm,
        'is_xtra_commission': is_xtra,
        'commission_idr': comm_idr,
        'sales': sales,
        'rating': rating,
        'shop_name': str(shop_name).strip(),
        'shop_type': normalize_shop_type(raw),
        'image_url': normalize_image_url(image_val),
        'product_url': product_url,
        'offer_url': offer_url,
        'affiliate_long_url': (
            str(raw_long_url).strip()
            if isinstance(raw_long_url, str) and raw_long_url.strip().startswith('https://')
            else ''
        ),
        'source': source,
    }


def extract_products_from_payload(payload: Any, *, source: str = 'network_json') -> list[dict[str, Any]]:
    """Recursively locate and normalize Shopee product offer arrays inside any JSON payload."""
    found: list[dict[str, Any]] = []
    seen_keys: set[str] = set()

    def walk(node: Any, depth: int = 0) -> None:
        if depth > 12:
            return
        if isinstance(node, list):
            for entry in node:
                if isinstance(entry, dict):
                    lower_keys = {k.lower() for k in entry.keys()}
                    if lower_keys & PRODUCT_JSON_KEY_HINTS:
                        normalized = normalize_product_record(entry, source=source)
                        if normalized:
                            dedup = (
                                f"{normalized['shop_id']}:{normalized['item_id']}"
                                if normalized['item_id']
                                else normalized['product_url'] or normalized['name'].lower()
                            )
                            if dedup not in seen_keys:
                                seen_keys.add(dedup)
                                found.append(normalized)
                            continue
                walk(entry, depth + 1)
        elif isinstance(node, dict):
            for val in node.values():
                if isinstance(val, (dict, list)):
                    walk(val, depth + 1)

    walk(payload)
    return found


def extract_products_from_dom_cards(cards: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Fallback extractor that parses rendered product card text & hrefs from the portal DOM."""
    items: list[dict[str, Any]] = []
    seen: set[str] = set()
    for card in cards:
        if not isinstance(card, dict):
            continue
        href = str(card.get('href') or '').strip()
        text = str(card.get('text') or '').strip()
        title = str(card.get('title') or '').strip()
        lines = [ln.strip() for ln in text.splitlines() if ln.strip()]

        if not title:
            for ln in lines:
                if (
                    len(ln) >= 6
                    and not re.match(r'^rp\s*\d', ln, re.I)
                    and not re.match(r'^\d+(?:[.,]\d+)?%$', ln)
                    and not re.search(r'dapatkan\s+tautan|get\s+link|komisi\s+xtra', ln, re.I)
                ):
                    title = ln
                    break
        if not title:
            continue

        shop_id, item_id = parse_shopee_product_ids(href)
        if not item_id:
            offer_match = re.search(r'/offer/product_offer/(\d+)', href)
            if offer_match:
                item_id = offer_match.group(1)

        price_match = re.search(r'rp\.?\s*([\d.]+)', text, re.I)
        price_idr = normalize_price_idr(price_match.group(0)) if price_match else None

        comm_match = re.search(r'(\d+(?:[.,]\d+)?)\s*%', text)
        comm_pct = normalize_commission_pct(comm_match.group(0)) if comm_match else None

        sales_match = re.search(
            r'(\d+(?:[.,]\d+)?\s*(?:rb|ribu|k|jt|juta|m)?\+?)\s*(?:terjual|sold)',
            text,
            re.I,
        )
        sales = normalize_sales(sales_match.group(1)) if sales_match else None

        rating_match = re.search(
            r'\b([1-4][.,]\d|5[.,]0)(?!\s*(?:rb|ribu|k|jt|juta|m|cm|mm|l|liter|ml|kg|g|gram|w|watt|v|volt|a|amp|inch|%))\b',
            text,
            re.I,
        )
        rating = float(rating_match.group(1).replace(',', '.')) if rating_match else None

        shop_type = 'regular'
        if re.search(r'\bmall\b', text, re.I):
            shop_type = 'mall'
        elif re.search(r'\bstar\+', text, re.I):
            shop_type = 'star_plus'
        elif re.search(r'\bstar\b', text, re.I):
            shop_type = 'star'

        is_xtra = bool(re.search(r'komisi\s*(?:xtra|ekstra)|commission\s*xtra|extra\s*commission', text, re.I))
        product_url = canonical_product_url(shop_id, item_id) or (href if 'shopee.co.id' in href else '')
        dedup = f'{shop_id}:{item_id}' if item_id else title.lower()
        if dedup in seen:
            continue
        seen.add(dedup)

        items.append({
            'item_id': item_id or '',
            'shop_id': shop_id or '',
            'name': title,
            'clean_name': clean_product_name(title),
            'price_min_idr': price_idr,
            'price_max_idr': price_idr,
            'commission_rate_pct': comm_pct,
            'shopee_commission_rate_pct': None,
            'seller_commission_rate_pct': None,
            'is_xtra_commission': is_xtra,
            'commission_idr': (
                int(round(price_idr * (comm_pct / 100.0)))
                if price_idr is not None and comm_pct is not None
                else None
            ),
            'sales': sales,
            'rating': rating,
            'shop_name': '',
            'shop_type': shop_type,
            'image_url': normalize_image_url(card.get('image_url') or ''),
            'product_url': product_url,
            'offer_url': '',
            'source': 'dom_fallback',
        })
    return items


def extract_shortlink_from_payload(payload: Any) -> str | None:
    """Recursively find a valid Shopee affiliate shortlink (`s.shopee.co.id` / `shp.ee`) in JSON."""
    if isinstance(payload, str):
        match = SHORTLINK_URL_RE.search(payload)
        return match.group(0) if match else None
    if isinstance(payload, list):
        for item in payload:
            found = extract_shortlink_from_payload(item)
            if found:
                return found
        return None
    if isinstance(payload, dict):
        # Prioritize explicit shortlink keys first
        for key, val in payload.items():
            if key.lower() in SHORTLINK_JSON_KEY_HINTS and isinstance(val, str):
                match = SHORTLINK_URL_RE.search(val)
                if match:
                    return match.group(0)
        for val in payload.values():
            found = extract_shortlink_from_payload(val)
            if found:
                return found
    return None


def extract_shortlink_from_text(text: str) -> str | None:
    if not isinstance(text, str):
        return None
    match = SHORTLINK_URL_RE.search(text)
    return match.group(0).rstrip('.,;:!?)') if match else None


def filter_and_rank_products(
    products: list[dict[str, Any]],
    *,
    sort_by: str = 'relevance',
    limit: int = DEFAULT_SEARCH_LIMIT,
    min_rating: float | None = None,
    min_sales: int | None = None,
    min_price_idr: int | None = None,
    max_price_idr: int | None = None,
    min_commission_pct: float | None = None,
    xtra_only: bool = False,
    shop_types: list[str] | None = None,
) -> list[dict[str, Any]]:
    """Filter and sort normalized products deterministically on the client side."""
    allowed_shops = {s.lower().strip() for s in (shop_types or []) if s and s.strip()}
    filtered: list[tuple[int, dict[str, Any]]] = []

    for idx, item in enumerate(products):
        if min_rating is not None:
            rating = item.get('rating')
            if rating is None or float(rating) < min_rating:
                continue
        if min_sales is not None:
            sales = item.get('sales')
            if sales is None or int(sales) < min_sales:
                continue
        if min_price_idr is not None:
            price = item.get('price_min_idr')
            if price is None or int(price) < min_price_idr:
                continue
        if max_price_idr is not None:
            price = item.get('price_min_idr')
            if price is None or int(price) > max_price_idr:
                continue
        if min_commission_pct is not None:
            comm = item.get('commission_rate_pct')
            if comm is None or float(comm) < min_commission_pct:
                continue
        if xtra_only and not item.get('is_xtra_commission'):
            continue
        if allowed_shops and str(item.get('shop_type') or '').lower() not in allowed_shops:
            continue
        filtered.append((idx, item))

    if sort_by == 'sales':
        filtered.sort(key=lambda pair: (-(pair[1].get('sales') or -1), pair[0]))
    elif sort_by == 'commission':
        filtered.sort(
            key=lambda pair: (
                -(pair[1].get('commission_rate_pct') or -1.0),
                -(pair[1].get('sales') or -1),
                pair[0],
            )
        )
    elif sort_by == 'rating':
        filtered.sort(
            key=lambda pair: (
                -(pair[1].get('rating') or -1.0),
                -(pair[1].get('sales') or -1),
                pair[0],
            )
        )
    elif sort_by == 'price-asc':
        filtered.sort(
            key=lambda pair: (
                pair[1].get('price_min_idr') is None,
                pair[1].get('price_min_idr') or 0,
                pair[0],
            )
        )
    elif sort_by == 'price-desc':
        filtered.sort(
            key=lambda pair: (
                pair[1].get('price_min_idr') is None,
                -(pair[1].get('price_min_idr') or 0),
                pair[0],
            )
        )
    # 'relevance' preserves portal ordering

    capped_limit = max(1, min(int(limit), MAX_SEARCH_LIMIT))
    return [item for _, item in filtered[:capped_limit]]


def sanitize_sub_ids(sub_ids: list[str] | None) -> list[str]:
    """Sanitize Sub_id tags to Shopee Indonesia's strict alphanumeric-only format (a-zA-Z0-9)."""
    cleaned: list[str] = []
    for raw in sub_ids or []:
        tokens = [tok for tok in re.split(r'[^A-Za-z0-9]+', str(raw).strip()) if tok]
        if not tokens:
            continue
        # Preserve already-alphanumeric single tokens; camelCase hyphen/space-separated slugs
        # (matches Shopee's own examples: "SepatuOlahraga", "InstagramFeed").
        if len(tokens) == 1:
            val = tokens[0][:64]
        else:
            val = (tokens[0] + ''.join(t[:1].upper() + t[1:] for t in tokens[1:]))[:64]
        if val:
            cleaned.append(val)
    if len(cleaned) > MAX_SUB_IDS:
        raise ValueError(f'At most {MAX_SUB_IDS} --sub-id values are allowed (got {len(cleaned)})')
    return cleaned


def _import_playwright():
    try:
        from playwright.sync_api import sync_playwright  # type: ignore[import-not-found]
        return sync_playwright
    except ModuleNotFoundError as exc:
        venv_hint = Path.home() / 'apps' / 'content-engine' / '.venv' / 'bin' / 'python'
        hint = (
            f'Playwright is not installed in this Python interpreter ({sys.executable}). '
            + (
                f'Run with {venv_hint} or install via `pip install playwright`.'
                if venv_hint.exists()
                else 'Install via `pip install playwright && playwright install chromium`.'
            )
        )
        raise BrowserSetupError(hint) from exc


@contextmanager
def open_portal_page(
    config: BrowserConfig,
    *,
    reuse_existing_tab: bool = True,
    preferred_path: str | None = None,
) -> Iterator[Any]:
    """Open a Playwright page on either an existing CDP Chrome or a persistent profile."""
    if config.mode == 'profile' and not config.headless and not has_gui_display():
        raise BrowserSetupError(
            'No GUI display detected (DISPLAY/WAYLAND_DISPLAY unset) for headed local profile mode. '
            'Either connect to your desktop Chrome via `--cdp-url http://127.0.0.1:9222` '
            '(with SSH reverse tunnel `ssh -R 9222:127.0.0.1:9222` if remote), '
            'or run on a machine with a GUI / pass `--headless` after logging in.'
        )

    sync_playwright = _import_playwright()
    with sync_playwright() as p:
        if config.cdp_url:
            try:
                browser = p.chromium.connect_over_cdp(config.cdp_url, timeout=config.timeout_ms)
            except Exception as exc:
                raise BrowserSetupError(
                    f'Cannot connect to Chrome CDP at {config.cdp_url}: {exc}. '
                    'Start Chrome with `--remote-debugging-port=9222` (and forward port 9222 if remote).'
                ) from None

            context = browser.contexts[0] if browser.contexts else browser.new_context()
            page = None
            created_page = False
            if reuse_existing_tab:
                # 1. Exact preferred portal path match (avoids any page.goto() reload!)
                if preferred_path:
                    want = preferred_path.rstrip('/')
                    for existing in context.pages:
                        ex_url = existing.url or ''
                        if ex_url.startswith(PORTAL_ORIGIN):
                            ex_path = urllib.parse.urlparse(ex_url).path.rstrip('/')
                            if ex_path == want:
                                page = existing
                                break
                    # 1b. Prefix match (e.g. /offer/product_offer/<id> when looking for /offer/product_offer)
                    if page is None:
                        for existing in context.pages:
                            ex_url = existing.url or ''
                            if ex_url.startswith(PORTAL_ORIGIN):
                                ex_path = urllib.parse.urlparse(ex_url).path.rstrip('/')
                                if ex_path.startswith(want + '/'):
                                    page = existing
                                    break
                # 2. Any open affiliate.shopee.co.id tab
                if page is None:
                    for existing in context.pages:
                        if (existing.url or '').startswith(PORTAL_ORIGIN):
                            page = existing
                            break
            if page is None:
                page = context.new_page()
                created_page = True
            page.set_default_timeout(config.timeout_ms)
            try:
                page.bring_to_front()
            except Exception:
                pass
            human_action_hit = False
            try:
                yield page
            except HumanActionRequiredError:
                human_action_hit = True
                raise
            finally:
                # Leave tab open if the user needs to complete login/CAPTCHA directly in Chrome.
                if created_page and not config.keep_tab and not human_action_hit:
                    try:
                        page.close()
                    except Exception:
                        pass
                # Never close the user's running Chrome browser in CDP mode.
        else:
            config.profile_dir.mkdir(parents=True, exist_ok=True)
            context = p.chromium.launch_persistent_context(
                user_data_dir=str(config.profile_dir),
                headless=config.headless,
                viewport={'width': 1366, 'height': 900},
            )
            page = context.pages[0] if context.pages else context.new_page()
            page.set_default_timeout(config.timeout_ms)
            try:
                yield page
            finally:
                try:
                    context.close()
                except Exception:
                    pass


def _assert_no_blocker(page: Any, *, status_code: int | None = None) -> None:
    url = page.url or ''
    try:
        title = page.title()
    except Exception:
        title = ''
    try:
        body_text = page.evaluate('() => document.body ? document.body.innerText.slice(0, 6000) : ""')
    except Exception:
        body_text = ''
    hit = detect_blocker(url, title=title, body_text=body_text, status_code=status_code)
    if hit:
        raise HumanActionRequiredError(
            blocker=hit['blocker'],
            reason=hit['reason'],
            url=url,
            guidance=hit['guidance'],
        )


def _safe_goto(page: Any, target_url: str, *, timeout_ms: int) -> None:
    parsed = urllib.parse.urlparse(target_url)
    if parsed.scheme != 'https' or (parsed.hostname or '').lower() not in ALLOWED_PORTAL_HOSTS:
        raise ValueError(f'Refusing to navigate outside Shopee Affiliate portal: {target_url!r}')
    resp = page.goto(target_url, wait_until='domcontentloaded', timeout=timeout_ms)
    status = resp.status if resp is not None else None
    try:
        page.wait_for_load_state('networkidle', timeout=min(6000, timeout_ms))
    except Exception:
        pass
    _assert_no_blocker(page, status_code=status)


def _ensure_portal_path(page: Any, target_url: str, *, timeout_ms: int) -> None:
    """Ensure the active portal tab is on target_url, preferring SPA navigation over full reload."""
    current = (page.url or '').split('?')[0].rstrip('/')
    target_clean = target_url.split('?')[0].rstrip('/')
    if current == target_clean:
        _assert_no_blocker(page)
        return
    # Prefer in-app SPA navigation link if already on the affiliate portal
    target_path = urllib.parse.urlparse(target_url).path.rstrip('/')
    if (page.url or '').startswith(PORTAL_ORIGIN) and target_path:
        clicked_nav = False
        for sel in (f'a[href="{target_path}"]', f'a[href$="{target_path}"]', f'a[href*="{target_path}"]'):
            try:
                nav_link = page.locator(sel).first
                if nav_link.is_visible():
                    nav_link.click(timeout=3000)
                    clicked_nav = True
                    break
            except Exception:
                continue
        if not clicked_nav and target_path in PORTAL_NAV_LABELS:
            clicked_nav = _try_click_label(page, PORTAL_NAV_LABELS[target_path])
        if clicked_nav:
            deadline = time.monotonic() + min(6.0, timeout_ms / 1000.0)
            while time.monotonic() < deadline:
                if (page.url or '').split('?')[0].rstrip('/') == target_clean:
                    time.sleep(0.8)
                    _assert_no_blocker(page)
                    return
                time.sleep(0.25)
    _safe_goto(page, target_url, timeout_ms=timeout_ms)


def _find_first_visible(page: Any, selectors: tuple[str, ...]):
    # Fast path: single combined CSS query reduces CDP round-trips over remote tunnels
    combined = ', '.join(selectors)
    try:
        loc = page.locator(combined)
        count = loc.count()
        for idx in range(min(count, 6)):
            cand = loc.nth(idx)
            if cand.is_visible():
                return cand
    except Exception:
        pass
    for sel in selectors:
        try:
            locator = page.locator(sel)
            count = locator.count()
            for idx in range(min(count, 4)):
                cand = locator.nth(idx)
                if cand.is_visible():
                    return cand
        except Exception:
            continue
    return None


def _try_click_label(page: Any, labels: tuple[str, ...]) -> bool:
    """Click the first visible button/tab/link/checkbox matching any label in one CDP round-trip."""
    lowered = [lbl.strip().lower() for lbl in labels if lbl and lbl.strip()]
    if not lowered:
        return False
    try:
        clicked = page.evaluate(
            """(targets) => {
              const isVisible = (el) => {
                const r = el.getBoundingClientRect();
                if (r.width <= 0 || r.height <= 0) return false;
                const s = window.getComputedStyle(el);
                return s.visibility !== 'hidden' && s.display !== 'none';
              };
              const candidates = Array.from(
                document.querySelectorAll('button, a, [role="button"], [role="tab"], label, .ant-tabs-tab, .ant-menu-item')
              ).filter(isVisible);
              for (const want of targets) {
                const exact = candidates.find((el) => (el.innerText || '').trim().toLowerCase() === want);
                if (exact) {
                  exact.click();
                  return true;
                }
              }
              for (const want of targets) {
                const partial = candidates.find((el) => (el.innerText || '').trim().toLowerCase().includes(want));
                if (partial) {
                  partial.click();
                  return true;
                }
              }
              return false;
            }""",
            lowered,
        )
        return bool(clicked)
    except Exception:
        return False


def _attach_json_observer(page: Any) -> list[dict[str, Any]]:
    """Observe JSON responses loaded by `affiliate.shopee.co.id` in the active tab."""
    captured: list[dict[str, Any]] = []

    def on_response(response: Any) -> None:
        try:
            url = response.url or ''
            parsed = urllib.parse.urlparse(url)
            if (parsed.hostname or '').lower() not in ALLOWED_PORTAL_HOSTS:
                return
            ctype = (response.headers or {}).get('content-type', '').lower()
            if 'json' not in ctype and '/api/' not in parsed.path and 'graphql' not in parsed.path.lower():
                return
            if response.status >= 400:
                return
            data = response.json()
            captured.append({
                'url_path': parsed.path,
                'method': response.request.method if response.request else 'GET',
                'status': response.status,
                'data': data,
                'ts': time.monotonic(),
            })
        except Exception:
            return

    page.on('response', on_response)
    return captured


def _download_product_images(
    products: list[dict[str, Any]],
    dest_dir: Path,
    *,
    timeout: int = 15,
) -> None:
    dest_dir.mkdir(parents=True, exist_ok=True)
    for idx, item in enumerate(products):
        img_url = item.get('image_url') or ''
        if not img_url.startswith('https://'):
            continue
        stem = item.get('item_id') or f'item-{idx + 1}'
        suffix = Path(urllib.parse.urlparse(img_url).path).suffix.lower()
        if suffix not in ('.jpg', '.jpeg', '.png', '.webp'):
            suffix = '.jpg'
        out_path = dest_dir / f'{stem}{suffix}'
        req = urllib.request.Request(img_url, headers={'User-Agent': 'content-engine/1.0'})
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                out_path.write_bytes(resp.read())
            item['local_image_path'] = str(out_path.resolve())
        except Exception as exc:
            item['image_download_error'] = str(exc)


def check_browser_status(config: BrowserConfig, *, navigate: bool = True) -> dict[str, Any]:
    """Verify browser connectivity and whether the Shopee Affiliate portal session is logged in."""
    with open_portal_page(config, reuse_existing_tab=True, preferred_path='/offer/product_offer') as page:
        if navigate:
            _ensure_portal_path(page, PRODUCT_OFFER_URL, timeout_ms=config.timeout_ms)
        elif not (page.url or '').startswith(PORTAL_ORIGIN):
            _safe_goto(page, PRODUCT_OFFER_URL, timeout_ms=config.timeout_ms)
        else:
            _assert_no_blocker(page)
        return {
            'status': 'ok',
            'logged_in': True,
            'connection_mode': config.mode,
            'cdp_url': config.cdp_url,
            'profile_dir': None if config.cdp_url else str(config.profile_dir),
            'url': page.url,
            'title': page.title(),
        }


def interactive_profile_login(config: BrowserConfig, *, wait_seconds: int = 300) -> dict[str, Any]:
    """Open a visible browser with a persistent profile so the user can log in manually."""
    if config.cdp_url:
        raise BrowserSetupError(
            'browser-login is only for local persistent profile mode (`--profile-dir`). '
            'In CDP mode, log in directly in your running Chrome window and run `browser-status`.'
        )
    if not has_gui_display():
        raise BrowserSetupError(
            'browser-login requires a visible GUI display (DISPLAY/WAYLAND_DISPLAY is unset). '
            'On a headless server, run Chrome on your desktop with `--remote-debugging-port=9222`, '
            'forward it via `ssh -R 9222:127.0.0.1:9222`, and pass `--cdp-url http://127.0.0.1:9222`.'
        )

    headed_cfg = BrowserConfig(
        cdp_url=None,
        profile_dir=config.profile_dir,
        headless=False,
        timeout_ms=config.timeout_ms,
        keep_tab=False,
    )
    deadline = time.monotonic() + max(15, int(wait_seconds))
    with open_portal_page(headed_cfg, reuse_existing_tab=False) as page:
        page.goto(PRODUCT_OFFER_URL, wait_until='domcontentloaded', timeout=config.timeout_ms)
        print(
            'Silakan login ke https://affiliate.shopee.co.id di jendela browser yang terbuka '
            f'(menunggu hingga {int(wait_seconds)} detik)...',
            file=sys.stderr,
            flush=True,
        )
        while time.monotonic() < deadline:
            url = page.url or ''
            try:
                title = page.title()
                body = page.evaluate('() => document.body ? document.body.innerText.slice(0, 4000) : ""')
            except Exception:
                title, body = '', ''
            blocker = detect_blocker(url, title=title, body_text=body)
            if url.startswith(PORTAL_ORIGIN) and blocker is None:
                # Give session storage/cookies a moment to settle before closing
                time.sleep(2.0)
                return {
                    'status': 'ok',
                    'logged_in': True,
                    'profile_dir': str(config.profile_dir),
                    'url': url,
                    'title': title,
                }
            time.sleep(1.5)

    raise HumanActionRequiredError(
        blocker='login',
        reason=f'Timed out after {wait_seconds}s waiting for manual Shopee Affiliate login.',
        url=PRODUCT_OFFER_URL,
    )


def search_portal_products(
    config: BrowserConfig,
    *,
    keyword: str,
    sort_by: str = 'relevance',
    limit: int = DEFAULT_SEARCH_LIMIT,
    min_rating: float | None = None,
    min_sales: int | None = None,
    min_price_idr: int | None = None,
    max_price_idr: int | None = None,
    min_commission_pct: float | None = None,
    xtra_only: bool = False,
    shop_types: list[str] | None = None,
    download_images_dir: Path | None = None,
) -> dict[str, Any]:
    """Query Shopee Affiliate portal Product Offer page via an authenticated browser session."""
    clean_kw = keyword.strip()
    if not clean_kw:
        raise ValueError('Search keyword must be non-empty')
    if sort_by not in SORT_CHOICES:
        raise ValueError(f'Unsupported sort {sort_by!r}; expected one of {", ".join(SORT_CHOICES)}')

    with open_portal_page(config, reuse_existing_tab=True, preferred_path='/offer/product_offer') as page:
        observed = _attach_json_observer(page)
        _ensure_portal_path(page, PRODUCT_OFFER_URL, timeout_ms=config.timeout_ms)

        # Wait briefly for portal shell controls to mount
        search_input = None
        wait_until = time.monotonic() + min(8.0, config.timeout_ms / 1000.0)
        while time.monotonic() < wait_until:
            search_input = _find_first_visible(page, SEARCH_INPUT_SELECTORS)
            if search_input is not None:
                break
            time.sleep(0.35)

        if search_input is None:
            _assert_no_blocker(page)
            raise RuntimeError(
                'Could not locate the search input on affiliate.shopee.co.id/offer/product_offer. '
                'Run `affiliate.py browser-probe` to inspect current portal selectors.'
            )

        pre_search_count = len(observed)
        search_input.click()
        search_input.fill('')
        search_input.fill(clean_kw)
        search_input.press('Enter')

        # Best-effort portal-side XTRA filter / sort click after initial results load
        settle_deadline = time.monotonic() + min(7.0, config.timeout_ms / 1000.0)
        while time.monotonic() < settle_deadline:
            if len(observed) > pre_search_count:
                time.sleep(1.0)
                break
            time.sleep(0.3)

        if xtra_only:
            if _try_click_label(page, XTRA_FILTER_LABELS):
                time.sleep(1.2)
        if sort_by in PORTAL_SORT_LABELS and sort_by != 'relevance':
            if _try_click_label(page, PORTAL_SORT_LABELS[sort_by]):
                time.sleep(1.2)

        _assert_no_blocker(page)

        # Extract from newest search responses first, then earlier responses if needed
        raw_products: list[dict[str, Any]] = []
        post_search = observed[pre_search_count:]
        for entry in reversed(post_search):
            parsed = extract_products_from_payload(entry['data'], source='network_json')
            if parsed:
                raw_products = parsed
                break
        if not raw_products:
            for entry in reversed(observed):
                parsed = extract_products_from_payload(entry['data'], source='network_json')
                if parsed:
                    raw_products = parsed
                    break

        extraction_source = 'network_json'
        if not raw_products:
            dom_cards = page.evaluate(DOM_CARD_EXTRACT_JS)
            raw_products = extract_products_from_dom_cards(dom_cards or [])
            extraction_source = 'dom_fallback'

        ranked = filter_and_rank_products(
            raw_products,
            sort_by=sort_by,
            limit=limit,
            min_rating=min_rating,
            min_sales=min_sales,
            min_price_idr=min_price_idr,
            max_price_idr=max_price_idr,
            min_commission_pct=min_commission_pct,
            xtra_only=xtra_only,
            shop_types=shop_types,
        )

        if download_images_dir is not None and ranked:
            _download_product_images(ranked, download_images_dir)

        return {
            'status': 'ok',
            'connection_mode': config.mode,
            'keyword': clean_kw,
            'sort': sort_by,
            'extraction_source': extraction_source,
            'observed_json_responses': len(post_search),
            'total_extracted': len(raw_products),
            'returned_count': len(ranked),
            'products': ranked,
        }


def generate_shortlink_in_browser(
    config: BrowserConfig,
    *,
    origin_url: str,
    sub_ids: list[str] | None = None,
) -> dict[str, Any]:
    """Generate a tracked `https://s.shopee.co.id/...` link via the portal Custom Link page."""
    cleaned_url = origin_url.strip()
    parsed = urllib.parse.urlparse(cleaned_url)
    if parsed.scheme.lower() != 'https' or (parsed.hostname or '').lower() not in ALLOWED_SHOPEE_HOSTS:
        raise ValueError(f'Expected an https Shopee URL, got {origin_url!r}')

    clean_subs = sanitize_sub_ids(sub_ids)
    with open_portal_page(config, reuse_existing_tab=True, preferred_path='/offer/custom_link') as page:
        observed = _attach_json_observer(page)
        _ensure_portal_path(page, CUSTOM_LINK_URL, timeout_ms=config.timeout_ms)

        # Dismiss any leftover result modal from a previous shorten call on this tab
        try:
            modal_close = page.locator('.ant-modal-close').first
            if modal_close.is_visible():
                modal_close.click(timeout=2000)
                time.sleep(0.4)
        except Exception:
            pass

        textarea = None
        wait_until = time.monotonic() + min(8.0, config.timeout_ms / 1000.0)
        while time.monotonic() < wait_until:
            textarea = _find_first_visible(page, CUSTOM_LINK_TEXTAREA_SELECTORS)
            if textarea is not None:
                break
            time.sleep(0.35)

        if textarea is None:
            _assert_no_blocker(page)
            raise RuntimeError(
                'Could not locate the URL textarea on affiliate.shopee.co.id/offer/custom_link. '
                'Run `affiliate.py browser-probe --include-custom-link` to inspect portal selectors.'
            )

        pre_count = len(observed)
        textarea.click()
        textarea.fill('')
        textarea.fill(cleaned_url)

        # Always clear all visible Sub_id inputs first so stale values from prior runs do not persist
        sub_inputs = []
        for sel in SUB_ID_INPUT_SELECTORS:
            loc = page.locator(sel)
            cnt = loc.count()
            if cnt:
                sub_inputs = [loc.nth(i) for i in range(min(cnt, MAX_SUB_IDS)) if loc.nth(i).is_visible()]
                if sub_inputs:
                    break
        for idx, sub_inp in enumerate(sub_inputs):
            val = clean_subs[idx] if idx < len(clean_subs) else ''
            sub_inp.fill(val)

        clicked = _try_click_label(page, CUSTOM_LINK_SUBMIT_LABELS)
        if not clicked:
            submit_btn = _find_first_visible(page, ('button[type="submit"]', 'button.ant-btn-primary'))
            if submit_btn is not None:
                submit_btn.click()
                clicked = True
        if not clicked:
            raise RuntimeError(
                'Could not locate the Get Link / Dapatkan Tautan submit button on custom_link page.'
            )

        short_url: str | None = None
        source = 'network_json'
        deadline = time.monotonic() + min(10.0, config.timeout_ms / 1000.0)
        while time.monotonic() < deadline and not short_url:
            for entry in reversed(observed[pre_count:]):
                found = extract_shortlink_from_payload(entry['data'])
                if found:
                    short_url = found
                    source = 'network_json'
                    break
            if not short_url:
                try:
                    page_text = page.evaluate(
                        """() => {
                          const parts = [document.body ? document.body.innerText : ''];
                          for (const el of document.querySelectorAll('input, textarea')) {
                            if (el.value) parts.push(el.value);
                          }
                          return parts.join('\\n');
                        }"""
                    )
                    found_text = extract_shortlink_from_text(page_text or '')
                    if found_text and found_text != cleaned_url:
                        short_url = found_text
                        source = 'dom_fallback'
                except Exception:
                    pass
            if not short_url:
                time.sleep(0.35)

        _assert_no_blocker(page)
        if not short_url:
            raise RuntimeError(
                'Did not receive a Shopee shortlink after submitting custom_link form. '
                'Run `affiliate.py browser-probe --include-custom-link` to inspect the response.'
            )

        # Close result modal cleanly so the tab stays ready for subsequent shorten calls
        try:
            modal_close = page.locator('.ant-modal-close').first
            if modal_close.is_visible():
                modal_close.click(timeout=2000)
        except Exception:
            pass

        return {
            'status': 'ok',
            'connection_mode': config.mode,
            'origin_url': cleaned_url,
            'short_url': short_url,
            'sub_ids': clean_subs,
            'source': source,
        }


def _find_first_raw_item(payload: Any, depth: int = 0) -> dict[str, Any] | None:
    if depth > 10:
        return None
    if isinstance(payload, list):
        for entry in payload:
            if isinstance(entry, dict) and ({k.lower() for k in entry.keys()} & PRODUCT_JSON_KEY_HINTS):
                return entry
            nested = _find_first_raw_item(entry, depth + 1)
            if nested:
                return nested
    elif isinstance(payload, dict):
        for val in payload.values():
            if isinstance(val, (dict, list)):
                nested = _find_first_raw_item(val, depth + 1)
                if nested:
                    return nested
    return None


def _summarize_observed_endpoints(observed: list[dict[str, Any]]) -> list[dict[str, Any]]:
    summaries: list[dict[str, Any]] = []
    for entry in observed:
        data = entry.get('data')
        top_keys = sorted(data.keys())[:20] if isinstance(data, dict) else []
        parsed = extract_products_from_payload(data)
        shortlink = extract_shortlink_from_payload(data)
        sample_item = _find_first_raw_item(data)
        sample_keys = sorted(sample_item.keys())[:30] if isinstance(sample_item, dict) else []
        sample_comm_fields = (
            {
                k: v
                for k, v in sample_item.items()
                if any(tok in k.lower() for tok in ('comm', 'rate', 'xtra', 'extra', 'amsa', 'offer', 'link', 'price', 'sold', 'rating'))
                and not isinstance(v, (dict, list))
            }
            if isinstance(sample_item, dict)
            else {}
        )
        summaries.append({
            'url_path': entry.get('url_path'),
            'method': entry.get('method'),
            'status': entry.get('status'),
            'top_keys': top_keys,
            'parsed_products_count': len(parsed),
            'has_shortlink': bool(shortlink),
            'sample_item_keys': sample_keys,
            'sample_comm_fields': sample_comm_fields,
        })
    return summaries


def probe_portal(
    config: BrowserConfig,
    *,
    keyword: str | None = None,
    include_custom_link: bool = False,
) -> dict[str, Any]:
    """Capture sanitized portal API paths, UI controls, and parser preview for calibration."""
    report: dict[str, Any] = {
        'status': 'ok',
        'connection_mode': config.mode,
        'pages': {},
    }
    with open_portal_page(config, reuse_existing_tab=True, preferred_path='/offer/product_offer') as page:
        observed = _attach_json_observer(page)
        _ensure_portal_path(page, PRODUCT_OFFER_URL, timeout_ms=config.timeout_ms)
        time.sleep(1.5)

        if keyword and keyword.strip():
            inp = _find_first_visible(page, SEARCH_INPUT_SELECTORS)
            if inp is not None:
                inp.click()
                inp.fill(keyword.strip())
                inp.press('Enter')
                time.sleep(2.5)
            _assert_no_blocker(page)

        ui_offer = page.evaluate(DOM_PROBE_JS)
        preview: list[dict[str, Any]] = []
        for entry in reversed(observed):
            parsed = extract_products_from_payload(entry['data'])
            if parsed:
                preview = parsed[:3]
                break
        if not preview:
            preview = extract_products_from_dom_cards(page.evaluate(DOM_CARD_EXTRACT_JS) or [])[:3]

        report['pages']['product_offer'] = {
            'url': page.url,
            'title': page.title(),
            'endpoints': _summarize_observed_endpoints(observed),
            'ui_elements': ui_offer,
            'parsed_preview_count': len(preview),
            'parsed_preview': preview,
        }

    if include_custom_link:
        with open_portal_page(config, reuse_existing_tab=True, preferred_path='/offer/custom_link') as custom_page:
            custom_observed = _attach_json_observer(custom_page)
            _ensure_portal_path(custom_page, CUSTOM_LINK_URL, timeout_ms=config.timeout_ms)
            time.sleep(1.2)
            report['pages']['custom_link'] = {
                'url': custom_page.url,
                'title': custom_page.title(),
                'endpoints': _summarize_observed_endpoints(custom_observed),
                'ui_elements': custom_page.evaluate(DOM_PROBE_JS),
            }

    return report
