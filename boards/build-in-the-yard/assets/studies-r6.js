"use strict";

// Value-scene (hanging scale + wooden harvest crate + world-anchored USD price tag),
// thumbnail, and crop-guide studies. Reuses helpers from studies.js and world-v5.js.

function scale(ctx, x, top, floor, { batches = 3, dip = 0, needle = 1 } = {}) {
  for (const post of [x - 62, x + 62]) {
    line(ctx, [[post, top], [post, floor]], "#885431", 9);
    line(ctx, [[post - 2, top + 4], [post - 2, floor - 4]], "#B87A4B", 2.5);
  }
  line(ctx, [[x - 74, top], [x + 74, top]], "#885431", 10);
  line(ctx, [[x, top + 4], [x, top + 22]], "#2B3A42", 2.5);
  oval(ctx, x, top + 38, 17, 17, "#FCFBF7", "#2B3A42", 3);
  const angle = -Math.PI / 2 - 0.9 + needle * 1.7;
  line(ctx, [[x, top + 38], [x + 12.7 * Math.cos(angle), top + 38 + 12.7 * Math.sin(angle)]], "#C84B31", 2.4);
  oval(ctx, x, top + 38, 2.4, 2.4, "#2B3A42");
  ctx.save();
  ctx.translate(0, dip);
  line(ctx, [[x, top + 55 - dip], [x, top + 70]], "#2B3A42", 2.5);
  line(ctx, [[x, top + 70], [x - 36, top + 92]], "#2B3A42", 1.6);
  line(ctx, [[x, top + 70], [x + 36, top + 92]], "#2B3A42", 1.6);
  // Galvanized steel weighing pan
  polygon(ctx, [[x - 40, top + 91], [x + 40, top + 91], [x + 30, top + 114], [x - 30, top + 114]], "#6C838C", "#283A42", 3);
  const potatoClusters = [
    [[x - 18, top + 88, 10, 7, -0.2], [x - 4, top + 89, 9.5, 6.5, 0.15]],
    [[x + 15, top + 88, 10.5, 7, 0.25], [x + 4, top + 84, 9.5, 6.5, -0.1]],
    [[x - 10, top + 81, 10, 7, 0.1], [x + 8, top + 79, 9.5, 6.5, -0.25]],
  ];
  for (let b = 0; b < Math.min(batches, potatoClusters.length); b++) {
    for (const [px, py, rx, ry, rot] of potatoClusters[b]) {
      potatoTuber(ctx, px, py, rx, ry, rot);
    }
  }
  line(ctx, [[x - 40, top + 92], [x + 40, top + 92]], "#283A42", 3);
  ctx.restore();
}

function harvestCrate(ctx, x, floor, batches = 3) {
  oval(ctx, x, floor + 2, 46, 6, "#1C2E283A");
  // Slatted cedar garden crate
  box(ctx, x - 42, floor - 34, 84, 34, "#B87A4B");
  for (const sy of [floor - 25, floor - 14]) {
    line(ctx, [[x - 42, sy], [x + 42, sy]], "#6B4226", 2.2);
  }
  ctx.strokeStyle = "#5C371E";
  ctx.lineWidth = 2.8;
  ctx.strokeRect(x - 42, floor - 34, 84, 34);
  const mounds = [
    [[x - 22, floor - 38, 10.5, 7, -0.2], [x - 6, floor - 39, 10, 7, 0.15]],
    [[x + 16, floor - 38, 10.5, 7, 0.2], [x + 3, floor - 43, 9.5, 6.5, -0.1]],
    [[x - 14, floor - 44, 10, 6.8, 0.1], [x + 18, floor - 44, 9.5, 6.5, -0.2]],
  ];
  for (let b = 0; b < Math.min(batches, mounds.length); b++) {
    for (const [px, py, rx, ry, rot] of mounds[b]) {
      potatoTuber(ctx, px, py, rx, ry, rot);
    }
  }
}

