"use strict";

/**
 * studies-v7.js — Independent static studies for Budidaya di Halaman Visual v7
 * (Kinetic Backyard Diorama — Cut-Paper 2.5D Light + Thumbnail D X-Ray Secret Spotlight).
 * Uses world-v6.js, mark-making.js, and motion-kit.js.
 */

function v6Badge(ctx, x, y, text, tint = "rgba(30,43,37,0.88)") {
  ctx.save();
  ctx.font = '800 13px "DM Sans", sans-serif';
  const w = ctx.measureText(text).width + 18;
  ctx.fillStyle = tint;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 24, 7);
  ctx.fill();
  ctx.fillStyle = "#FFD44D";
  ctx.fillText(text, x + 9, y + 16.5);
  ctx.restore();
}

function v6ScaleRig(ctx, x, top, floor, { fish: count = 3, dip = 0, needle = 1 } = {}) {
  // Grounded AO contact shadows under timber posts
  v6ContactShadow(ctx, x - 62, floor + 2, 16, 4.5, 0, 0.34);
  v6ContactShadow(ctx, x + 62, floor + 2, 16, 4.5, 0, 0.34);

  // Lineless 2-value timber frame
  for (const post of [x - 62, x + 62]) {
    v6Line(ctx, [[post, top], [post, floor]], "#6A4834", 9.5);
    v6Line(ctx, [[post - 2.5, top + 3], [post - 2.5, floor - 3]], "#9E7656", 2.8);
  }
  v6Shadow(ctx, 7, 4, "rgba(28,18,12,0.22)");
  v6Line(ctx, [[x - 74, top], [x + 74, top]], "#6A4834", 10.5);
  v6ClearShadow(ctx);
  v6Line(ctx, [[x - 72, top - 3], [x + 72, top - 3]], "#A67E5C", 2.8);

  // Hanging spring dial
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

  // Scale pan (lineless 3-value aqua metal pan)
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

// Study 1: Pond (Cover & Site Overview)
function pondStudy(ctx) {
  const t = 2.4;
  const seam = 404;
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };
  v6DrawSkyPlane(ctx, t, seam, cam, { top: V6_PALETTE.skyTop, horizon: V6_PALETTE.sky, sun: [441, 224, 39] });
  v6DrawHorizonPlane(ctx, t, seam, cam, { birds: true });
  v6DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: [362, seam - 10, 0.8],
    bananaAt: [86, seam - 11, 1.1],
    wind: 1.0,
    windowGlow: 0.08,
    butterfly: true,
    gardenGrowth: 0.45,
  });

  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.hero);
  v6DrawEarthHeroBase(ctx, t, seam, { seed: 13, wind: 1.0, wetness: 0.12 });
  v6Keeper(ctx, 114, seam + 2, { handTarget: [148, seam - 42], tool: "bucket" });

  v6DrawSplitPond(ctx, t, {
    cx: 247,
    topY: 448,
    bottomY: 618,
    topHalfW: 190,
    botHalfW: 150,
    waterLevel: 1.0,
    specularPhase: 0.36,
    dappledAlpha: 0.14,
    drawActive: (c) => {
      v6Fish(c, 174, 516, 1.1, 1, t, 0, "#E6D3A7", true);
      v6Fish(c, 306, 542, 1.18, -1, t, 1.2, "#EFE0B8", true);
      v6Fish(c, 214, 574, 0.86, 1, t, 2.3, "#D4CFA8", true);
      v6Fish(c, 342, 584, 0.8, -1, t, 3.1, "#BBD2B0", true);
    },
  });

  // Cut-paper outlet pipe + water stream + catch pool
  const outlet = [[418, 496], [456, 496], [473, 515], [473, 562]];
  v6Line(ctx, outlet, "#2E4946", 20);
  v6Line(ctx, outlet, "#CBD4BE", 11);
  v6Line(ctx, outlet, "#78D0CE", 4.5);
  v6Line(ctx, [[473, 564], [473, 598]], "#C0F2E4", 4.2, [5, 6]);
  v6Poly(ctx, [[433, 601], [456, 618], [484, 615], [518, 599], [536, 607], [516, 635], [446, 638]], "#4C3328");
  v6Glint(ctx, 457, 614, 32, "#BCEAD6");
  v6Glint(ctx, 477, 621, 28, "#7AD4CE");
  ctx.restore();

  v6DrawForegroundEdgeGrass(ctx, t, seam, cam, 1.0);

  // Restrained dark top scrim for crisp Bricolage cover title
  const scrim = ctx.createLinearGradient(0, 0, 0, 380);
  scrim.addColorStop(0, "rgba(24,33,44,0.64)");
  scrim.addColorStop(1, "rgba(24,33,44,0)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, 540, 380);
}

