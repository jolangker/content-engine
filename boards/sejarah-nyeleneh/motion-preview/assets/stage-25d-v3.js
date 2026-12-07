/**
 * Sejarah Nyeleneh v3 (Kronik Antah Barata) — 2.5D Cutout Multiplane Parallax Stage Engine
 *
 * Replaces v2's 3D WebGL block diorama with a crisp, deterministic 6-layer 2.5D Cutout Multiplane engine:
 * - Logical 360x640 vertical portrait space automatically scaled cleanly to 1080x1920 (3x HiDPI) or any 9:16 canvas
 * - Procedural tactile painted patterns (staggered Candi red bricks, scalloped roof tiles, weathered plaza stone,
 *   archival paper grain) cached once per canvas context
 * - True optical Depth of Field (`ctx.filter = blur(...)`) scaled cleanly across Z-depth planes
 * - Modular lineless Nusantara paper-cutout architecture (Candi Bentar, Pendopo, 3-Tier Bureaucracy Tower,
 *   umbul-umbul banners, market stalls, wooden carts, towering red-ribboned decree stacks, scales of justice)
 * - Daylight <-> Apricot Sunset cross-fade with volumetric god-rays, drifting dust motes, gliding distant birds,
 *   and clean 0%-text comic impact FX (hitstop flash, radial speed lines, comic starbursts, whip-pan streaks)
 */

export const STAGE_W = 360;
export const STAGE_H = 640;

export const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};
export const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const easeInCubic = (t) => Math.pow(clamp(t), 3);
export const easeInOutCubic = (t) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
export const easeOutExpo = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(t)));
export const easeOutBack = (t, s = 1.65) => {
  const x = clamp(t) - 1;
  return 1 + (s + 1) * x * x * x + s * x * x;
};
export const snapCurve = (t0, t1, t) => {
  if (t <= t0) return 0;
  if (t >= t1) return 1;
  const x = (t - t0) / (t1 - t0);
  return x < 0.5 ? Math.pow(2, 20 * x - 10) / 2 : (2 - Math.pow(2, -20 * x + 10)) / 2;
};
export const spring01 = (localT, zeta = 0.48, omega = 18) => {
  if (localT <= 0) return 0;
  const wd = omega * Math.sqrt(Math.max(0.01, 1 - zeta * zeta));
  return 1 - Math.exp(-zeta * omega * localT) * (Math.cos(wd * localT) + ((zeta * omega) / wd) * Math.sin(wd * localT));
};
export function hash(n) {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function mixHex(c1, c2, u) {
  const t = clamp(u);
  const p = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const [r1, g1, b1] = p(c1);
  const [r2, g2, b2] = p(c2);
  return `rgb(${Math.round(lerp(r1, r2, t))},${Math.round(lerp(g1, g2, t))},${Math.round(lerp(b1, b2, t))})`;
}

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

function makeOffscreen(w, h, drawFn) {
  if (typeof document === "undefined" || !document.createElement) return null;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d");
  if (g) drawFn(g, w, h);
  return c;
}

let cachedSources = null;
function getPatternSources() {
  if (cachedSources) return cachedSources;

  // Staggered Candi red terracotta brick
  const brick = makeOffscreen(48, 32, (g, w, h) => {
    g.fillStyle = "#B3462B";
    g.fillRect(0, 0, w, h);
    const tones = ["#C65638", "#B14429", "#CC603E", "#A63D23"];
    for (let row = 0; row < 4; row++) {
      const off = (row % 2) * 12;
      for (let col = -1; col < 3; col++) {
        g.fillStyle = tones[(row * 3 + col + 8) % tones.length];
        g.fillRect(col * 24 + off + 1, row * 8 + 1, 22, 6.5);
        g.fillStyle = "rgba(255, 228, 190, 0.16)";
        g.fillRect(col * 24 + off + 1, row * 8 + 1, 22, 1.5);
      }
    }
  });

  // Scalloped Nusantara terracotta roof tiles
  const tiles = makeOffscreen(36, 24, (g, w, h) => {
    g.fillStyle = "#B94B2E";
    g.fillRect(0, 0, w, h);
    for (let row = 0; row < 3; row++) {
      const y = row * 8;
      const off = (row % 2) * 9;
      for (let col = -1; col < 3; col++) {
        const x = col * 18 + off;
        g.fillStyle = (row + col) % 2 === 0 ? "#C95A3A" : "#AE4328";
        g.beginPath();
        g.arc(x + 9, y + 6, 8.5, 0, Math.PI, false);
        g.lineTo(x + 0.5, y);
        g.lineTo(x + 17.5, y);
        g.closePath();
        g.fill();
        g.strokeStyle = "rgba(38, 16, 18, 0.22)";
        g.lineWidth = 1;
        g.stroke();
      }
    }
  });

  // Weathered alun-alun stone grit
  const stone = makeOffscreen(64, 64, (g, w, h) => {
    g.fillStyle = "#CFC3A8";
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 140; i++) {
      const sx = hash(i * 1.3) * w;
      const sy = hash(i * 2.7) * h;
      g.fillStyle = i % 2 === 0 ? "rgba(88, 72, 54, 0.10)" : "rgba(255, 248, 232, 0.16)";
      g.fillRect(sx, sy, 2 + (i % 3), 2);
    }
    g.strokeStyle = "rgba(84, 70, 54, 0.13)";
    g.lineWidth = 1;
    g.strokeRect(0.5, 0.5, 31, 31);
    g.strokeRect(32.5, 32.5, 31, 31);
  });

  // Subtle archival paper grain overlay
  const grain = makeOffscreen(120, 120, (g, w, h) => {
    for (let i = 0; i < 720; i++) {
      const gx = hash(i * 3.1) * w;
      const gy = hash(i * 5.7) * h;
      g.fillStyle = i % 2 === 0 ? "rgba(28, 20, 14, 0.12)" : "rgba(255, 248, 234, 0.15)";
      g.fillRect(gx, gy, 1.5, 1.5);
    }
  });

  cachedSources = { brick, tiles, stone, grain };
  return cachedSources;
}