// Cedar beam overhang and nail the price tag hangs from, in world units (nail at 300, 297 -> 600, 594 px).
function tagNail(ctx) {
  line(ctx, [[262, 295.2], [314, 295.2]], "#885431", 16);
  line(ctx, [[262, 291], [312, 291]], "#B87A4B", 2.5);
  oval(ctx, 300, 297, 3.2, 3.2, "#2B3A42");
}

function market(ctx) {
  const cam = { x: 270, y: 480, zoom: 1, shakeX: 0, shakeY: 0 };
  const seam = 512;
  v5DrawSkyPlane(ctx, 1.5, seam, cam, { top: "#7CA9C0", horizon: "#D7EBF4", sun: [452, 120, 31] });
  v5DrawHorizonPlane(ctx, 1.5, seam, cam, { birds: true });
  v5DrawMidgroundPlane(ctx, 1.5, seam, cam, {
    houseAt: [464, 502, 0.44],
    treeAt: [34, 502, 0.88],
    pineAt: [380, 500, 0.52],
    wind: 0.9,
    butterfly: true,
    gardenGrowth: 0.85,
  });
  v5DrawEarthHeroBase(ctx, 1.5, seam, { seed: 61, wind: 0.9 });

  const grouped = (x, s, draw) => {
    ctx.save();
    ctx.translate(x, 500);
    ctx.scale(s, s);
    draw();
    ctx.restore();
  };
  grouped(150, 1.6, () => scale(ctx, 0, -128, 0));
  grouped(326, 1.16, () => harvestCrate(ctx, 0, 8, 3));
  grouped(438, 1.42, () => person(ctx, 0, 1, false));
  tagNail(ctx);

  // Completed cedar raised potato bed landmark in foreground cutaway
  drawCedarBedCutaway(ctx, 566, { x: 74, w: 392, h: 132, vines: 0.9, t: 1.5 });
}

function thumbnail(ctx) {
  box(ctx, 0, 0, 540, 128, "#3B5B70");
  ctx.save();
  ctx.translate(0, 120);
  const cam = { x: 270, y: 480, zoom: 1, shakeX: 0, shakeY: 0 };
  const seam = 404;
  v5DrawSkyPlane(ctx, 1.2, seam, cam, { top: "#3B5B70", horizon: "#C4DEE9", sun: [441, 224, 38] });
  v5DrawHorizonPlane(ctx, 1.2, seam, cam, { birds: true });
  v5DrawMidgroundPlane(ctx, 1.2, seam, cam, {
    houseAt: [354, seam - 8, 0.80],
    treeAt: [74, seam - 10, 1.04],
    pineAt: [256, seam - 12, 0.70],
    wind: 0.9,
    butterfly: true,
    gardenGrowth: 0.9,
  });
  v5DrawEarthHeroBase(ctx, 1.2, seam, { seed: 13, wind: 0.9 });
  person(ctx, 64, seam + 2, true);
  drawCedarBedCutaway(ctx, seam, { x: 112, w: 356, h: 162, t: 1.2 });
  ctx.restore();
}

function cropGuides(ctx) {
  thumbnail(ctx);
  box(ctx, 0, 0, 540, 120, "#10161CB0");
  box(ctx, 0, 840, 540, 120, "#10161CB0");
  box(ctx, 0, 120, 540, 90, "#10161C60");
  box(ctx, 0, 750, 540, 90, "#10161C60");
  for (const [y0, y1, dash] of [[120, 840, []], [210, 750, [9, 7]]]) {
    ctx.beginPath();
    ctx.rect(4, y0, 532, y1 - y0);
    ctx.setLineDash(dash);
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#FFB830";
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

for (const [id, draw] of Object.entries({ market, thumbnail, crop: cropGuides })) {
  const canvas = document.getElementById(id);
  if (!canvas) continue;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  draw(ctx);
}
