// Kaset Pendaki v2 — Canonical Option A (Forensic NightShot Tape Frame) Fresh Thumbnail Kit.
// Used by boards/kaset-pendaki/studies/studies.html?study=thumbnail and
// productions/<slug>/video/thumbnail.html to render fresh 1080x1920 episode covers
// (never raw video-frame grabs, zero burned-in spoken subtitles).

import {
  W,
  H,
  C,
  roundRectPath,
  drawAnchoredHatch,
  drawTaperedInk,
  drawNightForestBackdrop,
  drawHikerCloseUp,
  drawUncannyShadowFigure,
  drawForensicBrackets,
  drawScanlinesAndGrain,
} from "./kit.js";

export async function waitThumbnailFonts() {
  await Promise.all([
    document.fonts.load('700 102px "Oswald"'),
    document.fonts.load('600 30px "IBM Plex Mono"'),
    document.fonts.load('700 34px "Plus Jakarta Sans"'),
  ]);
  await document.fonts.ready;
}

export function drawOptionAThumbnail(ctx, opts = {}) {
  const {
    headlineLine1 = "ORANG KEENAM",
    headlineLine2 = "DI POS 3",
    pamaliBadge = "PAMALI · POS 3",
    tapeTag = "KASET 04 · 12 NOV 2003",
    rightHud = "ZOOM 2X",
    drawHero = null,
    drawAnomaly = null,
    bracketBox = { cx: 812, cy: 964, bw: 292, bh: 448, arm: 54 },
  } = opts;

  // 1. Noir NightShot multi-layer forest backdrop
  drawNightForestBackdrop(ctx, 1.4, null, {
    mode: "thumb",
    flashX: 430,
    flashY: 1020,
    flashRadius: 820,
    mistAlpha: 0.25,
  });

  // 2. Subtle uncanny presence in right shadow margin (locked by forensic brackets)
  if (typeof drawAnomaly === "function") {
    drawAnomaly(ctx);
  } else {
    drawUncannyShadowFigure(ctx, 1.4, {
      x: 702,
      y: 778,
      scale: 1.16,
      visibility: 0.94,
      eyeAlpha: 0.92,
    });
  }

  // 3. Close-up anxious hiker hit by direct IR flash (foreground left, inside 1:1 crop)
  if (typeof drawHero === "function") {
    drawHero(ctx);
  } else {
    drawHikerCloseUp(ctx, 1.4, {
      x: -44,
      y: 660,
      scale: 1.18,
      glanceX: 0.85,
      handGripLift: 0.7,
      breathActive: true,
    });
  }

  // Directional IR flash spill + dramatic top/bottom noir vignette framing the 1:1 crop
  const flash = ctx.createRadialGradient(410, 1040, 35, 450, 1040, 860);
  flash.addColorStop(0, "rgba(220, 240, 218, 0.26)");
  flash.addColorStop(0.5, "rgba(68, 94, 72, 0.14)");
  flash.addColorStop(1, "rgba(5, 9, 6, 0.92)");
  ctx.fillStyle = flash;
  ctx.fillRect(0, 0, W, H);

  // Dark upper readability scrim seamlessly blending from y=0 through 1:1 top safe zone
  const topScrim = ctx.createLinearGradient(0, 0, 0, 790);
  topScrim.addColorStop(0, "rgba(5, 9, 6, 0.96)");
  topScrim.addColorStop(0.55, "rgba(5, 9, 6, 0.84)");
  topScrim.addColorStop(0.82, "rgba(5, 9, 6, 0.45)");
  topScrim.addColorStop(1, "rgba(5, 9, 6, 0)");
  ctx.fillStyle = topScrim;
  ctx.fillRect(0, 0, W, 790);

  // 4. Red forensic brackets locking the uncanny presence + subtle leader tick
  drawForensicBrackets(ctx, {
    ...bracketBox,
    enterP: 1,
    pulse: 1,
    lineWidth: 9,
  });

  // 5. Compact II PAUSED + ZOOM 2X bar anchored inside 1:1 top safe zone (y = 438)
  ctx.save();
  roundRectPath(ctx, 68, 438, 224, 54, 8);
  ctx.fillStyle = "rgba(24, 13, 12, 0.94)";
  ctx.fill();
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = C.alertRed;
  ctx.stroke();
  ctx.font = '600 28px "IBM Plex Mono", monospace';
  ctx.fillStyle = "#F08A80";
  ctx.fillText("II PAUSED", 94, 475);

  ctx.textAlign = "right";
  ctx.fillStyle = C.flashPale;
  ctx.fillText(rightHud, W - 68, 475);
  ctx.textAlign = "left";
  ctx.restore();

  // 6. Central 1:1 Safe 2-Line Oswald 700 Headline + Tilted Amber PAMALI Stamp (y = 515..735)
  ctx.save();
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";

  let s1 = 104;
  ctx.font = `700 ${s1}px "Oswald", sans-serif`;
  while (ctx.measureText(headlineLine1).width > 920 && s1 > 68) {
    s1 -= 2;
    ctx.font = `700 ${s1}px "Oswald", sans-serif`;
  }
  ctx.lineJoin = "round";
  ctx.lineWidth = 18;
  ctx.strokeStyle = C.inkLine;
  ctx.strokeText(headlineLine1, 68, 600);
  ctx.fillStyle = C.flashPale;
  ctx.fillText(headlineLine1, 68, 600);

  let s2 = 104;
  ctx.font = `700 ${s2}px "Oswald", sans-serif`;
  while (ctx.measureText(headlineLine2).width > 560 && s2 > 68) {
    s2 -= 2;
    ctx.font = `700 ${s2}px "Oswald", sans-serif`;
  }
  ctx.lineWidth = 18;
  ctx.strokeStyle = C.inkLine;
  ctx.strokeText(headlineLine2, 68, 706);
  ctx.fillStyle = C.alertSoft;
  ctx.fillText(headlineLine2, 68, 706);

  // Red tapered underline beneath headline
  drawTaperedInk(ctx, [[68, 728], [460, 728]], {
    width: 8,
    taperStart: 0.04,
    taperEnd: 0.25,
    color: C.alertRed,
    seed: 980,
  });

  // Tilted Amber PAMALI archival stamp badge on right of line 2 (inside 1:1 safe crop)
  ctx.save();
  ctx.translate(808, 672);
  ctx.rotate(-0.045);
  ctx.font = '600 30px "IBM Plex Mono", monospace';
  const bw = Math.min(390, Math.max(250, ctx.measureText(pamaliBadge).width + 54));
  const bh = 66;
  ctx.fillStyle = "rgba(4, 7, 5, 0.78)";
  ctx.fillRect(-bw / 2 + 8, -bh / 2 + 10, bw, bh);
  ctx.fillStyle = C.pamaliAmber;
  ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
  ctx.lineWidth = 5;
  ctx.strokeStyle = C.inkLine;
  ctx.strokeRect(-bw / 2, -bh / 2, bw, bh);
  drawAnchoredHatch(
    ctx,
    [
      [-bw / 2, -bh / 2],
      [bw / 2, -bh / 2],
      [bw / 2, bh / 2],
      [-bw / 2, bh / 2],
    ],
    { spacing: 11, angleDeg: -42, color: "rgba(10, 16, 11, 0.14)", seed: 982 }
  );
  ctx.fillStyle = C.inkLine;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(pamaliBadge, 0, 2);
  ctx.restore();
  ctx.restore();

  // 7. 9:16 Bottom Tape Label Strip (y = 1564, below 1:1 crop — zero subtitles!)
  const botScrim = ctx.createLinearGradient(0, 1420, 0, H);
  botScrim.addColorStop(0, "rgba(5, 9, 6, 0)");
  botScrim.addColorStop(0.45, "rgba(5, 9, 6, 0.90)");
  botScrim.addColorStop(1, "rgba(5, 9, 6, 0.98)");
  ctx.fillStyle = botScrim;
  ctx.fillRect(0, 1420, W, H - 1420);

  ctx.save();
  roundRectPath(ctx, 180, 1554, 720, 74, 10);
  ctx.fillStyle = "rgba(16, 22, 17, 0.94)";
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = "rgba(166, 194, 167, 0.45)";
  ctx.stroke();

  ctx.fillStyle = C.alertRed;
  ctx.beginPath();
  ctx.arc(224, 1591, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '600 30px "IBM Plex Mono", monospace';
  ctx.fillStyle = C.flashPale;
  ctx.textAlign = "center";
  ctx.fillText(tapeTag, 554, 1602);
  ctx.restore();

  // 8. Analog CRT scanlines + film grain across full cover
  drawScanlinesAndGrain(ctx, 1.4, {
    scanStrength: 0.19,
    grainAlpha: 0.05,
    vignetteStrength: 0.65,
    maxY: H,
  });
}