// Study 2: Hatchery (3-Layer Split Cutaway + Paranet Dappled Light)
function hatcheryStudy(ctx) {
  const t = 1.8;
  const seam = 342;
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };
  v6DrawSkyPlane(ctx, t, seam, cam, { top: "#9AB6A8", horizon: V6_PALETTE.sky, sun: [466, 125, 28] });
  v6DrawHorizonPlane(ctx, t, seam, cam, { ridge: "#6B9B7E", birds: true });
  v6DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: [367, seam - 12, 0.5],
    bananaAt: [484, seam - 10, 0.9],
    wind: 0.9,
    butterfly: false,
  });

  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.hero);
  v6DrawEarthHeroBase(ctx, t, seam, { seed: 39, wind: 0.9, wetness: 0.16 });

  // Shade roof structure with cut-paper cast shadow
  for (const x of [35, 304]) {
    ctx.fillStyle = "#6F4E3B";
    ctx.fillRect(x, 226, 12, 118);
    ctx.fillStyle = "#9C7659";
    ctx.fillRect(x, 226, 3.5, 118);
  }
  v6Shadow(ctx, 10, 6, "rgba(22,42,32,0.28)");
  v6Poly(ctx, [[11, 230], [46, 187], [286, 187], [327, 219], [310, 230]], "#3E6E5C");
  v6ClearShadow(ctx);
  v6Line(ctx, [[13, 227], [314, 227]], "#D5DEAA", 3.2);
  for (let x = 52; x < 310; x += 31) v6Line(ctx, [[x, 192], [x - 22, 226]], "#84AA78", 2.2);

  // Aerator bench + grounded AO contact shadow
  v6ContactShadow(ctx, 108, 397, 56, 7, 0, 0.34);
  ctx.fillStyle = "#7D543D";
  ctx.fillRect(60, 340, 95, 21);
  ctx.fillStyle = "#A37455";
  ctx.fillRect(60, 340, 95, 5);
  ctx.fillStyle = "#65412E";
  ctx.fillRect(75, 361, 10, 37);
  ctx.fillRect(137, 361, 9, 37);
  // Aerator body (lineless 3-value unit)
  v6Shadow(ctx, 6, 3, "rgba(20,38,34,0.25)");
  v6Poly(ctx, [[83, 339], [82, 304], [122, 304], [140, 316], [140, 339]], "#3E8478");
  v6ClearShadow(ctx);
  v6Poly(ctx, [[82, 304], [122, 304], [140, 316], [100, 316]], "#64B3A4");
  v6Oval(ctx, 109, 323, 7, 7, "#FFD44D");

  // 3-layer split cutaway hatchery basin + dappled paranet sunbeams
  v6DrawSplitPond(ctx, t, {
    cx: 268,
    topY: 406,
    bottomY: 660,
    topHalfW: 222,
    botHalfW: 184,
    waterLevel: 0.98,
    showRim: false,
    specularPhase: 0.52,
    dappledAlpha: 0.24,
    drawActive: (c) => {
      const hose = [[136, 327], [179, 330], [188, 352], [188, 571], [200, 600], [231, 613]];
      v6Line(c, hose, "#1E403B", 9);
      v6Line(c, hose, "#B2CEAB", 3.5);
      v6Oval(c, 243, 614, 30, 9, "#2E5A52");
      v6Oval(c, 243, 610, 29, 6, "#A6C29C");
      for (const [bx, by, r] of [
        [237, 596, 3.5], [257, 578, 4.5], [230, 558, 6], [245, 526, 7],
        [222, 498, 5.5], [268, 474, 8], [239, 448, 8.5], [260, 428, 4.5],
      ]) {
        v6Oval(c, bx, by, r, r, "rgba(225,250,235,0.34)", "rgba(240,255,244,0.85)", 1.6);
      }
      for (const [fx, fy, s, dir] of [
        [330, 471, 0.52, 1], [376, 492, 0.62, -1], [342, 526, 0.56, 1], [402, 534, 0.44, -1],
        [388, 583, 0.56, 1], [332, 568, 0.48, -1], [130, 495, 0.46, 1], [134, 543, 0.40, -1],
      ]) {
        v6Fish(c, fx, fy, s, dir, t, fx, "#F4DB9F", false);
      }
    },
  });
  ctx.restore();
}

