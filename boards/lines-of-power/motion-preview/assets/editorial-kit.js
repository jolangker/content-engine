/**
 * Reusable Editorial & Off-Map Visual Kit for Lines of Power v3 (Chiaroscuro Living Atlas).
 *
 * Provides deterministic, zero-randomness 1920x1080 Canvas renderers for:
 *   1. Warm Archival Vellum Chronicle Plates (copperplate engraving + Newsreader quote + vermilion highlight + wax seal)
 *   2. Warm Vellum Quantitative / Logistics System Diagrams (graduated ruler + engraved tracks)
 *   3. Obsidian Astrolabe Desk Institutional / Succession Diagrams (brass-studded vellum charters)
 *   4. 2.5D Painterly Chiaroscuro Cutaways (seeded embers, slow parallax push, cohesive cinema grade)
 *   5. 3D Diorama Screen-Space Telemetry Overlay (pixel-locked brass ballistic arcs & vertical spatial pins)
 */
(function (global) {
  'use strict';

  const PALETTE = {
    obsidian: '#080C12',
    obsidianDesk: '#11161E',
    vellum: '#ECE2CC',
    vellumShade: '#DFD2B6',
    ironGall: '#1C1915',
    inkMuted: '#4A3F32',
    prussian: '#2A4868',
    crimson: '#C43140',
    amber: '#C7882C',
    cobalt: '#3C74C4',
    teal: '#3DA896',
    brass: '#E8B93A',
    brassDeep: '#B88926',
    statGold: '#F2D785',
    frontier: '#F3F6FA',
  };

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeOutQuart = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 4);
  const easeInOutCubic = (t) => {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };

  function hash2(ix, iy) {
    let h = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + 1453;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
  }

  function vnoise(x, y) {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const fx = x - ix;
    const fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    return lerp(
      lerp(hash2(ix, iy), hash2(ix + 1, iy), ux),
      lerp(hash2(ix, iy + 1), hash2(ix + 1, iy + 1), ux),
      uy
    );
  }

  function fbm(x, y, oct) {
    let v = 0;
    let amp = 0.5;
    let freq = 1;
    for (let i = 0; i < (oct || 3); i++) {
      v += amp * vnoise(x * freq, y * freq);
      freq *= 2.05;
      amp *= 0.5;
    }
    return v;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Deterministic cache of aged laid-paper Warm Archival Vellum sheets
  const vellumCache = new Map();
  function getVellumCanvas(W, H) {
    const key = `${W}x${H}`;
    if (vellumCache.has(key)) return vellumCache.get(key);
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const ctx = c.getContext('2d');

    // Bake laid-paper grain at 1/2 resolution for speed & smooth organic paper feel
    const bw = Math.max(320, Math.round(W / 2));
    const bh = Math.max(180, Math.round(H / 2));
    const buf = document.createElement('canvas');
    buf.width = bw;
    buf.height = bh;
    const bctx = buf.getContext('2d');
    const img = bctx.createImageData(bw, bh);
    const d = img.data;
    for (let y = 0; y < bh; y++) {
      const laid = y % 3 === 0 ? -3 : 0;
      for (let x = 0; x < bw; x++) {
        const cloud = fbm(x * 0.016, y * 0.016, 3);
        const grain = (hash2(x, y) - 0.5) * 9;
        const dx = (x - bw * 0.5) / (bw * 0.5);
        const dy = (y - bh * 0.5) / (bh * 0.5);
        const edge = clamp((dx * dx + dy * dy) * 0.5, 0, 0.65);
        const p = (y * bw + x) * 4;
        d[p] = clamp(238 - edge * 36 + (cloud - 0.5) * 18 + grain + laid, 0, 255);
        d[p + 1] = clamp(228 - edge * 42 + (cloud - 0.5) * 16 + grain + laid, 0, 255);
        d[p + 2] = clamp(204 - edge * 52 + (cloud - 0.5) * 18 + grain + laid, 0, 255);
        d[p + 3] = 255;
      }
    }
    bctx.putImageData(img, 0, 0);
    ctx.drawImage(buf, 0, 0, W, H);

    const s = W / 1920;
    // Double antique folio hairline borders & brass corner dots
    ctx.strokeStyle = 'rgba(72, 54, 36, 0.24)';
    ctx.lineWidth = 2.4 * s;
    ctx.strokeRect(48 * s, 44 * s, W - 96 * s, H - 88 * s);
    ctx.strokeStyle = 'rgba(72, 54, 36, 0.13)';
    ctx.lineWidth = 1.4 * s;
    ctx.strokeRect(60 * s, 56 * s, W - 120 * s, H - 112 * s);

    ctx.fillStyle = 'rgba(148, 108, 52, 0.36)';
    for (const [cx, cy] of [
      [54 * s, 50 * s],
      [W - 54 * s, 50 * s],
      [54 * s, H - 50 * s],
      [W - 54 * s, H - 50 * s],
    ]) {
      ctx.beginPath();
      ctx.arc(cx, cy, 5 * s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle book-fold vertical folio crease
    const crease = ctx.createLinearGradient(W * 0.43, 0, W * 0.47, 0);
    crease.addColorStop(0, 'rgba(65, 48, 30, 0)');
    crease.addColorStop(0.5, 'rgba(65, 48, 30, 0.055)');
    crease.addColorStop(1, 'rgba(65, 48, 30, 0)');
    ctx.fillStyle = crease;
    ctx.fillRect(W * 0.43, 44 * s, W * 0.04, H - 88 * s);

    vellumCache.set(key, c);
    return c;
  }

  // Embossed Crimson Wax Seal Stamp
  function drawWaxSeal(ctx, x, y, radius, label, alpha) {
    if (alpha <= 0.01) return;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(0.86 + 0.14 * alpha, 0.86 + 0.14 * alpha);
    ctx.globalAlpha = alpha;
    ctx.shadowColor = 'rgba(42, 24, 16, 0.34)';
    ctx.shadowBlur = radius * 0.28;
    ctx.shadowOffsetY = radius * 0.12;

    ctx.fillStyle = '#9E1F2B';
    ctx.beginPath();
    for (let a = 0; a < 28; a++) {
      const ang = (a / 28) * Math.PI * 2;
      const rad = radius * (1.0 + Math.sin(a * 3.1) * 0.065 + Math.cos(a * 5.2) * 0.042);
      if (a === 0) ctx.moveTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
      else ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = 'transparent';

    const sg = ctx.createRadialGradient(-radius * 0.25, -radius * 0.28, radius * 0.1, 0, 0, radius * 0.94);
    sg.addColorStop(0, '#D44250');
    sg.addColorStop(0.65, '#A62230');
    sg.addColorStop(1, '#6E141D');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.76, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 206, 182, 0.40)';
    ctx.lineWidth = Math.max(1.4, radius * 0.045);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.67, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(248, 212, 180, 0.66)';
    ctx.font = `700 ${Math.round(radius * 0.44)}px "Newsreader", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label || '1453', 0, radius * 0.03);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    ctx.restore();
  }

  /**
   * 1. Illuminated Warm Archival Vellum Chronicle Plate (1920x1080 scaled cleanly)
   */
  function drawChroniclePlate(ctx, W, H, opts) {
    const s = W / 1920;
    const o = Object.assign(
      {
        engravingImg: null,
        quoteLines: ['A single stone shot', 'shattered seven feet', 'of solid masonry.'],
        highlightLineIndex: 2,
        highlightProgress: 1.0,
        enterProgress: 1.0,
        sealProgress: 1.0,
        driftProgress: 0.0,
        ruleProgress: 1.0,
        citation: 'NICOLÒ BARBARO · VENETIAN DIARY, MAY 1453',
        sealText: '1453',
      },
      opts || {}
    );

    ctx.drawImage(getVellumCanvas(W, H), 0, 0);

    const drift = clamp(o.driftProgress, 0, 1);
    const medIn = easeOutQuart(o.enterProgress);
    const cx = 474 * s;
    const cy = 540 * s;
    const rx = 316 * s;
    const ry = 376 * s;

    // Left hero: Triple-ruled baroque oval copperplate cartouche
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(0.95 + 0.05 * medIn, 0.95 + 0.05 * medIn);
    ctx.globalAlpha = medIn;

    ctx.strokeStyle = '#2B231B';
    ctx.lineWidth = 4.4 * s;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(43, 35, 27, 0.45)';
    ctx.lineWidth = 1.8 * s;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx - 14 * s, ry - 14 * s, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = PALETTE.brassDeep;
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx - 24 * s, ry - 24 * s, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 0, rx - 30 * s, ry - 30 * s, 0, 0, Math.PI * 2);
    ctx.clip();

    if (o.engravingImg && o.engravingImg.complete && o.engravingImg.naturalWidth > 0) {
      // Multiply-blend copperplate engraving cleanly onto warm vellum ground with archival rostrum optical drift
      ctx.fillStyle = '#EAE0CA';
      ctx.fillRect(-rx, -ry, rx * 2, ry * 2);
      const iw = o.engravingImg.naturalWidth;
      const ih = o.engravingImg.naturalHeight;
      const rostrumZoom = lerp(1.0, 1.15, drift);
      const panX = lerp(22 * s, -28 * s, drift);
      const panY = lerp(16 * s, -22 * s, drift);
      const drawDim = Math.max(rx * 2.15, ry * 2.15) * rostrumZoom;
      const scaleImg = Math.max(drawDim / iw, drawDim / ih);
      const dw = iw * scaleImg;
      const dh = ih * scaleImg;
      ctx.globalCompositeOperation = 'multiply';
      ctx.drawImage(o.engravingImg, -dw * 0.5 + panX, -dh * 0.5 + panY, dw, dh);
      ctx.globalCompositeOperation = 'source-over';
    } else {
      ctx.fillStyle = '#E4D8BD';
      ctx.fillRect(-rx, -ry, rx * 2, ry * 2);
    }
    ctx.restore();
    ctx.restore();

    // Right half: Primary-Source Quote + Organic Vermilion Brush Highlight + Citation + Wax Seal
    const qIn = easeOutCubic(clamp((o.enterProgress - 0.08) / 0.75, 0, 1));
    const hi = easeInOutCubic(o.highlightProgress);
    const qx = 900 * s;
    const baseY = 412 * s;
    const lineStep = 94 * s;

    ctx.save();
    ctx.globalAlpha = qIn;

    // Classical opening quotation mark
    ctx.font = `600 ${Math.round(196 * s)}px "Newsreader", Georgia, serif`;
    ctx.fillStyle = 'rgba(196, 49, 64, 0.24)';
    ctx.fillText('“', 862 * s, 368 * s);

    ctx.font = `italic 600 ${Math.round(72 * s)}px "Newsreader", Georgia, serif`;

    // Organic vermilion ink brush highlight behind target line
    if (hi > 0 && o.quoteLines[o.highlightLineIndex]) {
      const targetText = o.quoteLines[o.highlightLineIndex];
      const textW = ctx.measureText(targetText).width;
      const hy = baseY + o.highlightLineIndex * lineStep;
      const hw = (textW + 22 * s) * hi;
      ctx.fillStyle = 'rgba(196, 49, 64, 0.19)';
      ctx.beginPath();
      ctx.moveTo(qx - 10 * s, hy - 58 * s);
      ctx.lineTo(qx - 10 * s + hw, hy - 62 * s);
      ctx.lineTo(qx - 14 * s + hw, hy + 16 * s);
      ctx.lineTo(qx - 12 * s, hy + 18 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = PALETTE.crimson;
      ctx.fillRect(qx - 10 * s, hy + 15 * s, hw, 5.5 * s);
    }

    ctx.fillStyle = PALETTE.ironGall;
    o.quoteLines.forEach((line, idx) => {
      ctx.fillText(line, qx, baseY + idx * lineStep);
    });

    // Brass divider & JetBrains Mono citation (rule sweeps smoothly on speaker attribution)
    const ruleIn = easeOutCubic(clamp(o.ruleProgress, 0, 1));
    const attrY = baseY + o.quoteLines.length * lineStep + 34 * s;
    ctx.fillStyle = PALETTE.brassDeep;
    ctx.fillRect(qx, attrY - 36 * s, 96 * s * ruleIn, 5 * s);
    ctx.font = `500 ${Math.round(30 * s)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.fillText(o.citation, qx, attrY + 18 * s);
    ctx.restore();

    // Embossed crimson wax seal stamp at lower-right
    drawWaxSeal(ctx, 1650 * s, 826 * s, 72 * s, o.sealText, easeOutQuart(o.sealProgress));
  }

  // Engraved horse-archer & ox-wagon primitives for Warm Vellum Logistics Diagram
  function drawMountedArcher(ctx, x, y, scale, gallopPhase, color, hasRider) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    const leg = Math.sin(gallopPhase) * 7.5;
    const bob = Math.cos(gallopPhase * 2) * 1.4;
    ctx.translate(0, bob);

    ctx.beginPath();
    ctx.ellipse(0, -17, 18, 7.8, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(10, -21);
    ctx.quadraticCurveTo(18, -32, 23, -34);
    ctx.lineTo(30, -28);
    ctx.lineTo(25, -24);
    ctx.lineTo(18, -15);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 3.0;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(10, -12); ctx.lineTo(14 + leg * 0.6, -5); ctx.lineTo(16 + leg, 2);
    ctx.moveTo(6, -11);  ctx.lineTo(3 - leg * 0.4, -4);  ctx.lineTo(1 - leg * 0.7, 2);
    ctx.moveTo(-11, -12); ctx.lineTo(-14 - leg * 0.5, -5); ctx.lineTo(-17 - leg, 2);
    ctx.moveTo(-7, -11); ctx.lineTo(-4 + leg * 0.4, -4);  ctx.lineTo(-1 + leg * 0.7, 2);
    ctx.stroke();

    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(-17, -19);
    ctx.quadraticCurveTo(-26, -16 + leg * 0.3, -29, -8);
    ctx.stroke();

    if (hasRider) {
      ctx.beginPath();
      ctx.moveTo(-4, -22); ctx.lineTo(6, -22); ctx.lineTo(9, -37); ctx.lineTo(-2, -37);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(4, -42, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(1, -45); ctx.lineTo(4, -51); ctx.lineTo(7, -45); ctx.closePath(); ctx.fill();
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(13, -36, 9, -1.25, 1.15); ctx.stroke();
      ctx.lineWidth = 0.9;
      ctx.beginPath(); ctx.moveTo(16, -44); ctx.lineTo(16, -28); ctx.stroke();
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-4, -30); ctx.lineTo(-12, -23); ctx.stroke();
    }
    ctx.restore();
  }

  function drawDetailedWagon(ctx, x, y, scale, wheelAng, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.beginPath();
    ctx.roundRect(-42, -38, 56, 24, [12, 12, 2, 2]);
    ctx.fill();
    ctx.strokeStyle = PALETTE.vellum;
    ctx.lineWidth = 1.1;
    for (const rx of [-28, -14, 0]) {
      ctx.beginPath(); ctx.moveTo(rx, -37); ctx.lineTo(rx, -14); ctx.stroke();
    }
    ctx.fillStyle = color;
    ctx.fillRect(-44, -15, 62, 7);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.8;
    for (const wx of [-28, 4]) {
      ctx.beginPath(); ctx.arc(wx, -3, 11, 0, Math.PI * 2); ctx.stroke();
      ctx.lineWidth = 1.4;
      for (let k = 0; k < 4; k++) {
        const a = wheelAng + k * (Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(wx - Math.cos(a) * 10, -3 - Math.sin(a) * 10);
        ctx.lineTo(wx + Math.cos(a) * 10, -3 + Math.sin(a) * 10);
        ctx.stroke();
      }
      ctx.lineWidth = 2.8;
    }
    ctx.beginPath(); ctx.ellipse(36, -16, 15, 9, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(47, -26, 11, 12);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(56, -24); ctx.quadraticCurveTo(63, -31, 59, -35); ctx.stroke();
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(16, -12); ctx.lineTo(44, -22);
    ctx.moveTo(27, -9); ctx.lineTo(27, 7);
    ctx.moveTo(33, -9); ctx.lineTo(35, 7);
    ctx.moveTo(43, -9); ctx.lineTo(43, 7);
    ctx.stroke();
    ctx.restore();
  }

  /**
   * 2. Warm Vellum Quantitative / Logistics System Diagram
   */
  function drawScaleComparison(ctx, W, H, opts) {
    const s = W / 1920;
    const o = Object.assign(
      {
        title: '4× Daily Reach on Grass Alone',
        progress: 1.0,
        animPhase: 0.0,
        topLabel: 'MONGOL REMOUNT STRING (3–5 HORSES)',
        bottomLabel: 'SETTLED OX-DRAWN SUPPLY TRAIN',
        topMax: 100,
        bottomMax: 25,
        unit: 'KM / DAY',
      },
      opts || {}
    );

    ctx.drawImage(getVellumCanvas(W, H), 0, 0);

    const p1 = easeOutCubic(o.progress);
    const leftX = 168 * s;
    const trackW = 1584 * s;
    const scaleMaxW = 1000 * s;

    // Graduated cartographic distance scale ruler (0 — 25 — 50 — 75 — 100 km)
    ctx.strokeStyle = 'rgba(42, 34, 24, 0.24)';
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.moveTo(leftX, 892 * s);
    ctx.lineTo(leftX + scaleMaxW, 892 * s);
    ctx.stroke();

    ctx.font = `500 ${Math.round(25 * s)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = 'rgba(72, 58, 42, 0.76)';
    for (let i = 0; i <= 4; i++) {
      const gx = leftX + i * (scaleMaxW / 4);
      ctx.strokeStyle = 'rgba(42, 34, 24, 0.12)';
      ctx.beginPath(); ctx.moveTo(gx, 304 * s); ctx.lineTo(gx, 892 * s); ctx.stroke();
      ctx.strokeStyle = 'rgba(42, 34, 24, 0.38)';
      ctx.beginPath(); ctx.moveTo(gx, 892 * s); ctx.lineTo(gx, 912 * s); ctx.stroke();
      ctx.textAlign = 'center';
      ctx.fillText(`${i * 25} km`, gx, 948 * s);
    }
    ctx.textAlign = 'left';

    // Editorial Serif Title
    ctx.font = `600 ${Math.round(84 * s)}px "Newsreader", Georgia, serif`;
    ctx.fillStyle = PALETTE.ironGall;
    ctx.fillText(o.title, 164 * s, 204 * s);
    ctx.fillStyle = PALETTE.crimson;
    ctx.fillRect(164 * s, 230 * s, 260 * s * Math.min(1, p1 * 1.6), 7 * s);

    // TRACK 1: Mongol Mounted Archer + 3 Tethered Remount Horses
    const mongolW = scaleMaxW * p1;
    ctx.fillStyle = 'rgba(196, 49, 64, 0.11)';
    ctx.fillRect(leftX, 354 * s, trackW, 198 * s);
    ctx.strokeStyle = 'rgba(196, 49, 64, 0.24)';
    ctx.lineWidth = 1.8 * s;
    ctx.strokeRect(leftX, 354 * s, trackW, 198 * s);
    ctx.fillStyle = PALETTE.crimson;
    ctx.fillRect(leftX, 530 * s, mongolW, 22 * s);

    // Engraved steppe grass tufts
    ctx.strokeStyle = 'rgba(140, 48, 42, 0.28)';
    ctx.lineWidth = 2.2 * s;
    for (let gx = leftX + 24 * s; gx < leftX + mongolW; gx += 44 * s) {
      ctx.beginPath();
      ctx.moveTo(gx, 530 * s); ctx.lineTo(gx - 6 * s, 512 * s);
      ctx.moveTo(gx, 530 * s); ctx.lineTo(gx + 8 * s, 516 * s);
      ctx.stroke();
    }

    const leadX = leftX + 60 * s + mongolW;
    if (mongolW > 180 * s) {
      ctx.strokeStyle = 'rgba(196, 49, 64, 0.45)';
      ctx.lineWidth = 2.6 * s;
      ctx.beginPath();
      ctx.moveTo(leadX - 12 * s, 464 * s);
      ctx.lineTo(Math.max(leftX + 24 * s, leadX - 312 * s), 464 * s);
      ctx.stroke();
    }
    for (let hIdx = 0; hIdx < 4; hIdx++) {
      const hx = leadX - hIdx * 104 * s;
      if (hx > leftX + 20 * s) {
        ctx.save();
        ctx.globalAlpha = hIdx === 0 ? 1 : 0.78 - hIdx * 0.14;
        drawMountedArcher(ctx, hx, 516 * s, 2.04 * s, o.animPhase * 14 - hIdx * 1.1, PALETTE.crimson, hIdx === 0);
        ctx.restore();
      }
    }

    // Track 1 concise subtitle
    ctx.font = `700 ${Math.round(22 * s)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.fillText(o.topLabel, leftX + 22 * s, 392 * s);

    // TRACK 2: Heavy Ox-Drawn Supply Train
    const wagonW = scaleMaxW * (o.bottomMax / o.topMax) * p1;
    ctx.fillStyle = 'rgba(42, 72, 104, 0.09)';
    ctx.fillRect(leftX, 626 * s, trackW, 198 * s);
    ctx.strokeStyle = 'rgba(42, 72, 104, 0.22)';
    ctx.lineWidth = 1.8 * s;
    ctx.strokeRect(leftX, 626 * s, trackW, 198 * s);
    ctx.fillStyle = PALETTE.prussian;
    ctx.fillRect(leftX, 802 * s, wagonW, 22 * s);
    drawDetailedWagon(ctx, leftX + 100 * s + wagonW, 788 * s, 2.0 * s, o.animPhase * 3.5, PALETTE.prussian);

    ctx.font = `700 ${Math.round(22 * s)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = PALETTE.inkMuted;
    ctx.fillText(o.bottomLabel, leftX + 22 * s, 664 * s);

    // Right-aligned JetBrains Mono figures cleanly in open space
    ctx.font = `700 ${Math.round(52 * s)}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'right';
    ctx.fillStyle = PALETTE.crimson;
    ctx.fillText(`${Math.round(o.topMax * p1)} ${o.unit}`, leftX + trackW - 40 * s, 474 * s);
    ctx.fillStyle = PALETTE.prussian;
    ctx.fillText(`${Math.round(o.bottomMax * p1)} ${o.unit}`, leftX + trackW - 40 * s, 746 * s);
    ctx.textAlign = 'left';
  }

  /**
   * 3. Obsidian Astrolabe Desk Institutional / Succession Diagram
   */
  function drawSuccessionDesk(ctx, W, H, opts) {
    const s = W / 1920;
    const o = Object.assign(
      {
        title: 'One Crown Splits Into Four Khanates',
        rootLabel: 'GREAT KHAN · 1260',
        branchProgress: 1.0,
        splitProgress: 1.0,
        cardsProgress: 1.0,
        nodes: [
          { name: 'GOLDEN HORDE', sub: 'WESTERN STEPPE', color: PALETTE.crimson, emblem: 'crescent', tilt: -0.04 },
          { name: 'ILKHANATE', sub: 'PERSIA & IRAQ', color: PALETTE.amber, emblem: 'sun', tilt: 0.022 },
          { name: 'CHAGATAI', sub: 'CENTRAL ASIA', color: PALETTE.teal, emblem: 'peak', tilt: -0.024 },
          { name: 'YUAN DYNASTY', sub: 'CHINA & MONGOLIA', color: PALETTE.cobalt, emblem: 'seal', tilt: 0.038 },
        ],
      },
      opts || {}
    );

    // Obsidian war-room desk backdrop (radial spotlight only — zero linear banding)
    ctx.fillStyle = PALETTE.obsidianDesk;
    ctx.fillRect(0, 0, W, H);
    const dg = ctx.createRadialGradient(W * 0.5, H * 0.44, 70 * s, W * 0.5, H * 0.5, 1120 * s);
    dg.addColorStop(0, 'rgba(56, 66, 82, 0.38)');
    dg.addColorStop(1, 'rgba(9, 13, 19, 0)');
    ctx.fillStyle = dg;
    ctx.fillRect(0, 0, W, H);

    // Etched brass astrolabe rings in desk surface
    ctx.save();
    ctx.translate(W * 0.5, 556 * s);
    ctx.strokeStyle = 'rgba(232, 185, 58, 0.085)';
    ctx.lineWidth = 2.2 * s;
    for (const r of [280 * s, 460 * s, 680 * s]) {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    }
    for (let a = 0; a < 12; a++) {
      const ang = (a / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * 280 * s, Math.sin(ang) * 280 * s);
      ctx.lineTo(Math.cos(ang) * 680 * s, Math.sin(ang) * 680 * s);
      ctx.stroke();
    }
    ctx.restore();

    const bp = easeOutCubic(o.branchProgress);
    const sp = easeOutQuart(o.splitProgress);
    const cp = easeOutQuart(o.cardsProgress);

    // Top editorial italic title
    ctx.font = `italic 600 ${Math.round(82 * s)}px "Newsreader", Georgia, serif`;
    ctx.fillStyle = PALETTE.vellum;
    ctx.textAlign = 'center';
    ctx.fillText(o.title, W * 0.5, 148 * s);

    // Top Brass-Studded Vellum Root Charter
    ctx.save();
    ctx.translate(W * 0.5, 304 * s);
    ctx.rotate(-0.012);
    ctx.shadowColor = 'rgba(0,0,0,0.54)';
    ctx.shadowBlur = 36 * s;
    ctx.shadowOffsetY = 16 * s;
    ctx.fillStyle = PALETTE.vellum;
    ctx.beginPath();
    ctx.roundRect(-264 * s, -76 * s, 528 * s, 152 * s, 8 * s);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(138, 102, 42, 0.45)';
    ctx.lineWidth = 2.2 * s;
    ctx.strokeRect(-248 * s, -60 * s, 496 * s, 120 * s);

    // Corner brass studs
    ctx.fillStyle = '#C9982E';
    for (const [sx, sy] of [[-244 * s, -56 * s], [244 * s, -56 * s], [-244 * s, 56 * s], [244 * s, 56 * s]]) {
      ctx.beginPath(); ctx.arc(sx, sy, 5.2 * s, 0, Math.PI * 2); ctx.fill();
    }

    // Golden Crown + Crimson Fracture crack
    ctx.fillStyle = '#D49B2A';
    ctx.beginPath();
    ctx.moveTo(-44 * s, -12 * s); ctx.lineTo(-32 * s, -48 * s); ctx.lineTo(-12 * s, -26 * s);
    ctx.lineTo(0, -52 * s); ctx.lineTo(12 * s, -26 * s); ctx.lineTo(32 * s, -48 * s); ctx.lineTo(44 * s, -12 * s);
    ctx.closePath(); ctx.fill();
    if (sp > 0.05) {
      ctx.strokeStyle = PALETTE.crimson;
      ctx.lineWidth = 4.2 * s;
      ctx.beginPath();
      ctx.moveTo(0, -52 * s); ctx.lineTo(-8 * s, -24 * s); ctx.lineTo(6 * s, 4 * s); ctx.lineTo(-4 * s, 66 * s);
      ctx.stroke();
    }
    ctx.font = `800 ${Math.round(44 * s)}px "Barlow Condensed", sans-serif`;
    ctx.fillStyle = PALETTE.ironGall;
    ctx.fillText(o.rootLabel, 0, 44 * s);
    ctx.restore();

    // Branching Fracture Conduits
    const baseXs = [336 * s, 752 * s, 1168 * s, 1584 * s];
    const drifts = [-52 * s, -16 * s, 16 * s, 52 * s];
    const midY = 512 * s;
    const cardTopY = 652 * s;

    ctx.lineCap = 'round';
    o.nodes.forEach((n, i) => {
      const tx = baseXs[i] + drifts[i] * sp;
      ctx.strokeStyle = n.color;
      ctx.lineWidth = 6 * s;
      ctx.beginPath();
      ctx.moveTo(W * 0.5, 384 * s);
      if (bp < 0.45) {
        ctx.lineTo(W * 0.5, lerp(384 * s, midY, bp / 0.45));
      } else {
        const p = (bp - 0.45) / 0.55;
        ctx.lineTo(W * 0.5, midY);
        ctx.lineTo(lerp(W * 0.5, tx, p), midY);
        ctx.lineTo(lerp(W * 0.5, tx, p), lerp(midY, cardTopY, Math.max(0, (p - 0.35) / 0.65)));
      }
      ctx.stroke();
    });
    if (bp > 0.45) {
      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath(); ctx.arc(W * 0.5, midY, 10 * s, 0, Math.PI * 2); ctx.fill();
    }

    // 4 Illuminated Vellum & Enamel Charters
    if (cp > 0.01) {
      o.nodes.forEach((n, i) => {
        const cx = baseXs[i] + drifts[i] * sp;
        const cy = 784 * s + (1 - cp) * 52 * s;
        ctx.save();
        ctx.globalAlpha = cp;
        ctx.translate(cx, cy);
        ctx.rotate(n.tilt * (0.4 + 0.6 * sp));
        ctx.shadowColor = 'rgba(0,0,0,0.48)';
        ctx.shadowBlur = 34 * s;
        ctx.shadowOffsetY = 16 * s;
        ctx.fillStyle = PALETTE.vellum;
        ctx.beginPath();
        ctx.roundRect(-168 * s, -138 * s, 336 * s, 276 * s, 8 * s);
        ctx.fill();
        ctx.shadowColor = 'transparent';

        ctx.fillStyle = n.color;
        ctx.fillRect(-168 * s, -138 * s, 336 * s, 110 * s);
        ctx.strokeStyle = 'rgba(232, 185, 58, 0.58)';
        ctx.lineWidth = 2.6 * s;
        ctx.beginPath(); ctx.moveTo(-168 * s, -28 * s); ctx.lineTo(168 * s, -28 * s); ctx.stroke();
        ctx.strokeStyle = 'rgba(72, 54, 36, 0.25)';
        ctx.lineWidth = 1.8 * s;
        ctx.strokeRect(-152 * s, -14 * s, 304 * s, 136 * s);

        // Heraldic Emblem inside gold ring
        ctx.strokeStyle = 'rgba(236, 226, 204, 0.72)';
        ctx.lineWidth = 2.4 * s;
        ctx.beginPath(); ctx.arc(0, -82 * s, 34 * s, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = PALETTE.vellum;
        if (n.emblem === 'crescent') {
          ctx.beginPath(); ctx.arc(-4 * s, -82 * s, 19 * s, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = n.color;
          ctx.beginPath(); ctx.arc(4 * s, -82 * s, 16 * s, 0, Math.PI * 2); ctx.fill();
        } else if (n.emblem === 'sun') {
          ctx.beginPath(); ctx.arc(0, -82 * s, 13 * s, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = PALETTE.vellum;
          ctx.lineWidth = 3 * s;
          for (let a = 0; a < 8; a++) {
            const ang = (a * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * 17 * s, -82 * s + Math.sin(ang) * 17 * s);
            ctx.lineTo(Math.cos(ang) * 26 * s, -82 * s + Math.sin(ang) * 26 * s);
            ctx.stroke();
          }
        } else if (n.emblem === 'peak') {
          ctx.beginPath();
          ctx.moveTo(-25 * s, -64 * s); ctx.lineTo(-6 * s, -99 * s); ctx.lineTo(8 * s, -80 * s);
          ctx.lineTo(18 * s, -93 * s); ctx.lineTo(27 * s, -64 * s);
          ctx.closePath(); ctx.fill();
        } else {
          ctx.fillRect(-19 * s, -101 * s, 38 * s, 38 * s);
          ctx.strokeStyle = n.color;
          ctx.lineWidth = 4 * s;
          ctx.strokeRect(-11 * s, -93 * s, 22 * s, 22 * s);
        }

        ctx.fillStyle = '#C9982E';
        ctx.beginPath();
        ctx.arc(-146 * s, 114 * s, 4.2 * s, 0, Math.PI * 2);
        ctx.arc(146 * s, 114 * s, 4.2 * s, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = `800 ${Math.round(44 * s)}px "Barlow Condensed", sans-serif`;
        ctx.fillStyle = PALETTE.ironGall;
        ctx.fillText(n.name, 0, 50 * s);
        if (n.sub) {
          ctx.font = `500 ${Math.round(21 * s)}px "JetBrains Mono", monospace`;
          ctx.fillStyle = PALETTE.inkMuted;
          ctx.fillText(n.sub, 0, 88 * s);
        }
        ctx.restore();
      });
    }

    ctx.textAlign = 'left';
  }

  /**
   * 3b. Obsidian Astrolabe Desk Force-Ratio & Siege Attrition System Diagram (for 1453 pilot Beat 4)
   * Demonstrates off-map quantitative comparison on dark slate desk with epistemic scholarly ranges.
   */
  function drawForceRatioDiagram(ctx, W, H, opts) {
    const s = W / 1920;
    const o = Object.assign(
      {
        title: 'Siege Balance at the Walls · 1453',
        ratioBadge: '≈ 10 : 1 NUMERICAL RATIO',
        leftLabel: 'OTTOMAN SIEGE ARMY',
        leftRange: '≈ 60 000 – 80 000',
        leftCount: 70,
        leftColor: PALETTE.crimson,
        rightLabel: 'IMPERIAL GARRISON',
        rightRange: '≈ 7 000 – 8 000',
        rightCount: 7,
        rightColor: '#824EB0',
        progress: 1.0,
        breachRate: 1.0,
      },
      opts || {}
    );

    ctx.fillStyle = PALETTE.obsidianDesk;
    ctx.fillRect(0, 0, W, H);
    const dg = ctx.createRadialGradient(W * 0.5, H * 0.45, 70 * s, W * 0.5, H * 0.5, 1140 * s);
    dg.addColorStop(0, 'rgba(56, 66, 82, 0.40)');
    dg.addColorStop(1, 'rgba(9, 13, 19, 0)');
    ctx.fillStyle = dg;
    ctx.fillRect(0, 0, W, H);

    // Subtle etched brass astrolabe rings
    ctx.save();
    ctx.translate(W * 0.5, 560 * s);
    ctx.strokeStyle = 'rgba(232, 185, 58, 0.08)';
    ctx.lineWidth = 2.2 * s;
    for (const r of [290 * s, 480 * s, 700 * s]) {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    const p = easeOutCubic(o.progress);

    // Top Editorial Serif Headline
    ctx.font = `italic 600 ${Math.round(78 * s)}px "Newsreader", Georgia, serif`;
    ctx.fillStyle = PALETTE.vellum;
    ctx.textAlign = 'center';
    ctx.fillText(o.title, W * 0.5, 146 * s);

    // Brass Ratio Pill right beneath title
    ctx.fillStyle = 'rgba(11, 15, 22, 0.92)';
    ctx.strokeStyle = 'rgba(232, 185, 58, 0.65)';
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.roundRect(W * 0.5 - 230 * s, 178 * s, 460 * s, 54 * s, 99 * s);
    ctx.fill();
    ctx.stroke();
    ctx.font = `700 ${Math.round(28 * s)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = PALETTE.brass;
    ctx.fillText(o.ratioBadge, W * 0.5, 215 * s);
    ctx.textAlign = 'left';

    // LEFT CARD: Ottoman Proportional Battalion Matrix (70 crimson markers = ~70k)
    const drawUnitPanel = (x, y, w, h, label, rangeStr, count, maxShown, color, cols, footerText) => {
      ctx.save();
      ctx.fillStyle = 'rgba(14, 19, 27, 0.92)';
      ctx.strokeStyle = 'rgba(232, 185, 58, 0.34)';
      ctx.lineWidth = 2.2 * s;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 14 * s);
      ctx.fill();
      ctx.stroke();

      // Top faction bar
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, 12 * s);

      ctx.font = `800 ${Math.round(38 * s)}px "Barlow Condensed", sans-serif`;
      ctx.fillStyle = PALETTE.frontier;
      ctx.fillText(label, x + 38 * s, y + 66 * s);

      ctx.font = `700 ${Math.round(44 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = PALETTE.statGold;
      ctx.fillText(rangeStr, x + 38 * s, y + 124 * s);

      // Proportional 1,000-troop diamond battalion matrix (1 symbol ≈ 1,000 soldiers)
      const shown = Math.round(count * maxShown);
      const gx0 = x + 46 * s;
      const gy0 = y + 186 * s;
      const dx = 56 * s;
      const dy = 48 * s;
      for (let i = 0; i < shown; i++) {
        const col = i % cols;
        const row = Math.floor(i / cols);
        const ux = gx0 + col * dx;
        const uy = gy0 + row * dy;
        ctx.save();
        ctx.translate(ux, uy);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = color;
        ctx.fillRect(-13 * s, -13 * s, 26 * s, 26 * s);
        ctx.strokeStyle = 'rgba(243, 246, 250, 0.36)';
        ctx.lineWidth = 1.4 * s;
        ctx.strokeRect(-13 * s, -13 * s, 26 * s, 26 * s);
        ctx.restore();
      }

      // Epistemic footer inside card
      ctx.font = `500 ${Math.round(19 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(236, 226, 204, 0.64)';
      ctx.fillText(footerText, x + 38 * s, y + h - 28 * s);
      ctx.restore();
    };

    drawUnitPanel(
      112 * s, 278 * s, 1080 * s, 560 * s,
      o.leftLabel, o.leftRange, o.leftCount, p, o.leftColor, 18,
      '1 DIAMOND ≈ 1 000 TROOPS · [EST. SCHOLARLY RANGE]'
    );
    drawUnitPanel(
      1242 * s, 278 * s, 566 * s, 560 * s,
      o.rightLabel, o.rightRange, o.rightCount, p, o.rightColor, 7,
      'SAME SCALE · [EST. SCHOLARLY RANGE]'
    );

    // Bottom Wall-Attrition vs Overnight Repair Bar
    const bp = easeOutQuart(o.breachRate);
    const barX = 112 * s;
    const barY = 892 * s;
    const barW = 1696 * s;
    ctx.fillStyle = 'rgba(14, 19, 27, 0.94)';
    ctx.strokeStyle = 'rgba(232, 185, 58, 0.32)';
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.roundRect(barX, barY, barW, 104 * s, 10 * s);
    ctx.fill();
    ctx.stroke();

    ctx.font = `700 ${Math.round(22 * s)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = PALETTE.vellum;
    ctx.fillText('DAILY WALL BREACH ATTRITION vs. OVERNIGHT GARRISON REPAIR CAPACITY', barX + 32 * s, barY + 38 * s);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fillRect(barX + 32 * s, barY + 56 * s, barW - 64 * s, 26 * s);
    ctx.fillStyle = PALETTE.crimson;
    ctx.fillRect(barX + 32 * s, barY + 56 * s, (barW - 64 * s) * 0.86 * bp, 26 * s);
    ctx.fillStyle = '#824EB0';
    ctx.fillRect(barX + 32 * s, barY + 56 * s, (barW - 64 * s) * 0.24 * bp, 26 * s);
  }

  // Deterministic seeded embers for 2.5D Painterly Cutaways
  const emberRng = mulberry32(145303);
  const CUTAWAY_EMBERS = Array.from({ length: 64 }, () => ({
    x: emberRng(),
    y: emberRng(),
    s: 1.4 + emberRng() * 3.4,
    vx: 0.04 + emberRng() * 0.09,
    vy: -0.05 - emberRng() * 0.13,
    ph: emberRng() * 6.28,
  }));

  /**
   * 4. 2.5D Painterly Chiaroscuro Cutaway (Real oil painting + parallax drift + embers + cinema grade)
   */
  function drawPainterlyCutaway(ctx, W, H, img, opts) {
    const s = W / 1920;
    const o = Object.assign(
      {
        progress: 0.5,
        timeSec: 0,
        title: 'THEODOSIAN WALLS · 1453',
        titleAlpha: 1.0,
        reconstructed: true,
        embers: true,
        zoomStart: 1.02,
        zoomEnd: 1.11,
        panX: -28,
        panY: -8,
      },
      opts || {}
    );

    ctx.save();
    ctx.fillStyle = PALETTE.obsidian;
    ctx.fillRect(0, 0, W, H);

    if (img && img.complete && img.naturalWidth > 0) {
      const p = clamp(o.progress, 0, 1);
      const zoom = lerp(o.zoomStart, o.zoomEnd, p);
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const cover = Math.max(W / iw, H / ih) * zoom;
      const dw = iw * cover;
      const dh = ih * cover;
      const dx = (W - dw) * 0.5 + o.panX * s * p;
      const dy = (H - dh) * 0.5 + o.panY * s * p;
      ctx.drawImage(img, dx, dy, dw, dh);
    }

    // Cohesive warm-breach chiaroscuro shadow vignette
    const vig = ctx.createRadialGradient(W * 0.54, H * 0.46, W * 0.24, W * 0.5, H * 0.5, W * 0.68);
    vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vig.addColorStop(0.7, 'rgba(6, 9, 14, 0.16)');
    vig.addColorStop(1, 'rgba(5, 8, 12, 0.58)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);

    // Subtle deterministic glowing fire embers drifting upward
    if (o.embers) {
      const t = o.timeSec || 0;
      for (let i = 0; i < CUTAWAY_EMBERS.length; i++) {
        const e = CUTAWAY_EMBERS[i];
        const ex = ((e.x + e.vx * t) % 1) * W;
        const ey = ((e.y + e.vy * t + 1) % 1) * H;
        const fl = 0.4 + 0.6 * Math.sin(t * 7.5 + e.ph);
        ctx.strokeStyle = `rgba(255, 178, 72, ${0.46 * fl})`;
        ctx.lineWidth = e.s * 0.9 * s;
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - e.vx * 64 * s, ey - e.vy * 64 * s);
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 228, 146, ${0.84 * fl})`;
        ctx.beginPath();
        ctx.arc(ex, ey, e.s * 0.95 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Restrained bottom-left display anchor (1 active text element)
    if (o.title && o.titleAlpha > 0.01) {
      const a = easeOutCubic(o.titleAlpha);
      ctx.save();
      ctx.globalAlpha = a;
      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(88 * s, 882 * s, 88 * s * a, 5.5 * s);
      ctx.font = `italic 800 ${Math.round(78 * s)}px "Barlow Condensed", sans-serif`;
      ctx.fillStyle = PALETTE.frontier;
      ctx.shadowColor = 'rgba(4, 6, 10, 0.88)';
      ctx.shadowBlur = 20 * s;
      ctx.fillText(o.title, 88 * s, 972 * s);
      ctx.restore();
    }

    // Discreet epistemic disclosure for illustrated reconstructions (per EDITORIAL.md)
    if (o.reconstructed) {
      ctx.font = `500 ${Math.round(18 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(243, 246, 250, 0.62)';
      ctx.fillText('[ILLUSTRATED RECONSTRUCTION]', 88 * s, 1022 * s);
    }

    ctx.restore();
  }

  /**
   * 5. Screen-Space Telemetry Overlay for Low-Angle Blender 3D Diorama Shots
   * Composites pixel-locked brass parabolic cannonball trajectories, breach impact ring,
   * and vertical 3D brass spatial leader pin onto real PBR Cycles renders.
   */
  function drawDioramaOverlay(ctx, W, H, anchors, opts) {
    const s = W / 1920;
    const o = Object.assign(
      {
        pinLabel: 'ST. ROMANUS BREACH',
        pinSub: 'THEODOSIAN TRIPLE WALLS · 1453',
        pinProgress: 1.0,
        shot1Progress: 1.0,
        shot2Progress: 0.72,
        impactAge: 0.25,
      },
      opts || {}
    );

    const breach = anchors.breach_crest || [960, 480];
    const bombard = anchors.bombard_muzzle || [940, 810];
    const regW = anchors.regiment_w2 || [520, 770];

    const bx = breach[0] * s;
    const by = breach[1] * s;
    const mx = bombard[0] * s;
    const my = bombard[1] * s;
    const rx = regW[0] * s;
    const ry = regW[1] * s;

    // Parabolic brass ballistic trajectories in screen space
    const drawArc = (x0, y0, x1, y1, peakLift, prog) => {
      const p = clamp(prog, 0, 1);
      if (p <= 0.01) return;
      const steps = 36;
      const maxI = Math.floor(steps * p);
      ctx.beginPath();
      for (let i = 0; i <= maxI; i++) {
        const u = i / steps;
        const px = lerp(x0, x1, u);
        const py = lerp(y0, y1, u) - Math.sin(u * Math.PI) * peakLift;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      const hx = lerp(x0, x1, p);
      const hy = lerp(y0, y1, p) - Math.sin(p * Math.PI) * peakLift;
      ctx.lineTo(hx, hy);
      ctx.strokeStyle = 'rgba(11, 15, 22, 0.75)';
      ctx.lineWidth = 8.5 * s;
      ctx.lineCap = 'round';
      ctx.stroke();
      ctx.strokeStyle = 'rgba(232, 185, 58, 0.92)';
      ctx.lineWidth = 4.2 * s;
      ctx.stroke();

      if (p < 0.99) {
        ctx.fillStyle = '#FFF4C8';
        ctx.beginPath();
        ctx.arc(hx, hy, 7.5 * s, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    drawArc(mx, my, bx, by, 260 * s, o.shot1Progress);
    drawArc(rx, ry, bx - 22 * s, by + 16 * s, 210 * s, o.shot2Progress);

    // Expanding brass-and-fire impact shockwave ring at breach upon shot1 arrival
    if (o.shot1Progress >= 0.98 && o.impactAge >= 0) {
      const fade = Math.exp(-o.impactAge * 1.9);
      const ig = ctx.createRadialGradient(bx, by, 4 * s, bx, by, 96 * s);
      ig.addColorStop(0, `rgba(255, 232, 152, ${0.82 * fade})`);
      ig.addColorStop(0.5, `rgba(220, 82, 42, ${0.46 * fade})`);
      ig.addColorStop(1, 'rgba(196, 49, 64, 0)');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.arc(bx, by, 96 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = `rgba(248, 206, 114, ${0.78 * fade})`;
      ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.ellipse(bx, by, (24 + o.impactAge * 115) * s, (12 + o.impactAge * 52) * s, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Floating vertical brass 3D spatial leader pin cleanly clear above watchtower merlons
    const pinIn = easeOutQuart(o.pinProgress);
    if (pinIn > 0.01) {
      const pinTopY = Math.max(122 * s, by - 295 * s * pinIn);
      ctx.strokeStyle = PALETTE.brass;
      ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx, pinTopY);
      ctx.stroke();

      ctx.fillStyle = PALETTE.brass;
      ctx.beginPath();
      ctx.arc(bx, by, 7 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.globalAlpha = pinIn;
      ctx.font = `800 ${Math.round(36 * s)}px "Barlow Condensed", sans-serif`;
      const labelW = ctx.measureText(o.pinLabel).width;
      let subW = 0;
      if (o.pinSub) {
        ctx.font = `500 ${Math.round(18 * s)}px "JetBrains Mono", monospace`;
        subW = ctx.measureText(o.pinSub).width;
      }
      const boxW = Math.max(396 * s, Math.max(labelW, subW) + 64 * s);
      const boxH = o.pinSub ? 90 * s : 64 * s;
      const boxX = clamp(bx - boxW * 0.5, 64 * s, W - boxW - 64 * s);
      const boxY = pinTopY - boxH;

      ctx.fillStyle = 'rgba(11, 15, 22, 0.94)';
      ctx.strokeStyle = 'rgba(232, 185, 58, 0.78)';
      ctx.lineWidth = 2.6 * s;
      ctx.beginPath();
      ctx.roundRect(boxX, boxY, boxW, boxH, 10 * s);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = PALETTE.brass;
      ctx.fillRect(boxX + 18 * s, boxY + 14 * s, 6 * s, boxH - 28 * s);

      ctx.font = `800 ${Math.round(36 * s)}px "Barlow Condensed", sans-serif`;
      ctx.fillStyle = PALETTE.frontier;
      ctx.fillText(o.pinLabel, boxX + 38 * s, boxY + (o.pinSub ? 46 * s : 44 * s));
      if (o.pinSub) {
        ctx.font = `500 ${Math.round(18 * s)}px "JetBrains Mono", monospace`;
        ctx.fillStyle = PALETTE.statGold;
        ctx.fillText(o.pinSub, boxX + 38 * s, boxY + 74 * s);
      }
      ctx.restore();
    }
  }

  global.EditorialKit = {
    PALETTE,
    getVellumCanvas,
    drawWaxSeal,
    drawChroniclePlate,
    drawScaleComparison,
    drawSuccessionDesk,
    drawForceRatioDiagram,
    drawPainterlyCutaway,
    drawDioramaOverlay,
  };
})(typeof window !== 'undefined' ? window : globalThis);
