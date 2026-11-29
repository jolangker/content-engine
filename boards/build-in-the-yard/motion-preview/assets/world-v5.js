"use strict";

// Build in the Yard — Visual v1 Living World (4-plane 2.5D US suburban parallax,
// cedar privacy fence, American clapboard house, swaying maple & pine, 4-season weather
// including frost, and event-driven camera helpers).
// Pure deterministic functions of time `t` so any frame renders identically.

const V5_PARALLAX = {
  sky: 0.18,
  horizon: 0.45,
  midground: 0.80,
  hero: 1.00,
  foreground: 1.14,
};

function v5Clamp01(v) {
  return Math.min(1, Math.max(0, v));
}

function v5Lerp(a, b, t) {
  return a + (b - a) * t;
}

function v5HexToRgb(hex) {
  const h = hex.replace("#", "");
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

function v5MixHex(a, b, p) {
  const t = v5Clamp01(p);
  const ca = v5HexToRgb(a);
  const cb = v5HexToRgb(b);
  const r = Math.round(v5Lerp(ca[0], cb[0], t));
  const g = Math.round(v5Lerp(ca[1], cb[1], t));
  const bl = Math.round(v5Lerp(ca[2], cb[2], t));
  return `rgb(${r},${g},${bl})`;
}

// Damped physical impulse for tactile camera micro-settles (2-5 px, ~0.16s).
function v5Impulse(t, at, amp = 3.5, decay = 24, freq = 38) {
  if (t < at) return 0;
  const dt = t - at;
  if (dt > 0.35) return 0;
  return amp * Math.exp(-decay * dt) * Math.sin(freq * dt);
}

// Apply 2.5D parallax transform for a depth plane relative to the active camera.
// World space is 540x960 (scaled 2x onto 1080x1920 canvas).
function v5ApplyPlane(ctx, cam, factor) {
  const cx = 270;
  const cy = 480;
  const z = 1 + (cam.zoom - 1) * factor;
  const dx = (cx - cam.x) * factor + (cam.shakeX || 0) * Math.min(1, factor);
  const dy = (cy - cam.y) * factor + (cam.shakeY || 0) * Math.min(1, factor);
  ctx.translate(cx + dx, cy + dy);
  ctx.scale(z, z);
  ctx.translate(-cx, -cy);
}

// Project a world coordinate (wx, wy) on plane 1.0 onto 1080x1920 DOM screen pixels.
function v5WorldToScreen(wx, wy, cam) {
  const cx = 270;
  const cy = 480;
  const z = cam.zoom;
  const dx = (cx - cam.x) + (cam.shakeX || 0);
  const dy = (cy - cam.y) + (cam.shakeY || 0);
  const sx = (cx + dx + (wx - cx) * z) * 2;
  const sy = (cy + dy + (wy - cy) * z) * 2;
  return { x: sx, y: sy, scale: z };
}

function v5Cloud(ctx, x, y, s, fill) {
  oval(ctx, x, y, 36 * s, 9 * s, fill);
  oval(ctx, x - 17 * s, y - 2 * s, 14 * s, 10 * s, fill);
  oval(ctx, x + 3 * s, y - 8 * s, 21 * s, 12 * s, fill);
  oval(ctx, x + 24 * s, y - 3 * s, 15 * s, 9 * s, fill);
}

function v5Bird(ctx, x, y, s, flapPhase, tint = "#2B434EAA") {
  const wing = Math.sin(flapPhase) * 4.5 * s;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = tint;
  ctx.lineWidth = Math.max(1.2, 1.8 * s);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-8 * s, wing);
  ctx.quadraticCurveTo(-4 * s, -3 * s - wing * 0.4, 0, 0);
  ctx.quadraticCurveTo(4 * s, -3 * s - wing * 0.4, 8 * s, wing);
  ctx.stroke();
  ctx.restore();
}

