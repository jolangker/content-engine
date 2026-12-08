"""Headless Playwright DOM anti-slop linter (motionmaxxing G5 + pinned chrome + AI-slop tells) and on-screen text read-time verifier (readcheck) for HyperFrames projects and static/animated board HTML."""
from __future__ import annotations

import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import math
from pathlib import Path
import re
import threading

from episode_qa import composition_digest, is_captions, load_contract, load_root

CJK_RE = re.compile(r'[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]')
ZINC_PALETTE = ((0xD4, 0xD4, 0xD8), (0xA1, 0xA1, 0xAA), (0x71, 0x71, 0x7A), (0x52, 0x52, 0x5B))
CREAM_GROUND = (0xF4, 0xF1, 0xEA)
TERRACOTTA_ACCENTS = ((0xD9, 0x77, 0x57), (0xC8, 0x64, 0x42), (0xCC, 0x78, 0x5C))
ACID_GREEN_ACCENTS = ((0xA3, 0xE6, 0x35), (0x84, 0xCC, 0x16), (0x39, 0xFF, 0x14), (0xBE, 0xF2, 0x64))
VERMILION_ACCENTS = ((0xFF, 0x45, 0x00), (0xEF, 0x44, 0x44), (0xE3, 0x42, 0x34))

COUNTER_NUM_RE = re.compile(r'^\s*0?\d{1,2}\s*(?:[/—–·]|-(?=\s*[A-Za-z]{3,}))\s*(?:0?\d{1,2}\b|[A-Za-z]{3,})')
COUNTER_WORD_RE = re.compile(r'^\s*(?:chapter|scene|act|step|part|film|episode|shot|take|bar|beat|bagian|bab|tahap)\s*#?0?\d+\b', re.I)
COUNTER_BARE_RE = re.compile(r'^\s*0\d\s*$')
META_RE = re.compile(
    r'\bBPM\b|\bFPS\b|\bFRAME\s*\d|\b(?:1920|3840|1280|1080)\s*[x×]\s*(?:1080|1920|2160|720)\b|'
    r'\bT\s*\+\s*\d|\bTC\b|\b\d{1,2}:\d{2}:\d{2}(?:[.:]\d+)?\b|\bREC\b',
    re.I,
)
GREETING_RE = re.compile(r'\bgood\s+(?:morning|afternoon|evening)\b|\bwelcome\s+back\b', re.I)
LABEL_VALUE_RE = re.compile(r'^[A-Za-z][A-Za-z ]{2,24}\s*[·•]\s*[$€£Rp]*\s?\d[\d,.]*\s?[kKmMbB%]?$')
MIDDLE_DOT_CHAIN_RE = re.compile(r'^[^·•]{1,28}\s*[·•]\s*[^·•]{1,28}\s*[·•]\s*[^·•]{1,28}$')
EMDASH_TAG_RE = re.compile(r'^[A-Z0-9][A-Z0-9 /&-]{1,18}\s+[—–]\s+\S.{1,48}$')
TRAILING_ARROW_RE = re.compile(r'\S\s*[→↗]\s*$')
META_STAMP_RE = re.compile(
    r'^\s*(?:ILLUSTRATIVE(?:\s+(?:SAMPLE|COPY))?|PROXY(?:\s+MEDIUM)?|SRC\s*:|SOURCE\s*:|CASE\s*:|PLACEHOLDER|DRAFT\s+ONLY)\b',
    re.I,
)
DEFAULT_STAGE_SELECTORS = (
    '[data-stage]',
    '.stage',
    '.study-frame',
    '.frame-wrap',
    '.phone-stage',
    '.sample-frame',
)


class _QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass


def _serve_directory(directory: Path):
    handler = partial(_QuietHandler, directory=str(directory.resolve()))
    server = ThreadingHTTPServer(('127.0.0.1', 0), handler)
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    return server


def required_read_seconds(text: str, *, min_short: float = 0.40, min_phrase: float = 0.80) -> float:
    """Compute minimum continuous hold time for an on-screen non-caption text block (HyperFrames + readcheck)."""
    clean = ''.join(ch for ch in text if not ch.isspace())
    if not clean:
        return 0.0
    cjk_count = len(CJK_RE.findall(clean))
    latin_count = len(clean) - cjk_count
    words = [w for w in text.strip().split() if w]
    if cjk_count > 0:
        return round(max(min_phrase, cjk_count / 4.5 + latin_count / 15.0 + 0.6), 3)
    if len(words) <= 2 and latin_count <= 14:
        return min_short
    return round(max(min_phrase, 0.50 + 0.28 * len(words)), 3)


def _inside_region(bbox: list[float], region_norm: list[float] | None) -> bool:
    if not region_norm:
        return False
    rx0, ry0, rx1, ry1 = region_norm
    cx = (bbox[0] + bbox[2]) / 2.0
    cy = (bbox[1] + bbox[3]) / 2.0
    return (rx0 - 0.02) <= cx <= (rx1 + 0.02) and (ry0 - 0.02) <= cy <= (ry1 + 0.02)


def _build_scene_harness_html(scene_id: str, template_html: str, width: int, height: int, root_scripts: list[str]) -> str:
    # Unwrap <template>...</template> if present so HyperFrames sub-compositions mount identically to Studio/render.
    match = re.search(r'<template[^>]*>(.*)</template>', template_html, flags=re.S | re.I)
    inner = match.group(1) if match else template_html
    script_tags = '\n'.join(f'<script src="{src}"></script>' for src in root_scripts)
    return f"""<!doctype html>
<html>
<head>
<meta charset="utf-8">
<style>
html, body {{ margin: 0; padding: 0; width: {width}px; height: {height}px; overflow: hidden; }}
#__hf_host {{ position: relative; width: {width}px; height: {height}px; overflow: hidden; }}
</style>
{script_tags}
<script>window.__timelines = window.__timelines || {{}};</script>
</head>
<body>
<div id="__hf_host">{inner}</div>
</body>
</html>"""


