// Lab Koby v2 — Canonical 1080x1920 2D TV-Toon Cel Rig, MarkKit + MotionKit Integration,
// Dark-Mode Sticker Rim, Textured Asymmetric Stage, C1-C4 Callouts & 12 Cross-Composited Transitions.
// Pure deterministic functions of explicit inputs & seek time `t`. Zero Math.random(), zero wall-clock state.

export const W = 1080;
export const H = 1920;

export const MarkKit = globalThis.MarkKit;
export const MotionKit = globalThis.MotionKit;

export const COLORS = {
  warmCard: "#FAF3E6",
  warmCounter: "#E6D2B5",
  darkCard: "#161229",
  ink: "#191624",
  kobyAmber: "#FFB82E",
  kobyShade: "#E89214",
  kobyBelly: "#FFE399",
  coralPulse: "#FF4D38",
  nerveCyan: "#2CE0C2",
  warmTeal: "#0D9480",
  skyCryo: "#38BDF8",
  acidLime: "#C8F53B",
  violetCell: "#A855F7",
  paperWhite: "#FFFDF7",
};

export const INK = COLORS.ink;
export const CAPTION_REGION = { x: 64, y: 1585, width: 952, height: 155 };

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const clamp01 = (v) => Math.max(0, Math.min(1, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const prog = (t, a, b) => clamp01((t - a) / (b - a));
export const easeOutExpo = (x) => (MotionKit ? MotionKit.ease("expo.out", x) : x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(x)));
export const easeInOutCubic = (x) => (MotionKit ? MotionKit.ease("power3.inOut", x) : clamp01(x));
export const easeInOutQuart = (x) => {
  const u = clamp01(x);
  return u < 0.5 ? 8 * u * u * u * u : 1 - Math.pow(-2 * u + 2, 4) / 2;
};
export const logZoom = (s0, s1, p) => (MotionKit ? MotionKit.logZoom(s0, s1, p) : s0 * Math.pow(s1 / s0, clamp01(p)));

export function springAt(dt, omega = 14, zeta = 0.72) {
  if (MotionKit) return MotionKit.springAt(dt, 0, { from: 0, to: 1, omega, zeta });
  if (dt <= 0) return 0;
  const wd = omega * Math.sqrt(Math.max(0.01, 1 - zeta * zeta));
  return 1 - Math.exp(-zeta * omega * dt) * (Math.cos(wd * dt) + ((zeta * omega) / wd) * Math.sin(wd * dt));
}

export function createLabCamera(opts = {}) {
  return MotionKit.createCamera2D({
    worldWidth: W,
    worldHeight: H,
    captionRegion: CAPTION_REGION,
    safeMargin: 60,
    ...opts,
  });
}

// ============================================================================
// PRE-BAKED DETERMINISTIC SURFACE TEXTURES (Paper Grain & Halftone Shading)
// ============================================================================
let _texCache = null;
export function getTextures(ctx) {
  if (_texCache) return _texCache;
  const makeGrain = (dark) => {
    const c = document.createElement("canvas");
    c.width = 160;
    c.height = 160;
    const g = c.getContext("2d");
    const img = g.createImageData(160, 160);
    let s = dark ? 54321 : 13579;
    const rnd = () => {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      return s / 4294967296;
    };
    for (let i = 0; i < img.data.length; i += 4) {
      const v = rnd();
      const hi = v > 0.51;
      img.data[i] = dark ? (hi ? 236 : 8) : hi ? 255 : 44;
      img.data[i + 1] = dark ? (hi ? 228 : 6) : hi ? 250 : 32;
      img.data[i + 2] = dark ? (hi ? 255 : 20) : hi ? 238 : 20;
      img.data[i + 3] = Math.floor(Math.abs(v - 0.5) * 30);
    }
    g.putImageData(img, 0, 0);
    g.strokeStyle = dark ? "rgba(255,255,255,0.03)" : "rgba(65,45,25,0.045)";
    g.lineWidth = 1.2;
    for (let k = 0; k < 26; k++) {
      const x = rnd() * 160;
      const y = rnd() * 160;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(x + (rnd() - 0.5) * 14, y + (rnd() - 0.5) * 14);
      g.stroke();
    }
    return c;
  };
  const makeDots = (col, alpha = 0.085, step = 16, rad = 2.8) => {
    const c = document.createElement("canvas");
    c.width = step * 2;
    c.height = step * 2;
    const g = c.getContext("2d");
    g.fillStyle = col;
    g.globalAlpha = alpha;
    [
      [step * 0.5, step * 0.5],
      [step * 1.5, step * 1.5],
    ].forEach(([x, y]) => {
      g.beginPath();
      g.arc(x, y, rad, 0, Math.PI * 2);
      g.fill();
    });
    return c;
  };
  const lg = makeGrain(false);
  const dg = makeGrain(true);
  const ad = makeDots("#9A5B25", 0.095, 16, 2.8);
  const cd = makeDots("#0284C7", 0.095, 16, 2.8);
  _texCache = {
    lightGrain: ctx.createPattern(lg, "repeat"),
    darkGrain: ctx.createPattern(dg, "repeat"),
    amberDots: ctx.createPattern(ad, "repeat"),
    cyanDots: ctx.createPattern(cd, "repeat"),
  };
  return _texCache;
}

export function rrPath(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function rr(ctx, x, y, w, h, r, fill, stroke, lw = 7) {
  rrPath(ctx, x, y, w, h, r);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = "round";
    ctx.stroke();
  }
}

export function polyPath(ctx, pts) {
  ctx.beginPath();
  pts.forEach((p, i) => (i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1])));
  ctx.closePath();
}

/** Draw part-anchored directional hatching inside a local polygon (zero viewport boiling). */
export function drawAnchoredHatch(ctx, polygon, opts = {}) {
  if (!MarkKit) return;
  const segs = MarkKit.buildAnchoredHatchLines(polygon, {
    spacing: opts.spacing || 10,
    angleDeg: opts.angleDeg !== undefined ? opts.angleDeg : -36,
    anchorX: opts.anchorX || 0,
    anchorY: opts.anchorY || 0,
    seed: opts.seed !== undefined ? opts.seed : 42,
    progress: opts.progress !== undefined ? opts.progress : 1,
  });
  ctx.save();
  ctx.strokeStyle = opts.color || "rgba(25, 22, 36, 0.16)";
  ctx.lineWidth = opts.lineWidth || 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i < segs.length; i++) {
    ctx.moveTo(segs[i][0][0], segs[i][0][1]);
    ctx.lineTo(segs[i][1][0], segs[i][1][1]);
  }
  ctx.stroke();
  ctx.restore();
}

