/**
 * Sejarah Nyeleneh v3 (Kronik Antah Barata) — Playable 25.0s Motion Preview Controller
 *
 * Synced frame-accurately to `audio/pilot-mix.wav` (25.0s, Fish Audio s3-pro-free ID narration +
 * comedic pizzicato BGM + 14 SFX cues):
 * - Act 1 (0.00 - 11.82s) · Low-Angle Gapura Emas (horizon ~78%):
 *     0.00-2.40s: Rakyat sprints in 3/4 & skids to halt at pothole; Raja struts proudly on red carpet
 *     4.12-6.40s: Pothole & tilting wooden cart spotlight pan
 *     6.40-7.15s: Scissors anticipation coil -> 7.15s SNIP! (smear arc + confetti + cheering crowd)
 *     8.25-9.12s: Whip-tilt UP to wobbling golden finial; both characters' pupils dart UP in 3/4
 *     9.12-9.62s: Finial plummets -> 9.62s BONK IMPACT! (hitstop flash, speed lines, starburst, Raja mid-air leap + spinning crown)
 *    11.55-11.82s: Fast horizontal whip-pan transition with speed streaks
 * - Act 2 (11.82 - 18.80s) · High-Angle Menara Stempel (horizon ~26%):
 *    11.82-13.45s: High-angle reveal of winding 14-citizen queue across textured stone courtyard -> dolly down to Patih
 *    13.45-14.62s: Patih 3/4 anticipation wind-up lifting giant stamp -> 14.62s STAMP SLAM! (Dutch-tilt + starburst + blurred FG papers)
 *    15.10-18.80s: 3 staggered waves of towering red-ribboned decree stacks erupting with spring overshoot while Patih laughs
 * - Act 3 (18.80 - 25.00s) · Sunset ECU 3/4 -> Symmetrical Crane Pull-Back:
 *    18.80-19.45s: Smooth apricot sunset cross-dissolve (#F0A465 sky + #3B3468 deep indigo cast shadows)
 *    19.00-20.80s: Extreme Close-Up 3/4 Raja nervously darting eyes & straightening crooked crown
 *    20.80-25.00s: Forced pointing smug grin -> symmetrical multiplane crane pull-back revealing fallen finial in pothole & silent crowd
 *
 * 100% deterministic explicit-time evaluation `renderAt(t)` for bit-identical HyperFrames seeks.
 */

import { drawArticulatedCharacter, drawCrowdSilhouette } from "./puppet-kit-v3.js";
import {
  STAGE_W,
  STAGE_H,
  clamp,
  lerp,
  smooth,
  easeOutCubic,
  easeInCubic,
  easeInOutCubic,
  easeOutExpo,
  easeOutBack,
  snapCurve,
  spring01,
  createTactilePatterns,
  createMultiplaneStage,
  drawSkyBackdrop,
  drawVolcanoHorizon,
  drawAerialHaze,
  drawUmbulUmbul,
  drawCandiBentarCutout,
  drawWoodenCart,
  drawGodRays,
  drawDustMotes,
  drawForegroundFoliage,
  drawComicImpactFX,
  applyPaperGrainAndVignette,
} from "./stage-25d-v3.js";

const SCENE2_START = 11.82;
const SCENE3_START = 18.80;

