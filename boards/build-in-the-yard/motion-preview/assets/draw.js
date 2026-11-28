// Generated from ../assets/studies.js and ../assets/studies-r6.js (helpers only). Rebuild with build_draw.py.
"use strict";

const theme = getComputedStyle(document.documentElement);
const color = (name) => theme.getPropertyValue("--" + name).trim();

function polygon(ctx, points, fill, stroke, width = 1) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }
}

function line(ctx, points, stroke, width = 1, dashes = []) {
  ctx.beginPath();
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width;
  ctx.setLineDash(dashes);
  ctx.stroke();
  ctx.setLineDash([]);
}

function oval(ctx, x, y, rx, ry, fill, stroke, width = 1, rotation = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.lineWidth = width;
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }
}

function box(ctx, x, y, width, height, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, width, height);
}

function glint(ctx, x, y, width, tint = "#E8F8FA99") {
  ctx.beginPath();
  ctx.moveTo(x, y + 2);
  ctx.quadraticCurveTo(x + width * 0.45, y - 3, x + width, y + 1);
  ctx.strokeStyle = tint;
  ctx.lineWidth = 1.7;
  ctx.stroke();
}

function seededRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

// Casual US backyard DIY builder (flannel work shirt, denim jeans, cap).
function person(ctx, x, floor, withBucket = true) {
  oval(ctx, x, floor + 3, 22, 5, "#1C2E283A");
  line(ctx, [[x - 5, floor - 31], [x - 7, floor - 5], [x - 13, floor - 1]], "#2D4761", 8);
  line(ctx, [[x + 6, floor - 31], [x + 10, floor - 4], [x + 17, floor - 1]], "#2D4761", 8);
  polygon(ctx, [[x - 11, floor - 62], [x + 9, floor - 62], [x + 15, floor - 31], [x - 13, floor - 30]], "#B85A3A");
  line(ctx, [[x - 10, floor - 48], [x + 11, floor - 48]], "#8E3E2688", 2);
  line(ctx, [[x - 2, floor - 61], [x - 2, floor - 31]], "#8E3E2688", 2);
  line(ctx, [[x + 9, floor - 56], [x + 25, floor - 40], [x + 34, floor - 46]], "#D9A477", 7);
  oval(ctx, x + 1, floor - 73, 9, 11, "#E5B486");
  oval(ctx, x - 1, floor - 80, 10.5, 7, "#2B4654");
  line(ctx, [[x - 9, floor - 79], [x + 15, floor - 79]], "#2B4654", 3.5);
  oval(ctx, x + 6, floor - 74, 1.1, 1.1, "#2A2420");
  if (withBucket) {
    polygon(ctx, [[x + 28, floor - 40], [x + 48, floor - 42], [x + 45, floor - 21], [x + 32, floor - 21]], "#4EA8B8", "#285B6E", 1.8);
    line(ctx, [[x + 31, floor - 41], [x + 38, floor - 49], [x + 45, floor - 43]], "#285B6E", 1.8);
  }
}

function potatoTuber(ctx, x, y, rx = 12, ry = 8.5, rot = 0) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  oval(ctx, 0, 0, rx, ry, "#D9A654", "#7D5624", 1.7);
  oval(ctx, -rx * 0.22, -ry * 0.26, rx * 0.42, ry * 0.22, "#F3CE807A", null, 0, -0.18);
  // Subtle asymmetric skin speckles / eyes
  oval(ctx, rx * 0.36, -ry * 0.14, 1.3, 0.75, "#7D56247A", null, 0, 0.25);
  oval(ctx, -rx * 0.38, ry * 0.24, 1.1, 0.65, "#7D56246E", null, 0, -0.3);
  oval(ctx, rx * 0.08, ry * 0.38, 1.0, 0.6, "#7D562466");
  ctx.restore();
}

