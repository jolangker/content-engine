"use strict";

/**
 * world-v6.js — Budidaya di Halaman Visual v6: Kinetic Backyard Diorama
 * Cut-paper 2.5D layered world, OKLCH reactive time/weather, 3-layer split cutaway
 * housings, articulated 2-bone IK keeper, contact shadows, dappled light, specular
 * sweeps, and caption-safe Camera2D helpers powered by MarkKit + MotionKit.
 *
 * World logical coordinate space: 540 x 960 (scaled 2x onto 1080 x 1920).
 * Pure deterministic functions of explicit time `t` and seeds.
 */

const V6_PALETTE = {
  paper: "#F6F1DD",
  ink: "#1E2B25",
  sky: "#EED9A4",
  skyTop: "#485B73",
  hill: "#8EB69C",
  ridge: "#628E5C",
  grass: "#76AD58",
  soil: "#8C4828",
  deepSoil: "#633221",
  sand: "#C9915D",
  water: "#46B5BC",
  liner: "#1F5969",
  linerShadow: "#163B46",
  linerDeep: "#102D36",
  rimLit: "#8ED9D4",
  storm: "#38465C",
  roof: "#A64C35",
  yellow: "#FFD44D",
  white: "#FFF9E8",
  captionOutline: "#281D18",
};

const V6_PARALLAX = {
  sky: 0.18,
  horizon: 0.45,
  midground: 0.80,
  hero: 1.00,
  foreground: 1.14,
};

// Caption region in 540x960 world coordinates (maps to [88, 1380, 904, 190] at 1080x1920)
const V6_CAPTION_WORLD = { x: 44, y: 690, width: 452, height: 95 };

function v6MK() {
  return typeof MotionKit !== "undefined" ? MotionKit : null;
}

function v6Clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function v6Lerp(a, b, p) {
  return a + (b - a) * p;
}

function v6Span(t, a, b) {
  if (b <= a) return t >= a ? 1 : 0;
  return v6Clamp01((t - a) / (b - a));
}

function v6MixColor(hexA, hexB, p) {
  const mk = v6MK();
  if (mk && mk.lerpOklch) return mk.lerpOklch(hexA, hexB, p);
  return hexA;
}

function v6Poly(ctx, pts, fill, stroke, lw = 2) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function v6Oval(ctx, x, y, rx, ry, fill, stroke, lw = 1.5, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.stroke();
  }
}

function v6Line(ctx, pts, stroke, lw = 2, dashes = []) {
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.strokeStyle = stroke;
  ctx.lineWidth = lw;
  ctx.setLineDash(dashes);
  ctx.stroke();
  ctx.setLineDash([]);
}

function v6Glint(ctx, x, y, w, tint = "rgba(246,248,225,0.72)") {
  ctx.beginPath();
  ctx.moveTo(x, y + 2);
  ctx.quadraticCurveTo(x + w * 0.45, y - 3, x + w, y + 1);
  ctx.strokeStyle = tint;
  ctx.lineWidth = 2;
  ctx.stroke();
}

// Create a caption-safe Camera2D rig locked to the board's 540x960 logical space.
function v6CreateCamera(keyframes, shakes = [], safeMarginWorld = 28, focusBottomY = undefined) {
  const mk = v6MK();
  if (mk && mk.createCamera2D) {
    return mk.createCamera2D({
      worldWidth: 540,
      worldHeight: 960,
      captionRegion: V6_CAPTION_WORLD,
      safeMargin: safeMarginWorld,
      focusBottomY,
      keyframes,
      shakes,
    });
  }
  return {
    sample: () => ({ x: 270, y: 480, zoom: 1, shakeX: 0, shakeY: 0, clamped: false }),
  };
}

// Evaluate Camera2D into a clean { x, y, zoom, shakeX, shakeY, clamped } pose.
function v6EvalCamera(camRig, t) {
  const pose = camRig.sample ? camRig.sample(t) : { x: 270, y: 480, zoom: 1, shakeX: 0, shakeY: 0, clamped: false };
  return {
    x: pose.x,
    y: pose.y,
    zoom: pose.zoom,
    shakeX: pose.shakeX || 0,
    shakeY: pose.shakeY || 0,
    clamped: Boolean(pose.clamped),
  };
}