function renderAct1(ctx, pixelW, pixelH, t, pats) {
  const snipT = 7.15;
  const lookT = 8.28;
  const dropT = 9.12;
  const bonkT = 9.62;

  // Dynamic Low-Angle Camera Path synced to narration & SFX
  const introPan = easeOutCubic(clamp(t / 2.6));
  const potSnap = snapCurve(4.12, 4.48, t) - snapCurve(6.05, 6.45, t);
  const snipPush = smooth(6.4, 7.25, t);
  const whipUp = snapCurve(8.35, 8.68, t) - snapCurve(9.05, 9.36, t);
  const bonkZoom = t >= bonkT ? easeOutExpo((t - bonkT) / 0.24) : 0;
  const postPull = smooth(10.6, 11.6, t);
  const whipOut = easeInCubic(clamp((t - 11.55) / 0.27));

  const shakeEnv = t >= bonkT && t < bonkT + 0.6 ? Math.exp(-(t - bonkT) * 6.5) : 0;
  const shakeX = Math.sin(t * 78) * shakeEnv * 11;
  const shakeY = Math.cos(t * 68) * shakeEnv * 9;
  const roll = Math.sin(t * 58) * shakeEnv * 0.062;

  const camX =
    lerp(-42, 6, introPan) -
    potSnap * 34 +
    snipPush * 12 +
    whipOut * 360 +
    shakeX;
  const camY =
    lerp(10, -8, introPan) +
    potSnap * 30 -
    whipUp * 98 +
    bonkZoom * 14 -
    postPull * 10 +
    shakeY;
  const zoom =
    lerp(1.0, 1.09, introPan) +
    potSnap * 0.14 +
    snipPush * 0.08 +
    whipUp * 0.08 +
    bonkZoom * 0.16 -
    postPull * 0.09;

  const { plane, screenSpace } = createMultiplaneStage(ctx, pixelW, pixelH, { camX, camY, zoom, roll });

  screenSpace(() => drawSkyBackdrop(ctx, 0));

  // L2: Far twin volcanoes, clouds & gliding birds (blur 2.4px)
  plane(0.16, 2.4, () => drawVolcanoHorizon(ctx, t, 0, 520));
  screenSpace(() => drawAerialHaze(ctx, 250, 520, 0));

  // L3: Midground hills, fluttering umbul-umbul, market stall & animated crowd (blur 1.1px)
  plane(0.45, 1.1, () => {
    ctx.fillStyle = "#6A9D65";
    ctx.beginPath();
    ctx.moveTo(-160, 515);
    ctx.quadraticCurveTo(85, 420, 210, 465);
    ctx.quadraticCurveTo(330, 425, 540, 500);
    ctx.lineTo(540, 575);
    ctx.lineTo(-160, 575);
    ctx.closePath();
    ctx.fill();

    drawUmbulUmbul(ctx, 18, 502, 88, "#D94332", t, 0);
    drawUmbulUmbul(ctx, 326, 498, 92, "#ECB934", t, 2.1);
    drawUmbulUmbul(ctx, 294, 505, 76, "#D94332", t, 4.0);

    // Market awning stall
    ctx.fillStyle = "#8F5830";
    ctx.fillRect(-10, 474, 62, 34);
    ctx.fillStyle = "#C94630";
    ctx.beginPath();
    ctx.moveTo(-18, 476);
    ctx.lineTo(58, 476);
    ctx.lineTo(50, 458);
    ctx.lineTo(-10, 458);
    ctx.closePath();
    ctx.fill();

    const cheer = t >= snipT && t < lookT ? Math.abs(Math.sin((t - snipT) * 9)) * 0.45 : 0;
    const gasp = t >= bonkT && t < bonkT + 0.6 ? Math.sin(((t - bonkT) / 0.6) * Math.PI) : 0;
    [56, 88, 122, 248, 282, 314].forEach((cx, i) => {
      drawCrowdSilhouette(ctx, cx, 512, 0.72, t, i, cheer + gasp, "#486854");
    });
  });

  // L4: Low-Angle Painted-Brick Candi Bentar Gate, God-Rays, Road & Pothole
  plane(0.80, 0, () => {
    ctx.fillStyle = "#5B8F52";
    ctx.fillRect(-160, 498, STAGE_W + 340, 220);
    ctx.fillStyle = pats.stone;
    ctx.beginPath();
    ctx.moveTo(85, 498);
    ctx.lineTo(275, 498);
    ctx.lineTo(420, 700);
    ctx.lineTo(-60, 700);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(202, 148, 86, 0.42)";
    ctx.beginPath();
    ctx.moveTo(85, 498);
    ctx.lineTo(275, 498);
    ctx.lineTo(420, 700);
    ctx.lineTo(-60, 700);
    ctx.closePath();
    ctx.fill();

    // Muddy pothole puddle
    ctx.fillStyle = "#734B2D";
    ctx.beginPath();
    ctx.ellipse(128, 574, 40, 13, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#6BA2BE";
    ctx.beginPath();
    ctx.ellipse(128, 576, 31, 8.5, -0.05, 0, Math.PI * 2);
    ctx.fill();

    // Red ceremonial carpet stopping right at the pothole!
    ctx.fillStyle = "#BD352B";
    ctx.beginPath();
    ctx.moveTo(175, 498);
    ctx.lineTo(260, 498);
    ctx.lineTo(280, 566);
    ctx.lineTo(166, 566);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#ECB934";
    ctx.fillRect(166, 562, 114, 4);

    drawGodRays(ctx, 0, 0.22);
    drawCandiBentarCutout(ctx, pats, 506, { scale: 1.0, moodMix: 0 });

    // Ceremonial Red Ribbon (snips cleanly at 7.15s)
    ctx.strokeStyle = "#D93B30";
    ctx.lineWidth = 4.6;
    if (t < snipT) {
      ctx.beginPath();
      ctx.moveTo(90, 488);
      ctx.quadraticCurveTo(180, 498, 270, 488);
      ctx.stroke();
    } else {
      const ft = easeOutExpo(clamp((t - snipT) / 0.52));
      ctx.beginPath();
      ctx.moveTo(90, 488);
      ctx.quadraticCurveTo(122, 498 + ft * 44, 142, 512 + ft * 38);
      ctx.moveTo(270, 488);
      ctx.quadraticCurveTo(238, 498 + ft * 44, 218, 512 + ft * 38);
      ctx.stroke();
    }
  });

  // L5: Hero 2-Bone 3/4 Articulated Characters & Falling Golden Finial
  plane(1.0, 0, () => {
    // Tilting wooden cart stuck by the pothole
    const cartTilt = -0.20 - smooth(4.2, 5.2, t) * 0.08 + Math.sin(t * 3.8) * 0.015;
    drawWoodenCart(ctx, 56, 566, cartTilt, 0.88);

    // RAKYAT: Sprints in 3/4 (0..1.5s) -> skids & points at pothole (1.5..6.4s) -> looks up (8.3..9.6s) -> bursts out laughing after Raja gets bonked!
    let rkX = 98;
    let rkJump = 0;
    let rkLean = 0.08;
    let rkSqX = 1;
    let rkSqY = 1;
    let rkTurn = 0.52;
    let rkLTh = 0.1;
    let rkLKn = -0.14;
    let rkRTh = -0.08;
    let rkRKn = -0.12;
    let rkLU = -0.35;
    let rkLE = 0.5;
    let rkRU = 0.45;
    let rkRE = 0.6;
    let rkLH = "open";
    let rkRH = "point";
    let rkExpr = "deadpan";
    let rkLookX = 0.65;
    let rkLookY = 0.25;
    let rkHeadTilt = 0;
    let rkHatPop = 0;
    let rkHatTilt = 0;
    let rkSweat = 0;
    let rkMouth = 0;

    if (t < 1.35) {
      const rp = clamp(t / 1.35);
      rkX = lerp(-42, 92, easeOutCubic(rp));
      const st = t * 17;
      rkJump = Math.abs(Math.sin(st)) * 12;
      rkLean = 0.28;
      rkTurn = 0.85;
      rkLTh = Math.sin(st) * 0.72;
      rkLKn = -Math.max(0, -Math.cos(st)) * 0.95 - 0.15;
      rkRTh = Math.sin(st + Math.PI) * 0.72;
      rkRKn = -Math.max(0, -Math.cos(st + Math.PI)) * 0.95 - 0.15;
      rkLU = -Math.sin(st) * 0.75;
      rkLE = 1.05;
      rkRU = Math.sin(st) * 0.75;
      rkRE = 1.05;
      rkLH = "fist";
      rkRH = "fist";
      rkHeadTilt = -0.12;
      rkHatPop = Math.abs(Math.cos(st)) * 5;
      rkExpr = "shocked";
    } else if (t < 2.05) {
      const sk = clamp((t - 1.35) / 0.7);
      const rec = spring01(t - 1.35, 0.55, 15);
      rkX = lerp(92, 100, easeOutCubic(sk));
      rkLean = lerp(-0.30, 0.14, rec);
      rkTurn = lerp(0.85, 0.42, rec);
      rkSqX = 1 + (1 - sk) * 0.14;
      rkSqY = 1 - (1 - sk) * 0.12;
      rkHatTilt = (1 - rec) * -0.22;
      rkLookY = 0.55;
    } else if (t < lookT) {
      rkX = 100;
      const pointP = smooth(4.1, 4.6, t) - smooth(6.1, 6.6, t);
      rkLean = 0.08 + pointP * 0.12 + Math.sin(t * 3.8) * 0.02;
      rkRU = 0.35 + pointP * 0.55;
      rkRE = 0.55 - pointP * 0.25;
      rkRH = pointP > 0.2 ? "point" : "open";
      rkLookX = pointP > 0.2 ? 0.55 : 0.85;
      rkLookY = pointP > 0.2 ? 0.65 : -0.1;
      rkExpr = t >= snipT ? "shocked" : "deadpan";
    } else if (t < bonkT) {
      const p = clamp((t - lookT) / 0.45);
      rkX = 100 - p * 6;
      rkLean = lerp(0.08, -0.18, p);
      rkTurn = 0.65;
      rkHeadTilt = lerp(0, -0.36, easeOutCubic(p));
      rkLookX = 0.45;
      rkLookY = -0.95;
      rkLU = -0.6 - p * 0.4;
      rkLE = 1.1;
      rkRU = 0.6 + p * 0.4;
      rkRE = 1.2;
      rkLH = "splay";
      rkRH = "splay";
      rkHatPop = p * 5;
      rkHatTilt = -0.2 * p;
      rkExpr = "lookUp";
      rkSweat = 1 - ((t * 1.5) % 1);
    } else {
      const ct = t - bonkT;
      const hop = Math.sin(clamp(ct / 0.38) * Math.PI);
      const laughMode = ct > 0.42;
      const lb = laughMode ? Math.abs(Math.sin(ct * 14)) : 0;
      rkX = lerp(94, 76, easeOutCubic(clamp(ct / 0.4)));
      rkJump = hop * 32 + lb * 5;
      rkLean = laughMode ? -0.12 + Math.sin(ct * 14) * 0.07 : -0.28;
      rkTurn = 0.52;
      rkLU = laughMode ? -1.1 - lb * 0.35 : -1.7;
      rkLE = 0.9;
      rkRU = laughMode ? 1.1 + lb * 0.35 : 1.7;
      rkRE = 0.95;
      rkLH = laughMode ? "open" : "splay";
      rkRH = laughMode ? "point" : "splay";
      rkExpr = laughMode ? "laugh" : "shocked";
      rkMouth = lb;
      rkHatPop = hop * 22 + lb * 4;
      rkHatTilt = laughMode ? -0.08 : -0.32;
    }

    // Skid dust puffs (1.3..2.0s)
    if (t >= 1.25 && t <= 2.0) {
      const dt = (t - 1.25) / 0.75;
      ctx.save();
      ctx.globalAlpha = (1 - dt) * 0.72;
      ctx.fillStyle = "#F5ECD8";
      for (let k = 0; k < 4; k++) {
        ctx.beginPath();
        ctx.arc(rkX - 18 - dt * (18 + k * 9), 560 - dt * (8 + k * 4), 5 + dt * 7, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    drawArticulatedCharacter(ctx, rkX, 566, {
      role: "rakyat",
      scale: 1.15,
      facing: 1,
      jumpY: rkJump,
      sqX: rkSqX,
      sqY: rkSqY,
      torsoLean: rkLean,
      headTilt: rkHeadTilt,
      headTurn: rkTurn,
      lThigh: rkLTh,
      lKnee: rkLKn,
      rThigh: rkRTh,
      rKnee: rkRKn,
      lUpper: rkLU,
      lElbow: rkLE,
      lHand: rkLH,
      rUpper: rkRU,
      rElbow: rkRE,
      rHand: rkRH,
      expr: rkExpr,
      lookX: rkLookX,
      lookY: rkLookY,
      blink: (t > 2.8 && t < 2.92) || (t > 5.4 && t < 5.52) ? 1 : 0,
      mouthOpen: rkMouth,
      hatPop: rkHatPop,
      hatTilt: rkHatTilt,
      sweat: rkSweat,
    });

    // RAJA: Proud strut -> boastful pointing -> anticipation coil -> 7.15s SNIP! -> proud laugh -> eye-dart UP -> 9.62s BONK LEAP!
    let rjX = 232;
    let rjJump = 0;
    let rjHipY = 0;
    let rjLean = 0;
    let rjSqX = 1;
    let rjSqY = 1;
    let rjTurn = 0.55;
    let rjLTh = 0.08;
    let rjLKn = -0.12;
    let rjRTh = -0.08;
    let rjRKn = -0.12;
    let rjLU = -0.35;
    let rjLE = 0.55;
    let rjRU = 0.85;
    let rjRE = 0.65;
    let rjLH = "open";
    let rjRH = "fist";
    let rjExpr = "smug";
    let rjLookX = 0.2;
    let rjLookY = 0;
    let rjHeadTilt = 0.05;
    let rjHatPop = 0;
    let rjHatTilt = -0.04;
    let rjSweat = 0;
    let rjProp = null;
    let rjPropState = 0;
    let rjSmear = 0;
    let rjMouth = 0;
    let rjCapeLift = 0;

    if (t < 2.2) {
      const sp = easeOutCubic(clamp(t / 2.2));
      rjX = lerp(310, 232, sp);
      const st = t * 10;
      rjJump = Math.abs(Math.sin(st)) * 7;
      rjLean = 0.08;
      rjTurn = 0.72;
      rjLTh = Math.sin(st) * 0.48;
      rjLKn = -Math.max(0, -Math.cos(st)) * 0.6 - 0.1;
      rjRTh = Math.sin(st + Math.PI) * 0.48;
      rjRKn = -Math.max(0, -Math.cos(st + Math.PI)) * 0.6 - 0.1;
      rjLU = -Math.sin(st) * 0.5;
      rjLE = 0.75;
      rjRU = Math.sin(st) * 0.5 + 0.3;
      rjRE = 0.75;
      rjLH = "point";
    } else if (t < 6.4) {
      const br = Math.sin(t * 3.8);
      rjHipY = br * 2.5;
      rjLean = -0.06 + br * 0.025;
      rjTurn = 0.35 + Math.sin(t * 1.4) * 0.25;
      rjLU = -1.1 + br * 0.14;
      rjLE = 0.65;
      rjLH = "point";
      rjRU = 0.85 + br * 0.1;
      rjRE = 0.65;
      rjProp = t >= 5.7 ? "scissors" : null;
      rjPropState = 0.35;
    } else if (t < snipT) {
      const a = easeInOutCubic((t - 6.4) / (snipT - 6.4));
      rjHipY = a * 9;
      rjLTh = a * 0.32;
      rjLKn = -a * 0.55;
      rjRTh = -a * 0.25;
      rjRKn = -a * 0.45;
      rjLean = lerp(-0.06, -0.24, a);
      rjHeadTilt = lerp(0.05, -0.12, a);
      rjTurn = lerp(0.55, 0.82, a);
      rjRU = lerp(0.85, 1.48, a);
      rjRE = lerp(0.65, 1.12, a);
      rjLU = lerp(-0.45, -0.78, a);
      rjLE = 0.85;
      rjSqX = 1 + a * 0.14;
      rjSqY = 1 - a * 0.13;
      rjProp = "scissors";
      rjPropState = lerp(0.35, 0.0, a); // blades open wide!
    } else if (t < lookT) {
      const st = t - snipT;
      const snap = spring01(st, 0.42, 22);
      const lb = Math.abs(Math.sin(st * 11)) * clamp((st - 0.15) * 3);
      rjLean = lerp(-0.24, 0.14, snap) - lb * 0.08;
      rjHipY = -lb * 5;
      rjTurn = lerp(0.82, 0.15, clamp(st * 2.4));
      rjRU = lerp(1.48, 0.45, snap) + lb * 0.22;
      rjRE = lerp(1.12, 0.35, snap);
      rjLU = -0.6 - lb * 0.35;
      rjLE = 0.9;
      rjLH = "point";
      rjProp = "scissors";
      rjPropState = clamp(st / 0.12); // SNAP shut!
      rjSmear = st < 0.16 ? 1 - st / 0.16 : 0;
      rjSqX = 1 - (1 - clamp(st * 5)) * 0.16 + lb * 0.05;
      rjSqY = 1 + (1 - clamp(st * 5)) * 0.18 - lb * 0.04;
      rjHeadTilt = -0.14 - lb * 0.08;
      rjExpr = st > 0.12 ? "laugh" : "smug";
      rjMouth = lb;
      rjHatPop = lb * 5;
      rjCapeLift = 0.25 + lb * 0.2;
    } else if (t < bonkT) {
      const p = clamp((t - lookT) / 0.5);
      rjLean = lerp(0.1, -0.16, p);
      rjTurn = lerp(0.15, 0.62, p);
      rjHeadTilt = lerp(-0.08, -0.36, easeOutCubic(p));
      rjLookX = 0.35;
      rjLookY = -0.95;
      rjRU = lerp(0.5, 1.1, p);
      rjRE = 0.95;
      rjLU = -0.7;
      rjLE = 1.0;
      rjLH = "splay";
      rjProp = "scissors";
      rjPropState = 0.85;
      rjHatPop = p * 5 + Math.sin(t * 24) * 1.5;
      rjHatTilt = 0.18 * p;
      rjExpr = "lookUp";
      rjSweat = 1 - ((t * 1.4) % 1);
    } else {
      const ct = t - bonkT;
      const ja = Math.sin(clamp(ct / 0.56) * Math.PI);
      const land = spring01(Math.max(0, ct - 0.54), 0.45, 18);
      rjX = lerp(232, 254, easeOutCubic(clamp(ct / 0.5)));
      rjJump = ja * 56;
      rjLean = lerp(0.22, -0.16, land);
      rjTurn = 0.45;
      const kick = Math.sin(ct * 26) * ja;
      rjLTh = 0.45 * ja + kick * 0.45 + 0.12;
      rjLKn = -0.85 * ja - 0.18;
      rjRTh = -0.35 * ja - kick * 0.45 - 0.12;
      rjRKn = -0.75 * ja - 0.18;
      rjRU = 2.05 * ja + (1 - ja) * 1.15;
      rjRE = 0.85 + Math.sin(ct * 22) * 0.25;
      rjLU = -2.15 * ja - (1 - ja) * 1.05;
      rjLE = 0.85;
      rjLH = "splay";
      rjRH = "splay";
      const ls = ct > 0.52 && ct < 0.78 ? Math.sin(((ct - 0.52) / 0.26) * Math.PI) : 0;
      rjSqX = 1 - ja * 0.16 + ls * 0.22;
      rjSqY = 1 + ja * 0.19 - ls * 0.2;
      rjCapeLift = ja * 1.2 + 0.3;
      const ca = Math.sin(clamp((ct - 0.04) / 0.95) * Math.PI);
      rjHatPop = ca * 48;
      rjHatTilt = ct * 3.8;
      rjHeadTilt = -0.16;
      rjExpr = "panic";
      rjLookX = 0.5;
      rjLookY = 0.22;
      rjMouth = 0.72 + Math.sin(ct * 20) * 0.28;
      rjSweat = 1 - ((ct * 1.7) % 1);
    }

    drawArticulatedCharacter(ctx, rjX, 554, {
      role: "raja",
      scale: 1.22,
      facing: -1,
      jumpY: rjJump,
      hipY: rjHipY,
      sqX: rjSqX,
      sqY: rjSqY,
      torsoLean: rjLean,
      headTilt: rjHeadTilt,
      headTurn: rjTurn,
      lThigh: rjLTh,
      lKnee: rjLKn,
      rThigh: rjRTh,
      rKnee: rjRKn,
      lUpper: rjLU,
      lElbow: rjLE,
      lHand: rjLH,
      rUpper: rjRU,
      rElbow: rjRE,
      rHand: rjRH,
      capeWave: t * 8.2,
      capeLift: rjCapeLift,
      expr: rjExpr,
      lookX: rjLookX,
      lookY: rjLookY,
      blink: (t > 3.4 && t < 3.52) || (t > 5.8 && t < 5.92) ? 1 : 0,
      mouthOpen: rjMouth,
      hatPop: rjHatPop,
      hatTilt: rjHatTilt,
      sweat: rjSweat,
      prop: rjProp,
      propState: rjPropState,
      smear: rjSmear,
    });

    // Wobbling -> plummeting -> bouncing Golden Gate Finial
    let crestX = 180;
    let crestY = 232;
    let crestRot = 0;
    if (t >= lookT && t < dropT) {
      crestRot = Math.sin((t - lookT) * 26) * (0.14 + clamp((t - lookT) * 0.35));
      crestX = 180 + crestRot * 8;
    } else if (t >= dropT && t < bonkT) {
      const dp = clamp((t - dropT) / (bonkT - dropT));
      crestX = lerp(180, 212, dp);
      crestY = lerp(232, 466, easeInCubic(dp));
      crestRot = dp * 1.8;
    } else if (t >= bonkT) {
      const bt = clamp((t - bonkT) / 0.65);
      crestX = lerp(212, 174, easeOutCubic(bt));
      crestY = lerp(466, 566, bt) - Math.sin(bt * Math.PI) * 34;
      crestRot = lerp(1.8, 0.36, bt);
    }

    ctx.save();
    ctx.translate(crestX, crestY);
    ctx.rotate(crestRot);
    ctx.fillStyle = "#ECB934";
    ctx.strokeStyle = "#191220";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.lineTo(34, 0);
    ctx.lineTo(-34, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#FFF3B8";
    ctx.beginPath();
    ctx.moveTo(0, -56);
    ctx.lineTo(10, 0);
    ctx.lineTo(-6, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Confetti burst on ribbon snip (7.15s)
    if (t > snipT && t < snipT + 1.85) {
      const ct = t - snipT;
      const cols = ["#ECB934", "#D93B30", "#FFF4B8", "#52A89C"];
      for (let i = 0; i < 16; i++) {
        const ang = -Math.PI * 0.14 - (i / 15) * Math.PI * 0.72;
        const spd = 54 + (i % 4) * 26;
        ctx.save();
        ctx.translate(180 + Math.cos(ang) * spd * ct, 468 + Math.sin(ang) * spd * ct + 92 * ct * ct);
        ctx.rotate(ct * (5 + i));
        ctx.globalAlpha = clamp(1 - ct / 1.8);
        ctx.fillStyle = cols[i % cols.length];
        ctx.fillRect(-4, -2.5, 8, 5);
        ctx.restore();
      }
    }

    // Shockwave dust ring on bonk
    if (t >= bonkT && t < bonkT + 0.72) {
      const it = (t - bonkT) / 0.72;
      ctx.save();
      ctx.globalAlpha = 1 - it;
      ctx.strokeStyle = "#FFF0B8";
      ctx.lineWidth = 4.2 * (1 - it);
      ctx.beginPath();
      ctx.ellipse(212, 558, 28 + it * 92, 10 + it * 24, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    drawDustMotes(ctx, t, 0);
  });

  // L6: Creamy blurred foreground tropical beringin fronds
  plane(1.65, 4.5, () => drawForegroundFoliage(ctx, 0, "beringin"));

  // Clean 0%-text comic impact FX + paper grain
  const bonkP = (t - bonkT) / 0.56;
  screenSpace(() => {
    drawComicImpactFX(ctx, {
      flash: t >= bonkT && t < bonkT + 0.12 ? 0.92 : 0,
      speedLines: t >= bonkT && t < bonkT + 0.78 ? 1 - (t - bonkT) / 0.78 : 0,
      whipBlur: whipOut,
      burst: bonkP > 0 && bonkP < 1 ? { x: 0.54, y: 0.80, p: bonkP, color: "#FFE855", ringCol: "#FF5244", scale: 0.96 } : null,
    });
    applyPaperGrainAndVignette(ctx, pats, 0.15);
  });
}

function renderAct2(ctx, pixelW, pixelH, t, pats) {
  const lt = t - SCENE2_START;
  const slamT = 14.62;
  const isSlam = t >= slamT;
  const whipIn = 1 - easeOutCubic(clamp(lt / 0.28));

  const s1 = snapCurve(12.0, 12.75, t);
  const s2 = snapCurve(13.45, 13.95, t);
  const slamPush = isSlam ? easeOutExpo((t - slamT) / 0.22) : 0;
  const wavePull = smooth(15.4, 18.4, t);
  const jolt = isSlam && t < slamT + 0.55 ? Math.sin((t - slamT) * 62) * Math.exp(-(t - slamT) * 6.5) : 0;

  const camX = -whipIn * 340 + lerp(-24, 12, s1) + jolt * 10;
  const camY = lerp(-40, 14, s1) + s2 * 16 - wavePull * 18 + jolt * 7;
  const zoom = lerp(0.96, 1.12, s1) + s2 * 0.12 + slamPush * 0.08 - wavePull * 0.12;
  const dutch = isSlam ? Math.sin(clamp((t - slamT) / 0.75) * Math.PI) * 0.068 : 0;

  const { plane, screenSpace } = createMultiplaneStage(ctx, pixelW, pixelH, { camX, camY, zoom, roll: dutch });

  // High-horizon sky strip (top ~26%)
  screenSpace(() => {
    const sky = ctx.createLinearGradient(0, 0, 0, 230);
    sky.addColorStop(0, "#62A3CD");
    sky.addColorStop(1, "#DCE8E4");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, STAGE_W, 240);
  });

  // L2: Distant roofs & hills behind high horizon (blur 2.0px)
  plane(0.25, 2.0, () => {
    ctx.fillStyle = "#97B7C2";
    ctx.beginPath();
    ctx.moveTo(-140, 210);
    ctx.quadraticCurveTo(95, 110, 220, 210);
    ctx.quadraticCurveTo(340, 95, 520, 210);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#B85A3F";
    [
      [44, 185, 72],
      [308, 178, 80],
    ].forEach(([rx, ry, rw]) => {
      ctx.beginPath();
      ctx.moveTo(rx - rw / 2, ry);
      ctx.lineTo(rx, ry - 32);
      ctx.lineTo(rx + rw / 2, ry);
      ctx.closePath();
      ctx.fill();
    });
  });

  // L3–L4: Expansive textured stone courtyard + winding 14-citizen queue + 3 erupting decree towers!
  plane(0.72, 0, () => {
    ctx.fillStyle = pats.stone;
    ctx.fillRect(-160, 176, STAGE_W + 340, 560);
    ctx.strokeStyle = "rgba(72, 58, 44, 0.14)";
    ctx.lineWidth = 1.4;
    for (let i = -4; i <= 6; i++) {
      ctx.beginPath();
      ctx.moveTo(180 + i * 28, 176);
      ctx.lineTo(180 + i * 110, 720);
      ctx.stroke();
    }
    for (let r = 0; r < 9; r++) {
      const y = 192 + r * r * 7.2;
      ctx.beginPath();
      ctx.moveTo(-160, y);
      ctx.lineTo(STAGE_W + 180, y);
      ctx.stroke();
    }

    // Winding velvet queue lane
    ctx.strokeStyle = "#9C6234";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(30, 240);
    ctx.bezierCurveTo(280, 245, 290, 325, 80, 355);
    ctx.bezierCurveTo(10, 370, 30, 440, 150, 455);
    ctx.stroke();

    const gasp = isSlam && t < slamT + 0.58 ? Math.sin(((t - slamT) / 0.58) * Math.PI) : 0;
    [
      [45, 232, 0.42],
      [78, 238, 0.44],
      [112, 245, 0.46],
      [148, 252, 0.48],
      [186, 260, 0.50],
      [220, 274, 0.54],
      [232, 298, 0.58],
      [198, 318, 0.62],
      [156, 330, 0.66],
      [114, 342, 0.70],
      [74, 360, 0.74],
      [52, 390, 0.80],
    ].forEach(([qx, qy, qsc], i) => {
      drawCrowdSilhouette(ctx, qx, qy, qsc, t, i, gasp, i % 2 === 0 ? "#4B745B" : "#4C6886");
    });

    // Painted-brick archive wall
    ctx.fillStyle = pats.brick;
    ctx.fillRect(248, 146, 134, 210);
    ctx.fillStyle = "#8A331E";
    ctx.fillRect(248, 146, 12, 210);

    // 3 Staggered Waves of Erupting Committee Paper Towers ("tiga menara berkas panitia baru"!)
    const waves = [
      { x: 266, baseY: 500, trig: 15.10, count: 10 },
      { x: 18, baseY: 512, trig: 15.95, count: 9 },
      { x: 122, baseY: 468, trig: 16.80, count: 8 },
    ];
    waves.forEach((w) => {
      const grow = t < w.trig ? 0.28 : lerp(0.28, 1.0, easeOutBack((t - w.trig) / 0.42, 2.0));
      const n = Math.max(2, Math.round(w.count * clamp(grow, 0.25, 1.15)));
      for (let i = 0; i < n; i++) {
        const py = w.baseY - i * 15 * clamp(grow, 0.4, 1.08);
        ctx.fillStyle = "#FAF4E3";
        ctx.fillRect(w.x + (i % 2) * 4, py, 64, 14);
        ctx.fillStyle = "#D8CEB6";
        ctx.fillRect(w.x + 48 + (i % 2) * 4, py, 16, 14);
        ctx.fillStyle = "#C94630";
        ctx.fillRect(w.x + 26 + (i % 2) * 4, py, 9, 14);
      }
    });
  });

  // L5: Patih 3/4 behind wooden stamp podium + Rakyat blasted back!
  plane(1.0, 0, () => {
    const wind = !isSlam ? smooth(13.45, 14.52, t) : 0;
    const slamS = isSlam ? spring01(t - slamT, 0.45, 19) : 0;
    const patihLean = !isSlam ? lerp(0, -0.26, wind) : lerp(-0.26, 0.22, slamS);
    const patihRU = !isSlam ? lerp(0.65, 2.38, wind) : lerp(2.38, 0.26, slamS);
    const patihRE = !isSlam ? lerp(0.6, 0.95, wind) : lerp(0.95, 0.35, slamS);

    drawArticulatedCharacter(ctx, 214, 514, {
      role: "patih",
      scale: 1.32,
      facing: -1,
      hipY: wind * 8 + (isSlam && t < slamT + 0.22 ? 8 : 0),
      sqX: !isSlam ? 1 + wind * 0.12 : t < slamT + 0.28 ? 1.16 : 1,
      sqY: !isSlam ? 1 - wind * 0.12 : t < slamT + 0.28 ? 0.84 : 1,
      torsoLean: patihLean,
      headTurn: isSlam ? 0.25 : 0.65,
      lUpper: -0.4 - wind * 0.5,
      lElbow: 0.85,
      lHand: "point",
      rUpper: patihRU,
      rElbow: patihRE,
      rHand: "fist",
      expr: isSlam ? (t > slamT + 0.3 ? "laugh" : "smug") : "smug",
      lookX: 0.35,
      headTilt: isSlam ? 0.1 : -0.1,
      mouthOpen: isSlam ? Math.abs(Math.sin((t - slamT) * 11)) * 0.8 : 0,
      prop: "stamp",
      smear: isSlam && t < slamT + 0.16 ? 1 - (t - slamT) / 0.16 : 0,
    });

    // Wooden stamp podium cleanly in front of Patih's lower body
    ctx.fillStyle = "#8F5830";
    ctx.strokeStyle = "#191220";
    ctx.lineWidth = 2.4;
    ctx.fillRect(150, 482, 118, 60);
    ctx.strokeRect(150, 482, 118, 60);
    ctx.fillStyle = "#B87747";
    ctx.fillRect(150, 482, 118, 15);
    ctx.strokeRect(150, 482, 118, 15);

    const ct = isSlam ? t - slamT : 0;
    const hop = isSlam ? Math.sin(clamp(ct / 0.48) * Math.PI) : 0;
    drawArticulatedCharacter(ctx, lerp(104, 80, easeOutCubic(clamp(ct / 0.45))), 550, {
      role: "rakyat",
      scale: 1.18,
      facing: 1,
      jumpY: hop * 44,
      sqX: 1 - hop * 0.12,
      sqY: 1 + hop * 0.14,
      torsoLean: isSlam ? -0.32 * (1 - clamp(ct / 1.4) * 0.5) : 0.06,
      headTurn: 0.55,
      lThigh: hop * 0.65 + 0.1,
      lKnee: -hop * 0.9 - 0.15,
      rThigh: -hop * 0.55 - 0.1,
      rKnee: -hop * 0.8 - 0.15,
      lUpper: isSlam ? -1.8 : -0.3,
      lElbow: 0.9,
      lHand: isSlam ? "splay" : "open",
      rUpper: isSlam ? 1.8 : 0.3,
      rElbow: 0.9,
      rHand: isSlam ? "splay" : "open",
      expr: isSlam ? (ct > 1.8 ? "deadpan" : "shocked") : "deadpan",
      lookX: 0.65,
      hatPop: hop * 28,
      hatTilt: isSlam ? -0.32 : 0,
      sweat: isSlam && ct < 1.8 ? 1 - ((ct * 1.5) % 1) : 0,
    });
  });

  // L6: Creamy blurred flying stamped papers hurtling past foreground lens!
  plane(1.68, 4.2, () => {
    if (isSlam) {
      const pt = t - slamT;
      if (pt < 2.8) {
        for (let i = 0; i < 10; i++) {
          // Fan papers cleanly out toward left & right frame borders so Patih's face stays unobstructed!
          const side = i % 2 === 0 ? -1 : 1;
          const ang = side < 0 ? -Math.PI * 0.68 - (i / 10) * 0.45 : -Math.PI * 0.32 + (i / 10) * 0.45;
          const spd = 125 + (i % 4) * 52;
          const pScale = 0.78 + (i % 3) * 0.36;
          ctx.save();
          ctx.translate(180 + side * 62 + Math.cos(ang) * spd * pt, 470 + Math.sin(ang) * spd * pt + 65 * pt * pt);
          ctx.rotate(pt * (3.2 + i * 0.6));
          ctx.scale(pScale, pScale);
          ctx.fillStyle = "#FFFDF5";
          ctx.strokeStyle = "#191220";
          ctx.lineWidth = 1.6;
          ctx.fillRect(-16, -11, 32, 22);
          ctx.strokeRect(-16, -11, 32, 22);
          ctx.fillStyle = "#C94630";
          ctx.beginPath();
          ctx.arc(0, 0, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }
    drawForegroundFoliage(ctx, 0, "balustrade");
  });

  const slamP = (t - slamT) / 0.58;
  screenSpace(() => {
    drawComicImpactFX(ctx, {
      flash: t >= slamT && t < slamT + 0.12 ? 0.94 : 0,
      speedLines: t >= slamT && t < slamT + 0.78 ? 1 - (t - slamT) / 0.78 : 0,
      whipBlur: whipIn,
      burst: slamP > 0 && slamP < 1 ? { x: 0.48, y: 0.78, p: slamP, color: "#FF5244", ringCol: "#FFE855", scale: 1.0 } : null,
    });
    applyPaperGrainAndVignette(ctx, pats, 0.15);
  });
}

function renderAct3(ctx, pixelW, pixelH, t, pats) {
  const lt = Math.max(0, t - SCENE3_START); // 0 .. 6.20s
  // Opens TIGHT in ECU 3/4 on Raja -> smooth symmetrical crane pull-back revealing ironic aftermath!
  const pull = easeInOutCubic(clamp((lt - 2.3) / 3.4));
  const camX = lerp(-6, 0, pull);
  const camY = lerp(84, -4, pull);
  const zoom = lerp(1.88, 0.95, pull);

  const { plane, screenSpace } = createMultiplaneStage(ctx, pixelW, pixelH, { camX, camY, zoom });

  screenSpace(() => drawSkyBackdrop(ctx, 1));
  plane(0.18, 3.2, () => drawVolcanoHorizon(ctx, t, 1, 470));

  // L3: Backlit Gate & Stunned Silent Crowd Silhouettes at Sunset (blur 1.8px)
  plane(0.48, 1.8, () => {
    ctx.fillStyle = "rgba(78, 36, 56, 0.72)";
    ctx.fillRect(36, 224, 64, 240);
    ctx.fillRect(260, 224, 64, 240);
    ctx.fillRect(84, 266, 192, 24);
    [54, 86, 118, 294, 326].forEach((cx, i) => {
      drawCrowdSilhouette(ctx, cx, 464, 0.68, lt * 0.25, i, 0, "rgba(59, 40, 74, 0.78)");
    });
  });

  // L4: Sunset Textured Road, Long Indigo Cast Shadows & Fallen Finial in Pothole
  plane(0.82, 0, () => {
    ctx.fillStyle = "#6A4C47";
    ctx.fillRect(-160, 444, STAGE_W + 340, 260);
    ctx.fillStyle = pats.stone;
    ctx.beginPath();
    ctx.moveTo(85, 444);
    ctx.lineTo(275, 444);
    ctx.lineTo(420, 690);
    ctx.lineTo(-60, 690);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(184, 110, 64, 0.52)";
    ctx.beginPath();
    ctx.moveTo(85, 444);
    ctx.lineTo(275, 444);
    ctx.lineTo(420, 690);
    ctx.lineTo(-60, 690);
    ctx.closePath();
    ctx.fill();

    // Long dramatic indigo sunset shadow (#3B3468)
    ctx.fillStyle = "rgba(59, 52, 104, 0.50)";
    ctx.beginPath();
    ctx.ellipse(135, 536, 98, 16, 0.08, 0, Math.PI * 2);
    ctx.fill();

    // Fallen golden finial still stuck crookedly in the muddy pothole!
    ctx.fillStyle = "#5E3828";
    ctx.beginPath();
    ctx.ellipse(276, 536, 42, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(274, 536);
    ctx.rotate(0.42);
    ctx.fillStyle = "#E0A82C";
    ctx.strokeStyle = "#191220";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(0, -54);
    ctx.lineTo(32, 0);
    ctx.lineTo(-32, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  });

  // L5: Extreme Close-Up 3/4 Raja Acting -> Heroic Smug Boast + Drifting Decree Sheets
  plane(1.0, 0, () => {
    const proud = lt >= 1.9;
    const fixArm = clamp(lt / 0.85) * (1 - clamp((lt - 1.35) / 0.4));
    const proudSnap = proud ? spring01(lt - 1.9, 0.5, 16) : 0;

    const headTurn = !proud ? Math.sin(lt * 3.8) * 0.68 : lerp(0.08, 0.32, proudSnap);
    const lookX = !proud ? Math.sin(lt * 4.5) * 0.95 : 0.15;
    const crownTilt = !proud ? lerp(0.34, 0.0, easeOutCubic(clamp((lt - 0.7) / 0.55))) : -0.02;

    drawArticulatedCharacter(ctx, 174, 524, {
      role: "raja",
      scale: 1.36,
      facing: 1,
      torsoLean: proud ? lerp(0, -0.08, proudSnap) : 0.04,
      headTilt: proud ? -0.06 : Math.sin(lt * 3.6) * 0.05,
      headTurn,
      lUpper: proud ? lerp(-0.35, -1.25, proudSnap) : -0.35,
      lElbow: 0.55,
      lHand: proud ? "point" : "open",
      rUpper: !proud ? lerp(0.4, 2.2, fixArm) : lerp(0.4, 0.75, proudSnap),
      rElbow: !proud ? lerp(0.6, 1.45, fixArm) : 0.95,
      rHand: !proud ? "open" : "fist",
      capeWave: t * 5.0,
      capeLift: 0.15 + Math.sin(t * 2.8) * 0.08,
      expr: proud ? "smug" : "guilty",
      lookX,
      lookY: !proud ? 0.14 : -0.08,
      blink: (lt > 1.65 && lt < 1.77) || (lt > 4.1 && lt < 4.22) ? 1 : 0,
      hatTilt: crownTilt,
      sweat: !proud ? 1 - ((lt * 1.3) % 1) : 0,
      rimColor: "rgba(255, 224, 152, 0.78)",
      shadowColor: "rgba(59, 52, 104, 0.55)",
    });

    // Lone slow drifting decree papers crossing golden sunset rays
    for (let i = 0; i < 3; i++) {
      const dp = (lt * 0.17 + i * 0.34) % 1;
      ctx.save();
      ctx.translate(lerp(365, -35, dp), 270 + i * 52 + Math.sin(lt * 2.4 + i) * 26);
      ctx.rotate(Math.sin(lt * 2.8 + i) * 0.45);
      ctx.fillStyle = "#FFF4D4";
      ctx.strokeStyle = "#191220";
      ctx.lineWidth = 1.4;
      ctx.fillRect(-10, -7, 20, 14);
      ctx.strokeRect(-10, -7, 20, 14);
      ctx.restore();
    }
    drawDustMotes(ctx, t, 1);
  });

  // L6: Soft blurred backlit foreground foliage parting smoothly
  plane(1.72, 5.0, () => drawForegroundFoliage(ctx, 1, "sunsetPart"));
  screenSpace(() => applyPaperGrainAndVignette(ctx, pats, 0.16));
}

export function createPilotV3Controller({ canvas }) {
  const ctx = canvas.getContext("2d");
  const W = canvas.width;
  const H = canvas.height;
  const pats = createTactilePatterns(ctx);

  // Offscreen scratch buffer for clean sunset cross-dissolve (18.80 -> 19.45s)
  let dissolveBuf = null;
  let dissolveCtx = null;
  if (typeof document !== "undefined" && document.createElement) {
    dissolveBuf = document.createElement("canvas");
    dissolveBuf.width = W;
    dissolveBuf.height = H;
    dissolveCtx = dissolveBuf.getContext("2d");
  }

  return {
    renderAt(rawT) {
      const t = clamp(Number(rawT) || 0, 0, 25.0);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, W, H);

      if (t < SCENE2_START) {
        renderAct1(ctx, W, H, t, pats);
      } else if (t < SCENE3_START) {
        renderAct2(ctx, W, H, t, pats);
      } else if (t < SCENE3_START + 0.65 && dissolveCtx) {
        // Smooth 0.65s sunset cross-dissolve (18.80 -> 19.45s)
        const mix = easeInOutCubic((t - SCENE3_START) / 0.65);
        renderAct2(ctx, W, H, SCENE3_START, pats);
        dissolveCtx.setTransform(1, 0, 0, 1, 0, 0);
        dissolveCtx.clearRect(0, 0, W, H);
        renderAct3(dissolveCtx, W, H, t, createTactilePatterns(dissolveCtx));
        ctx.save();
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = mix;
        ctx.drawImage(dissolveBuf, 0, 0);
        ctx.restore();
      } else {
        renderAct3(ctx, W, H, t, pats);
      }
    },
  };
}