PAGE_SCAN_JS = r"""
(opts) => {
  const selector = opts && opts.selector ? opts.selector : null;
  const index = opts && typeof opts.index === 'number' ? opts.index : 0;
  const rootEl = selector ? (document.querySelectorAll(selector)[index] || document.body) : document.body;
  const isDocBody = rootEl === document.body;
  const rootRect = isDocBody
    ? { left: 0, top: 0, width: window.innerWidth || 1080, height: window.innerHeight || 1920 }
    : rootEl.getBoundingClientRect();
  const ox = rootRect.left;
  const oy = rootRect.top;
  const W = Math.max(1, rootRect.width);
  const H = Math.max(1, rootRect.height);
  const cs = (e) => window.getComputedStyle(e);
  const rgba = (c) => {
    let m = /^rgba?\(([^)]+)\)/.exec(c || '');
    if (m) {
      const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat);
      return [p[0] || 0, p[1] || 0, p[2] || 0, p.length > 3 ? p[3] : 1];
    }
    return [0, 0, 0, 0];
  };
  const hidden = (e) => {
    for (let n = e; n && n !== document.documentElement; n = n.parentElement) {
      if (cs(n).display === 'none' || cs(n).visibility === 'hidden') return true;
    }
    return false;
  };
  const opacity = (e) => {
    let o = 1;
    for (let n = e; n && n.nodeType === 1; n = n.parentElement) {
      const v = parseFloat(cs(n).opacity);
      if (!Number.isNaN(v)) o *= v;
    }
    return o;
  };
  const hasAttrUp = (e, attr, val = null) => {
    for (let n = e; n && n !== document.documentElement; n = n.parentElement) {
      if (n.hasAttribute && n.hasAttribute(attr)) {
        if (val === null || n.getAttribute(attr) === val) return true;
      }
      if (n === rootEl) break;
    }
    return false;
  };
  const isCaptionClass = (e) => {
    for (let n = e; n && n !== document.documentElement; n = n.parentElement) {
      const cls = typeof n.className === 'string' ? n.className : (n.getAttribute && n.getAttribute('class')) || '';
      const id = n.id || '';
      if (/\bcaption\b|\bsubtitle\b/i.test(cls) || /\bcaption\b|\bsubtitle\b/i.test(id)) return true;
      if (n === rootEl) break;
    }
    return false;
  };
  const isSurface = (a) => {
    if (!a || a === rootEl || a === document.body || a === document.documentElement) return false;
    if (a.id === '__hf_host' || a.id === 'root') return false;
    if (a.hasAttribute && a.hasAttribute('data-ui')) return true;
    if (a.closest && a.closest('svg')) return false;
    const s = cs(a), c = rgba(s.backgroundColor);
    const filled = c[3] >= 0.3 || (s.backgroundImage && s.backgroundImage !== 'none');
    const rad = parseFloat(s.borderTopLeftRadius || '0') || 0;
    if (!filled || rad < 6) return false;
    const r = a.getBoundingClientRect();
    const area = (r.width * r.height) / (W * H);
    const full = r.width >= 0.9 * W && r.height >= 0.9 * H;
    const cy = ((r.top - oy) + (r.bottom - oy)) / 2 / H;
    const bar = r.width >= 0.6 * W && r.height <= 0.14 * H && (cy < 0.12 || cy > 0.88);
    return area >= 0.025 && !full && !bar;
  };
  const surfaceOf = (e) => {
    for (let n = e; n && n !== rootEl && n !== document.body; n = n.parentElement) {
      if (isSurface(n)) return n;
    }
    return null;
  };

  const accentSet = new Map();
  const trackAccent = (rgb, alpha = 1) => {
    if (alpha < 0.35) return;
    const r = Math.round(rgb[0]), g = Math.round(rgb[1]), b = Math.round(rgb[2]);
    if (Math.max(r, g, b) - Math.min(r, g, b) < 40) return;
    const key = `${Math.round(r / 12)},${Math.round(g / 12)},${Math.round(b / 12)}`;
    if (!accentSet.has(key) && accentSet.size < 24) accentSet.set(key, [r, g, b]);
  };

  let rootBg = rgba(cs(document.documentElement).backgroundColor);
  const bodyBg = rgba(cs(document.body).backgroundColor);
  if (bodyBg[3] >= 0.5) rootBg = bodyBg;
  const selfBg = rgba(cs(rootEl).backgroundColor);
  if (selfBg[3] >= 0.5) rootBg = selfBg;
  const innerRoot = rootEl.querySelector('#root') || (isDocBody ? document.querySelector('#__hf_host > *') : null);
  if (innerRoot) {
    const ibg = rgba(cs(innerRoot).backgroundColor);
    if (ibg[3] >= 0.5) rootBg = ibg;
  }
  const bgHost = innerRoot || rootEl;
  for (const cand of bgHost.children) {
    if (hidden(cand) || opacity(cand) < 0.85) continue;
    const r = cand.getBoundingClientRect();
    if (r.width >= 0.85 * W && r.height >= 0.85 * H) {
      const cbg = rgba(cs(cand).backgroundColor);
      if (cbg[3] >= 0.85) { rootBg = cbg; break; }
    }
  }

  window.__nodeIds = window.__nodeIds || new WeakMap();
  window.__nextNodeId = window.__nextNodeId || 1;
  const nodeId = (e) => {
    if (!window.__nodeIds.has(e)) window.__nodeIds.set(e, window.__nextNodeId++);
    return window.__nodeIds.get(e);
  };

  const groups = new Map();
  const tw = document.createTreeWalker(rootEl, NodeFilter.SHOW_TEXT);
  for (let n = tw.nextNode(); n; n = tw.nextNode()) {
    const p = n.parentElement;
    if (!p || /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE|TITLE|DEFS|DESC)$/.test(p.tagName.toUpperCase())) continue;
    const txt = (n.textContent || '').replace(/\s+/g, ' ').trim();
    if (!txt) continue;
    if (hidden(p) || opacity(p) < 0.08) continue;
    const rg = document.createRange();
    rg.selectNodeContents(n);
    const rs = [...rg.getClientRects()].filter((q) => q.width > 0.5 && q.height > 0.5);
    if (!rs.length) continue;
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const q of rs) {
      x0 = Math.min(x0, q.left - ox); y0 = Math.min(y0, q.top - oy);
      x1 = Math.max(x1, q.right - ox); y1 = Math.max(y1, q.bottom - oy);
    }
    if (x1 <= 0 || x0 >= W || y1 <= 0 || y0 >= H) continue;
    let c = p;
    while (c.parentElement && c !== rootEl && c !== document.body && /^(inline|contents|tspan)$/i.test(c.tagName === 'tspan' ? 'tspan' : cs(c).display)) {
      c = c.parentElement;
    }
    const g = groups.get(c) || { c, parts: [], x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9, tops: new Set(), p };
    g.parts.push(txt);
    g.x0 = Math.min(g.x0, x0); g.y0 = Math.min(g.y0, y0);
    g.x1 = Math.max(g.x1, x1); g.y1 = Math.max(g.y1, y1);
    for (const q of rs) g.tops.add(Math.round((q.top - oy) / 4));
    groups.set(c, g);
  }

  const blocks = [];
  for (const g of groups.values()) {
    const text = g.parts.join(' ').replace(/\s+([.,;:!?])/g, '$1').trim();
    if (!text) continue;
    const s = cs(g.p);
    const baseStyle = cs(g.c);
    const fs = parseFloat(s.fontSize) || (g.y1 - g.y0) || 16;
    const lsRaw = s.letterSpacing === 'normal' ? 0 : parseFloat(s.letterSpacing) || 0;
    const letters = text.replace(/[^A-Za-z]/g, '');
    const sf = surfaceOf(g.c);
    const fullyInside = g.x0 >= -2 && g.y0 >= -2 && g.x1 <= W + 2 && g.y1 <= H + 2;
    const col = rgba(s.color);
    trackAccent(col, col[3] * opacity(g.p));

    const familyFirst = (s.fontFamily || '').split(',')[0] || '';
    const serif = /serif|garamond|playfair|bodoni|newsreader|georgia|baskerville|instrument serif|source serif|times/i.test(s.fontFamily || '')
      && !/sans-serif/i.test(familyFirst);

    let singleWordAccent = false;
    const words = text.split(/\s+/).filter(Boolean);
    if (words.length >= 3) {
      const baseColor = rgba(baseStyle.color).slice(0, 3);
      const baseItalic = baseStyle.fontStyle === 'italic';
      let accentCount = 0;
      const inlines = g.c.querySelectorAll('span, em, i, b, strong, mark, tspan');
      for (const el of inlines) {
        if (hidden(el) || opacity(el) < 0.08) continue;
        const wCount = (el.textContent || '').trim().split(/\s+/).filter(Boolean).length;
        if (wCount < 1 || wCount > 2 || wCount > words.length * 0.45) continue;
        const es = cs(el);
        const ec = rgba(es.color);
        trackAccent(ec, ec[3] * opacity(el));
        const diffItalic = !baseItalic && es.fontStyle === 'italic';
        const dist = Math.hypot(ec[0] - baseColor[0], ec[1] - baseColor[1], ec[2] - baseColor[2]);
        if (diffItalic || dist >= 45) accentCount += 1;
      }
      if (accentCount === 1) singleWordAccent = true;
    }

    blocks.push({
      id: String(nodeId(g.c)),
      tag: g.c.tagName.toLowerCase(),
      text: text.slice(0, 160),
      bbox: [+(g.x0 / W).toFixed(4), +(g.y0 / H).toFixed(4), +(g.x1 / W).toFixed(4), +(g.y1 / H).toFixed(4)],
      fs: +(fs / H).toFixed(4),
      ls: +(lsRaw / Math.max(1, fs)).toFixed(4),
      up: s.textTransform === 'uppercase' || (letters.length >= 3 && letters === letters.toUpperCase()),
      mono: /mono|menlo|courier|consolas/i.test(s.fontFamily || ''),
      serif,
      singleWordAccent,
      color: col.slice(0, 3).map((v) => Math.round(v)),
      alpha: +(opacity(g.p)).toFixed(2),
      ta: baseStyle.textAlign || 'start',
      lines: Math.max(1, g.tops.size),
      inUi: !!sf,
      uiId: sf ? String(nodeId(sf)) : '',
      uiCaptured: hasAttrUp(g.c, 'data-ui', 'captured'),
      allowChrome: hasAttrUp(g.c, 'data-allow-chrome') || hasAttrUp(g.c, 'data-board-chrome'),
      passReadcheck: hasAttrUp(g.c, 'data-pass-readcheck'),
      isCaption: isCaptionClass(g.c),
      fullyInside,
    });
  }

  const shapes = [];
  let svgSampled = 0;
  for (const e of rootEl.querySelectorAll('*')) {
    const tag = e.tagName.toLowerCase();
    if (e.closest('svg') && tag !== 'svg') {
      if (svgSampled < 160 && !hidden(e)) {
        const es = cs(e);
        const f = rgba(es.fill);
        const st = rgba(es.stroke);
        if (f[3] > 0.35) trackAccent(f, f[3]);
        if (st[3] > 0.35) trackAccent(st, st[3]);
        svgSampled += 1;
      }
      continue;
    }
    if (/^(script|style|noscript|template|br|source|track|link|meta|html|body)$/.test(tag)) continue;
    if (e.id === '__hf_host' || e.id === 'root') continue;
    if (hidden(e)) continue;
    const op = opacity(e);
    if (op < 0.08) continue;
    const r = e.getBoundingClientRect();
    const rx0 = r.left - ox, ry0 = r.top - oy, rx1 = r.right - ox, ry1 = r.bottom - oy;
    if (r.width < 1 || r.height < 1 || rx1 <= 0 || rx0 >= W || ry1 <= 0 || ry0 >= H) continue;
    const s = cs(e);
    const bg = rgba(s.backgroundColor);
    const bc = rgba(s.borderTopColor);
    if (bg[3] * op >= 0.35) trackAccent(bg, bg[3] * op);
    if (bc[3] * op >= 0.35) trackAccent(bc, bc[3] * op);
    const media = /^(img|video|canvas|svg)$/.test(tag) || (s.backgroundImage && /url\(/.test(s.backgroundImage));
    const fill = bg[3] * op >= 0.08 || (s.backgroundImage && s.backgroundImage !== 'none');
    const border = ((parseFloat(s.borderTopWidth) || 0) >= 1 || (parseFloat(s.borderBottomWidth) || 0) >= 1) && bc[3] > 0.08;
    if (!fill && !media && !border) continue;
    const radius = +(parseFloat(s.borderTopLeftRadius || '0') || 0).toFixed(1);
    const hasShadow = !!(s.boxShadow && s.boxShadow !== 'none');
    shapes.push({
      id: String(nodeId(e)),
      tag,
      bbox: [+(rx0 / W).toFixed(4), +(ry0 / H).toFixed(4), +(rx1 / W).toFixed(4), +(ry1 / H).toFixed(4)],
      w: +r.width.toFixed(1),
      h: +r.height.toFixed(1),
      media: !!media,
      fill: !!fill,
      border: !!border,
      radius,
      hasShadow,
      inUi: !!surfaceOf(e.parentElement || e),
      selfSurface: isSurface(e),
      uiCaptured: hasAttrUp(e, 'data-ui', 'captured'),
      allowChrome: hasAttrUp(e, 'data-allow-chrome') || hasAttrUp(e, 'data-board-chrome'),
    });
    if (shapes.length >= 1200) break;
  }

  const canvasCount = rootEl.querySelectorAll('canvas').length;
  const svgCount = rootEl.querySelectorAll('svg').length;
  const explicitTexts = isDocBody && typeof window.TEXTS === 'function' ? (window.TEXTS(window.__currentSeekT || 0) || []) : null;
  return {
    blocks,
    shapes,
    explicitTexts,
    rootBg: rootBg.slice(0, 3).map((v) => Math.round(v)).concat([+rootBg[3].toFixed(2)]),
    accentColors: [...accentSet.values()],
    canvasCount,
    svgCount,
  };
}
"""


