/**
 * Bedah Sistem v2 — Reusable Deterministic Visual & 3D Studio Kit
 * Unified Multi-Medium Engine: Sinema B&W (V2C) + Meja Redaksi (V2A) + Diorama 3D (V2B) + Obsidian Dark-Flip
 *
 * Frame-seek deterministic (pure functions of timestamp t, zero Date.now(), zero unseeded Math.random()).
 * Designed for native 1920x1080 16:9 HyperFrames rendering and static style-board studies.
 */
(function (global) {
  'use strict';

  const PALETTE = {
    canvasPaper: '#F5F5F2',
    canvasLight: '#F7F7F8',
    surfaceCard: '#FFFFFF',
    surfaceSubtle: '#E8E8E3',
    inkDark: '#09090B',
    darkCard: '#18181B',
    inkMuted: '#52525B',
    inkLightMuted: '#A1A1AA',
    accentLime: '#A3E635',
    accentLimeLit: '#BEF264',
    accentLimeDeep: '#65A30D',
    accentCoral: '#EF4444',
    accentCoralLit: '#F87171',
    accentCoralDeep: '#B91C1C',
    borderLight: '#E4E4E7',
    borderDark: '#27272A'
  };

  // --- Deterministic math & easing ---
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const invLerp = (a, b, v) => clamp((v - a) / (b - a));
  const easeOutCubic = t => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOutCubic = t => {
    t = clamp(t);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  };
  const easeOutBack = t => {
    t = clamp(t);
    const c1 = 1.45, c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  };
  const hash2 = (x, y) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  };

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      const rr = Math.min(r, w * 0.5, h * 0.5);
      ctx.moveTo(x + rr, y);
      ctx.arcTo(x + w, y, x + w, y + h, rr);
      ctx.arcTo(x + w, y + h, x, y + h, rr);
      ctx.arcTo(x, y + h, x, y, rr);
      ctx.arcTo(x, y, x + w, y, rr);
      ctx.closePath();
    }
  }

  // --- Procedural Grain Cache (deterministic, seek-identical) ---
  const _grainCache = {};
  function getGrainTile(key, size, alphaLight, alphaDark, seedOffset) {
    if (_grainCache[key]) return _grainCache[key];
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const img = g.createImageData(size, size);
    for (let i = 0; i < img.data.length; i += 4) {
      const idx = i >> 2;
      const n = hash2((idx % size) + seedOffset, Math.floor(idx / size) + seedOffset * 1.7);
      const v = n > 0.5 ? 255 : 0;
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
      img.data[i + 3] = n > 0.5 ? alphaLight : alphaDark;
    }
    g.putImageData(img, 0, 0);
    _grainCache[key] = c;
    return c;
  }

  function drawPaperGrain(ctx, w, h, alpha = 1.0) {
    const tile = getGrainTile('paper', 200, 10, 14, 13);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = ctx.createPattern(tile, 'repeat');
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  function drawFilmGrain(ctx, w, h, t, alpha = 0.85) {
    const step = Math.floor(t * 12) % 2;
    const tile = step === 0
      ? getGrainTile('filmA', 220, 20, 25, 31)
      : getGrainTile('filmB', 220, 24, 19, 73);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = ctx.createPattern(tile, 'repeat');
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  // =========================================================================
  // V2A: MEJA REDAKSI PRIMITIVES (Tactile Desk, Clippings, Highlighter, Ink)
  // =========================================================================
  function drawCuttingMat(ctx, x0, y0, x1, y1, step = 96) {
    ctx.fillStyle = PALETTE.canvasPaper;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);

    ctx.strokeStyle = 'rgba(9, 9, 11, 0.048)';
    ctx.lineWidth = 1.5;
    for (let gx = Math.floor(x0 / step) * step; gx <= x1; gx += step) {
      ctx.beginPath(); ctx.moveTo(gx, y0); ctx.lineTo(gx, y1); ctx.stroke();
    }
    for (let gy = Math.floor(y0 / step) * step; gy <= y1; gy += step) {
      ctx.beginPath(); ctx.moveTo(x0, gy); ctx.lineTo(x1, gy); ctx.stroke();
    }
    // Subtle cutting-mat registration crosses every 3rd intersection
    ctx.strokeStyle = 'rgba(9, 9, 11, 0.11)';
    ctx.lineWidth = 1.5;
    for (let gx = Math.floor(x0 / (step * 3)) * (step * 3); gx <= x1; gx += step * 3) {
      for (let gy = Math.floor(y0 / (step * 3)) * (step * 3); gy <= y1; gy += step * 3) {
        ctx.beginPath();
        ctx.moveTo(gx - 8, gy); ctx.lineTo(gx + 8, gy);
        ctx.moveTo(gx, gy - 8); ctx.lineTo(gx, gy + 8);
        ctx.stroke();
      }
    }
  }

  function drawTapedPhotoPrint(ctx, cx, cy, w, h, rot, drawInnerFn, tapeAlpha = 1.0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    ctx.shadowColor = 'rgba(9, 9, 11, 0.19)';
    ctx.shadowBlur = 46;
    ctx.shadowOffsetX = 12;
    ctx.shadowOffsetY = 24;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-w * 0.5, -h * 0.5, w, h);
    ctx.shadowColor = 'transparent';

    const pad = Math.round(w * 0.04);
    const botPad = Math.round(h * 0.11);
    const iw = w - pad * 2;
    const ih = h - pad - botPad;

    ctx.save();
    ctx.beginPath();
    ctx.rect(-w * 0.5 + pad, -h * 0.5 + pad, iw, ih);
    ctx.clip();
    ctx.translate(-w * 0.5 + pad, -h * 0.5 + pad);
    drawInnerFn(ctx, iw, ih);
    ctx.restore();

    if (tapeAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = tapeAlpha;
      ctx.translate(-w * 0.5 + w * 0.08, -h * 0.5 + 4);
      ctx.rotate(-0.34);
      ctx.fillStyle = 'rgba(226, 225, 214, 0.84)';
      ctx.fillRect(-w * 0.12, -22, w * 0.24, 44);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawTornDossier(ctx, cx, cy, w, h, rot, seed = 7) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    ctx.shadowColor = 'rgba(9, 9, 11, 0.17)';
    ctx.shadowBlur = 48;
    ctx.shadowOffsetX = 12;
    ctx.shadowOffsetY = 26;

    const hw = w * 0.5, hh = h * 0.5;
    ctx.beginPath();
    ctx.moveTo(-hw, -hh);
    ctx.lineTo(hw, -hh);
    ctx.lineTo(hw, hh - 22);
    const step = 28;
    for (let tx = hw; tx >= -hw; tx -= step) {
      const jy = hh - 14 + (hash2(tx * 0.13, seed) - 0.5) * 22;
      ctx.lineTo(tx, jy);
    }
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = PALETTE.borderLight;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  }

  function drawWetHighlighter(ctx, x, y, w, h, progress, color = PALETTE.accentLime) {
    const p = clamp(progress);
    if (p <= 0.001) return;
    const hw = w * p;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x, y + 4);
    ctx.lineTo(x + hw, y);
    ctx.lineTo(x + hw - 10, y + h - 4);
    ctx.lineTo(x - 6, y + h);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = 'rgba(101, 163, 13, 0.28)';
    ctx.fillRect(x - 2, y + h - 10, Math.max(0, hw - 10), 10);
    ctx.restore();
  }

  function drawRedMarkerLoop(ctx, cx, cy, rx, ry, progress, lineWidth = 8) {
    const p = clamp(progress);
    if (p <= 0.001) return;
    ctx.save();
    ctx.strokeStyle = PALETTE.accentCoral;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    const steps = 48;
    const maxI = Math.floor(steps * p);
    for (let i = 0; i <= maxI; i++) {
      const a = -0.35 + (i / steps) * Math.PI * 2.08;
      const px = cx + Math.cos(a) * (rx + Math.sin(a * 3) * (rx * 0.025));
      const py = cy + Math.sin(a) * (ry + Math.cos(a * 2) * (ry * 0.08));
      if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawMillimeterSheet(ctx, cx, cy, w, h, rot) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(9, 9, 11, 0.16)';
    ctx.shadowBlur = 44;
    ctx.shadowOffsetX = 10;
    ctx.shadowOffsetY = 22;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(-w * 0.5, -h * 0.5, w, h);
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = PALETTE.borderLight;
    ctx.lineWidth = 2;
    ctx.strokeRect(-w * 0.5, -h * 0.5, w, h);

    // Millimeter grid inside card
    const padX = w * 0.08, padY = h * 0.11;
    const step = 48;
    ctx.strokeStyle = 'rgba(9, 9, 11, 0.06)';
    ctx.lineWidth = 1.5;
    for (let x = -w * 0.5 + padX; x <= w * 0.5 - padX; x += step) {
      ctx.beginPath(); ctx.moveTo(x, -h * 0.5 + padY); ctx.lineTo(x, h * 0.5 - padY); ctx.stroke();
    }
    for (let y = -h * 0.5 + padY; y <= h * 0.5 - padY; y += step) {
      ctx.beginPath(); ctx.moveTo(-w * 0.5 + padX, y); ctx.lineTo(w * 0.5 - padX, y); ctx.stroke();
    }
    ctx.restore();
  }

  function drawInkCurve(ctx, pts, progress, underColor = PALETTE.accentLime, inkColor = PALETTE.inkDark) {
    const p = clamp(progress);
    if (p <= 0.005 || pts.length < 2) return;
    const drawN = Math.max(2, Math.floor(pts.length * p));
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = underColor;
    ctx.lineWidth = 26;
    ctx.beginPath();
    for (let i = 0; i < drawN; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1] + 8);
      else ctx.lineTo(pts[i][0], pts[i][1] + 8);
    }
    ctx.stroke();

    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 8;
    ctx.beginPath();
    for (let i = 0; i < drawN; i++) {
      if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
      else ctx.lineTo(pts[i][0], pts[i][1]);
    }
    ctx.stroke();
    ctx.restore();
  }

  function drawTiltedStamp(ctx, cx, cy, text, bg, fg, rot = -0.025, scale = 1.0, fontSize = 36) {
    if (scale <= 0.01) return;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    ctx.font = `800 ${fontSize}px "Space Grotesk", "Sora", sans-serif`;
    const tw = ctx.measureText(text).width;
    const pw = tw + fontSize * 1.5;
    const ph = fontSize * 2.05;
    ctx.shadowColor = 'rgba(9, 9, 11, 0.22)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;
    roundRect(ctx, -pw * 0.5, -ph * 0.5, pw, ph, 14);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 0, 2);
    ctx.restore();
  }

  // =========================================================================
  // V2C: FULL-BLEED B&W CINEMA SCENES & DEPTH-MASKED TYPOGRAPHY
  // =========================================================================
  function drawHalftoneOverlay(ctx, w, h, step = 12, color = 'rgba(255,255,255,0.055)') {
    ctx.save();
    ctx.fillStyle = color;
    for (let y = 4; y < h; y += step) {
      for (let x = 4; x < w; x += step) {
        ctx.fillRect(x, y, 2.2, 2.2);
      }
    }
    ctx.restore();
  }

  /**
   * High-contrast B&W dusk urban street with twin rival convenience storefronts side-by-side.
   * Supports depth-masked giant typography layered BEHIND the foreground rooflines!
   */
  function drawArchivalStreetStorefronts(ctx, w, h, opts = {}) {
    const word = opts.depthWord || '';
    const wordAlpha = opts.wordAlpha !== undefined ? opts.wordAlpha : 1;
    const wordSlide = opts.wordSlide !== undefined ? opts.wordSlide : 1;
    const converge = opts.converge !== undefined ? opts.converge : 1;

    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();

    // Moody dusk monochrome sky
    const sky = ctx.createLinearGradient(0, 0, 0, h * 0.72);
    sky.addColorStop(0, '#0D0D11');
    sky.addColorStop(0.55, '#26262D');
    sky.addColorStop(1, '#44444E');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Distant urban skyline silhouette
    ctx.fillStyle = '#18181D';
    const skyBlocks = [
      [0.02, 0.14, 0.34], [0.15, 0.11, 0.44], [0.27, 0.15, 0.31],
      [0.44, 0.13, 0.42], [0.58, 0.12, 0.36], [0.71, 0.14, 0.46], [0.85, 0.16, 0.35]
    ];
    for (const [bx, bw, bh] of skyBlocks) {
      ctx.fillRect(w * bx, h * (0.72 - bh), w * bw, h * bh);
    }

    // Streetlamp atmospheric cones
    for (const lx of [0.16, 0.84]) {
      const glow = ctx.createRadialGradient(w * lx, h * 0.25, 4, w * lx, h * 0.42, w * 0.24);
      glow.addColorStop(0, 'rgba(255,255,255,0.22)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    }

    // DEPTH-MASKED GIANT TYPOGRAPHY LAYER (behind foreground rooflines!)
    if (word && wordAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = wordAlpha;
      ctx.fillStyle = PALETTE.accentLime;
      ctx.font = `800 ${Math.round(w * 0.132)}px "Sora", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(word, w * 0.5, lerp(h * 0.44, h * 0.31, wordSlide));
      ctx.restore();
    }

    // Asphalt road & wet reflections
    const roadY = h * 0.76;
    const road = ctx.createLinearGradient(0, roadY, 0, h);
    road.addColorStop(0, '#141418');
    road.addColorStop(1, '#09090B');
    ctx.fillStyle = road;
    ctx.fillRect(0, roadY, w, h - roadY);

    // Road dashed centerline
    ctx.fillStyle = 'rgba(244,244,245,0.22)';
    for (let x = w * 0.04; x < w; x += w * 0.13) {
      ctx.fillRect(x, h * 0.88, w * 0.07, h * 0.014);
    }

    // Foreground Twin Rival Storefronts (physically converging right next to each other!)
    const sw = w * 0.295;
    const sh = h * 0.40;
    const gap = lerp(w * 0.22, w * 0.022, converge);
    const leftX = w * 0.5 - gap * 0.5 - sw;
    const rightX = w * 0.5 + gap * 0.5;
    const sy = roadY - sh + h * 0.015;

    function drawStorefront(x, y, label, litAwning) {
      // Wet asphalt light reflection
      const refl = ctx.createLinearGradient(0, roadY, 0, h);
      refl.addColorStop(0, litAwning ? 'rgba(244,244,245,0.18)' : 'rgba(212,212,216,0.12)');
      refl.addColorStop(1, 'rgba(9,9,11,0)');
      ctx.fillStyle = refl;
      ctx.fillRect(x + sw * 0.05, roadY, sw * 0.9, h * 0.2);

      // Building shell
      ctx.fillStyle = '#0D0D10';
      ctx.fillRect(x, y, sw, sh);
      ctx.strokeStyle = '#3F3F46';
      ctx.lineWidth = Math.max(2, w * 0.0022);
      ctx.strokeRect(x, y, sw, sh);

      // Fascia signboard strip (high-contrast monochrome glow)
      ctx.fillStyle = litAwning ? '#F4F4F5' : '#D4D4D8';
      ctx.fillRect(x + sw * 0.03, y + sh * 0.05, sw * 0.94, sh * 0.21);
      // Striped retail band
      ctx.fillStyle = '#18181B';
      ctx.fillRect(x + sw * 0.03, y + sh * 0.22, sw * 0.94, sh * 0.045);

      ctx.fillStyle = '#09090B';
      ctx.font = `800 ${Math.round(sw * 0.135)}px "Sora", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + sw * 0.5, y + sh * 0.145);

      // Illuminated plate-glass display windows & interior shelving silhouettes
      const winY = y + sh * 0.34;
      const winH = sh * 0.54;
      const winGrad = ctx.createLinearGradient(0, winY, 0, winY + winH);
      winGrad.addColorStop(0, '#E4E4E7');
      winGrad.addColorStop(0.55, '#A1A1AA');
      winGrad.addColorStop(1, '#3F3F46');
      ctx.fillStyle = winGrad;
      ctx.fillRect(x + sw * 0.07, winY, sw * 0.56, winH);
      ctx.fillRect(x + sw * 0.67, winY, sw * 0.26, winH);

      // Interior shelf silhouettes inside glass
      ctx.fillStyle = 'rgba(9,9,11,0.52)';
      for (let r = 0; r < 3; r++) {
        ctx.fillRect(x + sw * 0.11, winY + winH * (0.24 + r * 0.24), sw * 0.48, winH * 0.08);
      }
      // Glass vertical door handle
      ctx.fillStyle = '#09090B';
      ctx.fillRect(x + sw * 0.71, winY + winH * 0.42, sw * 0.025, winH * 0.22);

      // Roofline parapet rim
      ctx.fillStyle = '#52525B';
      ctx.fillRect(x - sw * 0.02, y - sh * 0.035, sw * 1.04, sh * 0.035);
    }

    drawStorefront(leftX, sy, 'GERAI A', true);
    drawStorefront(rightX, sy, 'GERAI B', false);

    // Subtle foreground silhouetted parked scooter / bollards grounding the street
    ctx.fillStyle = '#09090B';
    ctx.fillRect(0, roadY - h * 0.01, w, h * 0.02);

    drawHalftoneOverlay(ctx, w, h, Math.max(8, Math.round(w * 0.011)));
    ctx.restore();
  }

  /** High-contrast B&W multi-lane highway jam (Kota & Infrastruktur study) */
  function drawArchivalHighwayTraffic(ctx, w, h) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#141418');
    bg.addColorStop(0.42, '#2B2B32');
    bg.addColorStop(1, '#09090B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Perspective highway vanishing point at top-center
    const vx = w * 0.52, vy = h * 0.18;
    ctx.fillStyle = '#1E1E24';
    ctx.beginPath();
    ctx.moveTo(vx - w * 0.08, vy); ctx.lineTo(vx + w * 0.08, vy);
    ctx.lineTo(w * 1.06, h); ctx.lineTo(-w * 0.06, h);
    ctx.closePath();
    ctx.fill();

    // Multi-lane divider stripes
    ctx.strokeStyle = 'rgba(244,244,245,0.22)';
    ctx.lineWidth = Math.max(1.5, w * 0.002);
    for (let lane = -2; lane <= 2; lane++) {
      ctx.beginPath();
      ctx.moveTo(vx + lane * w * 0.028, vy);
      ctx.lineTo(vx + lane * w * 0.21, h);
      ctx.stroke();
    }

    // Packed cars in perspective with bright monochrome headlight beams
    for (let row = 0; row < 12; row++) {
      const p = Math.pow((row + 1) / 12, 1.55);
      const ry = lerp(vy + h * 0.04, h * 0.94, p);
      const cw = lerp(w * 0.022, w * 0.11, p);
      const ch = cw * 0.44;
      for (let l = -2; l <= 2; l++) {
        const jitter = (hash2(row, l + 5) - 0.5) * cw * 0.35;
        const cx = lerp(vx + l * w * 0.028, vx + l * w * 0.21, p) + jitter;
        // Headlight / taillight streak
        const lg = ctx.createRadialGradient(cx, ry + ch * 0.5, 1, cx, ry + ch * 0.5, cw * 0.75);
        lg.addColorStop(0, l < 0 ? 'rgba(255,255,255,0.52)' : 'rgba(212,212,216,0.28)');
        lg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = lg;
        ctx.fillRect(cx - cw, ry - ch * 0.3, cw * 2, ch * 1.8);

        ctx.fillStyle = '#09090B';
        roundRect(ctx, cx - cw * 0.5, ry - ch * 0.5, cw, ch, Math.max(2, cw * 0.12));
        ctx.fill();
        ctx.fillStyle = '#E4E4E7';
        ctx.fillRect(cx - cw * 0.36, ry - ch * 0.28, cw * 0.72, ch * 0.22);
      }
    }
    drawHalftoneOverlay(ctx, w, h, Math.max(8, Math.round(w * 0.011)));
    ctx.restore();
  }

  /** High-contrast B&W crowd illuminated by phones / shoppers (for rapid montage & print cards) */
  function drawArchivalCrowd(ctx, w, h) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#27272A');
    g.addColorStop(1, '#09090B');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    for (let row = 0; row < 4; row++) {
      const count = 9 + row * 2;
      const ry = h * (0.30 + row * 0.18);
      for (let i = 0; i < count; i++) {
        const px = ((i + 0.5) / count) * w + (hash2(i, row) - 0.5) * (w * 0.025);
        const sz = w * (0.022 + row * 0.0065);
        const glow = ctx.createRadialGradient(px, ry + sz * 0.4, 2, px, ry, sz * 1.5);
        glow.addColorStop(0, 'rgba(255,255,255,0.42)');
        glow.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = glow;
        ctx.beginPath(); ctx.arc(px, ry, sz * 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = row === 3 ? '#09090B' : '#18181B';
        ctx.beginPath(); ctx.arc(px, ry - sz * 0.42, sz * 0.46, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(px, ry + sz * 0.9, sz * 0.9, Math.PI, 0); ctx.fill();
      }
    }
    drawHalftoneOverlay(ctx, w, h, Math.max(8, Math.round(w * 0.011)));
    ctx.restore();
  }

  /** High-contrast B&W smartphone-in-hands with optional depth-masked hero word */
  function drawArchivalPhoneHands(ctx, w, h, opts = {}) {
    const word = opts.depthWord || '';
    const wordAlpha = opts.wordAlpha !== undefined ? opts.wordAlpha : 1;
    const screenText = opts.screenText || 'Rp0';
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();

    const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.06, w * 0.5, h * 0.5, w * 0.68);
    bg.addColorStop(0, '#36363D');
    bg.addColorStop(0.58, '#16161A');
    bg.addColorStop(1, '#09090B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    if (word && wordAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = wordAlpha;
      ctx.fillStyle = PALETTE.accentLime;
      ctx.font = `800 ${Math.round(w * 0.194)}px "Sora", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(word, w * 0.5, h * 0.34);
      ctx.restore();
    }

    const cx = w * 0.5, cy = h * 0.64;
    const pw = w * 0.468, ph = h * 0.435;
    ctx.fillStyle = '#0A0A0D';
    ctx.beginPath();
    ctx.moveTo(0, h + 15);
    ctx.quadraticCurveTo(cx - pw * 0.7, cy - 8, cx - pw * 0.42, cy - ph * 0.32);
    ctx.lineTo(cx - pw * 0.28, h + 15);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w, h + 15);
    ctx.quadraticCurveTo(cx + pw * 0.7, cy - 8, cx + pw * 0.42, cy - ph * 0.32);
    ctx.lineTo(cx + pw * 0.28, h + 15);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.028);
    roundRect(ctx, -pw * 0.5, -ph * 0.5, pw, ph, Math.max(10, w * 0.026));
    ctx.fillStyle = '#09090B';
    ctx.fill();
    ctx.strokeStyle = '#E4E4E7';
    ctx.lineWidth = Math.max(2, w * 0.003);
    ctx.stroke();

    roundRect(ctx, -pw * 0.44, -ph * 0.41, pw * 0.88, ph * 0.82, Math.max(6, w * 0.012));
    const sg = ctx.createLinearGradient(-pw * 0.4, -ph * 0.4, pw * 0.4, ph * 0.4);
    sg.addColorStop(0, '#27272A');
    sg.addColorStop(0.5, '#52525B');
    sg.addColorStop(1, '#18181B');
    ctx.fillStyle = sg;
    ctx.fill();

    roundRect(ctx, -pw * 0.21, -ph * 0.14, pw * 0.42, ph * 0.28, ph * 0.14);
    ctx.fillStyle = '#F7F7F8';
    ctx.fill();
    ctx.fillStyle = '#09090B';
    ctx.font = `700 ${Math.round(w * 0.037)}px "Space Grotesk", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(screenText, 0, 2);
    ctx.restore();

    drawHalftoneOverlay(ctx, w, h, Math.max(8, Math.round(w * 0.011)));
    ctx.restore();
  }

  /** High-contrast B&W aisle / checkout montage shot */
  function drawArchivalStoreAisle(ctx, w, h) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.44, 10, w * 0.5, h * 0.5, w * 0.65);
    bg.addColorStop(0, '#52525B');
    bg.addColorStop(0.55, '#27272A');
    bg.addColorStop(1, '#09090B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // One-point perspective fluorescent retail aisle
    const vx = w * 0.5, vy = h * 0.46;
    for (let side of [-1, 1]) {
      ctx.fillStyle = '#18181B';
      ctx.beginPath();
      ctx.moveTo(vx + side * w * 0.07, vy - h * 0.12);
      ctx.lineTo(vx + side * w * 0.52, -h * 0.05);
      ctx.lineTo(vx + side * w * 0.52, h * 1.05);
      ctx.lineTo(vx + side * w * 0.07, vy + h * 0.16);
      ctx.closePath();
      ctx.fill();

      // Shelf rows receding to vanishing point
      ctx.strokeStyle = 'rgba(244,244,245,0.34)';
      ctx.lineWidth = Math.max(2, w * 0.0028);
      for (let s = 0; s < 5; s++) {
        const ly = lerp(vy - h * 0.09, vy + h * 0.12, s / 4);
        const ry = lerp(h * 0.08, h * 0.88, s / 4);
        ctx.beginPath();
        ctx.moveTo(vx + side * w * 0.07, ly);
        ctx.lineTo(vx + side * w * 0.5, ry);
        ctx.stroke();
      }
    }
    // Overhead fluorescent light bars
    ctx.fillStyle = '#F4F4F5';
    for (let k = 0; k < 5; k++) {
      const p = Math.pow((k + 1) / 5, 1.7);
      const bw = lerp(w * 0.08, w * 0.44, p);
      const by = lerp(vy - h * 0.14, h * 0.05, p);
      ctx.fillRect(vx - bw * 0.5, by, bw, Math.max(4, h * 0.018 * p));
    }
    drawHalftoneOverlay(ctx, w, h, Math.max(8, Math.round(w * 0.011)));
    ctx.restore();
  }

  // =========================================================================
  // V2B: DETERMINISTIC 3D ARCHITECTURAL STUDIO ENGINE
  // =========================================================================
  function createCamera3D(eye, target, focal, cx, cy) {
    const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
    const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const cross = (a, b) => [
      a[1] * b[2] - a[2] * b[1],
      a[2] * b[0] - a[0] * b[2],
      a[0] * b[1] - a[1] * b[0]
    ];
    const norm = v => {
      const l = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / l, v[1] / l, v[2] / l];
    };
    const fwd = norm(sub(target, eye));
    const right = norm(cross(fwd, [0, 1, 0]));
    const up = cross(right, fwd);

    return {
      eye,
      project(p) {
        const d = sub(p, eye);
        const cz = dot(d, fwd);
        if (cz <= 0.15) return null;
        return {
          x: cx + (dot(d, right) / cz) * focal,
          y: cy - (dot(d, up) / cz) * focal,
          z: cz
        };
      }
    };
  }

  function drawStudioCyclorama(ctx, w, h, darkMix) {
    const bgR = Math.round(lerp(247, 9, darkMix));
    const bgG = Math.round(lerp(247, 9, darkMix));
    const bgB = Math.round(lerp(248, 11, darkMix));
    const g = ctx.createRadialGradient(w * 0.46, h * 0.44, w * 0.04, w * 0.5, h * 0.55, w * 0.72);
    g.addColorStop(0, `rgb(${Math.min(255, bgR + 8)}, ${Math.min(255, bgG + 8)}, ${Math.min(255, bgB + 10)})`);
    g.addColorStop(1, `rgb(${Math.max(0, bgR - 12)}, ${Math.max(0, bgG - 12)}, ${Math.max(0, bgB - 8)})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  function drawFloorGrid3D(ctx, cam, halfCount, step, darkMix) {
    ctx.save();
    ctx.strokeStyle = darkMix > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(9,9,11,0.065)';
    ctx.lineWidth = 1.4;
    const lim = halfCount * step;
    for (let g = -halfCount; g <= halfCount; g++) {
      const a1 = cam.project([g * step, 0, -lim]);
      const a2 = cam.project([g * step, 0, lim]);
      if (a1 && a2) { ctx.beginPath(); ctx.moveTo(a1.x, a1.y); ctx.lineTo(a2.x, a2.y); ctx.stroke(); }
      const b1 = cam.project([-lim, 0, g * step]);
      const b2 = cam.project([lim, 0, g * step]);
      if (b1 && b2) { ctx.beginPath(); ctx.moveTo(b1.x, b1.y); ctx.lineTo(b2.x, b2.y); ctx.stroke(); }
    }
    ctx.restore();
  }

  function drawPoly(ctx, pts, fill, stroke = null) {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.25;
      ctx.stroke();
    }
  }

  function renderBoxes3D(ctx, cam, boxes, darkMix, glowPoint = null, w = 1920, h = 1080) {
    const eye = cam.eye;
    const sorted = boxes.map(b => {
      const dx = b.cx - eye[0], dy = (b.h * 0.5) - eye[1], dz = b.cz - eye[2];
      return { ...b, camDist: dx * dx + dy * dy + dz * dz };
    });
    sorted.sort((a, b) => b.camDist - a.camDist);

    // Optional lime floor bounce light during dark-flip
    if (darkMix > 0.08 && glowPoint) {
      const gp = cam.project(glowPoint);
      if (gp) {
        const lg = ctx.createRadialGradient(gp.x, gp.y, 16, gp.x, gp.y, w * 0.28);
        lg.addColorStop(0, `rgba(163, 230, 53, ${0.34 * darkMix})`);
        lg.addColorStop(1, 'rgba(163, 230, 53, 0)');
        ctx.fillStyle = lg;
        ctx.fillRect(0, 0, w, h);
      }
    }

    for (const b of sorted) {
      const hx = b.sx * 0.5, hz = b.sz * 0.5;
      const y0 = b.y0 || 0;
      const y1 = y0 + b.h;
      const b0 = cam.project([b.cx - hx, y0, b.cz - hz]);
      const b1 = cam.project([b.cx + hx, y0, b.cz - hz]);
      const b2 = cam.project([b.cx + hx, y0, b.cz + hz]);
      const b3 = cam.project([b.cx - hx, y0, b.cz + hz]);
      const t0 = cam.project([b.cx - hx, y1, b.cz - hz]);
      const t1 = cam.project([b.cx + hx, y1, b.cz - hz]);
      const t2 = cam.project([b.cx + hx, y1, b.cz + hz]);
      const t3 = cam.project([b.cx - hx, y1, b.cz + hz]);
      if (!b0 || !b1 || !b2 || !b3 || !t0 || !t1 || !t2 || !t3) continue;

      if (y0 === 0) {
        const sh = Math.min(b.h * 0.34, 1.35);
        const s1 = cam.project([b.cx + hx + sh, 0, b.cz - hz + sh * 0.45]);
        const s2 = cam.project([b.cx + hx + sh, 0, b.cz + hz + sh * 0.45]);
        if (s1 && s2) {
          drawPoly(ctx, [b1, s1, s2, b2], darkMix > 0.5 ? 'rgba(0,0,0,0.45)' : 'rgba(9,9,11,0.088)');
        }
      }

      let cTop, cFront, cSide, cStroke;
      if (b.kind === 'lime') {
        cTop = PALETTE.accentLimeLit;
        cFront = PALETTE.accentLime;
        cSide = PALETTE.accentLimeDeep;
        cStroke = darkMix > 0.4 ? 'rgba(190,242,100,0.34)' : 'rgba(9,9,11,0.18)';
      } else if (b.kind === 'coral') {
        cTop = darkMix > 0.4 ? '#DC2626' : PALETTE.accentCoralLit;
        cFront = PALETTE.accentCoral;
        cSide = PALETTE.accentCoralDeep;
        cStroke = 'rgba(9,9,11,0.15)';
      } else if (b.kind === 'ink') {
        const topV = Math.round(lerp(42, 70, darkMix));
        const frV = Math.round(lerp(20, 44, darkMix));
        const sdV = Math.round(lerp(12, 28, darkMix));
        cTop = `rgb(${topV},${topV},${topV + 4})`;
        cFront = `rgb(${frV},${frV},${frV + 4})`;
        cSide = `rgb(${sdV},${sdV},${sdV + 4})`;
        cStroke = darkMix > 0.4 ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)';
      } else if (b.kind === 'road') {
        const rv = Math.round(lerp(222, 22, darkMix));
        cTop = `rgb(${rv},${rv},${rv + 3})`;
        cFront = `rgb(${rv - 14},${rv - 14},${rv - 10})`;
        cSide = `rgb(${rv - 24},${rv - 24},${rv - 20})`;
        cStroke = null;
      } else {
        const topV = Math.round(lerp(255, 36, darkMix));
        const frV = Math.round(lerp(232, 25, darkMix));
        const sdV = Math.round(lerp(206, 17, darkMix));
        cTop = `rgb(${topV},${topV},${topV + 2})`;
        cFront = `rgb(${frV},${frV},${frV + 3})`;
        cSide = `rgb(${sdV},${sdV},${sdV + 4})`;
        cStroke = darkMix > 0.4 ? 'rgba(255,255,255,0.06)' : 'rgba(9,9,11,0.075)';
      }

      drawPoly(ctx, [b3, b2, t2, t3], cFront, cStroke);
      if (eye[0] < b.cx) drawPoly(ctx, [b0, b3, t3, t0], cSide, cStroke);
      else drawPoly(ctx, [b2, b1, t1, t2], cSide, cStroke);
      drawPoly(ctx, [t0, t1, t2, t3], cTop, cStroke);
    }
  }

  function drawSpatialLeader3D(ctx, anchor, text, color, side = 'right', alpha = 1.0, scale = 1.0) {
    if (!anchor || alpha <= 0.02) return;
    const minY = Math.round(140 * scale);
    const py = Math.max(minY, anchor.y);
    const dx = (side === 'right' ? 1 : -1) * Math.round(52 * scale);
    const run = (side === 'right' ? 1 : -1) * Math.round(240 * scale);
    const dy = Math.round(52 * scale);

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(2, 3.2 * scale);
    ctx.beginPath();
    ctx.moveTo(anchor.x, py);
    ctx.lineTo(anchor.x + dx, py - dy);
    ctx.lineTo(anchor.x + dx + run, py - dy);
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.font = `700 ${Math.round(38 * scale)}px "Space Grotesk", sans-serif`;
    ctx.textAlign = side === 'right' ? 'left' : 'right';
    ctx.textBaseline = 'bottom';
    ctx.fillText(text, anchor.x + dx + (side === 'right' ? 8 * scale : -8 * scale), py - dy - 10 * scale);
    ctx.restore();
  }

  /**
   * Reusable Architectural 3D Diorama: Hotelling's Street Equilibrium
   * Shows matte-paper urban boulevard + two hero 3D storefronts sliding from separated ends to locked center equilibrium!
   */
  function renderHotellingStreet3D(ctx, w, h, localT, darkMix = 0, opts = {}) {
    const scale = w / 1920;
    const slideP = opts.slideProgress !== undefined ? opts.slideProgress : easeInOutCubic(invLerp(0.15, 2.2, localT));

    drawStudioCyclorama(ctx, w, h, darkMix);

    // Optional subtle dimmed street-crowd archival backdrop on right half during dark-flip (smooth alpha blend, zero center seam)
    if (darkMix > 0.12) {
      const aMix = clamp((darkMix - 0.12) / 0.88);
      ctx.save();
      ctx.globalAlpha = 0.22 * aMix * aMix;
      ctx.translate(w * 0.50, 0);
      drawArchivalCrowd(ctx, w * 0.50, h);
      ctx.restore();

      const bgR = Math.round(lerp(247, 9, darkMix));
      const bgG = Math.round(lerp(247, 9, darkMix));
      const bgB = Math.round(lerp(248, 11, darkMix));
      const fade = ctx.createLinearGradient(w * 0.48, 0, w * 0.78, 0);
      fade.addColorStop(0, `rgba(${bgR},${bgG},${bgB},1)`);
      fade.addColorStop(1, `rgba(${bgR},${bgG},${bgB},0.16)`);
      ctx.save();
      ctx.globalAlpha = aMix;
      ctx.fillStyle = fade;
      ctx.fillRect(w * 0.48, 0, w * 0.52, h);
      ctx.restore();
    }

    const az = lerp(-0.56, -0.22, easeInOutCubic(invLerp(0.0, 2.8, localT))) + 0.08 * darkMix;
    const el = lerp(0.46, 0.52, easeInOutCubic(invLerp(0.0, 2.5, localT))) - 0.05 * darkMix;
    const dist = lerp(18.6, 15.8, easeOutCubic(invLerp(0.0, 2.2, localT))) + 2.6 * darkMix;
    const lookY = lerp(1.25, 1.55, easeOutCubic(invLerp(0.0, 2.2, localT)));
    const centerX = lerp(w * 0.5, w * 0.29, darkMix);

    const eye = [
      Math.sin(az) * Math.cos(el) * dist,
      Math.sin(el) * dist + lookY * 0.4,
      Math.cos(az) * Math.cos(el) * dist
    ];
    const cam = createCamera3D(eye, [0, lookY, 0], 1520 * scale, centerX, h * 0.56);
    drawFloorGrid3D(ctx, cam, 8, 1.2, darkMix);

    const boxes = [];
    // Central architectural boulevard strip
    boxes.push({ cx: 0, cz: 0, sx: 12.6, sz: 1.55, h: 0.14, kind: 'road' });

    // Customer neighborhood blocks flanking north & south of the avenue (matte-paper architectural context)
    for (let i = -5; i <= 5; i++) {
      for (const zRow of [-2.4, -4.0, 2.3, 3.85]) {
        const seed = hash2(i + 12, zRow + 7);
        const hBlock = 0.42 + seed * 0.85 + Math.sin(localT * 1.8 + seed * 6) * 0.03;
        boxes.push({
          cx: i * 1.12,
          cz: zRow,
          sx: 0.78,
          sz: 0.92,
          h: hBlock,
          kind: 'crowd'
        });
      }
    }

    // Two Hero Retail Storefronts sliding from opposite ends (-3.8 / +3.8) into locked center equilibrium (-0.82 / +0.82)!
    const storeAX = lerp(-3.6, -0.82, slideP);
    const storeBX = lerp(3.6, 0.82, slideP);
    boxes.push({ cx: storeAX, cz: -0.05, sx: 1.42, sz: 1.24, h: 2.35, kind: 'ink' });
    boxes.push({ cx: storeBX, cz: -0.05, sx: 1.42, sz: 1.24, h: 2.65, kind: 'lime' });

    // Subtle coral tension marker hovering between them once locked adjacent
    const clashP = easeOutCubic(invLerp(0.65, 1.0, slideP));
    if (clashP > 0.02 && darkMix < 0.85) {
      boxes.push({ cx: 0, cz: -0.05, sx: 0.24, sz: 1.1, h: lerp(0.05, 1.45, clashP), kind: 'coral' });
    }

    renderBoxes3D(ctx, cam, boxes, darkMix, [0.4, 0, 0], w, h);

    // Minimal 3D spatial leader tags during sunlit studio phase (<= 2 active text elements!)
    const tagAlpha = easeOutCubic(invLerp(0.4, 1.0, localT)) * (1 - easeOutCubic(invLerp(0.05, 0.45, darkMix)));
    if (tagAlpha > 0.02) {
      const aTop = cam.project([storeBX, 2.85, -0.05]);
      drawSpatialLeader3D(ctx, aTop, 'TITIK TENGAH · 50%+', PALETTE.inkDark, 'right', tagAlpha, scale);

      const bTop = cam.project([storeAX, 2.55, -0.05]);
      drawSpatialLeader3D(ctx, bTop, 'TERKUNCI < 15M', PALETTE.accentCoral, 'left', tagAlpha * clashP, scale);
    }

    return { cam, storeAX, storeBX };
  }

  /**
   * Reusable Architectural 3D Diorama: Whale Pyramid vs Fixed Price Ceiling
   */
  function renderWhalePlaza3D(ctx, w, h, localT, darkMix = 0) {
    const scale = w / 1920;
    drawStudioCyclorama(ctx, w, h, darkMix);

    const az = lerp(-0.74, -0.34, easeInOutCubic(invLerp(0.0, 2.8, localT))) + 0.06 * darkMix;
    const el = lerp(0.42, 0.51, easeInOutCubic(invLerp(0.0, 2.5, localT))) - 0.05 * darkMix;
    const dist = lerp(18.0, 16.0, easeOutCubic(invLerp(0.0, 2.0, localT))) + 2.2 * darkMix;
    const lookY = lerp(2.1, 2.6, easeInOutCubic(invLerp(0.0, 2.5, localT)));
    const centerX = lerp(w * 0.5, w * 0.27, darkMix);

    const eye = [
      Math.sin(az) * Math.cos(el) * dist,
      Math.sin(el) * dist + lookY * 0.5,
      Math.cos(az) * Math.cos(el) * dist
    ];
    const cam = createCamera3D(eye, [0.2, lookY, 0], 1510 * scale, centerX, h * 0.55);
    drawFloorGrid3D(ctx, cam, 6, 1.1, darkMix);

    const whaleRise = easeOutCubic(invLerp(0.1, 1.4, localT));
    const coralRise = easeOutCubic(invLerp(0.9, 1.8, localT));
    const boxes = [];
    for (let gx = -3; gx <= 4; gx++) {
      for (let gz = -3; gz <= 4; gz++) {
        const isWhale = (gx === 1 && gz === 0) || (gx === 2 && gz === -1);
        const seed = hash2(gx + 10, gz + 10);
        let bh = 0.28 + seed * 0.34 + Math.sin(localT * 2.2 + seed * 6) * 0.04;
        if (isWhale) bh = lerp(0.6, gx === 1 ? 5.8 : 4.4, whaleRise);
        boxes.push({
          cx: (gx - 0.5) * 0.92 - 0.6,
          cz: (gz - 0.5) * 0.92,
          sx: isWhale ? 0.72 : 0.62,
          sz: isWhale ? 0.72 : 0.62,
          h: bh,
          kind: isWhale ? 'lime' : 'crowd'
        });
      }
    }
    if (coralRise > 0.01) {
      boxes.push({ cx: 4.5, cz: 0.4, sx: 1.85, sz: 1.85, h: lerp(0.05, 1.55, coralRise), kind: 'coral' });
    }
    renderBoxes3D(ctx, cam, boxes, darkMix, [0.5, 0, -0.4], w, h);

    const a1 = easeOutCubic(invLerp(0.4, 0.9, localT)) * (1 - darkMix);
    if (a1 > 0.02) {
      drawSpatialLeader3D(ctx, cam.project([0.35, lerp(0.6, 5.8, whaleRise) + 0.2, -0.45]), '2% WHALES', PALETTE.inkDark, 'right', a1, scale);
    }
    return { cam };
  }

  // =========================================================================
  // SIGNATURE LIVE CROSS-SCENE SPLIT-SHUTTER BUMPER
  // =========================================================================
  function drawSplitShutter(ctx, w, h, progress, title = 'HUKUM HOTELLING') {
    const p = clamp(progress);
    if (p <= 0 || p >= 1) return;
    // 0.00..0.24 snap shut, 0.24..0.76 hold chapter title band, 0.76..1.00 peel open
    let closed;
    if (p < 0.24) closed = easeOutCubic(p / 0.24);
    else if (p <= 0.76) closed = 1.0;
    else closed = 1.0 - easeInOutCubic((p - 0.76) / 0.24);

    const shH = (h * 0.52) * closed;
    ctx.save();
    // Dual Electric-Lime shutters with crisp dark leading edges
    ctx.fillStyle = PALETTE.accentLime;
    ctx.fillRect(0, 0, w, shH);
    ctx.fillRect(0, h - shH, w, shH);
    ctx.fillStyle = PALETTE.inkDark;
    const edgeH = Math.max(4, h * 0.007);
    ctx.fillRect(0, shH - edgeH, w, edgeH);
    ctx.fillRect(0, h - shH, w, edgeH);

    // Center Obsidian chapter title band
    if (closed > 0.62) {
      const bP = (closed - 0.62) / 0.38;
      const bandH = h * 0.255 * bP;
      ctx.fillStyle = PALETTE.inkDark;
      ctx.fillRect(0, h * 0.5 - bandH * 0.5, w, bandH);

      if (bP > 0.45) {
        const tA = clamp((bP - 0.45) / 0.55);
        ctx.globalAlpha = tA;
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 ${Math.round(w * 0.056)}px "Sora", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(title, w * 0.5, h * 0.5 - h * 0.014);

        const ruleP = p < 0.24 ? 0.3 : (p <= 0.76 ? easeOutCubic((p - 0.24) / 0.38) : 1.0);
        const rw = w * 0.29 * ruleP;
        ctx.fillStyle = PALETTE.accentLime;
        roundRect(ctx, w * 0.5 - rw * 0.5, h * 0.5 + h * 0.055, rw, Math.max(6, h * 0.011), 6);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  global.BedahSistemV2 = {
    PALETTE,
    clamp, lerp, invLerp, easeOutCubic, easeInOutCubic, easeOutBack, hash2, roundRect,
    drawPaperGrain, drawFilmGrain,
    drawCuttingMat, drawTapedPhotoPrint, drawTornDossier, drawWetHighlighter,
    drawRedMarkerLoop, drawMillimeterSheet, drawInkCurve, drawTiltedStamp,
    drawArchivalStreetStorefronts, drawArchivalHighwayTraffic, drawArchivalCrowd,
    drawArchivalPhoneHands, drawArchivalStoreAisle,
    createCamera3D, drawStudioCyclorama, drawFloorGrid3D, renderBoxes3D, drawSpatialLeader3D,
    renderHotellingStreet3D, renderWhalePlaza3D,
    drawSplitShutter
  };
})(typeof window !== 'undefined' ? window : globalThis);
