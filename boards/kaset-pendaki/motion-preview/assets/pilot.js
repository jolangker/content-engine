// Kaset Pendaki — Deterministic HyperFrames Motion Pilot (1080x1920 @ 30fps, 19.0s)
// Every pixel is a pure function of timeline time t (no Date.now, no unseeded Math.random).

const W = 1080;
const H = 1920;

const C = {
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
};

// Caption clauses synced strictly to audio_meta.json timestamps
const CAPTIONS = [
  {
    start: 0.05,
    end: 2.38,
    lines: [
      [{ text: "Rombongan mereka ", accent: false }, { text: "cuma berlima.", accent: "amber" }],
    ],
  },
  {
    start: 2.42,
    end: 4.78,
    lines: [
      [{ text: "Tapi di ", accent: false }, { text: "detik ke-14", accent: "amber" }, { text: " kaset ini,", accent: false }],
    ],
  },
  {
    start: 4.82,
    end: 6.96,
    lines: [
      [{ text: "ada ", accent: false }, { text: "satu orang lagi", accent: "red" }],
      [{ text: "di belakangnya.", accent: false }],
    ],
  },
  {
    start: 7.12,
    end: 10.52,
    lines: [
      [{ text: "Sebelum naik, ", accent: false }, { text: "Mbah penjaga pos", accent: "amber" }],
      [{ text: "sudah berpesan:", accent: false }],
    ],
  },
  {
    start: 10.54,
    end: 13.30,
    lines: [
      [{ text: "jangan hitung ulang", accent: "amber" }, { text: " rombongan", accent: false }],
      [{ text: "lewat tengah malam.", accent: false }],
    ],
  },
  {
    start: 13.45,
    end: 15.02,
    lines: [
      [{ text: "Begitu ", accent: false }, { text: "rekaman dijeda,", accent: "red" }],
    ],
  },
  {
    start: 15.04,
    end: 18.95,
    lines: [
      [{ text: "bayangan di luar tenda itu", accent: false }],
      [{ text: "tak pernah bergerak.", accent: "red" }],
    ],
  },
];