/** Draw a tapered ink spline with optional arrowhead (self-drawing along centreline). */
export function drawTaperedSplineArrow(ctx, knots, opts = {}) {
  const p = opts.progress !== undefined ? clamp01(opts.progress) : 1;
  if (p <= 0.02 || !MotionKit || !MarkKit) return;
  const sp = MotionKit.createSpline(knots, { tension: opts.tension !== undefined ? opts.tension : 0.5 });
  const pts = sp.slice(0, p, opts.stepPx || 6);
  if (pts.length < 2) return;
  if (opts.outlineColor) {
    MarkKit.drawTaperedStroke(ctx, pts, {
      width: (opts.width || 9) + (opts.outlineExtra || 7),
      color: opts.outlineColor,
      taperStart: opts.taperStart !== undefined ? opts.taperStart : 0.2,
      taperEnd: opts.taperEnd !== undefined ? opts.taperEnd : 0.12,
      pressure: opts.pressure !== undefined ? opts.pressure : 0.25,
      wobble: opts.wobble !== undefined ? opts.wobble : 0.55,
      seed: opts.seed || 11,
    });
  }
  MarkKit.drawTaperedStroke(ctx, pts, {
    width: opts.width || 9,
    color: opts.color || COLORS.kobyAmber,
    taperStart: opts.taperStart !== undefined ? opts.taperStart : 0.2,
    taperEnd: opts.taperEnd !== undefined ? opts.taperEnd : 0.12,
    pressure: opts.pressure !== undefined ? opts.pressure : 0.25,
    wobble: opts.wobble !== undefined ? opts.wobble : 0.55,
    seed: opts.seed || 11,
  });
  if (opts.arrow !== false && p > 0.25) {
    const tip = pts[pts.length - 1];
    const prev = pts[Math.max(0, pts.length - 3)];
    const ang = Math.atan2(tip[1] - prev[1], tip[0] - prev[0]);
    const sz = opts.arrowSize || (opts.width || 9) * 2.5;
    ctx.save();
    ctx.translate(tip[0], tip[1]);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.lineTo(-sz, -sz * 0.62);
    ctx.lineTo(-sz * 0.72, 0);
    ctx.lineTo(-sz, sz * 0.62);
    ctx.closePath();
    if (opts.outlineColor) {
      ctx.strokeStyle = opts.outlineColor;
      ctx.lineWidth = 6.5;
      ctx.lineJoin = "round";
      ctx.stroke();
    }
    ctx.fillStyle = opts.color || COLORS.kobyAmber;
    ctx.fill();
    ctx.restore();
  }
}