const patternCache = new WeakMap();
export function createTactilePatterns(ctx) {
  if (patternCache.has(ctx)) return patternCache.get(ctx);
  const src = getPatternSources();
  const pats = {
    brick: src.brick && ctx.createPattern ? ctx.createPattern(src.brick, "repeat") : "#BD4B2E",
    tiles: src.tiles && ctx.createPattern ? ctx.createPattern(src.tiles, "repeat") : "#C65435",
    stone: src.stone && ctx.createPattern ? ctx.createPattern(src.stone, "repeat") : "#CFC3A8",
    grain: src.grain && ctx.createPattern ? ctx.createPattern(src.grain, "repeat") : null,
  };
  patternCache.set(ctx, pats);
  return pats;
}

/**
 * Create a 6-layer multiplane parallax camera helper.
 * Automatically scales logical 360x640 coordinates to canvas pixel dimensions (e.g. 1080x1920 -> 3x)
 * and scales optical DoF blur proportionally so 1080p renders match phone preview softness exactly.
 */
export function createMultiplaneStage(ctx, pixelW, pixelH, { camX = 0, camY = 0, zoom = 1, roll = 0 } = {}) {
  const unitScale = pixelW / STAGE_W;
  const plane = (z, blurLogicalPx, fn) => {
    ctx.save();
    ctx.setTransform(unitScale, 0, 0, unitScale, 0, 0);
    if (blurLogicalPx > 0.15 && "filter" in ctx) {
      ctx.filter = `blur(${(blurLogicalPx * unitScale).toFixed(2)}px)`;
    }
    const s = 1 + (zoom - 1) * z;
    ctx.translate(STAGE_W / 2, STAGE_H / 2);
    if (roll) ctx.rotate(roll * Math.min(1, z));
    ctx.scale(s, s);
    ctx.translate(-STAGE_W / 2 - camX * z, -STAGE_H / 2 - camY * z);
    fn();
    ctx.restore();
  };

  const screenSpace = (fn) => {
    ctx.save();
    ctx.setTransform(unitScale, 0, 0, unitScale, 0, 0);
    fn();
    ctx.restore();
  };

  return { plane, screenSpace, unitScale };
}

