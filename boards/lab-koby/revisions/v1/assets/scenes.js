// Lab Koby — Four Independent 1080x1920 Static Studies + 17.2s High-Impact Narrated Motion Pilot (Afri Voice).
// Pure deterministic functions of time `t`.

import {
  W,
  H,
  COLORS,
  INK,
  clamp,
  clamp01,
  lerp,
  prog,
  easeOutExpo,
  easeInOutCubic,
  easeInOutQuart,
  logZoom,
  springAt,
  getTextures,
  rr,
  polyPath,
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
  getCameraImpact,
  drawImpactStarburst,
  drawActionSpeedLines,
  drawElectricStingSpikes,
} from "./kit.js";

// Exact measured word timestamps from ElevenLabs eleven_v4 Afri take (request 5906e9d3ed75ca11c1b2, 16.64s, 50 words)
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

// Camera Trauma Shake & Snap-Zoom Impact Schedule (locked to Afri's punch words!)
const PILOT_CAMERA_HITS = [
  { t: 0.50, amp: 18, zoom: 0.045 }, // Chop 1 on "ngiris"
  { t: 1.75, amp: 14, zoom: 0.032 }, // Chop 2
  { t: 2.86, amp: 20, zoom: 0.052 }, // Tear flood shock on "banjir!"
  { t: 7.46, amp: 26, zoom: 0.068 }, // Massive cell explosion on "pecah!"
  { t: 12.10, amp: 24, zoom: 0.062 }, // Corneal acid sting on "perih banget!"
  { t: 13.06, amp: 18, zoom: 0.045 }, // Ice-water splash match-cut
];