def _evaluate_scene_samples(
    scene_id: str,
    samples: list[tuple[float, dict]],
    scene_duration: float,
    step: float,
    region_norm: list[float] | None,
    *,
    enforce_stage_budget: bool = False,
    max_stage_text: int = 4,
    warn_stage_text: int = 2,
    run_readcheck: bool = True,
) -> tuple[list[dict], list[dict], set[tuple[str, tuple[float, ...]]]]:
    """Evaluate motionmaxxing G5 slop rules, AI-default tells, and on-screen text read-time holds for one scene/stage."""
    slop_hits: list[dict] = []
    seen_rules: set[tuple[str, str]] = set()
    pinned_candidates: set[tuple[str, tuple[float, ...]]] = set()

    def record(rule: str, severity: str, t: float, text: str, note: str, bbox: list[float]):
        key = (rule, text[:40] or note[:40])
        if key in seen_rules:
            return
        seen_rules.add(key)
        slop_hits.append({
            'scene': scene_id,
            'rule': rule,
            'severity': severity,
            'time_s': round(t, 2),
            'text': text[:80],
            'bbox': bbox,
            'note': note,
        })

    # Track growing thin non-UI bars across samples (P1).
    bar_series: dict[str, list[tuple[float, float, list[float]]]] = {}

    for idx, (t, snap) in enumerate(samples):
        nxt = samples[idx + 1][1] if idx + 1 < len(samples) else snap
        blocks = [
            b for b in snap['blocks']
            if not b['isCaption'] and not _inside_region(b['bbox'], region_norm)
        ]
        next_blocks = [
            b for b in nxt['blocks']
            if not b['isCaption'] and not _inside_region(b['bbox'], region_norm)
        ]

        def is_stable(blk: dict) -> bool:
            return any(
                c['text'] == blk['text']
                and abs(c['bbox'][0] - blk['bbox'][0]) < 0.006
                and abs(c['bbox'][1] - blk['bbox'][1]) < 0.006
                for c in next_blocks
            )

        free = [b for b in blocks if not b['inUi'] and not b['allowChrome']]
        max_fs = max((b['fs'] for b in free), default=0.0)
        ui_clusters: dict[str, set[str]] = {}

        if enforce_stage_budget:
            active_non_chrome = [b for b in blocks if not b['allowChrome']]
            count = len(active_non_chrome)
            if count > max_stage_text:
                record(
                    'B1', 'FAIL', t, f'{count} text blocks on stage',
                    f'stage overloaded with {count} active non-caption text blocks (max {max_stage_text})',
                    [0, 0, 1, 1],
                )
            elif count > warn_stage_text:
                record(
                    'B1', 'WARN', t, f'{count} text blocks on stage',
                    f'stage has {count} active non-caption text blocks (clean-frame default recommends <= {warn_stage_text})',
                    [0, 0, 1, 1],
                )

        # A1: AI-default palette/type archetype calibration (advisory WARN; brief always wins).
        root_bg = snap.get('rootBg') or [0, 0, 0, 0]
        accents = snap.get('accentColors') or []
        if len(root_bg) >= 4 and root_bg[3] >= 0.8:
            bg_rgb = root_bg[:3]
            if (
                math.dist(bg_rgb, CREAM_GROUND) <= 22
                and any(b.get('serif') and b['fs'] >= 0.04 for b in blocks)
                and any(math.dist(c, ref) <= 40 for c in accents for ref in TERRACOTTA_ACCENTS)
            ):
                record(
                    'A1', 'WARN', t, 'warm-cream + serif + terracotta',
                    'matches AI-default archetype (warm cream + serif + terracotta) — confirm explicit in brief/frame.md',
                    [0, 0, 1, 1],
                )
            if max(bg_rgb) <= 28 and (
                any(math.dist(c, ref) <= 55 for c in accents for ref in ACID_GREEN_ACCENTS)
                or any(math.dist(c, ref) <= 45 for c in accents for ref in VERMILION_ACCENTS)
            ):
                record(
                    'A1', 'WARN', t, 'near-black + acid/vermilion',
                    'matches AI-default archetype (near-black + acid-green/vermilion) — confirm explicit in brief/frame.md',
                    [0, 0, 1, 1],
                )

        for b in blocks:
            txt = b['text']
            x0, y0, x1, y1 = b['bbox']
            cx, cy = (x0 + x1) / 2.0, (y0 + y1) / 2.0
            if not b['allowChrome'] and is_stable(b):
                pinned_candidates.add((txt, tuple(round(v, 2) for v in b['bbox'])))

            # C8: off-canvas meta/illustrative/source stamps inside frame/stage (including pills)
            if not b['allowChrome'] and b['fs'] <= 0.045 and META_STAMP_RE.search(txt):
                record('C8', 'FAIL', t, txt, 'off-canvas meta/illustrative/source stamp inside stage', b['bbox'])

            # Vibe-coded UI tells (V1, V2, V4, V5)
            if not b['uiCaptured']:
                if GREETING_RE.search(txt):
                    record('V1', 'FAIL', t, txt, 'generic greeting header', b['bbox'])
                    ui_clusters.setdefault(b['uiId'] or 'page', set()).add('greeting')
                if LABEL_VALUE_RE.match(txt) and not META_RE.search(txt):
                    record('V2', 'FAIL', t, txt, 'vibe-coded "Label · Value" row', b['bbox'])
                    ui_clusters.setdefault(b['uiId'] or 'page', set()).add('label.value')
                if b['inUi'] and any(math.dist(b['color'], z) <= 10 for z in ZINC_PALETTE):
                    ui_clusters.setdefault(b['uiId'], set()).add('zinc')

            if b['inUi'] or b['allowChrome']:
                continue

            stab = is_stable(b)
            small = b['fs'] <= 0.04
            corner = (cx < 0.20 or cx > 0.80) and (cy < 0.12 or cy > 0.88)
            edge = y1 < 0.06 or y0 > 0.94 or x1 < 0.04 or x0 > 0.96
            if small and stab and (corner or edge):
                record('C1', 'FAIL', t, txt, 'held corner/edge micro-label chrome', b['bbox'])
            if b['up'] and b['ls'] >= 0.05 and b['fs'] <= 0.045 and len(re.sub(r'[^A-Za-z]', '', txt)) >= 3:
                record('C2', 'FAIL', t, txt, f"tracked uppercase chrome label (ls={b['ls']:.2f}em)", b['bbox'])
            if b['fs'] <= 0.06 and (COUNTER_NUM_RE.search(txt) or COUNTER_WORD_RE.search(txt) or (b['fs'] <= 0.05 and COUNTER_BARE_RE.search(txt))):
                if not re.match(r'^\s*24\s*/\s*7\b', txt):
                    record('C3', 'FAIL', t, txt, 'chapter/slide counter index', b['bbox'])
            if b['fs'] <= 0.06 and META_RE.search(txt):
                record('C4', 'FAIL', t, txt, 'production metadata text on screen', b['bbox'])

            # C5: template micro-chrome strings (middle-dot chain, WORD — fragment, trailing →)
            if b['fs'] <= 0.05 and MIDDLE_DOT_CHAIN_RE.match(txt):
                record('C5', 'FAIL', t, txt, 'middle-dot template meta chain (A · B · C)', b['bbox'])
            elif b['fs'] <= 0.045 and EMDASH_TAG_RE.match(txt):
                record('C5', 'FAIL', t, txt, 'spaced em-dash template tag (WORD — fragment)', b['bbox'])
            elif b['fs'] <= 0.045 and TRAILING_ARROW_RE.search(txt):
                record('C5', 'FAIL', t, txt, 'trailing arrow micro-chrome label (→)', b['bbox'])

            # T2: single-word italic/accented headline tell (advisory WARN)
            if b['fs'] >= 0.045 and b.get('singleWordAccent'):
                record(
                    'T2', 'WARN', t, txt,
                    'single-word italic/color accent inside headline — confirm intentional per board spec, not AI default',
                    b['bbox'],
                )

            # T1: letter-by-letter typed headline (>= 5% H growing mid-word)
            if b['fs'] >= 0.05 and idx + 1 < len(samples):
                grew = next(
                    (
                        c for c in next_blocks
                        if not c['inUi']
                        and abs(c['bbox'][1] - y0) < 0.02
                        and len(c['text']) > len(txt)
                        and c['text'].startswith(txt)
                    ),
                    None,
                )
                if grew:
                    rest = grew['text'][len(txt):]
                    last_tok = txt.split()[-1] if txt.split() else ''
                    next_toks = grew['text'].split()
                    tok_idx = max(0, len(txt.split()) - 1)
                    tok2 = next_toks[tok_idx] if tok_idx < len(next_toks) else ''
                    if not rest.startswith(' ') and len(tok2) > len(last_tok):
                        record('T1', 'FAIL', t, f'{txt} -> {grew["text"]}', 'letter-typed headline growth', b['bbox'])

        for uid, kinds in ui_clusters.items():
            if len(kinds) >= 2:
                record('V5', 'FAIL', t, uid, f'vibe-coded UI cluster ({", ".join(sorted(kinds))})', [0, 0, 1, 1])

        # S1: SaaS-card kit (3+ identical rounded top-level cards on stage)
        top_cards = [
            s for s in snap['shapes']
            if s['selfSurface'] and not s['inUi'] and not s['media']
            and not s['allowChrome'] and not s.get('uiCaptured')
            and s.get('radius', 0) >= 6
            and 0.025 <= (s['bbox'][2] - s['bbox'][0]) * (s['bbox'][3] - s['bbox'][1]) <= 0.34
        ]
        if len(top_cards) >= 3:
            for anchor in top_cards:
                cluster = [c for c in top_cards if abs(c.get('radius', 0) - anchor.get('radius', 0)) <= 2.5]
                if len(cluster) < 3:
                    continue
                ws = [max(1.0, c['w']) for c in cluster]
                hs = [max(1.0, c['h']) for c in cluster]
                uniform_size = (max(ws) / min(ws) <= 1.25) and (max(hs) / min(hs) <= 1.35)
                shadow_count = sum(1 for c in cluster if c.get('hasShadow'))
                if uniform_size or shadow_count >= 3:
                    ubox = [
                        min(c['bbox'][0] for c in cluster),
                        min(c['bbox'][1] for c in cluster),
                        max(c['bbox'][2] for c in cluster),
                        max(c['bbox'][3] for c in cluster),
                    ]
                    record(
                        'S1', 'FAIL', t, f'{len(cluster)} uniform rounded cards',
                        f'SaaS-card kit ({len(cluster)} uniform rounded cards on stage)',
                        ubox,
                    )
                    break

        # C7 kicker over headline & D1 slide-deck layout (left-anchored headline + right media + subline/kicker)
        kickers: dict[str, dict] = {}
        for a in free:
            for b in free:
                if a is b or not (a['fs'] <= 0.04 and b['fs'] >= max(0.05, a['fs'] * 2.0)):
                    continue
                gap = b['bbox'][1] - a['bbox'][3]
                if -0.01 < gap < 0.06 and abs(a['bbox'][0] - b['bbox'][0]) < 0.025 and is_stable(a) and is_stable(b):
                    kickers[b['id']] = a
                    record('C7', 'FAIL', t, f"{a['text']} / {b['text']}", 'kicker stacked above headline', b['bbox'])

        for b in free:
            x0, y0, x1, y1 = b['bbox']
            cx = (x0 + x1) / 2.0
            if not (b['fs'] >= 0.05 and b['fs'] >= 0.85 * max_fs and 0.02 <= x0 < 0.18 and x1 < 0.72 and b['ta'] != 'center' and abs(cx - 0.5) > 0.08 and is_stable(b)):
                continue
            sub = next(
                (
                    c for c in free
                    if c is not b and 0.02 <= c['fs'] <= 0.65 * b['fs']
                    and -0.005 < (c['bbox'][1] - y1) < 0.08 and abs(c['bbox'][0] - x0) < 0.03
                ),
                None,
            )
            right_media = next(
                (
                    s for s in snap['shapes']
                    if (s['media'] or s['selfSurface'])
                    and 0.05 <= (s['bbox'][2] - s['bbox'][0]) * (s['bbox'][3] - s['bbox'][1]) <= 0.65
                    and (s['bbox'][0] + s['bbox'][2]) / 2.0 > 0.52
                    and s['bbox'][0] > x1 - 0.04
                ),
                None,
            )
            if right_media and (sub or b['id'] in kickers or b['lines'] >= 2):
                record('D1', 'FAIL', t, b['text'], 'slide-deck layout (left headline block + right-side media/card)', b['bbox'])

        for s in snap['shapes']:
            if s['media'] or s['inUi'] or s['selfSurface'] or s['allowChrome']:
                continue
            w = s['bbox'][2] - s['bbox'][0]
            h = s['bbox'][3] - s['bbox'][1]
            if h <= 0.016 and w >= 0.02:
                bar_series.setdefault(s['id'], []).append((t, w, s['bbox']))

    for sid, series in bar_series.items():
        if len(series) < 4:
            continue
        widths = [x[1] for x in series]
        grow = max(widths) - min(widths)
        ups = sum(1 for i in range(1, len(widths)) if widths[i] > widths[i - 1] + 0.004)
        downs = sum(1 for i in range(1, len(widths)) if widths[i] < widths[i - 1] - 0.004)
        if grow >= 0.12 and ups >= 3 and downs == 0:
            record('P1', 'FAIL', series[0][0], f'bar#{sid}', f'progress-bar chrome growing {min(widths):.2f}->{max(widths):.2f}W', series[0][2])

    read_issues: list[dict] = []
    if not run_readcheck:
        slop_hits.sort(key=lambda h: (0 if h['severity'] == 'FAIL' else 1, h['time_s'], h['rule']))
        return slop_hits, read_issues, pinned_candidates

    # Evaluate on-screen text read-time (readcheck) across samples.
    seen_texts: dict[str, dict] = {}
    partial_texts: dict[str, dict] = {}
    for t, snap in samples:
        explicit = snap.get('explicitTexts')
        if explicit is not None:
            items = [
                {
                    'key': f"{it.get('id', '')}\0{it.get('text', '')}",
                    'text': str(it.get('text', '')).strip(),
                    'pass': bool(it.get('pass')),
                    'fullyInside': it.get('x0', 0) >= -2 and it.get('y0', 0) >= -2,
                }
                for it in explicit if str(it.get('text', '')).strip()
            ]
        else:
            items = [
                {
                    'key': b['text'],
                    'text': b['text'],
                    'pass': b['passReadcheck'],
                    'fullyInside': b['fullyInside'],
                }
                for b in snap['blocks']
                if not b['isCaption'] and not _inside_region(b['bbox'], region_norm)
            ]
        present_keys = set()
        for item in items:
            if item['pass']:
                continue
            key = item['key']
            if not item['fullyInside']:
                partial_texts.setdefault(key, {'scene': scene_id, 'text': item['text'], 'first_t': round(t, 2)})
                continue
            present_keys.add(key)
            entry = seen_texts.get(key)
            if entry is None:
                seen_texts[key] = {'scene': scene_id, 'text': item['text'], 'first_t': t, 'hold_s': step, 'ended': False}
            elif not entry['ended']:
                entry['hold_s'] = min(scene_duration, t + step) - entry['first_t']
        for key, entry in seen_texts.items():
            if key not in present_keys:
                entry['ended'] = True

    for key, p in partial_texts.items():
        if key not in seen_texts:
            read_issues.append({
                'scene': scene_id,
                'text': p['text'][:80],
                'first_t': p['first_t'],
                'hold_s': 0.0,
                'required_s': required_read_seconds(p['text']),
                'severity': 'FAIL',
                'reason': 'text box clipped outside viewport bounds',
            })

    for entry in seen_texts.values():
        need = required_read_seconds(entry['text'])
        # If the scene itself is shorter than `need` cleanly by design? No: if text cannot be read within the scene, it has too many words for that shot!
        hold = round(entry['hold_s'], 3)
        if hold + 1e-6 < need * 0.75:
            read_issues.append({
                'scene': scene_id,
                'text': entry['text'][:80],
                'first_t': round(entry['first_t'], 2),
                'hold_s': hold,
                'required_s': need,
                'severity': 'FAIL',
                'reason': f'held {hold:.2f}s < minimum readable {need:.2f}s',
            })
        elif hold + 1e-6 < need:
            read_issues.append({
                'scene': scene_id,
                'text': entry['text'][:80],
                'first_t': round(entry['first_t'], 2),
                'hold_s': hold,
                'required_s': need,
                'severity': 'WARN',
                'reason': f'tight hold {hold:.2f}s vs recommended {need:.2f}s',
            })

    slop_hits.sort(key=lambda h: (0 if h['severity'] == 'FAIL' else 1, h['time_s'], h['rule']))
    return slop_hits, read_issues, pinned_candidates


