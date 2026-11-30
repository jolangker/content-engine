"use strict";

// Reusable Visual v6 scale, basin, nail, and thumbnail helpers for motion-preview.
// Synced with ../assets/studies-v6.js.

function v6ScaleRig(ctx, x, top, floor, { fish: count = 3, dip = 0, needle = 1 } = {}) {
  v6ContactShadow(ctx, x - 62, floor + 2, 16, 4.5, 0, 0.34);
  v6ContactShadow(ctx, x + 62, floor + 2, 16, 4.5, 0, 0.34);
  for (const post of [x - 62, x + 62]) {
    v6Line(ctx, [[post, top], [post, floor]], "#6A4834", 9.5);
    v6Line(ctx, [[post - 2.5, top + 3], [post - 2.5, floor - 3]], "#9E7656", 2.8);
  }
  v6Shadow(ctx, 7, 4, "rgba(28,18,12,0.22)");
  v6Line(ctx, [[x - 74, top], [x + 74, top]], "#6A4834", 10.5);
  v6ClearShadow(ctx);
  v6Line(ctx, [[x - 72, top - 3], [x + 72, top - 3]], "#A67E5C", 2.8);

  v6Line(ctx, [[x, top + 4], [x, top + 22]], "#3E4A44", 2.6);
  v6Shadow(ctx, 6, 3, "rgba(24,20,16,0.22)");
  v6Oval(ctx, x, top + 38, 18, 18, "#3B4A44");
  v6ClearShadow(ctx);
  v6Oval(ctx, x, top + 38, 14.5, 14.5, "#F8F0D8");
  const angle = -Math.PI / 2 - 0.9 + needle * 1.7;
  v6Line(ctx, [[x, top + 38], [x + 12 * Math.cos(angle), top + 38 + 12 * Math.sin(angle)]], "#B24830", 2.6);
  v6Oval(ctx, x, top + 38, 2.5, 2.5, "#283630");

  ctx.save();
  ctx.translate(0, dip);
  v6Line(ctx, [[x, top + 56 - dip], [x, top + 70]], "#3E4A44", 2.4);
  v6Line(ctx, [[x, top + 70], [x - 36, top + 92]], "#4F5E56", 1.8);
  v6Line(ctx, [[x, top + 70], [x + 36, top + 92]], "#4F5E56", 1.8);
  v6Poly(ctx, [[x - 40, top + 91], [x + 40, top + 91], [x + 30, top + 114], [x - 30, top + 114]], "#2B7882");
  v6Poly(ctx, [[x - 36, top + 99], [x + 36, top + 99], [x + 30, top + 114], [x - 30, top + 114]], "#1F5D68");
  for (const [fx, fy, rot, dir] of [[x - 16, top + 87, -0.25, 1], [x + 14, top + 86, 0.2, -1], [x, top + 81, 0.05, 1]].slice(0, count)) {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(rot);
    v6Fish(ctx, 0, 0, 0.78, dir, 1.2, fx, "#E6D3A7", true);
    ctx.restore();
  }
  v6Line(ctx, [[x - 41, top + 91], [x + 41, top + 91]], "#7AD4CE", 3.2);
  ctx.restore();
}

function v6Basin(ctx, x, floor, count = 3) {
  v6ContactShadow(ctx, x, floor + 2, 46, 7, 0, 0.36);
  v6Poly(ctx, [[x - 45, floor - 32], [x + 45, floor - 32], [x + 34, floor], [x - 34, floor]], "#2B7882");
  v6Poly(ctx, [[x - 40, floor - 16], [x + 40, floor - 16], [x + 34, floor], [x - 34, floor]], "#1D5A66");
  v6Oval(ctx, x, floor - 32, 45, 7, "#64C6C6");
  for (const [fx, fy, rot, dir] of [[x - 20, floor - 37, -0.3, 1], [x + 16, floor - 38, 0.25, -1], [x - 1, floor - 42, 0, 1]].slice(0, count)) {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(rot);
    v6Fish(ctx, 0, 0, 0.8, dir, 1.2, fx, "#E6D3A7", true);
    ctx.restore();
  }
}

function v6TagNail(ctx) {
  v6Shadow(ctx, 6, 3, "rgba(28,18,12,0.22)");
  v6Line(ctx, [[262, 295.2], [314, 295.2]], "#6A4834", 16);
  v6ClearShadow(ctx);
  v6Line(ctx, [[262, 290.5], [312, 290.5]], "#A67E5C", 2.8);
  v6Oval(ctx, 300, 297, 3.4, 3.4, "#2F3E38");
}