function potatoPlant(ctx, x, baseY, scale = 1, t = 0) {
  const sw = Math.sin(t * 2.1 + x * 0.04) * 2.2 * scale;
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  line(ctx, [[0, 0], [-8 + sw * 0.5, -28], [-18 + sw, -46]], "#3F763B", 3.4);
  line(ctx, [[0, 0], [6 + sw * 0.6, -34], [14 + sw, -52]], "#498443", 3.4);
  line(ctx, [[0, -6], [sw * 0.8, -44]], "#3F763B", 3.0);
  for (const [lx, ly, rx, ry, rot, col] of [
    [-22 + sw, -45, 11, 6.5, -0.45, "#5A9B4C"],
    [-12 + sw * 0.7, -34, 10, 6, -0.2, "#4B8642"],
    [0 + sw * 0.8, -48, 12, 7, 0.1, "#6CA64D"],
    [16 + sw, -50, 11, 6.5, 0.4, "#5A9B4C"],
    [12 + sw * 0.7, -33, 10, 6, 0.25, "#4B8642"],
    [-6 + sw * 0.9, -56, 9.5, 5.5, -0.25, "#77B458"],
  ]) {
    oval(ctx, lx, ly, rx, ry, col, "#2F592C66", 1, rot);
  }
  ctx.restore();
}

function fish(ctx, x, y, s, direction, fill) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(direction * s, s);
  polygon(ctx, [[-14, 0], [-26, -8], [-23, 0], [-26, 8]], fill);
  oval(ctx, 0, 0, 17, 7, fill);
  polygon(ctx, [[-4, -5], [2, -12], [9, -4]], fill);
  oval(ctx, 10, -1.5, 1.3, 1.3, "#1C2E35");
  ctx.restore();
}

function hen(ctx, x, y, s = 1, dir = 1, tint = "#C97542") {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(dir * s, s);
  line(ctx, [[-4, 10], [-6, 20]], "#D49B3E", 2.4);
  line(ctx, [[5, 10], [6, 20]], "#D49B3E", 2.4);
  oval(ctx, 0, 2, 18, 13, tint, "#5C351E", 2);
  polygon(ctx, [[-14, -2], [-25, -14], [-22, 0], [-14, 6]], tint, "#5C351E", 1.8);
  oval(ctx, 15, -10, 8.5, 8.5, tint, "#5C351E", 2);
  // Red comb + beak
  oval(ctx, 15, -19, 4.5, 3, "#C94636");
  polygon(ctx, [[22, -11], [29, -9], [22, -7]], "#FFB830");
  oval(ctx, 18, -11.5, 1.3, 1.3, "#1C1A18");
  // Wing contour
  oval(ctx, -1, 3, 10, 6.5, "#B26032", "#5C351E66", 1.2, -0.15);
  ctx.restore();
}