// ============================================================================
// PILOT SCENE STAGES (1080 x 1920) WITH ANIME/CARTOON IMPACT EFFECTS
// ============================================================================
function drawKitchenStage(ctx, t, portalZoom = 1, headerAlpha = 1) {
  const tex = getTextures(ctx);
  ctx.save();
  if (portalZoom > 1.001) {
    const px = 736;
    const py = 1068;
    ctx.translate(px, py);
    ctx.scale(portalZoom, portalZoom);
    ctx.translate(-px, -py);
  }

  ctx.fillStyle = COLORS.warmCard;
  ctx.fillRect(-400, -400, W + 800, H + 800);

  ctx.fillStyle = "rgba(255, 192, 72, 0.16)";
  polyPath(ctx, [
    [460, 0],
    [1080, 260],
    [1080, 940],
    [260, 580],
  ]);
  ctx.fill();

  ctx.strokeStyle = "rgba(25,22,36,0.065)";
  ctx.lineWidth = 3;
  for (let y = 460; y < 1120; y += 78) {
    ctx.beginPath();
    ctx.moveTo(360, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Hanging Copper Skillet
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.moveTo(710, 340);
  ctx.lineTo(995, 340);
  ctx.moveTo(880, 340);
  ctx.lineTo(880, 430);
  ctx.stroke();
  ctx.fillStyle = "#EA580C";
  ctx.beginPath();
  ctx.arc(880, 494, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#FDBA74";
  ctx.beginPath();
  ctx.arc(880, 494, 38, 0, Math.PI * 2);
  ctx.fill();

  // Sharp Chop Strikes at t=0.50s and t=1.75s!
  const chop1 = Math.sin(clamp((t - 0.32) / 0.32, 0, 1) * Math.PI);
  const chop2 = Math.sin(clamp((t - 1.58) / 0.32, 0, 1) * Math.PI);
  const chop = Math.max(chop1, chop2) * 56;

  // Tear Shock Recoil on "banjir air mata?!" (t >= 2.84s)
  const tearShock = t >= 2.84 ? springAt(t - 2.84, 18, 0.52) : 0;
  const kStretch = t >= 2.84 && t < 3.12 ? 1.22 : 1.0 - chop * 0.002;

  // Electric Pain/Tear Spikes behind Koby's head when tears burst!
  if (t >= 2.84 && t < 3.92) {
    drawElectricStingSpikes(ctx, 278, 800, 150, 1 - prog(t, 3.55, 3.92), COLORS.skyCryo, t);
  }

  drawKoby(ctx, 278, 978 - (t >= 2.84 && t < 3.08 ? 28 : 0), 2.82, {
    stretchY: kStretch,
    bend: t >= 2.84 ? -0.16 * tearShock : 0.14,
    apron: true,
    hideLegs: true,
    lookX: 0.44,
    lookY: t >= 2.84 ? -0.1 : 0.14,
    handL: t >= 2.84 ? [-68, -28] : [-54, 42],
    handR: [80, 8 + chop * 0.32],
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

  // Butcher Block + Whole Onion + Halved Onion
  rr(ctx, 452, 1106, 556, 66, 16, "#B4723C", INK, 7.5);
  rr(ctx, 452, 1048, 556, 68, 16, "#DF9E63", INK, 7.5);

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

  const ox = 736;
  const oy = 1074;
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

  // Chef Knife Slicing Down
  ctx.save();
  ctx.translate(596, 886 + chop);
  ctx.rotate(0.15 - chop * 0.003);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(238, 22);
  ctx.quadraticCurveTo(202, 88, 0, 70);
  ctx.closePath();
  ctx.fillStyle = "#E2E8F0";
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = INK;
  ctx.stroke();
  ctx.fillStyle = "#FFFFFF";
  polyPath(ctx, [
    [48, 10],
    [88, 14],
    [58, 64],
    [24, 60],
  ]);
  ctx.fill();
  rr(ctx, -104, -10, 110, 36, 12, "#272438", INK, 6.5);
  ctx.restore();

  // IMPACT STARBURST #1 & #1b ON KNIFE CHOP!
  drawImpactStarburst(ctx, 736, 1020, t - 0.50, {
    dur: 0.38,
    radius: 175,
    color: COLORS.coralPulse,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.acidLime,
  });
  drawImpactStarburst(ctx, 736, 1020, t - 1.75, {
    dur: 0.34,
    radius: 145,
    color: COLORS.kobyAmber,
    innerColor: "#FFFFFF",
    ringColor: COLORS.acidLime,
  });
  // IMPACT STARBURST #2 ON TEAR FLOOD!
  drawImpactStarburst(ctx, 290, 860, t - 2.86, {
    dur: 0.40,
    radius: 165,
    color: COLORS.skyCryo,
    innerColor: "#FFFFFF",
    ringColor: COLORS.skyCryo,
  });

  // Rising Sulfur Bubbles
  if (t > 0.52) {
    for (let g = 0; g < 4; g++) {
      const u = (t * 0.78 + g * 0.25) % 1;
      const gx = lerp(736, 375, u) + Math.sin(u * 8 + g) * 28;
      const gy = lerp(995, 730, u);
      ctx.save();
      ctx.globalAlpha = Math.sin(u * Math.PI) * 0.88 * headerAlpha;
      ctx.fillStyle = COLORS.acidLime;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(gx, gy, 14 + u * 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
  }

  // Anime Perimeter Speed-Lines on "banjir air mata?!" shock!
  if (t >= 2.84 && t < 3.65 && headerAlpha > 0.8) {
    drawActionSpeedLines(ctx, 290, 860, (1 - prog(t, 3.15, 3.65)) * 0.55, INK, t);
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

const SCENE3_CAM_Y = -2080;
function drawContinuousMicroStage(ctx, t, camY, enterScale = 1) {
  const panP = clamp(-camY / -SCENE3_CAM_Y, 0, 1);
  ctx.save();
  ctx.fillStyle = COLORS.darkCard;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.translate(0, -camY * 0.45);
  ctx.strokeStyle = "rgba(56, 189, 248, 0.08)";
  ctx.lineWidth = 2.2;
  for (let x = 90; x < W; x += 120) {
    for (let y = -2400; y < 2100; y += 120) {
      ctx.beginPath();
      ctx.moveTo(x - 9, y);
      ctx.lineTo(x + 9, y);
      ctx.moveTo(x, y - 9);
      ctx.lineTo(x, y + 9);
      ctx.stroke();
    }
  }
  ctx.restore();

  ctx.save();
  ctx.translate(W / 2, H / 2);
  ctx.scale(enterScale, enterScale);
  ctx.translate(-W / 2, -H / 2 - camY);

  // ---- LOWER ZONE (Scene 2: Onion Cells + Explosive Rupture on "pecah!" at t=7.46s) ----
  const g2 = ctx.createRadialGradient(710, 1160, 40, 710, 1160, 560);
  g2.addColorStop(0, "rgba(168, 85, 247, 0.26)");
  g2.addColorStop(1, "rgba(168, 85, 247, 0)");
  ctx.fillStyle = g2;
  ctx.beginPath();
  ctx.arc(710, 1160, 560, 0, Math.PI * 2);
  ctx.fill();

  const burstPush = t >= 7.46 ? Math.exp(-(t - 7.46) * 8) * 38 : 0;
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 4; col++) {
      const baseCx = 395 + col * 186 + (row % 2) * 48;
      const pushDir = baseCx < 660 ? -1 : 1;
      const cx = baseCx + pushDir * burstPush * (Math.abs(baseCx - 660) < 160 ? 1 : 0.4);
      const cy = 1045 + row * 130;
      const hit = Math.abs(baseCx - 660) < 102;
      rr(ctx, cx - 84, cy - 56, 168, 112, 24, hit ? "#701A75" : "#4C1D95", INK, 7);
      rr(ctx, cx - 66, cy - 38, 132, 76, 16, hit ? "#F43F5E" : COLORS.violetCell, "#3B0764", 4);
      ctx.fillStyle = "#FDE047";
      ctx.beginPath();
      ctx.arc(cx + 36, cy + 12, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.beginPath();
      ctx.ellipse(cx - 24, cy - 18, 24, 8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Knife Wedge Slamming Deeper at t=7.46s ("pecah!")
  const slam = t >= 7.46 ? springAt(t - 7.46, 20, 0.55) * 65 : Math.sin(t * 5) * 14;
  polyPath(ctx, [
    [602, 825 + slam],
    [718, 825 + slam],
    [660, 1195 + slam],
  ]);
  ctx.fillStyle = "#E2E8F0";
  ctx.fill();
  ctx.lineWidth = 7.5;
  ctx.strokeStyle = INK;
  ctx.stroke();

  // MASSIVE CELL RUPTURE IMPACT STARBURST AT t = 7.46s ("pecah!")
  drawImpactStarburst(ctx, 660, 1090, t - 7.46, {
    dur: 0.48,
    radius: 265,
    color: COLORS.acidLime,
    innerColor: "#FFFFFF",
    ringColor: COLORS.coralPulse,
  });

  if (panP < 0.45) {
    const c1Pop = springAt(t - 5.98, 14, 0.68) * (1 - prog(panP, 0.08, 0.42));
    drawCalloutC1(ctx, 76, 590, "Vakuola & Enzim Pecah!", "Cairan sel bercampur lepas", "uap belerang ringan ↗", {
      pop: c1Pop,
      pointerSide: "right",
    });
  }

  // ---- CARRIED SULFUR MOLECULES ----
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
    ctx.save();
    ctx.translate(heroMolX + ox + bobX, heroMolY + oy + bobY);
    ctx.scale(ms, ms);
    if (panP > 0.05 && panP < 0.95) {
      ctx.strokeStyle = "rgba(200, 245, 59, 0.48)";
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(0, 22);
      ctx.lineTo(12, 165);
      ctx.stroke();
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

  // ---- UPPER ZONE (Scene 3: Eye + Acid Sting Impact on "perih banget!" at t=12.10s) ----
  const base3 = SCENE3_CAM_Y;
  const g3 = ctx.createRadialGradient(370, base3 + 700, 40, 370, base3 + 700, 580);
  g3.addColorStop(0, "rgba(56, 189, 248, 0.22)");
  g3.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = g3;
  ctx.beginPath();
  ctx.arc(370, base3 + 700, 580, 0, Math.PI * 2);
  ctx.fill();

  const ex = 368;
  const ey = base3 + 695;
  const eyeWince = t >= 12.10 && t < 12.55 ? Math.sin(((t - 12.10) / 0.45) * Math.PI) * 0.16 : 0;

  ctx.save();
  ctx.translate(ex, ey);
  ctx.scale(1 + eyeWince * 0.5, 1 - eyeWince);
  ctx.translate(-ex, -ey);

  ctx.fillStyle = "#FDBA74";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.ellipse(ex - 15, ey, 248, 195, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.ellipse(ex, ey, 210, 162, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#F43F5E";
  ctx.lineWidth = t >= 12.10 ? 7.5 : 5;
  ctx.beginPath();
  ctx.moveTo(ex - 132, ey - 48);
  ctx.lineTo(ex - 64, ey - 20);
  ctx.lineTo(ex - 94, ey + 16);
  ctx.stroke();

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

  ctx.strokeStyle = COLORS.skyCryo;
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

  // CORNEAL ACID STING IMPACT STARBURST + ELECTRIC PAIN SPIKES AT t = 12.10s ("perih banget!")!
  drawImpactStarburst(ctx, ex + 215, ey + 36, t - 12.10, {
    dur: 0.44,
    radius: 215,
    color: COLORS.coralPulse,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.coralPulse,
  });
  if (t >= 12.10 && t < 12.95) {
    drawElectricStingSpikes(ctx, 836, base3 + 1165, 125, 1 - prog(t, 12.6, 12.95), COLORS.coralPulse, t);
  }

  if (panP > 0.7) {
    const c2Pop = springAt(t - 10.62, 14, 0.68);
    drawCalloutC2(ctx, 76, base3 + 965, "02", "ASAM!", "Asam Tipis di Kornea", "Kelenjar lakrimal otomatis", "banjiri mata buat bilas!", {
      pop: c2Pop,
      stubCol: COLORS.skyCryo,
    });
  }

  drawKoby(ctx, 836, base3 + 1310, 2.08, {
    stretchY: t >= 12.10 && t < 12.45 ? 1.18 : 1.0,
    lookX: -0.45,
    lookY: -0.25,
    handL: [-76, -24],
    handR: [58, 24],
    eyes: t >= 12.10 ? "wince" : "freeze",
    tears: 1,
    bulb: t >= 12.10 ? COLORS.coralPulse : COLORS.skyCryo,
    mouth: t >= 12.10 ? "jawdrop" : "quiver",
    shiver: t >= 12.10 && t < 12.75 ? 6 : 0,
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

  // Screen-Space Anime Action Speed-Lines on Cell Burst (7.46s), Whip-Track (9.08s), and Acid Sting (12.10s)!
  if (t >= 7.46 && t < 8.05) {
    drawActionSpeedLines(ctx, 660, 1090, (1 - prog(t, 7.65, 8.05)) * 0.65, COLORS.acidLime, t);
  }
  if (panP > 0.08 && panP < 0.92) {
    drawActionSpeedLines(ctx, W / 2, 180, Math.sin(panP * Math.PI) * 0.45, COLORS.skyCryo, t);
  }
  if (t >= 12.10 && t < 12.68) {
    drawActionSpeedLines(ctx, 585, 730, (1 - prog(t, 12.3, 12.68)) * 0.65, COLORS.coralPulse, t);
  }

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

function drawSolutionStage(ctx, t) {
  const tex = getTextures(ctx);
  ctx.save();
  ctx.fillStyle = COLORS.warmCard;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "rgba(44, 224, 194, 0.14)";
  polyPath(ctx, [
    [0, 260],
    [660, 630],
    [660, 1140],
    [0, 810],
  ]);
  ctx.fill();

  drawAsymHeader(ctx, "right", W - 96, 108, "SOLUSI FISIK", "Rendam Air Es", "Biar Uap Tenang!", "#0284C7", false, 1);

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

  const bx = 360;
  const by = 1076;
  ctx.fillStyle = "rgba(25,22,36,0.18)";
  ctx.beginPath();
  ctx.ellipse(bx, by + 84, 222, 32, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#BAE6FD";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7.5;
  ctx.beginPath();
  ctx.arc(bx, by - 26, 206, 0, Math.PI);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = COLORS.skyCryo;
  ctx.beginPath();
  ctx.ellipse(bx, by - 26, 206, 38, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "#BE185D";
  ctx.beginPath();
  ctx.arc(bx + 18, by + 48, 70, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  rr(ctx, bx - 126, by - 48, 66, 50, 12, "#F0F9FF", INK, 5.5);
  rr(ctx, bx + 56, by - 54, 62, 48, 12, "#F0F9FF", INK, 5.5);

  // Splash Impact Starburst on Ice Bowl Landing!
  drawImpactStarburst(ctx, bx, by - 10, t - 13.12, {
    dur: 0.44,
    radius: 220,
    color: COLORS.skyCryo,
    innerColor: "#FFFFFF",
    ringColor: COLORS.nerveCyan,
  });

  // Eureka Mint Starburst when C3 Solution Note Snaps In!
  drawImpactStarburst(ctx, 792, 780, t - 14.92, {
    dur: 0.38,
    radius: 155,
    color: COLORS.nerveCyan,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.kobyAmber,
  });

  const c3Pop = springAt(t - 14.9, 15, 0.65);
  drawCalloutC3(ctx, 80, 620, "Suhu Dingin Rem Enzim", "Uap belerang melambat", "sebelum sempat terbang!", {
    pop: c3Pop,
  });

  ctx.restore();
}

// ============================================================================
// MASTER 17.2-SECOND HIGH-IMPACT PILOT RENDERER
// ============================================================================
export function renderPilot(ctx, t) {
  ctx.clearRect(0, 0, W, H);
  let isDark = false;

  // Apply Damped Camera Shake & Snap-Zoom Punch on Impact Frames!
  const camHit = getCameraImpact(t, PILOT_CAMERA_HITS);
  ctx.save();
  ctx.translate(W / 2 + camHit.dx, H / 2 + camHit.dy);
  ctx.scale(camHit.zoom, camHit.zoom);
  ctx.translate(-W / 2, -H / 2);

  if (t < 3.94) {
    drawKitchenStage(ctx, t, 1.0, 1.0);
    isDark = false;
  } else if (t < 4.86) {
    // T01: Logarithmic Portal Zoom-In + High-Speed Anime Radial Lines!
    const p = easeInOutQuart(prog(t, 3.94, 4.86));
    const z = logZoom(1.0, 28.0, p);
    drawKitchenStage(ctx, t, z, 1 - prog(p, 0, 0.35));
    if (p > 0.38) {
      const sub = prog(p, 0.38, 1.0);
      ctx.save();
      ctx.globalAlpha = easeOutExpo(sub);
      drawContinuousMicroStage(ctx, t, 0, lerp(0.42, 1.0, easeOutExpo(sub)));
      ctx.restore();
    }
    drawActionSpeedLines(ctx, 736, 1068, Math.sin(p * Math.PI) * 0.72, COLORS.paperWhite, t);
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
    // T07 + T09: Falling Tear Droplet Match-Cut + Splash Radial Iris at (360, 1080)
    drawContinuousMicroStage(ctx, t, SCENE3_CAM_Y, 1.0);
    const p = easeInOutCubic(prog(t, 13.04, 13.86));
    const rad = lerp(92, 1780, p);
    ctx.save();
    ctx.beginPath();
    ctx.arc(360, 1080, rad, 0, Math.PI * 2);
    ctx.clip();
    drawSolutionStage(ctx, t);
    ctx.restore();
    if (p < 0.96) {
      ctx.strokeStyle = COLORS.skyCryo;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(360, 1080, rad, 0, Math.PI * 2);
      ctx.stroke();
    }
    isDark = p < 0.5;
  } else {
    drawSolutionStage(ctx, t);
    isDark = false;
  }

  ctx.restore();

  // Centered Kinetic Subtitle / CC (unaffected by camera shake so reading stays rock-steady!)
  drawTimedCaptionAt(ctx, PILOT_GROUPS, t, isDark, 1610);
  finishTexturedCardFrame(ctx, isDark);
}

// ============================================================================
// FOUR INDEPENDENT 1080x1920 STATIC STUDIES (WITH IMPACT EFFECTS & CENTERED CC)
// ============================================================================

export function renderStudyHook(ctx) {
  drawKitchenStage(ctx, 0.58, 1.0, 1.0);
  drawAsymCaption(ctx, ["Baru", "ngiris", "bawang", "dikit", "aja,"], 1, false, 1610, 1.12);
  finishTexturedCardFrame(ctx, false);
}

export function renderStudyBrainFreeze(ctx) {
  ctx.fillStyle = COLORS.darkCard;
  ctx.fillRect(0, 0, W, H);

  drawActionSpeedLines(ctx, 395, 920, 0.34, COLORS.skyCryo, 1.2);
  drawAsymHeader(ctx, "right", W - 96, 108, "ANATOMI SARAF × REFLEKS", "Minum Es Cepat,", "Kepala Kok Nyut?", COLORS.skyCryo, true, 1);

  const lx = 390;
  const ly = 965;
  const g = ctx.createRadialGradient(lx, ly - 40, 30, lx, ly - 40, 440);
  g.addColorStop(0, "rgba(56, 189, 248, 0.24)");
  g.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(lx, ly - 40, 440, 0, Math.PI * 2);
  ctx.fill();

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

  ctx.fillStyle = "#F472B6";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.ellipse(382, 815, 224, 138, -0.06, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.strokeStyle = "#BE185D";
  ctx.lineWidth = 5;
  [
    [240, 800, 310, 775, 360, 815],
    [350, 745, 430, 760, 495, 730],
    [290, 865, 385, 840, 475, 870],
  ].forEach(([x0, y0, cx, cy, x1, y1]) => {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cx, cy, x1, y1);
    ctx.stroke();
  });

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

  ctx.strokeStyle = COLORS.coralPulse;
  ctx.lineWidth = 26;
  ctx.beginPath();
  ctx.moveTo(195, 965);
  ctx.bezierCurveTo(310, 925, 455, 980, 585, 920);
  ctx.stroke();

  ctx.strokeStyle = COLORS.nerveCyan;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(395, 952);
  ctx.lineTo(355, 835);
  ctx.lineTo(245, 735);
  ctx.moveTo(355, 835);
  ctx.lineTo(395, 715);
  ctx.stroke();

  // Impact Starburst right at Forehead Pain Trigger + Sting Spikes on Koby!
  drawImpactStarburst(ctx, 355, 835, 0.08, {
    dur: 0.42,
    radius: 135,
    color: COLORS.coralPulse,
    innerColor: COLORS.kobyAmber,
    ringColor: COLORS.skyCryo,
  });
  drawElectricStingSpikes(ctx, 846, 1150, 128, 0.9, COLORS.skyCryo, 1.2);

  drawCalloutC1(ctx, 80, 355, "Pembuluh Melebar!", "Langit mulut beku picu", "alarm saraf ke dahi ↗", {
    shadowCol: COLORS.skyCryo,
    accentTextCol: "#0284C7",
    pointerSide: "none",
  });

  drawKoby(ctx, 846, 1295, 2.28, {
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

  drawAsymCaption(ctx, ["Pembuluh", "darah", "otak", "melebar", "mendadak!"], 3, true, 1610, 1.12);
  finishTexturedCardFrame(ctx, true);
}

export function renderStudySoapMicelle(ctx) {
  ctx.fillStyle = "#111829";
  ctx.fillRect(0, 0, W, H);

  drawAsymHeader(ctx, "left", 96, 108, "KIMIA HARIAN · MOLEKUL", "Ekor Tusuk Lemak,", "Kepala Ditarik Air!", COLORS.nerveCyan, true, 1);

  rr(ctx, 64, 1410, 952, 118, 24, "#334155", "#94A3B8", 6.5);
  rr(ctx, 64, 1410, 952, 38, 12, "#E2E8F0", INK, 5.5);

  const drawSurfactant = (cx, cy, ang, sc = 1) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    ctx.scale(sc, sc);
    ctx.strokeStyle = COLORS.kobyAmber;
    ctx.lineWidth = 8.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(14, 0);
    ctx.lineTo(30, -10);
    ctx.lineTo(46, 10);
    ctx.lineTo(64, -8);
    ctx.lineTo(80, 5);
    ctx.stroke();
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

  const mx = 685;
  const my = 860;
  ctx.strokeStyle = "rgba(56, 189, 248, 0.26)";
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(mx, my, 224, 0, Math.PI * 2);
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
    drawSurfactant(mx + Math.cos(ang) * 194, my + Math.sin(ang) * 194, ang + Math.PI, 1.0);
  }

  drawCalloutC2(ctx, 68, 415, "01", "MISEL", "Bola Pengurung Minyak", "Ekor kuning tusuk lemak,", "kepala biru ditarik air!", {
    stubCol: COLORS.nerveCyan,
  });

  drawKoby(ctx, 246, 1215, 2.05, {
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

  ctx.fillStyle = "rgba(255, 184, 46, 0.16)";
  for (let b = 0; b < 4; b++) {
    const y0 = 370 + b * 96;
    polyPath(ctx, [
      [64, y0],
      [480, y0 + 48],
      [480, y0 + 88],
      [64, y0 + 40],
    ]);
    ctx.fill();
  }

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
  rr(ctx, 228, 1018, 32, 78, 6, COLORS.nerveCyan, null);
  rr(ctx, 98, 1146, 316, 26, 10, "#CBD5E1", INK, 6.5);

  rr(ctx, 446, 1018, 136, 152, 24, "#DC2626", INK, 7.5);
  ctx.fillStyle = "#451A03";
  ctx.beginPath();
  ctx.ellipse(514, 1022, 62, 15, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  drawCalloutC4(ctx, 76, 440, "ENERGI TETAP 12%!", "Kafein cuma nutup kursi kantuk", {
    slabCol: COLORS.acidLime,
    arrowDir: 1,
  });

  drawAsymCaption(ctx, ["Kopi", "cuma", "bajak", "kursi", "molekul", "kantuk"], 2, false, 1610, 1.12);
  finishTexturedCardFrame(ctx, false);
}