function v6ApplyPlane(ctx, cam, factor) {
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
function v6WorldToScreen(wx, wy, cam) {
  const cx = 270;
  const cy = 480;
  const z = cam.zoom;
  const dx = cx - cam.x + (cam.shakeX || 0);
  const dy = cy - cam.y + (cam.shakeY || 0);
  return {
    x: (cx + dx + (wx - cx) * z) * 2,
    y: (cy + dy + (wy - cy) * z) * 2,
    scale: z,
  };
}

function v6Shadow(ctx, blur, dy, rgba = "rgba(24,18,12,0.24)") {
  ctx.shadowColor = rgba;
  ctx.shadowBlur = blur;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = dy;
}

function v6ClearShadow(ctx) {
  ctx.shadowColor = "transparent";
  ctx.shadowBlur = 0;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 0;
}

function v6ContactShadow(ctx, x, y, rx, ry, height = 0, alpha = 0.38) {
  const mk = v6MK();
  if (mk && mk.drawContactShadow) {
    mk.drawContactShadow(ctx, x, y, rx, ry, { height, maxHeight: 80, alpha, rgb: "24, 16, 12" });
    return;
  }
  v6Oval(ctx, x, y, rx, ry, `rgba(24,16,12,${alpha})`);
}

function v6DappledLight(ctx, x, y, w, h, t, alpha = 0.22, color = "#FFF6C8") {
  const mk = v6MK();
  if (mk && mk.drawDappledLight) {
    mk.drawDappledLight(ctx, { x, y, w, h }, { time: t, alpha, color, count: 6, angleDeg: -26, drift: 6, seed: "budidaya-paranet" });
  }
}

function v6SpecularSweep(ctx, region, progress, alpha = 0.34) {
  const mk = v6MK();
  if (mk && mk.drawSpecularSweep) {
    mk.drawSpecularSweep(ctx, region, progress, { bandWidth: 20, alpha, angleDeg: -30 });
  }
}

function v6Cloud(ctx, x, y, s, fill) {
  ctx.save();
  v6Shadow(ctx, 8, 4, "rgba(32,38,48,0.12)");
  v6Oval(ctx, x, y, 36 * s, 9 * s, fill);
  v6ClearShadow(ctx);
  v6Oval(ctx, x - 16 * s, y - 3 * s, 14 * s, 9.5 * s, fill);
  v6Oval(ctx, x + 4 * s, y - 8 * s, 21 * s, 12 * s, fill);
  v6Oval(ctx, x + 24 * s, y - 3 * s, 15 * s, 9 * s, fill);
  ctx.restore();
}

function v6Bird(ctx, x, y, s, flapPhase, tint = "rgba(42,60,54,0.68)") {
  const wing = Math.sin(flapPhase) * 4.5 * s;
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = tint;
  ctx.lineWidth = Math.max(1.3, 1.9 * s);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-8 * s, wing);
  ctx.quadraticCurveTo(-4 * s, -3 * s - wing * 0.4, 0, 0);
  ctx.quadraticCurveTo(4 * s, -3 * s - wing * 0.4, 8 * s, wing);
  ctx.stroke();
  ctx.restore();
}

function v6Butterfly(ctx, x, y, t, s = 1) {
  const flap = 0.35 + 0.65 * Math.abs(Math.sin(t * 14));
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(t * 3.1) * 0.25);
  v6Oval(ctx, -3.5 * s * flap, -2 * s, 4.6 * s * flap, 3.2 * s, "#FFE373", null, 0, -0.35);
  v6Oval(ctx, 3.5 * s * flap, -2 * s, 4.6 * s * flap, 3.2 * s, "#FFE373", null, 0, 0.35);
  v6Oval(ctx, -2.4 * s * flap, 2 * s, 3.0 * s * flap, 2.2 * s, "#FFF6C8", null, 0, 0.2);
  v6Oval(ctx, 2.4 * s * flap, 2 * s, 3.0 * s * flap, 2.2 * s, "#FFF6C8", null, 0, -0.2);
  ctx.restore();
}

function v6Fireflies(ctx, t, seam, intensity) {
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
    v6Oval(ctx, x, y, 8.5, 8.5, `rgba(255, 224, 108, ${(0.24 * a).toFixed(3)})`);
    v6Oval(ctx, x, y, 2.5, 2.5, `rgba(255, 249, 200, ${(0.94 * a).toFixed(3)})`);
  }
}

