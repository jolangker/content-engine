// Lab Koby v2 — Four Independent 1080x1920 Static Studies + 17.2s High-Impact Narrated Motion Pilot (Afri Voice).
// Powered by MarkKit + MotionKit: caption-safe Camera2D, impulseTrain wall flex, OKLCH shifts,
// laggedFollowThrough antennae, drawSmearArc, drawDappledLight, drawContactShadow, drawSpecularSweep,
// darkMode Koby sticker rim, 3-layer cutaways, and zero-scale(0) oversize callout entrances.

import {
  W,
  H,
  COLORS,
  INK,
  MarkKit,
  MotionKit,
  clamp,
  clamp01,
  lerp,
  prog,
  easeOutExpo,
  easeInOutCubic,
  easeInOutQuart,
  logZoom,
  springAt,
  createLabCamera,
  getTextures,
  rr,
  polyPath,
  drawAnchoredHatch,
  drawTaperedSplineArrow,
  drawDarkGridStage,
  finishTexturedCardFrame,
  drawKoby,
  drawAsymHeader,
  drawAsymCaption,
  buildCaptionGroups,
  drawTimedCaptionAt,
  drawCalloutC1,
  drawCalloutC2,
  drawCalloutC3,
  drawCalloutC4,
  drawImpactStarburst,
  drawActionSpeedLines,
  drawElectricStingSpikes,
  renderTransition,
} from "./kit.js";

// Exact measured word timestamps from approved ElevenLabs eleven_v4 Afri take (request 5906e9d3ed75ca11c1b2, 16.64s, 50 words)
export const PILOT_WORDS = [
  { word: "Baru", start: 0.08, end: 0.28 },
  { word: "ngiris", start: 0.32, end: 0.56 },
  { word: "bawang", start: 0.64, end: 0.88 },
  { word: "dikit", start: 0.92, end: 1.36 },
  { word: "aja,", start: 1.44, end: 1.8 },
  { word: "kok", start: 1.92, end: 2.0 },
  { word: "mata", start: 2.08, end: 2.24 },
  { word: "lu", start: 2.32, end: 2.4 },
  { word: "bisa", start: 2.453, end: 2.56 },
  { word: "langsung", start: 2.64, end: 2.8 },
  { word: "banjir", start: 2.88, end: 3.12 },
  { word: "air", start: 3.2, end: 3.28 },
  { word: "mata?!", start: 3.36, end: 3.88 },
  { word: "Begitu", start: 4.12, end: 4.4 },
  { word: "pisau", start: 4.56, end: 4.8 },
  { word: "membelah", start: 4.88, end: 5.2 },
  { word: "sel", start: 5.28, end: 5.36 },
  { word: "bawang,", start: 5.44, end: 5.92 },
  { word: "cairan", start: 6.0, end: 6.32 },
  { word: "dan", start: 6.4, end: 6.48 },
  { word: "enzimnya", start: 6.56, end: 6.96 },
  { word: "langsung", start: 7.04, end: 7.36 },
  { word: "pecah", start: 7.48, end: 7.76 },
  { word: "jadi", start: 7.84, end: 8.0 },
  { word: "uap", start: 8.08, end: 8.16 },
  { word: "belerang", start: 8.24, end: 8.48 },
  { word: "ringan!", start: 8.56, end: 9.04 },
  { word: "Pas", start: 9.248, end: 9.28 },
  { word: "nyentuh", start: 9.32, end: 9.6 },
  { word: "mata,", start: 9.64, end: 10.16 },
  { word: "uap", start: 10.2, end: 10.4 },
  { word: "ini", start: 10.48, end: 10.56 },
  { word: "berubah", start: 10.64, end: 10.88 },
  { word: "jadi", start: 11.0, end: 11.12 },
  { word: "asam", start: 11.2, end: 11.36 },
  { word: "tipis", start: 11.44, end: 11.68 },
  { word: "yang", start: 11.76, end: 12.0 },
  { word: "perih", start: 12.12, end: 12.4 },
  { word: "banget!", start: 12.48, end: 12.88 },
  { word: "Makanya", start: 12.949, end: 13.44 },
  { word: "rendam", start: 13.6, end: 13.84 },
  { word: "bawang", start: 13.92, end: 14.16 },
  { word: "di", start: 14.2, end: 14.24 },
  { word: "air", start: 14.32, end: 14.4 },
  { word: "es", start: 14.48, end: 14.56 },
  { word: "dulu", start: 14.64, end: 14.88 },
  { word: "ya,", start: 14.96, end: 15.2 },
  { word: "biar", start: 15.28, end: 15.44 },
  { word: "uapnya", start: 15.48, end: 15.76 },
  { word: "tenang!", start: 15.84, end: 16.64 },
];

const PILOT_GROUPS = buildCaptionGroups(PILOT_WORDS, 5, 28);

// Caption-Safe MotionKit Camera2D with damped trauma shakes & subtle snap-zoom kicks
const PILOT_CAMERA = createLabCamera({
  keyframes: [
    { t: 0.0, x: 540, y: 960, zoom: 1.0, focusBottomY: 1480 },
    { t: 0.48, x: 540, y: 960, zoom: 1.0, focusBottomY: 1480 },
    { t: 0.56, x: 560, y: 965, zoom: 1.045, ease: "expo.out", focusBottomY: 1480 },
    { t: 1.15, x: 540, y: 960, zoom: 1.0, ease: "power2.inOut", focusBottomY: 1480 },
    { t: 2.84, x: 540, y: 960, zoom: 1.0, focusBottomY: 1480 },
    { t: 2.96, x: 515, y: 950, zoom: 1.055, ease: "expo.out", focusBottomY: 1480 },
    { t: 3.85, x: 540, y: 960, zoom: 1.01, ease: "power2.inOut", focusBottomY: 1480 },
    { t: 4.86, x: 540, y: 960, zoom: 1.0, focusBottomY: 1480 },
    { t: 7.46, x: 540, y: 960, zoom: 1.0, focusBottomY: 1480 },
    { t: 7.56, x: 565, y: 970, zoom: 1.065, ease: "expo.out", focusBottomY: 1480 },
    { t: 8.35, x: 540, y: 960, zoom: 1.0, ease: "power2.inOut", focusBottomY: 1480 },
    { t: 12.1, x: 540, y: 960, zoom: 1.0, focusBottomY: 1480 },
    { t: 12.22, x: 520, y: 945, zoom: 1.06, ease: "expo.out", focusBottomY: 1480 },
    { t: 12.95, x: 540, y: 960, zoom: 1.0, ease: "power2.inOut", focusBottomY: 1480 },
    { t: 17.2, x: 540, y: 960, zoom: 1.0, focusBottomY: 1480 },
  ],
  shakes: [
    { t: 0.5, amp: 16, rotAmp: 0.008, decay: 16, freq: 44, seed: 101 },
    { t: 1.75, amp: 13, rotAmp: 0.006, decay: 16, freq: 42, seed: 102 },
    { t: 2.86, amp: 19, rotAmp: 0.01, decay: 15, freq: 46, seed: 103 },
    { t: 7.46, amp: 24, rotAmp: 0.012, decay: 14, freq: 48, seed: 104 },
    { t: 12.1, amp: 22, rotAmp: 0.011, decay: 14, freq: 48, seed: 105 },
    { t: 13.06, amp: 16, rotAmp: 0.008, decay: 15, freq: 42, seed: 106 },
  ],
});