// Study 3: Live-Feed Harvest (Material Separation Diorama)
function harvestStudy(ctx) {
  const t = 2.1;
  const seam = 378;
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };
  v6DrawSkyPlane(ctx, t, seam, cam, { top: "#B8C79F", horizon: V6_PALETTE.sky, sun: [102, 138, 34] });
  v6DrawHorizonPlane(ctx, t, seam, cam, { ridge: "#6A986E", birds: true });
  v6DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: [77, seam - 8, 0.6],
    bananaAt: [456, seam - 10, 1.25],
    wind: 0.85,
    butterfly: true,
  });

  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.hero);
  v6DrawEarthHeroBase(ctx, t, seam, { seed: 87, wind: 0.85, wetness: 0.1 });

  // Cutaway timber pit alcove
  v6Poly(ctx, [[30, 378], [520, 378], [522, 611], [503, 652], [290, 652], [264, 598], [53, 598], [25, 563]], "#BE8359");
  v6Poly(ctx, [[53, 590], [266, 590], [297, 644], [506, 644], [503, 652], [290, 652], [264, 598], [53, 598]], "#8C583C");
  v6ContactShadow(ctx, 154, 595, 102, 10, 0, 0.34);
  v6ContactShadow(ctx, 404, 650, 84, 9, 0, 0.36);

  // Upper culture tank stand
  v6Poly(ctx, [[31, 515], [274, 515], [252, 541], [46, 541]], "#C49B65");
  ctx.fillStyle = "#704731";
  ctx.fillRect(54, 541, 18, 54);
  ctx.fillRect(233, 541, 18, 54);

  // 3-layer split culture vat
  v6Poly(ctx, [[52, 340], [251, 340], [230, 514], [72, 514]], "#9F5A41");
  v6Poly(ctx, [[63, 360], [240, 360], [222, 495], [82, 495]], "#76B7A0");
  v6SpecularSweep(ctx, [[63, 360], [240, 360], [222, 495], [82, 495]], 0.44, 0.28);
  v6Oval(ctx, 152, 340, 101, 17, "#D69468");
  v6Oval(ctx, 152, 342, 88, 11, "#9BD1B0");

  const mk = v6MK();
  const rand = mk.mulberry32(102);
  for (let i = 0; i < 30; i++) {
    v6Oval(ctx, 92 + 116 * rand(), 382 + 91 * rand(), 1.3 + rand() * 2, 1.4, "#F5E29E", null, 0, rand() - 0.5);
  }

  // Spout & pouring stream
  const spout = [[237, 437], [276, 437], [287, 450], [287, 468]];
  v6Line(ctx, spout, "#364A40", 17);
  v6Line(ctx, spout, "#CFD0A8", 11);
  v6Line(ctx, [[287, 470], [298, 485], [319, 510]], "#A8E0D4", 6);
  v6Line(ctx, [[287, 472], [303, 495], [321, 514]], "#E8FCF0", 2.5, [4, 5]);

  // Lower catch basin
  v6Poly(ctx, [[309, 560], [497, 560], [477, 650], [331, 650]], "#C69A62");
  v6Poly(ctx, [[321, 581], [484, 581], [471, 640], [336, 640]], V6_PALETTE.water);
  v6SpecularSweep(ctx, [[321, 581], [484, 581], [471, 640], [336, 640]], 0.58, 0.3);
  v6Line(ctx, [[322, 585], [482, 585]], "#A8E2D8", 3);

  // Fine sieve catching live feed
  v6Line(ctx, [[440, 519], [498, 495], [522, 495]], "#654A37", 13);
  v6Line(ctx, [[441, 517], [500, 494], [522, 494]], "#D6B274", 6);
  v6Shadow(ctx, 7, 4, "rgba(28,18,12,0.24)");
  v6Poly(ctx, [[303, 507], [454, 507], [429, 549], [328, 549]], "#F2E4AE");
  v6ClearShadow(ctx);
  for (let x = 321; x < 451; x += 13) {
    v6Line(ctx, [[x, 509], [x + (378 - x) * 0.32, 547]], "#AA9666", 1.4);
  }
  v6Line(ctx, [[314, 523], [444, 523]], "#AA9666", 1.4);
  v6Line(ctx, [[322, 536], [436, 536]], "#AA9666", 1.4);
  for (const [x, y] of [[330, 515], [335, 520], [345, 516], [351, 521], [357, 514], [365, 520], [340, 524], [357, 525], [373, 515]]) {
    v6Oval(ctx, x, y, 3.6, 2.3, "#BA623E", null, 0, -0.42);
  }
  for (const x of [338, 358, 379]) v6Line(ctx, [[x, 553], [x + 2, 580]], "#C0F2E4", 3.2, [4, 5]);
  ctx.restore();
}