// ---------------------------------------------------------------------------
// PLANE 0: Sky & Celestial (0.18x parallax, OKLCH weather & time-of-day)
// ---------------------------------------------------------------------------
function v6DrawSkyPlane(ctx, t, seam, cam, opts = {}) {
  const {
    top = V6_PALETTE.skyTop,
    horizon = V6_PALETTE.sky,
    sun = [441, 218, 38],
    dusk = 0,
    heat = 0,
    rain = 0,
    cloudTint = "#FFF9E8",
  } = opts;

  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.sky);
  const topCol = rain > 0.05 ? v6MixColor(top, V6_PALETTE.storm, rain * 0.75) : dusk > 0.05 ? v6MixColor(top, "#263348", dusk * 0.75) : top;
  const horCol = rain > 0.05 ? v6MixColor(horizon, "#647285", rain * 0.72) : dusk > 0.05 ? v6MixColor(horizon, "#D6945E", dusk * 0.75) : horizon;
  const grad = ctx.createLinearGradient(0, -140, 0, seam + 40);
  grad.addColorStop(0, topCol);
  grad.addColorStop(1, horCol);
  ctx.fillStyle = grad;
  ctx.fillRect(-180, -180, 900, seam + 300);

  // Subtle dusk stars
  if (dusk > 0.2) {
    const starAlpha = (dusk - 0.2) * 0.8;
    for (const [sx, sy, r, ph] of [
      [70, 74, 1.5, 0], [165, 52, 1.2, 1.4], [250, 96, 1.6, 2.2],
      [345, 62, 1.2, 3.5], [478, 86, 1.6, 0.9], [118, 140, 1.1, 4.1],
    ]) {
      const tw = 0.55 + 0.45 * Math.sin(t * 2.6 + ph);
      v6Oval(ctx, sx, sy, r, r, `rgba(255,248,220,${(starAlpha * tw).toFixed(3)})`);
    }
  }

  // Sun / celestial orb with warm layered diorama halos
  const sunX = sun[0] - t * 1.4;
  const sunY = sun[1] + Math.sin(t * 0.25) * 4;
  const sunR = sun[2];
  const sunVis = Math.max(0.15, 1 - rain * 0.75);
  v6Oval(ctx, sunX, sunY, sunR * 1.8, sunR * 1.8, `rgba(255,222,135,${(0.15 * sunVis).toFixed(3)})`);
  v6Oval(ctx, sunX, sunY, sunR * 1.12, sunR * 1.12, `rgba(255,230,152,${(0.36 * sunVis).toFixed(3)})`);
  v6Oval(ctx, sunX, sunY, sunR * 0.76, sunR * 0.76, `rgba(255,246,198,${(0.96 * sunVis).toFixed(3)})`);

  // Midday heat shimmer
  if (heat > 0.05) {
    ctx.strokeStyle = `rgba(255,238,178,${(0.34 * heat).toFixed(3)})`;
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

  // Drifting cut-paper clouds
  const cloudSpeed = 10 + rain * 16;
  const cloudOpacity = rain > 0.2 ? 0.78 : 0.7;
  const clouds = [
    [60, seam - 208, 0.96, 1.0],
    [255, seam - 178, 1.32, 0.72],
    [460, seam - 232, 0.74, 1.25],
    [155, seam - 134, 0.85, 0.58],
  ];
  const baseFill = rain > 0.2 ? v6MixColor(cloudTint, "#6E7B8C", rain * 0.72) : cloudTint;
  ctx.save();
  ctx.globalAlpha = cloudOpacity;
  for (const [cx0, cy0, sc, mult] of clouds) {
    const x = (((cx0 + t * cloudSpeed * mult) % 740) + 740) % 740 - 100;
    v6Cloud(ctx, x, cy0, sc, baseFill);
  }
  ctx.restore();
  ctx.restore();
}