export function drawSkyBackdrop(ctx, moodMix = 0) {
  const m = clamp(moodMix);
  const grad = ctx.createLinearGradient(0, 0, 0, STAGE_H);
  grad.addColorStop(0, mixHex("#468FC9", "#C26444", m));
  grad.addColorStop(0.52, mixHex("#9FD0EA", "#F0A465", m));
  grad.addColorStop(0.84, mixHex("#F6ECD4", "#FDE2A0", m));
  grad.addColorStop(1, mixHex("#E8D9BA", "#753D40", m));
  ctx.fillStyle = grad;
  ctx.fillRect(-40, -40, STAGE_W + 80, STAGE_H + 80);
}

export function drawVolcanoHorizon(ctx, t, moodMix = 0, baseY = 520) {
  const m = clamp(moodMix);
  // Sunset glowing disc appears when moodMix > 0.05
  if (m > 0.05) {
    ctx.save();
    ctx.globalAlpha = m;
    const sy = baseY - 175;
    const sg = ctx.createRadialGradient(180, sy, 12, 180, sy, 145);
    sg.addColorStop(0, "rgba(255, 248, 210, 0.96)");
    sg.addColorStop(0.52, "rgba(255, 206, 125, 0.38)");
    sg.addColorStop(1, "rgba(255, 190, 110, 0)");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(180, sy, 145, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFF5CC";
    ctx.beginPath();
    ctx.arc(180, sy, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Twin Nusantara volcanoes
  ctx.fillStyle = mixHex("#92BBD0", "#9D5144", m);
  ctx.beginPath();
  ctx.moveTo(-160, baseY);
  ctx.quadraticCurveTo(60, baseY - 230, 200, baseY);
  ctx.quadraticCurveTo(320, baseY - 260, 540, baseY);
  ctx.closePath();
  ctx.fill();

  // Drifting matte cel clouds
  ctx.fillStyle = m > 0.5 ? "rgba(255, 232, 194, 0.72)" : "rgba(255, 252, 244, 0.88)";
  [
    [((48 + t * 5.5) % 440) - 40, 108, 38],
    [((268 - t * 4.2 + 440) % 440) - 40, 148, 32],
    [((170 + t * 3.1) % 440) - 40, 78, 25],
  ].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.8, cy + 5, r * 0.72, 0, Math.PI * 2);
    ctx.arc(cx - r * 0.75, cy + 7, r * 0.64, 0, Math.PI * 2);
    ctx.fill();
  });

  // Distant gliding birds
  ctx.strokeStyle = mixHex("#3A586E", "#633238", m);
  ctx.lineWidth = 1.6;
  for (let b = 0; b < 3; b++) {
    const bx = ((35 + t * 18 + b * 26) % 420) - 30;
    const by = 148 + b * 12 + Math.sin(t * 7 + b) * 4;
    const flap = Math.sin(t * 10 + b * 2) * 4;
    ctx.beginPath();
    ctx.moveTo(bx - 7, by + flap);
    ctx.quadraticCurveTo(bx - 3, by - 3, bx, by);
    ctx.quadraticCurveTo(bx + 3, by - 3, bx + 7, by + flap);
    ctx.stroke();
  }
}

export function drawAerialHaze(ctx, topY, botY, moodMix = 0) {
  const m = clamp(moodMix);
  const haze = ctx.createLinearGradient(0, topY, 0, botY);
  haze.addColorStop(0, "rgba(235, 244, 248, 0)");
  haze.addColorStop(1, m > 0.5 ? "rgba(253, 214, 152, 0.36)" : "rgba(246, 236, 212, 0.42)");
  ctx.fillStyle = haze;
  ctx.fillRect(-40, topY, STAGE_W + 80, botY - topY);
}