/** Reusable #161229 Dark-Flip Stage with 0.45x parallax cross-grid, bokeh motes & local radial spotlight. */
export function drawDarkGridStage(ctx, camY = 0, opts = {}) {
  const {
    glowX = 540,
    glowY = 920,
    glowR = 580,
    glowRgba = "rgba(56, 189, 248, 0.22)",
    gridRgba = "rgba(56, 189, 248, 0.085)",
    moteCol = "rgba(255, 253, 247, 0.12)",
    t = 0,
    seed = 77,
  } = opts;

  ctx.fillStyle = COLORS.darkCard;
  ctx.fillRect(0, 0, W, H);

  // Subtle radial spotlight (no banding full-screen linear gradient)
  const g = ctx.createRadialGradient(glowX, glowY, 40, glowX, glowY, glowR);
  g.addColorStop(0, glowRgba);
  g.addColorStop(1, "rgba(22, 18, 41, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(glowX, glowY, glowR, 0, Math.PI * 2);
  ctx.fill();

  // 0.45x parallax micro cross-grid
  ctx.save();
  ctx.translate(0, (-camY * 0.45) % 120);
  ctx.strokeStyle = gridRgba;
  ctx.lineWidth = 2.2;
  for (let x = 90; x < W; x += 120) {
    for (let y = -240; y < H + 240; y += 120) {
      ctx.beginPath();
      ctx.moveTo(x - 9, y);
      ctx.lineTo(x + 9, y);
      ctx.moveTo(x, y - 9);
      ctx.lineTo(x, y + 9);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Deterministic ambient depth motes
  if (MotionKit) {
    const rnd = MotionKit.mulberry32(seed);
    ctx.save();
    ctx.fillStyle = moteCol;
    for (let i = 0; i < 16; i++) {
      const bx = 90 + rnd() * (W - 180);
      const by = 220 + rnd() * (H - 520);
      const br = 4 + rnd() * 9;
      const driftX = Math.sin(t * (0.7 + rnd() * 0.6) + i * 2.1) * 14;
      const driftY = Math.cos(t * (0.6 + rnd() * 0.5) + i * 1.4) * 12;
      ctx.beginPath();
      ctx.arc(bx + driftX, by + driftY, br, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

export function finishTexturedCardFrame(ctx, isDark, w = W, h = H) {
  const tex = getTextures(ctx);
  ctx.save();
  ctx.fillStyle = isDark ? tex.darkGrain : tex.lightGrain;
  ctx.fillRect(0, 0, w, h);

  const vg = ctx.createRadialGradient(w * 0.5, h * 0.48, w * 0.32, w * 0.5, h * 0.5, h * 0.62);
  vg.addColorStop(0, "rgba(0,0,0,0)");
  vg.addColorStop(1, isDark ? "rgba(4,3,12,0.28)" : "rgba(55,38,18,0.13)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, w, h);

  const inset = Math.round(w * 0.026);
  ctx.strokeStyle = isDark ? "rgba(250, 243, 230, 0.14)" : "rgba(25, 22, 36, 0.12)";
  ctx.lineWidth = Math.max(2, Math.round(w * 0.0038));
  rrPath(ctx, inset, inset, w - inset * 2, h - inset * 2, Math.round(w * 0.038));
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// 2-BONE ANALYTIC IK + PARAMETRIC KOBY MASCOT RIG (V2: DARK-MODE STICKER RIM)
// ============================================================================
export function solveIK(sx, sy, tx, ty, L1, L2, bendDir = 1) {
  if (MotionKit) {
    const res = MotionKit.solveIK2Bone([sx, sy], [tx, ty], L1, L2, bendDir);
    return {
      sx: res.root[0],
      sy: res.root[1],
      ex: res.joint[0],
      ey: res.joint[1],
      wx: res.end[0],
      wy: res.end[1],
    };
  }
  let dx = tx - sx;
  let dy = ty - sy;
  let d = Math.hypot(dx, dy) || 0.001;
  const maxR = (L1 + L2) * 0.99;
  if (d > maxR) {
    dx = (dx / d) * maxR;
    dy = (dy / d) * maxR;
    d = maxR;
  }
  const cosA = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
  const ang = Math.atan2(dy, dx) + bendDir * Math.acos(cosA);
  return { sx, sy, ex: sx + Math.cos(ang) * L1, ey: sy + Math.sin(ang) * L1, wx: sx + dx, wy: sy + dy };
}

export function drawKoby(ctx, x, y, scale, o = {}) {
  const {
    stretchY = 1,
    bend = 0,
    lookX = 0,
    lookY = 0,
    handL = [-72, 20],
    handR = [72, 20],
    handTypeL = "fist",
    handTypeR = "fist",
    legLiftL = 0,
    legLiftR = 0,
    antLagX = 0,
    antLagY = 0,
    bulb = COLORS.kobyAmber,
    eyes = "normal", // 'normal' | 'freeze' | 'dizzy' | 'wince' | 'skeptic' | 'sleepy' | 'wired' | 'eureka' | 'blink'
    mouth = "smile", // 'smile' | 'quiver' | 'open' | 'chatter' | 'jawdrop' | 'yawn' | 'sip'
    goggles = false,
    apron = false,
    tears = 0,
    shiver = 0,
    hideLegs = false,
    darkMode = false,
    stickerHalo = "rgba(255, 253, 247, 0.92)",
    t = 0,
  } = o;

  const tex = getTextures(ctx);
  const invV = 1 / Math.sqrt(clamp(stretchY, 0.62, 1.48));
  const jx = shiver ? Math.sin(t * 58) * shiver : 0;
  const jy = shiver ? Math.cos(t * 51) * (shiver * 0.6) : 0;

  ctx.save();
  ctx.translate(x + jx, y + jy);
  ctx.scale(scale, scale);

  const p0 = [0, 50];
  const p1 = [bend * 22, -4 * stretchY];
  const p2 = [bend * 44, -64 * stretchY];
  const spAt = (u) => {
    const iu = 1 - u;
    return [
      iu * iu * p0[0] + 2 * iu * u * p1[0] + u * u * p2[0],
      iu * iu * p0[1] + 2 * iu * u * p1[1] + u * u * p2[1],
    ];
  };
  const left = [];
  const right = [];
  for (let i = 0; i <= 20; i++) {
    const u = i / 20;
    const c = spAt(u);
    const hw = 54 * invV * Math.pow(Math.sin(u * Math.PI), 0.42) * (1 + 0.22 * Math.cos(u * Math.PI * 0.9));
    left.push([c[0] - hw, c[1]]);
    right.push([c[0] + hw, c[1]]);
  }
  const poly = left.concat(right.slice().reverse());
  const cr = spAt(0.96);
  const droop = eyes === "sleepy" ? 26 : Math.sin(t * 5.2) * 3.5 + antLagY;
  const sh = spAt(0.55);

  // Grounded AO Contact Shadow
  if (!hideLegs) {
    const liftH = Math.max(0, Math.min(legLiftL, legLiftR)) * 2.4;
    if (MotionKit) {
      MotionKit.drawContactShadow(ctx, bend * 10, 92, 62 * invV, 13, {
        height: liftH,
        maxHeight: 90,
        alpha: darkMode ? 0.5 : 0.28,
        rgb: darkMode ? "6, 4, 16" : "25, 22, 36",
      });
    } else {
      ctx.fillStyle = "rgba(25,22,36,0.22)";
      ctx.beginPath();
      ctx.ellipse(bend * 10, 92, 58 * invV, 12, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Dark-Mode Sticker Rim Pass (ensures 100% silhouette readability on #161229 cutaways!)
  if (darkMode) {
    ctx.save();
    ctx.strokeStyle = stickerHalo;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    // Sticker rim behind legs + boots
    if (!hideLegs) {
      [
        [-23 * invV, 84 - legLiftL, -1],
        [23 * invV, 84 - legLiftR, 1],
      ].forEach(([fx, fy, dir]) => {
        ctx.lineWidth = 17.5;
        ctx.beginPath();
        ctx.moveTo(dir * 21 * invV, 48);
        ctx.quadraticCurveTo(fx + dir * 4, (48 + fy) * 0.5, fx, fy);
        ctx.stroke();
        rr(ctx, fx - 17, fy - 8, 34, 20, 9, stickerHalo, null);
      });
    }

    // Sticker rim behind antennae stalks + bulbs
    [-1, 1].forEach((sd) => {
      const bx = cr[0] + sd * 17;
      const by = cr[1] + 4;
      const tx = bx + sd * 14 + antLagX;
      const ty = by - 38 + droop * (sd === 1 ? 1 : 0.85);
      ctx.lineWidth = 14.5;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx + sd * 18 + antLagX * 0.5, by - 20 + droop * 0.4, tx, ty);
      ctx.stroke();
      ctx.fillStyle = stickerHalo;
      ctx.beginPath();
      ctx.arc(tx, ty, 14.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sticker rim behind torso
    polyPath(ctx, poly);
    ctx.lineWidth = 15.5;
    ctx.stroke();
    ctx.restore();
  }

  // Legs + Coral Boots
  if (!hideLegs) {
    [
      [-23 * invV, 84 - legLiftL, -1],
      [23 * invV, 84 - legLiftR, 1],
    ].forEach(([fx, fy, dir]) => {
      ctx.strokeStyle = INK;
      ctx.lineWidth = 9.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(dir * 21 * invV, 48);
      ctx.quadraticCurveTo(fx + dir * 4, (48 + fy) * 0.5, fx, fy);
      ctx.stroke();
      if (darkMode) {
        ctx.strokeStyle = COLORS.kobyAmber;
        ctx.lineWidth = 4.2;
        ctx.stroke();
      }
      rr(ctx, fx - 14, fy - 5, 28, 14, 7, COLORS.coralPulse, INK, 4.5);
    });
  }

  // Spring-Delayed Follow-Through Neural Antennae
  [-1, 1].forEach((sd) => {
    const bx = cr[0] + sd * 17;
    const by = cr[1] + 4;
    const tx = bx + sd * 14 + antLagX;
    const ty = by - 38 + droop * (sd === 1 ? 1 : 0.85);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + sd * 18 + antLagX * 0.5, by - 20 + droop * 0.4, tx, ty);
    ctx.stroke();
    if (darkMode) {
      ctx.strokeStyle = COLORS.kobyAmber;
      ctx.lineWidth = 2.8;
      ctx.stroke();
    }
    ctx.fillStyle = bulb;
    ctx.strokeStyle = INK;
    ctx.beginPath();
    ctx.arc(tx, ty, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 4.2;
    ctx.stroke();
    // Crisp glossy highlight on antenna bulb
    ctx.fillStyle = "rgba(255,255,255,0.68)";
    ctx.beginPath();
    ctx.arc(tx - 3, ty - 3, 2.8, 0, Math.PI * 2);
    ctx.fill();
  });

  const drawArm = (sx, sy, target, handType, dir) => {
    const ik = solveIK(sx, sy, target[0], target[1], 38, 38, dir);
    if (darkMode) {
      ctx.strokeStyle = stickerHalo;
      ctx.lineWidth = 21.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(ik.sx, ik.sy);
      ctx.quadraticCurveTo(ik.ex, ik.ey, ik.wx, ik.wy);
      ctx.stroke();
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ik.sx, ik.sy);
    ctx.quadraticCurveTo(ik.ex, ik.ey, ik.wx, ik.wy);
    ctx.stroke();
    ctx.strokeStyle = COLORS.kobyAmber;
    ctx.lineWidth = 6.5;
    ctx.stroke();

    ctx.save();
    ctx.translate(ik.wx, ik.wy);
    ctx.rotate(Math.atan2(ik.wy - ik.ey, ik.wx - ik.ex));
    if (darkMode) {
      ctx.fillStyle = stickerHalo;
      ctx.beginPath();
      ctx.arc(2, 0, 14.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = COLORS.kobyAmber;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4.2;
    if (handType === "point") {
      rr(ctx, -7, -8, 16, 16, 7, COLORS.kobyAmber, INK, 3.8);
      rr(ctx, 4, -4, 18, 8, 4, COLORS.kobyAmber, INK, 3.5);
    } else if (handType === "open") {
      ctx.beginPath();
      ctx.arc(2, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      [-0.45, 0, 0.45].forEach((fa) => {
        ctx.save();
        ctx.rotate(fa);
        rr(ctx, 6, -3, 11, 6, 3, COLORS.kobyAmber, INK, 2.8);
        ctx.restore();
      });
    } else {
      ctx.beginPath();
      ctx.arc(2, 0, 10.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  };

  if (lookX >= 0) drawArm(sh[0] - 44 * invV, sh[1], handL, handTypeL, -1);
  else drawArm(sh[0] + 44 * invV, sh[1], handR, handTypeR, 1);

  // Body Fill + Cel Shade + Part-Anchored Hatching + Halftone + Rim Light
  polyPath(ctx, poly);
  ctx.fillStyle = COLORS.kobyAmber;
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = COLORS.kobyShade;
  ctx.beginPath();
  ctx.ellipse(-12, 44, 72 * invV, 36, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = tex.amberDots;
  ctx.fillRect(-70, 12, 140, 58);

  // Part-anchored comic hatching along lower-left shadow curve (zero boiling)
  drawAnchoredHatch(
    ctx,
    [
      [-65, 16],
      [-10, 26],
      [-12, 62],
      [-65, 58],
    ],
    { spacing: 8.5, angleDeg: -38, color: "rgba(154, 91, 37, 0.24)", lineWidth: 1.7, seed: 307 }
  );

  ctx.fillStyle = COLORS.kobyBelly;
  ctx.beginPath();
  ctx.ellipse(lookX * 10, 26, 30 * invV, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  if (apron) {
    rr(ctx, -36, 8, 72, 50, 10, COLORS.paperWhite, INK, 3.5);
    rr(ctx, -19, 23, 38, 19, 6, "#E2E8F0", INK, 2.5);
  }
  ctx.strokeStyle = "#FFFBEB";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 5; i <= 15; i++) {
    i === 5 ? ctx.moveTo(right[i][0] - 5, right[i][1]) : ctx.lineTo(right[i][0] - 5, right[i][1]);
  }
  ctx.stroke();
  ctx.restore();

  polyPath(ctx, poly);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.8;
  ctx.lineJoin = "round";
  ctx.stroke();

  // 2.5D Surface-Projected Face
  const fc = spAt(0.66);
  const fx = fc[0] + lookX * 16;
  const fy = fc[1] + lookY * 10;
  const scL = lookX > 0 ? lerp(1, 0.85, lookX) : 1;
  const scR = lookX < 0 ? lerp(1, 0.85, -lookX) : 1;

  ctx.fillStyle = "rgba(255, 77, 56, 0.55)";
  ctx.beginPath();
  ctx.ellipse(fx - 32 * scL, fy + 11, 9 * scL, 5.5, 0, 0, Math.PI * 2);
  ctx.ellipse(fx + 32 * scR, fy + 11, 9 * scR, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();

  if (goggles) {
    rr(ctx, fx - 44, fy - 19, 88, 28, 12, COLORS.skyCryo, INK, 4.2);
    rr(ctx, fx - 38, fy - 14, 32, 18, 8, "#E0F2FE", INK, 3);
    rr(ctx, fx + 6, fy - 14, 32, 18, 8, "#E0F2FE", INK, 3);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(fx - 20, fy - 5, 4.5, 0, Math.PI * 2);
    ctx.arc(fx + 20, fy - 5, 4.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    [
      [-19 * scL, scL, 0],
      [19 * scR, scR, 1],
    ].forEach(([ox, sc, idx]) => {
      const ex = fx + ox;
      const ey = fy - 5;
      ctx.save();
      ctx.translate(ex, ey);
      ctx.scale(sc, 1);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 3.8;
      ctx.lineCap = "round";

      if (eyes === "blink") {
        ctx.beginPath();
        ctx.moveTo(-11, 0);
        ctx.quadraticCurveTo(0, 4, 11, 0);
        ctx.stroke();
      } else if (eyes === "wince") {
        if (idx === 0) {
          ctx.beginPath();
          ctx.moveTo(-10, -7);
          ctx.lineTo(8, 0);
          ctx.lineTo(-10, 7);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.moveTo(10, -7);
          ctx.lineTo(-8, 0);
          ctx.lineTo(10, 7);
          ctx.stroke();
        }
      } else if (eyes === "dizzy") {
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        for (let a = 0; a < Math.PI * 3.5; a += 0.35) {
          const sr = 1.2 + a * 0.85;
          const ang = a + t * 8 * (idx === 0 ? -1 : 1);
          a === 0 ? ctx.moveTo(Math.cos(ang) * sr, Math.sin(ang) * sr) : ctx.lineTo(Math.cos(ang) * sr, Math.sin(ang) * sr);
        }
        ctx.stroke();
      } else if (eyes === "eureka") {
        ctx.fillStyle = INK;
        ctx.beginPath();
        ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(-3, -3.5, 4.2, 0, Math.PI * 2);
        ctx.arc(3.5, 3, 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const r = eyes === "freeze" ? (idx === 0 ? 15.5 : 11) : eyes === "wired" ? 14.5 : 12;
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = INK;
        const pr = eyes === "freeze" || eyes === "wired" ? 3.2 : 5;
        ctx.beginPath();
        ctx.arc(lookX * 3, lookY * 2, pr, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.arc(lookX * 3 - 2, lookY * 2 - 2, 2, 0, Math.PI * 2);
        ctx.fill();
        if (eyes === "sleepy" || (eyes === "skeptic" && idx === 0)) {
          ctx.fillStyle = COLORS.kobyAmber;
          ctx.beginPath();
          ctx.arc(0, 0, r, Math.PI * 0.95, Math.PI * 0.05);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      }

      if (tears > 0) {
        ctx.fillStyle = COLORS.skyCryo;
        ctx.beginPath();
        ctx.ellipse(0, 9.5, 10.5, 5.5 + Math.sin(t * 14 + idx) * 1.5, 0, 0, Math.PI * 2);
        ctx.fill();
        const dropY = (t * 58 + idx * 18) % 34;
        ctx.beginPath();
        ctx.ellipse(idx === 0 ? -6 : 6, 14 + dropY, 4.2, 6.8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  // Mouths
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3.8;
  ctx.lineCap = "round";
  if (mouth === "quiver") {
    ctx.beginPath();
    ctx.moveTo(fx - 14, fy + 16);
    ctx.quadraticCurveTo(fx - 5, fy + 10, fx + 2, fy + 16);
    ctx.quadraticCurveTo(fx + 9, fy + 22, fx + 15, fy + 15);
    ctx.stroke();
  } else if (mouth === "chatter") {
    rr(ctx, fx - 20, fy + 10, 40, 16, 7, "#FFFFFF", INK, 3.4);
    ctx.beginPath();
    ctx.moveTo(fx - 18, fy + 18);
    ctx.lineTo(fx + 18, fy + 18);
    ctx.stroke();
  } else if (mouth === "jawdrop") {
    rr(ctx, fx - 14, fy + 8, 28, 30, 12, INK, INK, 2);
    ctx.fillStyle = COLORS.coralPulse;
    ctx.beginPath();
    ctx.ellipse(fx, fy + 29, 9, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (mouth === "open") {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(fx, fy + 12, 14.5, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = COLORS.coralPulse;
    ctx.beginPath();
    ctx.arc(fx, fy + 18, 8.5, 0, Math.PI);
    ctx.fill();
  } else if (mouth === "yawn" || mouth === "sip") {
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(fx, fy + 16, mouth === "sip" ? 5.5 : 9, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(fx, fy + 11, 11.5, 0.14 * Math.PI, 0.86 * Math.PI);
    ctx.stroke();
  }

  if (lookX >= 0) drawArm(sh[0] + 44 * invV, sh[1], handR, handTypeR, 1);
  else drawArm(sh[0] - 44 * invV, sh[1], handL, handTypeL, -1);

  ctx.restore();
}

// ============================================================================
// ASYMMETRIC DISPLAY HEADERS & CENTERED KINETIC CAPTIONS (V2 CLEARANCE FIX)
// ============================================================================
export function drawAsymHeader(ctx, align, x, y, kicker, line1, line2, accentCol, isDark, alpha = 1) {
  if (alpha <= 0.01) return;
  // Auto-guard bright cyan text on warm #FAF3E6 card so contrast stays razor-sharp
  const textAccent = !isDark && accentCol.toLowerCase() === COLORS.nerveCyan.toLowerCase() ? COLORS.warmTeal : accentCol;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.textAlign = align;

  const barX = align === "left" ? x - 28 : x + 18;
  rr(ctx, barX, y - 8, 10, kicker ? 174 : 136, 5, accentCol, null);

  let curY = y;
  if (kicker) {
    ctx.fillStyle = textAccent;
    ctx.font = '800 22px "Plus Jakarta Sans"';
    ctx.fillText(kicker.toUpperCase(), x, curY + 18);
    curY += 38;
  }

  ctx.fillStyle = isDark ? COLORS.warmCard : INK;
  ctx.font = '800 62px "Bricolage Grotesque"';
  ctx.fillText(line1, x, curY + 52);

  ctx.fillStyle = textAccent;
  ctx.fillText(line2, x, curY + 120);
  ctx.restore();
}

export function drawAsymCaption(ctx, words, activeIdx, isDark, y = 1610, wordPop = 1, pinnedIndices = null) {
  if (!words || !words.length) return;
  ctx.save();
  ctx.font = '800 38px "Plus Jakarta Sans"';
  // Reserve extra breathing room around active/pinned highlight pills so 1.14x pop NEVER kisses neighbours
  const ws = words.map((w) => ctx.measureText(w).width);
  const padFor = (i) => (i === activeIdx || (pinnedIndices && pinnedIndices.has(i)) ? 14 : 0);
  const slotWidths = ws.map((w, i) => w + padFor(i) * 2);
  let gap = 20;
  let tot = slotWidths.reduce((a, b) => a + b, 0) + gap * Math.max(0, words.length - 1);
  if (tot > 884 && words.length > 1) {
    gap = Math.max(12, Math.floor((884 - slotWidths.reduce((a, b) => a + b, 0)) / (words.length - 1)));
    tot = slotWidths.reduce((a, b) => a + b, 0) + gap * (words.length - 1);
  }

  const bw = Math.min(952, tot + 68);
  const bh = 92;
  const bx = Math.round((W - bw) / 2);
  rr(ctx, bx + 8, y + 9, bw, bh, 24, isDark ? "rgba(0,0,0,0.52)" : "rgba(25,22,36,0.25)", null);
  rr(ctx, bx, y, bw, bh, 24, isDark ? COLORS.paperWhite : INK, INK, 6);

  ctx.textBaseline = "middle";
  let cx = Math.round((W - tot) / 2);
  words.forEach((w, i) => {
    const isActive = i === activeIdx;
    const isPinned = pinnedIndices && pinnedIndices.has(i);
    const pad = padFor(i);
    if (isActive || isPinned) {
      ctx.save();
      const midX = cx + pad + ws[i] / 2;
      const midY = y + 46;
      const clampedPop = Math.min(1.14, isActive ? wordPop : 1);
      ctx.translate(midX, midY);
      ctx.scale(clampedPop, clampedPop);
      rr(ctx, -ws[i] / 2 - 10, -29, ws[i] + 20, 58, 14, COLORS.kobyAmber, INK, 4.5);
      ctx.fillStyle = INK;
      ctx.textAlign = "center";
      ctx.fillText(w, 0, 1);
      ctx.restore();
    } else {
      ctx.fillStyle = isDark ? INK : COLORS.warmCard;
      ctx.textAlign = "left";
      ctx.fillText(w, cx, y + 47);
    }
    cx += slotWidths[i] + gap;
  });
  ctx.restore();
}

export function drawClosingHandle(ctx, handle, isDark, alpha = 1, y = 1726) {
  if (!handle || alpha <= 0.01) return;
  const label = handle.startsWith("@") ? handle : `@${handle}`;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha) * 0.88;
  ctx.font = '800 24px "Plus Jakarta Sans"';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = isDark ? COLORS.warmCard : INK;
  ctx.fillText(label, W / 2, y);
  ctx.restore();
}

export function buildCaptionGroups(wordList, maxWords = 5, maxChars = 28) {
  const groups = [];
  for (let i = 0; i < wordList.length; ) {
    let n = 1;
    while (
      n < maxWords &&
      i + n < wordList.length &&
      wordList.slice(i, i + n + 1).reduce((s, w) => s + w.word.length, 0) <= maxChars &&
      !/[.!?]$/.test(wordList[i + n - 1].word)
    ) {
      n++;
    }
    groups.push(wordList.slice(i, i + n));
    i += n;
  }
  return groups;
}

export function drawTimedCaptionAt(ctx, groups, t, isDark, y = 1610, opts = null) {
  const gIdx = groups.findLastIndex((grp) => grp[0].start <= t + 0.06);
  if (gIdx < 0) return;
  const g = groups[gIdx];
  if (!g || t > g[g.length - 1].end + 0.35) return;
  const active = Math.max(0, g.findLastIndex((w) => w.start <= t + 0.06));
  const dt = Math.max(0, t - g[active].start);
  const pop = 1 + 0.14 * Math.exp(-dt * 18) * Math.cos(dt * 28);

  let pinned = null;
  let handleAlpha = 0;
  const pinBrand = !opts || opts.pinBrandPhrase !== false;
  if (pinBrand && gIdx === groups.length - 1) {
    const clean = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    for (let i = 0; i < g.length - 1; i++) {
      if (clean(g[i].word) === "lab" && clean(g[i + 1].word) === "koby" && g[i].start <= t + 0.06) {
        pinned = new Set([i]);
        if (g[i + 1].start <= t + 0.06) pinned.add(i + 1);
        handleAlpha = clamp01((t - g[i].start) / 0.35);
        break;
      }
    }
  }

  drawAsymCaption(ctx, g.map((x) => x.word), active, isDark, y, pop, pinned);
  if (opts && opts.closingHandle && handleAlpha > 0.01) {
    drawClosingHandle(ctx, opts.closingHandle, isDark, handleAlpha, y + 116);
  }
}

// ============================================================================
// CARTOON / ANIME IMPACT EFFECTS KIT (LAYERED BACK/FRONT STARBURST + SHAKE)
// ============================================================================

export function getCameraImpact(t, hits) {
  let dx = 0;
  let dy = 0;
  let zoom = 1;
  let rot = 0;
  for (let i = 0; i < hits.length; i++) {
    const h = hits[i];
    const dt = t - h.t;
    if (dt >= 0 && dt < 0.42) {
      const decay = Math.exp(-dt * 18);
      const amp = (h.amp !== undefined ? h.amp : 18) * decay;
      dx += Math.sin(dt * 95 + i * 1.7) * amp;
      dy += Math.cos(dt * 83 + i * 2.3) * amp * 0.78;
      zoom += (h.zoom !== undefined ? h.zoom : 0.048) * Math.exp(-dt * 14);
      rot += (h.rot !== undefined ? h.rot : 0.008) * Math.sin(dt * 72 + i) * decay;
    }
  }
  return { dx, dy, zoom, rot };
}

/**
 * Layered comic impact burst. Pass `layer: 'back'` behind Koby/hero props so hits never obscure faces,
 * and `layer: 'front'` for crisp shockwave rings & splatter sparks on top!
 */
export function drawImpactStarburst(ctx, x, y, dt, opts = {}) {
  const dur = opts.dur || 0.42;
  if (dt < 0 || dt > dur) return;
  const p = dt / dur;
  const outerCol = opts.color || COLORS.coralPulse;
  const innerCol = opts.innerColor || COLORS.kobyAmber;
  const maxR = opts.radius || 210;
  const layer = opts.layer || "both"; // 'both' | 'back' | 'front'

  ctx.save();
  ctx.translate(x, y);

  // Back Layer: 12-Point Jagged Comic Hit-Burst
  if (layer === "both" || layer === "back") {
    if (p < 0.62) {
      const spP = p / 0.62;
      const sc = spP < 0.24 ? lerp(0.55, 1.12, easeOutExpo(spP / 0.24)) : lerp(1.12, 0.12, (spP - 0.24) / 0.76);
      ctx.save();
      ctx.scale(sc, sc);
      ctx.rotate(dt * 4.2);
      const spikes = 12;
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const ang = (i / (spikes * 2)) * Math.PI * 2;
        const r = i % 2 === 0 ? maxR * (i % 4 === 0 ? 1.05 : 0.84) : maxR * 0.34;
        i === 0 ? ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r) : ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      ctx.closePath();
      ctx.fillStyle = outerCol;
      ctx.fill();
      ctx.lineWidth = 7;
      ctx.strokeStyle = INK;
      ctx.lineJoin = "round";
      ctx.stroke();

      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const ang = (i / (spikes * 2)) * Math.PI * 2 + 0.12;
        const r = i % 2 === 0 ? maxR * 0.56 : maxR * 0.2;
        i === 0 ? ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r) : ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      ctx.closePath();
      ctx.fillStyle = p < 0.14 ? "#FFFFFF" : innerCol;
      ctx.fill();
      ctx.restore();
    }
  }

  // Front Layer: Concentric Shockwave Ring + Ballistic Splatter Sparks
  if (layer === "both" || layer === "front") {
    const ringR = lerp(34, maxR * 1.35, easeOutExpo(p));
    ctx.save();
    ctx.globalAlpha = clamp01(1 - p * 1.05);
    ctx.strokeStyle = opts.ringColor || COLORS.paperWhite;
    ctx.lineWidth = Math.max(2, (1 - p) * 16);
    ctx.beginPath();
    ctx.arc(0, 0, ringR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    const nDrops = 9;
    for (let k = 0; k < nDrops; k++) {
      const ang = (k / nDrops) * Math.PI * 2 + 0.35;
      const dist = lerp(32, maxR * 1.45, easeOutExpo(p));
      const dr = Math.max(2.5, (1 - p) * 13);
      const px = Math.cos(ang) * dist;
      const py = Math.sin(ang) * dist + p * p * 42;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.fillStyle = k % 2 === 0 ? innerCol : outerCol;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, dr * 1.45, dr * 0.75, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  ctx.restore();
}

export function drawActionSpeedLines(ctx, focusX, focusY, alpha, col = COLORS.paperWhite, t = 0) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.fillStyle = col;
  const count = 30;
  const stepPhase = Math.floor(t * 18);
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2 + (stepPhase % 3) * 0.04;
    const outerDist = 1180;
    const innerDist = 370 + ((i * 73 + stepPhase * 29) % 190);
    const halfSpread = 0.018 + (i % 3) * 0.007;
    const x1 = focusX + Math.cos(ang - halfSpread) * outerDist;
    const y1 = focusY + Math.sin(ang - halfSpread) * outerDist;
    const x2 = focusX + Math.cos(ang + halfSpread) * outerDist;
    const y2 = focusY + Math.sin(ang + halfSpread) * outerDist;
    const tipX = focusX + Math.cos(ang) * innerDist;
    const tipY = focusY + Math.sin(ang) * innerDist;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(tipX, tipY);
    ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();
}

export function drawElectricStingSpikes(ctx, cx, cy, baseR, alpha, col = COLORS.coralPulse, t = 0) {
  if (alpha <= 0.02) return;
  ctx.save();
  ctx.globalAlpha = clamp01(alpha);
  ctx.translate(cx, cy);
  const bolts = 7;
  for (let i = 0; i < bolts; i++) {
    const ang = -Math.PI * 0.9 + (i / (bolts - 1)) * Math.PI * 1.15;
    const pulse = Math.sin(t * 26 + i * 1.9) * 18;
    const r0 = baseR;
    const r1 = baseR + 48 + pulse;
    const r2 = baseR + 96 + pulse * 1.3;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 11;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * r0, Math.sin(ang) * r0);
    ctx.lineTo(Math.cos(ang + 0.08) * r1, Math.sin(ang + 0.08) * r1);
    ctx.lineTo(Math.cos(ang - 0.05) * r2, Math.sin(ang - 0.05) * r2);
    ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = 5.5;
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================================
// CARTOON ASYMMETRIC CALLOUT CARDS (C1 - C4, V2: OVERSIZE/SLIDE SETTLE, 27PX BODY)
// ============================================================================

/**
 * Oversize-and-edge-slide entrance (NEVER scale(0)!).
 * enterP in [0..1] over 0.34-0.42s settles from 1.12x -> 1.0x with a 42px edge slide on expo.out.
 */
function _applyCalloutEntrance(ctx, x, y, opts, anchorW = 460, anchorH = 190) {
  const hasEnterP = opts.enterP !== undefined;
  const p = hasEnterP ? clamp01(opts.enterP) : opts.pop !== undefined ? clamp01(opts.pop) : 1;
  if (p <= 0.01) return false;
  const eased = easeOutExpo(p);
  const alpha = clamp01(p / 0.32);
  const slideDir = opts.slideDir !== undefined ? opts.slideDir : -1; // -1 from left, +1 from right
  const slideX = (1 - eased) * 44 * slideDir;
  const scale = lerp(1.12, 1.0, eased) * (opts.scale || 1);
  ctx.globalAlpha *= alpha;
  ctx.translate(x + slideX + anchorW * 0.5, y + anchorH * 0.5);
  ctx.scale(scale, scale);
  ctx.translate(-anchorW * 0.5, -anchorH * 0.5);
  return true;
}

// C1: Asymmetric Cut-Corner Paper Slab + Protruding Badge + Pointer Wedge
export function drawCalloutC1(ctx, x, y, title, line1, line2, opts = {}) {
  const {
    shadowCol = COLORS.acidLime,
    badgeCol = COLORS.kobyAmber,
    accentTextCol = "#C2410C",
    pointerSide = "right",
    iconFn = null,
  } = opts;
  const tex = getTextures(ctx);
  ctx.save();
  ctx.font = '800 34px "Bricolage Grotesque"';
  const tw = ctx.measureText(title).width;
  ctx.font = '700 27px "Plus Jakarta Sans"';
  const bw = Math.max(tw, ctx.measureText(line1).width, line2 ? ctx.measureText(line2).width : 0);
  const w = Math.max(480, Math.ceil(bw + 92));
  const h = line2 ? 214 : 172;

  if (!_applyCalloutEntrance(ctx, x, y, opts, w, h)) {
    ctx.restore();
    return;
  }
  ctx.rotate(-0.02);

  const slab = [
    [0, 10],
    [w - 42, 0],
    [w, 42],
    [w - 10, h - 8],
    [12, h],
  ];

  ctx.save();
  ctx.translate(12, 14);
  polyPath(ctx, slab);
  ctx.fillStyle = shadowCol;
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = INK;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();

  polyPath(ctx, slab);
  ctx.fillStyle = COLORS.paperWhite;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = tex.amberDots;
  ctx.fillRect(0, h - 84, w, 92);
  ctx.fillStyle = tex.lightGrain;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = COLORS.coralPulse;
  ctx.beginPath();
  ctx.moveTo(w - 68, 0);
  ctx.lineTo(w, 0);
  ctx.lineTo(w, 68);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  polyPath(ctx, slab);
  ctx.lineWidth = 7.5;
  ctx.strokeStyle = INK;
  ctx.lineJoin = "round";
  ctx.stroke();

  // Protruding Icon Badge
  ctx.save();
  ctx.translate(44, -6);
  ctx.fillStyle = badgeCol;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.arc(0, 0, 36, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (iconFn) iconFn(ctx);
  else {
    ctx.fillStyle = COLORS.violetCell;
    ctx.beginPath();
    ctx.arc(-4, 4, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = COLORS.acidLime;
    ctx.beginPath();
    ctx.arc(12, -10, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();

  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = '800 34px "Bricolage Grotesque"';
  ctx.fillText(title, 34, 88);
  ctx.fillStyle = "#334155";
  ctx.font = '700 27px "Plus Jakarta Sans"';
  ctx.fillText(line1, 34, 134);
  if (line2) {
    ctx.fillStyle = accentTextCol;
    ctx.fillText(line2, 34, 174);
  }

  if (pointerSide === "right") {
    ctx.beginPath();
    ctx.moveTo(w - 6, 84);
    ctx.lineTo(w + 56, 98);
    ctx.lineTo(w - 8, 126);
    ctx.closePath();
    ctx.fillStyle = COLORS.paperWhite;
    ctx.fill();
    ctx.lineWidth = 7;
    ctx.strokeStyle = INK;
    ctx.stroke();
    ctx.fillRect(w - 14, 88, 14, 34);
  }
  ctx.restore();
}

// C2: Stepped Two-Block Ticket (FIXED blank pill bug + 27px phone-legible body!)
export function drawCalloutC2(ctx, x, y, stepNum, stepTag, title, line1, line2, opts = {}) {
  const { stubCol = COLORS.nerveCyan, accentCol = "#0369A1" } = opts;
  const tex = getTextures(ctx);
  ctx.save();

  ctx.font = '800 33px "Bricolage Grotesque"';
  const tw = ctx.measureText(title).width;
  ctx.font = '700 27px "Plus Jakarta Sans"';
  const bw = Math.max(tw, ctx.measureText(line1).width, line2 ? ctx.measureText(line2).width : 0);
  const rightW = Math.max(396, Math.ceil(bw + 82));

  if (!_applyCalloutEntrance(ctx, x, y, opts, 118 + rightW, 200)) {
    ctx.restore();
    return;
  }

  rr(ctx, 118 + 10, 22 + 12, rightW, 184, 22, "#0B0914", null);
  rr(ctx, 118, 22, rightW, 184, 22, COLORS.warmCard, INK, 7.5);
  ctx.save();
  rrPath(ctx, 118, 22, rightW, 184, 22);
  ctx.clip();
  ctx.fillStyle = tex.cyanDots;
  ctx.fillRect(118, 122, rightW, 86);
  ctx.fillStyle = tex.lightGrain;
  ctx.fillRect(118, 22, rightW, 184);
  ctx.restore();
  rr(ctx, 118, 22, rightW, 184, 22, null, INK, 7.5);

  // Taller Left Stepped Stub
  rr(ctx, 0, -6, 138, 192, 24, stubCol, INK, 7.5);
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.font = '800 20px "Plus Jakarta Sans"';
  ctx.fillText("TAHAP", 69, 38);
  ctx.font = '800 64px "Bricolage Grotesque"';
  ctx.fillText(stepNum, 69, 108);

  // White capsule tag pill — explicitly reset fillStyle = INK before drawing stepTag!
  rr(ctx, 20, 126, 98, 38, 999, COLORS.paperWhite, INK, 4.5);
  ctx.fillStyle = INK;
  ctx.font = '800 19px "Plus Jakarta Sans"';
  ctx.fillText(stepTag, 69, 152);

  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = '800 33px "Bricolage Grotesque"';
  ctx.fillText(title, 156, 82);
  ctx.fillStyle = "#334155";
  ctx.font = '700 27px "Plus Jakarta Sans"';
  ctx.fillText(line1, 156, 128);
  if (line2) {
    ctx.fillStyle = accentCol;
    ctx.fillText(line2, 156, 168);
  }
  ctx.restore();
}

// C3: Tilted Trapezoid Zine Note + Marker Highlight (27px phone-legible body!)
export function drawCalloutC3(ctx, x, y, title, line1, line2, opts = {}) {
  const { markerCol = "#FFE066", pinCol = COLORS.coralPulse } = opts;
  const tex = getTextures(ctx);
  ctx.save();

  ctx.font = '800 34px "Bricolage Grotesque"';
  const tw = ctx.measureText(title).width;
  ctx.font = '700 27px "Plus Jakarta Sans"';
  const bw = Math.max(tw, ctx.measureText(line1).width, line2 ? ctx.measureText(line2).width : 0);
  const cardW = Math.max(484, Math.ceil(bw + 92));
  const cardH = line2 ? 206 : 168;

  if (!_applyCalloutEntrance(ctx, x, y, opts, cardW, cardH)) {
    ctx.restore();
    return;
  }

  const trap = [
    [0, 12],
    [cardW, 0],
    [cardW - 20, cardH],
    [18, cardH - 10],
  ];
  ctx.save();
  ctx.translate(10, 13);
  polyPath(ctx, trap);
  ctx.fillStyle = INK;
  ctx.fill();
  ctx.restore();

  polyPath(ctx, trap);
  ctx.fillStyle = COLORS.paperWhite;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = tex.amberDots;
  ctx.fillRect(0, 0, cardW, 56);
  ctx.fillStyle = tex.lightGrain;
  ctx.fillRect(0, 0, cardW, cardH);
  ctx.fillStyle = markerCol;
  polyPath(ctx, [
    [24, 38],
    [cardW - 56, 30],
    [cardW - 66, 90],
    [18, 96],
  ]);
  ctx.fill();
  ctx.restore();

  polyPath(ctx, trap);
  ctx.lineWidth = 7.5;
  ctx.strokeStyle = INK;
  ctx.lineJoin = "round";
  ctx.stroke();

  ctx.fillStyle = pinCol;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(cardW - 44, 24, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = '800 34px "Bricolage Grotesque"';
  ctx.fillText(title, 34, 78);
  ctx.fillStyle = "#334155";
  ctx.font = '700 27px "Plus Jakarta Sans"';
  ctx.fillText(line1, 34, 132);
  if (line2) ctx.fillText(line2, 34, 170);
  ctx.restore();
}

// C4: Borderless Skewed Ribbon Slab + Self-Drawing Tapered Curved Arrow
export function drawCalloutC4(ctx, x, y, title, subline, opts = {}) {
  const { slabCol = COLORS.acidLime, arrowDir = 1, arrowProgress = 1 } = opts;
  ctx.save();

  ctx.font = '800 35px "Bricolage Grotesque"';
  const w1 = Math.max(420, Math.ceil(ctx.measureText(title).width + 68));
  ctx.font = '800 25px "Plus Jakarta Sans"';
  const w2 = Math.max(380, Math.ceil(ctx.measureText(subline).width + 72));

  if (!_applyCalloutEntrance(ctx, x, y, opts, Math.max(w1, w2 + 30), 146)) {
    ctx.restore();
    return;
  }

  const rib1 = [
    [10, 0],
    [10 + w1, -12],
    [w1 - 4, 72],
    [-6, 82],
  ];
  ctx.save();
  ctx.translate(9, 9);
  polyPath(ctx, rib1);
  ctx.fillStyle = "#090712";
  ctx.fill();
  ctx.restore();

  polyPath(ctx, rib1);
  ctx.fillStyle = slabCol;
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = INK;
  ctx.stroke();

  ctx.fillStyle = INK;
  ctx.font = '800 35px "Bricolage Grotesque"';
  ctx.textAlign = "left";
  ctx.fillText(title, 24, 51);

  const rib2 = [
    [28, 74],
    [28 + w2, 68],
    [18 + w2, 140],
    [18, 146],
  ];
  polyPath(ctx, rib2);
  ctx.fillStyle = COLORS.paperWhite;
  ctx.fill();
  ctx.lineWidth = 6.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '800 25px "Plus Jakarta Sans"';
  ctx.fillText(subline, 44, 117);

  if (arrowDir !== 0) {
    const ax0 = 38 + w2;
    drawTaperedSplineArrow(
      ctx,
      [
        [ax0, 108],
        [ax0 + 46, 128],
        [ax0 + 88, 106],
        [ax0 + 114, 76],
      ],
      {
        progress: arrowProgress,
        width: 10,
        color: COLORS.kobyAmber,
        outlineColor: INK,
        outlineExtra: 7,
        seed: 44,
      }
    );
  }
  ctx.restore();
}

// ============================================================================
// CANONICAL ZERO-BLANK-FRAME CROSS-COMPOSITED TRANSITION ENGINE (T01 - T12)
// ============================================================================
export function renderTransition(ctx, id, prevFn, nextFn, rawP, opts = {}) {
  const p = clamp01(rawP);
  const fx = opts.focusX !== undefined ? opts.focusX : W * 0.5;
  const fy = opts.focusY !== undefined ? opts.focusY : H * 0.5;
  const accent = opts.accent || COLORS.kobyAmber;

  if (id === "T01") {
    // Opaque Logarithmic Circular Portal Zoom-In (zero rectangular card-in-card edges!)
    const ep = easeInOutQuart(p);
    const z = logZoom(1.0, opts.maxZoom || 18.0, ep);
    ctx.save();
    ctx.translate(fx, fy);
    ctx.scale(z, z);
    ctx.translate(-fx, -fy);
    prevFn(ctx);
    ctx.restore();

    if (ep > 0.24) {
      const sub = easeOutExpo(prog(ep, 0.24, 1.0));
      const rad = lerp(24, 1680, sub);
      ctx.save();
      ctx.beginPath();
      ctx.arc(fx, fy, rad, 0, Math.PI * 2);
      ctx.clip();
      nextFn(ctx);
      ctx.restore();
      if (sub < 0.96) {
        ctx.strokeStyle = accent;
        ctx.lineWidth = 14 * (1 - sub * 0.5);
        ctx.beginPath();
        ctx.arc(fx, fy, rad, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
    return;
  }

  if (id === "T02") {
    // Logarithmic Pull-Back Context Reveal
    const ep = easeInOutCubic(p);
    nextFn(ctx);
    if (ep < 0.92) {
      const s = logZoom(1.0, 0.28, ep);
      const rad = lerp(1620, 12, ep);
      ctx.save();
      ctx.beginPath();
      ctx.arc(fx, fy, rad, 0, Math.PI * 2);
      ctx.clip();
      ctx.translate(fx, fy);
      ctx.scale(s, s);
      ctx.translate(-fx, -fy);
      prevFn(ctx);
      ctx.restore();
    }
    return;
  }

  if (id === "T03" || id === "T09") {
    // X-Ray Lens Expand (T03) / Focal Cartoon Iris Splash Expand (T09)
    const ep = easeInOutCubic(p);
    prevFn(ctx);
    const rad = lerp(opts.startR || 36, 1780, ep);
    ctx.save();
    ctx.beginPath();
    ctx.arc(fx, fy, rad, 0, Math.PI * 2);
    ctx.clip();
    nextFn(ctx);
    ctx.restore();
    if (ep < 0.96) {
      ctx.strokeStyle = id === "T03" ? COLORS.nerveCyan : accent;
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.arc(fx, fy, rad, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.stroke();
    }
    return;
  }

  if (id === "T04" || id === "T05" || id === "T10") {
    // Spatial Slide / Whip-Pan / Koby Frame-Push (Zero Blank Frames!)
    const ep = easeInOutCubic(p);
    const vertical = id === "T04";
    const dir = opts.dir !== undefined ? opts.dir : -1;
    const dist = vertical ? H : W;
    const off = ep * dist * dir;
    ctx.save();
    ctx.translate(vertical ? 0 : off, vertical ? off : 0);
    prevFn(ctx);
    ctx.restore();
    ctx.save();
    ctx.translate(vertical ? 0 : off - dist * dir, vertical ? off - dist * dir : 0);
    nextFn(ctx);
    ctx.restore();
    // Crisp seam divider bar
    ctx.fillStyle = accent;
    if (vertical) {
      const seamY = dir < 0 ? H + off : off;
      ctx.fillRect(0, seamY - 7, W, 14);
    } else {
      const seamX = dir < 0 ? W + off : off;
      ctx.fillRect(seamX - 7, 0, 14, H);
    }
    return;
  }

  if (id === "T06") {
    // Full-Height Foreground Wipe-By Curtain (y = 0..1920, zero exposed edges)
    const ep = easeInOutCubic(p);
    const wx = lerp(-340, W + 340, ep);
    prevFn(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, Math.max(0, wx), H);
    ctx.clip();
    nextFn(ctx);
    ctx.restore();
    // Full-height foreground sweep band
    ctx.save();
    ctx.fillStyle = accent;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(wx - 110, -40);
    ctx.lineTo(wx + 110, -40);
    ctx.lineTo(wx + 50, H + 40);
    ctx.lineTo(wx - 170, H + 40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (id === "T07" || id === "T12") {
    // Zero-Ghost Opaque Match-Cut Glide (T07) / Angled Split-Compare Sweep (T12)
    const ep = easeInOutCubic(p);
    const skew = id === "T12" ? 260 : 0;
    const cutX = lerp(-skew, W + skew, ep);
    prevFn(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-skew, 0);
    ctx.lineTo(cutX, 0);
    ctx.lineTo(cutX - skew, H);
    ctx.lineTo(-skew, H);
    ctx.closePath();
    ctx.clip();
    nextFn(ctx);
    ctx.restore();
    ctx.strokeStyle = accent;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(cutX, -20);
    ctx.lineTo(cutX - skew, H + 20);
    ctx.stroke();
    return;
  }

  if (id === "T08") {
    // Contextual Fluid / Foam / Vapor Wave Surge
    const ep = easeInOutCubic(p);
    const waveY = lerp(H + 160, -160, ep);
    prevFn(ctx);
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 60) {
      const wy = waveY + Math.sin(x * 0.012 + ep * 10) * 52;
      ctx.lineTo(x, wy);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.clip();
    nextFn(ctx);
    ctx.restore();
    // Foam crest line
    ctx.strokeStyle = accent;
    ctx.lineWidth = 22;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 60) {
      const wy = waveY + Math.sin(x * 0.012 + ep * 10) * 52;
      x === 0 ? ctx.moveTo(x, wy) : ctx.lineTo(x, wy);
    }
    ctx.stroke();
    return;
  }

  // T11: Arched Cartoon Eyelid Blink (curved arched lids instead of flat straight bars!)
  const closeP = p < 0.5 ? easeInOutCubic(p * 2) : easeInOutCubic((1 - p) * 2);
  if (p < 0.5) prevFn(ctx);
  else nextFn(ctx);

  const archH = lerp(0, H * 0.58, closeP);
  const curve = 160 * (1 - closeP * 0.65);
  ctx.save();
  ctx.fillStyle = INK;
  ctx.strokeStyle = accent;
  ctx.lineWidth = 12;
  // Upper arched eyelid
  ctx.beginPath();
  ctx.moveTo(-20, -20);
  ctx.lineTo(W + 20, -20);
  ctx.lineTo(W + 20, archH - curve * 0.4);
  ctx.quadraticCurveTo(W * 0.5, archH + curve, -20, archH - curve * 0.4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Lower arched eyelid
  ctx.beginPath();
  ctx.moveTo(-20, H + 20);
  ctx.lineTo(W + 20, H + 20);
  ctx.lineTo(W + 20, H - archH + curve * 0.4);
  ctx.quadraticCurveTo(W * 0.5, H - archH - curve, -20, H - archH + curve * 0.4);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

// ============================================================================
// 12-TRANSITION VOCABULARY CATALOG METADATA (FOR BOARD SHEET & PRODUCTIONS)
// ============================================================================
export const TRANSITION_VOCAB = [
  { id: "T01", family: "Scale", name: "Circular Portal Zoom", desc: "Opaque logarithmic circular dive; speed-lines under callouts" },
  { id: "T02", family: "Scale", name: "Pull-Back Reveal", desc: "Macro-to-wide logarithmic zoom revealing context" },
  { id: "T03", family: "Scale", name: "X-Ray Lens Expand", desc: "Body-scanner loupe expands to become full stage" },
  { id: "T04", family: "Camera", name: "Velocity Follow-Track", desc: "Velocity-handoff track carrying particles with 0.45x grid" },
  { id: "T05", family: "Camera", name: "Surface Whip-Pan", desc: "Continuous countertop/floor horizontal whip" },
  { id: "T06", family: "Camera", name: "Full-Height Wipe-By", desc: "Full-height (y=0..1920) foreground prop curtain sweeps lens" },
  { id: "T07", family: "Morph", name: "Zero-Ghost Match-Cut", desc: "Crisp opaque match-cut glide with amber divider (no alpha ghost)" },
  { id: "T08", family: "Morph", name: "Fluid / Vapor Surge", desc: "Contextual liquid, foam, or steam wave floods frame" },
  { id: "T09", family: "Morph", name: "Focal Cartoon Iris", desc: "Iris closes on Koby expression, opens on next target" },
  { id: "T10", family: "Action", name: "Koby Frame-Push", desc: "Koby physically shoves or pulls scene boundary" },
  { id: "T11", family: "Action", name: "Arched Eyelid Blink", desc: "Curved cartoon eyelids blink smoothly across world shift" },
  { id: "T12", family: "Action", name: "Split-Compare Sweep", desc: "Angled myth-vs-fact split sweeps to full frame" },
];