function v5Butterfly(ctx, x, y, t, s = 1, tint = "#FFB830") {
  const flap = 0.35 + 0.65 * Math.abs(Math.sin(t * 14));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 3.1) * 0.25);
  oval(ctx, -3.5 * s * flap, -2 * s, 4.5 * s * flap, 3.2 * s, tint, "#282218AA", 0.9, -0.35);
  oval(ctx, 3.5 * s * flap, -2 * s, 4.5 * s * flap, 3.2 * s, tint, "#282218AA", 0.9, 0.35);
  oval(ctx, -2.5 * s * flap, 2 * s, 3.0 * s * flap, 2.2 * s, "#FFE3A0", "#28221866", 0.6, 0.2);
  oval(ctx, 2.5 * s * flap, 2 * s, 3.0 * s * flap, 2.2 * s, "#FFE3A0", "#28221866", 0.6, -0.2);
  ctx.restore();
}

function v5Fireflies(ctx, t, seam, intensity) {
  if (intensity <= 0.02) return;
  const spots = [
    [95, seam - 62, 0.0],
    [168, seam - 34, 1.7],
    [340, seam - 76, 3.1],
    [458, seam - 46, 4.4],
    [255, seam - 28, 2.3],
  ];
  for (const [bx, by, ph] of spots) {
    const x = bx + Math.sin(t * 1.1 + ph) * 16;
    const y = by + Math.cos(t * 1.5 + ph * 1.3) * 9;
    const pulse = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(t * 3.4 + ph * 2), 2);
    const a = intensity * pulse;
    oval(ctx, x, y, 7.5, 7.5, `rgba(255, 206, 86, ${(0.24 * a).toFixed(3)})`);
    oval(ctx, x, y, 2.4, 2.4, `rgba(255, 244, 185, ${(0.92 * a).toFixed(3)})`);
  }
}