export function drawUmbulUmbul(ctx, x, baseY, h, color, t, phase = 0) {
  ctx.save();
  ctx.strokeStyle = "#6E4A2A";
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x, baseY);
  ctx.quadraticCurveTo(x + 4, baseY - h * 0.6, x + 12, baseY - h);
  ctx.stroke();

  const w1 = Math.sin(t * 5.5 + phase) * 6;
  const w2 = Math.cos(t * 5.5 + phase + 1) * 5;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x + 12, baseY - h);
  ctx.bezierCurveTo(x + 26 + w1, baseY - h * 0.72, x + 16 + w2, baseY - h * 0.4, x + 22 + w1, baseY - h * 0.14);
  ctx.lineTo(x + 2, baseY - h * 0.18);
  ctx.quadraticCurveTo(x + 4, baseY - h * 0.6, x + 12, baseY - h);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawCandiBentarCutout(ctx, pats, groundY = 506, { scale = 1.0, moodMix = 0, showLintel = true } = {}) {
  const m = clamp(moodMix);
  ctx.save();
  ctx.translate(STAGE_W / 2, groundY);
  ctx.scale(scale, scale);
  ctx.translate(-STAGE_W / 2, -groundY);

  ctx.shadowColor = m > 0.5 ? "rgba(59, 40, 82, 0.36)" : "rgba(26, 16, 28, 0.28)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 8;

  [18, 266].forEach((px) => {
    [
      { x: px, y: groundY - 158, w: 76, h: 158 },
      { x: px + 6, y: groundY - 232, w: 64, h: 76 },
      { x: px + 12, y: groundY - 292, w: 52, h: 62 },
      { x: px + 18, y: groundY - 336, w: 40, h: 46 },
    ].forEach((tr) => {
      // Extruded dark shade side
      ctx.fillStyle = mixHex("#87331E", "#5A242E", m);
      ctx.fillRect(tr.x + 8, tr.y - 3, tr.w, tr.h);
      // Tactile painted brick face
      ctx.fillStyle = pats.brick;
      ctx.fillRect(tr.x, tr.y, tr.w, tr.h);
      if (m > 0.05) {
        ctx.fillStyle = `rgba(110, 42, 64, ${(m * 0.34).toFixed(2)})`;
        ctx.fillRect(tr.x, tr.y, tr.w, tr.h);
      }
      // Warm rim-light on sun-facing top & left edges
      ctx.fillStyle = m > 0.5 ? "rgba(255, 218, 148, 0.52)" : "rgba(255, 232, 188, 0.45)";
      ctx.fillRect(tr.x, tr.y, tr.w, 4);
      ctx.fillRect(tr.x, tr.y, 4, tr.h);
      // Brass gold trim band
      ctx.fillStyle = "#ECB934";
      ctx.fillRect(tr.x - 2, tr.y + tr.h - 10, tr.w + 4, 6);
      ctx.fillStyle = "#FFF3B5";
      ctx.fillRect(tr.x - 2, tr.y + tr.h - 10, tr.w + 4, 2);
    });
  });

  if (showLintel) {
    const ly = groundY - 274;
    ctx.fillStyle = "#A87716";
    ctx.fillRect(78, ly + 6, 204, 24);
    ctx.fillStyle = "#ECB934";
    ctx.fillRect(78, ly, 204, 22);
    ctx.fillStyle = "#FFF2AD";
    ctx.fillRect(78, ly, 204, 5);
  }
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.restore();
}

export function drawBureaucracyTowerCutout(ctx, pats, cx, groundY, scale = 1.0) {
  ctx.save();
  ctx.translate(cx, groundY);
  ctx.scale(scale, scale);

  ctx.shadowColor = "rgba(26, 22, 36, 0.22)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 6;

  // 3-tier masonry body with painted stone texture
  ctx.fillStyle = pats.stone;
  ctx.fillRect(-92, -255, 184, 255);
  ctx.fillStyle = "rgba(145, 128, 102, 0.34)";
  ctx.fillRect(36, -255, 56, 255);
  ctx.fillStyle = "rgba(255, 245, 220, 0.35)";
  ctx.fillRect(-92, -255, 5, 255);

  // Recessed archive windows
  ctx.fillStyle = "#2E4868";
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      roundRect(ctx, -70 + c * 36, -228 + r * 62, 20, 32, 8);
      ctx.fill();
    }
  }

  // Scalloped Terracotta Joglo Roof
  ctx.fillStyle = pats.tiles;
  ctx.beginPath();
  ctx.moveTo(-124, -255);
  ctx.lineTo(-58, -310);
  ctx.lineTo(0, -348);
  ctx.lineTo(58, -310);
  ctx.lineTo(124, -255);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(42, 18, 22, 0.22)";
  ctx.beginPath();
  ctx.moveTo(0, -348);
  ctx.lineTo(58, -310);
  ctx.lineTo(124, -255);
  ctx.lineTo(0, -255);
  ctx.closePath();
  ctx.fill();

  // Golden mustaka finial
  ctx.fillStyle = "#ECB934";
  ctx.beginPath();
  ctx.moveTo(0, -376);
  ctx.lineTo(9, -348);
  ctx.lineTo(-9, -348);
  ctx.closePath();
  ctx.fill();

  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.restore();
}