// Reusable cedar raised potato bed cutaway (Hero landmark for Study 1, Value Scene, Thumbnail, Motion Preview).
function drawCedarBedCutaway(ctx, seam, {
  x = 92, w = 356, h = 154,
  mulch = true, vines = 1.0, tubers = true, drip = true, gravel = true, t = 0,
} = {}) {
  const topY = seam - 26;
  const botY = topY + h;
  // Back cedar board rim (perspective)
  polygon(ctx, [[x + 14, topY - 18], [x + w - 14, topY - 18], [x + w, topY], [x, topY]], "#9A623A", "#5C371E", 2.8);
  // Rich compost loam inside cutaway
  box(ctx, x + 8, topY + 2, w - 16, h - 10, "#4B3021");
  // Coarse drainage gravel band along bottom
  if (gravel) {
    box(ctx, x + 8, botY - 26, w - 16, 18, "#7B868C");
    const rand = seededRandom(55);
    for (let i = 0; i < 48; i++) {
      const gx = x + 14 + rand() * (w - 28);
      const gy = botY - 23 + rand() * 12;
      oval(ctx, gx, gy, 3.2 + rand() * 2.5, 2.2, i % 2 ? "#A8B3B8" : "#5D686E");
    }
  }
  // Golden straw mulch layer on top of soil
  if (mulch) {
    polygon(ctx, [[x + 10, topY + 2], [x + w - 10, topY + 2], [x + w - 10, topY + 15], [x + 10, topY + 15]], "#D7B462");
    for (let sx = x + 18; sx < x + w - 24; sx += 22) {
      line(ctx, [[sx, topY + 6], [sx + 14, topY + 11]], "#A88438", 1.6);
    }
  }
  // Drip / soaker line tucked under mulch with moisture droplets
  if (drip) {
    line(ctx, [[x - 24, seam - 6], [x + 12, topY + 14], [x + w - 18, topY + 14]], "#222E33", 4.5);
    for (let dx = x + 46; dx < x + w - 34; dx += 52) {
      oval(ctx, dx, topY + 24 + ((t * 18) % 10), 2.6, 4.2, "#7ED5E2CC");
      oval(ctx, dx, topY + 46, 18, 12, "#2E6A7826");
    }
  }
  // Underground roots + Yukon Gold potato tubers
  if (tubers) {
    const centers = [x + 76, x + 178, x + 280];
    for (const cx of centers) {
      line(ctx, [[cx, topY + 8], [cx - 22, topY + 58], [cx - 32, topY + 96]], "#B69C76AA", 1.8);
      line(ctx, [[cx, topY + 8], [cx + 4, topY + 72], [cx + 12, topY + 108]], "#B69C76AA", 1.8);
      line(ctx, [[cx, topY + 12], [cx + 28, topY + 66]], "#B69C76AA", 1.6);
      potatoTuber(ctx, cx - 22, topY + 62, 13, 9, -0.25);
      potatoTuber(ctx, cx + 18, topY + 76, 14, 9.5, 0.2);
      potatoTuber(ctx, cx - 8, topY + 98, 12, 8.5, 0.1);
      potatoTuber(ctx, cx + 30, topY + 104, 11, 7.5, -0.3);
    }
  }
  // Left & right cedar wall cross-sections (cutaway frame) + corner brackets
  for (const bx of [x, x + w - 14]) {
    box(ctx, bx, topY, 14, h, "#B87A4B");
    for (let py = topY + 38; py < botY - 8; py += 38) {
      line(ctx, [[bx, py], [bx + 14, py]], "#6E4426", 2.2);
    }
    ctx.strokeStyle = "#5C371E";
    ctx.lineWidth = 2.6;
    ctx.strokeRect(bx, topY, 14, h);
  }
  // Hardware-cloth predator apron subtle mesh strip along bottom base
  line(ctx, [[x - 16, botY], [x + w + 16, botY]], "#9AA8B0", 3.5, [4, 3]);
  // Lush potato vines rising from bed
  if (vines > 0.05) {
    for (const cx of [x + 76, x + 178, x + 280]) {
      potatoPlant(ctx, cx, topY + 4, 1.05 * vines, t);
    }
  }
}

// Study 1: Cover & site overview (Cedar raised potato bed in crisp morning suburban US yard).
function raisedBedStudy(ctx) {
  const cam = { x: 270, y: 480, zoom: 1, shakeX: 0, shakeY: 0 };
  const seam = 404;
  v5DrawSkyPlane(ctx, 1.2, seam, cam, { top: "#6C9DB8", horizon: "#CFE4EE", sun: [441, 224, 38] });
  v5DrawHorizonPlane(ctx, 1.2, seam, cam, { birds: true });
  v5DrawMidgroundPlane(ctx, 1.2, seam, cam, {
    houseAt: [354, seam - 8, 0.80],
    treeAt: [74, seam - 10, 1.04],
    pineAt: [256, seam - 12, 0.70],
    wind: 0.9,
    butterfly: true,
    gardenGrowth: 0.6,
  });
  v5DrawEarthHeroBase(ctx, 1.2, seam, { seed: 13, wind: 0.9 });
  person(ctx, 64, seam + 2, true);
  drawCedarBedCutaway(ctx, seam, { x: 112, w: 356, h: 162, t: 1.2 });

  // Restrained top cover scrim for high-contrast display headline
  const scrim = ctx.createLinearGradient(0, 0, 0, 384);
  scrim.addColorStop(0, "#18262BA6");
  scrim.addColorStop(1, "#18262B00");
  box(ctx, 0, 0, 540, 384, scrim);
}