function clamp01(v) {
  return v <= 0 ? 0 : v >= 1 ? 1 : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeExpoOut(x) {
  x = clamp01(x);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function easePower4Out(x) {
  x = clamp01(x);
  return 1 - Math.pow(1 - x, 4);
}

function easePower2InOut(x) {
  x = clamp01(x);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

function easePower3In(x) {
  x = clamp01(x);
  return x * x * x;
}

function hash(n) {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function roundRectPath(ctx, x, y, w, h, r) {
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

function drawScanlinesAndGrain(ctx, t, strength = 0.22) {
  const frame = Math.floor(t * 30);
  // Subtle CRT scanlines across playable video frame (above caption band)
  ctx.fillStyle = `rgba(0, 0, 0, ${strength})`;
  for (let y = 0; y < 1460; y += 6) {
    ctx.fillRect(0, y, W, 2);
  }
  // Subtle deterministic analog dust/grain flecks (lightweight)
  ctx.fillStyle = "rgba(220, 240, 218, 0.055)";
  for (let i = 0; i < 42; i++) {
    const gx = hash(frame * 53 + i * 17) * W;
    const gy = hash(frame * 97 + i * 31) * 1450;
    const gw = 2 + hash(frame * 19 + i) * 5;
    ctx.fillRect(gx, gy, gw, 2);
  }
}

function drawTrackingTear(ctx, t, intensity) {
  if (intensity <= 0.01) return;
  const frame = Math.floor(t * 30);
  ctx.save();
  // Brief dip darken
  ctx.fillStyle = `rgba(4, 8, 5, ${0.42 * intensity})`;
  ctx.fillRect(0, 0, W, 1460);
  // 4 horizontal Hi8 tracking tear bars
  for (let i = 0; i < 5; i++) {
    const y = 180 + hash(frame * 41 + i * 13) * 1140;
    const h = 6 + hash(frame * 11 + i * 7) * 26;
    ctx.fillStyle = i % 2 === 0
      ? `rgba(220, 240, 218, ${0.34 * intensity})`
      : `rgba(217, 59, 48, ${0.24 * intensity})`;
    ctx.fillRect(0, y, W, h);
  }
  ctx.restore();
}

// ==================== SCENE 1: HOOK DIRECT-FLASH NIGHTSHOT (0.0 -> 7.0s) ====================
function drawScene1Hook(ctx, t) {
  const localT = t;
  ctx.fillStyle = C.phosphorDeep;
  ctx.fillRect(0, 0, W, H);

  // Subtle handheld camera breathe + late push-in on silhouette reveal (4.5 -> 6.8s)
  const revealP = easePower2InOut((localT - 4.4) / 2.2);
  const camScale = lerp(1.0, 1.075, revealP);
  const swayX = Math.sin(localT * 1.45) * 9 + Math.cos(localT * 0.72) * 5 - revealP * 24;
  const swayY = Math.cos(localT * 1.15) * 7 + Math.sin(localT * 0.55) * 4;
  const swayRot = Math.sin(localT * 0.9) * 0.006;

  ctx.save();
  ctx.translate(W * 0.5 + swayX, 740 + swayY);
  ctx.rotate(swayRot);
  ctx.scale(camScale, camScale);
  ctx.translate(-W * 0.5, -740);

  // Forest trunks & misty ridge
  ctx.fillStyle = "#070E08";
  ctx.fillRect(34, 110, 76, 1340);
  ctx.fillRect(148, 180, 44, 1260);
  ctx.fillRect(928, 90, 98, 1360);

  ctx.beginPath();
  ctx.moveTo(-40, 1320);
  ctx.quadraticCurveTo(540, 1210, 1120, 1310);
  ctx.lineTo(1120, 1600);
  ctx.lineTo(-40, 1600);
  ctx.closePath();
  ctx.fillStyle = "#111F14";
  ctx.fill();

  // Drifting mountain mist bands behind hiker
  const mistShift = Math.sin(localT * 0.55) * 48;
  const mg = ctx.createRadialGradient(540 + mistShift, 980, 40, 540 + mistShift, 980, 480);
  mg.addColorStop(0, "rgba(166, 194, 167, 0.16)");
  mg.addColorStop(1, "rgba(11, 20, 13, 0)");
  ctx.fillStyle = mg;
  ctx.fillRect(0, 520, W, 860);

  // UNCANNY EXTRA FIGURE standing motionless behind left shoulder
  // Starts barely perceptible (0.28) then catches IR edge light at 4.5s -> 0.92!
  const ghostVis = lerp(0.32, 0.96, easeExpoOut((localT - 4.45) / 0.85));
  ctx.save();
  ctx.globalAlpha = ghostVis;
  ctx.translate(722, 680);
  // Cloak/body
  ctx.beginPath();
  ctx.moveTo(48, 72);
  ctx.bezierCurveTo(48, 22, 124, 22, 132, 72);
  ctx.lineTo(156, 440);
  ctx.lineTo(24, 440);
  ctx.closePath();
  ctx.fillStyle = "#101B13";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "#89A88C";
  ctx.stroke();
  // Pale dimly lit head
  ctx.beginPath();
  ctx.arc(90, 32, 33, 0, Math.PI * 2);
  ctx.fillStyle = "#85A388";
  ctx.globalAlpha = ghostVis * 0.58;
  ctx.fill();
  // Pinpoint IR eye shine appearing during reveal
  ctx.globalAlpha = clamp01((localT - 4.75) / 0.45);
  ctx.fillStyle = C.flashPale;
  ctx.beginPath();
  ctx.arc(78, 32, 5.2, 0, Math.PI * 2);
  ctx.arc(102, 32, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // HERO HIKER (Illustrated 2D semi-realistic chiaroscuro figure, 56% frame height)
  const breathLift = Math.sin(localT * 2.1) * 4.5;
  ctx.save();
  ctx.translate(64, 520 + breathLift);

  // Torso jacket (olive-phosphor catching direct camcorder flash)
  ctx.beginPath();
  ctx.moveTo(64, 960);
  ctx.lineTo(104, 536);
  ctx.bezierCurveTo(128, 432, 240, 392, 368, 392);
  ctx.bezierCurveTo(496, 392, 584, 448, 608, 560);
  ctx.lineTo(640, 960);
  ctx.closePath();
  ctx.fillStyle = C.phosphorWash;
  ctx.fill();
  ctx.lineWidth = 9;
  ctx.strokeStyle = C.inkLine;
  ctx.stroke();

  // Hard flash highlight plane on camera-facing left side of jacket
  ctx.beginPath();
  ctx.moveTo(112, 552);
  ctx.bezierCurveTo(144, 464, 248, 424, 368, 424);
  ctx.lineTo(432, 960);
  ctx.lineTo(80, 960);
  ctx.closePath();
  ctx.fillStyle = "rgba(146, 178, 149, 0.62)";
  ctx.fill();

  // Jacket zipper & collar V
  ctx.strokeStyle = "#18271B";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(364, 448);
  ctx.lineTo(364, 940);
  ctx.stroke();

  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(248, 408);
  ctx.lineTo(328, 480);
  ctx.lineTo(364, 448);
  ctx.lineTo(400, 480);
  ctx.lineTo(480, 408);
  ctx.stroke();

  // Heavy carrier shoulder straps + chest buckle
  ctx.fillStyle = "#121B14";
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(184, 416); ctx.lineTo(152, 896); ctx.lineTo(224, 896); ctx.lineTo(248, 408); ctx.closePath();
  ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(456, 416); ctx.lineTo(488, 896); ctx.lineTo(560, 896); ctx.lineTo(520, 424); ctx.closePath();
  ctx.fill(); ctx.stroke();

  // Sternum strap & plastic buckle
  ctx.fillStyle = "#18241A";
  ctx.fillRect(220, 622, 272, 20);
  roundRectPath(ctx, 330, 610, 66, 44, 8);
  ctx.fillStyle = "#324636";
  ctx.fill();
  ctx.stroke();

  // Hood surrounding head
  ctx.beginPath();
  ctx.moveTo(200, 400);
  ctx.bezierCurveTo(184, 224, 256, 144, 368, 144);
  ctx.bezierCurveTo(480, 144, 544, 224, 528, 400);
  ctx.closePath();
  ctx.fillStyle = C.phosphorMid;
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.stroke();

  // Head & Face (bright overexposed NightShot flash pale with hard shadow side)
  ctx.beginPath();
  ctx.moveTo(248, 224);
  ctx.bezierCurveTo(248, 160, 480, 160, 480, 224);
  ctx.bezierCurveTo(488, 336, 448, 424, 364, 440);
  ctx.bezierCurveTo(280, 424, 240, 336, 248, 224);
  ctx.closePath();
  ctx.fillStyle = C.flashPale;
  ctx.fill();
  ctx.stroke();

  // Hard right-cheek shadow
  ctx.beginPath();
  ctx.moveTo(424, 200);
  ctx.bezierCurveTo(464, 216, 480, 264, 480, 320);
  ctx.bezierCurveTo(464, 384, 424, 424, 364, 440);
  ctx.bezierCurveTo(408, 384, 432, 304, 424, 200);
  ctx.closePath();
  ctx.fillStyle = "rgba(59, 83, 63, 0.68)";
  ctx.fill();

  // Nose ridge
  ctx.strokeStyle = "#1B2A1E";
  ctx.lineWidth = 5.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(364, 288); ctx.lineTo(356, 344); ctx.lineTo(380, 352);
  ctx.stroke();

  // Eyes (anxious eye glance dart right toward shoulder at t=2.2s, then snap back to camera at t=4.6s)
  const glanceR = easeExpoOut((localT - 2.15) / 0.18) - easeExpoOut((localT - 4.55) / 0.16);
  const pupilShiftX = glanceR * 8;
  // Brows
  ctx.strokeStyle = C.inkLine;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(280, 272); ctx.lineTo(348, 280);
  ctx.moveTo(452, 272); ctx.lineTo(384, 280);
  ctx.stroke();
  // Eye whites
  for (const ex of [316, 420]) {
    ctx.beginPath();
    ctx.ellipse(ex, 308, 24, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#F5FBF4";
    ctx.fill();
    ctx.lineWidth = 5;
    ctx.strokeStyle = C.inkLine;
    ctx.stroke();
    // Pupil + IR glint
    ctx.beginPath();
    ctx.arc(ex + pupilShiftX, 308, 8.5, 0, Math.PI * 2);
    ctx.fillStyle = "#080D09";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + pupilShiftX + 3, 304, 3.6, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
  }

  // Tense mouth
  ctx.beginPath();
  ctx.moveTo(336, 384);
  ctx.quadraticCurveTo(364, 372, 392, 384);
  ctx.lineWidth = 7;
  ctx.strokeStyle = "#152017";
  ctx.stroke();

  // Deterministic drifting cold mountain breath vapor puffs
  for (let p = 0; p < 2; p++) {
    const cycle = ((localT * 0.42 + p * 0.5) % 1);
    const alpha = Math.sin(cycle * Math.PI) * 0.36;
    const bx = 408 + cycle * 95;
    const by = 415 - cycle * 64;
    const rx = 28 + cycle * 44;
    const ry = 14 + cycle * 24;
    ctx.fillStyle = `rgba(220, 240, 218, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(bx, by, rx, ry, -0.25, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore(); // end hero hiker

  // Direct IR flashlight radial cone vignette
  const flashX = 460 + revealP * 110;
  const ir = ctx.createRadialGradient(flashX, 860, 40, flashX, 860, 740);
  ir.addColorStop(0, "rgba(220, 240, 218, 0.28)");
  ir.addColorStop(0.48, "rgba(68, 94, 72, 0.14)");
  ir.addColorStop(1, "rgba(5, 9, 6, 0.94)");
  ctx.fillStyle = ir;
  ctx.fillRect(-100, -100, W + 200, H + 200);

  ctx.restore(); // end camera sway

  // Hook Title (lands crisply 0.08..0.42s, holds dead still until 3.9s, exits cleanly)
  const titleIn = easePower4Out((localT - 0.06) / 0.34);
  const titleOut = 1 - easePower3In((localT - 3.85) / 0.22);
  const titleAlpha = clamp01(titleIn * titleOut);
  if (titleAlpha > 0.01) {
    ctx.save();
    ctx.globalAlpha = titleAlpha;
    const ty = lerp(246, 224, titleIn);
    ctx.font = '700 78px "Oswald", sans-serif';
    ctx.fillStyle = C.flashPale;
    ctx.shadowColor = "rgba(5, 9, 6, 0.85)";
    ctx.shadowBlur = 16;
    ctx.fillText("ORANG KEENAM DI POS 3", 64, ty, W - 128);
    ctx.shadowBlur = 0;
    ctx.fillStyle = C.alertRed;
    ctx.fillRect(64, ty + 20, 390 * titleIn, 8);
    ctx.restore();
  }

  drawScanlinesAndGrain(ctx, t, 0.22);

  // Tape cut tear at end of Scene 1
  if (localT > 6.86) {
    drawTrackingTear(ctx, t, clamp01((localT - 6.86) / 0.12));
  }

  drawDiegeticHud(ctx, {
    mode: "REC",
    rightLabel: "NIGHTSHOT",
    timecode: `12 NOV 2003 · 02:18:${String(14 + Math.floor(localT)).padStart(2, "0")}`,
    progress: localT / 19.0,
    amber: false,
    t,
  });
}

// ==================== SCENE 2: BASECAMP AMBER CONTRAST (7.0 -> 13.35s) ====================
function drawScene2Basecamp(ctx, t) {
  const localT = t - 7.0;
  ctx.fillStyle = C.basecampBg;
  ctx.fillRect(0, 0, W, H);

  // Calm slow push-in toward Mbah penjaga pos
  const pushP = easePower2InOut(localT / 6.2);
  const scale = lerp(1.0, 1.075, pushP);
  const swayX = Math.sin(localT * 0.9) * 5;
  const swayY = Math.cos(localT * 0.7) * 4;

  ctx.save();
  ctx.translate(W * 0.5 + swayX, 780 + swayY);
  ctx.scale(scale, scale);
  ctx.translate(-W * 0.5, -780);

  // Wooden basecamp planks
  ctx.strokeStyle = "#241D16";
  ctx.lineWidth = 4;
  for (let y = 260; y < 1460; y += 220) {
    ctx.beginPath();
    ctx.moveTo(0, y); ctx.lineTo(W, y);
    ctx.stroke();
  }

  // Gently swinging hanging tungsten porch bulb
  const bulbSwing = Math.sin(localT * 1.15) * 14;
  const bulbX = 540 + bulbSwing;
  const bulbY = 342;

  const bulbGlow = ctx.createRadialGradient(bulbX, bulbY, 18, bulbX, bulbY, 760);
  bulbGlow.addColorStop(0, "rgba(255, 225, 158, 0.56)");
  bulbGlow.addColorStop(0.42, "rgba(226, 170, 89, 0.20)");
  bulbGlow.addColorStop(1, "rgba(18, 16, 13, 0)");
  ctx.fillStyle = bulbGlow;
  ctx.fillRect(0, 0, W, 1500);

  // Cord & bulb shade
  ctx.strokeStyle = "#3D3226";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(540, 0); ctx.lineTo(bulbX, bulbY - 40);
  ctx.stroke();
  ctx.fillStyle = "#2A221A";
  ctx.beginPath();
  ctx.moveTo(bulbX - 48, bulbY - 40);
  ctx.lineTo(bulbX + 48, bulbY - 40);
  ctx.lineTo(bulbX + 34, bulbY - 6);
  ctx.lineTo(bulbX - 34, bulbY - 6);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#FFF0C4";
  ctx.beginPath();
  ctx.arc(bulbX, bulbY + 12, 22, 0, Math.PI * 2);
  ctx.fill();

  // Basecamp wooden notice board on left wall
  roundRectPath(ctx, 76, 540, 260, 340, 8);
  ctx.fillStyle = "#211A14";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#3E3024";
  ctx.stroke();
  ctx.fillStyle = "rgba(213, 198, 174, 0.84)";
  ctx.fillRect(104, 580, 204, 130);
  ctx.fillStyle = "#3B3126";
  ctx.fillRect(124, 616, 154, 7);
  ctx.fillRect(124, 646, 128, 6);
  ctx.fillStyle = C.alertRed;
  ctx.fillRect(124, 676, 146, 7);

  // MBAH JURU KUNCI CHARACTER (grounded local elder, 54% frame height)
  // Subtle deliberate head tilt/nod when giving the taboo at localT ~3.5s
  const warnNod = Math.sin(clamp01((localT - 3.4) / 1.4) * Math.PI) * 9;
  const blink = (localT > 2.1 && localT < 2.24) || (localT > 5.0 && localT < 5.14);

  ctx.save();
  ctx.translate(274, 570);

  // Shoulders & weathered dark jacket
  ctx.beginPath();
  ctx.moveTo(32, 880);
  ctx.lineTo(72, 464);
  ctx.bezierCurveTo(104, 376, 432, 376, 464, 464);
  ctx.lineTo(504, 880);
  ctx.closePath();
  ctx.fillStyle = "#2C221A";
  ctx.fill();
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#0B0907";
  ctx.stroke();

  // Warm sarong/scarf draped over shoulders
  ctx.beginPath();
  ctx.moveTo(96, 424);
  ctx.quadraticCurveTo(268, 528, 440, 424);
  ctx.lineTo(464, 576);
  ctx.quadraticCurveTo(268, 640, 72, 576);
  ctx.closePath();
  ctx.fillStyle = C.basecampWarm;
  ctx.fill();
  ctx.stroke();

  // Warm top-light rim on shoulders
  ctx.beginPath();
  ctx.moveTo(96, 416);
  ctx.bezierCurveTo(176, 384, 360, 384, 440, 416);
  ctx.strokeStyle = "rgba(240, 199, 123, 0.72)";
  ctx.lineWidth = 7;
  ctx.stroke();

  // Head group with subtle deliberate nod
  ctx.save();
  ctx.translate(0, warnNod);

  ctx.beginPath();
  ctx.moveTo(160, 224);
  ctx.bezierCurveTo(160, 136, 376, 136, 376, 224);
  ctx.bezierCurveTo(384, 344, 344, 432, 268, 448);
  ctx.bezierCurveTo(192, 432, 152, 344, 160, 224);
  ctx.closePath();
  ctx.fillStyle = "#C29978";
  ctx.fill();
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#0B0907";
  ctx.stroke();

  // Chin/jaw warm shadow
  ctx.beginPath();
  ctx.moveTo(160, 264);
  ctx.bezierCurveTo(192, 384, 256, 432, 344, 416);
  ctx.bezierCurveTo(304, 448, 224, 456, 176, 384);
  ctx.closePath();
  ctx.fillStyle = "rgba(71, 48, 33, 0.56)";
  ctx.fill();

  // Peci cap
  ctx.beginPath();
  ctx.moveTo(144, 208);
  ctx.lineTo(160, 104);
  ctx.quadraticCurveTo(268, 80, 376, 104);
  ctx.lineTo(392, 208);
  ctx.closePath();
  ctx.fillStyle = "#181512";
  ctx.fill();
  ctx.stroke();

  // Grave brows & calm eyes
  ctx.strokeStyle = "#18120E";
  ctx.lineWidth = 8.5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(192, 260); ctx.lineTo(244, 264);
  ctx.moveTo(344, 260); ctx.lineTo(292, 264);
  ctx.stroke();

  if (blink) {
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(206, 288); ctx.lineTo(234, 288);
    ctx.moveTo(302, 288); ctx.lineTo(330, 288);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#140F0C";
    ctx.beginPath();
    ctx.arc(220, 288, 9.5, 0, Math.PI * 2);
    ctx.arc(316, 288, 9.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mustache & calm mouth
  ctx.strokeStyle = "#2D221B";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(224, 352);
  ctx.quadraticCurveTo(268, 336, 312, 352);
  ctx.stroke();
  ctx.strokeStyle = "#1A130F";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(240, 376);
  ctx.quadraticCurveTo(268, 372, 296, 376);
  ctx.stroke();

  ctx.restore(); // end head nod
  ctx.restore(); // end Mbah
  ctx.restore(); // end camera push

  drawScanlinesAndGrain(ctx, t, 0.14);

  // Brief tape glitches at entry (0..0.12s) and exit (6.22..6.35s)
  if (localT < 0.12) {
    drawTrackingTear(ctx, t, 1 - localT / 0.12);
  } else if (localT > 6.22) {
    drawTrackingTear(ctx, t, (localT - 6.22) / 0.13);
  }

  drawDiegeticHud(ctx, {
    mode: "REC",
    rightLabel: "BASECAMP",
    timecode: `11 NOV 2003 · 20:15:${String(8 + Math.floor(localT)).padStart(2, "0")}`,
    progress: t / 19.0,
    amber: true,
    t,
  });
}

// ==================== SCENE 3: LIVE TENT -> II PAUSED + ZOOM + PAMALI CARD (13.35 -> 19.0s) ====================
function drawScene3PausePamali(ctx, t) {
  const localT = t - 13.35;
  const pauseAt = 1.02; // global t = 14.37s (right on "dijeda"!)
  const isPaused = localT >= pauseAt;
  const freezeTime = Math.min(localT, pauseAt);

  ctx.fillStyle = "#0A130C";
  ctx.fillRect(0, 0, W, H);

  // Live pan before pause (0..1.02s), then crisp optical 1.22x zoom onto shadow (1.02..1.44s)
  const panP = easePower2InOut(freezeTime / pauseAt);
  const zoomP = isPaused ? easePower4Out((localT - pauseAt) / 0.42) : 0;
  const camScale = lerp(1.0, 1.22, zoomP);
  const camTx = lerp(34, -22, panP) - zoomP * 112;
  const camTy = lerp(14, -10, panP) + zoomP * 54;
  const liveSwayX = isPaused ? 0 : Math.sin(freezeTime * 2.2) * 8;
  const liveSwayY = isPaused ? 0 : Math.cos(freezeTime * 1.9) * 6;

  ctx.save();
  ctx.translate(W * 0.5 + camTx + liveSwayX, 660 + camTy + liveSwayY);
  ctx.scale(camScale, camScale);
  ctx.translate(-W * 0.5, -660);

  // Tent interior walls (flysheet panels)
  ctx.beginPath();
  ctx.moveTo(-60, 1480);
  ctx.lineTo(140, 240);
  ctx.lineTo(940, 240);
  ctx.lineTo(1140, 1480);
  ctx.closePath();
  ctx.fillStyle = "#1C2E20";
  ctx.fill();

  // Center tent zipper seam
  ctx.strokeStyle = "#111C13";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(540, 240); ctx.lineTo(540, 1480);
  ctx.stroke();

  // Frozen hiker sitting on left looking up in shock toward the shadow
  ctx.save();
  ctx.translate(48, 664);
  ctx.beginPath();
  ctx.moveTo(16, 800);
  ctx.lineTo(56, 416);
  ctx.bezierCurveTo(80, 344, 272, 344, 296, 416);
  ctx.lineTo(336, 800);
  ctx.closePath();
  ctx.fillStyle = "#3B533F";
  ctx.fill();
  ctx.lineWidth = 9;
  ctx.strokeStyle = "#080D09";
  ctx.stroke();

  // Neck buff
  ctx.beginPath();
  ctx.moveTo(88, 376);
  ctx.quadraticCurveTo(176, 432, 264, 376);
  ctx.lineTo(272, 480);
  ctx.quadraticCurveTo(176, 528, 80, 480);
  ctx.closePath();
  ctx.fillStyle = "#1F2E22";
  ctx.fill();
  ctx.stroke();

  // Head & beanie
  ctx.beginPath();
  ctx.moveTo(104, 256);
  ctx.bezierCurveTo(104, 176, 256, 176, 256, 256);
  ctx.bezierCurveTo(260, 336, 224, 384, 180, 392);
  ctx.bezierCurveTo(136, 384, 100, 336, 104, 256);
  ctx.closePath();
  ctx.fillStyle = "#CDE2CC";
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(96, 248);
  ctx.bezierCurveTo(96, 168, 256, 160, 264, 232);
  ctx.bezierCurveTo(224, 208, 144, 208, 96, 248);
  ctx.closePath();
  ctx.fillStyle = "#18261B";
  ctx.fill();
  ctx.stroke();

  // Startled eye staring right-upward at shadow
  ctx.strokeStyle = "#080D09";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(184, 256); ctx.lineTo(236, 248);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(212, 276, 16, 11, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#F4FBF3";
  ctx.fill();
  ctx.lineWidth = 4.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(217, 274, 5.5, 0, Math.PI * 2);
  ctx.fillStyle = "#080D09";
  ctx.fill();
  ctx.restore();

  // MOTIONLESS HUMAN SHADOW standing right outside the right tent flysheet!
  ctx.save();
  ctx.translate(568, 368);
  ctx.fillStyle = "rgba(6, 11, 7, 0.92)";
  ctx.beginPath();
  ctx.moveTo(72, 648);
  ctx.lineTo(104, 256);
  ctx.bezierCurveTo(120, 192, 256, 192, 272, 256);
  ctx.lineTo(312, 648);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.arc(188, 136, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Directional NightShot IR cone illuminating tent wall
  const tentIr = ctx.createRadialGradient(640, 740, 30, 640, 740, 740);
  tentIr.addColorStop(0, "rgba(220, 240, 218, 0.28)");
  tentIr.addColorStop(0.5, "rgba(62, 87, 66, 0.14)");
  tentIr.addColorStop(1, "rgba(5, 9, 6, 0.94)");
  ctx.fillStyle = tentIr;
  ctx.fillRect(-200, -200, W + 400, H + 400);

  ctx.restore(); // end zoom camera

  // Forensic overlays after II PAUSED locks (localT >= pauseAt)
  if (isPaused) {
    const dt = localT - pauseAt;

    // 1. Red forensic corner brackets snap from 1.24x -> 1.0x (0.26s expo.out)
    const brP = easeExpoOut(dt / 0.26);
    const brScale = lerp(1.24, 1.0, brP);
    const cx = 684;
    const cy = 626;
    const bw = 344 * brScale;
    const bh = 496 * brScale;
    const x0 = cx - bw * 0.5;
    const x1 = cx + bw * 0.5;
    const y0 = cy - bh * 0.5;
    const y1 = cy + bh * 0.5;
    const arm = 62;

    // Subtle alive pulse on bracket opacity after lock so paused frame never triggers flat-static
    const pulse = 0.82 + 0.18 * Math.sin(dt * 4.2);
    ctx.save();
    ctx.strokeStyle = `rgba(217, 59, 48, ${brP * pulse})`;
    ctx.lineWidth = 8;
    ctx.lineCap = "square";
    ctx.beginPath();
    // TL
    ctx.moveTo(x0, y0 + arm); ctx.lineTo(x0, y0); ctx.lineTo(x0 + arm, y0);
    // TR
    ctx.moveTo(x1 - arm, y0); ctx.lineTo(x1, y0); ctx.lineTo(x1, y0 + arm);
    // BL
    ctx.moveTo(x0, y1 - arm); ctx.lineTo(x0, y1); ctx.lineTo(x0 + arm, y1);
    // BR
    ctx.moveTo(x1 - arm, y1); ctx.lineTo(x1, y1); ctx.lineTo(x1, y1 - arm);
    ctx.stroke();
    ctx.restore();

    // 2. Dashed leader line grows downward from bracket bottom (dt 0.22..0.46s)
    const lineP = easePower4Out((dt - 0.20) / 0.24);
    if (lineP > 0.01) {
      ctx.save();
      ctx.strokeStyle = C.alertRed;
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 9]);
      ctx.beginPath();
      ctx.moveTo(cx, y1);
      ctx.lineTo(cx, y1 + 98 * lineP);
      ctx.stroke();
      ctx.restore();
    }

    // 3. Grounded PAMALI LERENG · POS 3 field-note card reveals cleanly (dt 0.36..0.68s) then holds dead still!
    const cardP = easePower4Out((dt - 0.36) / 0.32);
    if (cardP > 0.01) {
      const cardX = 204;
      const cardY = 972;
      const cardW = 804;
      const cardH = 296;

      ctx.save();
      ctx.beginPath();
      ctx.rect(cardX - 6, cardY - 6, cardW + 12, (cardH + 12) * cardP);
      ctx.clip();

      roundRectPath(ctx, cardX, cardY, cardW, cardH, 14);
      ctx.fillStyle = "rgba(15, 19, 16, 0.95)";
      ctx.fill();
      ctx.lineWidth = 4.5;
      ctx.strokeStyle = C.pamaliAmber;
      ctx.stroke();

      // Header
      ctx.font = '600 28px "IBM Plex Mono", monospace';
      ctx.fillStyle = C.pamaliAmber;
      ctx.fillText("PAMALI LERENG · POS 3", cardX + 38, cardY + 62);

      // Subtle divider
      ctx.fillStyle = "rgba(226, 170, 89, 0.28)";
      ctx.fillRect(cardX + 38, cardY + 82, cardW - 76, 2);

      // Body (generous padding, crisp 34px Plus Jakarta Sans)
      ctx.font = '500 34px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = "#EEF6EE";
      ctx.fillText("Menghitung ulang jumlah rombongan", cardX + 38, cardY + 138);
      ctx.fillText("lewat jam 12 dipercaya “mengundang”", cardX + 38, cardY + 188);
      ctx.font = '700 34px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = C.pamaliAmber;
      ctx.fillText("yang tak tercatat ikut bermalam.", cardX + 38, cardY + 238);

      ctx.restore();
    }
  }

  // Subtle moving scanline shimmer (keeps paused CRT frame authentic and alive)
  const driftScan = (t * 60) % 1460;
  ctx.fillStyle = "rgba(220, 240, 218, 0.045)";
  ctx.fillRect(0, driftScan, W, 18);

  drawScanlinesAndGrain(ctx, t, isPaused ? 0.25 : 0.22);

  // Brief tape glitch at scene entry & right on II PAUSED lock!
  if (localT < 0.12) {
    drawTrackingTear(ctx, t, 1 - localT / 0.12);
  } else if (localT >= pauseAt - 0.08 && localT <= pauseAt + 0.10) {
    const gp = 1 - Math.abs(localT - pauseAt) / 0.10;
    drawTrackingTear(ctx, t, clamp01(gp));
  }

  drawDiegeticHud(ctx, {
    mode: isPaused ? "PAUSED" : "REC",
    rightLabel: isPaused ? "ZOOM 2X · POS 3" : "2.640 MDPL",
    timecode: isPaused ? "02:18:44 · FRAME TERKUNCI" : "12 NOV 2003 · 02:18:43",
    progress: isPaused ? 14.37 / 19.0 : t / 19.0,
    amber: false,
    paused: isPaused,
    t,
  });
}

// ==================== DIEGETIC CAMCORDER HUD + CAPTION BAND ====================
function drawDiegeticHud(ctx, opts) {
  const { mode, rightLabel, timecode, progress, amber, paused, t } = opts;

  // Top HUD bar (inside safe margin y=72, legible 30px IBM Plex Mono)
  ctx.save();
  if (mode === "PAUSED") {
    roundRectPath(ctx, 64, 58, 254, 62, 10);
    ctx.fillStyle = "rgba(24, 13, 12, 0.92)";
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = C.alertRed;
    ctx.stroke();

    ctx.font = '600 30px "IBM Plex Mono", monospace';
    ctx.fillStyle = "#F08A80";
    ctx.fillText("II PAUSED", 96, 99);
  } else {
    const recBlink = Math.floor(t * 2) % 2 === 0 ? 1 : 0.28;
    ctx.fillStyle = `rgba(217, 59, 48, ${recBlink})`;
    ctx.beginPath();
    ctx.arc(82, 88, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = '600 32px "IBM Plex Mono", monospace';
    ctx.fillStyle = amber ? "#F0DFC2" : C.flashPale;
    ctx.fillText("REC · SP", 112, 99);
  }

  ctx.font = '600 30px "IBM Plex Mono", monospace';
  ctx.textAlign = "right";
  ctx.fillStyle = amber ? C.pamaliAmber : (paused ? C.flashPale : C.phosphorLit);
  ctx.fillText(rightLabel, W - 64, 99);
  ctx.textAlign = "left";

  // Dark bottom tape scrim right above caption band so timecode never clashes with visuals
  const scrim = ctx.createLinearGradient(0, 1280, 0, 1460);
  scrim.addColorStop(0, "rgba(5, 9, 6, 0)");
  scrim.addColorStop(1, "rgba(5, 9, 6, 0.92)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 1280, W, 180);

  // Lower tape timecode + scrubber strip (y=1358..1418)
  ctx.font = '600 28px "IBM Plex Mono", monospace';
  ctx.fillStyle = paused ? C.alertSoft : (amber ? "#C9B290" : C.phosphorLit);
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

function drawCaptions(ctx, t) {
  // Grounded fixed lower caption region [64, 1460, 952, 230] + dark lower edge
  ctx.fillStyle = "rgba(5, 9, 6, 0.95)";
  ctx.fillRect(0, 1456, W, H - 1456);

  const active = CAPTIONS.find((c) => t >= c.start && t <= c.end);
  if (!active) return;

  ctx.save();
  const fontSize = 48;
  const lineHeight = 66;
  const totalH = active.lines.length * lineHeight;
  const startY = 1575 - totalH * 0.5 + 38;

  active.lines.forEach((segments, idx) => {
    // Measure total line width for exact centered placement
    let totalW = 0;
    const measured = segments.map((seg) => {
      ctx.font = `${seg.accent ? 700 : 600} ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      const w = ctx.measureText(seg.text).width;
      totalW += w;
      return { ...seg, w };
    });

    let x = (W - totalW) * 0.5;
    const y = startY + idx * lineHeight;
    for (const seg of measured) {
      ctx.font = `${seg.accent ? 700 : 600} ${fontSize}px "Plus Jakarta Sans", sans-serif`;
      ctx.fillStyle = seg.accent === "amber" ? C.pamaliAmber : (seg.accent === "red" ? C.alertSoft : "#EEF6EE");
      ctx.fillText(seg.text, x, y);
      x += seg.w;
    }
  });
  ctx.restore();
}

export function renderPilot(ctx, t) {
  const safeT = Math.max(0, Math.min(19.0, Number(t) || 0));
  if (safeT < 7.0) {
    drawScene1Hook(ctx, safeT);
  } else if (safeT < 13.35) {
    drawScene2Basecamp(ctx, safeT);
  } else {
    drawScene3PausePamali(ctx, safeT);
  }
  drawCaptions(ctx, safeT);
}