export function drawPendopoCutout(ctx, pats, cx, groundY, scale = 1.0) {
  ctx.save();
  ctx.translate(cx, groundY);
  ctx.scale(scale, scale);

  // Stone plinth + red velvet dais carpet
  ctx.fillStyle = pats.stone;
  ctx.fillRect(-130, -24, 260, 24);
  ctx.fillStyle = "#B8342B";
  ctx.fillRect(-82, -26, 164, 10);

  // Carved timber columns
  [-108, -46, 46, 108].forEach((px) => {
    ctx.fillStyle = "#6E4220";
    ctx.fillRect(px - 6, -148, 12, 124);
    ctx.fillStyle = "#9C6234";
    ctx.fillRect(px - 6, -148, 6, 124);
    ctx.fillStyle = "#ECB934";
    ctx.fillRect(px - 8, -148, 16, 6);
    ctx.fillRect(px - 8, -30, 16, 6);
  });

  // Grand Joglo Terracotta Roof
  ctx.shadowColor = "rgba(24, 16, 28, 0.24)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = pats.tiles;
  ctx.beginPath();
  ctx.moveTo(-152, -144);
  ctx.lineTo(-82, -206);
  ctx.lineTo(0, -256);
  ctx.lineTo(82, -206);
  ctx.lineTo(152, -144);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#ECB934";
  ctx.fillRect(-152, -148, 304, 6);
  ctx.beginPath();
  ctx.moveTo(0, -284);
  ctx.lineTo(10, -256);
  ctx.lineTo(-10, -256);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.restore();
}