def lint_production_dom(production: Path, *, step: float = 0.15) -> dict:
    """Run headless Chromium DOM anti-slop and read-time verification across every mounted scene in a production."""
    from playwright.sync_api import sync_playwright

    production = Path(production).resolve()
    video = production / 'video'
    contract, _, _, _ = load_contract(production)
    parsed = load_root(video)
    width = int(contract['format']['width'] or parsed.root.get('data-width') or 1080)
    height = int(contract['format']['height'] or parsed.root.get('data-height') or 1920)
    region = contract['captions']['region']
    region_norm = (
        [region[0] / width, region[1] / height, (region[0] + region[2]) / width, (region[1] + region[3]) / height]
        if region else None
    )

    local_scripts = [a for a in parsed.assets if a.endswith('.js') and '://' not in a]
    # Also retain CDN gsap if no local vendor script was listed on root.
    if not local_scripts:
        root_html = (video / 'index.html').read_text(encoding='utf-8')
        local_scripts = re.findall(r'<script[^>]+src=["\']([^"\']*gsap[^"\']*)["\']', root_html, flags=re.I)

    scene_hosts = [h for h in parsed.hosts if not is_captions(h)]
    server = _serve_directory(video)
    port = server.server_address[1]
    base_url = f'http://127.0.0.1:{port}'

    all_slop: list[dict] = []
    all_read: list[dict] = []
    scene_pins: list[tuple[str, set[tuple[str, tuple[float, ...]]]]] = []
    temp_files: list[Path] = []

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={'width': width, 'height': height}, device_scale_factor=1)
            page = context.new_page()

            if scene_hosts:
                targets = [
                    (
                        h.get('id') or Path(h['data-composition-src']).stem,
                        video / h['data-composition-src'],
                        float(h.get('data-duration') or 5.0),
                    )
                    for h in scene_hosts
                ]
            else:
                targets = [('main', video / 'index.html', float(parsed.root['data-duration']))]

            for idx, (scene_id, scene_file, dur) in enumerate(targets):
                raw_html = scene_file.read_text(encoding='utf-8')
                if scene_file.name == 'index.html' and '<template' not in raw_html.lower():
                    target_url = f'{base_url}/index.html'
                else:
                    harness_name = f'.__dom_lint_{idx}_{scene_id}.html'
                    harness_path = video / harness_name
                    harness_path.write_text(
                        _build_scene_harness_html(scene_id, raw_html, width, height, local_scripts),
                        encoding='utf-8',
                    )
                    temp_files.append(harness_path)
                    target_url = f'{base_url}/{harness_name}'

                page.goto(target_url, wait_until='load', timeout=30000)
                page.evaluate('() => document.fonts ? document.fonts.ready : Promise.resolve()')

                n_steps = max(2, int(math.ceil(dur / step)))
                times = [round(min(dur - 0.001, i * step), 4) for i in range(n_steps + 1)]
                # Deduplicate preserving order
                times = list(dict.fromkeys(t for t in times if t >= 0))

                samples: list[tuple[float, dict]] = []
                for t in times:
                    page.evaluate(
                        """([sid, t]) => {
                            window.__currentSeekT = t;
                            if (typeof window.__seek === 'function') { window.__seek(t); }
                            else if (window.__timelines && typeof window.__timelines === 'object') {
                                for (const k of Object.keys(window.__timelines)) {
                                    const tl = window.__timelines[k];
                                    if (tl && typeof tl.seek === 'function') {
                                        if (tl.pause) tl.pause();
                                        tl.seek(t, false);
                                    }
                                }
                            } else if (window.gsap && window.gsap.globalTimeline) {
                                window.gsap.globalTimeline.pause();
                                window.gsap.globalTimeline.seek(t, false);
                            }
                            if (typeof window.render === 'function') window.render(t);
                            if (typeof window.renderAt === 'function') window.renderAt(t);
                        }""",
                        [scene_id, t],
                    )
                    snap = page.evaluate(PAGE_SCAN_JS)
                    samples.append((t, snap))

                slop_hits, read_issues, pins = _evaluate_scene_samples(scene_id, samples, dur, step, region_norm)
                all_slop.extend(slop_hits)
                all_read.extend(read_issues)
                scene_pins.append((scene_id, pins))

            browser.close()
    finally:
        for tf in temp_files:
            tf.unlink(missing_ok=True)
        server.shutdown()
        server.server_close()

    # Check pinned non-board-chrome text across >= 3 consecutive scenes (Never-ship #9).
    if len(scene_pins) >= 3:
        for i in range(len(scene_pins) - 2):
            common = scene_pins[i][1] & scene_pins[i + 1][1] & scene_pins[i + 2][1]
            for txt, box in sorted(common):
                all_slop.append({
                    'scene': f"{scene_pins[i][0]}..{scene_pins[i + 2][0]}",
                    'rule': 'PINNED',
                    'severity': 'FAIL',
                    'time_s': 0.0,
                    'text': txt[:80],
                    'bbox': list(box),
                    'note': 'identical non-caption label/pill pinned at the same coordinates across 3+ consecutive scenes (mark intentional board chrome with data-board-chrome)',
                })

    all_slop.sort(key=lambda h: (0 if h['severity'] == 'FAIL' else 1, h['scene'], h['time_s'], h['rule']))
    slop_fails = [h for h in all_slop if h['severity'] == 'FAIL']
    slop_warns = [h for h in all_slop if h['severity'] == 'WARN']
    read_fails = [r for r in all_read if r['severity'] == 'FAIL']
    comp_sha = composition_digest(video)
    report = {
        'status': 'passed' if (not slop_fails and not read_fails) else 'failed',
        'composition_sha256': comp_sha,
        'scenes_checked': len(scene_pins),
        'step_seconds': step,
        'g5_anti_slop': {
            'status': 'passed' if not slop_fails else 'failed',
            'fail_count': len(slop_fails),
            'warning_count': len(slop_warns),
            'hits': all_slop,
        },
        'readcheck': {
            'status': 'passed' if not read_fails else 'failed',
            'fail_count': len(read_fails),
            'warnings': len([r for r in all_read if r['severity'] == 'WARN']),
            'issues': all_read,
        },
    }
    out_path = video / 'verification' / 'dom-lint.json'
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return report