// ---------------------------------------------------------------------------
// PLANE 1: Distant Horizon (0.45x parallax, layered cut-paper ridges)
// ---------------------------------------------------------------------------
function v6DrawHorizonPlane(ctx, t, seam, cam, opts = {}) {
  const { hill = V6_PALETTE.hill, ridge = V6_PALETTE.ridge, birds = true, dusk = 0 } = opts;
  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.horizon);

  const hillCol = dusk > 0 ? v6MixColor(hill, "#3D5654", dusk * 0.65) : hill;
  const ridgeCol = dusk > 0 ? v6MixColor(ridge, "#2B4438", dusk * 0.68) : ridge;

  v6Shadow(ctx, 10, -4, "rgba(22,36,30,0.16)");
  v6Poly(ctx, [
    [-160, seam - 88], [-60, seam - 106], [54, seam - 101], [132, seam - 114],
    [210, seam - 95], [274, seam - 88], [369, seam - 116], [445, seam - 93],
    [540, seam - 89], [700, seam - 102], [700, seam + 30], [-160, seam + 30],
  ], hillCol);

  v6Shadow(ctx, 12, -5, "rgba(20,34,26,0.22)");
  v6Poly(ctx, [
    [-160, seam - 55], [0, seam - 58], [105, seam - 50], [173, seam - 82],
    [231, seam - 68], [330, seam - 54], [414, seam - 79], [540, seam - 66],
    [700, seam - 60], [700, seam + 40], [-160, seam + 40],
  ], ridgeCol);
  v6ClearShadow(ctx);

  // Soft distant tree domes
  const domeCol = v6MixColor(ridgeCol, "#253D34", 0.22);
  for (const [tx, ty, rx, ry] of [
    [32, seam - 58, 22, 15], [164, seam - 76, 26, 17], [308, seam - 56, 20, 14],
    [422, seam - 74, 28, 18], [525, seam - 64, 24, 15],
  ]) {
    v6Oval(ctx, tx, ty, rx, ry, domeCol);
  }

  if (birds) {
    const b1x = (((110 + t * 24) % 720) + 720) % 720 - 90;
    const b1y = seam - 155 + Math.sin(t * 1.1) * 8;
    v6Bird(ctx, b1x, b1y, 1.0, t * 6.5);
    v6Bird(ctx, b1x - 24, b1y + 11, 0.78, t * 6.5 + 1.1);
    const b2x = (((430 - t * 18) % 720) + 720) % 720 - 90;
    const b2y = seam - 196 + Math.cos(t * 0.9) * 6;
    v6Bird(ctx, b2x, b2y, 0.68, t * 7.2 + 2.0);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// PLANE 2: Yard Midground (0.80x parallax, cut-paper house, fence, banana)
// ---------------------------------------------------------------------------
function v6House(ctx, x, floor, scale, { roof = V6_PALETTE.roof, windowGlow = 0 } = {}) {
  ctx.save();
  ctx.translate(x, floor);
  ctx.scale(scale, scale);

  // Diorama cast drop shadow
  v6Shadow(ctx, 14, 7, "rgba(26,20,14,0.28)");
  ctx.fillStyle = "#F8E7B4";
  ctx.fillRect(0, -105, 151, 105);
  v6Poly(ctx, [[151, -105], [181, -120], [181, -7], [151, 0]], "#C6A47B");
  v6ClearShadow(ctx);

  // Under-eave cast shadow on sunlit wall
  ctx.fillStyle = "rgba(86,58,38,0.22)";
  ctx.fillRect(0, -105, 151, 11);

  // Roof planes (lit tile face + deep side gable)
  v6Shadow(ctx, 9, 5, "rgba(42,20,14,0.26)");
  v6Poly(ctx, [[-15, -103], [54, -161], [129, -161], [169, -103]], roof);
  v6ClearShadow(ctx);
  v6Poly(ctx, [[169, -103], [129, -161], [170, -157], [199, -115], [181, -105]], "#723934");
  // Subtle sunlit tile ridges
  for (let y = -151; y < -105; y += 9) {
    v6Line(ctx, [[54 - (y + 151) * 1.12, y], [134 + (y + 151) * 0.6, y]], "rgba(249,205,148,0.34)", 1.8);
  }
  // Lit roof ridge highlight
  v6Line(ctx, [[54, -160], [129, -160]], "rgba(255,232,186,0.52)", 2.2);

  // Window & warm dusk glow
  ctx.fillStyle = "#526347";
  ctx.fillRect(19, -77, 42, 33);
  const paneColor = v6MixColor("#C8D8C8", "#FFE27A", windowGlow);
  ctx.fillStyle = paneColor;
  ctx.fillRect(23, -73, 34, 25);
  if (windowGlow > 0.08) {
    v6Oval(ctx, 40, -60, 44, 30, `rgba(255,220,105,${(0.3 * windowGlow).toFixed(3)})`);
  }
  v6Line(ctx, [[39, -72], [39, -47]], "#526347", 2);

  // Door & porch lantern
  ctx.fillStyle = "#8B6048";
  ctx.fillRect(97, -73, 31, 73);
  ctx.fillStyle = "#A37A58";
  ctx.fillRect(100, -68, 25, 30);
  v6Oval(ctx, 105, -33, 2.2, 2.2, "#F2C06C");
  if (windowGlow > 0.08) {
    v6Oval(ctx, 112, -84, 4.2, 4.2, "#FFF4BA");
    v6Oval(ctx, 112, -82, 30, 20, `rgba(255,224,120,${(0.28 * windowGlow).toFixed(3)})`);
  }
  ctx.restore();
}

function v6SwayingBanana(ctx, x, floor, scale, t, wind = 1.0) {
  ctx.save();
  ctx.translate(x, floor);
  ctx.scale(scale, scale);
  const mk = v6MK();
  const baseSway = (tt) => Math.sin(tt * 1.85 * wind + x * 0.03) * 3.8 * wind;
  const trunkSway = baseSway(t);
  const tipLag = mk && mk.laggedFollowThrough ? mk.laggedFollowThrough(baseSway, t, { lag: 0.14 }) : trunkSway;

  v6Line(ctx, [[-4, 0], [1 + trunkSway * 0.45, -44], [-3 + trunkSway, -88]], "#667A48", 10);
  v6Line(ctx, [[-6, -4], [-1 + trunkSway * 0.45, -44], [-5 + trunkSway, -86]], "rgba(182,208,128,0.45)", 2.2);

  const leaves = [
    { pts: [[-3, -79], [-33, -115], [-68, -115], [-53, -96], [-26, -89]], fill: "#48754B", hi: "#689C62", ph: 0.0 },
    { pts: [[-2, -80], [24, -119], [62, -115], [46, -97], [23, -96]], fill: "#568D59", hi: "#79B26C", ph: 0.9 },
    { pts: [[0, -72], [40, -91], [75, -78], [52, -70], [30, -76]], fill: "#6C9A56", hi: "#8FC070", ph: 1.7 },
    { pts: [[-7, -73], [-35, -90], [-74, -70], [-53, -69], [-27, -78]], fill: "#699559", hi: "#87B66E", ph: 2.4 },
    { pts: [[-4, -84], [-17, -113], [-10, -140], [4, -122], [5, -102]], fill: "#558B58", hi: "#7BB46E", ph: 3.1 },
  ];
  for (const leaf of leaves) {
    const ang = Math.sin(t * (2.1 + 0.5 * wind) + leaf.ph) * 0.055 * wind + tipLag * 0.008;
    ctx.save();
    ctx.translate(trunkSway, 0);
    ctx.translate(leaf.pts[0][0], leaf.pts[0][1]);
    ctx.rotate(ang);
    ctx.translate(-leaf.pts[0][0], -leaf.pts[0][1]);
    v6Shadow(ctx, 8, 4, "rgba(20,38,24,0.22)");
    v6Poly(ctx, leaf.pts, leaf.fill);
    v6ClearShadow(ctx);
    // Sunlit upper leaf plane
    v6Poly(ctx, [leaf.pts[0], leaf.pts[1], leaf.pts[2]], leaf.hi);
    v6Line(ctx, [leaf.pts[0], leaf.pts[2]], "rgba(42,74,48,0.38)", 1.4);
    ctx.restore();
  }
  ctx.restore();
}

function v6DrawMidgroundPlane(ctx, t, seam, cam, opts = {}) {
  const {
    houseAt = [362, seam - 10, 0.8],
    bananaAt = [86, seam - 11, 1.1],
    wind = 1.0,
    windowGlow = 0,
    butterfly = true,
    fireflies = 0,
    gardenGrowth = 0.0,
  } = opts;

  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.midground);

  // Wooden fence with soft cast lip
  const fenceY = seam - 22;
  v6Line(ctx, [[-120, fenceY - 8], [660, fenceY - 8]], "#8B694D", 3.2);
  v6Line(ctx, [[-120, fenceY + 2], [660, fenceY + 2]], "#72533A", 3.2);
  for (let fx = -100; fx <= 640; fx += 34) {
    ctx.fillStyle = "#8B694D";
    ctx.fillRect(fx, fenceY - 14, 5.5, 28);
    ctx.fillStyle = "rgba(240,210,162,0.35)";
    ctx.fillRect(fx, fenceY - 14, 2, 26);
  }

  // Cut-paper swaying backyard shrubs
  const gScale = 1 + 0.35 * gardenGrowth;
  for (const [sx, r, col, hi, ph] of [
    [12, 26, "#558948", "#74AD58", 0.2],
    [202, 20, "#609551", "#80B964", 1.5],
    [325, 22, "#518345", "#6FA655", 2.7],
    [516, 28, "#5D914E", "#7CB460", 0.8],
  ]) {
    const sw = Math.sin(t * 2.2 * wind + ph) * 2.5 * wind;
    v6Shadow(ctx, 6, 3, "rgba(22,38,24,0.20)");
    v6Oval(ctx, sx + sw, seam - 12 * gScale, r * gScale, r * 0.62 * gScale, col);
    v6ClearShadow(ctx);
    v6Oval(ctx, sx + r * 0.42 + sw * 0.8, seam - 9 * gScale, r * 0.72 * gScale, r * 0.48 * gScale, hi);
  }

  if (houseAt) v6House(ctx, houseAt[0], houseAt[1], houseAt[2], { windowGlow });
  if (bananaAt) v6SwayingBanana(ctx, bananaAt[0], bananaAt[1], bananaAt[2], t, wind);

  if (butterfly && fireflies < 0.3) {
    const bx = (bananaAt ? bananaAt[0] : 90) + 52 + Math.sin(t * 1.45) * 34;
    const by = seam - 92 + Math.sin(t * 2.9) * 14 + Math.cos(t * 1.1) * 10;
    v6Butterfly(ctx, bx, by, t, 0.95);
  }
  if (fireflies > 0) v6Fireflies(ctx, t, seam, fireflies);
  ctx.restore();
}