export function drawWoodenCart(ctx, x, y, tilt = -0.22, scale = 1.0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.rotate(tilt);
  ctx.fillStyle = "#9C6234";
  ctx.strokeStyle = "#191220";
  ctx.lineWidth = 2.2;
  roundRect(ctx, -34, -28, 48, 20, 4);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#BA7B48";
  ctx.fillRect(-32, -26, 44, 6);
  // Wheel
  ctx.fillStyle = "#52321B";
  ctx.beginPath();
  ctx.arc(-10, -4, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#D4A36A";
  ctx.beginPath();
  ctx.arc(-10, -4, 5.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawGodRays(ctx, moodMix = 0, alpha = 0.22) {
  ctx.save();
  ctx.globalAlpha = alpha;
  const rg = ctx.createLinearGradient(100, 110, 260, 540);
  rg.addColorStop(0, moodMix > 0.5 ? "#FFE8A8" : "#FFF8D4");
  rg.addColorStop(1, "rgba(255, 248, 212, 0)");
  ctx.fillStyle = rg;
  ctx.beginPath();
  ctx.moveTo(92, 95);
  ctx.lineTo(166, 95);
  ctx.lineTo(298, 550);
  ctx.lineTo(182, 550);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(196, 95);
  ctx.lineTo(238, 95);
  ctx.lineTo(362, 550);
  ctx.lineTo(308, 550);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawDustMotes(ctx, t, moodMix = 0) {
  ctx.fillStyle = moodMix > 0.5 ? "rgba(255, 232, 170, 0.65)" : "rgba(255, 248, 214, 0.55)";
  for (let i = 0; i < 16; i++) {
    const mx = ((hash(i * 4.1) * STAGE_W + t * (10 + (i % 4) * 5)) % (STAGE_W + 30)) - 15;
    const my = (((hash(i * 9.3) * STAGE_H - t * (6 + (i % 3) * 4)) % STAGE_H) + STAGE_H) % STAGE_H;
    const r = 1.2 + (i % 3) * 0.9;
    ctx.beginPath();
    ctx.arc(mx, my, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawForegroundFoliage(ctx, moodMix = 0, mode = "beringin") {
  const m = clamp(moodMix);
  if (mode === "balustrade") {
    ctx.fillStyle = "rgba(26, 20, 34, 0.86)";
    ctx.fillRect(-140, 608, 178, 66);
    ctx.fillRect(284, 598, 194, 76);
    return;
  }
  ctx.fillStyle = m > 0.5 ? "rgba(38, 22, 48, 0.88)" : "rgba(24, 46, 28, 0.88)";
  if (mode === "sunsetPart") {
    ctx.beginPath();
    ctx.moveTo(-110, 675);
    ctx.quadraticCurveTo(32, 535, 76, 675);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(284, 675);
    ctx.quadraticCurveTo(340, 545, 470, 675);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(-90, -20);
    ctx.quadraticCurveTo(45, 38, 84, 104);
    ctx.quadraticCurveTo(18, 102, -32, 160);
    ctx.lineTo(-90, 140);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(278, 675);
    ctx.quadraticCurveTo(318, 572, 358, 610);
    ctx.quadraticCurveTo(392, 545, 452, 675);
    ctx.closePath();
    ctx.fill();
  }
}

/**
 * Clean 0%-text comic impact FX overlay (hitstop flash, radial speed lines, starburst, whip-pan streaks).
 */
export function drawComicImpactFX(ctx, fx = {}) {
  const { flash = 0, speedLines = 0, whipBlur = 0, burst = null } = fx;

  // Brief warm hitstop flash (<= 34% alpha so color contrast stays vivid)
  if (flash > 0.02) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 246, 208, ${(clamp(flash) * 0.34).toFixed(3)})`;
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
    ctx.restore();
  }

  // Radial comic speed lines around frame borders (clear of center subject)
  if (speedLines > 0.02) {
    ctx.save();
    ctx.globalAlpha = clamp(speedLines) * 0.65;
    ctx.strokeStyle = "#191220";
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const r0 = 172 + (i % 3) * 28;
      const r1 = 380;
      ctx.beginPath();
      ctx.moveTo(STAGE_W / 2 + Math.cos(a) * r0, STAGE_H * 0.56 + Math.sin(a) * r0);
      ctx.lineTo(STAGE_W / 2 + Math.cos(a) * r1, STAGE_H * 0.56 + Math.sin(a) * r1);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Horizontal whip-pan speed streaks
  if (whipBlur > 0.03) {
    ctx.save();
    ctx.globalAlpha = clamp(whipBlur) * 0.55;
    ctx.fillStyle = "#FFFDF5";
    for (let i = 0; i < 11; i++) {
      ctx.fillRect(0, 48 + i * 54, STAGE_W, 3 + (i % 3) * 2.2);
    }
    ctx.restore();
  }

  // Jagged comic starburst + concentric shockwave ring (0% text)
  if (burst && burst.p > 0 && burst.p < 1) {
    const { x = 0.5, y = 0.56, p, color = "#FFE855", ringCol = "#FF5244", scale = 1.0 } = burst;
    const cx = x * STAGE_W;
    const cy = y * STAGE_H;
    const sc = easeOutBack(clamp(p * 3.0)) * (1 - p * 0.25) * scale;
    ctx.save();
    ctx.globalAlpha = clamp(1 - p * 0.95);
    ctx.strokeStyle = ringCol;
    ctx.lineWidth = 4 * (1 - p);
    ctx.beginPath();
    ctx.arc(cx, cy, 20 + p * 75 * scale, 0, Math.PI * 2);
    ctx.stroke();

    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.fillStyle = color;
    ctx.strokeStyle = "#191220";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const r = i % 2 === 0 ? 44 : 20;
      if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
}

export function applyPaperGrainAndVignette(ctx, pats, vigAlpha = 0.15) {
  if (pats.grain) {
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = pats.grain;
    ctx.fillRect(0, 0, STAGE_W, STAGE_H);
    ctx.restore();
  }
  const vig = ctx.createRadialGradient(STAGE_W / 2, STAGE_H / 2, STAGE_W * 0.42, STAGE_W / 2, STAGE_H / 2, STAGE_H * 0.65);
  vig.addColorStop(0, "rgba(20, 12, 24, 0)");
  vig.addColorStop(1, `rgba(20, 12, 24, ${vigAlpha})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, STAGE_W, STAGE_H);
}