// Pure deterministic knife height function (anticipate pullback -> swift chop!)
function knifeOffsetAt(t) {
  const c1 =
    t >= 0.24 && t <= 0.72
      ? MotionKit.anticipateThenMove(t, { t0: 0.24, duration: 0.28, from: 0, to: 62, anticipateFrac: 0.28, pullBack: 0.28, ease: "expo.out" }) *
        (1 - prog(t, 0.56, 0.72))
      : 0;
  const c2 =
    t >= 1.5 && t <= 1.98
      ? MotionKit.anticipateThenMove(t, { t0: 1.5, duration: 0.28, from: 0, to: 58, anticipateFrac: 0.28, pullBack: 0.28, ease: "expo.out" }) *
        (1 - prog(t, 1.82, 1.98))
      : 0;
  return Math.max(c1, c2);
}

// Pure deterministic Koby jump/recoil height for laggedFollowThrough antennae!
function kobyRecoilY(t) {
  if (t >= 2.84 && t < 3.45) {
    return -36 * Math.sin(prog(t, 2.84, 3.35) * Math.PI);
  }
  return 0;
}

// ============================================================================
// PILOT SCENE 1: INHABITED 5-LAYER KITCHEN HOOK (DAPPLED LIGHT + SMEAR + GLINT)
// ============================================================================
function drawKitchenStage(ctx, t, headerAlpha = 1) {
  const tex = getTextures(ctx);
  ctx.save();

  ctx.fillStyle = COLORS.warmCard;
  ctx.fillRect(-400, -400, W + 800, H + 800);

  // Layer 1: Architectural backsplash tiles + dappled warm sunlight + spice shelf + copper skillet
  ctx.strokeStyle = "rgba(25,22,36,0.065)";
  ctx.lineWidth = 3;
  for (let y = 420; y < 1120; y += 78) {
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(W - 40, y);
    ctx.stroke();
  }
  for (let x = 140; x < W; x += 156) {
    for (let row = 0; row < 8; row++) {
      const y0 = 420 + row * 78;
      const ox = (row % 2) * 78;
      ctx.beginPath();
      ctx.moveTo(x + ox, y0);
      ctx.lineTo(x + ox, y0 + 78);
      ctx.stroke();
    }
  }

  // Deterministic Dappled Morning Sunbeams (MotionKit)
  MotionKit.drawDappledLight(ctx, { x: 220, y: 0, width: 860, height: 1120 }, {
    count: 5,
    angleDeg: -24,
    alpha: 0.16,
    time: t,
    drift: 8,
    color: "#FFE08A",
    seed: "kitchen-sun",
  });

  // Wall Spice Shelf + Ceramic Jars (Inhabited Kitchen Backdrop)
  rr(ctx, 560, 468, 430, 24, 9, "#B4723C", INK, 6);
  // Salt & Pepper Jars with grounded shelf shadows
  MotionKit.drawContactShadow(ctx, 634, 468, 36, 8, { alpha: 0.22 });
  rr(ctx, 602, 392, 64, 76, 14, COLORS.paperWhite, INK, 5.5);
  rr(ctx, 608, 378, 52, 18, 6, COLORS.warmTeal, INK, 5);
  rr(ctx, 616, 420, 36, 22, 6, "#E2E8F0", null);

  MotionKit.drawContactShadow(ctx, 720, 468, 32, 8, { alpha: 0.22 });
  rr(ctx, 692, 404, 56, 64, 14, "#FDE68A", INK, 5.5);
  rr(ctx, 698, 390, 44, 17, 6, COLORS.coralPulse, INK, 5);

  // Hanging Copper Skillet + Wooden Spatula Rail
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(780, 342);
  ctx.lineTo(995, 342);
  ctx.moveTo(908, 342);
  ctx.lineTo(908, 438);
  ctx.moveTo(818, 342);
  ctx.lineTo(818, 420);
  ctx.stroke();

  // Spatula
  rr(ctx, 804, 412, 28, 62, 8, "#D99B66", INK, 5);

  // Copper skillet
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.arc(908, 502, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#FDBA74";
  ctx.beginPath();
  ctx.arc(908, 502, 38, 0, Math.PI * 2);
  ctx.fill();
  // Specular highlight arc on skillet
  ctx.strokeStyle = "rgba(255,255,255,0.65)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(908, 502, 50, -Math.PI * 0.78, -Math.PI * 0.38);
  ctx.stroke();

  // Layer 2: Impact Starburst BACK layer (behind Koby & onion so focal subjects stay 100% crisp!)
  drawImpactStarburst(ctx, 736, 1005, t - 0.5, {
    dur: 0.4,
    radius: 175,
    color: COLORS.coralPulse,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.acidLime,
    layer: "back",
  });
  drawImpactStarburst(ctx, 736, 1005, t - 1.75, {
    dur: 0.36,
    radius: 150,
    color: COLORS.kobyAmber,
    innerColor: "#FFFFFF",
    ringColor: COLORS.acidLime,
    layer: "back",
  });
  drawImpactStarburst(ctx, 290, 860, t - 2.86, {
    dur: 0.42,
    radius: 170,
    color: COLORS.skyCryo,
    innerColor: "#FFFFFF",
    ringColor: COLORS.skyCryo,
    layer: "back",
  });

  // Electric Pain/Tear Spikes behind Koby's head when tears burst!
  if (t >= 2.84 && t < 3.92) {
    drawElectricStingSpikes(ctx, 278, 800, 150, 1 - prog(t, 3.55, 3.92), COLORS.skyCryo, t);
  }

  // Koby with laggedFollowThrough neural antennae!
  const chop = knifeOffsetAt(t);
  const tearShock = t >= 2.84 ? springAt(t - 2.84, 18, 0.58) : 0;
  const kyOff = kobyRecoilY(t);
  const antFollowY = MotionKit.laggedFollowThrough(kobyRecoilY, t, { lag: 0.11, samples: 5 }) - kyOff;
  const kStretch = t >= 2.84 && t < 3.16 ? 1.2 : 1.0 - chop * 0.0022;

  drawKoby(ctx, 278, 978 + kyOff, 2.82, {
    stretchY: kStretch,
    bend: t >= 2.84 ? -0.16 * tearShock : 0.14,
    apron: true,
    hideLegs: true,
    lookX: 0.44,
    lookY: t >= 2.84 ? -0.1 : 0.14,
    handL: t >= 2.84 ? [-68, -28] : [-54, 42],
    handR: [80, 6 + chop * 0.36],
    antLagY: antFollowY * 0.45,
    eyes: t >= 2.84 ? "freeze" : "normal",
    tears: t >= 2.05 ? 1 : 0,
    bulb: t >= 2.84 ? COLORS.coralPulse : t >= 2.05 ? COLORS.skyCryo : COLORS.kobyAmber,
    mouth: t >= 2.84 ? "jawdrop" : "quiver",
    shiver: t >= 2.84 && t < 3.5 ? 5 : 0,
    t,
  });

  // Angled Asymmetric Kitchen Countertop + Shaker Cabinetry
  ctx.fillStyle = COLORS.warmCounter;
  polyPath(ctx, [
    [-120, 1132],
    [W + 120, 1096],
    [W + 120, H + 200],
    [-120, H + 200],
  ]);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-120, 1132);
  ctx.lineTo(W + 120, 1096);
  ctx.stroke();

  ctx.fillStyle = tex.amberDots;
  ctx.fillRect(0, 1140, W, 240);
  rr(ctx, 72, 1255, 340, 290, 22, "#64748B", INK, 7);
  rr(ctx, 192, 1310, 98, 22, 11, COLORS.kobyAmber, INK, 5.5);
  rr(ctx, 456, 1255, 552, 290, 22, "#64748B", INK, 7);
  rr(ctx, 682, 1310, 98, 22, 11, COLORS.kobyAmber, INK, 5.5);

  // Grounded Contact Shadow under Butcher Block
  MotionKit.drawContactShadow(ctx, 730, 1178, 290, 22, { alpha: 0.28 });

  // Butcher Block + Part-Anchored Wood Hatching
  rr(ctx, 452, 1106, 556, 66, 16, "#B4723C", INK, 7.5);
  drawAnchoredHatch(
    ctx,
    [
      [464, 1114],
      [996, 1114],
      [996, 1164],
      [464, 1164],
    ],
    { spacing: 18, angleDeg: -14, color: "rgba(69, 34, 14, 0.22)", lineWidth: 2.2, seed: 51 }
  );
  rr(ctx, 452, 1048, 556, 68, 16, "#DF9E63", INK, 7.5);

  // Whole Red Onion + Contact Shadow
  MotionKit.drawContactShadow(ctx, 908, 1076, 68, 14, { alpha: 0.28 });
  ctx.fillStyle = "#9D174D";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(908, 1018, 66, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(896, 960);
  ctx.lineTo(908, 924);
  ctx.lineTo(922, 960);
  ctx.fillStyle = "#84CC16";
  ctx.fill();
  ctx.stroke();

  // Halved Red Onion (3-layer cross-section clearly visible in front of starburst!)
  const ox = 736;
  const oy = 1074;
  MotionKit.drawContactShadow(ctx, ox, oy + 6, 112, 14, { alpha: 0.3 });
  ctx.beginPath();
  ctx.arc(ox, oy, 104, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = "#BE185D";
  ctx.fill();
  ctx.lineWidth = 7.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  [84, 64, 45].forEach((rad, ri) => {
    ctx.beginPath();
    ctx.arc(ox, oy - 3, rad, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = ri % 2 === 0 ? "#FDF2F8" : "#EC4899";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#9D174D";
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.arc(ox, oy - 4, 28, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = COLORS.darkCard;
  ctx.fill();

  // Chef Knife with Deterministic Motion Smear Arc + Specular Glint Sweep!
  const drawKnifeAt = (c, sampleT) => {
    const ch = knifeOffsetAt(sampleT);
    c.save();
    c.translate(596, 876 + ch);
    c.rotate(0.15 - ch * 0.003);
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(238, 22);
    c.quadraticCurveTo(202, 88, 0, 70);
    c.closePath();
    c.fillStyle = "#E2E8F0";
    c.fill();
    c.lineWidth = 7;
    c.strokeStyle = INK;
    c.stroke();

    // Specular metallic sheen sweep across blade
    const sheenP = (sampleT * 0.85 + 0.35) % 1;
    MotionKit.drawSpecularSweep(
      c,
      [
        [4, 4],
        [230, 24],
        [192, 82],
        [4, 66],
      ],
      sheenP,
      { bandWidth: 28, alpha: 0.72, angleDeg: -26 }
    );
    rr(c, -104, -10, 110, 36, 12, "#272438", INK, 6.5);
    c.restore();
  };
  MotionKit.drawSmearArc(ctx, drawKnifeAt, t, { steps: 3, spanSec: 0.055, maxAlpha: 0.24 });

  // Front Shockwave Rings & Contact Sparks (crisp without hiding the onion!)
  drawImpactStarburst(ctx, 736, 1005, t - 0.5, {
    dur: 0.4,
    radius: 165,
    color: COLORS.coralPulse,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.acidLime,
    layer: "front",
  });
  drawImpactStarburst(ctx, 736, 1005, t - 1.75, {
    dur: 0.36,
    radius: 145,
    color: COLORS.kobyAmber,
    innerColor: "#FFFFFF",
    ringColor: COLORS.acidLime,
    layer: "front",
  });
  drawImpactStarburst(ctx, 290, 860, t - 2.86, {
    dur: 0.42,
    radius: 160,
    color: COLORS.skyCryo,
    innerColor: "#FFFFFF",
    ringColor: COLORS.skyCryo,
    layer: "front",
  });

  // Self-Drawing Tapered Sulfur Vapor Trails + Molecules (MarkKit + MotionKit Spline!)
  if (t > 0.48) {
    const trailP = clamp01((t - 0.48) / 0.65);
    const sp1 = MotionKit.createSpline([
      [718, 975],
      [620, 860],
      [485, 815],
      [382, 745],
    ]);
    const pts1 = sp1.slice(0, trailP, 8);
    if (pts1.length >= 2) {
      MarkKit.drawTaperedStroke(ctx, pts1, {
        width: 11,
        color: "rgba(200, 245, 59, 0.75)",
        taperStart: 0.28,
        taperEnd: 0.35,
        wobble: 1.4,
        seed: 71,
      });
    }
    for (let g = 0; g < 4; g++) {
      const u = (t * 0.78 + g * 0.25) % 1;
      const pt = sp1.pointAt(u);
      const gx = pt[0] + Math.sin(u * 8 + g) * 20;
      const gy = pt[1] + Math.cos(u * 6 + g) * 14;
      ctx.save();
      ctx.globalAlpha = Math.sin(u * Math.PI) * 0.92 * headerAlpha;
      ctx.fillStyle = COLORS.acidLime;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(gx, gy, 14 + u * 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // Anime Perimeter Speed-Lines layered UNDER header
  if (t >= 2.84 && t < 3.65 && headerAlpha > 0.8) {
    drawActionSpeedLines(ctx, 290, 860, (1 - prog(t, 3.15, 3.65)) * 0.5, INK, t);
  }

  drawAsymHeader(
    ctx,
    "left",
    96,
    108,
    "SAINS DAPUR × TUBUH",
    "Kenapa Bawang",
    "Bikin Mata Banjir?",
    COLORS.coralPulse,
    false,
    headerAlpha
  );
  ctx.restore();
}

// ============================================================================
// PILOT SCENES 2 & 3: DARK-FLIP 3-LAYER CELL & CORNEA CUTAWAYS (OKLCH + IMPULSE)
// ============================================================================
const SCENE3_CAM_Y = -2080;
function drawContinuousMicroStage(ctx, t, camY, enterScale = 1) {
  const panP = clamp(-camY / -SCENE3_CAM_Y, 0, 1);
  ctx.save();

  // Reusable #161229 Dark Grid + Bokeh Stage
  drawDarkGridStage(ctx, camY, {
    glowX: lerp(710, 370, panP),
    glowY: lerp(1160, 700, panP),
    glowRgba: panP < 0.5 ? "rgba(168, 85, 247, 0.26)" : "rgba(56, 189, 248, 0.24)",
    t,
    seed: 202,
  });

  // Screen-Space Anime Speed-Lines layered UNDER top callouts & headers!
  if (t >= 7.46 && t < 8.05) {
    drawActionSpeedLines(ctx, 660, 1090, (1 - prog(t, 7.65, 8.05)) * 0.55, COLORS.acidLime, t);
  }
  if (panP > 0.08 && panP < 0.92) {
    drawActionSpeedLines(ctx, W / 2, 180, Math.sin(panP * Math.PI) * 0.42, COLORS.skyCryo, t);
  }
  if (t >= 12.1 && t < 12.68) {
    drawActionSpeedLines(ctx, 585, 730, (1 - prog(t, 12.3, 12.68)) * 0.55, COLORS.coralPulse, t);
  }

  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(enterScale, enterScale);
  ctx.translate(-W / 2, -H / 2 - camY);

  // ---- LOWER ZONE (Scene 2: 3-Layer Onion Cells + ImpulseTrain Wall Flex + OKLCH Burst Tint) ----
  const wallFlex = MotionKit.impulseTrain(t, [{ t: 7.46, amp: 42, omega: 24, zeta: 0.46 }]);
  const burstMix = clamp01((t - 7.36) / 0.45);
  const rupturedFill = MotionKit.lerpOklch("#A855F7", "#FF4D38", burstMix);
  const rupturedWall = MotionKit.lerpOklch("#4C1D95", "#881337", burstMix);

  // Back Burst behind ruptured cells
  drawImpactStarburst(ctx, 660, 1090, t - 7.46, {
    dur: 0.48,
    radius: 265,
    color: COLORS.acidLime,
    innerColor: "#FFFFFF",
    ringColor: COLORS.coralPulse,
    layer: "back",
  });

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const baseCx = 395 + col * 186 + (row % 2) * 48;
      const pushDir = baseCx < 660 ? -1 : 1;
      const hit = Math.abs(baseCx - 660) < 102;
      const cx = baseCx + pushDir * wallFlex * (hit ? 1.0 : 0.35);
      const cy = 1045 + row * 130;
      // Layer 1: Housing-back outer cell wall
      rr(ctx, cx - 84, cy - 56, 168, 112, 24, hit ? rupturedWall : "#4C1D95", INK, 7);
      // Layer 2: Active vacuole fluid + enzyme nuclei (OKLCH tinted on rupture!)
      rr(ctx, cx - 66, cy - 38, 132, 76, 16, hit ? rupturedFill : COLORS.violetCell, "#3B0764", 4);
      ctx.fillStyle = "#FDE047";
      ctx.beginPath();
      ctx.arc(cx + 36, cy + 12, 9, 0, Math.PI * 2);
      ctx.fill();
      // Layer 3: Front translucent rim highlight
      ctx.fillStyle = "rgba(255,255,255,0.34)";
      ctx.beginPath();
      ctx.ellipse(cx - 24, cy - 18, 24, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Knife Wedge Slamming Deeper at t=7.46s ("pecah!") with Specular Sweep
  const slam = t >= 7.46 ? springAt(t - 7.46, 20, 0.58) * 65 : Math.sin(t * 5) * 14;
  const wedgePoly = [
    [602, 825 + slam],
    [718, 825 + slam],
    [660, 1195 + slam],
  ];
  polyPath(ctx, wedgePoly);
  ctx.fillStyle = "#E2E8F0";
  ctx.fill();
  MotionKit.drawSpecularSweep(ctx, wedgePoly, (t * 0.9) % 1, { bandWidth: 26, alpha: 0.7 });
  polyPath(ctx, wedgePoly);
  ctx.lineWidth = 7.5;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // Front Shockwave & Splatter Sparks
  drawImpactStarburst(ctx, 660, 1090, t - 7.46, {
    dur: 0.48,
    radius: 265,
    color: COLORS.acidLime,
    innerColor: "#FFFFFF",
    ringColor: COLORS.coralPulse,
    layer: "front",
  });

  // C1 Callout with oversize-and-edge-slide entrance (ZERO scale(0)!)
  if (panP < 0.45) {
    const c1Enter = prog(t, 5.9, 6.32) * (1 - prog(panP, 0.08, 0.42));
    drawCalloutC1(ctx, 76, 560, "Vakuola & Enzim Pecah!", "Cairan sel bercampur lepas", "uap belerang ringan ↗", {
      enterP: c1Enter,
      slideDir: -1,
      pointerSide: "right",
    });
  }

  // ---- CARRIED SULFUR MOLECULES ALONG TAPERED VAPOR TRAIL ----
  const heroMolY = lerp(810, SCENE3_CAM_Y + 840, panP);
  const heroMolX = lerp(640, 495, panP);
  [
    [-70, 58, 0.85],
    [72, 34, 0.9],
    [0, 0, 1.25],
    [-42, -82, 0.95],
  ].forEach(([ox, oy, ms], idx) => {
    const bobX = Math.sin(t * 7 + idx * 1.7) * 24;
    const bobY = Math.cos(t * 6 + idx) * 18;
    const px = heroMolX + ox + bobX;
    const py = heroMolY + oy + bobY;
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(ms, ms);
    if (panP > 0.05 && panP < 0.95) {
      MarkKit.drawTaperedStroke(
        ctx,
        [
          [0, 18],
          [6, 95],
          [12, 165],
        ],
        { width: 14, color: "rgba(200, 245, 59, 0.6)", taperStart: 0.1, taperEnd: 0.85, wobble: 0.8, seed: 80 + idx }
      );
    }
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5.5;
    ctx.fillStyle = "#F8FAFC";
    ctx.beginPath();
    ctx.arc(-22, 8, 12, 0, Math.PI * 2);
    ctx.arc(22, 8, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = COLORS.acidLime;
    ctx.beginPath();
    ctx.arc(0, -6, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // ---- UPPER ZONE (Scene 3: 3-Layer Cornea & Tear Film + OKLCH Irritation Shift + darkMode Koby) ----
  const base3 = SCENE3_CAM_Y;
  const ex = 368;
  const ey = base3 + 695;
  const stingFlex = MotionKit.impulseTrain(t, [{ t: 12.1, amp: 0.16, omega: 24, zeta: 0.5 }]);
  const stingMix = clamp01((t - 11.4) / 0.85);
  const tearFilmCol = MotionKit.lerpOklch(COLORS.skyCryo, "#FF7A59", stingMix * 0.65);

  ctx.save();
  ctx.translate(ex, ey);
  ctx.scale(1 + stingFlex * 0.5, 1 - Math.abs(stingFlex));
  ctx.translate(-ex, -ey);

  // Layer 1: Outer eyelid housing-back
  ctx.fillStyle = "#FDBA74";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.ellipse(ex - 15, ey, 248, 195, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Layer 2: Sclera + dilated irritation vessels + iris
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(ex, ey, 210, 162, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  MarkKit.drawTaperedStroke(
    ctx,
    [
      [ex - 132, ey - 48],
      [ex - 64, ey - 20],
      [ex - 94, ey + 16],
    ],
    { width: t >= 12.1 ? 9 : 6, color: "#F43F5E", taperStart: 0.2, taperEnd: 0.35, wobble: 0.9, seed: 91 }
  );

  ctx.fillStyle = "#0284C7";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(ex + 98, ey + 24, 64, 84, 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath();
  ctx.ellipse(ex + 110, ey + 27, 28, 42, 0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(ex + 92, ey + 3, 14, 0, Math.PI * 2);
  ctx.fill();

  // Layer 3: Front tear-film arc (OKLCH warm-sting shift!)
  ctx.strokeStyle = tearFilmCol;
  ctx.lineWidth = 20;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(ex + 28, ey + 6, 198, -0.32 * Math.PI, 0.34 * Math.PI);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = COLORS.coralPulse;
  [
    [218, 54],
    [228, -12],
    [198, 108],
  ].forEach(([sx, sy], si) => {
    ctx.beginPath();
    ctx.arc(ex + sx, ey + sy, 10 + Math.sin(t * 18 + si) * 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Pink Lacrimal Gland
  const sq = 1 + Math.sin(t * 10) * 0.06;
  ctx.save();
  ctx.translate(ex - 168, ey - 138);
  ctx.scale(sq, 2 - sq);
  [
    [-38, 0, 36],
    [0, -15, 40],
    [42, 3, 33],
    [-15, 24, 33],
    [27, 24, 30],
  ].forEach(([lx, ly, lr]) => {
    ctx.fillStyle = "#F472B6";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(lx, ly, lr, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  });
  ctx.restore();

  // Corneal Acid Sting Starburst + Electric Pain Spikes behind darkMode Koby
  drawImpactStarburst(ctx, ex + 215, ey + 36, t - 12.1, {
    dur: 0.44,
    radius: 205,
    color: COLORS.coralPulse,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.coralPulse,
    layer: "both",
  });
  if (t >= 12.1 && t < 12.95) {
    drawElectricStingSpikes(ctx, 836, base3 + 1165, 125, 1 - prog(t, 12.6, 12.95), COLORS.coralPulse, t);
  }

  // C2 Stepped Ticket (FIXED "ASAM!" pill text + oversize settle, zero scale(0)!)
  if (panP > 0.7) {
    const c2Enter = prog(t, 10.48, 10.88);
    drawCalloutC2(ctx, 76, base3 + 965, "02", "ASAM!", "Asam Tipis di Kornea", "Kelenjar lakrimal otomatis", "banjiri mata buat bilas!", {
      enterP: c2Enter,
      slideDir: -1,
      stubCol: COLORS.skyCryo,
    });
  }

  // Dark-Mode Koby with crisp white sticker halo & visible antenna stalks/legs!
  drawKoby(ctx, 836, base3 + 1310, 2.08, {
    darkMode: true,
    stretchY: t >= 12.1 && t < 12.45 ? 1.18 : 1.0,
    lookX: -0.45,
    lookY: -0.25,
    handL: [-76, -24],
    handR: [58, 24],
    eyes: t >= 12.1 ? "wince" : "freeze",
    tears: 1,
    bulb: t >= 12.1 ? COLORS.coralPulse : COLORS.skyCryo,
    mouth: t >= 12.1 ? "jawdrop" : "quiver",
    shiver: t >= 12.1 && t < 12.75 ? 6 : 0,
    t,
  });

  // Falling Hero Tear Droplet for Match-Cut at (360, base3 + 1080)
  if (t >= 12.55) {
    const dp = easeInOutCubic(prog(t, 12.55, 13.06));
    const dropX = lerp(ex + 202, 360, dp);
    const dropY = lerp(ey + 88, base3 + 1080, dp);
    const dropR = lerp(22, 92, dp);
    ctx.fillStyle = COLORS.skyCryo;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(dropX, dropY, dropR, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#E0F2FE";
    ctx.beginPath();
    ctx.arc(dropX - dropR * 0.3, dropY - dropR * 0.3, dropR * 0.28, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // Top Headers rendered cleanly ABOVE speed-lines!
  if (panP < 0.35) {
    drawAsymHeader(
      ctx,
      "left",
      96,
      108,
      "BEDAH SEL BAWANG",
      "Dinding Sel",
      "Pecah Jadi Uap!",
      COLORS.acidLime,
      true,
      (1 - panP / 0.35) * enterScale
    );
  }
  if (panP > 0.65) {
    drawAsymHeader(
      ctx,
      "right",
      W - 96,
      108,
      "REAKSI DI KORNEA",
      "Uap Berubah Jadi",
      "Asam Penyengat!",
      COLORS.skyCryo,
      true,
      (panP - 0.65) / 0.35
    );
  }

  ctx.restore();
}

// ============================================================================
// PILOT SCENE 4: COLD ONION COUNTER-MOVE (3-LAYER GLASS BOWL + WARM TEAL)
// ============================================================================
function drawSolutionStage(ctx, t) {
  const tex = getTextures(ctx);
  ctx.save();
  ctx.fillStyle = COLORS.warmCard;
  ctx.fillRect(0, 0, W, H);

  // Subtle tile backdrop + dappled cool daylight
  ctx.strokeStyle = "rgba(25,22,36,0.05)";
  ctx.lineWidth = 3;
  for (let y = 440; y < 1100; y += 78) {
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(W - 40, y);
    ctx.stroke();
  }
  MotionKit.drawDappledLight(ctx, { x: 0, y: 120, width: 760, height: 1020 }, {
    count: 4,
    angleDeg: 22,
    alpha: 0.14,
    time: t,
    drift: 6,
    color: "#99F6E4",
    seed: "cool-sun",
  });

  // High-Contrast warmTeal (#0D9480) headline on warm #FAF3E6 card!
  drawAsymHeader(ctx, "right", W - 96, 108, "SOLUSI FISIK", "Rendam Air Es", "Biar Uap Tenang!", COLORS.warmTeal, false, 1);

  // Behind-Koby Eureka Mint Starburst!
  drawImpactStarburst(ctx, 792, 790, t - 14.92, {
    dur: 0.4,
    radius: 175,
    color: COLORS.nerveCyan,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.kobyAmber,
    layer: "back",
  });

  const bounce = Math.abs(Math.sin(t * 4.6)) * 20;
  drawKoby(ctx, 792, 976 - bounce, 2.76, {
    goggles: true,
    apron: true,
    hideLegs: true,
    lookX: -0.38,
    lookY: 0.08,
    handL: [-86, -24],
    handR: [62, 26],
    handTypeL: "point",
    antLagY: Math.cos(t * 4.6) * 5,
    bulb: COLORS.nerveCyan,
    mouth: "open",
    t,
  });

  ctx.fillStyle = COLORS.warmCounter;
  polyPath(ctx, [
    [0, 1102],
    [W, 1132],
    [W, H],
    [0, H],
  ]);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, 1102);
  ctx.lineTo(W, 1132);
  ctx.stroke();

  ctx.fillStyle = tex.amberDots;
  ctx.fillRect(0, 1136, W, 240);
  rr(ctx, 76, 1255, 532, 290, 22, "#64748B", INK, 7);
  rr(ctx, 296, 1310, 98, 22, 11, COLORS.kobyAmber, INK, 5.5);
  rr(ctx, 662, 1255, 342, 290, 22, "#64748B", INK, 7);

  // 3-Layer Glass Ice Bowl (housing-back -> submerged onion + ice -> front rim + specular sweep)
  const bx = 360;
  const by = 1076;
  MotionKit.drawContactShadow(ctx, bx, by + 168, 210, 28, { alpha: 0.28 });

  // Layer 1: Bowl interior cavity back
  ctx.fillStyle = "#7DD3FC";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.arc(bx, by - 26, 206, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Layer 2: Active contents (submerged onion + bobbing ice cubes)
  ctx.fillStyle = "#BE185D";
  ctx.beginPath();
  ctx.arc(bx + 18, by + 48, 70, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  const iceBob = Math.sin(t * 3.8) * 5;
  rr(ctx, bx - 126, by - 48 + iceBob, 66, 50, 12, "#F0F9FF", INK, 5.5);
  rr(ctx, bx + 56, by - 54 - iceBob, 62, 48, 12, "#F0F9FF", INK, 5.5);

  // Layer 3: Front translucent water surface + glass lip + specular gleam!
  ctx.fillStyle = "rgba(56, 189, 248, 0.72)";
  ctx.beginPath();
  ctx.ellipse(bx, by - 26, 206, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  MotionKit.drawSpecularSweep(
    ctx,
    { x: bx - 190, y: by - 26, width: 380, height: 190 },
    (t * 0.55) % 1,
    { bandWidth: 32, alpha: 0.45, angleDeg: -22 }
  );

  // Front Splash Shockwave & Eureka Sparks
  drawImpactStarburst(ctx, bx, by - 10, t - 13.12, {
    dur: 0.44,
    radius: 215,
    color: COLORS.skyCryo,
    innerColor: "#FFFFFF",
    ringColor: COLORS.nerveCyan,
    layer: "front",
  });
  drawImpactStarburst(ctx, 792, 790, t - 14.92, {
    dur: 0.4,
    radius: 165,
    color: COLORS.nerveCyan,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.kobyAmber,
    layer: "front",
  });

  // C3 Tilted Zine Note entering via oversize-and-edge-slide (zero scale(0)!)
  const c3Enter = prog(t, 14.8, 15.22);
  drawCalloutC3(ctx, 74, 590, "Suhu Dingin Rem Enzim", "Uap belerang melambat", "sebelum sempat terbang!", {
    enterP: c3Enter,
    slideDir: -1,
  });

  ctx.restore();
}

// ============================================================================
// MASTER 17.2-SECOND HIGH-IMPACT PILOT RENDERER (CAMERA2D + TRANSITION ENGINE)
// ============================================================================
export function renderPilot(ctx, t) {
  ctx.clearRect(0, 0, W, H);
  let isDark = false;

  ctx.save();
  PILOT_CAMERA.apply(ctx, t, 1.0);

  if (t < 3.94) {
    drawKitchenStage(ctx, t, 1.0);
    isDark = false;
  } else if (t < 4.86) {
    // T01: Opaque Logarithmic Circular Portal Zoom-In (ZERO card-in-card edges!)
    const p = prog(t, 3.94, 4.86);
    renderTransition(
      ctx,
      "T01",
      (c) => drawKitchenStage(c, t, 1 - prog(p, 0, 0.35)),
      (c) => drawContinuousMicroStage(c, t, 0, 1.0),
      p,
      { focusX: 736, focusY: 1068, accent: COLORS.acidLime, maxZoom: 16 }
    );
    drawActionSpeedLines(ctx, 736, 1068, Math.sin(p * Math.PI) * 0.52, COLORS.paperWhite, t);
    isDark = p > 0.5;
  } else if (t < 9.06) {
    drawContinuousMicroStage(ctx, t, 0, 1.0);
    isDark = true;
  } else if (t < 9.92) {
    // T04: Velocity-Handoff Camera Follow-Track along rising sulfur gas
    const p = easeInOutCubic(prog(t, 9.06, 9.92));
    drawContinuousMicroStage(ctx, t, lerp(0, SCENE3_CAM_Y, p), 1.0);
    isDark = true;
  } else if (t < 13.04) {
    drawContinuousMicroStage(ctx, t, SCENE3_CAM_Y, 1.0);
    isDark = true;
  } else if (t < 13.86) {
    // T07 + T09: Falling Tear Droplet Match-Cut + Splash Radial Iris via renderTransition!
    const p = prog(t, 13.04, 13.86);
    renderTransition(
      ctx,
      "T09",
      (c) => drawContinuousMicroStage(c, t, SCENE3_CAM_Y, 1.0),
      (c) => drawSolutionStage(c, t),
      p,
      { focusX: 360, focusY: 1080, startR: 92, accent: COLORS.skyCryo }
    );
    isDark = p < 0.5;
  } else {
    drawSolutionStage(ctx, t);
    isDark = false;
  }

  ctx.restore();

  // Centered Kinetic Subtitle / CC (rock-steady outside Camera2D shake, wide word clearance!)
  drawTimedCaptionAt(ctx, PILOT_GROUPS, t, isDark, 1610);
  finishTexturedCardFrame(ctx, isDark);
}

// ============================================================================
// FOUR INDEPENDENT 1080x1920 STATIC STUDIES (V2 CRAFT SHOWCASE)
// ============================================================================

export function renderStudyHook(ctx) {
  drawKitchenStage(ctx, 0.58, 1.0);
  drawAsymCaption(ctx, ["Baru", "ngiris", "bawang", "dikit", "aja,"], 1, false, 1610, 1.12);
  finishTexturedCardFrame(ctx, false);
}

export function renderStudyBrainFreeze(ctx) {
  drawDarkGridStage(ctx, 0, {
    glowX: 390,
    glowY: 920,
    glowR: 480,
    glowRgba: "rgba(56, 189, 248, 0.25)",
    t: 1.2,
    seed: 311,
  });

  // Speed-lines layered UNDER header & callout!
  drawActionSpeedLines(ctx, 395, 920, 0.28, COLORS.skyCryo, 1.2);
  drawAsymHeader(ctx, "right", W - 96, 108, "ANATOMI SARAF × REFLEKS", "Minum Es Cepat,", "Kepala Kok Nyut?", COLORS.skyCryo, true, 1);

  // Layer 1: Cranial housing-back cavity
  ctx.fillStyle = "#231E3D";
  ctx.strokeStyle = "#64748B";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(385, 920, 305, Math.PI * 0.62, Math.PI * 2.08);
  ctx.lineTo(668, 1140);
  ctx.quadraticCurveTo(540, 1245, 270, 1215);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Back starburst behind pain center (keeps cortex & artery crisp!)
  drawImpactStarburst(ctx, 355, 835, 0.08, {
    dur: 0.42,
    radius: 135,
    color: COLORS.coralPulse,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.skyCryo,
    layer: "back",
  });

  // Layer 2: Multi-layer folded cortex + part-anchored hatching + palate + artery
  ctx.fillStyle = "#F472B6";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.ellipse(382, 815, 224, 138, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tapered ink cortical sulci folds (MarkKit!)
  [
    [
      [230, 800],
      [305, 768],
      [370, 812],
    ],
    [
      [345, 742],
      [428, 758],
      [505, 730],
    ],
    [
      [285, 868],
      [385, 838],
      [482, 872],
    ],
  ].forEach((pts, idx) => {
    MarkKit.drawTaperedStroke(ctx, pts, {
      width: 6.5,
      color: "#BE185D",
      taperStart: 0.25,
      taperEnd: 0.25,
      wobble: 0.8,
      seed: 410 + idx,
    });
  });

  // Oral cavity & palate freeze
  ctx.fillStyle = "#3B0764";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.ellipse(395, 1110, 198, 86, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#FB7185";
  ctx.beginPath();
  ctx.ellipse(415, 1162, 136, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = COLORS.skyCryo;
  ctx.lineWidth = 20;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(395, 1148, 178, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  [310, 365, 420, 475].forEach((fx) => {
    ctx.fillStyle = "#E0F2FE";
    polyPath(ctx, [
      [fx - 10, 985],
      [fx + 10, 985],
      [fx, 956],
    ]);
    ctx.fill();
  });

  // Iced straw + cold stream
  ctx.strokeStyle = "#F8FAFC";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.moveTo(155, 1165);
  ctx.lineTo(315, 1055);
  ctx.stroke();
  ctx.strokeStyle = COLORS.skyCryo;
  ctx.lineWidth = 8;
  ctx.setLineDash([16, 12]);
  ctx.beginPath();
  ctx.moveTo(325, 1048);
  ctx.lineTo(405, 992);
  ctx.stroke();
  ctx.setLineDash([]);

  // Dilated anterior cerebral artery
  ctx.strokeStyle = COLORS.coralPulse;
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.moveTo(195, 965);
  ctx.bezierCurveTo(310, 925, 455, 980, 585, 920);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.45)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(220, 956);
  ctx.bezierCurveTo(320, 922, 450, 970, 565, 916);
  ctx.stroke();

  // Tapered trigeminal nerve signal firing to forehead
  drawTaperedSplineArrow(
    ctx,
    [
      [395, 952],
      [368, 878],
      [322, 804],
      [255, 742],
    ],
    { width: 9, color: COLORS.nerveCyan, outlineColor: INK, outlineExtra: 5, arrowSize: 22, seed: 420 }
  );

  // Front contact ring & sparks (never obscures brain folds!)
  drawImpactStarburst(ctx, 355, 835, 0.14, {
    dur: 0.42,
    radius: 118,
    color: COLORS.coralPulse,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.skyCryo,
    layer: "front",
  });

  // Electric cryo sting spikes + darkMode Koby with crisp white sticker rim & visible legs/antennae!
  drawElectricStingSpikes(ctx, 846, 1150, 128, 0.9, COLORS.skyCryo, 1.2);
  drawKoby(ctx, 846, 1295, 2.28, {
    darkMode: true,
    stretchY: 1.08,
    bend: -0.2,
    lookX: -0.35,
    handL: [-48, -46],
    handR: [48, -46],
    bulb: COLORS.skyCryo,
    eyes: "freeze",
    mouth: "chatter",
    t: 1.2,
  });

  // C1 Callout (27px phone-legible body!)
  drawCalloutC1(ctx, 76, 355, "Pembuluh Melebar!", "Langit mulut beku picu", "alarm saraf ke dahi ↗", {
    shadowCol: COLORS.skyCryo,
    accentTextCol: "#0369A1",
    pointerSide: "none",
    enterP: 1.0,
  });

  drawAsymCaption(ctx, ["Pembuluh", "darah", "otak", "melebar", "mendadak!"], 3, true, 1610, 1.12);
  finishTexturedCardFrame(ctx, true);
}

export function renderStudySoapMicelle(ctx) {
  // Unified #161229 Dark Grid + Bokeh Stage (replacing flat #111829!)
  drawDarkGridStage(ctx, 0, {
    glowX: 685,
    glowY: 860,
    glowR: 520,
    glowRgba: "rgba(44, 224, 194, 0.22)",
    t: 2.0,
    seed: 515,
  });

  drawAsymHeader(ctx, "left", 96, 108, "KIMIA HARIAN · MOLEKUL", "Ekor Tusuk Lemak,", "Kepala Ditarik Air!", COLORS.nerveCyan, true, 1);

  // 3-Layer Plate Surface + Grounded Contact Shadow
  MotionKit.drawContactShadow(ctx, 540, 1528, 460, 20, { alpha: 0.45, rgb: "4, 2, 12" });
  rr(ctx, 64, 1410, 952, 118, 24, "#334155", "#94A3B8", 6.5);
  rr(ctx, 64, 1410, 952, 38, 12, "#E2E8F0", INK, 5.5);
  MotionKit.drawSpecularSweep(ctx, { x: 70, y: 1412, width: 940, height: 34 }, 0.35, { bandWidth: 80, alpha: 0.6 });

  const drawSurfactant = (cx, cy, ang, sc = 1, seedIdx = 1) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.scale(sc, sc);
    // Tapered lipophilic yellow tail via MarkKit!
    MarkKit.drawTaperedStroke(
      ctx,
      [
        [14, 0],
        [30, -10],
        [46, 10],
        [64, -8],
        [82, 4],
      ],
      { width: 9.5, color: COLORS.kobyAmber, taperStart: 0.1, taperEnd: 0.35, wobble: 0.4, seed: 600 + seedIdx }
    );
    ctx.fillStyle = COLORS.skyCryo;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(-5, -5, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Layer 1-3: Micelle Hydration Shell + Oil Core + 14 Surfactants
  const mx = 685;
  const my = 875;
  ctx.strokeStyle = "rgba(56, 189, 248, 0.28)";
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.arc(mx, my, 232, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#D97706";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(mx, my, 114, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#FBBF24";
  ctx.beginPath();
  ctx.arc(mx - 18, my - 18, 76, 0, Math.PI * 2);
  ctx.fill();

  for (let k = 0; k < 14; k++) {
    const ang = (k / 14) * Math.PI * 2 + 0.2;
    drawSurfactant(mx + Math.cos(ang) * 198, my + Math.sin(ang) * 198, ang + Math.PI, 1.0, k);
  }

  // Tapered spline leader connecting C2 ticket to micelle!
  drawTaperedSplineArrow(
    ctx,
    [
      [415, 625],
      [435, 700],
      [475, 755],
    ],
    { width: 8, color: COLORS.nerveCyan, outlineColor: INK, outlineExtra: 5, arrowSize: 20, seed: 530 }
  );

  // C2 Stepped Ticket (FIXED "MISEL" pill text clearly readable!)
  drawCalloutC2(ctx, 68, 405, "01", "MISEL", "Bola Pengurung Minyak", "Ekor kuning tusuk lemak,", "kepala biru ditarik air!", {
    stubCol: COLORS.nerveCyan,
    enterP: 1.0,
  });

  // Dark-Mode Koby with crisp white sticker rim & visible legs/antennae!
  drawKoby(ctx, 246, 1215, 2.05, {
    darkMode: true,
    lookX: 0.55,
    lookY: -0.25,
    handL: [-64, 14],
    handR: [92, -42],
    handTypeR: "point",
    bulb: COLORS.nerveCyan,
    eyes: "eureka",
    mouth: "open",
    t: 2.0,
  });

  drawAsymCaption(ctx, ["Minyak", "dikurung", "bola", "misel", "lalu", "hanyut"], 3, true, 1610, 1.12);
  finishTexturedCardFrame(ctx, true);
}

export function renderStudyCoffeeHabit(ctx) {
  const tex = getTextures(ctx);
  ctx.fillStyle = COLORS.warmCard;
  ctx.fillRect(0, 0, W, H);

  // Dappled afternoon window-blind sunbeams (full-height from y=0 so zero hard top clip!)
  MotionKit.drawDappledLight(ctx, { x: 0, y: 0, width: 720, height: 1096 }, {
    count: 6,
    angleDeg: -16,
    alpha: 0.18,
    time: 1.5,
    drift: 0,
    color: "#FFB82E",
    seed: "study-blinds",
  });

  // Warm Desk Lamp Silhouette in Background (clear of Koby's electric sting spikes)
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(962, 1096);
  ctx.lineTo(988, 725);
  ctx.lineTo(892, 610);
  ctx.stroke();
  ctx.fillStyle = COLORS.warmTeal;
  ctx.beginPath();
  ctx.moveTo(836, 646);
  ctx.lineTo(930, 578);
  ctx.lineTo(962, 660);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  drawAsymHeader(ctx, "right", W - 96, 108, "OTAK × KEBIASAAN", "Kopi Bikin Melek,", "Nol Energi Baru?", COLORS.coralPulse, false, 1);

  drawElectricStingSpikes(ctx, 690, 815, 145, 0.85, COLORS.coralPulse, 1.5);
  drawKoby(ctx, 690, 968, 2.75, {
    stretchY: 1.06,
    bend: -0.06,
    lookX: -0.3,
    handL: [-78, -28],
    handR: [74, 24],
    hideLegs: true,
    eyes: "wired",
    bulb: COLORS.coralPulse,
    mouth: "open",
    t: 1.5,
  });

  // Study Desk + Drawers
  ctx.fillStyle = "#DFC3A3";
  ctx.fillRect(0, 1096, W, 220);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, 1096);
  ctx.lineTo(W, 1096);
  ctx.stroke();

  ctx.fillStyle = tex.amberDots;
  ctx.fillRect(0, 1104, W, 212);
  ctx.fillStyle = "#78593C";
  ctx.fillRect(0, 1316, W, 604);
  rr(ctx, 68, 1356, 410, 180, 18, "#967250", INK, 7);
  rr(ctx, 218, 1408, 110, 22, 11, INK, null);
  rr(ctx, 560, 1356, 452, 180, 18, "#967250", INK, 7);
  rr(ctx, 732, 1408, 110, 22, 11, INK, null);

  // Laptop + Contact Shadow + Specular Screen Sheen
  MotionKit.drawContactShadow(ctx, 256, 1174, 175, 18, { alpha: 0.28 });
  polyPath(ctx, [
    [76, 910],
    [332, 910],
    [368, 1152],
    [112, 1152],
  ]);
  ctx.fillStyle = "#334155";
  ctx.fill();
  ctx.lineWidth = 7.5;
  ctx.strokeStyle = INK;
  ctx.stroke();
  rr(ctx, 108, 938, 206, 182, 10, "#E0F2FE", INK, 5);
  rr(ctx, 136, 1038, 32, 58, 6, COLORS.skyCryo, null);
  rr(ctx, 182, 998, 32, 98, 6, COLORS.coralPulse, null);
  rr(ctx, 228, 1018, 32, 78, 6, COLORS.warmTeal, null);
  MotionKit.drawSpecularSweep(ctx, { x: 108, y: 938, width: 206, height: 182 }, 0.42, { bandWidth: 34, alpha: 0.65 });
  rr(ctx, 98, 1146, 316, 26, 10, "#CBD5E1", INK, 6.5);

  // Coffee Mug + Contact Shadow + Tapered Ink Steam Curls!
  MotionKit.drawContactShadow(ctx, 514, 1172, 82, 15, { alpha: 0.3 });
  rr(ctx, 446, 1018, 136, 152, 24, "#DC2626", INK, 7.5);
  ctx.fillStyle = "#451A03";
  ctx.beginPath();
  ctx.ellipse(514, 1022, 62, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // Tapered steam curls rising from hot coffee
  [486, 534].forEach((sx, idx) => {
    MarkKit.drawTaperedStroke(
      ctx,
      [
        [sx, 995],
        [sx - 12, 950],
        [sx + 10, 905],
        [sx - 6, 865],
      ],
      { width: 9, color: "rgba(120, 89, 60, 0.45)", taperStart: 0.3, taperEnd: 0.4, wobble: 1.0, seed: 700 + idx }
    );
  });

  // C4 Skewed Ribbon with Self-Drawing Tapered Curved Arrow!
  drawCalloutC4(ctx, 72, 435, "ENERGI TETAP 12%!", "Kafein cuma nutup kursi kantuk", {
    slabCol: COLORS.acidLime,
    arrowDir: 1,
    arrowProgress: 1.0,
    enterP: 1.0,
  });

  drawAsymCaption(ctx, ["Kopi", "cuma", "bajak", "kursi", "molekul", "kantuk"], 2, false, 1610, 1.12);
  finishTexturedCardFrame(ctx, false);
}