// ---------------------------------------------------------------------------
// PLANE 3: Hero Cutaway Soil Base + Calm Deep Clay Caption Bed
// ---------------------------------------------------------------------------
function v6DrawEarthHeroBase(ctx, t, seam, opts = {}) {
  const { earth = V6_PALETTE.soil, deepSoil = V6_PALETTE.deepSoil, seed = 13, wind = 1.0, wetness = 0.0 } = opts;
  const earthCol = wetness > 0.01 ? v6MixColor(earth, "#5F301B", wetness * 0.5) : earth;
  const grassCol = wetness > 0.01 ? v6MixColor(V6_PALETTE.grass, "#4B7C3E", wetness * 0.42) : V6_PALETTE.grass;

  ctx.fillStyle = earthCol;
  ctx.fillRect(-180, seam, 900, 1200 - seam);

  // Mid terracotta stratum
  v6Poly(ctx, [
    [-180, seam + 50], [95, seam + 44], [150, seam + 76], [248, seam + 85],
    [320, seam + 51], [441, seam + 62], [720, seam + 44], [720, seam + 204],
    [437, seam + 198], [368, seam + 211], [290, seam + 183], [189, seam + 193],
    [88, seam + 172], [-180, seam + 187],
  ], "rgba(186,112,72,0.34)");

  // Calm deep clay behind caption band (y >= 690 in 540x960 = 1380px)
  v6Poly(ctx, [
    [-180, seam + 290], [60, seam + 278], [145, seam + 290], [237, seam + 266],
    [328, seam + 282], [432, seam + 268], [720, seam + 286], [720, 1200], [-180, 1200],
  ], deepSoil);
  v6Poly(ctx, [
    [-180, seam + 420], [87, seam + 404], [163, seam + 414], [238, seam + 388],
    [361, seam + 408], [443, seam + 392], [720, seam + 414], [720, 1200], [-180, 1200],
  ], "rgba(68,34,22,0.55)");

  // Cut-paper drop shadow directly below the grass overhang
  ctx.fillStyle = "rgba(40,18,10,0.32)";
  ctx.fillRect(-180, seam + 5, 900, 12);

  // Sunlit cut-paper turf strip
  v6Shadow(ctx, 8, 5, "rgba(30,18,12,0.28)");
  ctx.fillStyle = grassCol;
  ctx.fillRect(-180, seam - 17, 900, 20);
  v6ClearShadow(ctx);
  ctx.fillStyle = "rgba(218,242,158,0.28)";
  ctx.fillRect(-180, seam - 17, 900, 4);
  ctx.fillStyle = "#4D783E";
  ctx.fillRect(-180, seam + 3, 900, 5);

  // Deterministic earth flecks (kept subtle & calm in caption zone)
  const mk = v6MK();
  const rand = mk && mk.mulberry32 ? mk.mulberry32(seed) : () => 0.5;
  for (let i = 0; i < 88; i++) {
    const x = -80 + rand() * 700;
    const y = seam + 18 + rand() * (920 - seam);
    const radius = rand() * 2.6 + 0.7;
    const alpha = y > 665 ? 0.11 : 0.22;
    v6Oval(ctx, x, y, radius, radius * 0.52, i % 3 ? `rgba(244,186,132,${alpha})` : `rgba(62,32,16,${alpha})`, null, 0, rand() - 0.5);
  }
  // Swaying cut-paper grass tufts
  for (let i = 0; i < 40; i++) {
    const x = -80 + rand() * 700;
    const y = seam - 4 - rand() * 9;
    const ph = rand() * 6.28;
    const sw = Math.sin(t * (2.6 + 0.8 * wind) + ph) * 2.2 * wind;
    v6Line(ctx, [[x - 2 + sw, y - 5], [x, y], [x + 3 + sw, y - 7]], "rgba(62,112,56,0.68)", 1.4);
  }
}

