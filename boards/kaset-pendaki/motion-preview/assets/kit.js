// Kaset Pendaki v2 — Canonical Reusable Drawing, Mark-Making, Character,
// Forensic Field-Note, Diegetic HUD & 8-Transition Engine (1080x1920 @ 30fps).
// Requires window.MarkKit (assets/procedural-kit/mark-making.js) and
// window.MotionKit (assets/procedural-kit/motion-kit.js).

export const W = 1080;
export const H = 1920;

export const CAPTION_REGION = { x: 64, y: 1460, width: 952, height: 230 };

export const C = {
  nightVoid: "#050906",
  phosphorDeep: "#0B140D",
  phosphorMid: "#1E3022",
  phosphorWash: "#445E48",
  phosphorLit: "#A6C2A7",
  flashPale: "#DCF0DA",
  inkLine: "#0A100B",
  alertRed: "#D93B30",
  alertSoft: "#EF7A70",
  pamaliAmber: "#E2AA59",
  basecampBg: "#12100D",
  basecampWarm: "#5A3B27",
  noteCardBg: "#101611",
  dawnMist: "#A9B8B4",
};

function MK() {
  return window.MarkKit;
}
function M() {
  return window.MotionKit;
}

export function clamp01(v) {
  return M().clamp01(v);
}

export function lerp(a, b, p) {
  return M().lerp(a, b, p);
}

export function ease(name, p) {
  return M().ease(name, p);
}

export function detHash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

export function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ============================================================================
// 1. PHYSICAL MARK-MAKING HELPERS (Noir Chiaroscuro Ink-Wash + Hatching)
// ============================================================================

export function drawAnchoredHatch(ctx, polygon, opts = {}) {
  const mk = MK();
  const segs = mk.buildAnchoredHatchLines(polygon, {
    spacing: opts.spacing || 12,
    angleDeg: opts.angleDeg !== undefined ? opts.angleDeg : -38,
    seed: opts.seed || 101,
    anchorX: opts.anchorX || 0,
    anchorY: opts.anchorY || 0,
    progress: opts.progress !== undefined ? opts.progress : 1,
  });
  if (!segs.length) return;
  ctx.save();
  ctx.strokeStyle = opts.color || "rgba(10, 16, 11, 0.42)";
  ctx.lineWidth = opts.lineWidth || 2.1;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (let i = 0; i < segs.length; i++) {
    ctx.moveTo(segs[i][0][0], segs[i][0][1]);
    ctx.lineTo(segs[i][1][0], segs[i][1][1]);
  }
  ctx.stroke();
  if (opts.cross) {
    const segs2 = mk.buildAnchoredHatchLines(polygon, {
      spacing: (opts.spacing || 12) * 1.35,
      angleDeg: (opts.angleDeg !== undefined ? opts.angleDeg : -38) + 68,
      seed: (opts.seed || 101) + 77,
      anchorX: opts.anchorX || 0,
      anchorY: opts.anchorY || 0,
      progress: opts.progress !== undefined ? opts.progress : 1,
    });
    ctx.globalAlpha *= 0.62;
    ctx.beginPath();
    for (let i = 0; i < segs2.length; i++) {
      ctx.moveTo(segs2[i][0][0], segs2[i][0][1]);
      ctx.lineTo(segs2[i][1][0], segs2[i][1][1]);
    }
    ctx.stroke();
  }
  ctx.restore();
}

export function drawTaperedInk(ctx, pts, opts = {}) {
  MK().drawTaperedStroke(ctx, pts, {
    width: opts.width || 4.8,
    pressure: opts.pressure !== undefined ? opts.pressure : 0.4,
    wobble: opts.wobble !== undefined ? opts.wobble : 0.85,
    taperStart: opts.taperStart !== undefined ? opts.taperStart : 0.18,
    taperEnd: opts.taperEnd !== undefined ? opts.taperEnd : 0.34,
    seed: opts.seed || 17,
    progress: opts.progress !== undefined ? opts.progress : 1,
    color: opts.color || C.inkLine,
    opacity: opts.opacity !== undefined ? opts.opacity : 1,
  });
}

// ============================================================================
// 2. ANALOG HI8 / NIGHTSHOT SURFACE TEXTURE & GLITCHES
// ============================================================================

export function drawScanlinesAndGrain(ctx, t, opts = {}) {
  const {
    scanStrength = 0.21,
    grainAlpha = 0.055,
    vignetteStrength = 0.72,
    maxY = 1460,
    amber = false,
  } = opts;
  const frame = Math.floor(t * 30);

  ctx.save();
  // Subtle CRT horizontal scanlines
  ctx.fillStyle = `rgba(0, 0, 0, ${scanStrength})`;
  for (let y = 0; y < maxY; y += 6) {
    ctx.fillRect(0, y, W, 2);
  }

  // Deterministic subtle analog grain flecks (no shimmer overload)
  const grainCol = amber ? `rgba(245, 224, 184, ${grainAlpha})` : `rgba(220, 240, 218, ${grainAlpha})`;
  ctx.fillStyle = grainCol;
  for (let i = 0; i < 48; i++) {
    const gx = detHash(frame * 53 + i * 17) * W;
    const gy = detHash(frame * 97 + i * 31) * maxY;
    const gw = 2 + detHash(frame * 19 + i) * 6;
    ctx.fillRect(gx, gy, gw, 2);
  }

  // Corner optical lens vignette
  const vig = ctx.createRadialGradient(W * 0.5, maxY * 0.48, 220, W * 0.5, maxY * 0.48, 980);
  vig.addColorStop(0, "rgba(0, 0, 0, 0)");
  vig.addColorStop(0.62, "rgba(0, 0, 0, 0.14)");
  vig.addColorStop(1, `rgba(4, 7, 5, ${vignetteStrength})`);
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, maxY);
  ctx.restore();
}

export function drawTrackingTear(ctx, t, intensity) {
  if (intensity <= 0.01) return;
  const frame = Math.floor(t * 30);
  ctx.save();
  ctx.fillStyle = `rgba(4, 8, 5, ${(0.38 * intensity).toFixed(3)})`;
  ctx.fillRect(0, 0, W, 1460);
  for (let i = 0; i < 6; i++) {
    const y = 140 + detHash(frame * 41 + i * 13) * 1200;
    const h = 5 + detHash(frame * 11 + i * 7) * 24;
    const xOff = (detHash(frame * 29 + i * 5) - 0.5) * 32 * intensity;
    ctx.fillStyle =
      i % 3 === 0
        ? `rgba(217, 59, 48, ${(0.26 * intensity).toFixed(3)})`
        : `rgba(220, 240, 218, ${(0.32 * intensity).toFixed(3)})`;
    ctx.fillRect(xOff, y, W, h);
  }
  ctx.restore();
}

// ============================================================================
// 3. INHABITED MULTI-LAYER ENVIRONMENTS (5-Layer Depth + Parallax)
// ============================================================================