function v6StrokedDisplay(ctx, text, x, y, size, fill, strokeW = 13) {
  ctx.save();
  ctx.font = `800 ${size}px "Bricolage Grotesque", "DM Sans", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  v6Shadow(ctx, 14, 6, "rgba(18,14,10,0.46)");
  ctx.lineWidth = strokeW;
  ctx.strokeStyle = V6_PALETTE.captionOutline;
  ctx.strokeText(text, x, y);
  v6ClearShadow(ctx);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function v6TiltedBadge(ctx, text, x, y, size, bg, fg, angle = -0.025, padX = 22, padY = 11) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.font = `800 ${size}px "Bricolage Grotesque", "DM Sans", sans-serif`;
  const tw = ctx.measureText(text).width;
  const bw = tw + padX * 2;
  const bh = size + padY * 1.5;
  ctx.fillStyle = V6_PALETTE.captionOutline;
  ctx.beginPath();
  ctx.roundRect(-bw / 2 + 5, -bh / 2 + 6, bw, bh, 14);
  ctx.fill();
  ctx.fillStyle = bg;
  ctx.strokeStyle = V6_PALETTE.captionOutline;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.roundRect(-bw / 2, -bh / 2, bw, bh, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = fg;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(text, 0, 2);
  ctx.restore();
}

function v6ThumbnailCanvas(ctx) {
  const t = 2.4;
  const seam = 524;
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };

  // LEFT HALF: Bare muted yard + dry dug pit & starter bamboo stakes
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0); ctx.lineTo(306, 0); ctx.lineTo(222, 960); ctx.lineTo(0, 960);
  ctx.closePath();
  ctx.clip();
  v6DrawSkyPlane(ctx, t, seam, cam, { top: "#5D5950", horizon: "#D7C9AA", sun: [441, 336, 0] });
  v6DrawHorizonPlane(ctx, t, seam, cam, { hill: "#A2A48E", ridge: "#888B72", birds: false });
  v6DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: null, bananaAt: [64, seam - 8, 0.96], wind: 0.4, butterfly: false, gardenGrowth: 0,
  });
  v6DrawEarthHeroBase(ctx, t, seam, { earth: "#9D6B4A", deepSoil: "#794D33", seed: 13, wind: 0.4, wetness: 0 });
  ctx.fillStyle = "#9DA06B"; ctx.fillRect(0, seam - 17, 320, 20);
  ctx.fillStyle = "#74784B"; ctx.fillRect(0, seam + 3, 320, 5);
  v6Keeper(ctx, 168, seam + 2, { handTarget: [198, seam - 40], tool: "shovel" });
  v6Oval(ctx, 180, 578, 124, 24, "#7E5136");
  v6Poly(ctx, [[58, 578], [295, 578], [275, 718], [86, 718]], "#5A3724");
  for (const bx of [82, 178]) {
    ctx.fillStyle = "#B39359"; ctx.fillRect(bx, 540, 10, 172);
    ctx.fillStyle = "#D8BA78"; ctx.fillRect(bx, 540, 3, 172);
  }
  ctx.restore();

  // RIGHT HALF: Sunlit completed 2.5D diorama pond
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(306, 0); ctx.lineTo(540, 0); ctx.lineTo(540, 960); ctx.lineTo(222, 960);
  ctx.closePath();
  ctx.clip();
  v6DrawSkyPlane(ctx, t, seam, cam, { top: "#2A445E", horizon: "#F2D492", sun: [448, 345, 38], dusk: 0.12 });
  v6DrawHorizonPlane(ctx, t, seam, cam, { birds: true, dusk: 0.08 });
  v6DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: [354, seam - 10, 0.82], bananaAt: null, wind: 1.0, windowGlow: 0.72, butterfly: true, gardenGrowth: 1.0,
  });
  v6DrawEarthHeroBase(ctx, t, seam, { seed: 13, wind: 1.0, wetness: 0.14 });
  v6DrawSplitPond(ctx, t, {
    cx: 336, topY: 560, bottomY: 738, topHalfW: 178, botHalfW: 146,
    waterLevel: 1.0, specularPhase: 0.45, dappledAlpha: 0.28,
    drawActive: (c) => {
      v6Fish(c, 268, 634, 1.08, 1, t, 0, "#F0E2BA", true);
      v6Fish(c, 388, 662, 1.18, -1, t, 1.2, "#E6D3A7", true);
      v6Fish(c, 312, 696, 0.88, 1, t, 2.3, "#D5CFA8", true);
    },
  });
  const outlet = [[494, 612], [520, 612], [534, 630], [534, 676]];
  v6Line(ctx, outlet, "#2E4946", 19);
  v6Line(ctx, outlet, "#CBD4BE", 10.5);
  v6Line(ctx, outlet, "#78D0CE", 4.5);
  v6Line(ctx, [[534, 678], [534, 712]], "#C0F2E4", 4.2, [5, 6]);
  ctx.restore();

  v6Line(ctx, [[306, 0], [222, 960]], V6_PALETTE.white, 6);
  v6Line(ctx, [[306, 0], [222, 960]], V6_PALETTE.captionOutline, 2);

  ctx.save();
  v6Shadow(ctx, 10, 4, "rgba(20,14,10,0.4)");
  ctx.strokeStyle = V6_PALETTE.captionOutline; ctx.lineWidth = 15; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(188, 620); ctx.quadraticCurveTo(256, 540, 326, 588); ctx.stroke();
  ctx.strokeStyle = V6_PALETTE.yellow; ctx.lineWidth = 8.5;
  ctx.beginPath(); ctx.moveTo(188, 620); ctx.quadraticCurveTo(256, 540, 326, 588); ctx.stroke();
  v6Poly(ctx, [[334, 594], [308, 598], [322, 570]], V6_PALETTE.yellow, V6_PALETTE.captionOutline, 3.2);
  v6ClearShadow(ctx);
  ctx.restore();

  v6TiltedBadge(ctx, "AWAL", 82, 446, 20, V6_PALETTE.captionOutline, V6_PALETTE.white, -0.04, 13, 6);
  v6TiltedBadge(ctx, "HASIL", 448, 446, 20, V6_PALETTE.yellow, V6_PALETTE.captionOutline, 0.04, 13, 6);

  const sc = ctx.createLinearGradient(0, 0, 0, 430);
  sc.addColorStop(0, "rgba(20,26,34,0.72)");
  sc.addColorStop(0.62, "rgba(20,26,34,0.42)");
  sc.addColorStop(1, "rgba(20,26,34,0)");
  ctx.fillStyle = sc;
  ctx.fillRect(0, 0, 540, 430);

  v6StrokedDisplay(ctx, "TANAH KOSONG", 270, 282, 50, V6_PALETTE.white, 13);
  v6TiltedBadge(ctx, "JADI KOLAM LELE!", 270, 360, 44, V6_PALETTE.yellow, V6_PALETTE.captionOutline, -0.025, 22, 11);
}