// ---------------------------------------------------------------------------
// Articulated 2-Bone IK Keeper (lineless 4-value diorama character)
// ---------------------------------------------------------------------------
function v6Keeper(ctx, x, floor, opts = {}) {
  const {
    handTarget = [x + 30, floor - 42],
    facing = 1,
    tool = null, // 'shovel' | 'bucket' | 'none'
    lift = 0,
  } = opts;

  const mk = v6MK();
  v6ContactShadow(ctx, x + 2 * facing, floor + 2, 24, 6, lift, 0.36);

  ctx.save();
  ctx.translate(x, floor - lift);
  if (facing < 0) ctx.scale(-1, 1);

  const localTarget = [
    (handTarget[0] - x) * facing,
    handTarget[1] - (floor - lift),
  ];
  const shoulder = [5, -53];
  let elbow = [18, -42];
  let hand = [29, -44];
  if (mk && mk.solveIK2Bone) {
    const ik = mk.solveIK2Bone(shoulder, localTarget, 19, 18, 1);
    elbow = ik.joint;
    hand = ik.end;
  }

  // Legs (back shaded, front sunlit)
  v6Line(ctx, [[-5, -30], [-7, -5], [-13, -1]], "#2B362B", 8.5);
  v6Line(ctx, [[6, -30], [10, -4], [17, -1]], "#3B4A3A", 8.5);

  // Torso (sunlit warm ochre shirt + upper shoulder rim light)
  v6Shadow(ctx, 6, 3, "rgba(28,18,12,0.22)");
  v6Poly(ctx, [[-11, -61], [9, -62], [15, -30], [-12, -29]], "#C97A42");
  v6ClearShadow(ctx);
  v6Poly(ctx, [[-11, -61], [9, -62], [7, -47], [-11, -49]], "rgba(255,228,176,0.26)");
  v6Poly(ctx, [[-12, -37], [14, -37], [15, -30], [-12, -29]], "rgba(88,44,20,0.22)");

  // Head & farmer cap
  v6Oval(ctx, 1, -73, 9.5, 11, "#E2B276");
  v6Oval(ctx, -1, -76, 5, 5, "rgba(255,240,206,0.28)");
  v6Oval(ctx, -1, -80, 11, 7, "#2E594B");
  v6Poly(ctx, [[-10, -80], [17, -79], [15, -75], [-9, -76]], "#244A3D");
  v6Oval(ctx, 6, -74, 1.35, 1.35, "#281D18");

  // 2-bone IK arm
  v6Line(ctx, [shoulder, elbow, hand], "#D4986A", 7);
  v6Oval(ctx, hand[0], hand[1], 3.8, 3.8, "#E2B276");

  // Optional tool anchored directly to IK hand
  if (tool === "shovel") {
    const dx = hand[0] - elbow[0];
    const dy = hand[1] - elbow[1];
    const ang = Math.atan2(dy, dx) + 0.72;
    const tipX = hand[0] + Math.cos(ang) * 44;
    const tipY = hand[1] + Math.sin(ang) * 44;
    v6Line(ctx, [[hand[0] - Math.cos(ang) * 14, hand[1] - Math.sin(ang) * 14], [tipX, tipY]], "#6F4E3A", 4.5);
    v6Poly(ctx, [[tipX - 6, tipY], [tipX + 7, tipY], [tipX + 5, tipY + 14], [tipX - 4, tipY + 14]], "#8E9EA2");
    v6Poly(ctx, [[tipX - 6, tipY], [tipX + 7, tipY], [tipX + 6, tipY + 4], [tipX - 5, tipY + 4]], "#C8D5D8");
  } else if (tool === "bucket") {
    v6Poly(ctx, [[hand[0] - 8, hand[1] + 5], [hand[0] + 12, hand[1] + 4], [hand[0] + 9, hand[1] + 24], [hand[0] - 4, hand[1] + 24]], "#6B956A");
    v6Line(ctx, [[hand[0] - 5, hand[1] + 5], [hand[0] + 2, hand[1] - 2], [hand[0] + 9, hand[1] + 4]], "#3E6254", 2);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// Diorama Catfish with lagged swimming tail
// ---------------------------------------------------------------------------
function v6Fish(ctx, x, y, s, dir, t = 0, phase = 0, fill = "#E6D3A7", whiskers = true) {
  const wag = Math.sin(t * 7.2 + phase) * 3.8;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * s, s);
  v6Poly(ctx, [[-13, 0], [-27, -9 + wag], [-24, wag * 0.55], [-28, 8 + wag]], fill);
  v6Oval(ctx, 0, 0, 17, 6.2, fill);
  v6Oval(ctx, 2, -2.4, 11.5, 2.3, "rgba(255,250,232,0.44)");
  v6Poly(ctx, [[-4, -4], [2, -11], [8, -3]], fill);
  v6Oval(ctx, 10, -1.5, 1.4, 1.4, "#202F27");
  if (whiskers) {
    v6Line(ctx, [[14, 1], [22, 4], [26, 3]], fill, 1.5);
    v6Line(ctx, [[14, 3], [20, 7], [24, 7]], fill, 1.2);
  }
  ctx.restore();
}

// ---------------------------------------------------------------------------
// 3-Layer Split Cutaway Pond (housing-back -> active-mechanism -> housing-front-cutaway)
// ---------------------------------------------------------------------------
function v6DrawSplitPond(ctx, t, opts = {}) {
  const {
    cx = 248,
    topY = 448,
    bottomY = 618,
    topHalfW = 190,
    botHalfW = 152,
    waterLevel = 1.0,
    linerAlpha = 1.0,
    showRim = true,
    specularPhase = 0,
    dappledAlpha = 0.0,
    drawActive = null, // callback(ctx, bounds) rendered strictly between back cavity & front cut rim!
  } = opts;

  const xTL = cx - topHalfW;
  const xTR = cx + topHalfW;
  const xBL = cx - botHalfW;
  const xBR = cx + botHalfW;

  // Ground AO contact shadow under pond base
  v6ContactShadow(ctx, cx, bottomY + 4, botHalfW + 24, 16, 0, 0.42);

  // LAYER 1: HOUSING-BACK (earth lip + dark recessed interior liner cavity)
  if (showRim) {
    v6Oval(ctx, cx, topY - 1, topHalfW + 8, 30, "#A97B50");
  }
  if (linerAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = linerAlpha;
    v6Oval(ctx, cx, topY, topHalfW, 24, "#2B6877");
    v6Poly(ctx, [[xTL, topY], [xTR, topY], [xBR, bottomY], [xBL, bottomY]], V6_PALETTE.liner);
    // Recessed side wall shadow planes
    v6Poly(ctx, [[xTL, topY], [xTL + 34, topY], [xBL + 24, bottomY], [xBL, bottomY]], "rgba(12,32,40,0.34)");
    v6Poly(ctx, [[xTR - 34, topY], [xTR, topY], [xBR, bottomY], [xBR - 24, bottomY]], "rgba(12,32,40,0.26)");
    ctx.restore();
  }

  // LAYER 2: ACTIVE MECHANISM (water column, ripples, specular sweep, fish, internal pipes/fixes)
  const wLevel = v6Clamp01(waterLevel);
  if (wLevel > 0.01) {
    const wy = v6Lerp(bottomY - 10, topY + 6, wLevel);
    const frac = (wy - topY) / Math.max(1, bottomY - topY);
    const wxL = v6Lerp(xTL + 8, xBL + 8, frac);
    const wxR = v6Lerp(xTR - 8, xBR - 8, frac);
    const waterPoly = [[wxL, wy], [wxR, wy], [xBR - 9, bottomY - 10], [xBL + 9, bottomY - 10]];

    v6Poly(ctx, waterPoly, V6_PALETTE.water);
    // Deeper water value band
    const midY = v6Lerp(wy, bottomY - 10, 0.48);
    const mxL = v6Lerp(wxL, xBL + 9, 0.48);
    const mxR = v6Lerp(wxR, xBR - 9, 0.48);
    v6Poly(ctx, [[mxL, midY], [mxR, midY], [xBR - 9, bottomY - 10], [xBL + 9, bottomY - 10]], "rgba(28,96,112,0.40)");
    // Luminous surface meniscus
    v6Oval(ctx, cx, wy, (wxR - wxL) * 0.5, 18 * Math.max(0.45, wLevel), "#7AD4CE");
    // Moving surface glints
    for (const [gx, gw, ph] of [[cx - 95, 32, 0], [cx - 20, 44, 1.3], [cx + 76, 30, 2.3]]) {
      v6Glint(ctx, gx + Math.sin(t * 2.2 + ph) * 9, wy - 2, gw);
    }
    if (specularPhase > 0) {
      v6SpecularSweep(ctx, waterPoly, specularPhase % 1, 0.30);
    }
    if (dappledAlpha > 0.01) {
      v6DappledLight(ctx, xTL + 8, wy - 14, (xTR - xTL) - 16, bottomY - wy + 10, t, dappledAlpha);
    }
  }

  if (typeof drawActive === "function") {
    drawActive(ctx, { cx, topY, bottomY, xTL, xTR, xBL, xBR, waterLevel: wLevel });
  }

  // LAYER 3: HOUSING-FRONT-CUTAWAY (lineless 3-value bevel walls, deep bottom lip, sunlit rim edge)
  if (linerAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = linerAlpha;
    v6Poly(ctx, [[xTL - 2, topY], [xTL + 10, topY], [xBL + 11, bottomY - 6], [xBL - 2, bottomY + 2]], V6_PALETTE.linerShadow);
    v6Poly(ctx, [[xTR - 10, topY], [xTR + 2, topY], [xBR + 2, bottomY + 2], [xBR - 11, bottomY - 6]], V6_PALETTE.linerShadow);
    v6Poly(ctx, [[xBL - 2, bottomY - 8], [xBR + 2, bottomY - 8], [xBR - 2, bottomY + 2], [xBL + 2, bottomY + 2]], V6_PALETTE.linerDeep);
    // Crisp lit cutaway rim bevel
    v6Poly(ctx, [[xTL - 2, topY - 2], [xTR + 2, topY - 2], [xTR - 2, topY + 5], [xTL + 2, topY + 5]], V6_PALETTE.rimLit);
    ctx.restore();
  }
}

// ---------------------------------------------------------------------------
// PLANE 4: Foreground Edge Grass (1.14x parallax, clear of central captions)
// ---------------------------------------------------------------------------
function v6DrawForegroundEdgeGrass(ctx, t, seam, cam, wind = 1.0) {
  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.foreground);
  const tufts = [
    [-10, seam + 10, 1.05, 0.3],
    [12, seam + 14, 0.85, 1.4],
    [526, seam + 12, 0.9, 2.1],
    [548, seam + 10, 1.08, 0.8],
  ];
  for (const [gx, gy, sc, ph] of tufts) {
    const sw = Math.sin(t * 2.8 * wind + ph) * 4.8 * wind;
    ctx.strokeStyle = "#21462D";
    ctx.lineWidth = 3.4 * sc;
    ctx.lineCap = "round";
    for (const off of [-6, 0, 6]) {
      ctx.beginPath();
      ctx.moveTo(gx + off, gy + 12);
      ctx.quadraticCurveTo(gx + off + sw * 0.5, gy - 9 * sc, gx + off * 1.4 + sw, gy - 25 * sc);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function v6DrawRain(ctx, t, intensity = 0.8) {
  if (intensity <= 0.02) return;
  ctx.save();
  ctx.strokeStyle = `rgba(222,244,248,${(0.48 * intensity).toFixed(3)})`;
  ctx.lineWidth = 1.9;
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