export function drawNightForestBackdrop(ctx, t, cam, opts = {}) {
  const {
    mode = "closeup", // 'closeup' | 'trail' | 'thumb'
    flashX = 480,
    flashY = 860,
    flashRadius = 760,
    mistAlpha = 0.22,
  } = opts;
  const m = M();

  // Layer 0: Deep nocturnal phosphor void
  ctx.fillStyle = C.phosphorDeep;
  ctx.fillRect(0, 0, W, H);

  // Layer 1 (Parallax 0.85): Distant volcanic ridge & jagged pine canopy
  ctx.save();
  if (cam) cam.apply(ctx, t, 0.82);
  ctx.fillStyle = "#070E08";
  ctx.beginPath();
  ctx.moveTo(-120, 1460);
  ctx.lineTo(-120, 620);
  ctx.lineTo(140, 520);
  ctx.lineTo(310, 595);
  ctx.lineTo(520, 460);
  ctx.lineTo(740, 560);
  ctx.lineTo(940, 470);
  ctx.lineTo(1200, 590);
  ctx.lineTo(1200, 1460);
  ctx.closePath();
  ctx.fill();

  // Distant pine spikes
  const distantPines = [80, 190, 320, 470, 640, 810, 960];
  ctx.fillStyle = "#09130B";
  for (let i = 0; i < distantPines.length; i++) {
    const px = distantPines[i];
    const py = 470 + (i % 3) * 45;
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px - 68, py + 280);
    ctx.lineTo(px + 68, py + 280);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Layer 2 (Parallax 1.0): Midground gnarled trunks with part-anchored bark hatching
  ctx.save();
  if (cam) cam.apply(ctx, t, 1.0);

  const trunks =
    mode === "trail"
      ? [
          { x: 18, w: 92, top: 60, lean: 14, seed: 301 },
          { x: 165, w: 54, top: 140, lean: -8, seed: 302 },
          { x: 856, w: 72, top: 110, lean: -16, seed: 303 },
          { x: 966, w: 108, top: 40, lean: -10, seed: 304 },
        ]
      : [
          { x: 12, w: 94, top: 70, lean: 12, seed: 311 },
          { x: 144, w: 48, top: 170, lean: -6, seed: 312 },
          { x: 922, w: 112, top: 60, lean: -14, seed: 313 },
        ];

  for (const tr of trunks) {
    const poly = [
      [tr.x + tr.lean, tr.top],
      [tr.x + tr.w + tr.lean, tr.top],
      [tr.x + tr.w + 18, 1480],
      [tr.x - 16, 1480],
    ];
    ctx.fillStyle = "#0A140C";
    ctx.beginPath();
    ctx.moveTo(poly[0][0], poly[0][1]);
    for (let i = 1; i < poly.length; i++) ctx.lineTo(poly[i][0], poly[i][1]);
    ctx.closePath();
    ctx.fill();

    // Subtle IR bark rim on inward side + anchored hatching
    drawAnchoredHatch(ctx, poly, {
      spacing: 16,
      angleDeg: 82,
      color: "rgba(130, 162, 134, 0.14)",
      lineWidth: 2,
      seed: tr.seed,
    });
    const rimX = tr.x < 540 ? tr.x + tr.w : tr.x;
    drawTaperedInk(
      ctx,
      [
        [rimX + tr.lean, tr.top + 30],
        [rimX + (tr.x < 540 ? 8 : -8), 760],
        [rimX + (tr.x < 540 ? 15 : -14), 1420],
      ],
      { width: 4.2, color: "rgba(166, 194, 167, 0.22)", seed: tr.seed + 5 }
    );
  }

  // Mossy mountain ridge floor & stepping stones
  ctx.beginPath();
  ctx.moveTo(-80, 1295);
  ctx.quadraticCurveTo(320, 1215, 580, 1255);
  ctx.quadraticCurveTo(860, 1295, 1180, 1225);
  ctx.lineTo(1180, 1600);
  ctx.lineTo(-80, 1600);
  ctx.closePath();
  ctx.fillStyle = "#111F14";
  ctx.fill();
  drawAnchoredHatch(
    ctx,
    [
      [-60, 1250],
      [1140, 1250],
      [1140, 1520],
      [-60, 1520],
    ],
    { spacing: 18, angleDeg: -16, color: "rgba(5, 9, 6, 0.45)", seed: 344 }
  );

  // Layer 3: Drifting mountain mist ribbons + dappled nocturnal IR rays
  const mistShift = Math.sin(t * 0.55) * 58;
  const mg1 = ctx.createRadialGradient(520 + mistShift, 980, 40, 520 + mistShift, 980, 520);
  mg1.addColorStop(0, `rgba(166, 194, 167, ${mistAlpha})`);
  mg1.addColorStop(1, "rgba(11, 20, 13, 0)");
  ctx.fillStyle = mg1;
  ctx.fillRect(-100, 480, W + 200, 960);

  m.drawDappledLight(ctx, { x: 0, y: 120, w: W, h: 1300 }, {
    count: 5,
    angleDeg: -22,
    alpha: 0.055,
    time: t,
    drift: 14,
    color: C.flashPale,
    seed: "night-mist-rays",
  });
  ctx.restore();

  // Subtle ambient IR spill base (foreground flash cone is painted after hero)
  const bgIr = ctx.createRadialGradient(flashX, flashY, 20, flashX, flashY, flashRadius);
  bgIr.addColorStop(0, "rgba(166, 194, 167, 0.14)");
  bgIr.addColorStop(0.55, "rgba(30, 48, 34, 0.06)");
  bgIr.addColorStop(1, "rgba(5, 9, 6, 0)");
  ctx.fillStyle = bgIr;
  ctx.fillRect(0, 0, W, 1460);
}