def _parse_viewport(raw: str | None, html_text: str) -> tuple[int, int]:
    if raw:
        m = re.match(r'^\s*(\d+)\s*[xX×]\s*(\d+)\s*$', raw)
        if not m:
            raise ValueError(f'Invalid --viewport "{raw}" (expected WxH, e.g. 1440x1080)')
        return int(m.group(1)), int(m.group(2))
    vm = re.search(r'<meta[^>]+name=["\']viewport["\'][^>]+content=["\'][^"\']*width\s*=\s*(\d{3,4})', html_text, flags=re.I)
    if vm:
        return int(vm.group(1)), 1200
    return 1440, 1080


def lint_html_dom(
    html_path: Path,
    *,
    stage_selector: str | None = None,
    viewport: str | None = None,
    samples: int = 2,
    sample_interval: float = 0.35,
    max_stage_text: int = 4,
    out: Path | None = None,
) -> dict:
    """Run headless Chromium Gate G5 anti-slop checks on a style-board, direction-peek, or standalone visual HTML."""
    from playwright.sync_api import sync_playwright

    html_path = Path(html_path).resolve()
    if not html_path.is_file():
        raise FileNotFoundError(f'HTML file not found: {html_path}')
    html_text = html_path.read_text(encoding='utf-8')
    width, height = _parse_viewport(viewport, html_text)

    # If the HTML lives in a subfolder (e.g. boards/<slug>/social/branding.html) and references ../assets, serve its parent.
    serve_dir = html_path.parent
    rel_url = html_path.name
    if '../' in html_text and (html_path.parent.parent / 'assets').is_dir():
        serve_dir = html_path.parent.parent
        rel_url = f'{html_path.parent.name}/{html_path.name}'

    server = _serve_directory(serve_dir)
    port = server.server_address[1]
    target_url = f'http://127.0.0.1:{port}/{rel_url}'

    all_slop: list[dict] = []
    canvas_only_stages: list[str] = []
    resolved_selector: str | None = None
    mode = 'html_full_page'
    stages_checked = 0

    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(headless=True)
            context = browser.new_context(viewport={'width': width, 'height': height}, device_scale_factor=1)
            page = context.new_page()
            page.goto(target_url, wait_until='load', timeout=30000)
            page.evaluate('() => document.fonts ? document.fonts.ready : Promise.resolve()')

            candidates = [stage_selector] if stage_selector else list(DEFAULT_STAGE_SELECTORS)
            stage_infos: list[dict] = []
            for sel in candidates:
                found = page.evaluate(
                    """(s) => [...document.querySelectorAll(s)].map((el, i) => {
                        const r = el.getBoundingClientRect();
                        const st = window.getComputedStyle(el);
                        const vis = st.display !== 'none' && st.visibility !== 'hidden' && r.width >= 80 && r.height >= 80;
                        const label = el.getAttribute('data-stage') || el.id || `stage-${i + 1}`;
                        return { index: i, label, visible: vis };
                    }).filter((x) => x.visible)""",
                    sel,
                )
                if found:
                    resolved_selector = sel
                    stage_infos = found
                    mode = 'html_stages'
                    break

            if not stage_infos:
                stage_infos = [{'index': 0, 'label': html_path.stem, 'visible': True}]
            seen_labels: dict[str, int] = {}
            for st in stage_infos:
                base = st['label']
                seen_labels[base] = seen_labels.get(base, 0) + 1
                if seen_labels[base] > 1:
                    st['label'] = f'{base}-{seen_labels[base]}'

            n_samples = max(1, int(samples))
            per_stage_samples: dict[str, list[tuple[float, dict]]] = {st['label']: [] for st in stage_infos}
            for s_idx in range(n_samples):
                t = round(s_idx * sample_interval, 3)
                if s_idx > 0 and sample_interval > 0:
                    page.wait_for_timeout(int(sample_interval * 1000))
                for st in stage_infos:
                    opts = {'selector': resolved_selector, 'index': st['index']} if resolved_selector else None
                    snap = page.evaluate(PAGE_SCAN_JS, opts)
                    per_stage_samples[st['label']].append((t, snap))

            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    stages_checked = len(stage_infos)
    dur = max(sample_interval, (max(1, int(samples)) - 1) * sample_interval)
    for st in stage_infos:
        label = st['label']
        st_samples = per_stage_samples[label]
        total_blocks = sum(len(snap['blocks']) for _, snap in st_samples)
        max_canvas = max((snap.get('canvasCount', 0) for _, snap in st_samples), default=0)
        max_svg = max((snap.get('svgCount', 0) for _, snap in st_samples), default=0)
        if total_blocks == 0 and max_canvas > 0 and max_svg == 0:
            canvas_only_stages.append(label)
        slop_hits, _, _ = _evaluate_scene_samples(
            label,
            st_samples,
            dur,
            sample_interval,
            None,
            enforce_stage_budget=(mode == 'html_stages'),
            max_stage_text=max_stage_text,
            run_readcheck=False,
        )
        all_slop.extend(slop_hits)

    all_slop.sort(key=lambda h: (0 if h['severity'] == 'FAIL' else 1, h['scene'], h['time_s'], h['rule']))
    slop_fails = [h for h in all_slop if h['severity'] == 'FAIL']
    slop_warns = [h for h in all_slop if h['severity'] == 'WARN']
    report = {
        'status': 'passed' if not slop_fails else 'failed',
        'mode': mode,
        'html_path': str(html_path),
        'stage_selector': resolved_selector,
        'stages_checked': stages_checked,
        'canvas_only_stages': canvas_only_stages,
        'g5_anti_slop': {
            'status': 'passed' if not slop_fails else 'failed',
            'fail_count': len(slop_fails),
            'warning_count': len(slop_warns),
            'hits': all_slop,
        },
    }
    if out is not None:
        out_path = Path(out).resolve()
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return report


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument('--production', type=Path, help='Path to productions/<slug>')
    target.add_argument('--html', type=Path, help='Path to a style-board, direction-peek, or standalone visual HTML file')
    parser.add_argument('--step', type=float, default=0.15, help='Timeline sample step in seconds for --production (default: 0.15)')
    parser.add_argument('--stage-selector', type=str, default=None, help='CSS selector for sample stages in --html mode (default: auto-detect data-stage/.stage/.study-frame/.frame-wrap)')
    parser.add_argument('--viewport', type=str, default=None, help='Viewport WxH for --html mode (e.g. 1440x1080)')
    parser.add_argument('--samples', type=int, default=2, help='Number of snapshots per stage in --html mode (default: 2)')
    parser.add_argument('--sample-interval', type=float, default=0.35, help='Seconds between snapshots in --html mode (default: 0.35)')
    parser.add_argument('--max-stage-text', type=int, default=4, help='Max active non-caption text blocks per stage before B1 FAIL in --html stage mode (default: 4)')
    parser.add_argument('--out', type=Path, default=None, help='Optional JSON output path in --html mode')
    args = parser.parse_args()

    if args.production is not None:
        report = lint_production_dom(args.production, step=args.step)
        print(json.dumps({
            'status': report['status'],
            'scenes_checked': report['scenes_checked'],
            'g5_fails': report['g5_anti_slop']['fail_count'],
            'g5_warnings': report['g5_anti_slop']['warning_count'],
            'readcheck_fails': report['readcheck']['fail_count'],
            'composition_sha256': report['composition_sha256'],
        }, ensure_ascii=False, indent=2))
    else:
        report = lint_html_dom(
            args.html,
            stage_selector=args.stage_selector,
            viewport=args.viewport,
            samples=args.samples,
            sample_interval=args.sample_interval,
            max_stage_text=args.max_stage_text,
            out=args.out,
        )
        print(json.dumps({
            'status': report['status'],
            'mode': report['mode'],
            'stage_selector': report['stage_selector'],
            'stages_checked': report['stages_checked'],
            'canvas_only_stages': report['canvas_only_stages'],
            'g5_fails': report['g5_anti_slop']['fail_count'],
            'g5_warnings': report['g5_anti_slop']['warning_count'],
            'hits': report['g5_anti_slop']['hits'],
        }, ensure_ascii=False, indent=2))
    raise SystemExit(0 if report['status'] == 'passed' else 1)


if __name__ == '__main__':
    main()