// Strip 1: Follow the flow (3 diorama poses)
function flowPosesStudy(ctx) {
  for (let idx = 0; idx < 3; idx++) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(idx * 219, 0, 210, 120, 6);
    ctx.clip();
    ctx.translate(idx * 219, 0);
    ctx.fillStyle = V6_PALETTE.soil;
    ctx.fillRect(0, 0, 210, 120);
    ctx.fillStyle = V6_PALETTE.sky;
    ctx.fillRect(0, 0, 210, 34);
    ctx.fillStyle = V6_PALETTE.grass;
    ctx.fillRect(0, 34, 210, 6);
    v6Poly(ctx, [[0, 96], [67, 92], [108, 95], [147, 89], [210, 96], [210, 120], [0, 120]], V6_PALETTE.deepSoil);
    v6Poly(ctx, [[19, 40], [110, 40], [100, 84], [31, 84]], V6_PALETTE.liner);
    v6Poly(ctx, [[25, idx ? 52 : 45], [104, idx ? 52 : 45], [96, 79], [35, 79]], V6_PALETTE.water);
    v6Poly(ctx, [[19, 39], [110, 39], [108, 43], [21, 43]], V6_PALETTE.rimLit);
    const route = [[104, 56], [129, 56], [146, 68], [146, 81]];
    v6Line(ctx, route, "#D4C69C", 6);
    v6Poly(ctx, [[132, 86], [151, 95], [180, 92], [190, 83], [199, 87], [183, 102], [147, 104]], "#4E342A");
    if (idx === 0) v6Glint(ctx, 42, 48, 37);
    if (idx > 0) v6Line(ctx, route, "#8EE5DE", 2.5, [3, 3]);
    if (idx === 2) {
      v6Line(ctx, [[146, 83], [146, 93]], "#B8F4E2", 2.6, [2, 3]);
      v6Glint(ctx, 147, 96, 27, "#9EE4D8");
    }
    ctx.restore();
  }
}

// Revision 6 Income Study (rebuilt in Visual v6 Diorama)
function marketStudy(ctx) {
  const t = 2.0;
  const seam = 512;
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };
  v6DrawSkyPlane(ctx, t, seam, cam, { top: "#B6C59E", horizon: V6_PALETTE.sky, sun: [452, 120, 31] });
  v6DrawHorizonPlane(ctx, t, seam, cam, { ridge: "#6B9974", birds: true });
  v6DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: [472, seam - 12, 0.42],
    bananaAt: [30, seam - 12, 0.9],
    wind: 0.9,
    gardenGrowth: 0.7,
  });

  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.hero);
  v6DrawEarthHeroBase(ctx, t, seam, { seed: 61, wind: 0.9, wetness: 0.1 });

  const grouped = (x, s, fn) => {
    ctx.save();
    ctx.translate(x, 500);
    ctx.scale(s, s);
    fn();
    ctx.restore();
  };
  grouped(150, 1.6, () => v6ScaleRig(ctx, 0, -128, 0, { fish: 3, dip: 6, needle: 0.85 }));
  grouped(318, 1.35, () => v6Basin(ctx, 0, 0, 3));
  grouped(432, 1.45, () => v6Keeper(ctx, 0, 1, { handTarget: [-26, -34], facing: -1, tool: "none" }));
  v6TagNail(ctx);

  v6DrawSplitPond(ctx, t, {
    cx: 247,
    topY: 542,
    bottomY: 678,
    topHalfW: 190,
    botHalfW: 152,
    waterLevel: 1.0,
    showRim: false,
    specularPhase: 0.42,
    drawActive: (c) => {
      for (const [fx, fy, s, d] of [[168, 590, 0.95, 1], [300, 612, 1.05, -1], [222, 642, 0.78, 1], [352, 648, 0.74, -1]]) {
        v6Fish(c, fx, fy, s, d, t, fx, "#E6D3A7", true);
      }
    },
  });
  const outlet = [[416, 566], [456, 566], [473, 585], [473, 624]];
  v6Line(ctx, outlet, "#2E4946", 20);
  v6Line(ctx, outlet, "#CBD4BE", 11);
  ctx.restore();
}