export function drawInhabitedBasecamp(ctx, t, cam) {
  const m = M();

  ctx.fillStyle = C.basecampBg;
  ctx.fillRect(0, 0, W, H);

  // Layer 1 (Parallax 0.94): Hatched timber wall planks & rainy mountain window
  ctx.save();
  if (cam) cam.apply(ctx, t, 0.94);

  // Timber plank strips with part-anchored wood grain hatching
  for (let i = 0; i < 6; i++) {
    const py = 180 + i * 215;
    ctx.fillStyle = i % 2 === 0 ? "#18130F" : "#15110D";
    ctx.fillRect(-80, py, W + 160, 212);
    ctx.strokeStyle = "#0B0806";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-80, py);
    ctx.lineTo(W + 80, py);
    ctx.stroke();

    drawAnchoredHatch(
      ctx,
      [
        [0, py + 12],
        [W, py + 12],
        [W, py + 196],
        [0, py + 196],
      ],
      { spacing: 26, angleDeg: 2, color: "rgba(90, 59, 39, 0.13)", lineWidth: 1.8, seed: 400 + i }
    );
  }

  // Right-wall frosted mountain window (shows cold deep green night outside -> visual contrast!)
  roundRectPath(ctx, 742, 430, 268, 355, 8);
  ctx.fillStyle = "#08120B";
  ctx.fill();
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#2A1F16";
  ctx.stroke();
  // Cold dark pine silhouette outside window
  ctx.fillStyle = "#0F1E13";
  ctx.beginPath();
  ctx.moveTo(750, 780);
  ctx.lineTo(820, 560);
  ctx.lineTo(890, 670);
  ctx.lineTo(955, 540);
  ctx.lineTo(1004, 780);
  ctx.closePath();
  ctx.fill();
  // Window mullions + specular condensation glint
  ctx.strokeStyle = "#2E2218";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(876, 430);
  ctx.lineTo(876, 785);
  ctx.moveTo(742, 608);
  ctx.lineTo(1010, 608);
  ctx.stroke();
  m.drawSpecularSweep(ctx, { x: 750, y: 438, w: 252, h: 340 }, 0.35 + 0.12 * Math.sin(t * 0.4), {
    bandWidth: 26,
    alpha: 0.16,
  });

  // Left-wall basecamp wooden notice board & trail elevation sketch
  roundRectPath(ctx, 68, 492, 266, 368, 10);
  ctx.fillStyle = "#241B14";
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#3E2E21";
  ctx.stroke();
  // Pinned route sheet
  ctx.fillStyle = "#D8C7AB";
  ctx.fillRect(94, 526, 214, 152);
  drawAnchoredHatch(
    ctx,
    [
      [94, 526],
      [308, 526],
      [308, 678],
      [94, 678],
    ],
    { spacing: 18, angleDeg: -25, color: "rgba(90, 59, 39, 0.14)", seed: 422 }
  );
  // Mini mountain contour sketch + red pamali underline on notice board
  drawTaperedInk(
    ctx,
    [
      [112, 610],
      [152, 566],
      [198, 592],
      [246, 548],
      [288, 605],
    ],
    { width: 3.4, color: "#3A2C21", seed: 423 }
  );
  ctx.fillStyle = C.alertRed;
  ctx.fillRect(114, 636, 152, 8);
  ctx.fillStyle = "#3D3125";
  ctx.fillRect(114, 654, 118, 5);
  // Secondary pinned logbook slip
  ctx.fillStyle = "#C3B091";
  ctx.fillRect(108, 704, 182, 118);
  ctx.fillStyle = "#413428";
  for (let r = 0; r < 4; r++) {
    ctx.fillRect(124, 728 + r * 22, 146 - (r % 2) * 32, 5);
  }
  ctx.restore();

  // Layer 2 (Parallax 1.0): Swaying tungsten hanging bulb (laggedFollowThrough!) + warm light cone
  ctx.save();
  if (cam) cam.apply(ctx, t, 1.0);
  const swingDrive = (tt) => Math.sin(tt * 1.15) * 18 + Math.cos(tt * 0.52) * 6;
  const bulbX = 540 + m.laggedFollowThrough(swingDrive, t, { lag: 0.18, samples: 5 });
  const bulbY = 318;

  const bulbGlow = ctx.createRadialGradient(bulbX, bulbY, 16, bulbX, bulbY, 820);
  bulbGlow.addColorStop(0, "rgba(255, 228, 166, 0.58)");
  bulbGlow.addColorStop(0.38, "rgba(226, 170, 89, 0.22)");
  bulbGlow.addColorStop(1, "rgba(18, 16, 13, 0)");
  ctx.fillStyle = bulbGlow;
  ctx.fillRect(-80, 0, W + 160, 1500);

  // Dust-mote warm tungsten rays (clipped cleanly to an organic downward light cone, zero rectangle seam)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(bulbX - 42, bulbY);
  ctx.lineTo(bulbX + 42, bulbY);
  ctx.lineTo(W + 160, 1460);
  ctx.lineTo(-160, 1460);
  ctx.closePath();
  ctx.clip();
  m.drawDappledLight(ctx, { x: -120, y: bulbY, w: W + 240, h: 1180 }, {
    count: 6,
    angleDeg: -10 + (bulbX - 540) * 0.14,
    alpha: 0.075,
    time: t,
    drift: 8,
    color: "#FFE3A3",
    seed: "basecamp-tungsten",
  });
  ctx.restore();

  // Cord & vintage enamel lamp shade
  drawTaperedInk(
    ctx,
    [
      [540, 0],
      [lerp(540, bulbX, 0.55), 148],
      [bulbX, bulbY - 40],
    ],
    { width: 6.5, color: "#3C3024", wobble: 0.4, seed: 441 }
  );
  ctx.fillStyle = "#261E16";
  ctx.strokeStyle = "#0B0806";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(bulbX - 54, bulbY - 40);
  ctx.lineTo(bulbX + 54, bulbY - 40);
  ctx.lineTo(bulbX + 36, bulbY - 6);
  ctx.lineTo(bulbX - 36, bulbY - 6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#FFF3CE";
  ctx.beginPath();
  ctx.arc(bulbX, bulbY + 12, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawBasecampForegroundTable(ctx, t, cam) {
  const m = M();
  ctx.save();
  if (cam) cam.apply(ctx, t, 1.12);

  // Heavy wooden warung/basecamp table across bottom above caption band
  ctx.fillStyle = "#231A13";
  ctx.strokeStyle = "#0B0806";
  ctx.lineWidth = 7;
  ctx.fillRect(-60, 1218, W + 120, 290);
  ctx.beginPath();
  ctx.moveTo(-60, 1218);
  ctx.lineTo(W + 60, 1218);
  ctx.stroke();
  drawAnchoredHatch(
    ctx,
    [
      [0, 1226],
      [W, 1226],
      [W, 1450],
      [0, 1450],
    ],
    { spacing: 18, angleDeg: 3, color: "rgba(10, 7, 5, 0.35)", seed: 470 }
  );

  // Left prop: Vintage steel thermos + contact shadow
  m.drawContactShadow(ctx, 166, 1256, 62, 18, { alpha: 0.55, rgb: "8, 6, 4" });
  roundRectPath(ctx, 122, 1020, 86, 232, 14);
  ctx.fillStyle = "#3E4A3F";
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#0B0806";
  ctx.stroke();
  // Thermos cap & specular sheen
  roundRectPath(ctx, 128, 982, 74, 42, 10);
  ctx.fillStyle = "#7D5836";
  ctx.fill();
  ctx.stroke();
  m.drawSpecularSweep(ctx, { x: 126, y: 1026, w: 78, h: 218 }, 0.28 + 0.08 * Math.sin(t * 0.7), {
    bandWidth: 16,
    alpha: 0.28,
  });

  // Right prop: Steaming enamel coffee mug + contact shadow + tapered steam curls
  m.drawContactShadow(ctx, 882, 1258, 56, 16, { alpha: 0.55, rgb: "8, 6, 4" });
  roundRectPath(ctx, 838, 1146, 84, 108, 10);
  ctx.fillStyle = "#B8A689";
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.strokeStyle = "#0B0806";
  ctx.stroke();
  // Mug rim + handle
  ctx.fillStyle = "#2E2118";
  ctx.fillRect(838, 1146, 84, 14);
  ctx.beginPath();
  ctx.arc(924, 1200, 24, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#0B0806";
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#B8A689";
  ctx.stroke();

  // Rising coffee steam curls (MarkKit tapered stroke)
  for (let s = 0; s < 2; s++) {
    const phase = (t * 0.55 + s * 0.48) % 1;
    const alpha = Math.sin(phase * Math.PI) * 0.34;
    const sx = 868 + s * 24;
    const sy = 1136 - phase * 42;
    drawTaperedInk(
      ctx,
      [
        [sx, sy],
        [sx - 12 + Math.sin(t * 2 + s) * 8, sy - 38],
        [sx + 10 + Math.cos(t * 1.8 + s) * 10, sy - 86],
        [sx - 4, sy - 134],
      ],
      {
        width: 5.5,
        color: "#F3DFB8",
        opacity: alpha,
        wobble: 0.6,
        seed: 480 + s,
      }
    );
  }
  ctx.restore();
}

// ============================================================================
// 4. ARTICULATED NOIR CHARACTER CRAFT (Hikers, Mbah Juru Kunci, Uncanny Shadow)
// ============================================================================

export function drawUncannyShadowFigure(ctx, t, opts = {}) {
  const { x = 708, y = 672, scale = 1.0, visibility = 0.85, eyeAlpha = 0.75 } = opts;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.globalAlpha *= clamp01(visibility);

  // Subtle dark cloak silhouette with organic shoulder drop (not a plain circle-on-trapezoid)
  const cloakPoly = [
    [54, 96],
    [76, 68],
    [116, 68],
    [138, 96],
    [164, 248],
    [176, 468],
    [18, 468],
    [32, 240],
  ];
  ctx.beginPath();
  ctx.moveTo(cloakPoly[0][0], cloakPoly[0][1]);
  ctx.bezierCurveTo(64, 62, 128, 62, 138, 96);
  ctx.bezierCurveTo(158, 178, 170, 310, 176, 468);
  ctx.lineTo(18, 468);
  ctx.bezierCurveTo(24, 310, 36, 178, 54, 96);
  ctx.closePath();
  ctx.fillStyle = "#0C150E";
  ctx.fill();

  drawAnchoredHatch(ctx, cloakPoly, {
    spacing: 11,
    angleDeg: 78,
    color: "rgba(138, 170, 141, 0.16)",
    lineWidth: 1.8,
    seed: 511,
  });

  // Subtle IR edge rim on left shoulder catching flash
  drawTaperedInk(
    ctx,
    [
      [56, 98],
      [42, 204],
      [26, 372],
    ],
    { width: 4.5, color: "rgba(182, 212, 184, 0.42)", seed: 512 }
  );

  // Shadowed slightly tilted head obscured in mist
  ctx.beginPath();
  ctx.ellipse(96, 36, 31, 36, 0.06, 0, Math.PI * 2);
  ctx.fillStyle = "#142217";
  ctx.fill();
  drawTaperedInk(
    ctx,
    [
      [72, 12],
      [64, 42],
      [78, 68],
    ],
    { width: 3.5, color: "rgba(166, 194, 167, 0.45)", seed: 513 }
  );

  // Faint pinpoint IR eye reflection (only when catching light)
  if (eyeAlpha > 0.02) {
    ctx.save();
    ctx.globalAlpha *= clamp01(eyeAlpha);
    ctx.fillStyle = C.flashPale;
    ctx.beginPath();
    ctx.arc(84, 34, 4.4, 0, Math.PI * 2);
    ctx.arc(107, 35, 4.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

export function drawHikerCloseUp(ctx, t, opts = {}) {
  const {
    x = 58,
    y = 515,
    scale = 1.0,
    glanceX = 0, // -1..+1 pupil dart
    headTurn = 0, // subtle head shift
    handGripLift = 0, // 0..1 IK hand gripping carrier strap
    breathActive = true,
  } = opts;
  const m = M();
  const breathLift = Math.sin(t * 2.15) * 4.5;

  ctx.save();
  ctx.translate(x, y + breathLift);
  ctx.scale(scale, scale);

  // Jacket torso silhouette (chiaroscuro windbreaker with hood)
  const torsoPoly = [
    [54, 960],
    [98, 520],
    [164, 412],
    [364, 386],
    [556, 418],
    [614, 548],
    [648, 960],
  ];
  ctx.beginPath();
  ctx.moveTo(54, 960);
  ctx.lineTo(98, 520);
  ctx.bezierCurveTo(126, 424, 240, 386, 364, 386);
  ctx.bezierCurveTo(494, 386, 588, 444, 614, 548);
  ctx.lineTo(648, 960);
  ctx.closePath();
  ctx.fillStyle = C.phosphorWash;
  ctx.fill();
  ctx.lineWidth = 8.5;
  ctx.strokeStyle = C.inkLine;
  ctx.stroke();

  // Hard NightShot IR flash plane on camera-facing left side
  ctx.beginPath();
  ctx.moveTo(106, 534);
  ctx.bezierCurveTo(140, 446, 248, 404, 364, 404);
  ctx.lineTo(426, 960);
  ctx.lineTo(74, 960);
  ctx.closePath();
  ctx.fillStyle = "rgba(164, 194, 167, 0.56)";
  ctx.fill();

  // Part-anchored shadow cross-hatching on right half of jacket
  drawAnchoredHatch(
    ctx,
    [
      [388, 404],
      [604, 536],
      [636, 956],
      [414, 956],
    ],
    { spacing: 11, angleDeg: -36, cross: true, color: "rgba(10, 16, 11, 0.48)", seed: 601 }
  );

  // Tapered fabric wrinkle strokes
  drawTaperedInk(ctx, [[168, 560], [238, 618], [326, 636]], { width: 4.5, color: "#152418", seed: 602 });
  drawTaperedInk(ctx, [[476, 522], [430, 616], [456, 730]], { width: 4.5, color: "#0D170F", seed: 603 });
  drawTaperedInk(ctx, [[132, 742], [220, 788], [308, 796]], { width: 4.2, color: "#1B2C1F", seed: 604 });

  // Center storm-flap zipper & high collar
  ctx.strokeStyle = "#162419";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(364, 448);
  ctx.lineTo(364, 945);
  ctx.stroke();

  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.moveTo(240, 404);
  ctx.lineTo(328, 480);
  ctx.lineTo(364, 448);
  ctx.lineTo(400, 480);
  ctx.lineTo(488, 404);
  ctx.stroke();

  // Heavy 60L carrier shoulder straps + sternum buckle
  ctx.fillStyle = "#131D15";
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(180, 408);
  ctx.lineTo(148, 910);
  ctx.lineTo(222, 910);
  ctx.lineTo(246, 404);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(458, 412);
  ctx.lineTo(492, 910);
  ctx.lineTo(564, 910);
  ctx.lineTo(524, 420);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sternum strap & buckle with subtle specular sweep
  ctx.fillStyle = "#1A271C";
  ctx.fillRect(216, 622, 282, 22);
  roundRectPath(ctx, 326, 608, 74, 48, 8);
  ctx.fillStyle = "#2E4232";
  ctx.fill();
  ctx.stroke();

  // Articulated 2-bone IK left hand gripping carrier strap nervously
  const shoulder = [122, 552];
  const gripTarget = [202 + Math.sin(t * 2.4) * 4, 650 - handGripLift * 36];
  const ik = m.solveIK2Bone(shoulder, gripTarget, 170, 158, 1);
  // Proper round-capped graphic-novel jacket sleeve (ink contour + shaded fill + cuff)
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(ik.root[0], ik.root[1]);
  ctx.lineTo(ik.joint[0], ik.joint[1]);
  ctx.lineTo(ik.end[0], ik.end[1]);
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 74;
  ctx.stroke();
  ctx.strokeStyle = "#354B39";
  ctx.lineWidth = 58;
  ctx.stroke();
  // Highlight edge along outer sleeve
  drawTaperedInk(ctx, [ik.root, ik.joint, ik.end], {
    width: 6,
    color: "rgba(164, 194, 167, 0.36)",
    seed: 615,
  });
  ctx.restore();
  // Jacket wrist cuff
  ctx.fillStyle = "#17241A";
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 5;
  roundRectPath(ctx, ik.end[0] - 40, ik.end[1] - 28, 30, 56, 8);
  ctx.fill();
  ctx.stroke();
  // Pale flash-lit fingers clutching carrier strap
  ctx.fillStyle = C.flashPale;
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 5.5;
  roundRectPath(ctx, ik.end[0] - 20, ik.end[1] - 24, 54, 48, 14);
  ctx.fill();
  ctx.stroke();
  for (let f = 0; f < 3; f++) {
    ctx.beginPath();
    ctx.moveTo(ik.end[0] - 4 + f * 14, ik.end[1] - 22);
    ctx.lineTo(ik.end[0] - 4 + f * 14, ik.end[1] + 22);
    ctx.lineWidth = 4;
    ctx.stroke();
  }

  // Hood + Head group
  ctx.save();
  ctx.translate(headTurn * 10, 0);

  // Outer windbreaker hood with shadow hatching
  const hoodPoly = [
    [194, 404],
    [188, 228],
    [256, 134],
    [368, 126],
    [482, 138],
    [544, 232],
    [532, 404],
  ];
  ctx.beginPath();
  ctx.moveTo(194, 404);
  ctx.bezierCurveTo(176, 212, 250, 126, 368, 126);
  ctx.bezierCurveTo(486, 126, 554, 216, 532, 404);
  ctx.closePath();
  ctx.fillStyle = C.phosphorMid;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = C.inkLine;
  ctx.stroke();
  drawAnchoredHatch(ctx, hoodPoly, {
    spacing: 12,
    angleDeg: -42,
    color: "rgba(10, 16, 11, 0.36)",
    seed: 620,
  });

  // Contoured face (cheeks, jaw plane, overexposed IR flash side)
  ctx.beginPath();
  ctx.moveTo(246, 228);
  ctx.bezierCurveTo(248, 158, 480, 158, 482, 228);
  ctx.bezierCurveTo(488, 316, 464, 378, 424, 416);
  ctx.quadraticCurveTo(364, 454, 304, 416);
  ctx.bezierCurveTo(264, 378, 240, 316, 246, 228);
  ctx.closePath();
  ctx.fillStyle = C.flashPale;
  ctx.fill();
  ctx.stroke();

  // Chiaroscuro right-cheek & jaw shadow + fine hatching
  const faceShade = [
    [418, 194],
    [478, 230],
    [478, 332],
    [426, 414],
    [364, 444],
    [402, 384],
    [424, 294],
  ];
  ctx.beginPath();
  ctx.moveTo(418, 194);
  ctx.bezierCurveTo(466, 214, 482, 266, 480, 330);
  ctx.bezierCurveTo(464, 392, 424, 426, 364, 444);
  ctx.bezierCurveTo(408, 382, 430, 300, 418, 194);
  ctx.closePath();
  ctx.fillStyle = "rgba(52, 76, 56, 0.72)";
  ctx.fill();
  drawAnchoredHatch(ctx, faceShade, {
    spacing: 9,
    angleDeg: -35,
    color: "rgba(10, 16, 11, 0.34)",
    lineWidth: 1.6,
    seed: 625,
  });

  // Headlamp strap & housing across forehead/beanie rim
  ctx.fillStyle = "#162419";
  ctx.beginPath();
  ctx.moveTo(238, 226);
  ctx.quadraticCurveTo(364, 192, 490, 226);
  ctx.lineTo(486, 252);
  ctx.quadraticCurveTo(364, 218, 242, 252);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  roundRectPath(ctx, 326, 188, 76, 44, 10);
  ctx.fillStyle = "#2A3E2E";
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#EBF9EA";
  ctx.beginPath();
  ctx.arc(364, 210, 13, 0, Math.PI * 2);
  ctx.fill();
  m.drawSpecularSweep(ctx, { x: 326, y: 188, w: 76, h: 44 }, (t * 0.25) % 1, {
    bandWidth: 14,
    alpha: 0.45,
  });

  // Nose ridge & cheekbone contour
  drawTaperedInk(ctx, [[362, 286], [352, 344], [380, 354]], {
    width: 5.2,
    color: "#1B2A1E",
    seed: 628,
  });
  drawTaperedInk(ctx, [[276, 346], [308, 366]], {
    width: 3.2,
    color: "rgba(30, 48, 34, 0.48)",
    seed: 629,
  });

  // Anxious furrowed brows & wide NightShot eyes
  drawTaperedInk(ctx, [[274, 276], [344, 286]], { width: 7.5, color: C.inkLine, seed: 630 });
  drawTaperedInk(ctx, [[454, 276], [384, 286]], { width: 7.5, color: C.inkLine, seed: 631 });

  const pupilShiftX = glanceX * 9;
  for (const ex of [314, 418]) {
    ctx.beginPath();
    ctx.ellipse(ex, 310, 24, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#F5FBF4";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = C.inkLine;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(ex + pupilShiftX, 310, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = "#080D09";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + pupilShiftX + 3, 306, 3.8, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
  }

  // Tense slightly parted mouth
  drawTaperedInk(ctx, [[334, 388], [364, 378], [396, 388]], {
    width: 6.5,
    color: "#142017",
    seed: 633,
  });

  // Deterministic curling cold breath vapor (tapered mist wisps + soft cloud)
  if (breathActive) {
    for (let p = 0; p < 2; p++) {
      const cycle = (t * 0.42 + p * 0.5) % 1;
      const alpha = Math.sin(cycle * Math.PI) * 0.34;
      const bx = 406 + cycle * 102;
      const by = 412 - cycle * 66;
      ctx.fillStyle = `rgba(220, 240, 218, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.ellipse(bx, by, 26 + cycle * 44, 14 + cycle * 24, -0.24, 0, Math.PI * 2);
      ctx.fill();
      drawTaperedInk(
        ctx,
        [
          [bx - 22, by + 10],
          [bx + 4, by - 4],
          [bx + 36, by - 16],
        ],
        { width: 6, color: C.flashPale, opacity: alpha * 0.8, seed: 640 + p }
      );
    }
  }
  ctx.restore(); // end head
  ctx.restore(); // end hiker
}

export function drawMbahJuruKunci(ctx, t, opts = {}) {
  const { x = 274, y = 556, scale = 1.0, nodY = 0, blink = false } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  // Shoulders & weathered dark jacket
  const jacketPoly = [
    [26, 780],
    [68, 452],
    [152, 386],
    [388, 386],
    [468, 452],
    [510, 780],
  ];
  ctx.beginPath();
  ctx.moveTo(26, 780);
  ctx.lineTo(68, 452);
  ctx.bezierCurveTo(104, 372, 432, 372, 468, 452);
  ctx.lineTo(510, 780);
  ctx.closePath();
  ctx.fillStyle = "#2A2018";
  ctx.fill();
  ctx.lineWidth = 8.5;
  ctx.strokeStyle = "#0B0806";
  ctx.stroke();

  drawAnchoredHatch(ctx, jacketPoly, {
    spacing: 14,
    angleDeg: -40,
    color: "rgba(11, 8, 6, 0.42)",
    seed: 701,
  });

  // Draped woven sarong across shoulders with authentic plaid hatching
  const sarongPoly = [
    [92, 418],
    [268, 502],
    [444, 418],
    [468, 586],
    [268, 646],
    [68, 586],
  ];
  ctx.beginPath();
  ctx.moveTo(92, 418);
  ctx.quadraticCurveTo(268, 518, 444, 418);
  ctx.lineTo(468, 586);
  ctx.quadraticCurveTo(268, 646, 68, 586);
  ctx.closePath();
  ctx.fillStyle = C.basecampWarm;
  ctx.fill();
  ctx.stroke();
  drawAnchoredHatch(ctx, sarongPoly, {
    spacing: 16,
    angleDeg: -22,
    cross: true,
    color: "rgba(18, 12, 8, 0.36)",
    seed: 702,
  });

  // Warm overhead tungsten rim highlight on shoulders
  drawTaperedInk(
    ctx,
    [
      [96, 414],
      [182, 388],
      [356, 388],
      [442, 414],
    ],
    { width: 7.5, color: "rgba(244, 204, 130, 0.78)", seed: 703 }
  );

  // Head group with subtle deliberate nod
  ctx.save();
  ctx.translate(0, nodY);

  ctx.beginPath();
  ctx.moveTo(158, 224);
  ctx.bezierCurveTo(158, 134, 378, 134, 378, 224);
  ctx.bezierCurveTo(386, 344, 344, 434, 268, 450);
  ctx.bezierCurveTo(192, 434, 150, 344, 158, 224);
  ctx.closePath();
  ctx.fillStyle = "#C39977";
  ctx.fill();
  ctx.lineWidth = 8.5;
  ctx.strokeStyle = "#0B0806";
  ctx.stroke();

  // Warm under-jaw shadow & weathered facial contour lines
  const jawPoly = [
    [160, 268],
    [214, 408],
    [296, 444],
    [352, 402],
    [318, 436],
    [212, 446],
    [164, 366],
  ];
  ctx.beginPath();
  ctx.moveTo(160, 268);
  ctx.bezierCurveTo(194, 384, 256, 432, 346, 414);
  ctx.bezierCurveTo(304, 450, 222, 456, 174, 384);
  ctx.closePath();
  ctx.fillStyle = "rgba(68, 45, 30, 0.56)";
  ctx.fill();
  drawAnchoredHatch(ctx, jawPoly, {
    spacing: 10,
    angleDeg: -32,
    color: "rgba(20, 12, 8, 0.30)",
    seed: 705,
  });

  // Black peci cap with velvet cross-hatching + warm top rim
  const peciPoly = [
    [142, 210],
    [158, 102],
    [268, 86],
    [378, 102],
    [394, 210],
  ];
  ctx.beginPath();
  ctx.moveTo(142, 210);
  ctx.lineTo(158, 102);
  ctx.quadraticCurveTo(268, 78, 378, 102);
  ctx.lineTo(394, 210);
  ctx.closePath();
  ctx.fillStyle = "#181411";
  ctx.fill();
  ctx.stroke();
  drawAnchoredHatch(ctx, peciPoly, {
    spacing: 13,
    angleDeg: -45,
    color: "rgba(226, 170, 89, 0.12)",
    seed: 706,
  });
  drawTaperedInk(ctx, [[168, 106], [268, 92], [368, 106]], {
    width: 4.5,
    color: "rgba(242, 200, 128, 0.52)",
    seed: 707,
  });

  // Forehead & cheek expression lines (tapered ink)
  drawTaperedInk(ctx, [[218, 226], [268, 222], [318, 226]], {
    width: 2.8,
    color: "rgba(44, 28, 18, 0.42)",
    seed: 708,
  });
  drawTaperedInk(ctx, [[268, 266], [262, 326], [282, 334]], {
    width: 4.6,
    color: "#3A261A",
    seed: 709,
  });

  // Grave brows & calm eyes
  drawTaperedInk(ctx, [[188, 258], [244, 264]], { width: 8, color: "#1A130E", seed: 710 });
  drawTaperedInk(ctx, [[348, 258], [292, 264]], { width: 8, color: "#1A130E", seed: 711 });

  if (blink) {
    drawTaperedInk(ctx, [[204, 288], [236, 288]], { width: 5.5, color: "#16100C", seed: 712 });
    drawTaperedInk(ctx, [[300, 288], [332, 288]], { width: 5.5, color: "#16100C", seed: 713 });
  } else {
    for (const ex of [220, 316]) {
      ctx.fillStyle = "#140F0C";
      ctx.beginPath();
      ctx.arc(ex, 288, 9.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#F5DFB3";
      ctx.beginPath();
      ctx.arc(ex + 3, 285, 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Mustache & calm mouth
  drawTaperedInk(ctx, [[222, 354], [268, 340], [314, 354]], {
    width: 9,
    color: "#2D211A",
    seed: 714,
  });
  drawTaperedInk(ctx, [[242, 378], [268, 374], [294, 378]], {
    width: 5.2,
    color: "#1B130F",
    seed: 715,
  });

  ctx.restore();
  ctx.restore();
}

export function drawHikerTrailOTS(ctx, t, opts = {}) {
  const { x = 190, y = 480, scale = 1.0, poleSwing = 0 } = opts;
  const m = M();
  const strideBob = Math.sin(t * 2.8) * 6;

  ctx.save();
  ctx.translate(x, y + strideBob);
  ctx.scale(scale, scale);

  // Sweeping headlamp light beam cast ahead into forest mist
  const sweepAng = -0.14 + Math.sin(t * 0.9) * 0.08;
  ctx.save();
  ctx.translate(228, 128);
  ctx.rotate(sweepAng);
  const beam = ctx.createRadialGradient(0, 0, 12, 380, -40, 640);
  beam.addColorStop(0, "rgba(220, 240, 218, 0.36)");
  beam.addColorStop(0.55, "rgba(116, 152, 122, 0.14)");
  beam.addColorStop(1, "rgba(11, 20, 13, 0)");
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(680, -290);
  ctx.lineTo(680, 220);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Articulated 2-bone IK right arm holding aluminum trekking pole (drawn clearly outside right shoulder)
  const armRoot = [368, 356];
  const handTarget = [504 + Math.sin(t * 2.8 + poleSwing) * 16, 562 + Math.cos(t * 2.8) * 12];
  const ik = m.solveIK2Bone(armRoot, handTarget, 148, 138, -1);
  // Trekking pole shaft & grip
  drawTaperedInk(
    ctx,
    [
      [ik.end[0] + 6, ik.end[1] - 32],
      [ik.end[0] + 54, ik.end[1] + 420],
    ],
    { width: 8.5, color: "#8BA88E", seed: 760 }
  );
  // Proper round-capped jacket sleeve
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(ik.root[0], ik.root[1]);
  ctx.lineTo(ik.joint[0], ik.joint[1]);
  ctx.lineTo(ik.end[0], ik.end[1]);
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 68;
  ctx.stroke();
  ctx.strokeStyle = "#2E4332";
  ctx.lineWidth = 52;
  ctx.stroke();
  ctx.restore();
  // Gloved hand gripping pole handle
  ctx.fillStyle = "#19261C";
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.arc(ik.end[0] + 4, ik.end[1], 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Hiker shoulders/jacket from behind
  ctx.beginPath();
  ctx.moveTo(32, 960);
  ctx.lineTo(64, 344);
  ctx.bezierCurveTo(96, 264, 344, 264, 382, 344);
  ctx.lineTo(418, 960);
  ctx.closePath();
  ctx.fillStyle = "#243728";
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.strokeStyle = C.inkLine;
  ctx.stroke();

  // Head + knit beanie + headlamp strap (seen from 3/4 back)
  ctx.beginPath();
  ctx.ellipse(222, 174, 78, 86, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#19281C";
  ctx.fill();
  ctx.stroke();
  // Knit ribbing lines
  drawTaperedInk(ctx, [[156, 152], [222, 136], [288, 152]], {
    width: 4.5,
    color: "#3F5843",
    seed: 764,
  });
  // Headlamp elastic strap + glowing rim on side
  ctx.fillStyle = "#A6C2A7";
  ctx.fillRect(148, 182, 148, 14);
  ctx.strokeRect(148, 182, 148, 14);

  // Bulky 60L Indonesian carrier backpack with rolled sleeping mat + cross-hatched pockets
  const packPoly = [
    [62, 290],
    [382, 290],
    [402, 768],
    [44, 768],
  ];
  roundRectPath(ctx, 56, 286, 334, 492, 36);
  ctx.fillStyle = C.phosphorWash;
  ctx.fill();
  ctx.lineWidth = 8.5;
  ctx.strokeStyle = C.inkLine;
  ctx.stroke();

  // Lit upper-left lid plane + anchored cross-hatching on lower shadow half
  roundRectPath(ctx, 74, 296, 298, 128, 26);
  ctx.fillStyle = "#5F7E63";
  ctx.fill();
  ctx.lineWidth = 6;
  ctx.stroke();
  drawAnchoredHatch(ctx, packPoly, {
    spacing: 13,
    angleDeg: -38,
    cross: true,
    color: "rgba(10, 16, 11, 0.36)",
    seed: 766,
  });

  // Rolled foam sleeping mat strapped on top of carrier
  roundRectPath(ctx, 36, 232, 374, 66, 30);
  ctx.fillStyle = "#2E4332";
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.stroke();
  drawTaperedInk(ctx, [[118, 232], [118, 298]], { width: 8, color: "#111A13", seed: 767 });
  drawTaperedInk(ctx, [[326, 232], [326, 298]], { width: 8, color: "#111A13", seed: 768 });

  // Vertical compression straps & lower pocket seam
  ctx.fillStyle = "#162218";
  ctx.fillRect(128, 392, 24, 370);
  ctx.fillRect(292, 392, 24, 370);
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(64, 590);
  ctx.lineTo(384, 590);
  ctx.stroke();
  ctx.restore();
}

export function drawRedBoundaryClothOnBranch(ctx, t, opts = {}) {
  const { x = 768, y = 418 } = opts;
  const m = M();
  const windDrive = (tt) => Math.sin(tt * 2.6) * 26 + Math.cos(tt * 1.4) * 12;
  const tipLag = m.laggedFollowThrough(windDrive, t, { lag: 0.16, samples: 5 });

  ctx.save();
  // Gnarled branch extending from right pine trunk
  drawTaperedInk(
    ctx,
    [
      [1040, y - 54],
      [918, y - 22],
      [x + 28, y + 6],
      [x - 62, y + 32],
    ],
    { width: 22, pressure: 0.25, wobble: 1.2, color: "#0D170F", seed: 780 }
  );
  drawTaperedInk(
    ctx,
    [
      [1018, y - 58],
      [884, y - 24],
      [x + 12, y],
    ],
    { width: 4.2, color: "rgba(166, 194, 167, 0.34)", seed: 781 }
  );

  // Tied red boundary cloth (kain merah penanda batas) fluttering via laggedFollowThrough
  const knotX = x + 16;
  const knotY = y + 8;
  // Left tail
  ctx.beginPath();
  ctx.moveTo(knotX - 10, knotY + 4);
  ctx.quadraticCurveTo(knotX - 38 + tipLag * 0.45, knotY + 86, knotX - 64 + tipLag, knotY + 186);
  ctx.lineTo(knotX - 24 + tipLag, knotY + 196);
  ctx.quadraticCurveTo(knotX - 2 + tipLag * 0.4, knotY + 92, knotX + 14, knotY + 12);
  ctx.closePath();
  ctx.fillStyle = C.alertRed;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = C.inkLine;
  ctx.stroke();

  // Right shorter tail
  ctx.beginPath();
  ctx.moveTo(knotX + 6, knotY + 6);
  ctx.quadraticCurveTo(knotX + 24 + tipLag * 0.5, knotY + 68, knotX + 10 + tipLag * 0.85, knotY + 148);
  ctx.lineTo(knotX + 42 + tipLag * 0.85, knotY + 142);
  ctx.quadraticCurveTo(knotX + 46 + tipLag * 0.45, knotY + 66, knotX + 24, knotY + 4);
  ctx.closePath();
  ctx.fillStyle = "#B72D24";
  ctx.fill();
  ctx.stroke();

  // Tight cloth knot wrapped physically around branch
  roundRectPath(ctx, knotX - 16, knotY - 12, 42, 30, 10);
  ctx.fillStyle = C.alertRed;
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

export function drawTentInteriorScene(ctx, t, opts = {}) {
  const { shadowAlpha = 0.92 } = opts;
  const m = M();

  // Layered dark tent backdrop
  ctx.fillStyle = "#08100A";
  ctx.fillRect(-140, -140, W + 280, H + 280);

  // Translucent ribbed nylon flysheet walls (left panel + lit right panel)
  const leftWall = [
    [-80, 1490],
    [128, 220],
    [540, 220],
    [540, 1490],
  ];
  const rightWall = [
    [540, 220],
    [952, 220],
    [1160, 1490],
    [540, 1490],
  ];

  ctx.fillStyle = "#16261A";
  ctx.beginPath();
  ctx.moveTo(leftWall[0][0], leftWall[0][1]);
  for (let i = 1; i < leftWall.length; i++) ctx.lineTo(leftWall[i][0], leftWall[i][1]);
  ctx.closePath();
  ctx.fill();
  drawAnchoredHatch(ctx, leftWall, {
    spacing: 16,
    angleDeg: -64,
    color: "rgba(6, 11, 7, 0.34)",
    seed: 801,
  });

  ctx.fillStyle = "#223827";
  ctx.beginPath();
  ctx.moveTo(rightWall[0][0], rightWall[0][1]);
  for (let i = 1; i < rightWall.length; i++) ctx.lineTo(rightWall[i][0], rightWall[i][1]);
  ctx.closePath();
  ctx.fill();
  drawAnchoredHatch(ctx, rightWall, {
    spacing: 18,
    angleDeg: 64,
    color: "rgba(10, 18, 12, 0.25)",
    seed: 802,
  });

  // Fiberglass ridge poles & tent seam
  drawTaperedInk(ctx, [[128, 220], [540, 198], [952, 220]], { width: 10, color: "#0B130C", seed: 803 });
  drawTaperedInk(ctx, [[540, 200], [540, 1480]], { width: 11, color: "#0C150E", seed: 804 });
  // Zipper pull tab
  roundRectPath(ctx, 526, 840, 28, 42, 6);
  ctx.fillStyle = "#48634C";
  ctx.fill();
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 4;
  ctx.stroke();

  // Groundsheet mat + sleeping bag fold with contact shadow
  ctx.fillStyle = "#0F1A11";
  ctx.fillRect(-80, 1240, W + 160, 300);
  m.drawContactShadow(ctx, 210, 1340, 220, 44, { alpha: 0.62, rgb: "4, 8, 5" });

  // MOTIONLESS HUMAN SHADOW cast through translucent right tent wall!
  ctx.save();
  ctx.translate(566, 366);
  // Soft diffused backlight halo on fabric behind shadow
  const backGlow = ctx.createRadialGradient(186, 320, 40, 186, 320, 330);
  backGlow.addColorStop(0, "rgba(166, 194, 167, 0.22)");
  backGlow.addColorStop(1, "rgba(22, 38, 26, 0)");
  ctx.fillStyle = backGlow;
  ctx.fillRect(-90, -40, 540, 740);

  ctx.globalAlpha = shadowAlpha;
  ctx.fillStyle = "rgba(6, 11, 7, 0.90)";
  ctx.beginPath();
  ctx.moveTo(64, 650);
  ctx.bezierCurveTo(78, 450, 96, 310, 112, 248);
  ctx.bezierCurveTo(132, 194, 248, 194, 268, 248);
  ctx.bezierCurveTo(286, 312, 302, 450, 318, 650);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(190, 134, 58, 68, 0.04, 0, Math.PI * 2);
  ctx.fill();

  // Fabric fold seams crossing over the shadow so it reads unmistakably OUTSIDE the flysheet
  ctx.strokeStyle = "rgba(38, 60, 43, 0.42)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(10, 380);
  ctx.lineTo(360, 320);
  ctx.moveTo(20, 520);
  ctx.lineTo(370, 466);
  ctx.stroke();
  ctx.restore();

  // Seated startled hiker on left foreground staring up-right at the exterior shadow
  ctx.save();
  ctx.translate(92, 658);
  const bodyPoly = [
    [16, 800],
    [54, 412],
    [176, 356],
    [298, 412],
    [336, 800],
  ];
  ctx.beginPath();
  ctx.moveTo(16, 800);
  ctx.lineTo(54, 412);
  ctx.bezierCurveTo(80, 344, 272, 344, 298, 412);
  ctx.lineTo(336, 800);
  ctx.closePath();
  ctx.fillStyle = "#3B533F";
  ctx.fill();
  ctx.lineWidth = 8.5;
  ctx.strokeStyle = "#080D09";
  ctx.stroke();
  drawAnchoredHatch(ctx, bodyPoly, {
    spacing: 12,
    angleDeg: -38,
    color: "rgba(8, 13, 9, 0.36)",
    seed: 811,
  });

  // Neck buff
  ctx.beginPath();
  ctx.moveTo(86, 376);
  ctx.quadraticCurveTo(176, 432, 266, 376);
  ctx.lineTo(274, 480);
  ctx.quadraticCurveTo(176, 528, 78, 480);
  ctx.closePath();
  ctx.fillStyle = "#1F2E22";
  ctx.fill();
  ctx.stroke();

  // Head & beanie
  ctx.beginPath();
  ctx.moveTo(104, 256);
  ctx.bezierCurveTo(104, 174, 256, 174, 256, 256);
  ctx.bezierCurveTo(260, 336, 224, 384, 180, 394);
  ctx.bezierCurveTo(136, 384, 100, 336, 104, 256);
  ctx.closePath();
  ctx.fillStyle = "#CDE2CC";
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(96, 248);
  ctx.bezierCurveTo(96, 164, 256, 158, 264, 232);
  ctx.bezierCurveTo(224, 208, 144, 208, 96, 248);
  ctx.closePath();
  ctx.fillStyle = "#18261B";
  ctx.fill();
  ctx.stroke();

  // Startled eye staring right-upward
  drawTaperedInk(ctx, [[182, 256], [238, 246]], { width: 6.8, color: "#080D09", seed: 814 });
  ctx.beginPath();
  ctx.ellipse(212, 276, 17, 12, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#F4FBF3";
  ctx.fill();
  ctx.lineWidth = 4.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(218, 273, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = "#080D09";
  ctx.fill();
  ctx.restore();

  // Directional NightShot IR cone illuminating tent wall
  const tentIr = ctx.createRadialGradient(640, 740, 30, 640, 740, 760);
  tentIr.addColorStop(0, "rgba(220, 240, 218, 0.28)");
  tentIr.addColorStop(0.5, "rgba(62, 87, 66, 0.14)");
  tentIr.addColorStop(1, "rgba(5, 9, 6, 0.94)");
  ctx.fillStyle = tentIr;
  ctx.fillRect(-200, -200, W + 400, H + 400);
}

// ============================================================================
// 5. FORENSIC BRACKETS & TACTILE PAMALI LERENG FIELD-NOTE SLIP (No scale(0)!)
// ============================================================================

export function drawForensicBrackets(ctx, opts = {}) {
  const {
    cx = 684,
    cy = 626,
    bw = 344,
    bh = 496,
    arm = 62,
    enterP = 1,
    pulse = 1,
    lineWidth = 8,
  } = opts;
  if (enterP <= 0.01) return;
  const brScale = lerp(1.24, 1.0, ease("expo.out", enterP));
  const w = bw * brScale;
  const h = bh * brScale;
  const x0 = cx - w * 0.5;
  const x1 = cx + w * 0.5;
  const y0 = cy - h * 0.5;
  const y1 = cy + h * 0.5;

  ctx.save();
  ctx.strokeStyle = `rgba(217, 59, 48, ${(clamp01(enterP) * pulse).toFixed(3)})`;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = "square";
  ctx.beginPath();
  ctx.moveTo(x0, y0 + arm);
  ctx.lineTo(x0, y0);
  ctx.lineTo(x0 + arm, y0);
  ctx.moveTo(x1 - arm, y0);
  ctx.lineTo(x1, y0);
  ctx.lineTo(x1, y0 + arm);
  ctx.moveTo(x0, y1 - arm);
  ctx.lineTo(x0, y1);
  ctx.lineTo(x0 + arm, y1);
  ctx.moveTo(x1 - arm, y1);
  ctx.lineTo(x1, y1);
  ctx.lineTo(x1, y1 - arm);
  ctx.stroke();

  // Subtle center crosshair ticks
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.52 * clamp01(enterP);
  ctx.beginPath();
  ctx.moveTo(cx - 14, cy);
  ctx.lineTo(cx + 14, cy);
  ctx.moveTo(cx, cy - 14);
  ctx.lineTo(cx, cy + 14);
  ctx.stroke();
  ctx.restore();
}

export function drawPamaliFieldNoteSlip(ctx, opts = {}) {
  const {
    x = 186,
    y = 974,
    w = 818,
    h = 294,
    header = "PAMALI LERENG · POS 3",
    lines = [
      { text: "Menghitung ulang jumlah rombongan", accent: false },
      { text: "lewat jam 12 dipercaya “mengundang”", accent: false },
      { text: "yang tak tercatat ikut bermalam.", accent: true },
    ],
    leaderFrom = [684, 874], // bracket bottom anchor
    leaderP = 1,
    cardP = 1,
  } = opts;
  const m = M();

  // 1. Self-drawing tapered curved spline leader from bracket to card
  if (leaderP > 0.01 && leaderFrom) {
    const targetPt = [x + w * 0.61, y - 4];
    const midPt = [lerp(leaderFrom[0], targetPt[0], 0.5) + 26, lerp(leaderFrom[1], targetPt[1], 0.5)];
    const sp = m.createSpline([leaderFrom, midPt, targetPt]);
    const pts = sp.slice(0, ease("power4.out", leaderP), 6);
    if (pts.length >= 2) {
      drawTaperedInk(ctx, pts, {
        width: 5.5,
        pressure: 0.22,
        taperStart: 0.12,
        taperEnd: 0.08,
        wobble: 0.35,
        color: C.alertRed,
        seed: 901,
      });
      // Anchor pin dot at start
      ctx.fillStyle = C.alertRed;
      ctx.beginPath();
      ctx.arc(leaderFrom[0], leaderFrom[1], 7.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  if (cardP <= 0.01) return;
  const ep = ease("power4.out", cardP);
  // Tactile clip + subtle oversize settle (1.04x -> 1.0x, zero scale(0) pop)
  const settleScale = lerp(1.04, 1.0, ep);
  const slideY = lerp(18, 0, ep);
  const notch = 26;

  ctx.save();
  ctx.translate(x + w * 0.5, y + h * 0.5 + slideY);
  ctx.scale(settleScale, settleScale);
  ctx.translate(-(x + w * 0.5), -(y + h * 0.5));

  // Progressive vertical clip reveal
  ctx.beginPath();
  ctx.rect(x - 16, y - 16, w + 32, (h + 34) * ep);
  ctx.clip();

  // Hard archival drop shadow
  ctx.fillStyle = "rgba(4, 7, 5, 0.72)";
  ctx.beginPath();
  ctx.moveTo(x + 10, y + 12);
  ctx.lineTo(x + w - notch + 10, y + 12);
  ctx.lineTo(x + w + 10, y + notch + 12);
  ctx.lineTo(x + w + 10, y + h + 12);
  ctx.lineTo(x + 10, y + h + 12);
  ctx.closePath();
  ctx.fill();

  // Notched archival field-note polygon (cut top-right corner, tactile tape slip)
  const cardPoly = [
    [x, y],
    [x + w - notch, y],
    [x + w, y + notch],
    [x + w, y + h],
    [x, y + h],
  ];
  ctx.beginPath();
  ctx.moveTo(cardPoly[0][0], cardPoly[0][1]);
  for (let i = 1; i < cardPoly.length; i++) ctx.lineTo(cardPoly[i][0], cardPoly[i][1]);
  ctx.closePath();
  ctx.fillStyle = "rgba(16, 22, 17, 0.96)";
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = C.pamaliAmber;
  ctx.stroke();

  // Left amber archival spine strip with anchored hatching
  const spinePoly = [
    [x, y],
    [x + 22, y],
    [x + 22, y + h],
    [x, y + h],
  ];
  ctx.fillStyle = C.pamaliAmber;
  ctx.fillRect(x, y, 22, h);
  drawAnchoredHatch(ctx, spinePoly, {
    spacing: 9,
    angleDeg: -45,
    color: "rgba(10, 16, 11, 0.34)",
    lineWidth: 2,
    seed: 905,
  });

  // Subtle archival paper hatching across card body
  drawAnchoredHatch(ctx, cardPoly, {
    spacing: 24,
    angleDeg: 0,
    color: "rgba(220, 240, 218, 0.035)",
    lineWidth: 1.2,
    seed: 906,
  });

  // Inner top hairline + header label
  ctx.font = '600 28px "IBM Plex Mono", monospace';
  ctx.fillStyle = C.pamaliAmber;
  ctx.fillText(header, x + 46, y + 58);

  ctx.fillStyle = "rgba(226, 170, 89, 0.34)";
  ctx.fillRect(x + 46, y + 78, w - 84, 2);
  ctx.fillStyle = "rgba(226, 170, 89, 0.16)";
  ctx.fillRect(x + 46, y + 84, w - 84, 1);

  // Body lines (33px Plus Jakarta Sans, generous padding)
  lines.forEach((ln, idx) => {
    ctx.font = `${ln.accent ? 700 : 500} 33px "Plus Jakarta Sans", sans-serif`;
    ctx.fillStyle = ln.accent ? C.pamaliAmber : "#EEF6EE";
    ctx.fillText(ln.text, x + 46, y + 136 + idx * 49);
  });

  ctx.restore();
}

// ============================================================================
// 6. DIEGETIC CAMCORDER HUD & FIXED CAPTION BAND
// ============================================================================

export function drawDiegeticHud(ctx, opts = {}) {
  const {
    mode = "REC",
    rightLabel = "NIGHTSHOT",
    timecode = "12 NOV 2003 · 02:18:14",
    progress = 0.25,
    amber = false,
    paused = false,
    t = 0,
  } = opts;

  ctx.save();
  if (mode === "PAUSED") {
    roundRectPath(ctx, 64, 56, 254, 62, 8);
    ctx.fillStyle = "rgba(24, 13, 12, 0.94)";
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = C.alertRed;
    ctx.stroke();

    ctx.font = '600 30px "IBM Plex Mono", monospace';
    ctx.fillStyle = "#F08A80";
    ctx.fillText("II PAUSED", 96, 97);
  } else {
    const recBlink = Math.floor(t * 2) % 2 === 0 ? 1 : 0.28;
    ctx.fillStyle = `rgba(217, 59, 48, ${recBlink})`;
    ctx.beginPath();
    ctx.arc(82, 86, 13, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 30px "IBM Plex Mono", monospace';
    ctx.fillStyle = amber ? "#F0DFC2" : C.flashPale;
    ctx.fillText("REC · SP", 110, 97);
  }

  ctx.font = '600 30px "IBM Plex Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillStyle = amber ? C.pamaliAmber : paused ? C.flashPale : C.phosphorLit;
  ctx.fillText(rightLabel, W - 64, 97);
  ctx.textAlign = "left";

  // Dark bottom tape scrim right above caption band
  const scrim = ctx.createLinearGradient(0, 1280, 0, 1460);
  scrim.addColorStop(0, "rgba(5, 9, 6, 0)");
  scrim.addColorStop(1, "rgba(5, 9, 6, 0.94)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 1280, W, 180);

  // Lower tape timecode + scrubber strip (y=1358..1418)
  ctx.font = '600 28px "IBM Plex Mono", monospace';
  ctx.fillStyle = paused ? C.alertSoft : amber ? "#C9B290" : C.phosphorLit;
  ctx.fillText(timecode, 64, 1384);

  const trackX = 64;
  const trackW = W - 128;
  const trackY = 1412;
  ctx.fillStyle = amber ? "#362A1F" : "#253828";
  ctx.fillRect(trackX, trackY, trackW, 7);
  ctx.fillStyle = amber ? C.pamaliAmber : C.alertRed;
  ctx.fillRect(trackX, trackY, trackW * clamp01(progress), 7);
  ctx.beginPath();
  ctx.arc(trackX + trackW * clamp01(progress), trackY + 3.5, 11, 0, Math.PI * 2);
  ctx.fillStyle = amber ? "#FFF0C4" : C.flashPale;
  ctx.fill();
  ctx.restore();
}

export function drawCaptions(ctx, activeCaption, opts = {}) {
  const { handle = null, handleAlpha = 0 } = opts;

  ctx.fillStyle = "rgba(5, 9, 6, 0.96)";
  ctx.fillRect(0, 1456, W, H - 1456);

  if (activeCaption) {
    ctx.save();
    const fontSize = 48;
    const lineHeight = 66;
    const totalH = activeCaption.lines.length * lineHeight;
    const startY = 1575 - totalH * 0.5 + 38;

    activeCaption.lines.forEach((segments, idx) => {
      // Auto-scale font size smoothly if a clause ever exceeds the 952px caption safe width
      let lineSize = fontSize;
      const measureLine = (sz) => {
        let sum = 0;
        const arr = segments.map((seg) => {
          ctx.font = `${seg.accent ? 700 : 600} ${sz}px "Plus Jakarta Sans", sans-serif`;
          const w = ctx.measureText(seg.text).width;
          sum += w;
          return { ...seg, w };
        });
        return { sum, arr };
      };
      let res = measureLine(lineSize);
      while (res.sum > CAPTION_REGION.width && lineSize > 34) {
        lineSize -= 2;
        res = measureLine(lineSize);
      }
      let x = (W - res.sum) * 0.5;
      const y = startY + idx * lineHeight;
      for (const seg of res.arr) {
        ctx.font = `${seg.accent ? 700 : 600} ${lineSize}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle =
          seg.accent === "amber" ? C.pamaliAmber : seg.accent === "red" ? C.alertSoft : "#EEF6EE";
        ctx.fillText(seg.text, x, y);
        x += seg.w;
      }
    });
    ctx.restore();
  }

  // Optional closing account handle from ACCOUNTS.json
  if (handle && handleAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = clamp01(handleAlpha);
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    ctx.textAlign = "center";
    ctx.fillStyle = C.phosphorLit;
    ctx.fillText(handle, W * 0.5, 1716);
    ctx.restore();
  }
}

// ============================================================================
// 7. CROSS-COMPOSITED ANALOG TRANSITION ENGINE (T01 - T08, Zero Blank Frames)
// ============================================================================

export function renderTransition(ctx, id, p, prevFn, nextFn, t) {
  const u = clamp01(p);
  const m = M();

  // Clip transitions cleanly above the fixed caption band so subtitles never glitch
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, W, 1460);
  ctx.clip();

  if (id === "T01") {
    // Family A: Hi8 Tracking-Tear Cut (cross-cut at midpoint + horizontal phosphor/red tear bars)
    if (u < 0.5) prevFn(ctx);
    else nextFn(ctx);
    const tearIntensity = Math.sin(u * Math.PI);
    drawTrackingTear(ctx, t, tearIntensity);
  } else if (id === "T02") {
    // Family A: Tape-Stop Dip & Rewind Jolt (vertical sync slip + damped lock)
    const slip = Math.sin(u * Math.PI) * 54;
    ctx.save();
    ctx.translate(0, u < 0.5 ? -slip : slip * 0.6);
    if (u < 0.5) prevFn(ctx);
    else nextFn(ctx);
    ctx.restore();
    drawTrackingTear(ctx, t, Math.sin(u * Math.PI) * 0.85);
  } else if (id === "T03") {
    // Family B: Headlamp / IR Flash-Wash Wipe
    if (u < 0.52) prevFn(ctx);
    else nextFn(ctx);
    const flashEnv = Math.pow(Math.sin(u * Math.PI), 1.4);
    const sweepX = lerp(-240, W + 240, u);
    const g = ctx.createRadialGradient(sweepX, 740, 40, sweepX, 740, 880);
    g.addColorStop(0, `rgba(220, 240, 218, ${(0.88 * flashEnv).toFixed(3)})`);
    g.addColorStop(0.55, `rgba(166, 194, 167, ${(0.42 * flashEnv).toFixed(3)})`);
    g.addColorStop(1, "rgba(11, 20, 13, 0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, 1460);
  } else if (id === "T04") {
    // Family B: NightShot Shutter / Iris Snap
    const open = u < 0.5 ? 1 - ease("power3.in", u * 2) : ease("expo.out", (u - 0.5) * 2);
    if (u < 0.5) prevFn(ctx);
    else nextFn(ctx);
    const r = Math.max(24, open * 1120);
    ctx.save();
    ctx.fillStyle = C.nightVoid;
    ctx.beginPath();
    ctx.rect(0, 0, W, 1460);
    ctx.arc(W * 0.5, 730, r, 0, Math.PI * 2, true);
    ctx.fill();
    ctx.restore();
  } else if (id === "T05") {
    // Family C: Velocity-Handoff Trail Whip-Pan
    const ep = ease("power3.inOut", u);
    const shift = ep * W;
    ctx.save();
    ctx.translate(-shift, 0);
    prevFn(ctx);
    ctx.restore();
    ctx.save();
    ctx.translate(W - shift, 0);
    nextFn(ctx);
    ctx.restore();
  } else if (id === "T06") {
    // Family C: Foreground Hatched Pine & Mist Wipe-By (full height 0..1460)
    const ep = ease("power2.inOut", u);
    const wiperX = lerp(W + 240, -440, ep);
    if (ep < 0.5) prevFn(ctx);
    else nextFn(ctx);

    // Sweeping dark bark trunk + mist trailing band covering seam cleanly
    const trunkPoly = [
      [wiperX, 0],
      [wiperX + 360, 0],
      [wiperX + 410, 1460],
      [wiperX - 40, 1460],
    ];
    ctx.fillStyle = "#060B07";
    ctx.beginPath();
    ctx.moveTo(trunkPoly[0][0], trunkPoly[0][1]);
    for (let i = 1; i < trunkPoly.length; i++) ctx.lineTo(trunkPoly[i][0], trunkPoly[i][1]);
    ctx.closePath();
    ctx.fill();
    drawAnchoredHatch(ctx, trunkPoly, {
      spacing: 20,
      angleDeg: 84,
      color: "rgba(166, 194, 167, 0.14)",
      seed: 940,
    });
    const mistTrail = ctx.createLinearGradient(wiperX - 240, 0, wiperX + 540, 0);
    mistTrail.addColorStop(0, "rgba(166, 194, 167, 0)");
    mistTrail.addColorStop(0.5, "rgba(166, 194, 167, 0.24)");
    mistTrail.addColorStop(1, "rgba(166, 194, 167, 0)");
    ctx.fillStyle = mistTrail;
    ctx.fillRect(wiperX - 240, 0, 780, 1460);
  } else if (id === "T07") {
    // Family D: Warm-Amber <-> NightShot OKLCH Cut
    if (u < 0.5) prevFn(ctx);
    else nextFn(ctx);
    const wash = Math.sin(u * Math.PI);
    const tint = m.lerpOklch(C.pamaliAmber, C.phosphorWash, u);
    ctx.save();
    ctx.globalAlpha = 0.24 * wash;
    ctx.fillStyle = tint;
    ctx.fillRect(0, 0, W, 1460);
    ctx.restore();
    drawTrackingTear(ctx, t, wash * 0.55);
  } else {
    // T08 Family D: Forensic Freeze-Lock Push (handled inline or via quick tear lock)
    if (u < 0.5) prevFn(ctx);
    else nextFn(ctx);
    drawTrackingTear(ctx, t, Math.sin(u * Math.PI) * 0.9);
  }

  ctx.restore();
}
