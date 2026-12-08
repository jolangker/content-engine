/**
 * Lines of Power — Kinetic Obsidian 2.5D Cartographic Engine (v4, backward-compatible with v2/v3)
 * Pairs Natural Earth CC0 vector coastlines (window.GeoTheaters) with overscan 2.5D
 * pitch-tilt/banking cameras, 0.55x sharp 315-degree DEM hillshade + carved rivers,
 * elevated shadow-casting living campaign lines with streaming chevrons, borderless
 * full-bleed Cinema Apertures, cool mineral-stone eyewitness plates, and organic film grain.
 * Zero Math.random(); 100% seek-deterministic.
 */
(function (global) {
  'use strict';

  const PALETTE = {
    // v4 Kinetic Obsidian 2.5D canonical tokens
    abyssalSea: '#0A131C',
    abyssalShelf: '#122436',
    abyssalShoal: '#1E3C5C',
    basaltRelief: '#475461',
    basaltLit: '#768696',
    basaltShadow: '#222B34',
    venetianCrimson: '#BA2836',
    maritimeCobalt: '#2665AD',
    warmBrass: '#D9A74A',
    chalkIvory: '#F2F4F6',
    mineralStone: '#E4E9EE',
    mineralShade: '#CFD8E0',
    mineralInk: '#141E28',
    mineralMuted: '#4A5A6B',
    // Legacy v2/v3 tokens preserved for backward compatibility
    ocean: '#080C12',
    oceanShelf: '#132030',
    oceanShoal: '#1D3047',
    thumbNavy: '#0F2744',
    reliefMid: '#4A515B',
    reliefLight: '#768190',
    reliefShadow: '#252B33',
    tacticalEarth: '#222B21',
    tacticalRidge: '#585641',
    frontier: '#F2F4F6',
    chronoBg: '#0B0F16',
    chronoGold: '#D9A74A',
    statGold: '#F2D785',
    parchment: '#EAE0CA',
    imperialCrimson: '#BA2836',
    imperialAmber: '#BC7F26',
    dynasticViolet: '#7846A6',
    steppeTeal: '#349987',
    blockadeRed: '#E03B36',
    goldBorder: '#D9A74A',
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

  // Deterministic 2D value noise + FBM + ridged multifractal for crisp DEM elevation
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
      amp *= 0.48;
      freq *= 2.08;
    }
    return val / norm;
  }

  function ridgedFbm(x, y, octaves) {
    let sum = 0, amp = 0.52, freq = 1, weight = 1, norm = 0;
    for (let i = 0; i < (octaves || 4); i++) {
      let n = 1.0 - Math.abs(2.0 * noise2(x * freq, y * freq) - 1.0);
      n = n * n * weight;
      weight = clamp(n * 1.8, 0.25, 1.0);
      sum += n * amp;
      norm += amp;
      amp *= 0.48;
      freq *= 2.12;
    }
    return sum / norm;
  }

  // Real-world continental mountain belts + local Galata / Seventh-Hill topography
  const MOUNTAIN_SPINES = [
    // Alps (arc)
    [6.2, 44.8, 10.2, 46.5, 1.3, 1.08],
    [10.2, 46.5, 15.2, 47.0, 1.3, 1.02],
    // Apennines
    [9.4, 44.2, 16.0, 39.4, 0.9, 0.72],
    // Pyrenees
    [-1.8, 43.0, 2.9, 42.4, 0.85, 0.82],
    // Atlas
    [-6.2, 31.8, 8.2, 36.2, 1.5, 0.78],
    // Dinaric Alps, Pindus & Balkan ranges
    [15.2, 44.8, 22.0, 38.4, 1.35, 0.86],
    [22.4, 42.9, 27.6, 42.7, 1.1, 0.76],
    [23.4, 41.8, 26.2, 41.3, 0.9, 0.68],
    // Carpathians
    [18.5, 49.2, 26.2, 45.4, 1.35, 0.86],
    // Pontic Alps & Taurus Mountains (Anatolia)
    [27.4, 37.1, 37.6, 37.9, 1.45, 0.94],
    [31.0, 41.2, 41.4, 41.0, 1.25, 0.88],
    [29.5, 39.2, 35.4, 38.8, 1.6, 0.56],
    // Caucasus & Zagros
    [40.0, 43.6, 49.2, 40.4, 1.3, 1.12],
    [44.4, 37.5, 53.0, 29.5, 1.65, 0.96],
    // Bukit Barisan (Sumatra), Malay Titiwangsa & Java volcanic spine
    [96.0, 4.8, 105.5, -5.5, 1.1, 0.92],
    [100.8, 5.4, 102.4, 2.4, 0.8, 0.66],
    [106.0, -6.8, 114.5, -8.1, 0.85, 0.86],
    // Galata Ridge (Pera / Beyoglu) & Constantinople Seventh Hills (tactical close-up)
    [28.926, 41.008, 28.972, 41.013, 0.011, 0.82],
    [28.966, 41.030, 29.004, 41.049, 0.013, 0.96],
    [29.015, 41.018, 29.052, 41.045, 0.016, 0.78],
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
    const warpX = fbm(wx * 0.55 + 11.3, wy * 0.55 - 4.7, 3) * 0.9;
    const warpY = fbm(wx * 0.55 - 8.1, wy * 0.55 + 9.2, 3) * 0.9;
    const broad = fbm(wx * 0.75 + warpX * 0.5, wy * 0.75 + warpY * 0.5, 4);
    const sharpRidge = ridgedFbm(wx * 1.45 + warpX, wy * 1.45 + warpY, 4);
    let mtn = 0;
    for (let i = 0; i < MOUNTAIN_SPINES.length; i++) {
      const s = MOUNTAIN_SPINES[i];
      const d2 = segDistSq(lon, lat, s[0], s[1], s[2], s[3]);
      const r2 = s[4] * s[4];
      if (d2 < r2 * 4.2) {
        mtn = Math.max(mtn, s[5] * Math.exp(-d2 / r2));
      }
    }
    return broad * 0.34 + sharpRidge * (0.24 + 0.76 * mtn) + mtn * 0.54;
  }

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
    const fullKey = `v2:${cacheKey}:${width}x${height}:${bbox.join(',')}:${mode}`;
    if (_surfaceCache.has(fullKey)) return _surfaceCache.get(fullKey);

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    const proj = createProjection(bbox, width, height, 0);
    const s = width / 1920;

    // 1. Deep bathymetric sea ground
    const oceanHex = mode === 'thumbnail'
      ? PALETTE.thumbNavy
      : (mode === 'tactical' ? '#07111A' : PALETTE.ocean);
    ctx.fillStyle = oceanHex;
    ctx.fillRect(0, 0, width, height);

    // Subtle hydrographic graticule grid across open sea (Obsidian Elevation signature)
    if (mode !== 'thumbnail') {
      ctx.save();
      ctx.strokeStyle = mode === 'tactical' ? 'rgba(130, 185, 224, 0.055)' : 'rgba(165, 198, 232, 0.042)';
      ctx.lineWidth = Math.max(0.8, 1.0 * s);
      const step = Math.round((mode === 'tactical' ? 96 : 120) * s);
      for (let gx = step; gx < width; gx += step) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, height); ctx.stroke();
      }
      for (let gy = step; gy < height; gy += step) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(width, gy); ctx.stroke();
      }
      ctx.restore();
    }

    // Stepped 3-tier bathymetry shelf contours hugging coastlines
    const shelves = mode === 'thumbnail'
      ? [[46, 'rgba(34, 88, 150, 0.24)'], [22, 'rgba(54, 120, 192, 0.26)'], [8, 'rgba(110, 174, 238, 0.22)']]
      : (mode === 'tactical'
        ? [[42, 'rgba(16, 40, 62, 0.58)'], [20, 'rgba(26, 62, 92, 0.56)'], [7, 'rgba(92, 158, 198, 0.28)']]
        : [[44, 'rgba(18, 34, 54, 0.42)'], [20, 'rgba(28, 52, 78, 0.40)'], [7, 'rgba(72, 114, 158, 0.24)']]);

    for (let i = 0; i < shelves.length; i++) {
      const [lw, col] = shelves[i];
      ctx.save();
      traceLandPath(ctx, theater, proj);
      ctx.strokeStyle = col;
      ctx.lineWidth = Math.max(2, lw * s);
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    }

    // 2. Sculpted Hypsometric DEM Hillshade at crisp 1/2 resolution + stepped topographic contours
    const div = width >= 1200 ? 2 : 1.5;
    const hw = Math.max(320, Math.round(width / div));
    const hh = Math.max(180, Math.round(height / div));
    const hCanvas = document.createElement('canvas');
    hCanvas.width = hw;
    hCanvas.height = hh;
    const hCtx = hCanvas.getContext('2d');
    const img = hCtx.createImageData(hw, hh);
    const data = img.data;

    const spanLon = Math.max(0.08, bbox[2] - bbox[0]);
    const scaleFreq = spanLon < 0.5 ? 68.0 : (spanLon < 18 ? 1.05 : 0.52);

    const elevGrid = new Float32Array(hw * hh);
    for (let py = 0; py < hh; py++) {
      const sy = ((py + 0.5) / hh) * height;
      for (let px = 0; px < hw; px++) {
        const sx = ((px + 0.5) / hw) * width;
        const [lon, lat] = proj.unproject(sx, sy);
        elevGrid[py * hw + px] = elevationAt(lon, lat, scaleFreq);
      }
    }

    const zFactor = spanLon < 0.5 ? 4.2 : 4.8;
    const contourStep = mode === 'tactical' ? 0.14 : 0.21;

    for (let py = 0; py < hh; py++) {
      const ym = Math.max(0, py - 1), yp = Math.min(hh - 1, py + 1);
      for (let px = 0; px < hw; px++) {
        const xm = Math.max(0, px - 1), xp = Math.min(hw - 1, px + 1);
        const dzdx = (elevGrid[py * hw + xp] - elevGrid[py * hw + xm]) * zFactor * 7.2;
        const dzdy = (elevGrid[yp * hw + px] - elevGrid[ym * hw + px]) * zFactor * 7.2;

        // Sharp NW 315-degree directional key light + subtle ambient sky lift
        const nx = -dzdx, ny = -dzdy, nz = 1.0;
        const inv = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
        const keyLight = clamp((nx * -0.72 + ny * -0.56 + nz * 0.41) * inv, 0, 1);
        const elev = elevGrid[py * hw + px];

        // Crisp subtle hypsometric elevation contour lines
        const cMod = (elev / contourStep) % 1;
        const contourHit = (cMod < 0.055 || cMod > 0.945) ? 1.0 : 0.0;

        let r, g, b;
        if (mode === 'tactical') {
          // Elevated 2.5D olive-bronze & limestone ridge diorama palette
          const mix = clamp((elev - 0.15) / 1.15, 0, 1);
          const br = lerp(31, 118, mix);
          const bg = lerp(42, 108, mix);
          const bb = lerp(31, 80, mix);
          const lightMul = 0.50 + Math.pow(keyLight, 0.92) * 0.96;
          const cBoost = contourHit * 13;
          r = clamp(Math.round(br * lightMul + cBoost), 16, 178);
          g = clamp(Math.round(bg * lightMul + cBoost), 22, 166);
          b = clamp(Math.round(bb * lightMul + cBoost * 0.7), 16, 132);
        } else {
          // Obsidian Elevation cool slate-basalt DEM relief (#252B33 .. #4A515B .. #8C98A8)
          const mix = clamp((elev - 0.18) / 1.2, 0, 1);
          const baseR = lerp(42, 112, mix);
          const baseG = lerp(48, 120, mix);
          const baseB = lerp(57, 133, mix);
          const shadeDelta = (keyLight - 0.42) * 86;
          const cBoost = contourHit * 7;
          r = clamp(Math.round(baseR + shadeDelta + cBoost), 26, 162);
          g = clamp(Math.round(baseG + shadeDelta + cBoost), 31, 170);
          b = clamp(Math.round(baseB + shadeDelta + cBoost * 1.1), 38, 184);
        }

        const idx = (py * hw + px) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    hCtx.putImageData(img, 0, 0);

    // Clip hillshade cleanly inside Natural Earth land polygons
    ctx.save();
    traceLandPath(ctx, theater, proj);
    ctx.clip();
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(hCanvas, 0, 0, width, height);

    // Subtle 2.5D tabletop beveled shoreline rim shadow on SE edges
    if (mode === 'tactical') {
      ctx.strokeStyle = 'rgba(232, 214, 170, 0.22)';
      ctx.lineWidth = Math.max(2, 3.2 * s);
      traceLandPath(ctx, theater, proj);
      ctx.stroke();
    }
    ctx.restore();

    // Carve inland lakes/seas back to ocean color
    if (theater.lakes && theater.lakes.length) {
      ctx.save();
      traceLakesPath(ctx, theater, proj);
      ctx.fillStyle = oceanHex;
      ctx.fill();
      ctx.strokeStyle = 'rgba(180, 210, 240, 0.22)';
      ctx.lineWidth = Math.max(0.9, 1.1 * s);
      ctx.stroke();
      ctx.restore();
    }

    // Crisp illuminated coastal hairline
    ctx.save();
    traceLandPath(ctx, theater, proj);
    ctx.strokeStyle = mode === 'tactical' ? 'rgba(232, 218, 182, 0.40)' : 'rgba(220, 232, 248, 0.26)';
    ctx.lineWidth = Math.max(1.0, 1.35 * s);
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
    g.lineWidth = p * 0.44;
    g.beginPath();
    g.moveTo(-p * 0.5, p * 0.5); g.lineTo(p * 0.5, -p * 0.5);
    g.moveTo(0, p); g.lineTo(p, 0);
    g.moveTo(p * 0.5, p * 1.5); g.lineTo(p * 1.5, p * 0.5);
    g.stroke();
    return ctx.createPattern(c, 'repeat');
  }

  // Satin translucent imperial washes with luminous inner border rim + crisp 2px frontier
  function drawTerritories(ctx, theater, proj, territories, width, height) {
    if (!territories || !territories.length) return;
    const s = width / 1920;
    const off = document.createElement('canvas');
    off.width = width;
    off.height = height;
    const octx = off.getContext('2d');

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

      // Clip to real Natural Earth land
      pctx.globalCompositeOperation = 'destination-in';
      pctx.drawImage(off, 0, 0);

      // Composite preserving sculpted DEM relief underneath
      ctx.save();
      ctx.globalAlpha = alpha * (t.washOpacity || 0.76);
      ctx.globalCompositeOperation = 'hard-light';
      ctx.drawImage(polyCanvas, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = alpha * 0.30;
      ctx.drawImage(polyCanvas, 0, 0);
      ctx.restore();

      if (t.border !== false) {
        // Luminous inner frontier rim + crisp 2px off-white border
        ctx.save();
        ctx.globalAlpha = alpha * 0.96;
        traceLandPath(ctx, theater, proj);
        ctx.clip();
        ctx.beginPath();
        for (let k = 0; k < t.coords.length; k++) {
          const [x, y] = proj.project(t.coords[k][0], t.coords[k][1]);
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        // Soft inner luminous glow
        ctx.strokeStyle = 'rgba(255, 236, 200, 0.24)';
        ctx.lineWidth = (t.borderWidth || 2.2) * 3.4 * s;
        ctx.lineJoin = 'round';
        ctx.stroke();
        // Crisp 2px frontier hairline
        ctx.strokeStyle = t.borderColor || PALETTE.frontier;
        ctx.lineWidth = (t.borderWidth || 2.2) * s;
        ctx.stroke();
        ctx.restore();

        // Crisp coastal outline where territory meets sea
        ctx.save();
        ctx.globalAlpha = alpha * 0.92;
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
        ctx.lineWidth = (t.borderWidth || 2.0) * s;
        ctx.stroke();
        ctx.restore();
      }
    }
  }

  function applyRadialVignette(ctx, width, height, strength) {
    const s = strength == null ? 0.32 : strength;
    const r0 = Math.min(width, height) * 0.38;
    const r1 = Math.hypot(width * 0.55, height * 0.55);
    const grad = ctx.createRadialGradient(width * 0.5, height * 0.48, r0, width * 0.5, height * 0.5, r1);
    grad.addColorStop(0, 'rgba(4, 7, 12, 0)');
    grad.addColorStop(1, `rgba(4, 7, 12, ${s})`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);
  }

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
      const x = 0.5 * ((2 * p1[0]) + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3);
      const y = 0.5 * ((2 * p1[1]) + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3);
      out.push([x, y]);
    }
    return out;
  }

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
    const stroke = o.casing || '#0B0F16';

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
    ctx.shadowColor = 'rgba(0,0,0,0.62)';
    ctx.shadowBlur = 12 * scale;
    ctx.shadowOffsetY = 4 * scale;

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
    const pulse = 1 + 0.09 * Math.sin((pulsePhase || 0) * Math.PI * 2);

    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, 6.5 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0B0F16';
    ctx.lineWidth = 2.2 * s;
    ctx.stroke();

    [26, 52].forEach((r, idx) => {
      ctx.beginPath();
      ctx.arc(x, y, r * s * pulse, 0, Math.PI * 2);
      ctx.strokeStyle = col;
      ctx.globalAlpha = a * (idx === 0 ? 0.88 : 0.44);
      ctx.lineWidth = (idx === 0 ? 2.4 : 1.5) * s;
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawDiamondEmblem(ctx, x, y, radius, emblem, bgHex, ribbonText, ribbonSide) {
    const s = ctx.canvas.width / 1920;
    const r = radius * s;

    ctx.save();
    if (ribbonText) {
      ctx.font = `800 ${Math.round(24 * s)}px "Barlow Condensed", sans-serif`;
      const tw = ctx.measureText(ribbonText).width;
      const padX = 16 * s;
      const bh = 36 * s;
      const dir = ribbonSide === 'left' ? -1 : 1;
      const rx = dir < 0 ? x - r * 0.72 - tw - padX * 2 : x + r * 0.72;
      const ry = y - bh * 0.5;
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 12 * s;
      ctx.fillStyle = 'rgba(11, 15, 22, 0.94)';
      ctx.beginPath();
      ctx.roundRect(rx, ry, tw + padX * 2, bh, 5 * s);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = 'rgba(232, 185, 58, 0.62)';
      ctx.lineWidth = 1.5 * s;
      ctx.stroke();
      ctx.fillStyle = '#F3F6FA';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ctx.fillText(ribbonText, rx + padX, y + 1 * s);
    }

    ctx.translate(x, y);
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 12 * s;
    ctx.shadowOffsetY = 3 * s;

    ctx.beginPath();
    ctx.moveTo(0, -r); ctx.lineTo(r, 0); ctx.lineTo(0, r); ctx.lineTo(-r, 0);
    ctx.closePath();
    ctx.fillStyle = bgHex || '#8C1D28';
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 2.4 * s;
    ctx.strokeStyle = PALETTE.goldBorder;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -r * 0.84); ctx.lineTo(r * 0.84, 0); ctx.lineTo(0, r * 0.84); ctx.lineTo(-r * 0.84, 0);
    ctx.closePath();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.1 * s;
    ctx.stroke();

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
      ctx.strokeStyle = PALETTE.chronoGold;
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
      ctx.fillStyle = PALETTE.chronoGold;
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
      ctx.strokeStyle = PALETTE.imperialCrimson;
      ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.42); ctx.lineTo(0, r * 0.42);
      ctx.moveTo(-r * 0.42, 0); ctx.lineTo(r * 0.42, 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  // NEW v2: Epistemic Telemetry Stamp (borrowed from Direction D)
  function drawEpistemicTag(ctx, x, y, kicker, headline, opts) {
    const o = opts || {};
    const s = ctx.canvas.width / 1920;
    const alpha = o.alpha == null ? 1 : clamp(o.alpha, 0, 1);
    if (alpha <= 0.01) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    const padX = 18 * s;
    const padY = 12 * s;
    ctx.font = `700 ${Math.round(14 * s)}px "JetBrains Mono", monospace`;
    const kw = kicker ? ctx.measureText(kicker).width : 0;
    ctx.font = `800 ${Math.round((o.headlineSize || 24) * s)}px "Barlow Condensed", sans-serif`;
    const hw = headline ? ctx.measureText(headline).width : 0;
    const bw = Math.max(kw, hw) + padX * 2 + 6 * s;
    const bh = headline ? 64 * s : 34 * s;
    const bx = o.align === 'right' ? x - bw : x;

    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 16 * s;
    ctx.fillStyle = 'rgba(11, 15, 22, 0.90)';
    ctx.beginPath();
    ctx.roundRect(bx, y, bw, bh, 5 * s);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(243, 246, 250, 0.16)';
    ctx.lineWidth = 1.2 * s;
    ctx.stroke();

    // Left brass vertical rule
    ctx.fillStyle = o.accent || PALETTE.chronoGold;
    ctx.fillRect(bx, y, 4 * s, bh);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    if (kicker) {
      ctx.font = `700 ${Math.round(14 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = o.accent || PALETTE.chronoGold;
      ctx.fillText(kicker, bx + padX + 4 * s, headline ? y + padY + 8 * s : y + bh * 0.52);
    }
    if (headline) {
      ctx.font = `800 ${Math.round((o.headlineSize || 24) * s)}px "Barlow Condensed", sans-serif`;
      ctx.fillStyle = PALETTE.frontier;
      ctx.fillText(headline, bx + padX + 4 * s, y + bh - padY - 9 * s);
    }
    ctx.restore();
  }

  // NEW v2: 2.5D Brass Spatial Leader Pin + Floating Tactical Plaque (borrowed from Direction C)
  function drawSpatialPin(ctx, x, y, title, subtext, opts) {
    const o = opts || {};
    const s = ctx.canvas.width / 1920;
    const alpha = o.alpha == null ? 1 : clamp(o.alpha, 0, 1);
    if (alpha <= 0.01) return;

    const stemH = (o.stemHeight || 68) * s;
    const accent = o.accent || PALETTE.chronoGold;
    const side = o.side || 'right';

    ctx.save();
    ctx.globalAlpha = alpha;

    // Ground anchor halo + cast shadow
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.beginPath();
    ctx.ellipse(x + 5 * s, y + 4 * s, 9 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x, y, 10 * s, 0, Math.PI * 2);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 1.6 * s;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x, y, 4.5 * s, 0, Math.PI * 2);
    ctx.fillStyle = accent;
    ctx.fill();

    // Vertical brass leader pin rising off the 2.5D terrain
    const topY = y - stemH;
    const kneeX = x + (side === 'left' ? -24 : 24) * s;
    ctx.strokeStyle = accent;
    ctx.lineWidth = 2.0 * s;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, topY);
    ctx.lineTo(kneeX, topY);
    ctx.stroke();

    // Floating dark smoked-glass tactical plaque
    ctx.font = `800 ${Math.round(22 * s)}px "Barlow Condensed", sans-serif`;
    const tw = ctx.measureText(title).width;
    ctx.font = `500 ${Math.round(13.5 * s)}px "JetBrains Mono", monospace`;
    const sw = subtext ? ctx.measureText(subtext).width : 0;
    const padX = 15 * s;
    const pw = Math.max(tw, sw) + padX * 2 + 6 * s;
    const ph = subtext ? 54 * s : 34 * s;
    const px = side === 'left' ? kneeX - pw : kneeX;
    const py = topY - ph * 0.5;

    ctx.shadowColor = 'rgba(0,0,0,0.72)';
    ctx.shadowBlur = 18 * s;
    ctx.shadowOffsetY = 5 * s;
    ctx.fillStyle = 'rgba(11, 15, 22, 0.94)';
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 5 * s);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = 'rgba(232, 185, 58, 0.56)';
    ctx.lineWidth = 1.4 * s;
    ctx.stroke();

    ctx.fillStyle = accent;
    ctx.fillRect(px, py, 4 * s, ph);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.font = `800 ${Math.round(22 * s)}px "Barlow Condensed", sans-serif`;
    ctx.fillStyle = PALETTE.frontier;
    ctx.fillText(title, px + padX + 2 * s, subtext ? py + 19 * s : py + ph * 0.52);
    if (subtext) {
      ctx.font = `500 ${Math.round(13.5 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = PALETTE.statGold;
      ctx.fillText(subtext, px + padX + 2 * s, py + ph - 14 * s);
    }

    ctx.restore();
  }

  // NEW v2: 2.5D Extruded Architectural Fortress Wall + Bastion Towers with SE directional shadows
  function drawFortressWall(ctx, proj, geoPts, opts) {
    const o = opts || {};
    const s = proj.width / 1920;
    const pts = geoPts.map(([lon, lat]) => proj.project(lon, lat));
    if (pts.length < 2) return;
    const dense = sampleSpline(pts, 28);

    ctx.save();
    // 1. SE directional cast shadow on terrain
    ctx.strokeStyle = 'rgba(4, 7, 12, 0.64)';
    ctx.lineWidth = 13 * s;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    dense.forEach(([x, y], i) => (i ? ctx.lineTo(x + 7 * s, y + 6 * s) : ctx.moveTo(x + 7 * s, y + 6 * s)));
    ctx.stroke();

    // 2. Crimson outer defensive line (moat / combat line)
    ctx.strokeStyle = o.accent || PALETTE.imperialCrimson;
    ctx.lineWidth = 8.5 * s;
    ctx.beginPath();
    dense.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();

    // 3. Limestone masonry wall crest
    ctx.strokeStyle = '#DDD3BE';
    ctx.lineWidth = 3.2 * s;
    ctx.beginPath();
    dense.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();

    // 4. Bastion watchtowers along wall with 315-degree lit cap + shadow
    const step = o.towerStep || 4;
    for (let i = 0; i < dense.length; i += step) {
      const [tx, ty] = dense[i];
      ctx.fillStyle = 'rgba(4, 7, 12, 0.62)';
      ctx.fillRect(tx - 3 * s, ty - 2 * s, 12 * s, 11 * s);
      ctx.fillStyle = '#B8AD96';
      ctx.strokeStyle = '#181410';
      ctx.lineWidth = 1.4 * s;
      ctx.fillRect(tx - 5.5 * s, ty - 5.5 * s, 11 * s, 11 * s);
      ctx.strokeRect(tx - 5.5 * s, ty - 5.5 * s, 11 * s, 11 * s);
      ctx.fillStyle = '#F3EAD4';
      ctx.fillRect(tx - 4.5 * s, ty - 4.5 * s, 5 * s, 5 * s);
    }
    ctx.restore();
  }

  function drawParchmentMedallion(ctx, x, y, radius, icon, opts) {
    const o = opts || {};
    const s = ctx.canvas.width / 1920;
    const scale = o.scale == null ? 1 : o.scale;
    if (scale <= 0.02) return;
    const r = radius * s * scale;

    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 14 * s;
    ctx.shadowOffsetY = 4 * s;

    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fillStyle = PALETTE.parchment;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.lineWidth = 2.6 * s;
    ctx.strokeStyle = o.goldRim ? PALETTE.chronoGold : '#1D1915';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, 0, r * 0.87, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(60,48,32,0.32)';
    ctx.lineWidth = 1.2 * s;
    ctx.stroke();

    ctx.strokeStyle = '#261F18';
    ctx.fillStyle = '#7A542E';
    ctx.lineWidth = 2.2 * s;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (icon === 'ship') {
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, r * 0.14); ctx.lineTo(r * 0.48, r * 0.14);
      ctx.lineTo(r * 0.32, r * 0.38); ctx.lineTo(-r * 0.34, r * 0.38);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#F7F2E4';
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.46);
      ctx.quadraticCurveTo(r * 0.34, -r * 0.16, r * 0.06, r * 0.08);
      ctx.lineTo(-r * 0.06, r * 0.08);
      ctx.quadraticCurveTo(r * 0.12, -r * 0.18, 0, -r * 0.46);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#3E6E8C';
      ctx.beginPath();
      ctx.moveTo(-r * 0.52, r * 0.44);
      ctx.quadraticCurveTo(-r * 0.2, r * 0.34, 0, r * 0.44);
      ctx.quadraticCurveTo(r * 0.25, r * 0.52, r * 0.52, r * 0.42);
      ctx.stroke();
    } else if (icon === 'coins') {
      ctx.fillStyle = '#9E342E';
      ctx.beginPath(); ctx.arc(r * 0.1, r * 0.05, r * 0.34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#E0B236';
      [[-0.26, 0.24], [-0.1, 0.28], [-0.22, 0.08]].forEach(([cx, cy]) => {
        ctx.beginPath(); ctx.arc(cx * r, cy * r, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      });
    } else if (icon === 'cannon') {
      ctx.fillStyle = '#4A4D52';
      ctx.beginPath();
      ctx.moveTo(-r * 0.48, r * 0.08); ctx.lineTo(r * 0.44, -r * 0.24);
      ctx.lineTo(r * 0.5, -r * 0.08); ctx.lineTo(-r * 0.4, r * 0.26);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7A542E';
      ctx.beginPath(); ctx.arc(-r * 0.12, r * 0.26, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (icon === 'chain') {
      for (let k = -1; k <= 1; k++) {
        ctx.strokeStyle = '#261F18';
        ctx.lineWidth = 3.2 * s;
        ctx.beginPath();
        ctx.ellipse(k * r * 0.3, 0, r * 0.22, r * 0.12, 0.35, 0, Math.PI * 2);
        ctx.stroke();
      }
    } else if (icon === 'alliance') {
      ctx.strokeStyle = '#261F18';
      ctx.lineWidth = 3 * s;
      ctx.beginPath();
      ctx.moveTo(-r * 0.4, r * 0.36); ctx.lineTo(r * 0.4, -r * 0.36);
      ctx.moveTo(r * 0.4, r * 0.36); ctx.lineTo(-r * 0.4, -r * 0.36);
      ctx.stroke();
      ctx.fillStyle = '#C7882C';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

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

    if (o.number != null) {
      const br = 18 * s;
      const bx = r * 0.72, by = -r * 0.72;
      ctx.fillStyle = PALETTE.chronoGold;
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill();
      ctx.lineWidth = 2.2 * s;
      ctx.strokeStyle = '#0B0F16';
      ctx.stroke();
      ctx.fillStyle = '#0B0F16';
      ctx.font = `700 ${Math.round(19 * s)}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(o.number), bx, by + 1 * s);
    }

    ctx.restore();
  }

  function drawCommanderBust(ctx, cx, cy, size, commanderId) {
    const imgs = global.PortraitImages || {};
    const img = imgs[commanderId];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.translate(cx, cy);
      const r = size * 0.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.clip();
      const aspect = img.naturalWidth / img.naturalHeight;
      const dh = r * 2.22;
      const dw = dh * aspect;
      ctx.drawImage(img, -dw * 0.5, -dh * 0.44, dw, dh);
      ctx.restore();
      return;
    }
    // Crisp fallback silhouette if image not loaded
    ctx.save();
    ctx.translate(cx, cy);
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
    ctx.fillStyle = '#222832';
    ctx.fill();
    ctx.restore();
  }

  // v2 SIGNATURE: Smoked-Glass Tactical Wing Bezels (leaves 920px live battlefield open in center!)
  function drawDuelOverlay(ctx, width, height, leftSpec, rightSpec, enterProgress, opts) {
    const p = clamp(enterProgress == null ? 1 : enterProgress, 0, 1);
    if (p <= 0.01) return;
    const o = opts || {};
    const animT = o.time || 0;
    const countP = clamp(o.countProgress == null ? 1 : o.countProgress, 0, 1);
    const s = width / 1920;

    // Subtle edge-vignette veil (keeps the central strait & arrows bright and legible!)
    ctx.save();
    const edgeVeil = ctx.createLinearGradient(0, 0, width, 0);
    edgeVeil.addColorStop(0, `rgba(6, 9, 14, ${0.72 * easeOutExpo(p)})`);
    edgeVeil.addColorStop(0.28, `rgba(6, 9, 14, ${0.26 * easeOutExpo(p)})`);
    edgeVeil.addColorStop(0.50, `rgba(6, 9, 14, ${0.14 * easeOutExpo(p)})`);
    edgeVeil.addColorStop(0.72, `rgba(6, 9, 14, ${0.26 * easeOutExpo(p)})`);
    edgeVeil.addColorStop(1, `rgba(6, 9, 14, ${0.72 * easeOutExpo(p)})`);
    ctx.fillStyle = edgeVeil;
    ctx.fillRect(0, 0, width, height);

    const wingW = 432 * s;
    const wingH = 616 * s;
    const wy = 166 * s;
    const lx = 68 * s;
    const rx = width - 68 * s - wingW;

    function formatAnimatedTroops(spec, cp) {
      if (cp >= 0.999 || !spec.countMax) return spec.troops;
      const e = easeOutExpo(cp);
      const fmt = (n) => String(Math.round(n / 500) * 500).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      if (spec.countMin != null) {
        return `≈ ${fmt(spec.countMin * e)} – ${fmt(spec.countMax * e)}`;
      }
      return `≈ ${fmt(spec.countMax * e)}`;
    }

    const leftRatio = o.leftRatio || 0.90;

    [
      [lx, leftSpec, -1, leftRatio, PALETTE.imperialCrimson, 'BESIEGING FORCE'],
      [rx, rightSpec, 1, 1 - leftRatio, PALETTE.dynasticViolet, 'GARRISON FORCE'],
    ].forEach(([x0, spec, dir, share, defaultAccent, roleTag]) => {
      const snap = springSnap(clamp(p * 1.16, 0, 1), 0.78, 15);
      const slide = (1 - snap) * 320 * s * dir;
      const x = x0 + slide;
      const accent = spec.accentColor || defaultAccent;

      ctx.save();
      ctx.globalAlpha = clamp(p * 1.5, 0, 1);

      // Smoked-glass wing card shell
      ctx.shadowColor = 'rgba(0,0,0,0.82)';
      ctx.shadowBlur = 32 * s;
      ctx.shadowOffsetY = 12 * s;
      const bg = ctx.createLinearGradient(x, wy, x, wy + wingH);
      bg.addColorStop(0, 'rgba(15, 20, 30, 0.94)');
      bg.addColorStop(1, 'rgba(8, 11, 17, 0.96)');
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.roundRect(x, wy, wingW, wingH, 10 * s);
      ctx.fill();
      ctx.shadowColor = 'transparent';

      // Top faction bar + subtle inner faction ambient glow
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x, wy, wingW, wingH, 10 * s);
      ctx.clip();
      ctx.fillStyle = accent;
      ctx.fillRect(x, wy, wingW, 7 * s);

      const glow = ctx.createRadialGradient(x + wingW * 0.5, wy + 185 * s, 20 * s, x + wingW * 0.5, wy + 185 * s, 210 * s);
      glow.addColorStop(0, dir < 0 ? 'rgba(196, 49, 64, 0.34)' : 'rgba(130, 78, 176, 0.34)');
      glow.addColorStop(1, 'rgba(10, 14, 22, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(x, wy, wingW, wingH);

      // Subtle animated metallic sheen sweep
      const sheenPos = ((animT * 0.48 + (dir < 0 ? 0.1 : 0.5)) % 1.8) - 0.4;
      const sx0 = x + wingW * sheenPos - 80 * s;
      const sheen = ctx.createLinearGradient(sx0, wy, sx0 + 160 * s, wy + wingH * 0.65);
      sheen.addColorStop(0, 'rgba(255,235,175,0)');
      sheen.addColorStop(0.5, 'rgba(255,235,175,0.08)');
      sheen.addColorStop(1, 'rgba(255,235,175,0)');
      ctx.fillStyle = sheen;
      ctx.fillRect(x, wy, wingW, wingH);
      ctx.restore();

      // Brushed-brass perimeter bezel
      ctx.strokeStyle = 'rgba(232, 185, 58, 0.56)';
      ctx.lineWidth = 1.8 * s;
      ctx.beginPath();
      ctx.roundRect(x, wy, wingW, wingH, 10 * s);
      ctx.stroke();

      // Top role telemetry header + diamond crest
      ctx.font = `700 ${Math.round(13.5 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = 'rgba(210, 220, 234, 0.66)';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(spec.roleLabel || roleTag, x + 24 * s, wy + 36 * s);

      drawDiamondEmblem(ctx, x + wingW - 40 * s, wy + 38 * s, 20, spec.emblem, spec.emblemBg || accent, null);

      // Tight-cropped circular brushed-brass commander medallion
      const medCx = x + wingW * 0.5;
      const medCy = wy + 196 * s;
      const medR = 112 * s;
      const bustScale = 1.0 + 0.035 * Math.sin(animT * 1.8 + (dir < 0 ? 0 : 1.2));

      ctx.save();
      ctx.fillStyle = dir < 0 ? '#2D1016' : '#1E112B';
      ctx.beginPath();
      ctx.arc(medCx, medCy, medR, 0, Math.PI * 2);
      ctx.fill();
      ctx.save();
      ctx.beginPath();
      ctx.arc(medCx, medCy, medR - 2 * s, 0, Math.PI * 2);
      ctx.clip();
      ctx.translate(medCx, medCy);
      ctx.scale(bustScale, bustScale);
      drawCommanderBust(ctx, 0, 0, medR * 2.02, spec.commanderId);
      ctx.restore();
      // Outer brass bezel ring + hairline inner ring
      ctx.strokeStyle = PALETTE.chronoGold;
      ctx.lineWidth = 3.2 * s;
      ctx.beginPath();
      ctx.arc(medCx, medCy, medR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.2 * s;
      ctx.beginPath();
      ctx.arc(medCx, medCy, medR + 7 * s, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Commander Name (Barlow Condensed 800)
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = `800 ${Math.round(34 * s)}px "Barlow Condensed", sans-serif`;
      ctx.fillStyle = PALETTE.frontier;
      ctx.fillText((spec.name || '').toUpperCase(), medCx, wy + 360 * s);

      if (spec.subtitle) {
        ctx.font = `italic 400 ${Math.round(18 * s)}px "Newsreader", Georgia, serif`;
        ctx.fillStyle = 'rgba(205, 215, 228, 0.72)';
        ctx.fillText(spec.subtitle, medCx, wy + 392 * s);
      }

      // Epistemic Force Count (JetBrains Mono 700)
      ctx.font = `700 ${Math.round(32 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = PALETTE.statGold;
      ctx.fillText(formatAnimatedTroops(spec, countP), medCx, wy + 450 * s);

      // Individual proportional strength bar
      const barPad = 36 * s;
      const barW = wingW - barPad * 2;
      const barY = wy + 494 * s;
      ctx.fillStyle = 'rgba(243, 246, 250, 0.10)';
      ctx.beginPath();
      ctx.roundRect(x + barPad, barY, barW, 11 * s, 999);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.beginPath();
      ctx.roundRect(x + barPad, barY, Math.max(14 * s, barW * share * easeOutExpo(countP)), 11 * s, 999);
      ctx.fill();

      // Epistemic uncertainty badge footer inside wing
      ctx.fillStyle = 'rgba(232, 185, 58, 0.13)';
      ctx.beginPath();
      ctx.roundRect(x + barPad, wy + 528 * s, barW, 46 * s, 5 * s);
      ctx.fill();
      ctx.fillStyle = PALETTE.chronoGold;
      ctx.fillRect(x + barPad, wy + 528 * s, 4 * s, 46 * s);
      ctx.font = `700 ${Math.round(14.5 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = '#F5ECD2';
      ctx.textAlign = 'left';
      ctx.fillText(spec.sourceNote || '[EST. · SCHOLARLY RANGE]', x + barPad + 14 * s, wy + 552 * s);

      ctx.restore();
    });

    // Center Compact Tactical Clash Reticle floating cleanly over open battlefield
    const mp = clamp((p - 0.14) / 0.86, 0, 1);
    if (mp > 0.01) {
      const ms = springSnap(mp, 0.72, 17);
      const mx = width * 0.5;
      const my = wy + 308 * s;
      const mr = 46 * s * ms;

      ctx.save();
      ctx.translate(mx, my);
      // Horizontal tactical wing connector hairlines
      ctx.strokeStyle = 'rgba(232, 185, 58, 0.34)';
      ctx.lineWidth = 1.4 * s;
      ctx.setLineDash([7 * s, 5 * s]);
      ctx.beginPath();
      ctx.moveTo(-420 * s, 0); ctx.lineTo(-mr - 12 * s, 0);
      ctx.moveTo(mr + 12 * s, 0); ctx.lineTo(420 * s, 0);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.shadowColor = 'rgba(0,0,0,0.82)';
      ctx.shadowBlur = 18 * s;
      ctx.beginPath();
      ctx.arc(0, 0, mr, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(11, 15, 22, 0.92)';
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.lineWidth = 2.4 * s;
      ctx.strokeStyle = PALETTE.chronoGold;
      ctx.stroke();

      const slash1 = easeOutExpo(clamp(mp / 0.45, 0, 1));
      const slash2 = easeOutExpo(clamp((mp - 0.22) / 0.48, 0, 1));

      ctx.strokeStyle = '#F3F6FA';
      ctx.lineWidth = 4.2 * s;
      ctx.lineCap = 'round';
      if (slash1 > 0.02) {
        ctx.beginPath();
        ctx.moveTo(-mr * 0.52, mr * 0.48);
        ctx.lineTo(lerp(-mr * 0.52, mr * 0.52, slash1), lerp(mr * 0.48, -mr * 0.50, slash1));
        ctx.stroke();
      }
      if (slash2 > 0.02) {
        ctx.beginPath();
        ctx.moveTo(mr * 0.52, mr * 0.48);
        ctx.lineTo(lerp(mr * 0.52, -mr * 0.52, slash2), lerp(mr * 0.48, -mr * 0.50, slash2));
        ctx.stroke();
      }
      ctx.strokeStyle = PALETTE.chronoGold;
      ctx.lineWidth = 3.0 * s;
      ctx.beginPath();
      ctx.moveTo(-mr * 0.54, mr * 0.28); ctx.lineTo(-mr * 0.28, mr * 0.54);
      ctx.moveTo(mr * 0.28, mr * 0.54); ctx.lineTo(mr * 0.54, mr * 0.28);
      ctx.stroke();

      if (mp > 0.32 && mp < 0.98) {
        const sp = (mp - 0.32) / 0.66;
        ctx.globalAlpha = Math.sin(sp * Math.PI);
        ctx.strokeStyle = '#FFF3B0';
        ctx.lineWidth = 2.2 * s;
        for (let k = 0; k < 8; k++) {
          const ang = (k * Math.PI) / 4 + 0.2;
          const r0 = mr * 0.14 * sp;
          const r1 = mr * (0.48 + 0.65 * sp);
          ctx.beginPath();
          ctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0);
          ctx.lineTo(Math.cos(ang) * r1, Math.sin(ang) * r1);
          ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Bottom Force-Ratio Telemetry Strip (cleanly clear of bottom chronometer pill)
    if (o.showForceBar !== false && p > 0.30) {
      const fp = easeOutExpo(clamp((p - 0.30) / 0.65, 0, 1));
      const stripW = 860 * s;
      const stripX = (width - stripW) * 0.5;
      const barY = wy + wingH + 34 * s;
      const barH = 14 * s;
      const leftShare = lerp(0.5, leftRatio, countP);

      ctx.save();
      ctx.globalAlpha = fp;
      ctx.fillStyle = 'rgba(11, 15, 22, 0.92)';
      ctx.beginPath();
      ctx.roundRect(stripX - 18 * s, barY - 12 * s, stripW + 36 * s, 66 * s, 8 * s);
      ctx.fill();
      ctx.strokeStyle = 'rgba(232, 185, 58, 0.40)';
      ctx.lineWidth = 1.4 * s;
      ctx.stroke();

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(stripX, barY, stripW, barH, 999);
      ctx.clip();
      ctx.fillStyle = PALETTE.imperialCrimson;
      ctx.fillRect(stripX, barY, stripW * leftShare, barH);
      ctx.fillStyle = PALETTE.dynasticViolet;
      ctx.fillRect(stripX + stripW * leftShare, barY, stripW * (1 - leftShare), barH);
      ctx.fillStyle = '#FFF3B0';
      ctx.fillRect(stripX + stripW * leftShare - 2 * s, barY, 4 * s, barH);
      ctx.restore();

      ctx.font = `700 ${Math.round(15 * s)}px "JetBrains Mono", monospace`;
      ctx.fillStyle = PALETTE.chronoGold;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(
        o.ratioLabel || 'FORCE RATIO · ≈ 10 : 1 NUMERICAL ADVANTAGE',
        width * 0.5,
        barY + barH + 10 * s
      );
      ctx.restore();
    }

    ctx.restore();
  }

  function drawSeaCurrents(ctx, width, height, t, alpha) {
    const a = (alpha == null ? 0.14 : alpha);
    if (a <= 0.005) return;
    const s = width / 1920;
    ctx.save();
    ctx.strokeStyle = `rgba(155, 194, 234, ${a})`;
    ctx.lineWidth = 1.25 * s;
    ctx.lineCap = 'round';
    for (let i = 0; i < 24; i++) {
      const seedX = hash2(i * 13 + 7, 31);
      const seedY = hash2(i * 29 + 3, 97);
      const drift = (t * (22 + (i % 5) * 6)) * s;
      const bx = ((seedX * width + drift) % (width + 180 * s)) - 90 * s;
      const by = seedY * height;
      const len = (42 + (i % 4) * 18) * s;
      const wave = Math.sin(t * 2.1 + i) * 3.8 * s;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + len * 0.5, by + wave, bx + len, by - wave * 0.4);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawWarRoomAtmosphere(ctx, width, height, t, intensity) {
    const inten = clamp(intensity == null ? 0.5 : intensity, 0, 1.5);
    if (inten <= 0.01) return;
    const s = width / 1920;
    ctx.save();
    const count = Math.round(30 * inten);
    for (let i = 0; i < count; i++) {
      const rx = hash2(i * 17 + 5, 11);
      const ry = hash2(i * 41 + 9, 53);
      const speedY = (28 + (i % 7) * 9) * s;
      const speedX = (12 + (i % 5) * 5) * s * (i % 2 === 0 ? 1 : -0.7);
      const x = ((rx * width + t * speedX) % width + width) % width;
      const y = ((ry * height - t * speedY) % height + height) % height;
      const flicker = 0.45 + 0.55 * Math.sin(t * (4.5 + (i % 4)) + i * 1.7);
      const r = (1.5 + (i % 3) * 1.0) * s;

      ctx.globalAlpha = clamp(0.58 * inten * flicker, 0, 0.82);
      ctx.fillStyle = i % 3 === 0 ? '#FF6B4A' : '#F2C96B';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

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

    ctx.globalAlpha = fade * 0.42;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.35 * fade, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawArtilleryBarrage(ctx, proj, volleys, t) {
    const s = ctx.canvas.width / 1920;
    for (let i = 0; i < volleys.length; i++) {
      const v = volleys[i];
      const dt = t - v.start;
      if (dt < 0 || dt > 1.8) continue;

      const [sx, sy] = proj.project(v.from[0], v.from[1]);
      const [tx, ty] = proj.project(v.to[0], v.to[1]);

      if (dt < 0.25) {
        const mp = 1 - dt / 0.25;
        ctx.save();
        ctx.globalAlpha = mp;
        ctx.fillStyle = '#FFF0A8';
        ctx.beginPath(); ctx.arc(sx, sy, 16 * s * mp, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FF5722';
        ctx.beginPath(); ctx.arc(sx, sy, 28 * s * mp, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      const flight = clamp(dt / 0.36, 0, 1);
      if (flight < 1) {
        const bx = lerp(sx, tx, flight);
        const by = lerp(sy, ty, flight) - Math.sin(flight * Math.PI) * 34 * s;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 190, 92, 0.80)';
        ctx.lineWidth = 3.2 * s;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.quadraticCurveTo((sx + tx) * 0.5, (sy + ty) * 0.5 - 34 * s, bx, by);
        ctx.stroke();
        ctx.fillStyle = '#FFF5CC';
        ctx.beginPath(); ctx.arc(bx, by, 5 * s, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      if (dt >= 0.34) {
        const ip = clamp((dt - 0.34) / 1.45, 0, 1);
        drawShockwaveBurst(ctx, tx, ty, clamp((dt - 0.34) / 0.65, 0, 1), 68, '#FF7043');
        ctx.save();
        ctx.globalAlpha = (1 - ip) * 0.55;
        ctx.fillStyle = '#262220';
        ctx.beginPath();
        ctx.arc(tx - ip * 14 * s, ty - ip * 22 * s, (14 + ip * 32) * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // Upgraded 2.5D Volumetric Galley Convoy with cast directional ground shadows + greased timber sleepers
  function drawPortageConvoy(ctx, proj, geoPts, routeProgress, t) {
    const p = clamp(routeProgress, 0, 1);
    if (p <= 0.02) return;
    const s = proj.width / 1920;
    const screenPts = geoPts.map(([lon, lat]) => proj.project(lon, lat));
    const dense = sampleSpline(screenPts, 100);
    const maxIdx = Math.max(2, Math.round((dense.length - 1) * p));

    // 1. Timber track bed shadow + greased log sleepers
    ctx.save();
    ctx.strokeStyle = 'rgba(5, 8, 12, 0.55)';
    ctx.lineWidth = 24 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= maxIdx; i++) {
      if (i === 0) ctx.moveTo(dense[i][0] + 4 * s, dense[i][1] + 5 * s);
      else ctx.lineTo(dense[i][0] + 4 * s, dense[i][1] + 5 * s);
    }
    ctx.stroke();

    ctx.strokeStyle = 'rgba(222, 186, 114, 0.72)';
    ctx.lineWidth = 2.6 * s;
    for (let i = 3; i < maxIdx; i += 4) {
      const a = dense[i - 1], b = dense[i + 1] || dense[i];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      const nx = (-dy / len) * 12 * s;
      const ny = (dx / len) * 12 * s;
      ctx.beginPath();
      ctx.moveTo(dense[i][0] - nx, dense[i][1] - ny);
      ctx.lineTo(dense[i][0] + nx, dense[i][1] + ny);
      ctx.stroke();
    }
    ctx.restore();

    drawCampaignArrow(ctx, proj, geoPts, p, { color: PALETTE.chronoGold, width: 12 });

    // 2. Convoy of 6 elevated 2.5D Ottoman galleys casting crisp directional SE shadows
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
      // Directional SE cast shadow
      ctx.save();
      ctx.translate(pt[0] + 8 * s, pt[1] + 8 * s + bob);
      ctx.rotate(ang);
      ctx.fillStyle = 'rgba(4, 7, 12, 0.58)';
      ctx.beginPath();
      ctx.ellipse(0, 0, 17 * s, 8 * s, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.translate(pt[0], pt[1] + bob);
      ctx.rotate(ang);

      // Extruded brass/crimson galley hull
      ctx.fillStyle = '#9E2230';
      ctx.strokeStyle = '#F5EED8';
      ctx.lineWidth = 1.9 * s;
      ctx.beginPath();
      ctx.moveTo(17 * s, 0);
      ctx.quadraticCurveTo(5 * s, 8.5 * s, -14 * s, 6.2 * s);
      ctx.lineTo(-17 * s, 0);
      ctx.lineTo(-14 * s, -6.2 * s);
      ctx.quadraticCurveTo(5 * s, -8.5 * s, 17 * s, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Upright lateen sail catching 315-degree warm highlight
      ctx.fillStyle = '#FFFDF5';
      ctx.strokeStyle = '#0B0F16';
      ctx.lineWidth = 1.4 * s;
      ctx.beginPath();
      ctx.moveTo(-4 * s, -2 * s);
      ctx.quadraticCurveTo(6 * s, -18 * s, 11 * s, -3 * s);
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
    ctx.font = `italic 800 ${Math.round((sizePx || 36) * 1.12 * s)}px "Barlow Condensed", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.92)';
    ctx.shadowBlur = 12 * s;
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
    ctx.fillStyle = 'rgba(195, 214, 236, 0.44)';
    const spaced = text.split('').join(' ');
    ctx.fillText(spaced, 0, 0);
    ctx.restore();
  }

  function drawCityPin(ctx, x, y, label, opts) {
    const o = opts || {};
    const s = ctx.canvas.width / 1920;
    ctx.save();
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.fillStyle = PALETTE.frontier;
    ctx.beginPath(); ctx.arc(x, y, 7.5 * s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#0B0F16'; ctx.lineWidth = 2.4 * s; ctx.stroke();
    ctx.fillStyle = o.accent || PALETTE.chronoGold;
    ctx.beginPath(); ctx.arc(x, y, 3.3 * s, 0, Math.PI * 2); ctx.fill();

    if (label) {
      ctx.font = `800 ${Math.round((o.fontSize || 23) * s)}px "Barlow Condensed", sans-serif`;
      const tw = ctx.measureText(label).width;
      const px = 13 * s, bh = 32 * s;
      const lx = o.align === 'left' ? x - 14 * s - tw - px * 2 : x + 14 * s;
      const ly = y - bh * 0.5;
      ctx.shadowColor = 'rgba(0,0,0,0.65)';
      ctx.shadowBlur = 10 * s;
      ctx.fillStyle = o.darkPill ? 'rgba(11, 15, 22, 0.94)' : '#F3F6FA';
      ctx.beginPath();
      ctx.roundRect(lx, ly, tw + px * 2, bh, 4 * s);
      ctx.fill();
      ctx.shadowColor = 'transparent';
      ctx.strokeStyle = o.darkPill ? 'rgba(232, 185, 58, 0.62)' : '#0B0F16';
      ctx.lineWidth = 1.5 * s;
      ctx.stroke();
      ctx.fillStyle = o.darkPill ? PALETTE.chronoGold : '#0B0F16';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, lx + px, y + 1 * s);
    }
    ctx.restore();
  }

  // v2 Smoked-Glass Brass Chronometer Pill (JetBrains Mono tabular numerals)
  function drawChronometerCanvas(ctx, width, height, yearText) {
    const s = width / 1920;
    ctx.save();
    ctx.font = `700 ${Math.round(33 * s)}px "JetBrains Mono", monospace`;
    const tw = ctx.measureText(yearText).width;
    const pw = Math.max(198 * s, tw + 72 * s);
    const ph = 58 * s;
    const px = (width - pw) * 0.5;
    const py = height - 112 * s;

    ctx.shadowColor = 'rgba(0,0,0,0.75)';
    ctx.shadowBlur = 22 * s;
    ctx.shadowOffsetY = 6 * s;
    ctx.fillStyle = 'rgba(11, 15, 22, 0.94)';
    ctx.beginPath();
    ctx.roundRect(px, py, pw, ph, 999);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.strokeStyle = 'rgba(232, 185, 58, 0.58)';
    ctx.lineWidth = 1.8 * s;
    ctx.stroke();

    ctx.fillStyle = PALETTE.chronoGold;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(yearText, width * 0.5, py + ph * 0.52);
    ctx.restore();
  }

  // v2 Smoked-Glass Brass Tactical Locator Mini-Map with coordinate telemetry header
  function drawLocatorMiniMap(ctx, width, height, regionTheater, regionBbox, focusBoxLonLat, coordLabel) {
    const s = width / 1920;
    const mw = Math.round(296 * s);
    const headerH = Math.round(26 * s);
    const mapH = Math.round(154 * s);
    const mh = headerH + mapH;
    const mx = Math.round(56 * s);
    const my = height - mh - Math.round(76 * s);

    const mini = getBaseMapCanvas('mini_v2', mw, mapH, regionTheater, regionBbox, 'strategic');
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.76)';
    ctx.shadowBlur = 18 * s;
    ctx.beginPath();
    ctx.roundRect(mx, my, mw, mh, 7 * s);
    ctx.fillStyle = PALETTE.chronoBg;
    ctx.fill();
    ctx.clip();

    // Coordinate telemetry bar
    ctx.fillStyle = 'rgba(15, 21, 32, 0.98)';
    ctx.fillRect(mx, my, mw, headerH);
    ctx.fillStyle = PALETTE.chronoGold;
    ctx.fillRect(mx, my, 4 * s, headerH);
    ctx.font = `700 ${Math.round(12 * s)}px "JetBrains Mono", monospace`;
    ctx.fillStyle = 'rgba(236, 226, 198, 0.88)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(coordLabel || "LOCATOR · 41°01'N 28°58'E", mx + 12 * s, my + headerH * 0.54);

    ctx.drawImage(mini.canvas, mx, my + headerH);

    const [p0x, p0y] = mini.proj.project(focusBoxLonLat[0], focusBoxLonLat[3]);
    const [p1x, p1y] = mini.proj.project(focusBoxLonLat[2], focusBoxLonLat[1]);
    const bw = Math.max(16 * s, p1x - p0x);
    const bh = Math.max(12 * s, p1y - p0y);
    ctx.strokeStyle = PALETTE.chronoGold;
    ctx.lineWidth = 2.6 * s;
    ctx.strokeRect(mx + p0x - bw * 0.25, my + headerH + p0y - bh * 0.25, bw * 1.5, bh * 1.5);
    ctx.restore();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(mx, my, mw, mh, 7 * s);
    ctx.strokeStyle = 'rgba(232, 185, 58, 0.56)';
    ctx.lineWidth = 1.6 * s;
    ctx.stroke();
    ctx.restore();
  }

  // =========================================================================
  // v4 KINETIC OBSIDIAN 2.5D PRIMITIVES
  // Zero AI-slop HUD cards, zero JetBrains Mono in video, zero Math.random().
  // =========================================================================

  function easeOutCubic(x) {
    const t = clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 3);
  }

  function easeOutQuart(x) {
    const t = clamp(x, 0, 1);
    return 1 - Math.pow(1 - t, 4);
  }

  function span(t, a, b) {
    if (b <= a) return t >= a ? 1 : 0;
    return clamp((t - a) / (b - a), 0, 1);
  }

  function createCamera25D(width, height, focusX, focusY, zoom, tiltY, bankRot, opts) {
    const o = opts || {};
    const z = zoom == null ? 1 : zoom;
    const ty = tiltY == null ? 0.94 : tiltY;
    const bank = bankRot == null ? 0 : bankRot;
    const centerY = o.centerY != null ? o.centerY : height * 0.52;
    const perspDepth = o.perspDepth != null ? o.perspDepth : height * 1.9;
    const s = width / 1920;

    return {
      width,
      height,
      fx: focusX,
      fy: focusY,
      zoom: z,
      tiltY: ty,
      bank,
      centerY,
      applyTransform(ctx) {
        ctx.translate(width * 0.5, centerY);
        ctx.scale(1, ty);
        ctx.rotate(bank);
        ctx.scale(z, z);
        ctx.translate(-focusX, -focusY);
      },
      projectPoint(mx, my, altitudePx) {
        const dx = (mx - focusX) * z;
        const dy = (my - focusY) * z;
        const cr = Math.cos(bank);
        const sr = Math.sin(bank);
        const rx = dx * cr - dy * sr;
        const ry = (dx * sr + dy * cr) * ty;
        const persp = 1 + (ry / perspDepth);
        return [
          width * 0.5 + rx * persp,
          centerY + ry * persp - (altitudePx || 0) * s * persp,
        ];
      },
    };
  }

  function _traceTheaterLandWithOffset(ctx, theater, proj, padX, padY) {
    ctx.beginPath();
    const polys = Array.isArray(theater) ? theater : (theater && theater.land ? theater.land : []);
    for (let i = 0; i < polys.length; i++) {
      const ring = Array.isArray(polys[i]) ? polys[i] : polys[i].outer;
      if (!ring || ring.length < 3) continue;
      for (let k = 0; k < ring.length; k++) {
        const [x, y] = proj.project(ring[k][0], ring[k][1]);
        if (k === 0) ctx.moveTo(x + padX, y + padY);
        else ctx.lineTo(x + padX, y + padY);
      }
      ctx.closePath();
    }
  }

  function _traceTheaterLakesWithOffset(ctx, theater, proj, padX, padY) {
    if (!theater || !theater.lakes || !theater.lakes.length) return false;
    ctx.beginPath();
    for (let i = 0; i < theater.lakes.length; i++) {
      const ring = theater.lakes[i].outer;
      if (!ring || ring.length < 3) continue;
      for (let k = 0; k < ring.length; k++) {
        const [x, y] = proj.project(ring[k][0], ring[k][1]);
        if (k === 0) ctx.moveTo(x + padX, y + padY);
        else ctx.lineTo(x + padX, y + padY);
      }
      ctx.closePath();
    }
    return true;
  }

  function drawRivers(ctx, proj, riversGeo, opts) {
    if (!riversGeo || !riversGeo.length) return;
    const o = opts || {};
    const padX = o.padX || 0;
    const padY = o.padY || 0;
    const s = (o.scaleRef || proj.width) / 1920;
    const steps = o.steps || 30;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let r = 0; r < riversGeo.length; r++) {
      const river = riversGeo[r];
      if (!river || river.length < 2) continue;
      const screenPts = river.map(([lo, la]) => {
        const p = proj.project(lo, la);
        return [p[0] + padX, p[1] + padY];
      });
      const dense = sampleSpline(screenPts, steps);

      // Subtle dark channel incision
      ctx.strokeStyle = o.color || 'rgba(18, 46, 74, 0.78)';
      ctx.lineWidth = (o.width || 2.6) * s;
      ctx.beginPath();
      for (let i = 0; i < dense.length; i++) {
        if (i === 0) ctx.moveTo(dense[i][0], dense[i][1]);
        else ctx.lineTo(dense[i][0], dense[i][1]);
      }
      ctx.stroke();

      // Delicate water glint along river spine
      ctx.strokeStyle = o.glintColor || 'rgba(130, 186, 226, 0.22)';
      ctx.lineWidth = Math.max(0.7, (o.width || 2.6) * 0.36 * s);
      ctx.stroke();
    }
    ctx.restore();
  }

  function getOverscanBaseMapCanvas(cacheKey, width, height, theater, bbox, opts) {
    const o = opts || {};
    const bleed = o.bleed != null ? o.bleed : 0.45;
    const demScale = o.demScale != null ? o.demScale : 0.55;
    const mode = o.mode || 'strategic';
    const riverKey = o.rivers ? o.rivers.length : 0;
    const fullKey = `v4:${cacheKey}:${width}x${height}:${bbox.join(',')}:${bleed}:${demScale}:${mode}:r${riverKey}`;
    if (_surfaceCache.has(fullKey)) return _surfaceCache.get(fullKey);

    const padX = Math.round(width * bleed);
    const padY = Math.round(height * bleed);
    const cw = width + padX * 2;
    const ch = height + padY * 2;
    const s = width / 1920;

    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');
    const proj = createProjection(bbox, width, height, 0);

    // 1. Deep Abyssal Slate ocean radial wash
    const g = ctx.createRadialGradient(
      padX + width * 0.48, padY + height * 0.48, 40 * s,
      padX + width * 0.48, padY + height * 0.48, cw * 0.64
    );
    if (mode === 'dusk') {
      g.addColorStop(0, '#182A3B');
      g.addColorStop(0.56, '#0E1925');
      g.addColorStop(1, '#070D14');
    } else {
      g.addColorStop(0, PALETTE.abyssalShelf);
      g.addColorStop(0.56, '#0B1622');
      g.addColorStop(1, '#060D14');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);

    // 2. Subtle hydrographic lat/lon graticule across open sea
    const spanLon = Math.max(0.08, bbox[2] - bbox[0]);
    const stepDeg = o.graticuleStepDeg || (spanLon < 2 ? 0.25 : (spanLon < 22 ? 2 : 5));
    const lonStart = Math.floor((bbox[0] - spanLon * bleed) / stepDeg) * stepDeg;
    const lonEnd = Math.ceil((bbox[2] + spanLon * bleed) / stepDeg) * stepDeg;
    const spanLat = Math.max(0.08, bbox[3] - bbox[1]);
    const latStart = Math.floor((bbox[1] - spanLat * bleed) / stepDeg) * stepDeg;
    const latEnd = Math.ceil((bbox[3] + spanLat * bleed) / stepDeg) * stepDeg;

    ctx.save();
    ctx.strokeStyle = 'rgba(176, 208, 236, 0.045)';
    ctx.lineWidth = Math.max(0.8, 1.2 * s);
    for (let lon = lonStart; lon <= lonEnd; lon += stepDeg) {
      const [x0, y0] = proj.project(lon, latStart);
      const [x1, y1] = proj.project(lon, latEnd);
      ctx.beginPath();
      ctx.moveTo(x0 + padX, y0 + padY);
      ctx.lineTo(x1 + padX, y1 + padY);
      ctx.stroke();
    }
    for (let lat = latStart; lat <= latEnd; lat += stepDeg) {
      const [x0, y0] = proj.project(lonStart, lat);
      const [x1, y1] = proj.project(lonEnd, lat);
      ctx.beginPath();
      ctx.moveTo(x0 + padX, y0 + padY);
      ctx.lineTo(x1 + padX, y1 + padY);
      ctx.stroke();
    }
    ctx.restore();

    // 3. 3-tier bathymetric shelf halos hugging exact Natural Earth coastlines
    ctx.save();
    ctx.lineJoin = 'round';
    const shelves = [
      [58 * s, 'rgba(17, 36, 56, 0.34)'],
      [28 * s, 'rgba(26, 54, 82, 0.44)'],
      [11 * s, 'rgba(42, 78, 114, 0.48)'],
    ];
    for (let i = 0; i < shelves.length; i++) {
      _traceTheaterLandWithOffset(ctx, theater, proj, padX, padY);
      ctx.strokeStyle = shelves[i][1];
      ctx.lineWidth = Math.max(1.5, shelves[i][0]);
      ctx.stroke();
    }
    ctx.restore();

    // 4. High-definition directional 315-degree DEM relief + delicate elevation contours
    const rw = Math.max(360, Math.round(cw * demScale));
    const rh = Math.max(200, Math.round(ch * demScale));
    const rc = document.createElement('canvas');
    rc.width = rw;
    rc.height = rh;
    const rctx = rc.getContext('2d');
    const img = rctx.createImageData(rw, rh);
    const d = img.data;

    const scaleFreq = spanLon < 0.5 ? 64.0 : (spanLon < 22 ? 1.08 : 0.52);
    const elevGrid = new Float32Array(rw * rh);
    for (let y = 0; y < rh; y++) {
      const wy = (y / demScale) - padY;
      for (let x = 0; x < rw; x++) {
        const wx = (x / demScale) - padX;
        const [lon, lat] = proj.unproject(wx, wy);
        elevGrid[y * rw + x] = elevationAt(lon, lat, scaleFreq);
      }
    }

    const gradMul = spanLon < 0.5 ? 16.0 : 19.5;
    for (let y = 0; y < rh; y++) {
      const ym = Math.max(0, y - 1);
      const yp = Math.min(rh - 1, y + 1);
      for (let x = 0; x < rw; x++) {
        const xm = Math.max(0, x - 1);
        const xp = Math.min(rw - 1, x + 1);
        const e = elevGrid[y * rw + x];
        const gx = (elevGrid[y * rw + xp] - elevGrid[y * rw + xm]) * gradMul;
        const gy = (elevGrid[yp * rw + x] - elevGrid[ym * rw + x]) * gradMul;
        const shade = clamp(0.52 - gx * 0.68 - gy * 0.68 + e * 0.24, 0.08, 1.0);
        const contour = Math.abs(((e * 10.5) % 1) - 0.5) < 0.032 ? 10 : 0;
        const idx = (y * rw + x) * 4;
        if (mode === 'tactical') {
          d[idx]     = clamp(Math.round(lerp(36, 118, shade) + contour), 0, 255);
          d[idx + 1] = clamp(Math.round(lerp(44, 126, shade) + contour), 0, 255);
          d[idx + 2] = clamp(Math.round(lerp(42, 116, shade) + contour), 0, 255);
        } else {
          d[idx]     = clamp(Math.round(lerp(34, 128, shade) + contour), 0, 255);
          d[idx + 1] = clamp(Math.round(lerp(42, 140, shade) + contour), 0, 255);
          d[idx + 2] = clamp(Math.round(lerp(52, 154, shade) + contour), 0, 255);
        }
        d[idx + 3] = 255;
      }
    }
    rctx.putImageData(img, 0, 0);

    // 5. Clip sculpted DEM relief + carved rivers + inland lakes to Natural Earth land
    ctx.save();
    _traceTheaterLandWithOffset(ctx, theater, proj, padX, padY);
    ctx.clip();
    ctx.drawImage(rc, 0, 0, cw, ch);

    if (o.rivers && o.rivers.length) {
      drawRivers(ctx, proj, o.rivers, { padX, padY, scaleRef: width });
    }

    if (_traceTheaterLakesWithOffset(ctx, theater, proj, padX, padY)) {
      ctx.fillStyle = PALETTE.abyssalSea;
      ctx.fill();
      ctx.strokeStyle = 'rgba(182, 214, 240, 0.24)';
      ctx.lineWidth = Math.max(0.8, 1.1 * s);
      ctx.stroke();
    }
    ctx.restore();

    // 6. Crisp high-contrast coastline hairline
    ctx.save();
    _traceTheaterLandWithOffset(ctx, theater, proj, padX, padY);
    ctx.strokeStyle = 'rgba(226, 238, 250, 0.28)';
    ctx.lineWidth = Math.max(0.9, 1.65 * s);
    ctx.lineJoin = 'round';
    ctx.stroke();
    ctx.restore();

    const result = { canvas, proj, padX, padY, width, height, canvasWidth: cw, canvasHeight: ch };
    _surfaceCache.set(fullKey, result);
    return result;
  }

  function drawLivingLine(ctx, proj, geoPts, progress, t, opts) {
    const p = clamp(progress, 0, 1);
    if (p <= 0.01 || !geoPts || geoPts.length < 2) return null;
    const o = opts || {};
    const mode = o.mode || 'assault';
    const cam = o.cam25d || null;
    const s = (cam ? cam.width : proj.width) / 1920;
    const steps = o.steps || 110;

    const mapPts = geoPts.map(([lo, la]) => proj.project(lo, la));
    const dense = sampleSpline(mapPts, steps);
    const endIdx = Math.max(2, Math.floor((dense.length - 1) * p));
    const color = o.color || (mode === 'maritime' ? '#7CC2FC' : (mode === 'frontline' ? PALETTE.venetianCrimson : PALETTE.warmBrass));

    const toScreen = (pt, alt) => (cam ? cam.projectPoint(pt[0], pt[1], alt || 0) : pt);

    if (mode === 'maritime') {
      const scrPts = [];
      for (let i = 0; i <= endIdx; i++) scrPts.push(toScreen(dense[i], 0));
      ctx.save();
      ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
      ctx.strokeStyle = o.strokeColor || 'rgba(128, 194, 252, 0.50)';
      ctx.lineWidth = (o.width || 3.2) * s;
      ctx.lineCap = 'round';
      ctx.setLineDash([(o.dash || 12) * s, (o.gap || 10) * s]);
      ctx.lineDashOffset = -(t || 0) * (o.flowSpeed || 36) * s;
      ctx.beginPath();
      for (let i = 0; i < scrPts.length; i++) {
        if (i === 0) ctx.moveTo(scrPts[i][0], scrPts[i][1]);
        else ctx.lineTo(scrPts[i][0], scrPts[i][1]);
      }
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      const tip = scrPts[scrPts.length - 1];
      const prev = scrPts[Math.max(0, scrPts.length - 3)];
      return { endPoint: tip, endAngle: Math.atan2(tip[1] - prev[1], tip[0] - prev[0]), points: scrPts };
    }

    if (mode === 'frontline') {
      const pulse = 1 + 0.05 * Math.sin((t || 0) * 3.8);
      ctx.save();
      ctx.globalAlpha = o.alpha == null ? 0.44 : o.alpha;
      ctx.strokeStyle = color;
      ctx.lineWidth = (o.width || 78) * s * pulse;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      for (let i = 0; i <= endIdx; i++) {
        const sp = toScreen(dense[i], 0);
        if (i === 0) ctx.moveTo(sp[0], sp[1]);
        else ctx.lineTo(sp[0], sp[1]);
      }
      ctx.stroke();
      ctx.restore();
      const tip = toScreen(dense[endIdx], 0);
      const prev = toScreen(dense[Math.max(0, endIdx - 3)], 0);
      return { endPoint: tip, endAngle: Math.atan2(tip[1] - prev[1], tip[0] - prev[0]), points: dense.slice(0, endIdx + 1) };
    }

    // Elevated shadow-casting assault or flank line
    const baseAlt = o.baseAltitude != null ? o.baseAltitude : 5;
    const peakAlt = o.altitude != null ? o.altitude : (mode === 'flank' ? 12 : 22);
    const groundPts = [];
    const liftedPts = [];
    for (let i = 0; i <= endIdx; i++) {
      const f = i / Math.max(1, dense.length - 1);
      const alt = baseAlt + Math.sin(f * Math.PI) * peakAlt;
      groundPts.push(toScreen(dense[i], 0));
      liftedPts.push(toScreen(dense[i], alt));
    }

    const coreW = (o.width || (mode === 'flank' ? 6.0 : 7.2)) * s;
    ctx.save();
    ctx.globalAlpha = o.alpha == null ? 1 : o.alpha;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 1. Cast terrain shadow on ground plane
    ctx.strokeStyle = 'rgba(4, 9, 15, 0.60)';
    ctx.lineWidth = coreW * 2.1;
    ctx.beginPath();
    for (let i = 0; i < groundPts.length; i++) {
      const gx = groundPts[i][0] + 8 * s;
      const gy = groundPts[i][1] + 9 * s;
      if (i === 0) ctx.moveTo(gx, gy);
      else ctx.lineTo(gx, gy);
    }
    ctx.stroke();

    // 2. Crisp dark obsidian casing + glowing campaign core
    if (mode === 'flank') {
      for (let i = 1; i < liftedPts.length; i++) {
        const f = i / Math.max(1, liftedPts.length - 1);
        ctx.strokeStyle = color;
        ctx.globalAlpha = (o.alpha == null ? 1 : o.alpha) * (0.22 + 0.78 * f);
        ctx.lineWidth = coreW * (0.35 + 0.85 * f);
        ctx.beginPath();
        ctx.moveTo(liftedPts[i - 1][0], liftedPts[i - 1][1]);
        ctx.lineTo(liftedPts[i][0], liftedPts[i][1]);
        ctx.stroke();
      }
    } else {
      ctx.strokeStyle = '#091119';
      ctx.lineWidth = coreW * 1.85;
      ctx.beginPath();
      for (let i = 0; i < liftedPts.length; i++) {
        if (i === 0) ctx.moveTo(liftedPts[i][0], liftedPts[i][1]);
        else ctx.lineTo(liftedPts[i][0], liftedPts[i][1]);
      }
      ctx.stroke();

      ctx.strokeStyle = color;
      ctx.lineWidth = coreW;
      ctx.stroke();

      // 3. Continuously streaming chevron pulses along spine
      if (o.chevrons !== false) {
        const step = o.chevronStep || 9;
        const flow = ((t || 0) * (o.chevronSpeed || 24)) % step;
        ctx.strokeStyle = o.chevronColor || '#FFF9E8';
        ctx.lineWidth = Math.max(1.2, coreW * 0.36);
        for (let i = Math.floor(flow); i < liftedPts.length - 3; i += step) {
          if (i < 2) continue;
          const aPt = liftedPts[i];
          const bPt = liftedPts[i + 2];
          const ang = Math.atan2(bPt[1] - aPt[1], bPt[0] - aPt[0]);
          ctx.save();
          ctx.translate(aPt[0], aPt[1]);
          ctx.rotate(ang);
          ctx.beginPath();
          ctx.moveTo(-5.8 * s, -4.6 * s);
          ctx.lineTo(3.4 * s, 0);
          ctx.lineTo(-5.8 * s, 4.6 * s);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    // Optional clean arrowhead when requested (default off when unit icon rides tip)
    const tip = liftedPts[liftedPts.length - 1];
    const prev = liftedPts[Math.max(0, liftedPts.length - 4)];
    const endAngle = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
    if (o.arrowHead) {
      const hs = coreW * 2.2;
      ctx.save();
      ctx.translate(tip[0], tip[1]);
      ctx.rotate(endAngle);
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(hs * 0.9, 0);
      ctx.lineTo(-hs * 0.65, -hs * 0.62);
      ctx.lineTo(-hs * 0.35, 0);
      ctx.lineTo(-hs * 0.65, hs * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    ctx.restore();
    return { endPoint: tip, endAngle, points: liftedPts };
  }

  function drawCinemaAperture(ctx, width, height, pinX, pinY, rect, openProgress, t, drawInterior, opts) {
    const p = clamp(openProgress, 0, 1);
    if (p <= 0.005) return;
    const o = opts || {};
    const s = width / 1920;
    const { x, y, w, h } = rect;
    const lightMineral = !!o.lightMineral;

    ctx.save();
    // 1. Anchored map pin ring + warm brass point
    const pulse = 1 + 0.14 * Math.sin((t || 0) * 5.2);
    ctx.globalAlpha = clamp(p * 2.5, 0, 1);
    ctx.strokeStyle = 'rgba(242, 244, 246, 0.78)';
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.arc(pinX, pinY, 15.5 * s * pulse, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = PALETTE.warmBrass;
    ctx.beginPath();
    ctx.arc(pinX, pinY, 6.4 * s, 0, Math.PI * 2);
    ctx.fill();

    if (p > 0.02) {
      // 2. Curved cartographic pin tether into plate anchor edge
      const anchorFromRight = pinX > x + w * 0.5;
      const edgeX = anchorFromRight ? (x + w * p) : x;
      const anchorY = y + h * (o.anchorYFrac != null ? o.anchorYFrac : 0.52);
      const midX = lerp(pinX, edgeX, 0.56);
      const startOffset = anchorFromRight ? -17 * s : 17 * s;

      ctx.strokeStyle = `rgba(242, 244, 246, ${0.56 * p})`;
      ctx.lineWidth = 2.1 * s;
      ctx.beginPath();
      ctx.moveTo(pinX + startOffset, pinY);
      ctx.bezierCurveTo(midX, pinY, midX, anchorY, edgeX, anchorY);
      ctx.stroke();

      // 3. Soft radial atmospheric veil so map recedes gently behind lifted plate
      const veil = ctx.createRadialGradient(
        x + w * 0.5, y + h * 0.5, w * 0.2,
        x + w * 0.5, y + h * 0.5, w * 0.85
      );
      veil.addColorStop(0, `rgba(4, 9, 15, ${0.42 * p})`);
      veil.addColorStop(1, 'rgba(4, 9, 15, 0)');
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, width, height);

      // 4. Full-bleed edge-to-edge lifted plate (ZERO 4-sided UI border, ZERO rounded widget card!)
      const curW = w * p;
      ctx.save();
      ctx.shadowColor = 'rgba(2, 6, 12, 0.86)';
      ctx.shadowBlur = 72 * s;
      ctx.shadowOffsetX = -9 * s;
      ctx.shadowOffsetY = 32 * s;
      ctx.fillStyle = lightMineral ? PALETTE.mineralStone : '#0F171F';
      ctx.fillRect(x, y, curW, h);
      ctx.shadowColor = 'transparent';

      ctx.beginPath();
      ctx.rect(x, y, curW, h);
      ctx.clip();

      if (typeof drawInterior === 'function') {
        drawInterior(x, y, w, h, s);
      }

      // Subtle top-edge specular catchlight ONLY (studio cinema plate discipline)
      ctx.fillStyle = lightMineral ? 'rgba(255, 255, 255, 0.65)' : 'rgba(255, 255, 255, 0.14)';
      ctx.fillRect(x, y, curW, 2.0 * s);
      ctx.restore();
    }
    ctx.restore();
  }

  function drawQuietApertureTitle(ctx, x, y, w, h, s, title, meta, alpha) {
    if (alpha != null && alpha <= 0.01) return;
    const scale = s || (ctx.canvas.width / 1920);
    ctx.save();
    ctx.globalAlpha = alpha == null ? 1 : clamp(alpha, 0, 1);

    const scrimH = 180 * scale;
    const sc = ctx.createLinearGradient(0, y + h - scrimH, 0, y + h);
    sc.addColorStop(0, 'rgba(8, 14, 20, 0)');
    sc.addColorStop(1, 'rgba(8, 14, 20, 0.84)');
    ctx.fillStyle = sc;
    ctx.fillRect(x, y + h - scrimH, w, scrimH);

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.font = `600 ${Math.round(50 * scale)}px "Fraunces", Georgia, serif`;
    ctx.fillStyle = PALETTE.chalkIvory;
    ctx.fillText(title, x + 42 * scale, y + h - (meta ? 68 : 42) * scale);

    if (meta) {
      ctx.font = `500 ${Math.round(23 * scale)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = 'rgba(226, 234, 242, 0.78)';
      ctx.fillText(meta, x + 42 * scale, y + h - 32 * scale);
    }
    ctx.restore();
  }

  function drawMineralEyewitnessInterior(ctx, x, y, w, h, s, opts) {
    const o = opts || {};
    const scale = s || (ctx.canvas.width / 1920);
    const lines = o.lines || [];
    const attribution = o.attribution || '';
    const hlProgress = o.highlightProgress == null ? 1 : clamp(o.highlightProgress, 0, 1);
    const hlIndex = o.highlightLineIndex == null ? 1 : o.highlightLineIndex;
    const txtAlpha = o.textAlpha == null ? 1 : clamp(o.textAlpha, 0, 1);

    // 1. Cool lithograph mineral stone plate (ZERO warm cream / terracotta AI cliché)
    const pg = ctx.createRadialGradient(
      x + w * 0.35, y + h * 0.30, 30 * scale,
      x + w * 0.5, y + h * 0.5, w * 0.75
    );
    pg.addColorStop(0, '#EDF1F5');
    pg.addColorStop(0.65, '#E1E7ED');
    pg.addColorStop(1, PALETTE.mineralShade);
    ctx.fillStyle = pg;
    ctx.fillRect(x, y, w, h);

    // 2. Quiet copperplate engraved compass arcs in cool slate
    ctx.save();
    ctx.strokeStyle = 'rgba(30, 48, 66, 0.11)';
    ctx.lineWidth = 1.8 * scale;
    const gx = x + w - 122 * scale;
    const gy = y + 124 * scale;
    const radii = [50, 86, 130];
    for (let i = 0; i < radii.length; i++) {
      ctx.beginPath();
      ctx.arc(gx, gy, radii[i] * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let a = 0; a < 8; a++) {
      const ang = (a * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(gx + Math.cos(ang) * 32 * scale, gy + Math.sin(ang) * 32 * scale);
      ctx.lineTo(gx + Math.cos(ang) * 140 * scale, gy + Math.sin(ang) * 140 * scale);
      ctx.stroke();
    }
    ctx.restore();

    // 3. Animated Venetian crimson brush wash behind key quote line
    ctx.save();
    ctx.globalAlpha = txtAlpha;
    const fontSize = Math.round((o.fontSize || 52) * scale);
    const lineHeight = Math.round((o.lineHeight || 74) * scale);
    const startX = x + 62 * scale;
    const startY = y + (o.topOffset || 182) * scale;

    ctx.font = `italic 500 ${fontSize}px "Fraunces", Georgia, serif`;
    if (hlIndex >= 0 && hlIndex < lines.length && hlProgress > 0.01) {
      const hlWidth = ctx.measureText(lines[hlIndex]).width + 18 * scale;
      const hlY = startY + hlIndex * lineHeight - fontSize * 0.80;
      ctx.fillStyle = o.highlightColor || 'rgba(186, 40, 54, 0.18)';
      ctx.fillRect(startX - 4 * scale, hlY, hlWidth * hlProgress, fontSize * 1.06);
    }

    // 4. High-contrast Fraunces italic primary-source quote
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = PALETTE.mineralInk;
    for (let i = 0; i < lines.length; i++) {
      ctx.fillText(lines[i], startX, startY + i * lineHeight);
    }

    // 5. Quiet sentence-case attribution
    if (attribution) {
      ctx.font = `500 ${Math.round(22.5 * scale)}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = PALETTE.mineralMuted;
      ctx.fillText(attribution, startX, y + h - 56 * scale);
    }
    ctx.restore();
  }

  function drawEditorialDate(ctx, width, height, yearText, opts) {
    if (!yearText) return;
    const o = opts || {};
    const s = width / 1920;
    ctx.save();
    ctx.globalAlpha = o.alpha == null ? 1 : clamp(o.alpha, 0, 1);
    ctx.font = `600 ${Math.round((o.fontSize || 33) * s)}px "Fraunces", Georgia, serif`;
    ctx.fillStyle = o.color || 'rgba(242, 244, 246, 0.90)';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.92)';
    ctx.shadowBlur = 20 * s;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(yearText, width * 0.5, height - (o.bottomOffset || 52) * s);
    ctx.restore();
  }

  function drawQuietMapLabel(ctx, x, y, text, opts) {
    if (!text) return;
    const o = opts || {};
    const s = ctx.canvas.width / 1920;
    ctx.save();
    ctx.globalAlpha = o.alpha == null ? 1 : clamp(o.alpha, 0, 1);
    if (o.italic) {
      ctx.font = `italic ${o.weight || 500} ${Math.round((o.fontSize || 24) * s)}px "Fraunces", Georgia, serif`;
    } else {
      ctx.font = `${o.weight || 600} ${Math.round((o.fontSize || 27) * s)}px "Plus Jakarta Sans", sans-serif`;
    }
    ctx.fillStyle = o.color || 'rgba(242, 244, 246, 0.90)';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.90)';
    ctx.shadowBlur = 14 * s;
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'middle';
    ctx.fillText(text, x, y);
    ctx.restore();
  }

  let _grainCanvas = null;
  function applyFilmGrain(ctx, width, height, alphaByte) {
    if (!_grainCanvas) {
      const gc = document.createElement('canvas');
      gc.width = 128;
      gc.height = 128;
      const gctx = gc.getContext('2d');
      const img = gctx.createImageData(128, 128);
      const d = img.data;
      const a = alphaByte == null ? 9 : alphaByte;
      for (let y = 0; y < 128; y++) {
        for (let x = 0; x < 128; x++) {
          const v = Math.round(hash2(x * 13 + 7, y * 29 + 3) * 255);
          const idx = (y * 128 + x) * 4;
          d[idx] = d[idx + 1] = d[idx + 2] = v;
          d[idx + 3] = a;
        }
      }
      gctx.putImageData(img, 0, 0);
      _grainCanvas = gc;
    }
    ctx.save();
    ctx.fillStyle = ctx.createPattern(_grainCanvas, 'repeat');
    ctx.fillRect(0, 0, width, height);
    ctx.restore();
  }

  global.CartographyKit = {
    PALETTE,
    clamp,
    lerp,
    span,
    hash2,
    noise2,
    ridgedFbm,
    easeOutExpo,
    easeOutCubic,
    easeOutQuart,
    easeInOutCubic,
    springSnap,
    sampleSpline,
    createProjection,
    createCamera25D,
    getBaseMapCanvas,
    getOverscanBaseMapCanvas,
    drawRivers,
    drawTerritories,
    drawLivingLine,
    drawCinemaAperture,
    drawQuietApertureTitle,
    drawMineralEyewitnessInterior,
    drawEditorialDate,
    drawQuietMapLabel,
    applyRadialVignette,
    applyFilmGrain,
    // Legacy v2/v3 helpers preserved
    drawCampaignArrow,
    drawTargetRings,
    drawDiamondEmblem,
    drawEpistemicTag,
    drawSpatialPin,
    drawFortressWall,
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