function v6StrokedDisplay(ctx, text, x, y, size, fill, strokeW = 14, maxWidth = 472) {
  ctx.save();
  let fs = size;
  ctx.font = `800 ${fs}px "Bricolage Grotesque", "DM Sans", sans-serif`;
  while (ctx.measureText(text).width > maxWidth && fs > 28) {
    fs -= 2;
    ctx.font = `800 ${fs}px "Bricolage Grotesque", "DM Sans", sans-serif`;
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  // Hard diorama offset drop shadow + crisp dark backing stroke
  ctx.fillStyle = V6_PALETTE.captionOutline;
  ctx.fillText(text, x, y + 6);
  ctx.lineWidth = strokeW;
  ctx.strokeStyle = V6_PALETTE.captionOutline;
  ctx.strokeText(text, x, y + 4);
  ctx.strokeText(text, x, y);
  ctx.fillStyle = fill;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function v6CurvedArrow(ctx, x0, y0, cx, cy, x1, y1, color = V6_PALETTE.yellow) {
  ctx.save();
  v6Shadow(ctx, 10, 5, "rgba(20,14,10,0.42)");
  ctx.lineCap = "round";
  ctx.strokeStyle = V6_PALETTE.captionOutline;
  ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
  ctx.strokeStyle = color;
  ctx.lineWidth = 9.5;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(cx, cy, x1, y1); ctx.stroke();
  const ang = Math.atan2(y1 - cy, x1 - cx);
  ctx.translate(x1, y1);
  ctx.rotate(ang);
  v6Poly(ctx, [[12, 0], [-16, -15], [-10, 0], [-16, 15]], color, V6_PALETTE.captionOutline, 4);
  v6ClearShadow(ctx);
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

// Thumbnail D (Visual v7) — X-Ray Secret Spotlight (Full-width bright cutaway + Build & Objective clear)
function thumbnailStudy(ctx) {
  const t = 2.4;
  const seam = 516;
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };

  // Bright sunlit daylight sky (no gloomy dark top scrim, no 50/50 split)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, seam + 20);
  skyGrad.addColorStop(0, "#428CB0");
  skyGrad.addColorStop(0.55, "#8BC2C8");
  skyGrad.addColorStop(1, "#F9E3A6");
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 540, seam + 25);

  // Warm sun halo + drifting cut-paper clouds
  v6Oval(ctx, 446, seam - 165, 86, 86, "rgba(255,232,148,0.22)");
  v6Oval(ctx, 446, seam - 165, 52, 52, "rgba(255,240,175,0.45)");
  v6Oval(ctx, 446, seam - 165, 32, 32, "rgba(255,249,215,0.94)");
  for (const [cx0, cy0, sc] of [[86, seam - 188, 0.9], [308, seam - 142, 1.05], [472, seam - 216, 0.72]]) {
    v6Cloud(ctx, cx0, cy0, sc, "rgba(255,250,235,0.82)");
  }

  v6DrawHorizonPlane(ctx, t, seam, cam, { hill: "#7FB095", ridge: "#5D8F5A", birds: true });
  v6DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: [374, seam - 8, 0.7],
    bananaAt: [48, seam - 8, 0.88],
    wind: 0.9,
    windowGlow: 0.65,
    butterfly: true,
    gardenGrowth: 0.85,
  });

  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.hero);
  v6DrawEarthHeroBase(ctx, t, seam, { seed: 13, wind: 0.9, wetness: 0.14 });

  // Paranet shade roof framing the pond clearly
  const heroX = 228;
  for (const px of [heroX - 188, heroX + 178]) {
    ctx.fillStyle = "#6F4E3B"; ctx.fillRect(px, seam - 76, 10, 104);
    ctx.fillStyle = "#A47B5B"; ctx.fillRect(px, seam - 76, 3, 104);
  }
  v6Shadow(ctx, 8, 5, "rgba(22,38,30,0.28)");
  v6Poly(ctx, [[heroX - 202, seam - 74], [heroX - 176, seam - 96], [heroX + 178, seam - 96], [heroX + 202, seam - 74]], "#3A6B58");
  v6ClearShadow(ctx);
  for (let gx = heroX - 166; gx <= heroX + 166; gx += 26) {
    v6Line(ctx, [[gx, seam - 94], [gx - 12, seam - 75]], "rgba(186,222,162,0.45)", 2);
  }

  // Full-width 3-layer split cutaway catfish pond
  v6DrawSplitPond(ctx, t, {
    cx: heroX, topY: seam + 20, bottomY: seam + 204, topHalfW: 190, botHalfW: 156,
    waterLevel: 1.0, specularPhase: 0.44, dappledAlpha: 0.24,
    drawActive: (c) => {
      v6Fish(c, heroX - 78, seam + 92, 1.15, 1, t, 0, "#F4E5BC", true);
      v6Fish(c, heroX + 56, seam + 116, 1.24, -1, t, 1.2, "#EAD6A8", true);
      v6Fish(c, heroX - 16, seam + 148, 0.98, 1, t, 2.3, "#DECFA6", true);
      v6Fish(c, heroX + 94, seam + 156, 0.88, -1, t, 3.1, "#CBD7B6", true);
    },
  });

  // Focal secret mechanism: screened PVC overflow pipe + bottom sludge drain valve
  const pipe = [[heroX + 174, seam + 68], [heroX + 214, seam + 68], [heroX + 228, seam + 84], [heroX + 228, seam + 140]];
  v6Line(ctx, pipe, "#2B4643", 19);
  v6Line(ctx, pipe, "#D8DFC8", 11);
  v6Line(ctx, pipe, "#7BD5D0", 4.5);
  v6Line(ctx, [[heroX + 228, seam + 144], [heroX + 228, seam + 188]], "#C6F6EA", 5, [6, 6]);
  // Bottom drain valve
  v6Line(ctx, [[heroX + 148, seam + 182], [heroX + 196, seam + 182]], "#324947", 14);
  v6Line(ctx, [[heroX + 148, seam + 182], [heroX + 196, seam + 182]], "#CBD6BE", 7.5);
  v6Oval(ctx, heroX + 180, seam + 174, 8, 4.5, "#D94032", V6_PALETTE.captionOutline, 2);
  ctx.restore();

  // Gentle outer radial vignette focusing the viewer's eye on the secret cutaway mechanism
  const fx = 426, fy = 612, rr = 64;
  const vg = ctx.createRadialGradient(fx, fy, 74, fx, fy, 420);
  vg.addColorStop(0, "rgba(255,235,140,0.08)");
  vg.addColorStop(0.45, "rgba(18,24,28,0)");
  vg.addColorStop(1, "rgba(18,24,28,0.36)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 540, 960);

  // Dashed yellow spotlight ring locking onto the focal mechanism inside the right margin
  ctx.save();
  v6Shadow(ctx, 14, 4, "rgba(20,14,10,0.45)");
  ctx.strokeStyle = V6_PALETTE.captionOutline;
  ctx.lineWidth = 11;
  ctx.setLineDash([14, 10]);
  ctx.beginPath(); ctx.arc(fx, fy, rr, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = V6_PALETTE.yellow;
  ctx.lineWidth = 5.5;
  ctx.beginPath(); ctx.arc(fx, fy, rr, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  v6ClearShadow(ctx);
  ctx.restore();

  // <= 2-word mechanism callout pill + curved pointer arrow into the spotlight ring
  v6TiltedBadge(ctx, "PIPA INI!", 128, 444, 24, V6_PALETTE.yellow, V6_PALETTE.captionOutline, -0.05, 16, 8);
  v6CurvedArrow(ctx, 194, 462, 294, 458, fx - 58, fy - 42, V6_PALETTE.yellow);

  // 2-line ALL-CAPS Bricolage 800 headline inside 1:1 (Line 1: Build, Line 2: Objective)
  v6StrokedDisplay(ctx, "KOLAM LELE", 270, 266, 54, V6_PALETTE.white, 15);
  v6StrokedDisplay(ctx, "ANTI BAU!", 270, 338, 56, V6_PALETTE.yellow, 16);
}

function cropGuidesStudy(ctx) {
  thumbnailStudy(ctx);
  ctx.fillStyle = "rgba(16,22,28,0.68)";
  ctx.fillRect(0, 0, 540, 120);
  ctx.fillRect(0, 840, 540, 120);
  ctx.fillStyle = "rgba(16,22,28,0.38)";
  ctx.fillRect(0, 120, 540, 90);
  ctx.fillRect(0, 750, 540, 90);
  for (const [y0, y1, dash] of [[120, 840, []], [210, 750, [9, 7]]]) {
    ctx.beginPath();
    ctx.rect(4, y0, 532, y1 - y0);
    ctx.setLineDash(dash);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#FFD44D";
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

// Visual v6 Feature Study 1: 5-Plane Diorama Parallax + 3-Layer Split Cutaway + Lighting
function depthLayersV6Study(ctx) {
  const t = 4.2;
  const seam = 412;
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };
  v6DrawSkyPlane(ctx, t, seam, cam, { top: V6_PALETTE.skyTop, horizon: V6_PALETTE.sky, sun: [445, 220, 40], dusk: 0.22 });
  v6DrawHorizonPlane(ctx, t, seam, cam, { birds: true, dusk: 0.14 });
  v6DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: [358, seam - 10, 0.8],
    bananaAt: [82, seam - 11, 1.12],
    wind: 1.25,
    windowGlow: 0.55,
    butterfly: true,
    fireflies: 0.45,
    gardenGrowth: 0.6,
  });

  ctx.save();
  v6ApplyPlane(ctx, cam, V6_PARALLAX.hero);
  v6DrawEarthHeroBase(ctx, t, seam, { seed: 13, wind: 1.2, wetness: 0.18 });
  v6Keeper(ctx, 114, seam + 2, { handTarget: [152, seam - 38], tool: "shovel" });
  v6DrawSplitPond(ctx, t, {
    cx: 252,
    topY: 454,
    bottomY: 622,
    topHalfW: 190,
    botHalfW: 152,
    waterLevel: 1.0,
    specularPhase: 0.46,
    dappledAlpha: 0.24,
    drawActive: (c) => {
      v6Fish(c, 180, 522, 1.1, 1, t, 0, "#E6D3A7", true);
      v6Fish(c, 312, 550, 1.18, -1, t, 1.2, "#EFE0B8", true);
      v6Fish(c, 222, 582, 0.86, 1, t, 2.3, "#D4CFA8", true);
    },
  });
  v6Badge(ctx, 20, 46, "0.18× Sky · OKLCH time-of-day & clouds");
  v6Badge(ctx, 20, 260, "0.45× Horizon · cut-paper ridges & birds");
  v6Badge(ctx, 152, 342, "0.80× Yard · 2-bone IK, swaying fronds & shadows");
  v6Badge(ctx, 20, 636, "1.00× 3-Layer Cutaway · dappled light & specular");
  ctx.restore();
  v6DrawForegroundEdgeGrass(ctx, t, seam, cam, 1.2);
}

// Visual v6 Feature Study 2: OKLCH Reactive Weather & Dappled Light (3 Bands)
function weatherTimeV6Study(ctx) {
  const states = [
    {
      y0: 0, h: 320, label: "MORNING · OKLCH breeze, specular water & butterfly",
      sky: { top: "#5E8492", horizon: "#F2DEAF", sun: [120, 116, 28], dusk: 0, heat: 0, rain: 0 },
      mid: { wind: 0.9, windowGlow: 0, butterfly: true, fireflies: 0 },
      wetness: 0.0, rain: 0, dappled: 0.16,
    },
    {
      y0: 320, h: 320, label: "MIDDAY HEAT · harsh glare & paranet dappled shade",
      sky: { top: "#D9A85B", horizon: "#F5E2AC", sun: [272, 72, 34], dusk: 0, heat: 0.9, rain: 0 },
      mid: { wind: 0.4, windowGlow: 0, butterfly: false, fireflies: 0 },
      wetness: 0.0, rain: 0, dappled: 0.30,
    },
    {
      y0: 640, h: 320, label: "DUSK RAIN · wet terracotta, lit window & fireflies",
      sky: { top: "#27344A", horizon: "#54647B", sun: [450, 155, 22], dusk: 0.95, heat: 0, rain: 0.85 },
      mid: { wind: 2.0, windowGlow: 0.95, butterfly: false, fireflies: 0.85 },
      wetness: 0.85, rain: 0.85, dappled: 0.0,
    },
  ];
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };
  for (const st of states) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, st.y0, 540, st.h);
    ctx.clip();
    ctx.translate(0, st.y0);
    const seam = 228;
    v6DrawSkyPlane(ctx, 2.8, seam, cam, st.sky);
    v6DrawHorizonPlane(ctx, 2.8, seam, cam, { birds: st.rain < 0.2, dusk: st.sky.dusk });
    v6DrawMidgroundPlane(ctx, 2.8, seam, cam, {
      houseAt: [358, seam - 8, 0.72],
      bananaAt: [84, seam - 8, 0.92],
      ...st.mid,
    });
    v6DrawEarthHeroBase(ctx, 2.8, seam, { seed: 41, wind: st.mid.wind, wetness: st.wetness });
    v6DrawSplitPond(ctx, 2.8, {
      cx: 230, topY: 240, bottomY: 304, topHalfW: 112, botHalfW: 92,
      waterLevel: 1.0, showRim: false, specularPhase: 0.45, dappledAlpha: st.dappled,
    });
    if (st.rain > 0.2) v6DrawRain(ctx, 2.8, st.rain);
    v6Badge(ctx, 16, 14, st.label);
    ctx.restore();
    if (st.y0 > 0) v6Line(ctx, [[0, st.y0], [540, st.y0]], "#1E2B25", 4);
  }
}

