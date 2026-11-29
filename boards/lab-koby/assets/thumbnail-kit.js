// Lab Koby — Canonical Variant B (Big-Face Reaction Close-Up) Fresh Thumbnail Kit.
// Used by productions/<slug>/video/thumbnail.html to render fresh 1080x1920 episode covers
// without reusing raw video timestamps or burned-in subtitles.

import {
  W,
  H,
  COLORS,
  INK,
  rr,
  finishTexturedCardFrame,
  drawActionSpeedLines,
} from "./kit.js";

export async function waitThumbnailFonts() {
  await Promise.all([
    document.fonts.load('800 116px "Bricolage Grotesque"'),
    document.fonts.load('800 84px "Bricolage Grotesque"'),
    document.fonts.load('800 44px "Plus Jakarta Sans"'),
    document.fonts.load('700 32px "Plus Jakarta Sans"'),
  ]);
  await document.fonts.ready;
}

export function drawStarburst(ctx, cx, cy, outerR, innerR, col, spikes = 16, lw = 11) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const a = (i / (spikes * 2)) * Math.PI * 2 - 0.1;
    const r = i % 2 === 0 ? (i % 4 === 0 ? outerR : outerR * 0.88) : innerR;
    i === 0 ? ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r) : ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fillStyle = col;
  ctx.fill();
  ctx.lineWidth = lw;
  ctx.strokeStyle = INK;
  ctx.lineJoin = "round";
  ctx.stroke();
  ctx.restore();
}

export function drawVariantBStage(ctx, opts = {}) {
  const {
    glowCenter = "#4B182E",
    speedColA = COLORS.coralPulse,
    speedColB = COLORS.kobyAmber,
    outerBurstCol = COLORS.coralPulse,
    innerBurstCol = COLORS.kobyAmber,
    burstY = 1090,
  } = opts;

  const bg = ctx.createRadialGradient(540, 1020, 110, 540, 1020, 980);
  bg.addColorStop(0, glowCenter);
  bg.addColorStop(0.55, COLORS.darkCard);
  bg.addColorStop(1, "#0B0816");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  drawActionSpeedLines(ctx, 540, 1060, 0.22, speedColA, 0.1);
  drawActionSpeedLines(ctx, 540, 1060, 0.12, speedColB, 0.45);

  drawStarburst(ctx, 540, burstY, 485, 345, outerBurstCol, 18, 12);
  drawStarburst(ctx, 540, burstY, 385, 275, innerBurstCol, 16, 10);
}

export function drawVariantBHeadline(ctx, line1, line2, opts = {}) {
  const {
    y = 505,
    size1 = 104,
    size2 = 74,
    line1Col = COLORS.paperWhite,
    badgeCol = COLORS.kobyAmber,
    badgeTextCol = INK,
    tilt = -0.025,
  } = opts;

  ctx.save();
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Line 1: giant outlined cartoon display type inside 1:1 top safe zone
  ctx.font = `800 ${size1}px "Bricolage Grotesque"`;
  ctx.lineJoin = "round";
  ctx.lineWidth = 22;
  ctx.strokeStyle = INK;
  ctx.strokeText(line1, 540, y);
  ctx.fillStyle = line1Col;
  ctx.fillText(line1, 540, y);

  // Line 2: signature tilted amber/accent badge (auto-clamped within 952px safe width)
  ctx.save();
  ctx.translate(540, y + size1 * 1.12);
  ctx.rotate(tilt);

  let s2 = size2;
  ctx.font = `800 ${s2}px "Bricolage Grotesque"`;
  while (ctx.measureText(line2).width > 860 && s2 > 48) {
    s2 -= 2;
    ctx.font = `800 ${s2}px "Bricolage Grotesque"`;
  }
  const w2 = Math.min(940, ctx.measureText(line2).width + 68);
  const h2 = s2 * 1.28;
  rr(ctx, -w2 / 2 + 11, -h2 / 2 + 13, w2, h2, 26, INK, null);
  rr(ctx, -w2 / 2, -h2 / 2, w2, h2, 26, badgeCol, INK, 9);
  ctx.fillStyle = badgeTextCol;
  ctx.fillText(line2, 0, 4);
  ctx.restore();

  ctx.restore();
}

export function drawStamp(ctx, x, y, text, bgCol = COLORS.coralPulse, rot = 0.12, size = 40) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.font = `800 ${size}px "Bricolage Grotesque"`;
  const tw = ctx.measureText(text).width;
  const bw = Math.ceil(tw + 56);
  const bh = Math.ceil(size * 1.56);

  rr(ctx, -bw / 2 + 9, -bh / 2 + 11, bw, bh, 20, INK, null);
  rr(ctx, -bw / 2, -bh / 2, bw, bh, 20, bgCol, INK, 7.5);

  ctx.fillStyle = bgCol === COLORS.coralPulse || bgCol === COLORS.violetCell ? COLORS.paperWhite : INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 3);
  ctx.restore();
}

export function drawTeaserPill(ctx, text, y = 1590) {
  ctx.save();
  ctx.font = '800 34px "Plus Jakarta Sans"';
  const tw = ctx.measureText(text).width;
  const bw = Math.min(920, Math.max(540, Math.ceil(tw + 84)));
  const bh = 86;
  const bx = Math.round((W - bw) / 2);
  rr(ctx, bx + 8, y + 10, bw, bh, 24, "rgba(0,0,0,0.45)", null);
  rr(ctx, bx, y, bw, bh, 24, COLORS.paperWhite, INK, 7);
  ctx.fillStyle = INK;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 540, y + bh / 2 + 2);
  ctx.restore();
}

export function finishVariantB(ctx) {
  finishTexturedCardFrame(ctx, true, W, H);
}
