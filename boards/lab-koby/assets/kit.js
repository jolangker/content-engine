// Lab Koby — Canonical 1080x1920 2D TV-Toon Cel Rig, Textured Asymmetric Stage, C1-C4 Callouts & 12 Transitions.
// Pure deterministic functions of explicit inputs & seek time `t`. Zero Math.random(), zero wall-clock state.

export const W = 1080;
export const H = 1920;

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
  skyCryo: "#38BDF8",
  acidLime: "#C8F53B",
  violetCell: "#A855F7",
  paperWhite: "#FFFDF7",
};

export const INK = COLORS.ink;

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const clamp01 = (v) => Math.max(0, Math.min(1, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const prog = (t, a, b) => clamp01((t - a) / (b - a));
export const easeOutExpo = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(x)));
export const easeInOutCubic = (x) => {
  const u = clamp01(x);
  return u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
};
export const easeInOutQuart = (x) => {
  const u = clamp01(x);
  return u < 0.5 ? 8 * u * u * u * u : 1 - Math.pow(-2 * u + 2, 4) / 2;
};
export const logZoom = (s0, s1, p) => s0 * Math.pow(s1 / s0, clamp01(p));

export function springAt(dt, omega = 14, zeta = 0.68) {
  if (dt <= 0) return 0;
  const wd = omega * Math.sqrt(Math.max(0.01, 1 - zeta * zeta));
  return 1 - Math.exp(-zeta * omega * dt) * (Math.cos(wd * dt) + (zeta * omega / wd) * Math.sin(wd * dt));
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
      img.data[i] = dark ? (hi ? 236 : 8) : (hi ? 255 : 44);
      img.data[i + 1] = dark ? (hi ? 228 : 6) : (hi ? 250 : 32);
      img.data[i + 2] = dark ? (hi ? 255 : 20) : (hi ? 238 : 20);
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
    [[step * 0.5, step * 0.5], [step * 1.5, step * 1.5]].forEach(([x, y]) => {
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
// 2-BONE ANALYTIC IK + PARAMETRIC KOBY MASCOT RIG (A2 BOLD TV-TOON CEL)
// ============================================================================
export function solveIK(sx, sy, tx, ty, L1, L2, bendDir = 1) {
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
  return {
    sx,
    sy,
    ex: sx + Math.cos(ang) * L1,
    ey: sy + Math.sin(ang) * L1,
    wx: sx + dx,
    wy: sy + dy,
  };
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
    antLagY = 0,
    bulb = COLORS.kobyAmber,
    eyes = "normal", // 'normal' | 'freeze' | 'dizzy' | 'wince' | 'skeptic' | 'sleepy' | 'wired' | 'eureka' | 'blink'
    mouth = "smile", // 'smile' | 'quiver' | 'open' | 'chatter' | 'jawdrop' | 'yawn' | 'sip'
    goggles = false,
    apron = false,
    tears = 0,
    shiver = 0,
    hideLegs = false,
    t = 0,
  } = o;

  const tex = getTextures(ctx);
  const invV = 1 / Math.sqrt(clamp(stretchY, 0.62, 1.48));
  const jx = shiver ? Math.sin(t * 58) * shiver : 0;
  const jy = shiver ? Math.cos(t * 51) * (shiver * 0.6) : 0;

  ctx.save();
  ctx.translate(x + jx, y + jy);
  ctx.scale(scale, scale);

  if (!hideLegs) {
    ctx.fillStyle = "rgba(25,22,36,0.22)";
    ctx.beginPath();
    ctx.ellipse(bend * 10, 92, 58 * invV, 12, 0, 0, Math.PI * 2);
    ctx.fill();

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
      rr(ctx, fx - 14, fy - 5, 28, 14, 7, COLORS.coralPulse, INK, 4.5);
    });
  }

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

  // Spring-delayed neural antennae
  const cr = spAt(0.96);
  const droop = eyes === "sleepy" ? 26 : Math.sin(t * 5.2) * 4 + antLagY;
  [-1, 1].forEach((sd) => {
    const bx = cr[0] + sd * 17;
    const by = cr[1] + 4;
    const tx = bx + sd * 14;
    const ty = by - 38 + droop * (sd === 1 ? 1 : 0.85);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + sd * 18, by - 20 + droop * 0.4, tx, ty);
    ctx.stroke();
    ctx.fillStyle = bulb;
    ctx.beginPath();
    ctx.arc(tx, ty, 9.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 4.2;
    ctx.stroke();
  });

  const sh = spAt(0.55);
  const drawArm = (sx, sy, target, handType, dir) => {
    const ik = solveIK(sx, sy, target[0], target[1], 38, 38, dir);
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

  // Body Fill + Cel Shade + Halftone + Rim Light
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
// ASYMMETRIC DISPLAY HEADERS & SYNCHRONIZED LEFT-ANCHORED CAPTIONS (1080x1920)
// ============================================================================
export function drawAsymHeader(ctx, align, x, y, kicker, line1, line2, accentCol, isDark, alpha = 1) {
  if (alpha <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.textAlign = align;

  const barX = align === "left" ? x - 28 : x + 18;
  rr(ctx, barX, y - 8, 10, kicker ? 174 : 136, 5, accentCol, null);

  let curY = y;
  if (kicker) {
    ctx.fillStyle = accentCol;
    ctx.font = '800 22px "Plus Jakarta Sans"';
    ctx.fillText(kicker.toUpperCase(), x, curY + 18);
    curY += 38;
  }

  ctx.fillStyle = isDark ? COLORS.warmCard : INK;
  ctx.font = '800 62px "Bricolage Grotesque"';
  ctx.fillText(line1, x, curY + 52);

  ctx.fillStyle = accentCol;
  ctx.fillText(line2, x, curY + 120);
  ctx.restore();
}

export function drawAsymCaption(ctx, words, activeIdx, isDark, y = 1610, wordPop = 1, pinnedIndices = null) {
  if (!words || !words.length) return;
  ctx.save();
  ctx.font = '800 38px "Plus Jakarta Sans"';
  const gap = 18;
  const ws = words.map((w) => ctx.measureText(w).width);
  const tot = ws.reduce((a, b) => a + b, 0) + gap * (words.length - 1);

  const bw = Math.min(952, tot + 72);
  const bh = 92;
  const bx = Math.round((W - bw) / 2); // Horizontally centered around x = 540!
  rr(ctx, bx + 8, y + 9, bw, bh, 24, isDark ? "rgba(0,0,0,0.52)" : "rgba(25,22,36,0.25)", null);
  rr(ctx, bx, y, bw, bh, 24, isDark ? COLORS.paperWhite : INK, INK, 6);

  ctx.textBaseline = "middle";
  let cx = Math.round((W - tot) / 2);
  words.forEach((w, i) => {
    const isActive = i === activeIdx;
    const isPinned = pinnedIndices && pinnedIndices.has(i);
    if (isActive || isPinned) {
      ctx.save();
      const midX = cx + ws[i] / 2;
      const midY = y + 46;
      ctx.translate(midX, midY);
      ctx.scale(isActive ? wordPop : 1, isActive ? wordPop : 1);
      rr(ctx, -ws[i] / 2 - 11, -30, ws[i] + 22, 60, 14, COLORS.kobyAmber, INK, 4.5);
      ctx.fillStyle = INK;
      ctx.textAlign = "center";
      ctx.fillText(w, 0, 1);
      ctx.restore();
    } else {
      ctx.fillStyle = isDark ? INK : COLORS.warmCard;
      ctx.textAlign = "left";
      ctx.fillText(w, cx, y + 47);
    }
    cx += ws[i] + gap;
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
  const pop = 1 + 0.16 * Math.exp(-dt * 18) * Math.cos(dt * 28);

  // On the closing group, keep consecutive "Lab Koby" pinned in #FFB82E once spoken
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
// CARTOON / ANIME IMPACT EFFECTS KIT (Starburst, Shockwave, Speed-Lines, Shake)
// ============================================================================

export function getCameraImpact(t, hits) {
  let dx = 0;
  let dy = 0;
  let zoom = 1;
  for (let i = 0; i < hits.length; i++) {
    const h = hits[i];
    const dt = t - h.t;
    if (dt >= 0 && dt < 0.38) {
      const decay = Math.exp(-dt * 19);
      const amp = (h.amp !== undefined ? h.amp : 18) * decay;
      dx += Math.sin(dt * 95 + i * 1.7) * amp;
      dy += Math.cos(dt * 83 + i * 2.3) * amp * 0.78;
      zoom += (h.zoom !== undefined ? h.zoom : 0.048) * Math.exp(-dt * 14);
    }
  }
  return { dx, dy, zoom };
}

export function drawImpactStarburst(ctx, x, y, dt, opts = {}) {
  const dur = opts.dur || 0.42;
  if (dt < 0 || dt > dur) return;
  const p = dt / dur;
  const outerCol = opts.color || COLORS.coralPulse;
  const innerCol = opts.innerColor || COLORS.kobyAmber;
  const maxR = opts.radius || 210;

  ctx.save();
  ctx.translate(x, y);

  // 1. Expanding Concentric Shockwave Ring
  const ringR = lerp(34, maxR * 1.35, easeOutExpo(p));
  ctx.save();
  ctx.globalAlpha = clamp01(1 - p * 1.05);
  ctx.strokeStyle = opts.ringColor || COLORS.paperWhite;
  ctx.lineWidth = Math.max(2, (1 - p) * 18);
  ctx.beginPath();
  ctx.arc(0, 0, ringR, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 2. Jagged 12-Point Cartoon Hit-Burst (snaps big in first 0.16s, then contracts cleanly)
  if (p < 0.58) {
    const spP = p / 0.58;
    const sc = spP < 0.25 ? lerp(0.4, 1.15, spP / 0.25) : lerp(1.15, 0.1, (spP - 0.25) / 0.75);
    ctx.save();
    ctx.scale(sc, sc);
    ctx.rotate(dt * 4.5);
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

    // Bright White/Yellow Inner Flash Core
    ctx.beginPath();
    for (let i = 0; i < spikes * 2; i++) {
      const ang = (i / (spikes * 2)) * Math.PI * 2 + 0.12;
      const r = i % 2 === 0 ? maxR * 0.56 : maxR * 0.20;
      i === 0 ? ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r) : ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
    }
    ctx.closePath();
    ctx.fillStyle = p < 0.14 ? "#FFFFFF" : innerCol;
    ctx.fill();
    ctx.restore();
  }

  // 3. Ballistic Splatter Sparks / Droplets Flying Outward
  const nDrops = 9;
  for (let k = 0; k < nDrops; k++) {
    const ang = (k / nDrops) * Math.PI * 2 + 0.35;
    const dist = lerp(28, maxR * 1.45, easeOutExpo(p));
    const dr = Math.max(2.5, (1 - p) * 14);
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
    const ang = (i / count) * Math.PI * 2 + ((stepPhase % 3) * 0.04);
    const outerDist = 1180;
    const innerDist = 370 + ((i * 73 + stepPhase * 29) % 190);
    const halfSpread = 0.018 + ((i % 3) * 0.007);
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
// CARTOON ASYMMETRIC CALLOUT CARDS (C1 - C4, ZERO NEON UI BOXES OR MONOSPACE)
// ============================================================================

// C1: Asymmetric Cut-Corner Paper Slab + Protruding Badge + Pointer Wedge
export function drawCalloutC1(ctx, x, y, title, line1, line2, opts = {}) {
  const {
    shadowCol = COLORS.acidLime,
    badgeCol = COLORS.kobyAmber,
    accentTextCol = "#D97706",
    pointerSide = "right", // 'right' | 'left' | 'down' | 'none'
    pop = 1,
    iconFn = null,
  } = opts;
  if (pop <= 0.02) return;
  const tex = getTextures(ctx);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pop, pop);
  ctx.rotate(-0.02);

  const w = 470;
  const h = line2 ? 204 : 164;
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
  ctx.fillRect(0, h - 82, w, 90);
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
  ctx.font = '700 25px "Plus Jakarta Sans"';
  ctx.fillText(line1, 34, 132);
  if (line2) {
    ctx.fillStyle = accentTextCol;
    ctx.fillText(line2, 34, 168);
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

// C2: Stepped Two-Block Ticket (auto-widths right card so long titles never clip)
export function drawCalloutC2(ctx, x, y, stepNum, stepTag, title, line1, line2, opts = {}) {
  const { stubCol = COLORS.nerveCyan, accentCol = "#0284C7", pop = 1 } = opts;
  if (pop <= 0.02) return;
  const tex = getTextures(ctx);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pop, pop);

  ctx.font = '800 32px "Bricolage Grotesque"';
  const tw = ctx.measureText(title).width;
  ctx.font = '700 24px "Plus Jakarta Sans"';
  const bw = Math.max(tw, ctx.measureText(line1).width, line2 ? ctx.measureText(line2).width : 0);
  const rightW = Math.max(376, Math.ceil(bw + 76));

  rr(ctx, 118 + 10, 22 + 12, rightW, 174, 22, "#0B0914", null);
  rr(ctx, 118, 22, rightW, 174, 22, COLORS.warmCard, INK, 7.5);
  ctx.save();
  rrPath(ctx, 118, 22, rightW, 174, 22);
  ctx.clip();
  ctx.fillStyle = tex.cyanDots;
  ctx.fillRect(118, 118, rightW, 80);
  ctx.fillStyle = tex.lightGrain;
  ctx.fillRect(118, 22, rightW, 174);
  ctx.restore();
  rr(ctx, 118, 22, rightW, 174, 22, null, INK, 7.5);

  // Taller Left Stepped Stub
  rr(ctx, 0, -6, 138, 184, 24, stubCol, INK, 7.5);
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.font = '800 20px "Plus Jakarta Sans"';
  ctx.fillText("TAHAP", 69, 38);
  ctx.font = '800 64px "Bricolage Grotesque"';
  ctx.fillText(stepNum, 69, 108);
  rr(ctx, 26, 124, 86, 34, 999, COLORS.paperWhite, INK, 4.5);
  ctx.font = '800 18px "Plus Jakarta Sans"';
  ctx.fillText(stepTag, 69, 147);

  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = '800 32px "Bricolage Grotesque"';
  ctx.fillText(title, 156, 82);
  ctx.fillStyle = "#334155";
  ctx.font = '700 24px "Plus Jakarta Sans"';
  ctx.fillText(line1, 156, 124);
  if (line2) {
    ctx.fillStyle = accentCol;
    ctx.fillText(line2, 156, 160);
  }
  ctx.restore();
}

// C3: Tilted Trapezoid Zine Note + Marker Highlight
export function drawCalloutC3(ctx, x, y, title, line1, line2, opts = {}) {
  const { markerCol = "#FFE066", pinCol = COLORS.coralPulse, pop = 1 } = opts;
  if (pop <= 0.02) return;
  const tex = getTextures(ctx);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pop, pop);

  const trap = [
    [0, 12],
    [468, 0],
    [448, 194],
    [18, 184],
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
  ctx.fillRect(0, 0, 470, 54);
  ctx.fillStyle = tex.lightGrain;
  ctx.fillRect(0, 0, 470, 200);
  ctx.fillStyle = markerCol;
  polyPath(ctx, [
    [24, 38],
    [418, 30],
    [408, 88],
    [18, 94],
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
  ctx.arc(424, 24, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = INK;
  ctx.font = '800 33px "Bricolage Grotesque"';
  ctx.fillText(title, 34, 76);
  ctx.fillStyle = "#334155";
  ctx.font = '700 24px "Plus Jakarta Sans"';
  ctx.fillText(line1, 34, 126);
  if (line2) ctx.fillText(line2, 34, 160);
  ctx.restore();
}

// C4: Borderless Skewed Ribbon Slab + Hand-Drawn Curved Arrow (auto-sized to text width)
export function drawCalloutC4(ctx, x, y, title, subline, opts = {}) {
  const { slabCol = COLORS.acidLime, arrowDir = 1, pop = 1 } = opts;
  if (pop <= 0.02) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(pop, pop);

  ctx.font = '800 34px "Bricolage Grotesque"';
  const w1 = Math.max(410, Math.ceil(ctx.measureText(title).width + 64));
  ctx.font = '800 23px "Plus Jakarta Sans"';
  const w2 = Math.max(360, Math.ceil(ctx.measureText(subline).width + 68));

  const rib1 = [
    [10, 0],
    [10 + w1, -12],
    [w1 - 4, 70],
    [-6, 80],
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
  ctx.font = '800 34px "Bricolage Grotesque"';
  ctx.textAlign = "left";
  ctx.fillText(title, 24, 49);

  const rib2 = [
    [28, 72],
    [28 + w2, 66],
    [18 + w2, 134],
    [18, 140],
  ];
  polyPath(ctx, rib2);
  ctx.fillStyle = COLORS.paperWhite;
  ctx.fill();
  ctx.lineWidth = 6.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = '800 23px "Plus Jakarta Sans"';
  ctx.fillText(subline, 44, 112);

  if (arrowDir !== 0) {
    const ax0 = 38 + w2;
    ctx.strokeStyle = COLORS.kobyAmber;
    ctx.lineWidth = 9;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(ax0, 102);
    ctx.quadraticCurveTo(ax0 + 75, 132, ax0 + 108, 78);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(ax0 + 84, 78);
    ctx.lineTo(ax0 + 110, 72);
    ctx.lineTo(ax0 + 114, 102);
    ctx.stroke();
  }
  ctx.restore();
}

// ============================================================================
// 12-TRANSITION VOCABULARY CATALOG METADATA (FOR BOARD SHEET & PRODUCTIONS)
// ============================================================================
export const TRANSITION_VOCAB = [
  { id: "T01", family: "Scale", name: "Portal Zoom-In", desc: "Logarithmic dive through dark/colored object core" },
  { id: "T02", family: "Scale", name: "Pull-Back Reveal", desc: "Macro-to-wide logarithmic zoom revealing context" },
  { id: "T03", family: "Scale", name: "X-Ray Lens Expand", desc: "Body-scanner loupe expands to become full stage" },
  { id: "T04", family: "Camera", name: "Carried-Object Track", desc: "Diagonal/vertical pan tracking moving particles" },
  { id: "T05", family: "Camera", name: "Surface Whip-Pan", desc: "Continuous countertop/floor horizontal whip" },
  { id: "T06", family: "Camera", name: "Foreground Wipe-By", desc: "Oversized foreground silhouette sweeps lens" },
  { id: "T07", family: "Morph", name: "Shape Match-Cut", desc: "Shared geometry morphs at identical coordinates" },
  { id: "T08", family: "Morph", name: "Fluid / Vapor Surge", desc: "Contextual liquid, foam, or steam floods frame" },
  { id: "T09", family: "Morph", name: "Focal Cartoon Iris", desc: "Iris closes on Koby expression, opens on next target" },
  { id: "T10", family: "Action", name: "Koby Frame-Push", desc: "Koby physically shoves or pulls scene boundary" },
  { id: "T11", family: "Action", name: "Eyelid Blink / Light", desc: "6-frame blink or room light snap shifts world" },
  { id: "T12", family: "Action", name: "Split-Compare Sweep", desc: "Angled myth-vs-fact split sweeps to full frame" },
];