// Visual v6 Feature Study 3: Caption-Safe Camera2D + Spring Physics Strip
function eventCameraV6Study(ctx) {
  const panels = [
    { zoom: 1.0, cx: 105, cy: 60, impact: false, arrow: false, clamp: false },
    { zoom: 1.32, cx: 88, cy: 64, impact: true, arrow: false, clamp: true },
    { zoom: 1.12, cx: 132, cy: 66, impact: false, arrow: true, clamp: true },
  ];
  for (let i = 0; i < 3; i++) {
    const p = panels[i];
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(i * 219, 0, 210, 120, 6);
    ctx.clip();
    ctx.translate(i * 219, 0);
    ctx.fillStyle = V6_PALETTE.soil;
    ctx.fillRect(0, 0, 210, 120);
    ctx.fillStyle = V6_PALETTE.sky;
    ctx.fillRect(0, 0, 210, 42);
    v6Poly(ctx, [[0, 32], [65, 25], [140, 31], [210, 24], [210, 42], [0, 42]], V6_PALETTE.hill);
    ctx.fillStyle = V6_PALETTE.grass;
    ctx.fillRect(0, 39, 210, 7);
    ctx.save();
    ctx.translate(105, 58);
    ctx.scale(p.zoom, p.zoom);
    ctx.translate(-p.cx, -p.cy);
    v6Poly(ctx, [[26, 48], [134, 48], [122, 90], [38, 90]], V6_PALETTE.liner);
    v6Poly(ctx, [[32, 52], [128, 52], [118, 86], [42, 86]], V6_PALETTE.water);
    v6Poly(ctx, [[26, 47], [134, 47], [132, 50], [28, 50]], V6_PALETTE.rimLit);
    v6Line(ctx, [[128, 60], [160, 60], [174, 72], [174, 86]], "#CBD4BE", 5);
    if (p.impact) {
      v6Oval(ctx, 84, 52, 16, 7, null, "#FFD44D", 2.2);
      v6Line(ctx, [[84, 28], [84, 44]], "#FFD44D", 2.4);
      v6Line(ctx, [[78, 39], [84, 45], [90, 39]], "#FFD44D", 2.4);
    }
    if (p.arrow) {
      v6Line(ctx, [[110, 60], [168, 60]], "#FFD44D", 2.5, [4, 4]);
      v6Line(ctx, [[162, 55], [169, 60], [162, 65]], "#FFD44D", 2.5);
    }
    ctx.restore();
    // Calm caption safe zone floor guide
    ctx.fillStyle = "rgba(99,50,33,0.92)";
    ctx.fillRect(0, 96, 210, 24);
    if (p.clamp) {
      v6Line(ctx, [[6, 95], [204, 95]], "#FFD44D", 1.5, [4, 4]);
    }
    ctx.strokeStyle = "rgba(255,212,77,0.75)";
    ctx.lineWidth = 2;
    ctx.strokeRect(6, 6, 198, 108);
    ctx.restore();
  }
}

function renderAllV6Studies() {
  for (const [id, draw] of Object.entries({
    pond: pondStudy,
    hatchery: hatcheryStudy,
    harvest: harvestStudy,
    flow: flowPosesStudy,
    market: marketStudy,
    thumbnail: thumbnailStudy,
    crop: cropGuidesStudy,
    "depth-layers": depthLayersV6Study,
    "weather-time": weatherTimeV6Study,
    "event-camera": eventCameraV6Study,
  })) {
    const canvas = document.getElementById(id);
    if (!canvas) continue;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 540, 960);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    draw(ctx);
  }
}

renderAllV6Studies();
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(renderAllV6Studies);
}