// Study 2: Mechanism close-up (IBC Tote Flood-and-Drain Aquaponics with bell siphon & tilapia tank).
function aquaponicsStudy(ctx) {
  const cam = { x: 270, y: 480, zoom: 1, shakeX: 0, shakeY: 0 };
  const seam = 352;
  v5DrawSkyPlane(ctx, 2.0, seam, cam, { top: "#7CA9C0", horizon: "#D7EBF4", sun: [462, 128, 28] });
  v5DrawHorizonPlane(ctx, 2.0, seam, cam, { birds: true });
  v5DrawMidgroundPlane(ctx, 2.0, seam, cam, {
    houseAt: [378, seam - 8, 0.52],
    treeAt: [484, seam - 8, 0.72],
    pineAt: null,
    wind: 0.8,
    butterfly: false,
  });
  v5DrawEarthHeroBase(ctx, 2.0, seam, { seed: 39, wind: 0.8 });

  // Timber frame supporting upper IBC gravel grow bed
  for (const px of [78, 444]) box(ctx, px, 294, 16, 360, "#8B5A37");
  box(ctx, 68, 424, 404, 16, "#A66E44");
  // Upper gravel grow bed cutaway
  polygon(ctx, [[76, 304], [464, 304], [454, 424], [86, 424]], "#DDE5E8", "#324952", 4);
  polygon(ctx, [[86, 326], [454, 326], [446, 416], [94, 416]], "#7F8B90");
  // Flood waterline inside gravel bed
  polygon(ctx, [[90, 354], [450, 354], [446, 416], [94, 416]], "#4EA8B888");
  const rand = seededRandom(77);
  for (let i = 0; i < 85; i++) {
    oval(ctx, 98 + rand() * 342, 330 + rand() * 82, 4.2 + rand() * 2.4, 3.0, i % 3 ? "#A6B2B8" : "#626E74");
  }
  // Lettuce crowns growing in gravel bed
  for (const lx of [138, 210, 282, 352]) {
    oval(ctx, lx, 312, 22, 16, "#5C9C4E", "#2F5B2D", 1.8);
    oval(ctx, lx - 6, 304, 13, 10, "#7AC05F");
    oval(ctx, lx + 8, 306, 12, 9, "#6BB054");
  }
  // Clear cutaway Bell Siphon on right side of grow bed
  box(ctx, 386, 332, 36, 82, "#B8C7CC");
  ctx.strokeStyle = "#28434E";
  ctx.lineWidth = 3;
  ctx.strokeRect(386, 332, 36, 82);
  // Inner standpipe & drain route down to lower fish tank
  line(ctx, [[404, 350], [404, 488]], "#28434E", 14);
  line(ctx, [[404, 350], [404, 488]], "#4EA8B8", 6);
  line(ctx, [[404, 492], [404, 524]], "#9CE8F2", 4.5, [5, 5]);
  // Flow arrows around bell siphon
  line(ctx, [[376, 404], [386, 404], [394, 362]], "#FFB830", 3, [4, 4]);
  line(ctx, [[390, 367], [394, 360], [398, 367]], "#FFB830", 3);

  // Lower IBC fish tank in cutaway
  polygon(ctx, [[86, 482], [454, 482], [444, 666], [96, 666]], "#285B6E", "#1B3B47", 4.5);
  polygon(ctx, [[96, 514], [444, 514], [436, 656], [104, 656]], color("water"));
  polygon(ctx, [[100, 586], [440, 586], [436, 656], [104, 656]], "#347D9280");
  line(ctx, [[98, 520], [442, 520]], "#BCECF2", 3);
  glint(ctx, 148, 524, 38);
  glint(ctx, 290, 530, 32);
  // Pump return pipe from left bottom up to top bed
  const pumpPipe = [[124, 636], [124, 462], [60, 462], [60, 314], [102, 314]];
  line(ctx, pumpPipe, "#243D47", 11);
  line(ctx, pumpPipe, "#9BB3BC", 5);
  box(ctx, 108, 622, 34, 24, "#243D47");
  // Tilapia swimming inside lower tank
  for (const [fx, fy, sc, dir] of [
    [195, 566, 0.95, 1], [316, 584, 1.02, -1], [235, 624, 0.85, 1], [356, 632, 0.78, -1],
  ]) {
    fish(ctx, fx, fy, sc, dir, "#D8E4E0");
  }
  // Rising bubbles from siphon splash
  for (const [bx, by, r] of [[398, 536, 5], [412, 548, 4], [404, 560, 6], [392, 550, 3.5]]) {
    oval(ctx, bx, by, r, r, "#E0FAFF55", "#E0FAFF", 1.5);
  }
}

