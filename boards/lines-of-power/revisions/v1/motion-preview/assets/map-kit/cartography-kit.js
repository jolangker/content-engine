/**
 * Lines of Power — Deterministic Shaded-Relief Cartographic Engine (v1)
 * Pairs Natural Earth CC0 vector coastlines (window.GeoTheaters) with procedural
 * 315-degree relief hillshading, translucent imperial washes, tapered splines,
 * parchment medallions, locator mini-maps, and hand-inked commander duel cards.
 * Zero Math.random(); 100% seek-deterministic for HyperFrames rendering.
 */
(function (global) {
  'use strict';

  const PALETTE = {
    ocean: '#0C0F14',
    oceanShelf: '#131820',
    thumbNavy: '#102846',
    reliefMid: '#5C5F63',
    reliefLight: '#73777C',
    reliefShadow: '#35373A',
    tacticalEarth: '#262E22',
    tacticalRidge: '#464033',
    frontier: '#F0F2F5',
    chronoBg: '#121417',
    chronoGold: '#ECC138',
    statGold: '#EFD98A',
    parchment: '#EBE2CC',
    imperialCrimson: '#C83443',
    imperialAmber: '#C5862D',
    maritimeCobalt: '#4072C0',
    dynasticViolet: '#834DA7',
    steppeTeal: '#48AB99',
    blockadeRed: '#E53935',
    goldBorder: '#D8BA6C',
  };

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * clamp(t, 0, 1);
  }

  function easeOutExpo(x) {
    const t = clamp(x, 0, 1);
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function easeInOutCubic(x) {
    const t = clamp(x, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function springSnap(x, zeta, omega) {
    const t = clamp(x, 0, 1);
    if (t <= 0) return 0;
    const z = zeta || 0.8;
    const w = omega || 14;
    const wd = w * Math.sqrt(Math.max(0.01, 1 - z * z));
    return 1 - Math.exp(-z * w * t) * (Math.cos(wd * t) + (z * w / wd) * Math.sin(wd * t));
  }

  // Deterministic 2D value noise + FBM for geographic elevation
  function hash2(ix, iy) {
    let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + 0x27d4eb2d;
    n = Math.imul(n ^ (n >>> 13), 1274126177);
    return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
  }

  function noise2(x, y) {
    const ix = Math.floor(x), iy = Math.floor(y);
    const fx = x - ix, fy = y - iy;
    const ux = fx * fx * (3 - 2 * fx);
    const uy = fy * fy * (3 - 2 * fy);
    const a = hash2(ix, iy), b = hash2(ix + 1, iy);
    const c = hash2(ix, iy + 1), d = hash2(ix + 1, iy + 1);
    return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
  }

  function fbm(x, y, octaves) {
    let val = 0, amp = 0.5, freq = 1, norm = 0;
    for (let i = 0; i < (octaves || 4); i++) {
      val += amp * noise2(x * freq, y * freq);
      norm += amp;
      amp *= 0.5;
      freq *= 2.07;
    }
    return val / norm;
  }

  // Real-world mountain belt boost so Alps, Balkans, Taurus, Caucasus, Zagros, Atlas & Barisan pop
  const MOUNTAIN_SPINES = [
    // Alps
    [6.2, 45.2, 14.5, 47.2, 1.5, 1.0],
    // Apennines
    [9.5, 44.3, 16.2, 39.5, 1.0, 0.65],
    // Pyrenees
    [-1.8, 43.0, 2.8, 42.4, 0.9, 0.75],
    // Atlas
    [-6.0, 32.0, 8.0, 36.2, 1.6, 0.7],
    // Dinaric & Pindus & Balkans
    [15.5, 44.8, 22.2, 38.5, 1.5, 0.78],
    [22.5, 42.8, 27.5, 42.7, 1.2, 0.68],
    // Carpathians
    [18.5, 49.2, 26.2, 45.4, 1.5, 0.78],
    // Pontic & Taurus (Anatolia)
    [27.5, 37.2, 37.5, 37.8, 1.6, 0.85],
    [31.5, 41.2, 41.5, 41.0, 1.3, 0.78],
    // Caucasus & Zagros
    [40.0, 43.5, 49.0, 40.5, 1.4, 1.05],
    [44.5, 37.5, 53.0, 29.5, 1.8, 0.9],
    // Bukit Barisan (Sumatra) & Java volcanic spine
    [96.0, 4.8, 105.5, -5.5, 1.2, 0.85],
    [106.0, -6.8, 114.5, -8.1, 0.9, 0.8],
    // Galata & Constantinople Seventh Hill local topography
    [28.92, 41.035, 28.98, 41.008, 0.014, 0.7],
    [28.968, 41.028, 29.01, 41.052, 0.015, 0.8],
  ];

  function segDistSq(px, py, ax, ay, bx, by) {
    const vx = bx - ax, vy = by - ay;
    const wx = px - ax, wy = py - ay;
    const c1 = vx * wx + vy * wy;
    if (c1 <= 0) return wx * wx + wy * wy;
    const c2 = vx * vx + vy * vy;
    if (c2 <= c1) return (px - bx) * (px - bx) + (py - by) * (py - by);
    const b = c1 / c2;
    const cx = ax + b * vx, cy = ay + b * vy;
    return (px - cx) * (px - cx) + (py - cy) * (py - cy);
  }

  function elevationAt(lon, lat, scaleFreq) {
    const wx = lon * scaleFreq;
    const wy = lat * scaleFreq * 1.25;
    const warpX = fbm(wx * 0.7 + 11.3, wy * 0.7 - 4.7, 3) * 1.4;
    const warpY = fbm(wx * 0.7 - 8.1, wy * 0.7 + 9.2, 3) * 1.4;
    const base = fbm(wx + warpX, wy + warpY, 5);
    const ridge = 1.0 - Math.abs(2.0 * fbm(wx * 1.9 - warpY, wy * 1.9 + warpX, 4) - 1.0);
    let mtn = 0;
    for (let i = 0; i < MOUNTAIN_SPINES.length; i++) {
      const s = MOUNTAIN_SPINES[i];
      const d2 = segDistSq(lon, lat, s[0], s[1], s[2], s[3]);
      const r2 = s[4] * s[4];
      if (d2 < r2 * 3.5) {
        mtn = Math.max(mtn, s[5] * Math.exp(-d2 / r2));
      }
    }
    return base * 0.52 + Math.pow(ridge, 2.1) * (0.32 + 0.65 * mtn) + mtn * 0.42;
  }

  // Equirectangular cosine-corrected projection fitted to viewport
  function createProjection(bbox, width, height, padFrac) {
    const [lon0, lat0, lon1, lat1] = bbox;
    const midLat = ((lat0 + lat1) * 0.5 * Math.PI) / 180;
    const cosLat = Math.cos(midLat);
    const geoW = (lon1 - lon0) * cosLat;
    const geoH = lat1 - lat0;
    const pad = padFrac == null ? 0.0 : padFrac;
    const availW = width * (1 - pad * 2);
    const availH = height * (1 - pad * 2);
    const scale = Math.max(availW / geoW, availH / geoH);
    const cx = (lon0 + lon1) * 0.5;
    const cy = (lat0 + lat1) * 0.5;

    return {
      bbox,
      width,
      height,
      project(lon, lat) {
        return [
          width * 0.5 + (lon - cx) * cosLat * scale,
          height * 0.5 - (lat - cy) * scale,
        ];
      },
      unproject(x, y) {
        return [
          cx + (x - width * 0.5) / (cosLat * scale),
          cy - (y - height * 0.5) / scale,
        ];
      },
    };
  }

  function traceLandPath(ctx, theater, proj) {
    ctx.beginPath();
    const polys = theater.land || [];
    for (let i = 0; i < polys.length; i++) {
      const ring = polys[i].outer;
      if (!ring || ring.length < 3) continue;
      for (let k = 0; k < ring.length; k++) {
        const [x, y] = proj.project(ring[k][0], ring[k][1]);
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    }
  }

  function traceLakesPath(ctx, theater, proj) {
    ctx.beginPath();
    const lakes = theater.lakes || [];
    for (let i = 0; i < lakes.length; i++) {
      const ring = lakes[i].outer;
      if (!ring || ring.length < 3) continue;
      for (let k = 0; k < ring.length; k++) {
        const [x, y] = proj.project(ring[k][0], ring[k][1]);
        if (k === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
    }
  }

  const _surfaceCache = new Map();

  function getBaseMapCanvas(cacheKey, width, height, theater, bbox, mode) {
    const fullKey = `${cacheKey}:${width}x${height}:${bbox.join(',')}:${mode}`;
    if (_surfaceCache.has(fullKey)) return _surfaceCache.get(fullKey);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    const proj = createProjection(bbox, width, height, 0);

    const oceanHex = mode === 'thumbnail' ? PALETTE.thumbNavy : (mode === 'tactical' ? '#0A0E13' : PALETTE.ocean);
    ctx.fillStyle = oceanHex;
    ctx.fillRect(0, 0, width, height);

    // Subtle coastal bathymetry shelf glow
    ctx.save();
    traceLandPath(ctx, theater, proj);
    ctx.shadowColor = mode === 'thumbnail' ? '#1E4678' : '#1B2432';
    ctx.shadowBlur = Math.round(width * 0.022);
    ctx.fillStyle = mode === 'thumbnail' ? '#16355C' : PALETTE.oceanShelf;
    ctx.fill();
    ctx.restore();

    // Generate hillshade bitmap at 1/3 resolution for crisp embossed ridges
    const hw = Math.max(240, Math.round(width / 3));
    const hh = Math.max(135, Math.round(height / 3));
    const hCanvas = document.createElement('canvas');
    hCanvas.width = hw;
    hCanvas.height = hh;
    const hCtx = hCanvas.getContext('2d');
    const img = hCtx.createImageData(hw, hh);
    const data = img.data;

    const spanLon = Math.max(0.08, bbox[2] - bbox[0]);
    const scaleFreq = spanLon < 0.5 ? 85.0 : (spanLon < 18 ? 1.35 : 0.65);
    const epsLon = spanLon / hw;
    const epsLat = (bbox[3] - bbox[1]) / hh;

    const elevGrid = new Float32Array(hw * hh);
    for (let py = 0; py < hh; py++) {
      const sy = ((py + 0.5) / hh) * height;
      for (let px = 0; px < hw; px++) {
        const sx = ((px + 0.5) / hw) * width;
        const [lon, lat] = proj.unproject(sx, sy);
        elevGrid[py * hw + px] = elevationAt(lon, lat, scaleFreq);
      }
    }

    const zFactor = spanLon < 0.5 ? 2.4 : 2.8;
    for (let py = 0; py < hh; py++) {
      const ym = Math.max(0, py - 1), yp = Math.min(hh - 1, py + 1);
      for (let px = 0; px < hw; px++) {
        const xm = Math.max(0, px - 1), xp = Math.min(hw - 1, px + 1);
        const dzdx = (elevGrid[py * hw + xp] - elevGrid[py * hw + xm]) * zFactor * 6.5;
        const dzdy = (elevGrid[yp * hw + px] - elevGrid[ym * hw + px]) * zFactor * 6.5;
        // NW 315-degree illumination
        const nx = -dzdx, ny = -dzdy, nz = 1.0;
        const inv = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
        const shade = clamp((nx * -0.68 + ny * -0.58 + nz * 0.45) * inv, 0, 1);
        const elev = elevGrid[py * hw + px];

        let r, g, b;
        if (mode === 'tactical') {
          // Sentinel-2 dark olive-earth tactical palette
          const valley = [24, 31, 23];
          const mid = [43, 52, 36];
          const ridge = [92, 83, 62];
          const mix1 = clamp(elev * 0.85, 0, 1);
          const br = lerp(valley[0], ridge[0], mix1);
          const bg = lerp(valley[1], ridge[1], mix1);
          const bb = lerp(valley[2], ridge[2], mix1);
          const lightMul = 0.58 + shade * 0.78;
          r = clamp(Math.round(br * lightMul), 14, 132);
          g = clamp(Math.round(bg * lightMul), 18, 122);
          b = clamp(Math.round(bb * lightMul), 14, 96);
        } else {
          // Neutral @Kingsmap shaded slate-grey relief (#35373A .. #5C5F63 .. #7A7E83)
          const baseLuma = 74 + elev * 22 + (shade - 0.45) * 68;
          const lum = clamp(Math.round(baseLuma), 42, 136);
          r = lum;
          g = clamp(lum + 1, 0, 255);
          b = clamp(lum + 3, 0, 255);
        }
        const idx = (py * hw + px) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    hCtx.putImageData(img, 0, 0);

    // Clip hillshade strictly inside Natural Earth land polygons
    ctx.save();
    traceLandPath(ctx, theater, proj);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(hCanvas, 0, 0, width, height);
    ctx.restore();

    // Carve inland lakes/seas back to ocean color
    if (theater.lakes && theater.lakes.length) {
      ctx.save();
      traceLakesPath(ctx, theater, proj);
      ctx.fillStyle = oceanHex;
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.restore();
    }

    // Subtle coastline hairline on neutral land
    ctx.save();
    traceLandPath(ctx, theater, proj);
    ctx.strokeStyle = mode === 'tactical' ? 'rgba(210,205,185,0.28)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = Math.max(1, width / 1280);
    ctx.stroke();
    ctx.restore();

    _surfaceCache.set(fullKey, { canvas, proj });
    return _surfaceCache.get(fullKey);
  }

  function createHatchPattern(ctx, hexA, hexB, pitch) {
    const p = pitch || 12;
    const c = document.createElement('canvas');
    c.width = p;
    c.height = p;
    const g = c.getContext('2d');
    g.fillStyle = hexA;
    g.fillRect(0, 0, p, p);
    g.strokeStyle = hexB;
    g.lineWidth = p * 0.46;
    g.beginPath();
    g.moveTo(-p * 0.5, p * 0.5);
    g.lineTo(p * 0.5, -p * 0.5);
    g.moveTo(0, p);
    g.lineTo(p, 0);
    g.moveTo(p * 0.5, p * 1.5);
    g.lineTo(p * 1.5, p * 0.5);
    g.stroke();
    return ctx.createPattern(c, 'repeat');
  }

  // Render translucent imperial territories clipped to real Natural Earth land!
  function drawTerritories(ctx, theater, proj, territories, width, height) {
    if (!territories || !territories.length) return;
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const octx = off.getContext('2d');

    // 1. Build land mask on offscreen
    traceLandPath(octx, theater, proj);
    octx.fillStyle = '#ffffff';
    octx.fill();
    if (theater.lakes && theater.lakes.length) {
      octx.globalCompositeOperation = 'destination-out';
      traceLakesPath(octx, theater, proj);
      octx.fill();
    }

    for (let i = 0; i < territories.length; i++) {
      const t = territories[i];
      const alpha = t.alpha == null ? 1 : clamp(t.alpha, 0, 1);
      if (alpha <= 0.01 || !t.coords || t.coords.length < 3) continue;

      const polyCanvas = document.createElement('canvas');
      polyCanvas.width = width;
      polyCanvas.height = height;
      const pctx = polyCanvas.getContext('2d');

      pctx.beginPath();
      for (let k = 0; k < t.coords.length; k++) {
        const [x, y] = proj.project(t.coords[k][0], t.coords[k][1]);
        if (k === 0) pctx.moveTo(x, y);
        else pctx.lineTo(x, y);
      }
      pctx.closePath();

      if (t.hatchWith) {
        pctx.fillStyle = createHatchPattern(pctx, t.color, t.hatchWith, Math.round(width * 0.009));
      } else {
        pctx.fillStyle = t.color;
      }
      pctx.fill();

      // Clip polygon to real land mask
      pctx.globalCompositeOperation = 'destination-in';
      pctx.drawImage(off, 0, 0);

      // Composite onto main map preserving hillshade relief underneath!
      ctx.save();
      ctx.globalAlpha = alpha * (t.washOpacity || 0.72);
      ctx.globalCompositeOperation = 'hard-light';
      ctx.drawImage(polyCanvas, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha * 0.34;
      ctx.drawImage(polyCanvas, 0, 0);
      ctx.restore();

      // Crisp off-white coastline + frontier border inside land & along shore
      if (t.border !== false) {
        const bCanvas = document.createElement('canvas');
        bCanvas.width = width;
        bCanvas.height = height;
        const bctx = bCanvas.getContext('2d');
        // Draw clipped territory silhouette and stroke its contour via shadow/edge
        bctx.drawImage(polyCanvas, 0, 0);
        bctx.globalCompositeOperation = 'source-in';
        bctx.fillStyle = t.borderColor || PALETTE.frontier;
        bctx.fillRect(0, 0, width, height);

        // Clean border: stroke both land-clipped frontier and coastal outline
        ctx.save();
        ctx.globalAlpha = alpha * 0.95;
        traceLandPath(ctx, theater, proj);
        ctx.clip();
        ctx.beginPath();
        for (let k = 0; k < t.coords.length; k++) {
          const [x, y] = proj.project(t.coords[k][0], t.coords[k][1]);
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.strokeStyle = t.borderColor || PALETTE.frontier;
        ctx.lineWidth = (t.borderWidth || 2.2) * (width / 1920);
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.restore();

        // Also crisp coastal white outline where the territory meets the sea
        ctx.save();
        ctx.globalAlpha = alpha * 0.9;
        ctx.beginPath();
        for (let k = 0; k < t.coords.length; k++) {
          const [x, y] = proj.project(t.coords[k][0], t.coords[k][1]);
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.clip();
        traceLandPath(ctx, theater, proj);
        ctx.strokeStyle = t.borderColor || PALETTE.frontier;
        ctx.lineWidth = (t.borderWidth || 2.0) * (width / 1920);
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function applyRadialVignette(ctx, width, height, strength) {
    const s = strength == null ? 0.34 : strength;
    const r0 = Math.min(width, height) * 0.36;
    const r1 = Math.hypot(width * 0.55, height * 0.55);
    const grad = ctx.createRadialGradient(width * 0.5, height * 0.48, r0, width * 0.5, height * 0.5, r1);
    grad.addColorStop(0, 'rgba(6,8,12,0)');
    grad.addColorStop(1, `rgba(6,8,12,${s})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

  // Smooth spline sampler for campaign routes
  function sampleSpline(pts, count) {
    if (pts.length < 2) return pts.slice();
    if (pts.length === 2) {
      const out = [];
      for (let i = 0; i <= count; i++) {
        const t = i / count;
        out.push([lerp(pts[0][0], pts[1][0], t), lerp(pts[0][1], pts[1][1], t)]);
      }
      return out;
    }
    const out = [];
    const segs = pts.length - 1;
    for (let i = 0; i <= count; i++) {
      const u = (i / count) * segs;
      const idx = Math.min(segs - 1, Math.floor(u));
      const t = u - idx;
      const p0 = pts[Math.max(0, idx - 1)];
      const p1 = pts[idx];
      const p2 = pts[idx + 1];
      const p3 = pts[Math.min(pts.length - 1, idx + 2)];
      const t2 = t * t, t3 = t2 * t;
      const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2*p0[0] - 5*p1[0] + 4*p2[0] - p3[0]) * t2 + (-p0[0] + 3*p1[0] - 3*p2[0] + p3[0]) * t3);
      const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2*p0[1] - 5*p1[1] + 4*p2[1] - p3[1]) * t2 + (-p0[1] + 3*p1[1] - 3*p2[1] + p3[1]) * t3);
      out.push([x, y]);
    }
    return out;
  }

  // Tapered @Kingsmap campaign arrow with dark casing
  function drawCampaignArrow(ctx, proj, geoPts, progress, opts) {
    const p = clamp(progress == null ? 1 : progress, 0, 1);
    if (p <= 0.02) return;
    const o = opts || {};
    const screenPts = geoPts.map(([lon, lat]) => proj.project(lon, lat));
    const dense = sampleSpline(screenPts, 84);
    const endIdx = Math.max(2, Math.round((dense.length - 1) * p));
    const slice = dense.slice(0, endIdx + 1);
    const tip = slice[slice.length - 1];
    const prev = slice[Math.max(0, slice.length - 4)];
    const angle = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);

    const scale = proj.width / 1920;
    const baseW = (o.width || 11) * scale;
    const headLen = (o.headLength || 30) * scale;
    const headHalfW = (o.headWidth || 19) * scale;
    const fill = o.color || PALETTE.chronoGold;
    const stroke = o.casing || '#121417';

    // Build tapered ribbon polygon stopping cleanly at arrowhead neck
    const neckX = tip[0] - Math.cos(angle) * headLen * 0.72;
    const neckY = tip[1] - Math.sin(angle) * headLen * 0.72;

    const left = [], right = [];
    for (let i = 0; i < slice.length - 1; i++) {
      const f = i / Math.max(1, slice.length - 1);
      const a = slice[Math.max(0, i - 1)];
      const b = slice[Math.min(slice.length - 1, i + 1)];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len, ny = dx / len;
      const hw = baseW * (0.36 + 0.64 * f) * 0.5;
      const px = f > 0.88 ? lerp(slice[i][0], neckX, (f - 0.88) / 0.12) : slice[i][0];
      const py = f > 0.88 ? lerp(slice[i][1], neckY, (f - 0.88) / 0.12) : slice[i][1];
      left.push([px + nx * hw, py + ny * hw]);
      right.push([px - nx * hw, py - ny * hw]);
    }

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.52)';
    ctx.shadowBlur = 10 * scale;
    ctx.shadowOffsetY = 3 * scale;

    ctx.beginPath();
    for (let i = 0; i < left.length; i++) {
      if (i === 0) ctx.moveTo(left[i][0], left[i][1]);
      else ctx.lineTo(left[i][0], left[i][1]);
    }
    const perpX = -Math.sin(angle), perpY = Math.cos(angle);
    const backX = tip[0] - Math.cos(angle) * headLen;
    const backY = tip[1] - Math.sin(angle) * headLen;
    ctx.lineTo(backX + perpX * headHalfW, backY + perpY * headHalfW);
    ctx.lineTo(tip[0], tip[1]);
    ctx.lineTo(backX - perpX * headHalfW, backY - perpY * headHalfW);
    for (let i = right.length - 1; i >= 0; i--) {
      ctx.lineTo(right[i][0], right[i][1]);
    }
    ctx.closePath();

    ctx.fillStyle = fill;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = (o.casingWidth || 2.6) * scale;
    ctx.lineJoin = 'round';
    ctx.strokeStyle = stroke;
    ctx.stroke();
    ctx.restore();
  }

  function drawTargetRings(ctx, x, y, appear, pulsePhase, color) {
    const a = clamp(appear == null ? 1 : appear, 0, 1);
    if (a <= 0.01) return;
    const col = color || PALETTE.chronoGold;
    const s = ctx.canvas.width / 1920;
    const pulse = 1 + 0.08 * Math.sin((pulsePhase || 0) * Math.PI * 2);

    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, 6.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#121417';
    ctx.lineWidth = 2 * s;
    ctx.stroke();

    [26, 52].forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(x, y, r * s * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = col;
      ctx.globalAlpha = a * (idx === 0 ? 0.85 : 0.42);
      ctx.lineWidth = (idx === 0 ? 2.4 : 1.5) * s;
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawDiamondEmblem(ctx, x, y, radius, emblem, bgHex, ribbonText, ribbonSide) {
    const s = ctx.canvas.width / 1920;
    const r = radius * s;

    ctx.save();
    // Optional white leader ribbon behind diamond
    if (ribbonText) {
      ctx.font = `italic 800 ${Math.round(21 * s)}px "Montserrat", sans-serif`;
      const tw = ctx.measureText(ribbonText).width;
      const padX = 16 * s;
      const bh = 34 * s;
      const dir = ribbonSide === 'left' ? -1 : 1;
      const rx = dir < 0 ? x - r * 0.7 - tw - padX * 2 : x + r * 0.7;
      const ry = y - bh * 0.5;
      ctx.shadowColor = 'rgba(0,0,0,0.55)';
      ctx.shadowBlur = 10 * s;
      ctx.fillStyle = '#F4F5F7';
      ctx.beginPath();
      ctx.roundRect(rx, ry, tw + padX * 2, bh, 5 * s);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = '#14161A';
      ctx.lineWidth = 1.6 * s;
      ctx.stroke();
      ctx.fillStyle = '#121417';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(ribbonText, rx + padX, y + 1 * s);
    }

    // 45-degree rotated diamond shield
    ctx.translate(x, y);
    ctx.shadowColor = 'rgba(0,0,0,0.6)';
    ctx.shadowBlur = 12 * s;
    ctx.shadowOffsetY = 3 * s;

    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r, 0);
    ctx.lineTo(0, r);
    ctx.lineTo(-r, 0);
    ctx.closePath();
    ctx.fillStyle = bgHex || '#8C1D28';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 2.4 * s;
    ctx.strokeStyle = PALETTE.goldBorder;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -r * 0.84);
    ctx.lineTo(r * 0.84, 0);
    ctx.lineTo(0, r * 0.84);
    ctx.lineTo(-r * 0.84, 0);
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.1 * s;
    ctx.stroke();

    // Inner heraldic icon
    ctx.fillStyle = '#F4EFE0';
    ctx.strokeStyle = '#F4EFE0';
    if (emblem === 'crescent') {
      ctx.beginPath();
      ctx.arc(-1.5 * s, 0, r * 0.36, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = bgHex || '#8C1D28';
      ctx.beginPath();
      ctx.arc(2.5 * s, -1.5 * s, r * 0.29, 0, Math.PI * 2);
      ctx.fill();
    } else if (emblem === 'cross-byz') {
      ctx.strokeStyle = '#ECC138';
      ctx.lineWidth = 2.6 * s;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.44); ctx.lineTo(0, r * 0.44);
      ctx.moveTo(-r * 0.44, 0); ctx.lineTo(r * 0.44, 0);
      ctx.stroke();
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.arc(sx * r * 0.22, sy * r * 0.22, r * 0.08, 0, Math.PI * 2);
        ctx.stroke();
      });
    } else if (emblem === 'sun') {
      ctx.fillStyle = '#ECC138';
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a - 0.1) * r * 0.48, Math.sin(a - 0.1) * r * 0.48);
        ctx.lineTo(Math.cos(a + 0.1) * r * 0.48, Math.sin(a + 0.1) * r * 0.48);
        ctx.closePath();
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
    } else if (emblem === 'portugal') {
      ctx.strokeStyle = '#C83443';
      ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.42); ctx.lineTo(0, r * 0.42);
      ctx.moveTo(-r * 0.42, 0); ctx.lineTo(r * 0.42, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Tactile @Kingsmap parchment medallion (#EBE2CC) + red blockade cross or gold number badge
  function drawParchmentMedallion(ctx, x, y, radius, icon, opts) {
    const o = opts || {};
    const s = ctx.canvas.width / 1920;
    const scale = o.scale == null ? 1 : o.scale;
    if (scale <= 0.02) return;
    const r = radius * s * scale;

    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = 'rgba(0,0,0,0.58)';
    ctx.shadowBlur = 14 * s;
    ctx.shadowOffsetY = 4 * s;

    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.parchment;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 2.6 * s;
    ctx.strokeStyle = o.goldRim ? PALETTE.chronoGold : '#221E1A';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.87, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(60,48,32,0.28)';
    ctx.lineWidth = 1.2 * s;
    ctx.stroke();

    // Hand-inked inner icon
    ctx.strokeStyle = '#2B231B';
    ctx.fillStyle = '#7A542E';
    ctx.lineWidth = 2.2 * s;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (icon === 'ship') {
      // Sailing caravel/galley
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, r * 0.14);
      ctx.lineTo(r * 0.48, r * 0.14);
      ctx.lineTo(r * 0.32, r * 0.38);
      ctx.lineTo(-r * 0.34, r * 0.38);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F7F2E4';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.46);
      ctx.quadraticCurveTo(r * 0.34, -r * 0.16, r * 0.06, r * 0.08);
      ctx.lineTo(-r * 0.06, r * 0.08);
      ctx.quadraticCurveTo(r * 0.12, -r * 0.18, 0, -r * 0.46);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#3E6E8C';
      ctx.beginPath();
      ctx.moveTo(-r * 0.52, r * 0.44);
      ctx.quadraticCurveTo(-r * 0.2, r * 0.34, 0, r * 0.44);
      ctx.quadraticCurveTo(r * 0.25, r * 0.52, r * 0.52, r * 0.42);
      ctx.stroke();
    } else if (icon === 'coins') {
      ctx.fillStyle = '#9E342E';
      ctx.beginPath();
      ctx.arc(r * 0.1, r * 0.05, r * 0.34, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#E0B236';
      [[-0.26, 0.24], [-0.1, 0.28], [-0.22, 0.08]].forEach(([cx, cy]) => {
        ctx.beginPath();
        ctx.arc(cx * r, cy * r, r * 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
    } else if (icon === 'cannon') {
      ctx.fillStyle = '#4A4D52';
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, r * 0.08);
      ctx.lineTo(r * 0.44, -r * 0.24);
      ctx.lineTo(r * 0.5, -r * 0.08);
      ctx.lineTo(-r * 0.4, r * 0.26);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#7A542E';
      ctx.beginPath();
      ctx.arc(-r * 0.12, r * 0.26, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (icon === 'chain') {
      for (let k = -1; k <= 1; k++) {
        ctx.strokeStyle = '#2B231B';
        ctx.lineWidth = 3.2 * s;
        ctx.beginPath();
        ctx.ellipse(k * r * 0.3, 0, r * 0.22, r * 0.12, 0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (icon === 'alliance') {
      ctx.strokeStyle = '#2B231B';
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.moveTo(-r * 0.4, r * 0.36); ctx.lineTo(r * 0.4, -r * 0.36);
      ctx.moveTo(r * 0.4, r * 0.36); ctx.lineTo(-r * 0.4, -r * 0.36);
      ctx.stroke();
      ctx.fillStyle = '#C5862D';
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Red blockade X strike (matches BIug5GNzvI4/maxres1.jpg)
    if (o.blocked) {
      const bp = clamp(o.blockProgress == null ? 1 : o.blockProgress, 0, 1);
      if (bp > 0.02) {
        const xr = r * 0.96 * bp;
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#181412';
        ctx.lineWidth = 13 * s;
        ctx.beginPath();
        ctx.moveTo(-xr, -xr); ctx.lineTo(xr, xr);
        ctx.moveTo(xr, -xr); ctx.lineTo(-xr, xr);
        ctx.stroke();
        ctx.strokeStyle = PALETTE.blockadeRed;
        ctx.lineWidth = 8.5 * s;
        ctx.beginPath();
        ctx.moveTo(-xr, -xr); ctx.lineTo(xr, xr);
        ctx.moveTo(xr, -xr); ctx.lineTo(-xr, xr);
        ctx.stroke();
      }
    }

    // Numbered causal synthesis badge (1, 2, 3)
    if (o.number != null) {
      const br = 18 * s;
      const bx = r * 0.72, by = -r * 0.72;
      ctx.fillStyle = PALETTE.chronoGold;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.lineWidth = 2.2 * s;
      ctx.strokeStyle = '#121417';
      ctx.stroke();
      ctx.fillStyle = '#121417';
      ctx.font = `800 ${Math.round(20 * s)}px "Montserrat", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(o.number), bx, by + 1 * s);
    }

    ctx.restore();
  }

  // Graphic-novel hand-inked commander bust portraits for Duel Cards & Thumbnails
  function drawCommanderBust(ctx, cx, cy, size, commanderId) {
    const imgs = global.PortraitImages || {};
    const img = imgs[commanderId];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      const r = size * 0.56;
      ctx.beginPath();
      ctx.arc(0, size * 0.02, r, 0, Math.PI * 2);
      ctx.clip();
      const aspect = img.naturalWidth / img.naturalHeight;
      const dh = r * 2.12;
      const dw = dh * aspect;
      ctx.drawImage(img, -dw * 0.5, -dh * 0.48, dw, dh);
      ctx.restore();
      return;
    }

    const s = size / 240;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(s, s);

    // Clip in soft circular medallion fade
    ctx.beginPath();
    ctx.arc(0, 8, 114, 0, Math.PI * 2);
    ctx.clip();

    const ink = '#171210';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';

    if (commanderId === 'mehmed2') {
      // Sultan Mehmed II: crimson brocade kaftan, dark fur collar, tall white ribbed turban with red taj
      // Shoulders & fur collar
      ctx.fillStyle = '#7C1A24';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-104, 125);
      ctx.quadraticCurveTo(-82, 42, -32, 34);
      ctx.lineTo(36, 34);
      ctx.quadraticCurveTo(88, 44, 106, 125);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gold brocade trim & dark sable fur lapels
      ctx.fillStyle = '#2B201B';
      ctx.beginPath();
      ctx.moveTo(-54, 36);
      ctx.quadraticCurveTo(-28, 72, -18, 125);
      ctx.lineTo(22, 125);
      ctx.quadraticCurveTo(32, 72, 56, 36);
      ctx.lineTo(28, 32);
      ctx.lineTo(-28, 32);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.strokeStyle = '#D8AF4C';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-56, 40); ctx.lineTo(-22, 122);
      ctx.moveTo(58, 40); ctx.lineTo(24, 122);
      ctx.stroke();

      // Neck & 3/4 face looking right toward Constantinople
      ctx.fillStyle = '#D7A37C';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(-22, 42);
      ctx.lineTo(-22, 8);
      ctx.lineTo(20, 12);
      ctx.lineTo(18, 44);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Head contour
      ctx.fillStyle = '#E4B48E';
      ctx.beginPath();
      ctx.moveTo(-36, -34);
      ctx.quadraticCurveTo(-40, 6, -24, 24);
      ctx.quadraticCurveTo(-4, 36, 20, 30);
      ctx.quadraticCurveTo(38, 20, 40, -6);
      ctx.lineTo(48, -14); // aquiline nose bridge
      ctx.quadraticCurveTo(42, -26, 38, -42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Cheekbone warm shadow
      ctx.fillStyle = 'rgba(156, 95, 64, 0.36)';
      ctx.beginPath();
      ctx.moveTo(-34, -18);
      ctx.quadraticCurveTo(-12, 4, -10, 26);
      ctx.lineTo(-26, 22);
      ctx.closePath();
      ctx.fill();

      // Young trimmed beard & mustache
      ctx.fillStyle = '#241B17';
      ctx.beginPath();
      ctx.moveTo(-28, -2);
      ctx.quadraticCurveTo(-24, 24, 6, 32);
      ctx.quadraticCurveTo(30, 32, 36, 16);
      ctx.lineTo(30, 12);
      ctx.quadraticCurveTo(14, 22, -8, 16);
      ctx.quadraticCurveTo(-18, 8, -22, -4);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(12, 4);
      ctx.quadraticCurveTo(28, 0, 40, 8);
      ctx.quadraticCurveTo(26, 10, 12, 7);
      ctx.closePath();
      ctx.fill();

      // Determined brows & eyes
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(-8, -22); ctx.lineTo(14, -20);
      ctx.moveTo(24, -21); ctx.lineTo(38, -23);
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(5, -15, 3.2, 0, Math.PI * 2);
      ctx.arc(30, -16, 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Red inner taj cap
      ctx.fillStyle = '#A8202C';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(-22, -68);
      ctx.quadraticCurveTo(2, -98, 24, -68);
      ctx.lineTo(20, -42);
      ctx.lineTo(-20, -42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Voluminous ribbed white Ottoman kavuk turban
      ctx.fillStyle = '#F2EDE1';
      ctx.beginPath();
      ctx.ellipse(2, -48, 56, 30, -0.06, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Cloth folds on turban
      ctx.strokeStyle = 'rgba(70,60,48,0.45)';
      ctx.lineWidth = 2.0;
      [[-36, -54, 12, -26], [-24, -68, 34, -34], [-4, -74, 46, -46]].forEach(([x0, y0, x1, y1]) => {
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.quadraticCurveTo((x0 + x1) * 0.5, y0 + 16, x1, y1);
        ctx.stroke();
      });

      // Gold jeweled aigrette pin
      ctx.fillStyle = PALETTE.chronoGold;
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(24, -52, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

    } else {
      // Emperor Constantine XI (or classical armored commander): Tyrian purple cloak, gold lamellar, bronze crown-helmet
      ctx.fillStyle = commanderId === 'hannibal' ? '#582468' : '#4C1D5E';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-106, 125);
      ctx.quadraticCurveTo(-84, 44, -34, 34);
      ctx.lineTo(34, 34);
      ctx.quadraticCurveTo(86, 44, 106, 125);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gold/bronze cuirass & shoulder pauldrons
      ctx.fillStyle = '#B68A40';
      ctx.beginPath();
      ctx.moveTo(-62, 46);
      ctx.quadraticCurveTo(0, 74, 62, 46);
      ctx.lineTo(48, 125);
      ctx.lineTo(-48, 125);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Fibula clasp
      ctx.fillStyle = '#ECC138';
      ctx.beginPath();
      ctx.arc(-36, 56, 11, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Face looking left toward opponent
      ctx.fillStyle = '#DFB08C';
      ctx.beginPath();
      ctx.moveTo(36, -34);
      ctx.quadraticCurveTo(40, 6, 24, 24);
      ctx.quadraticCurveTo(4, 36, -20, 30);
      ctx.quadraticCurveTo(-38, 20, -40, -6);
      ctx.lineTo(-47, -14);
      ctx.quadraticCurveTo(-41, -26, -38, -42);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Full dark beard
      ctx.fillStyle = '#2B221D';
      ctx.beginPath();
      ctx.moveTo(30, -4);
      ctx.quadraticCurveTo(26, 28, -6, 36);
      ctx.quadraticCurveTo(-32, 34, -38, 14);
      ctx.lineTo(-30, 8);
      ctx.quadraticCurveTo(-14, 20, 8, 14);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Eyes & brow
      ctx.strokeStyle = ink;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(8, -22); ctx.lineTo(-14, -20);
      ctx.moveTo(-24, -21); ctx.lineTo(-38, -23);
      ctx.stroke();
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.arc(-5, -15, 3.2, 0, Math.PI * 2);
      ctx.arc(-29, -16, 2.8, 0, Math.PI * 2);
      ctx.fill();

      // Domed gilded helmet-crown (kamelaukion / Corinthian crest)
      ctx.fillStyle = '#D5A648';
      ctx.strokeStyle = ink;
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(-44, -36);
      ctx.quadraticCurveTo(-42, -88, 0, -92);
      ctx.quadraticCurveTo(42, -88, 44, -36);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Jeweled headband rim
      ctx.fillStyle = '#9E2432';
      ctx.beginPath();
      ctx.roundRect(-47, -44, 94, 13, 4);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F4EFE0';
      [-28, -14, 0, 14, 28].forEach((px) => {
        ctx.beginPath();
        ctx.arc(px, -37.5, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Bottom chest fade into dark card gradient
    const fade = ctx.createLinearGradient(0, 58, 0, 124);
    fade.addColorStop(0, 'rgba(14,13,12,0)');
    fade.addColorStop(1, 'rgba(14,13,12,0.95)');
    ctx.fillStyle = fade;
    ctx.fillRect(-120, 58, 240, 70);

    ctx.restore();
  }

  // Twin Commander Duel Cards (kinetic flank slam, blade clash spark, live troop count-up & force bar)
  function drawDuelOverlay(ctx, width, height, leftSpec, rightSpec, enterProgress, opts) {
    const p = clamp(enterProgress == null ? 1 : enterProgress, 0, 1);
    if (p <= 0.01) return;
    const o = opts || {};
    const animT = o.time || 0;
    const countP = clamp(o.countProgress == null ? 1 : o.countProgress, 0, 1);
    const s = width / 1920;

    // Dim underlying map + subtle dramatic crimson/violet side-glow
    ctx.save();
    ctx.fillStyle = `rgba(6, 8, 12, ${0.56 * easeOutExpo(p)})`;
    ctx.fillRect(0, 0, width, height);

    const sideGlow = ctx.createLinearGradient(0, 0, width, 0);
    sideGlow.addColorStop(0, `rgba(168, 28, 42, ${0.22 * p})`);
    sideGlow.addColorStop(0.5, 'rgba(8, 10, 14, 0)');
    sideGlow.addColorStop(1, `rgba(107, 36, 128, ${0.22 * p})`);
    ctx.fillStyle = sideGlow;
    ctx.fillRect(0, 0, width, height);

    const cardW = 392 * s;
    const cardH = 540 * s;
    const cy = 178 * s;
    const gapHalf = 78 * s;
    const lx = width * 0.5 - gapHalf - cardW;
    const rx = width * 0.5 + gapHalf;

    function formatAnimatedTroops(spec, cp) {
      if (cp >= 0.999 || !spec.countMax) return spec.troops;
      const e = easeOutExpo(cp);
      const fmt = (n) => String(Math.round(n / 500) * 500).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      if (spec.countMin != null) {
        return `≈ ${fmt(spec.countMin * e)} – ${fmt(spec.countMax * e)}`;
      }
      return `≈ ${fmt(spec.countMax * e)}`;
    }

    [
      [lx, leftSpec, -1],
      [rx, rightSpec, 1],
    ].forEach(([x0, spec, dir]) => {
      // Aggressive spring-snap flank slam from -260px / +260px
      const snap = springSnap(clamp(p * 1.18, 0, 1), 0.76, 16);
      const slide = (1 - snap) * 260 * s * dir;
      const x = x0 + slide;

      ctx.save();
      ctx.globalAlpha = clamp(p * 1.5, 0, 1);
      ctx.shadowColor = 'rgba(0,0,0,0.78)';
      ctx.shadowBlur = 34 * s;
      ctx.shadowOffsetY = 14 * s;

      const grad = ctx.createLinearGradient(x, cy, x, cy + cardH);
      grad.addColorStop(0, spec.topColor || '#6D151D');
      grad.addColorStop(0.62, spec.midColor || '#261113');
      grad.addColorStop(1, '#0E0D0C');

      ctx.beginPath();
      ctx.roundRect(x, cy, cardW, cardH, 12 * s);
      ctx.fillStyle = grad;
      ctx.fill();

      // Animated diagonal golden rim sheen sweeping across card
      ctx.save();
      ctx.clip();
      const sheenPos = ((animT * 0.55 + (dir < 0 ? 0.1 : 0.45)) % 1.6) - 0.3;
      const sx0 = x + cardW * sheenPos - 90 * s;
      const sheen = ctx.createLinearGradient(sx0, cy, sx0 + 160 * s, cy + cardH * 0.6);
      sheen.addColorStop(0, 'rgba(255,235,175,0)');
      sheen.addColorStop(0.5, 'rgba(255,235,175,0.13)');
      sheen.addColorStop(1, 'rgba(255,235,175,0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(x, cy, cardW, cardH);

      // 2.5D breathing commander portrait zoom inside card
      const bustScale = 1.0 + 0.055 * Math.sin(animT * 1.8 + (dir < 0 ? 0 : 1.2));
      ctx.save();
      ctx.translate(x + cardW * 0.5, cy + 252 * s);
      ctx.scale(bustScale, bustScale);
      drawCommanderBust(ctx, 0, 0, 238 * s, spec.commanderId);
      ctx.restore();
      ctx.restore();

      ctx.shadowColor = 'transparent';
      ctx.lineWidth = 2.8 * s;
      ctx.strokeStyle = PALETTE.goldBorder;
      ctx.beginPath();
      ctx.roundRect(x, cy, cardW, cardH, 12 * s);
      ctx.stroke();

      // Top diamond standard
      drawDiamondEmblem(ctx, x + cardW * 0.5, cy + 56 * s, 28, spec.emblem, spec.emblemBg || spec.topColor, null);

      // Commander name caption above stat
      if (spec.name) {
        ctx.fillStyle = 'rgba(240,242,245,0.88)';
        ctx.font = `700 ${Math.round(20 * s)}px "Montserrat", sans-serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(spec.name.toUpperCase(), x + cardW * 0.5, cy + 410 * s);
      }

      // Uncertainty-qualified troop count (#EFD98A) with live count-up
      ctx.fillStyle = PALETTE.statGold;
      ctx.font = `800 ${Math.round(38 * s)}px "Montserrat", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(formatAnimatedTroops(spec, countP), x + cardW * 0.5, cy + 468 * s);
      ctx.restore();
    });

    // Center crossed-weapons medallion + two-stage scimitar slash & clash spark!
    const mp = clamp((p - 0.14) / 0.86, 0, 1);
    if (mp > 0.01) {
      const ms = springSnap(mp, 0.72, 17);
      const mx = width * 0.5;
      const my = cy + cardH * 0.5;
      const mr = 52 * s * ms;
      ctx.save();
      ctx.translate(mx, my);
      ctx.shadowColor = 'rgba(0,0,0,0.75)';
      ctx.shadowBlur = 18 * s;
      ctx.beginPath();
      ctx.arc(0, 0, mr, 0, Math.PI * 2);
      ctx.fillStyle = '#141312';
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.lineWidth = 2.6 * s;
      ctx.strokeStyle = PALETTE.goldBorder;
      ctx.stroke();

      const slash1 = easeOutExpo(clamp(mp / 0.45, 0, 1));
      const slash2 = easeOutExpo(clamp((mp - 0.22) / 0.48, 0, 1));

      ctx.strokeStyle = '#F2EFE6';
      ctx.lineWidth = 4.6 * s;
      ctx.lineCap = 'round';
      if (slash1 > 0.02) {
        ctx.beginPath();
        ctx.moveTo(-mr * 0.54, mr * 0.50);
        ctx.lineTo(lerp(-mr * 0.54, mr * 0.54, slash1), lerp(mr * 0.50, -mr * 0.52, slash1));
        ctx.stroke();
      }
      if (slash2 > 0.02) {
        ctx.beginPath();
        ctx.moveTo(mr * 0.54, mr * 0.50);
        ctx.lineTo(lerp(mr * 0.54, -mr * 0.54, slash2), lerp(mr * 0.50, -mr * 0.52, slash2));
        ctx.stroke();
      }

      ctx.strokeStyle = PALETTE.chronoGold;
      ctx.lineWidth = 3.4 * s;
      ctx.beginPath();
      ctx.moveTo(-mr * 0.58, mr * 0.30); ctx.lineTo(-mr * 0.30, mr * 0.58);
      ctx.moveTo(mr * 0.30, mr * 0.58); ctx.lineTo(mr * 0.58, mr * 0.30);
      ctx.stroke();

      // Golden metallic clash spark burst right when blades cross!
      if (mp > 0.32 && mp < 0.98) {
        const sp = (mp - 0.32) / 0.66;
        const sparkAlpha = Math.sin(sp * Math.PI);
        ctx.globalAlpha = sparkAlpha;
        ctx.strokeStyle = '#FFF3B0';
        ctx.lineWidth = 2.4 * s;
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4 + 0.2;
          const r0 = mr * 0.12 * sp;
          const r1 = mr * (0.45 + 0.65 * sp);
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0);
          ctx.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Animated Force-Ratio Power Bar underneath cards (when o.showForceBar is true)
    if (o.showForceBar && p > 0.35) {
      const fp = easeOutExpo(clamp((p - 0.35) / 0.65, 0, 1));
      const totalW = rx + cardW - lx;
      const barY = cy + cardH + 26 * s;
      const barH = 16 * s;
      const leftShare = lerp(0.5, o.leftRatio || 0.90, countP);

      ctx.save();
      ctx.globalAlpha = fp;
      ctx.shadowColor = 'rgba(0,0,0,0.75)';
      ctx.shadowBlur = 12 * s;
      ctx.fillStyle = '#121417';
      ctx.beginPath();
      ctx.roundRect(lx, barY, totalW, barH, 999);
      ctx.fill();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(lx, barY, totalW, barH, 999);
      ctx.clip();
      ctx.fillStyle = PALETTE.imperialCrimson;
      ctx.fillRect(lx, barY, totalW * leftShare, barH);
      ctx.fillStyle = PALETTE.dynasticViolet;
      ctx.fillRect(lx + totalW * leftShare, barY, totalW * (1 - leftShare), barH);
      // Glowing divider clash point
      ctx.fillStyle = '#FFF3B0';
      ctx.fillRect(lx + totalW * leftShare - 2 * s, barY, 4 * s, barH);
      ctx.restore();

      ctx.strokeStyle = 'rgba(240,242,245,0.38)';
      ctx.lineWidth = 1.5 * s;
      ctx.beginPath();
      ctx.roundRect(lx, barY, totalW, barH, 999);
      ctx.stroke();

      if (o.ratioLabel) {
        ctx.font = `800 ${Math.round(17 * s)}px "Montserrat", sans-serif`;
        ctx.fillStyle = PALETTE.chronoGold;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(o.ratioLabel, width * 0.5, barY + barH + 8 * s);
      }
      ctx.restore();
    }

    ctx.restore();
  }

  // Subtle animated maritime wind/wave currents across open sea
  function drawSeaCurrents(ctx, width, height, t, alpha) {
    const a = (alpha == null ? 0.16 : alpha);
    if (a <= 0.005) return;
    const s = width / 1920;
    ctx.save();
    ctx.strokeStyle = `rgba(170, 198, 235, ${a})`;
    ctx.lineWidth = 1.3 * s;
    ctx.lineCap = 'round';
    for (let i = 0; i < 26; i++) {
      const seedX = hash2(i * 13 + 7, 31);
      const seedY = hash2(i * 29 + 3, 97);
      const drift = (t * (22 + (i % 5) * 6)) * s;
      const bx = ((seedX * width + drift) % (width + 180 * s)) - 90 * s;
      const by = seedY * height;
      const len = (42 + (i % 4) * 18) * s;
      const wave = Math.sin(t * 2.1 + i) * 4 * s;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + len * 0.5, by + wave, bx + len, by - wave * 0.4);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Deterministic war-room embers + dynamic spotlight atmosphere
  function drawWarRoomAtmosphere(ctx, width, height, t, intensity) {
    const inten = clamp(intensity == null ? 0.5 : intensity, 0, 1.5);
    if (inten <= 0.01) return;
    const s = width / 1920;
    ctx.save();

    // Drifting golden/crimson battlefield embers
    const count = Math.round(34 * inten);
    for (let i = 0; i < count; i++) {
      const rx = hash2(i * 17 + 5, 11);
      const ry = hash2(i * 41 + 9, 53);
      const speedY = (28 + (i % 7) * 9) * s;
      const speedX = (12 + (i % 5) * 5) * s * (i % 2 === 0 ? 1 : -0.7);
      const x = ((rx * width + t * speedX) % width + width) % width;
      const y = ((ry * height - t * speedY) % height + height) % height;
      const flicker = 0.45 + 0.55 * Math.sin(t * (4.5 + (i % 4)) + i * 1.7);
      const r = (1.6 + (i % 3) * 1.1) * s;

      ctx.globalAlpha = clamp(0.62 * inten * flicker, 0, 0.85);
      ctx.fillStyle = i % 3 === 0 ? '#FF6B4A' : '#FFD269';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Expanding kinetic shockwave ring + radial flash on drum/blockade/cannon hits
  function drawShockwaveBurst(ctx, x, y, progress, maxRadius, color) {
    const p = clamp(progress, 0, 1);
    if (p <= 0.005 || p >= 0.995) return;
    const s = ctx.canvas.width / 1920;
    const r = lerp(8 * s, (maxRadius || 130) * s, easeOutExpo(p));
    const fade = 1 - p;
    const col = color || PALETTE.chronoGold;

    ctx.save();
    ctx.strokeStyle = col;
    ctx.globalAlpha = fade * 0.9;
    ctx.lineWidth = (4.5 * fade + 1.0) * s;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.stroke();

    ctx.globalAlpha = fade * 0.45;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.35 * fade, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Animated 15th-century Ottoman siege cannon barrage against fortress walls
  function drawArtilleryBarrage(ctx, proj, volleys, t) {
    const s = ctx.canvas.width / 1920;
    for (let i = 0; i < volleys.length; i++) {
      const v = volleys[i];
      const dt = t - v.start;
      if (dt < 0 || dt > 1.8) continue;

      const [sx, sy] = proj.project(v.from[0], v.from[1]);
      const [tx, ty] = proj.project(v.to[0], v.to[1]);

      // 1. Muzzle flash at battery (0 .. 0.22s)
      if (dt < 0.25) {
        const mp = 1 - dt / 0.25;
        ctx.save();
        ctx.globalAlpha = mp;
        ctx.fillStyle = '#FFF0A8';
        ctx.beginPath();
        ctx.arc(sx, sy, 16 * s * mp, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#FF5722';
        ctx.beginPath();
        ctx.arc(sx, sy, 28 * s * mp, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 2. Glowing cannonball arc (0 .. 0.38s)
      const flight = clamp(dt / 0.36, 0, 1);
      if (flight < 1) {
        const bx = lerp(sx, tx, flight);
        const by = lerp(sy, ty, flight) - Math.sin(flight * Math.PI) * 34 * s;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 190, 92, 0.78)';
        ctx.lineWidth = 3.2 * s;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo((sx + tx) * 0.5, (sy + ty) * 0.5 - 34 * s, bx, by);
        ctx.stroke();
        ctx.fillStyle = '#FFF5CC';
        ctx.beginPath();
        ctx.arc(bx, by, 5 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Fortress wall impact flash + expanding gunpowder smoke cloud (0.34 .. 1.8s)
      if (dt >= 0.34) {
        const ip = clamp((dt - 0.34) / 1.45, 0, 1);
        drawShockwaveBurst(ctx, tx, ty, clamp((dt - 0.34) / 0.65, 0, 1), 68, '#FF7043');
        ctx.save();
        ctx.globalAlpha = (1 - ip) * 0.55;
        ctx.fillStyle = '#2A2624';
        ctx.beginPath();
        ctx.arc(tx - ip * 14 * s, ty - ip * 22 * s, (14 + ip * 32) * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // Animated convoy of 70 Ottoman galleys marching overland on greased timber sleepers across Galata Hill!
  function drawPortageConvoy(ctx, proj, geoPts, routeProgress, t) {
    const p = clamp(routeProgress, 0, 1);
    if (p <= 0.02) return;
    const s = proj.width / 1920;
    const screenPts = geoPts.map(([lon, lat]) => proj.project(lon, lat));
    const dense = sampleSpline(screenPts, 100);
    const maxIdx = Math.max(2, Math.round((dense.length - 1) * p));

    // 1. Greased timber log-road cross-ties along the overland track
    ctx.save();
    ctx.strokeStyle = 'rgba(216, 180, 112, 0.62)';
    ctx.lineWidth = 2.4 * s;
    for (let i = 3; i < maxIdx; i += 4) {
      const a = dense[i - 1], b = dense[i + 1] || dense[i];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 11 * s;
      const ny = (dx / len) * 11 * s;
      ctx.beginPath();
      ctx.moveTo(dense[i][0] - nx, dense[i][1] - ny);
      ctx.lineTo(dense[i][0] + nx, dense[i][1] + ny);
      ctx.stroke();
    }
    ctx.restore();

    // 2. Main gold route arrow underneath the ships
    drawCampaignArrow(ctx, proj, geoPts, p, { color: PALETTE.chronoGold, width: 13 });

    // 3. Convoy of 6 stylized white-and-gold Ottoman warships marching along the spline!
    const shipCount = 6;
    for (let k = 0; k < shipCount; k++) {
      const frac = p - k * 0.135;
      if (frac <= 0.04 || frac > 1.02) continue;
      const clampedF = clamp(frac, 0.02, 0.99);
      const idx = Math.min(dense.length - 2, Math.floor(clampedF * (dense.length - 1)));
      const pt = dense[idx];
      const nxt = dense[idx + 1];
      const ang = Math.atan2(nxt[1] - pt[1], nxt[0] - pt[0]);
      const bob = Math.sin(t * 7.5 + k * 1.4) * 1.8 * s;

      ctx.save();
      ctx.translate(pt[0], pt[1] + bob);
      ctx.rotate(ang);
      ctx.shadowColor = 'rgba(0,0,0,0.75)';
      ctx.shadowBlur = 8 * s;

      // Galley hull
      ctx.fillStyle = '#8E1B28';
      ctx.strokeStyle = '#F4EFE0';
      ctx.lineWidth = 1.8 * s;
      ctx.beginPath();
      ctx.moveTo(15 * s, 0);
      ctx.quadraticCurveTo(4 * s, 7.5 * s, -13 * s, 5.5 * s);
      ctx.lineTo(-15 * s, 0);
      ctx.lineTo(-13 * s, -5.5 * s);
      ctx.quadraticCurveTo(4 * s, -7.5 * s, 15 * s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Billowing white lateen sail upright above hull
      ctx.fillStyle = '#FFFDF7';
      ctx.strokeStyle = '#121417';
      ctx.lineWidth = 1.4 * s;
      ctx.beginPath();
      ctx.moveTo(-4 * s, -2 * s);
      ctx.quadraticCurveTo(5 * s, -16 * s, 10 * s, -3 * s);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  function drawPolityLabel(ctx, x, y, text, sizePx, alpha) {
    const s = ctx.canvas.width / 1920;
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : alpha;
    ctx.font = `italic 800 ${Math.round((sizePx || 32) * s)}px "Montserrat", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.88)';
    ctx.shadowBlur = 10 * s;
    ctx.shadowOffsetY = 2 * s;
    ctx.fillStyle = PALETTE.frontier;
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  function drawWaterLabel(ctx, x, y, text, sizePx, angleRad) {
    const s = ctx.canvas.width / 1920;
    ctx.save();
    ctx.translate(x, y);
    if (angleRad) ctx.rotate(angleRad);
    ctx.font = `italic 400 ${Math.round((sizePx || 24) * s)}px "Newsreader", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(216, 226, 240, 0.42)';
    const spaced = text.split('').join(' ');
    ctx.fillText(spaced, 0, 0);
    ctx.restore();
  }

  function drawCityPin(ctx, x, y, label, opts) {
    const o = opts || {};
    const s = ctx.canvas.width / 1920;
    ctx.save();
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.fillStyle = '#F4F5F7';
    ctx.beginPath();
    ctx.arc(x, y, 7.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#121417';
    ctx.lineWidth = 2.4 * s;
    ctx.stroke();
    ctx.fillStyle = o.accent || '#121417';
    ctx.beginPath();
    ctx.arc(x, y, 3.2 * s, 0, Math.PI * 2);
    ctx.fill();

    if (label) {
      ctx.font = `italic 800 ${Math.round((o.fontSize || 20) * s)}px "Montserrat", sans-serif`;
      const tw = ctx.measureText(label).width;
      const px = 12 * s, bh = 30 * s;
      const lx = o.align === 'left' ? x - 14 * s - tw - px * 2 : x + 14 * s;
      const ly = y - bh * 0.5;
      ctx.shadowColor = 'rgba(0,0,0,0.55)';
      ctx.shadowBlur = 8 * s;
      ctx.fillStyle = o.darkPill ? '#121417' : '#F4F5F7';
      ctx.beginPath();
      ctx.roundRect(lx, ly, tw + px * 2, bh, 4 * s);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = o.darkPill ? PALETTE.goldBorder : '#121417';
      ctx.lineWidth = 1.5 * s;
      ctx.stroke();
      ctx.fillStyle = o.darkPill ? PALETTE.chronoGold : '#121417';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + px, y + 1 * s);
    }
    ctx.restore();
  }

  // Canvas-drawn Chronometer Pill (used in static board thumbnails; DOM pill used in HyperFrames scenes)
  function drawChronometerCanvas(ctx, width, height, yearText) {
    const s = width / 1920;
    ctx.save();
    ctx.font = `800 ${Math.round(37 * s)}px "Montserrat", sans-serif`;
    const tw = ctx.measureText(yearText).width;
    const pw = Math.max(198 * s, tw + 68 * s);
    const ph = 58 * s;
    const px = (width - pw) * 0.5;
    const py = height - 112 * s;

    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 18 * s;
    ctx.shadowOffsetY = 5 * s;
    ctx.fillStyle = 'rgba(18, 20, 23, 0.94)';
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 999);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(240, 242, 245, 0.26)';
    ctx.lineWidth = 1.6 * s;
    ctx.stroke();

    ctx.fillStyle = PALETTE.chronoGold;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(yearText, width * 0.5, py + ph * 0.52);
    ctx.restore();
  }

  // Bottom-left locator mini-map for tactical-zoom shots
  function drawLocatorMiniMap(ctx, width, height, regionTheater, regionBbox, focusBoxLonLat) {
    const s = width / 1920;
    const mw = Math.round(280 * s);
    const mh = Math.round(168 * s);
    const mx = Math.round(56 * s);
    const my = height - mh - Math.round(84 * s);

    const mini = getBaseMapCanvas('mini', mw, mh, regionTheater, regionBbox, 'strategic');
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.68)';
    ctx.shadowBlur = 16 * s;
    ctx.beginPath();
    ctx.roundRect(mx, my, mw, mh, 8 * s);
    ctx.fillStyle = PALETTE.ocean;
    ctx.fill();
    ctx.clip();
    ctx.drawImage(mini.canvas, mx, my);

    // Highlight zoomed viewport box
    const [p0x, p0y] = mini.proj.project(focusBoxLonLat[0], focusBoxLonLat[3]);
    const [p1x, p1y] = mini.proj.project(focusBoxLonLat[2], focusBoxLonLat[1]);
    const bw = Math.max(14 * s, p1x - p0x);
    const bh = Math.max(10 * s, p1y - p0y);
    ctx.strokeStyle = PALETTE.chronoGold;
    ctx.lineWidth = 2.4 * s;
    ctx.strokeRect(mx + p0x - bw * 0.2, my + p0y - bh * 0.2, bw * 1.4, bh * 1.4);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(mx, my, mw, mh, 8 * s);
    ctx.strokeStyle = 'rgba(240,242,245,0.34)';
    ctx.lineWidth = 1.8 * s;
    ctx.stroke();
    ctx.restore();
  }

  global.CartographyKit = {
    PALETTE,
    clamp,
    lerp,
    easeOutExpo,
    easeInOutCubic,
    springSnap,
    createProjection,
    getBaseMapCanvas,
    drawTerritories,
    applyRadialVignette,
    drawCampaignArrow,
    drawTargetRings,
    drawDiamondEmblem,
    drawParchmentMedallion,
    drawCommanderBust,
    drawDuelOverlay,
    drawSeaCurrents,
    drawWarRoomAtmosphere,
    drawShockwaveBurst,
    drawArtilleryBarrage,
    drawPortageConvoy,
    drawPolityLabel,
    drawWaterLabel,
    drawCityPin,
    drawChronometerCanvas,
    drawLocatorMiniMap,
  };
})(window);