// Plane 0: Crisp morning/dusk/frost sky gradient, sun arc, heat shimmer or frost flecks, drifting clouds.
function v5DrawSkyPlane(ctx, t, seam, cam, opts = {}) {
  const {
    top = "#6C9DB8",
    horizon = "#CFE4EE",
    sun = [440, 210, 38],
    dusk = 0,
    heat = 0,
    rain = 0,
    frost = 0,
    cloudTint = "#FCFBF7",
  } = opts;

  ctx.save();
  v5ApplyPlane(ctx, cam, V5_PARALLAX.sky);
  const grad = ctx.createLinearGradient(0, -140, 0, seam + 40);
  grad.addColorStop(0, top);
  grad.addColorStop(1, horizon);
  box(ctx, -180, -180, 900, seam + 300, grad);

  // Faint stars at dusk/night
  if (dusk > 0.2) {
    const starAlpha = (dusk - 0.2) * 0.78;
    for (const [sx, sy, r, ph] of [
      [70, 74, 1.4, 0], [165, 52, 1.1, 1.4], [250, 96, 1.5, 2.2],
      [345, 62, 1.2, 3.5], [478, 86, 1.6, 0.9], [118, 140, 1.1, 4.1],
    ]) {
      const tw = 0.55 + 0.45 * Math.sin(t * 2.6 + ph);
      oval(ctx, sx, sy, r, r, `rgba(252,251,247,${(starAlpha * tw).toFixed(3)})`);
    }
  }

  // Sun with soft halo
  const sunX = sun[0] - t * 1.4;
  const sunY = sun[1] + Math.sin(t * 0.25) * 4;
  const sunR = sun[2];
  const sunVis = Math.max(0.15, 1 - rain * 0.75 - frost * 0.35);
  const sunHalo = frost > 0.3 ? "226,242,252" : "255,214,122";
  const sunCore = frost > 0.3 ? "248,253,255" : "255,244,200";
  oval(ctx, sunX, sunY, sunR * 1.65, sunR * 1.65, `rgba(${sunHalo},${(0.16 * sunVis).toFixed(3)})`);
  oval(ctx, sunX, sunY, sunR, sunR, `rgba(${sunHalo},${(0.42 * sunVis).toFixed(3)})`);
  oval(ctx, sunX, sunY, sunR * 0.72, sunR * 0.72, `rgba(${sunCore},${(0.95 * sunVis).toFixed(3)})`);

  // Midday summer heat shimmer waves
  if (heat > 0.05) {
    ctx.strokeStyle = `rgba(255,232,162,${(0.32 * heat).toFixed(3)})`;
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) {
      const y = seam - 70 - i * 32;
      ctx.beginPath();
      for (let x = 40; x <= 500; x += 20) {
        const wy = y + Math.sin(x * 0.04 + t * 5 + i * 1.3) * 3.5;
        if (x === 40) ctx.moveTo(x, wy);
        else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  }

  // Drifting multi-layer cumulus clouds
  const cloudSpeed = 10 + rain * 16;
  const cloudOpacity = rain > 0.2 ? 0.76 : 0.72;
  const clouds = [
    [60, seam - 210, 0.96, 1.0],
    [255, seam - 180, 1.32, 0.72],
    [460, seam - 235, 0.74, 1.25],
    [155, seam - 135, 0.85, 0.58],
  ];
  let baseFill = cloudTint;
  if (rain > 0.2) baseFill = v5MixHex(baseFill, "#617286", rain * 0.75);
  if (frost > 0.2) baseFill = v5MixHex(baseFill, "#DFEEF6", frost * 0.65);
  ctx.save();
  ctx.globalAlpha = cloudOpacity;
  for (const [cx0, cy0, sc, mult] of clouds) {
    const x = (((cx0 + t * cloudSpeed * mult) % 740) + 740) % 740 - 100;
    v5Cloud(ctx, x, cy0, sc, baseFill);
  }
  ctx.restore();
  ctx.restore();
}

// Plane 1: Rolling temperate hills, distant pine & hardwood silhouettes, gliding birds.
function v5DrawHorizonPlane(ctx, t, seam, cam, opts = {}) {
  const { hill = "#739A8B", ridge = "#5C826E", birds = true, dusk = 0, frost = 0 } = opts;
  ctx.save();
  v5ApplyPlane(ctx, cam, V5_PARALLAX.horizon);

  let hillCol = dusk > 0 ? v5MixHex(hill, "#2E434D", dusk * 0.65) : hill;
  let ridgeCol = dusk > 0 ? v5MixHex(ridge, "#243A3A", dusk * 0.68) : ridge;
  if (frost > 0) {
    hillCol = v5MixHex(hillCol, "#9BB7C4", frost * 0.55);
    ridgeCol = v5MixHex(ridgeCol, "#7D9DA8", frost * 0.52);
  }

  polygon(ctx, [
    [-160, seam - 88], [-60, seam - 106], [54, seam - 101], [132, seam - 112],
    [210, seam - 95], [274, seam - 88], [369, seam - 115], [445, seam - 93],
    [540, seam - 89], [700, seam - 102], [700, seam + 30], [-160, seam + 30],
  ], hillCol);

  polygon(ctx, [
    [-160, seam - 55], [0, seam - 58], [105, seam - 50], [173, seam - 82],
    [231, seam - 68], [330, seam - 54], [414, seam - 79], [540, seam - 66],
    [700, seam - 60], [700, seam + 40], [-160, seam + 40],
  ], ridgeCol);

  // Distant pine & broadleaf crowns along the ridge
  const treeDark = v5MixHex(ridgeCol, "#1E3434", 0.26);
  for (const [tx, ty, w, h] of [
    [28, seam - 56, 16, 26], [148, seam - 72, 18, 30], [278, seam - 56, 14, 24],
    [408, seam - 75, 20, 32], [516, seam - 64, 16, 26],
  ]) {
    polygon(ctx, [[tx, ty - h], [tx - w, ty + 4], [tx + w, ty + 4]], treeDark);
  }
  for (const [tx, ty, rx, ry] of [
    [82, seam - 54, 22, 14], [198, seam - 72, 26, 16], [344, seam - 58, 24, 15], [462, seam - 68, 26, 16],
  ]) {
    oval(ctx, tx, ty, rx, ry, v5MixHex(ridgeCol, "#203936", 0.20));
  }

  // Gliding distant silhouette birds
  if (birds) {
    const b1x = (((110 + t * 24) % 720) + 720) % 720 - 90;
    const b1y = seam - 155 + Math.sin(t * 1.1) * 8;
    v5Bird(ctx, b1x, b1y, 1.0, t * 6.5);
    v5Bird(ctx, b1x - 24, b1y + 11, 0.78, t * 6.5 + 1.1);
    const b2x = (((430 - t * 18) % 720) + 720) % 720 - 90;
    const b2y = seam - 196 + Math.cos(t * 0.9) * 6;
    v5Bird(ctx, b2x, b2y, 0.68, t * 7.2 + 2.0);
  }
  ctx.restore();
}

// Suburban US vertical cedar privacy fence across the back yard boundary.
function v5CedarFence(ctx, seam, frost = 0) {
  const topY = seam - 46;
  const h = 44;
  const plankColors = ["#B87A4B", "#AD7144", "#C28455", "#A56B40"];
  for (let i = 0, fx = -140; fx <= 680; fx += 14, i++) {
    let col = plankColors[i % plankColors.length];
    if (frost > 0) col = v5MixHex(col, "#B6C5CC", frost * 0.35);
    box(ctx, fx, topY, 12.6, h, col);
    box(ctx, fx + 12.6, topY, 1.4, h, "#6E472B99");
  }
  // Top cedar cap rail + subtle frost dust on top edge
  box(ctx, -140, topY - 3, 820, 4.5, frost > 0.2 ? v5MixHex("#9B623B", "#DCEBF2", frost * 0.6) : "#9B623B");
  // Sturdy 4x4 cedar fence posts every 112 units
  for (let px = -112; px <= 660; px += 112) {
    box(ctx, px, topY - 6, 8, h + 6, "#885431");
    box(ctx, px - 1.5, topY - 8, 11, 3.5, "#6E4226");
  }
}

// Wind-swaying North American maple / oak broadleaf backyard tree.
function v5SwayingMaple(ctx, x, floor, scale, t, wind = 1.0, frost = 0) {
  ctx.save();
  ctx.translate(x, floor);
  ctx.scale(scale, scale);
  const sway = Math.sin(t * 1.65 * wind + x * 0.03) * 3.2 * wind;
  // Bark trunk + forked main branches
  line(ctx, [[0, 0], [sway * 0.25, -48], [-12 + sway * 0.55, -86]], "#5D4230", 12);
  line(ctx, [[sway * 0.25, -52], [20 + sway * 0.6, -84]], "#5D4230", 8.5);
  line(ctx, [[-6 + sway * 0.45, -72], [-28 + sway * 0.7, -96]], "#5D4230", 5.5);

  const c1 = frost > 0 ? v5MixHex("#467B49", "#7C9E9E", frost * 0.55) : "#467B49";
  const c2 = frost > 0 ? v5MixHex("#5C9456", "#95B6B4", frost * 0.52) : "#5C9456";
  const c3 = frost > 0 ? v5MixHex("#76AC61", "#B2CCD0", frost * 0.48) : "#76AC61";
  const lobes = [
    [-34, -96, 30, 24, c1, 0.0],
    [28, -94, 29, 23, c1, 0.9],
    [-8, -118, 36, 28, c2, 1.5],
    [16, -110, 28, 22, c3, 2.2],
    [-22, -108, 24, 19, c3, 2.9],
  ];
  for (const [lx, ly, rx, ry, fill, ph] of lobes) {
    const dx = sway + Math.sin(t * (2.1 + 0.4 * wind) + ph) * 2.6 * wind;
    const dy = Math.cos(t * 1.9 + ph) * 1.4 * wind;
    oval(ctx, lx + dx, ly + dy, rx, ry, fill);
  }
  ctx.restore();
}

// Swaying backyard conifer / spruce tree.
function v5SwayingPine(ctx, x, floor, scale, t, wind = 1.0, frost = 0) {
  ctx.save();
  ctx.translate(x, floor);
  ctx.scale(scale, scale);
  const sw = Math.sin(t * 1.5 * wind + x * 0.05) * 2.2 * wind;
  box(ctx, -4, -30, 8, 30, "#593E2D");
  const dark = frost > 0 ? v5MixHex("#345C4E", "#6F94A0", frost * 0.45) : "#345C4E";
  const mid = frost > 0 ? v5MixHex("#43735B", "#88AAB2", frost * 0.45) : "#43735B";
  polygon(ctx, [[sw * 0.4, -76], [-32, -24], [32, -24]], dark);
  polygon(ctx, [[sw * 0.7, -102], [-26, -50], [26, -50]], mid);
  polygon(ctx, [[sw, -124], [-18, -78], [18, -78]], dark);
  ctx.restore();
}

// American suburban clapboard siding house with charcoal shingle gable roof, chimney & warm dusk windows.
function v5SuburbanHouse(ctx, x, floor, scale, { roof = "#48545F", windowGlow = 0, frost = 0 } = {}) {
  ctx.save();
  ctx.translate(x, floor);
  ctx.scale(scale, scale);
  const sidingCol = frost > 0 ? v5MixHex("#E8ECE6", "#DCE7EE", frost * 0.4) : "#E8ECE6";
  const sideShadow = "#C8D0C8";
  // Brick chimney
  box(ctx, 118, -168, 22, 48, "#9B4E3C");
  box(ctx, 115, -172, 28, 6, "#6F3629");
  // Main clapboard house body + side perspective wall
  box(ctx, 0, -104, 154, 104, sidingCol);
  polygon(ctx, [[154, -104], [186, -118], [186, -8], [154, 0]], sideShadow);
  // Subtle horizontal clapboard siding lines
  for (let y = -94; y < -4; y += 11) {
    line(ctx, [[2, y], [152, y]], "#B6C1BA80", 1.1);
  }
  // Gable charcoal shingle roof + white fascia trim
  const roofCol = frost > 0 ? v5MixHex(roof, "#8EA4B2", frost * 0.45) : roof;
  polygon(ctx, [[-14, -102], [77, -162], [168, -102]], roofCol);
  polygon(ctx, [[77, -162], [168, -102], [200, -116], [108, -168]], "#343E47");
  line(ctx, [[-14, -102], [77, -162], [168, -102]], "#FCFBF7", 3.2);
  // Subtle shingle courses
  for (let y = -148; y < -108; y += 10) {
    const half = (y + 162) * 1.48;
    line(ctx, [[77 - half * 0.88, y], [77 + half * 0.88, y]], "#FCFBF726", 1.3);
  }
  // Left double-hung multi-pane window with white frame + dusk amber glow
  const paneCol = v5MixHex("#9BB5C2", "#FFD670", windowGlow);
  box(ctx, 18, -80, 44, 42, "#FCFBF7");
  box(ctx, 22, -76, 36, 34, paneCol);
  line(ctx, [[40, -76], [40, -42]], "#FCFBF7", 2.2);
  line(ctx, [[22, -59], [58, -59]], "#FCFBF7", 2.2);
  box(ctx, 15, -39, 50, 5, "#D2DAD4");
  if (windowGlow > 0.1) {
    oval(ctx, 40, -59, 44, 34, `rgba(255,204,88,${(0.30 * windowGlow).toFixed(3)})`);
  }
  // Small attic gable window
  box(ctx, 68, -134, 18, 18, "#FCFBF7");
  box(ctx, 71, -131, 12, 12, paneCol);
  // Back patio door + porch sconce
  box(ctx, 98, -76, 36, 76, "#FCFBF7");
  box(ctx, 102, -72, 28, 72, "#51646E");
  box(ctx, 106, -67, 20, 32, paneCol);
  oval(ctx, 124, -33, 2.2, 2.2, "#FFB830");
  if (windowGlow > 0.1) {
    oval(ctx, 90, -68, 4.2, 4.2, "#FFF2B2");
    oval(ctx, 90, -68, 26, 20, `rgba(255,208,96,${(0.28 * windowGlow).toFixed(3)})`);
  }
  ctx.restore();
}

// Plane 2: US Suburban yard midground (cedar privacy fence, siding house, swaying maple & pine, shrubs, micro-life).
function v5DrawMidgroundPlane(ctx, t, seam, cam, opts = {}) {
  const {
    houseAt = [352, seam - 8, 0.82],
    treeAt = [76, seam - 10, 1.05],
    pineAt = [258, seam - 12, 0.72],
    wind = 1.0,
    windowGlow = 0,
    butterfly = true,
    fireflies = 0,
    gardenGrowth = 0.0,
    frost = 0,
  } = opts;

  ctx.save();
  v5ApplyPlane(ctx, cam, V5_PARALLAX.midground);

  // Iconic suburban cedar privacy fence across back boundary
  v5CedarFence(ctx, seam, frost);

  if (pineAt) v5SwayingPine(ctx, pineAt[0], pineAt[1], pineAt[2], t, wind, frost);
  if (houseAt) v5SuburbanHouse(ctx, houseAt[0], houseAt[1], houseAt[2], { windowGlow, frost });
  if (treeAt) v5SwayingMaple(ctx, treeAt[0], treeAt[1], treeAt[2], t, wind, frost);

  // Swaying perennial backyard shrubs along the fence line
  const gScale = 1 + 0.35 * gardenGrowth;
  const s1 = frost > 0 ? v5MixHex("#4B8045", "#86A4A8", frost * 0.5) : "#4B8045";
  const s2 = frost > 0 ? v5MixHex("#6CA64D", "#A5C1C6", frost * 0.48) : "#6CA64D";
  for (const [sx, r, ph] of [
    [16, 24, 0.2], [198, 20, 1.5], [316, 22, 2.7], [516, 26, 0.8],
  ]) {
    const sw = Math.sin(t * 2.2 * wind + ph) * 2.4 * wind;
    oval(ctx, sx + sw, seam - 11 * gScale, r * gScale, r * 0.62 * gScale, s1);
    oval(ctx, sx + r * 0.42 + sw * 0.8, seam - 7 * gScale, r * 0.72 * gScale, r * 0.48 * gScale, s2);
  }

  // Daytime amber butterfly near the maple tree
  if (butterfly && fireflies < 0.3 && frost < 0.2) {
    const bx = (treeAt ? treeAt[0] : 84) + 56 + Math.sin(t * 1.45) * 34;
    const by = seam - 96 + Math.sin(t * 2.9) * 14 + Math.cos(t * 1.1) * 10;
    v5Butterfly(ctx, bx, by, t, 0.95);
  }

  // Dusk fireflies
  if (fireflies > 0) {
    v5Fireflies(ctx, t, seam, fireflies);
  }
  ctx.restore();
}

// Plane 3: Rich US garden loam cutaway + calm dark-loam caption ground + lawn turf (wetness & frost reactive).
function v5DrawEarthHeroBase(ctx, t, seam, opts = {}) {
  const { earth = "#6B4733", deepSoil = "#3E291E", seed = 13, wind = 1.0, wetness = 0.0, frost = 0.0 } = opts;
  const earthCol = wetness > 0 ? v5MixHex(earth, "#4A3021", wetness * 0.5) : earth;
  let grassCol = wetness > 0 ? v5MixHex("#6CA64D", "#4A7A3A", wetness * 0.42) : "#6CA64D";
  if (frost > 0) grassCol = v5MixHex(grassCol, "#A8C7CE", frost * 0.55);

  box(ctx, -180, seam, 900, 1200 - seam, earthCol);
  polygon(ctx, [
    [-180, seam + 50], [95, seam + 44], [150, seam + 76], [248, seam + 85],
    [320, seam + 51], [441, seam + 62], [720, seam + 44], [720, seam + 204],
    [437, seam + 198], [368, seam + 211], [290, seam + 183], [189, seam + 193],
    [88, seam + 172], [-180, seam + 187],
  ], "#8A5E4448");
  // Calm deep garden loam behind lower caption band (y >= 690 in 540x960 = 1380px)
  polygon(ctx, [
    [-180, seam + 305], [60, seam + 292], [145, seam + 304], [237, seam + 280],
    [328, seam + 296], [432, seam + 282], [720, seam + 302], [720, 1200], [-180, 1200],
  ], deepSoil);
  polygon(ctx, [
    [-180, seam + 425], [87, seam + 410], [163, seam + 418], [238, seam + 390],
    [361, seam + 408], [443, seam + 392], [720, seam + 414], [720, 1200], [-180, 1200],
  ], "#2B1C148C");

  // Suburban lawn strip
  box(ctx, -180, seam - 16, 900, 19, grassCol);
  box(ctx, -180, seam + 3, 900, 6, "#496E38");
  if (frost > 0.1) {
    box(ctx, -180, seam - 17, 900, 5, `rgba(232,246,252,${(0.75 * frost).toFixed(3)})`);
  }

  // Subtle loam flecks (kept calm & low-contrast behind caption band)
  const rand = seededRandom(seed);
  for (let i = 0; i < 95; i++) {
    const x = -80 + rand() * 700;
    const y = seam + 17 + rand() * (920 - seam);
    const radius = rand() * 2.6 + 0.6;
    const alpha = y > 665 ? 0.12 : 0.22;
    oval(ctx, x, y, radius, radius * 0.52, i % 3 ? `rgba(186,142,108,${alpha})` : `rgba(38,24,16,${alpha})`, null, 1, rand() - 0.5);
  }
  // Swaying lawn blades along ground seam
  const bladeCol = frost > 0.2 ? "#B9D8E2AA" : "#44783AAA";
  for (let i = 0; i < 42; i++) {
    const x = -80 + rand() * 700;
    const y = seam - 4 - rand() * 9;
    const ph = rand() * 6.28;
    const sw = Math.sin(t * (2.6 + 0.8 * wind) + ph) * 2.0 * wind;
    line(ctx, [[x - 2 + sw, y - 5], [x, y], [x + 3 + sw, y - 7]], bladeCol, 1.3);
  }
}

// Plane 4: Optional subtle foreground lawn silhouettes at far margins on wide shots
// (kept completely clear of the central caption box y 690..785).
function v5DrawForegroundEdgeGrass(ctx, t, seam, cam, wind = 1.0) {
  ctx.save();
  v5ApplyPlane(ctx, cam, V5_PARALLAX.foreground);
  const tufts = [
    [-12, seam + 8, 1.0, 0.3], [14, seam + 12, 0.85, 1.4],
    [526, seam + 10, 0.9, 2.1], [548, seam + 8, 1.05, 0.8],
  ];
  for (const [gx, gy, sc, ph] of tufts) {
    const sw = Math.sin(t * 2.8 * wind + ph) * 4.5 * wind;
    ctx.strokeStyle = "#2A4E33AA";
    ctx.lineWidth = 3 * sc;
    ctx.lineCap = "round";
    for (const off of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(gx + off, gy + 12);
      ctx.quadraticCurveTo(gx + off + sw * 0.5, gy - 8 * sc, gx + off * 1.4 + sw, gy - 22 * sc);
      ctx.stroke();
    }
  }
  ctx.restore();
}

// Reactive rain streaks across the frame.
function v5DrawRain(ctx, t, intensity = 0.8) {
  if (intensity <= 0.02) return;
  ctx.save();
  ctx.strokeStyle = `rgba(218,238,248,${(0.46 * intensity).toFixed(3)})`;
  ctx.lineWidth = 1.8;
  ctx.lineCap = "round";
  const count = Math.round(44 * intensity);
  for (let i = 0; i < count; i++) {
    const seed = (i * 137.5) % 1;
    const x0 = ((i * 53 + t * 140) % 620) - 40;
    const y0 = ((i * 97 + t * 540) % 980) - 40;
    const len = 18 + seed * 14;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 - len * 0.24, y0 + len);
    ctx.stroke();
  }
  ctx.restore();
}

// Reactive frost crystals & cold mist for US temperate late-spring / fall snaps.
function v5DrawFrost(ctx, t, intensity = 0.7) {
  if (intensity <= 0.02) return;
  ctx.save();
  const mist = ctx.createLinearGradient(0, 0, 0, 360);
  mist.addColorStop(0, `rgba(220,238,248,${(0.22 * intensity).toFixed(3)})`);
  mist.addColorStop(1, "rgba(220,238,248,0)");
  box(ctx, 0, 0, 540, 360, mist);
  const count = Math.round(32 * intensity);
  for (let i = 0; i < count; i++) {
    const x = (((i * 71 + t * 24 + Math.sin(t * 1.4 + i) * 14) % 580) + 580) % 580 - 20;
    const y = (((i * 89 + t * 48) % 540) + 540) % 540;
    const r = 1.4 + (i % 3) * 0.8;
    oval(ctx, x, y, r, r, `rgba(244,252,255,${(0.75 * intensity).toFixed(3)})`);
  }
  ctx.restore();
}