// Study 3: Livestock & predator-proofing cutaway (Cedar backyard chicken coop + buried hardware-cloth apron).
function coopStudy(ctx) {
  const cam = { x: 270, y: 480, zoom: 1, shakeX: 0, shakeY: 0 };
  const seam = 468;
  v5DrawSkyPlane(ctx, 3.2, seam, cam, { top: "#6C9DB8", horizon: "#D2E7F0", sun: [104, 144, 32] });
  v5DrawHorizonPlane(ctx, 3.2, seam, cam, { birds: true });
  v5DrawMidgroundPlane(ctx, 3.2, seam, cam, {
    houseAt: [42, seam - 8, 0.62],
    treeAt: [462, seam - 10, 0.96],
    pineAt: [332, seam - 10, 0.62],
    wind: 0.95,
    butterfly: true,
  });
  v5DrawEarthHeroBase(ctx, 3.2, seam, { seed: 87, wind: 0.95 });

  // Cedar coop structure in front cutaway (x 94..444, floor at seam - 6)
  const x0 = 104, x1 = 436, floorY = seam - 6, wallTop = 278;
  // Interior dark shadow wall
  box(ctx, x0, wallTop, x1 - x0, floorY - wallTop, "#5A3D29");
  // Exterior cedar side trim posts
  box(ctx, x0 - 12, wallTop, 16, floorY - wallTop + 6, "#B87A4B");
  box(ctx, x1 - 4, wallTop, 16, floorY - wallTop + 6, "#B87A4B");
  // Gable charcoal shingle roof with ventilation ridge louver
  polygon(ctx, [[x0 - 34, wallTop + 8], [270, 198], [x1 + 34, wallTop + 8]], "#48545F", "#28323B", 3.5);
  line(ctx, [[x0 - 34, wallTop + 8], [270, 198], [x1 + 34, wallTop + 8]], "#FCFBF7", 3.5);
  // Roof vent slats
  box(ctx, 246, 234, 48, 20, "#2C3840");
  for (let vy = 238; vy <= 250; vy += 4) line(ctx, [[250, vy], [290, vy]], "#8CA0AA", 1.6);

  // Dry golden pine-shaving deep litter bed inside coop
  polygon(ctx, [[x0 + 4, floorY - 26], [x1 - 4, floorY - 26], [x1 - 4, floorY], [x0 + 4, floorY]], "#DFC078");
  for (let sx = x0 + 14; sx < x1 - 18; sx += 18) {
    line(ctx, [[sx, floorY - 18], [sx + 10, floorY - 12]], "#B69148", 1.6);
  }
  // Left raised cedar nesting box + straw + 3 fresh brown eggs
  box(ctx, x0 + 10, floorY - 78, 86, 56, "#B87A4B");
  box(ctx, x0 + 16, floorY - 72, 74, 44, "#754C2E");
  oval(ctx, x0 + 52, floorY - 34, 30, 8, "#E3C474");
  for (const [ex, ey] of [[x0 + 40, floorY - 37], [x0 + 53, floorY - 39], [x0 + 65, floorY - 36]]) {
    oval(ctx, ex, ey, 6.5, 8, "#D49B6A", "#7C4E2B", 1.4, 0.2);
  }
  // Roosting bar + two laying hens
  box(ctx, 232, floorY - 58, 174, 8, "#C68B59");
  hen(ctx, 272, floorY - 46, 1.32, 1, "#C97542");
  hen(ctx, 356, floorY - 46, 1.24, -1, "#E8D5B0");

  // Underground cutaway: 1/4-inch galvanized hardware-cloth predator apron extending outward & down
  const apronLeft = [[x0 - 8, floorY + 2], [x0 - 8, floorY + 92], [x0 - 88, floorY + 92]];
  const apronRight = [[x1 + 8, floorY + 2], [x1 + 8, floorY + 92], [x1 + 88, floorY + 92]];
  line(ctx, apronLeft, "#D4E2E8", 6);
  line(ctx, apronRight, "#D4E2E8", 6);
  line(ctx, apronLeft, "#32444D", 2, [4, 4]);
  line(ctx, apronRight, "#32444D", 2, [4, 4]);
  // Cross-hatch hardware cloth skirt band beneath coop edge
  for (let gx = x0 - 84; gx <= x0 - 12; gx += 12) {
    line(ctx, [[gx, floorY + 84], [gx, floorY + 100]], "#C6D6DDAA", 1.8);
  }
  // Blocked predator burrow stopped cold by the buried apron on the right!
  polygon(ctx, [
    [x1 + 92, seam + 14], [x1 + 78, seam + 42], [x1 + 48, seam + 76], [x1 + 14, seam + 84],
    [x1 + 14, seam + 64], [x1 + 42, seam + 56], [x1 + 66, seam + 28], [x1 + 78, seam + 8],
  ], "#2B1B12", "#1C120C", 2);
  // Crisp amber stop-mark showing deflection at the mesh wall
  line(ctx, [[x1 + 20, seam + 64], [x1 + 36, seam + 80]], "#FFB830", 3.5);
  line(ctx, [[x1 + 36, seam + 64], [x1 + 20, seam + 80]], "#FFB830", 3.5);
}

