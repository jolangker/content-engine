// Kaset Pendaki v2 — Shared Independent Static Studies (1080x1920) &
// 19.0s Deterministic HyperFrames Motion Preview Pilot.
// Pure function of timeline time t (zero Math.random, zero Date.now).

import {
  W,
  H,
  C,
  CAPTION_REGION,
  clamp01,
  lerp,
  ease,
  drawTaperedInk,
  drawNightForestBackdrop,
  drawInhabitedBasecamp,
  drawBasecampForegroundTable,
  drawUncannyShadowFigure,
  drawHikerCloseUp,
  drawMbahJuruKunci,
  drawHikerTrailOTS,
  drawRedBoundaryClothOnBranch,
  drawTentInteriorScene,
  drawForensicBrackets,
  drawPamaliFieldNoteSlip,
  drawScanlinesAndGrain,
  drawDiegeticHud,
  drawCaptions,
  renderTransition,
} from "./kit.js";

function M() {
  return window.MotionKit;
}

// Caption clauses synced strictly to motion-preview/audio_meta.json timestamps
export const PILOT_CAPTIONS = [
  {
    start: 0.05,
    end: 2.38,
    lines: [[{ text: "Rombongan mereka ", accent: false }, { text: "cuma berlima.", accent: "amber" }]],
  },
  {
    start: 2.42,
    end: 4.78,
    lines: [
      [
        { text: "Tapi di ", accent: false },
        { text: "detik ke-14", accent: "amber" },
        { text: " kaset ini,", accent: false },
      ],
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
    lines: [[{ text: "Begitu ", accent: false }, { text: "rekaman dijeda,", accent: "red" }]],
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

// Expose readable non-caption text blocks for dom_lint.py readcheck verification
export function getPilotTexts(t) {
  const safeT = Math.max(0, Math.min(19.0, Number(t) || 0));
  const out = [];
  if (safeT >= 0.06 && safeT <= 4.07) {
    out.push({
      id: "hook-title",
      text: "ORANG KEENAM DI POS 3",
      bbox: [64 / W, 152 / H, 880 / W, 240 / H],
      fs: 78 / H,
    });
  }
  if (safeT >= 14.73 && safeT <= 19.0) {
    out.push({
      id: "pamali-card",
      text: "PAMALI LERENG POS 3 Menghitung ulang jumlah rombongan lewat jam 12 dipercaya mengundang yang tak tercatat ikut bermalam.",
      bbox: [186 / W, 974 / H, 1004 / W, 1268 / H],
      fs: 33 / H,
    });
  }
  return out;
}

// ============================================================================
// SCENE 1: HOOK DIRECT-FLASH NIGHTSHOT (0.0 -> 7.0s)
// ============================================================================
function drawScene1Body(ctx, localT, globalT, opts = {}) {
  const m = M();
  const showTitle = opts.showTitle !== undefined ? opts.showTitle : true;

  // Caption-safe Camera2D with logarithmic reveal push + deterministic handheld breathe
  const cam = m.createCamera2D({
    worldWidth: W,
    worldHeight: H,
    captionRegion: CAPTION_REGION,
    safeMargin: 60,
    keyframes: [
      { t: 0.0, x: 540, y: 760, zoom: 1.0, rot: 0.002, focusBottomY: 1370 },
      { t: 4.35, x: 534, y: 754, zoom: 1.015, rot: -0.003, focusBottomY: 1370, ease: "sine.inOut" },
      { t: 6.75, x: 582, y: 746, zoom: 1.095, rot: 0.004, focusBottomY: 1360, ease: "power2.inOut" },
    ],
    shakes: [{ t: 4.78, amp: 10, rotAmp: 0.008, decay: 12, freq: 34, seed: 404 }],
  });

  // Reactive reveal track driving uncanny silhouette visibility + IR flash cone focus
  const revealTrack = m.track([
    { t: 0.0, v: 0.0 },
    { t: 4.4, v: 0.06, ease: "sine.inOut" },
    { t: 5.35, v: 1.0, ease: "expo.out" },
  ]);
  const revealP = revealTrack(localT);

  // Subtle handheld breathe layered cleanly with Camera2D
  const breatheX = Math.sin(localT * 1.45) * 7 + Math.cos(localT * 0.7) * 4;
  const breatheY = Math.cos(localT * 1.15) * 5;

  drawNightForestBackdrop(ctx, localT, cam, {
    mode: "closeup",
    flashX: 460 + revealP * 140,
    flashY: 860,
    mistAlpha: 0.2,
  });

  // Hero & Uncanny Presence Plane (Parallax 1.0 + handheld breathe)
  ctx.save();
  cam.apply(ctx, localT, 1.0);
  ctx.translate(breatheX, breatheY);

  // Uncanny 6th figure partially obscured in mist behind left shoulder
  drawUncannyShadowFigure(ctx, localT, {
    x: 716,
    y: 670,
    scale: 1.0,
    visibility: lerp(0.32, 0.96, revealP),
    eyeAlpha: clamp01((localT - 4.72) / 0.42),
  });

  // Hero Indonesian hiker turning anxiously, IK hand gripping carrier strap
  const glance =
    ease("expo.out", clamp01((localT - 2.15) / 0.18)) -
    ease("expo.out", clamp01((localT - 4.55) / 0.16));
  const gripLift = ease("power2.inOut", clamp01((localT - 1.8) / 1.4));

  drawHikerCloseUp(ctx, localT, {
    x: 52,
    y: 516,
    scale: 1.0,
    glanceX: glance,
    headTurn: glance * 0.65,
    handGripLift: gripLift,
    breathActive: true,
  });

  // Motivated direct IR flash cone vignette
  const flashX = 460 + revealP * 115;
  const ir = ctx.createRadialGradient(flashX, 860, 40, flashX, 860, 740);
  ir.addColorStop(0, "rgba(220, 240, 218, 0.26)");
  ir.addColorStop(0.48, "rgba(68, 94, 72, 0.14)");
  ir.addColorStop(1, "rgba(5, 9, 6, 0.94)");
  ctx.fillStyle = ir;
  ctx.fillRect(-140, -140, W + 280, H + 280);
  ctx.restore();

  // Hook Title (arrives from subtle oversize/edge, holds dead still, exits faster)
  if (showTitle) {
    const titleIn = opts.forceTitle ? 1 : ease("power4.out", clamp01((localT - 0.06) / 0.34));
    const titleOut = opts.forceTitle ? 1 : 1 - ease("power3.in", clamp01((localT - 3.85) / 0.22));
    const titleAlpha = clamp01(titleIn * titleOut);
    if (titleAlpha > 0.01) {
      ctx.save();
      ctx.globalAlpha = titleAlpha;
      const ty = lerp(244, 222, titleIn);
      ctx.font = '700 78px "Oswald", sans-serif';
      ctx.fillStyle = C.flashPale;
      ctx.shadowColor = "rgba(5, 9, 6, 0.88)";
      ctx.shadowBlur = 16;
      ctx.fillText("ORANG KEENAM DI POS 3", 64, ty, W - 128);
      ctx.shadowBlur = 0;

      // Progressive tapered red underline (self-drawing mark)
      drawTaperedInk(ctx, [[64, ty + 20], [454, ty + 20]], {
        width: 8,
        taperStart: 0.03,
        taperEnd: 0.28,
        progress: titleIn,
        color: C.alertRed,
        seed: 951,
      });
      ctx.restore();
    }
  }

  drawScanlinesAndGrain(ctx, globalT, { scanStrength: 0.21 });

  drawDiegeticHud(ctx, {
    mode: "REC",
    rightLabel: "NIGHTSHOT",
    timecode: `12 NOV 2003 · 02:18:${String(14 + Math.floor(localT)).padStart(2, "0")}`,
    progress: opts.progress !== undefined ? opts.progress : globalT / 19.0,
    amber: false,
    t: globalT,
  });
}

// ============================================================================
// SCENE 2: INHABITED BASECAMP AMBER CONTRAST (7.0 -> 13.35s)
// ============================================================================
function drawScene2Body(ctx, localT, globalT, opts = {}) {
  const m = M();

  // Caption-safe Camera2D slow push-in toward Mbah penjaga pos
  const cam = m.createCamera2D({
    worldWidth: W,
    worldHeight: H,
    captionRegion: CAPTION_REGION,
    safeMargin: 60,
    keyframes: [
      { t: 0.0, x: 540, y: 780, zoom: 1.0, focusBottomY: 1370 },
      { t: 6.3, x: 540, y: 760, zoom: 1.075, focusBottomY: 1360, ease: "power2.inOut" },
    ],
  });

  drawInhabitedBasecamp(ctx, localT, cam);

  // Midground Mbah Juru Kunci (Parallax 1.0)
  ctx.save();
  cam.apply(ctx, localT, 1.0);
  const nodY = Math.sin(clamp01((localT - 3.4) / 1.4) * Math.PI) * 9;
  const blink = (localT > 2.1 && localT < 2.24) || (localT > 5.0 && localT < 5.14);
  drawMbahJuruKunci(ctx, localT, { x: 274, y: 556, scale: 1.0, nodY, blink });
  ctx.restore();

  // Foreground inhabited table (thermos + steaming coffee mug, Parallax 1.12)
  drawBasecampForegroundTable(ctx, localT, cam);

  drawScanlinesAndGrain(ctx, globalT, { scanStrength: 0.14, amber: true, vignetteStrength: 0.62 });

  drawDiegeticHud(ctx, {
    mode: "REC",
    rightLabel: "BASECAMP",
    timecode: `11 NOV 2003 · 20:15:${String(8 + Math.floor(localT)).padStart(2, "0")}`,
    progress: opts.progress !== undefined ? opts.progress : globalT / 19.0,
    amber: true,
    t: globalT,
  });
}

// ============================================================================
// SCENE 3 (STATIC STUDY C): OVER-THE-SHOULDER TRAIL POV & RED BOUNDARY CLOTH
// ============================================================================
function drawStudyTrailBody(ctx, localT, opts = {}) {
  const m = M();
  const cam = m.createCamera2D({
    worldWidth: W,
    worldHeight: H,
    captionRegion: CAPTION_REGION,
    safeMargin: 60,
    keyframes: [{ t: 0, x: 540, y: 760, zoom: 1.02, focusBottomY: 1370 }],
  });

  drawNightForestBackdrop(ctx, localT, cam, {
    mode: "trail",
    flashX: 600,
    flashY: 660,
    mistAlpha: 0.26,
  });

  ctx.save();
  cam.apply(ctx, localT, 1.0);
  drawRedBoundaryClothOnBranch(ctx, localT, { x: 756, y: 422 });
  drawHikerTrailOTS(ctx, localT, { x: 162, y: 468, scale: 1.0 });

  // IR trail vignette
  const ir = ctx.createRadialGradient(540, 740, 60, 540, 740, 780);
  ir.addColorStop(0, "rgba(220, 240, 218, 0.18)");
  ir.addColorStop(0.55, "rgba(44, 66, 48, 0.10)");
  ir.addColorStop(1, "rgba(5, 9, 6, 0.92)");
  ctx.fillStyle = ir;
  ctx.fillRect(-100, -100, W + 200, H + 200);
  ctx.restore();

  drawScanlinesAndGrain(ctx, localT, { scanStrength: 0.22 });
  drawDiegeticHud(ctx, {
    mode: "REC",
    rightLabel: "2.640 MDPL",
    timecode: "12 NOV 2003 · 01:46:32",
    progress: opts.progress !== undefined ? opts.progress : 0.56,
    amber: false,
    t: localT,
  });
}

// ============================================================================
// SCENE 4 (PILOT BEAT 3): LIVE TENT -> II PAUSED + ZOOM + TACTILE PAMALI SLIP
// ============================================================================
function drawScene3PauseBody(ctx, localT, globalT, opts = {}) {
  const m = M();
  const pauseAt = opts.pauseAt !== undefined ? opts.pauseAt : 1.02; // global t = 14.37s
  const isPaused = localT >= pauseAt;
  const freezeTime = Math.min(localT, pauseAt);

  // Caption-safe Camera2D with logarithmic forensic push + impulseTrain freeze jolt!
  const cam = m.createCamera2D({
    worldWidth: W,
    worldHeight: H,
    captionRegion: CAPTION_REGION,
    safeMargin: 60,
    keyframes: [
      { t: 0.0, x: 516, y: 740, zoom: 1.0, focusBottomY: 1360 },
      { t: pauseAt, x: 556, y: 752, zoom: 1.02, focusBottomY: 1360, ease: "power2.inOut" },
      { t: pauseAt + 0.42, x: 588, y: 710, zoom: 1.18, focusBottomY: 1320, ease: "power4.out" },
    ],
    shakes: [{ t: pauseAt, amp: 16, rotAmp: 0.012, decay: 16, freq: 42, seed: 808 }],
  });

  // Additional deterministic tape-stop vertical impulse on freeze
  const joltY = m.impulseTrain(localT, [pauseAt], { amp: 14, omega: 28, zeta: 0.72 });
  const liveSwayX = isPaused ? 0 : Math.sin(freezeTime * 2.2) * 8;
  const liveSwayY = isPaused ? 0 : Math.cos(freezeTime * 1.9) * 6;

  ctx.fillStyle = "#08100A";
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  cam.apply(ctx, localT, 1.0);
  ctx.translate(liveSwayX, liveSwayY + joltY);
  drawTentInteriorScene(ctx, freezeTime, { shadowAlpha: 0.92 });
  ctx.restore();

  if (isPaused) {
    const dt = localT - pauseAt;
    const brP = clamp01(dt / 0.26);
    const pulse = 0.84 + 0.16 * Math.sin(dt * 4.2);
    const [bCx, bCy] = cam.worldToScreen(756, 668, localT, 1.0);
    const bh = 472;

    drawForensicBrackets(ctx, {
      cx: bCx,
      cy: bCy,
      bw: 336,
      bh,
      arm: 60,
      enterP: brP,
      pulse,
      lineWidth: 8,
    });

    const leaderP = clamp01((dt - 0.18) / 0.26);
    const cardP = clamp01((dt - 0.36) / 0.34);
    drawPamaliFieldNoteSlip(ctx, {
      x: 186,
      y: 974,
      w: 818,
      h: 294,
      header: "PAMALI LERENG · POS 3",
      lines: [
        { text: "Menghitung ulang jumlah rombongan", accent: false },
        { text: "lewat jam 12 dipercaya “mengundang”", accent: false },
        { text: "yang tak tercatat ikut bermalam.", accent: true },
      ],
      leaderFrom: [bCx, Math.min(920, bCy + bh * 0.5)],
      leaderP,
      cardP,
    });
  }

  // Subtle rolling CRT phosphor scan bar keeps paused tape alive without breaking freeze
  const driftScan = (globalT * 62) % 1460;
  ctx.fillStyle = "rgba(220, 240, 218, 0.048)";
  ctx.fillRect(0, driftScan, W, 18);

  drawScanlinesAndGrain(ctx, globalT, { scanStrength: isPaused ? 0.24 : 0.21 });

  drawDiegeticHud(ctx, {
    mode: isPaused ? "PAUSED" : "REC",
    rightLabel: isPaused ? "ZOOM 2X · POS 3" : "2.640 MDPL",
    timecode: isPaused ? "02:18:44 · FRAME TERKUNCI" : "12 NOV 2003 · 02:18:43",
    progress: opts.progress !== undefined ? opts.progress : isPaused ? 14.37 / 19.0 : globalT / 19.0,
    amber: false,
    paused: isPaused,
    t: globalT,
  });
}

// ============================================================================
// INDEPENDENT 1080x1920 STATIC STUDIES (for studies/studies.html & style-board)
// ============================================================================

export function renderStudyHook(ctx) {
  drawScene1Body(ctx, 5.15, 5.15, { showTitle: true, forceTitle: true, progress: 0.26 });
  drawCaptions(ctx, {
    lines: [
      [{ text: "Rombongan mereka cuma berlima.", accent: false }],
      [{ text: "Tapi ada ", accent: false }, { text: "satu orang lagi", accent: "amber" }, { text: " di belakang.", accent: false }],
    ],
  });
}

export function renderStudyBasecamp(ctx) {
  drawScene2Body(ctx, 3.8, 10.8, { progress: 0.42 });
  drawCaptions(ctx, {
    lines: [
      [{ text: "Mbah penjaga pos berpesan:", accent: false }],
      [{ text: "jangan hitung rombongan", accent: "amber" }, { text: " lewat jam 12.", accent: false }],
    ],
  });
}

export function renderStudyTrailPOV(ctx) {
  drawStudyTrailBody(ctx, 2.2, { progress: 0.58 });
  drawCaptions(ctx, {
    lines: [
      [{ text: "Kabut makin pekat di tanjakan tiga.", accent: false }],
      [{ text: "Refleks, salah satu mulai ", accent: false }, { text: "menghitung keras.", accent: "red" }],
    ],
  });
}

export function renderStudyPausePamali(ctx) {
  drawScene3PauseBody(ctx, 3.2, 16.55, { pauseAt: 1.02, progress: 0.76 });
  drawCaptions(ctx, {
    lines: [
      [{ text: "Begitu rekaman dijeda, bayangan itu", accent: false }],
      [{ text: "tak pernah bergerak", accent: "red" }, { text: " di luar tenda.", accent: false }],
    ],
  });
}

// ============================================================================
// FULL 19.0s DETERMINISTIC MOTION PREVIEW PILOT
// Demonstrates 3 transition families:
//   - T01 (Family A: Hi8 Tracking-Tear Cut) at 6.86 -> 7.14s (Hook -> Basecamp)
//   - T06 (Family C: Foreground Pine/Mist Wipe-By) at 13.15 -> 13.55s (Basecamp -> Tent)
//   - T08 (Family D: Forensic II PAUSED Freeze-Lock Push) at 14.37s (Live Tent -> Pause + Zoom)
// ============================================================================

export function renderPilot(ctx, t) {
  const safeT = Math.max(0, Math.min(19.0, Number(t) || 0));

  const t1Start = 6.86;
  const t1End = 7.14;
  const t2Start = 13.15;
  const t2End = 13.55;

  if (safeT < t1Start) {
    drawScene1Body(ctx, safeT, safeT);
  } else if (safeT <= t1End) {
    const p = (safeT - t1Start) / (t1End - t1Start);
    renderTransition(
      ctx,
      "T01",
      p,
      (c) => drawScene1Body(c, safeT, safeT),
      (c) => drawScene2Body(c, Math.max(0, safeT - 7.0), safeT),
      safeT
    );
  } else if (safeT < t2Start) {
    drawScene2Body(ctx, safeT - 7.0, safeT);
  } else if (safeT <= t2End) {
    const p = (safeT - t2Start) / (t2End - t2Start);
    renderTransition(
      ctx,
      "T06",
      p,
      (c) => drawScene2Body(c, safeT - 7.0, safeT),
      (c) => drawScene3PauseBody(c, Math.max(0, safeT - 13.35), safeT),
      safeT
    );
  } else {
    drawScene3PauseBody(ctx, safeT - 13.35, safeT);
  }

  const activeCap = PILOT_CAPTIONS.find((c) => safeT >= c.start && safeT <= c.end) || null;
  drawCaptions(ctx, activeCap);
}