// 3 static flow poses for style board ("Follow the flow").
function motionPoses(ctx) {
  for (let index = 0; index < 3; index++) {
    ctx.save();
    ctx.translate(index * 219, 0);
    box(ctx, 0, 0, 210, 120, color("soil"));
    box(ctx, 0, 0, 210, 36, color("sky"));
    box(ctx, 0, 36, 210, 6, color("grass"));
    polygon(ctx, [[0, 100], [67, 94], [108, 96], [147, 90], [210, 98], [210, 120], [0, 120]], color("deep-soil"));
    // Rain barrel on left -> drip route -> cedar raised bed on right
    box(ctx, 18, 22, 46, 56, color("liner"));
    box(ctx, 22, index ? 38 : 28, 38, index ? 36 : 46, color("water"));
    // Cedar raised bed on right
    box(ctx, 108, 42, 86, 46, "#4B3021");
    box(ctx, 104, 42, 6, 48, color("cedar"));
    box(ctx, 190, 42, 6, 48, color("cedar"));
    const route = [[64, 68], [94, 68], [104, 48], [184, 48]];
    line(ctx, route, "#283A42", 4.5);
    if (index === 0) glint(ctx, 26, 33, 26);
    if (index > 0) line(ctx, route, "#82E0EC", 2.2, [3, 3]);
    if (index === 2) {
      for (const dx of [124, 150, 174]) {
        line(ctx, [[dx, 50], [dx, 76]], "#82E0EC", 2.4, [2, 3]);
        oval(ctx, dx, 78, 10, 6, "#4EA8B866");
      }
    }
    ctx.restore();
  }
}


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

