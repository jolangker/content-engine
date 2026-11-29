"use strict";

// Visual v1 living-world static studies for style-board.html:
// 1. depthLayers: 4-plane 2.5D US suburban parallax diagram
// 2. weatherTime: 3-band reactive 4-season weather (morning / late frost / dusk rain)
// 3. eventCamera: 3-pose event-driven camera & organic foley strip

function v5DepthBadge(ctx, x, y, text, tint = "#1C1A18E0") {
  ctx.save();
  ctx.font = '800 13px "DM Sans", sans-serif';
  const w = ctx.measureText(text).width + 18;
  ctx.fillStyle = tint;
  ctx.beginPath();
  ctx.roundRect(x, y, w, 24, 7);
  ctx.fill();
  ctx.fillStyle = "#FFB830";
  ctx.fillText(text, x + 9, y + 16.5);
  ctx.restore();
}

function depthLayersStudy(ctx) {
  const t = 4.2;
  const cam = { x: 270, y: 480, zoom: 1.0, shakeX: 0, shakeY: 0 };
  const seam = 412;
  v5DrawSkyPlane(ctx, t, seam, cam, { top: "#537E9B", horizon: "#C5DDE9", sun: [445, 224, 38], dusk: 0.2 });
  v5DrawHorizonPlane(ctx, t, seam, cam, { birds: true, dusk: 0.12 });
  v5DrawMidgroundPlane(ctx, t, seam, cam, {
    houseAt: [354, seam - 8, 0.80],
    treeAt: [74, seam - 10, 1.04],
    pineAt: [256, seam - 12, 0.70],
    wind: 1.25,
    windowGlow: 0.55,
    butterfly: true,
    fireflies: 0.45,
    gardenGrowth: 0.55,
  });

  ctx.save();
  v5ApplyPlane(ctx, cam, V5_PARALLAX.hero);
  v5DrawEarthHeroBase(ctx, t, seam, { seed: 13, wind: 1.2, wetness: 0.15 });
  person(ctx, 64, seam + 2, true);
  drawCedarBedCutaway(ctx, seam, { x: 112, w: 356, h: 162, t });

  v5DepthBadge(ctx, 22, 46, "0.18× Sky · morning blue, clouds & sun arc");
  v5DepthBadge(ctx, 22, 248, "0.45× Horizon · pine hills & gliding birds");
  v5DepthBadge(ctx, 180, 306, "0.80× Yard · cedar fence, siding house, maple");
  v5DepthBadge(ctx, 22, 578, "1.00× Hero · cutaway loam & calm caption bed");
  ctx.restore();
  v5DrawForegroundEdgeGrass(ctx, t, seam, cam, 1.2);
}

function weatherTimeStudy(ctx) {
  const states = [
    {
      y0: 0, h: 320, label: "MORNING · crisp sky, breeze & butterfly",
      sky: { top: "#6C9DB8", horizon: "#CFE4EE", sun: [122, 114, 28], dusk: 0, heat: 0, rain: 0, frost: 0 },
      mid: { wind: 0.9, windowGlow: 0, butterfly: true, fireflies: 0, frost: 0 },
      wetness: 0.0, rain: 0, frost: 0, hoop: false,
    },
    {
      y0: 320, h: 320, label: "LATE FROST · cold snap, frost rim & hoop cloth",
      sky: { top: "#8BA6B8", horizon: "#DCEBF2", sun: [272, 86, 26], dusk: 0, heat: 0, rain: 0, frost: 0.88 },
      mid: { wind: 1.4, windowGlow: 0.35, butterfly: false, fireflies: 0, frost: 0.88 },
      wetness: 0.15, rain: 0, frost: 0.88, hoop: true,
    },
    {
      y0: 640, h: 320, label: "DUSK RAIN · wet loam, lit windows & fireflies",
      sky: { top: "#273545", horizon: "#536779", sun: [450, 155, 22], dusk: 0.95, heat: 0, rain: 0.85, frost: 0 },
      mid: { wind: 2.0, windowGlow: 0.95, butterfly: false, fireflies: 0.85, frost: 0 },
      wetness: 0.85, rain: 0.85, frost: 0, hoop: false,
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
    v5DrawSkyPlane(ctx, 2.8, seam, cam, st.sky);
    v5DrawHorizonPlane(ctx, 2.8, seam, cam, { birds: st.rain < 0.2 && st.frost < 0.2, dusk: st.sky.dusk, frost: st.frost });
    v5DrawMidgroundPlane(ctx, 2.8, seam, cam, {
      houseAt: [358, seam - 8, 0.72],
      treeAt: [76, seam - 8, 0.84],
      pineAt: [252, seam - 10, 0.6],
      ...st.mid,
    });
    v5DrawEarthHeroBase(ctx, 2.8, seam, { seed: 41, wind: st.mid.wind, wetness: st.wetness, frost: st.frost });
    // Mini cedar bed landmark across all 3 seasons
    box(ctx, 134, 218, 224, 72, "#4B3021");
    box(ctx, 124, 218, 12, 74, "#B87A4B");
    box(ctx, 356, 218, 12, 74, "#B87A4B");
    for (const cx of [186, 246, 306]) potatoPlant(ctx, cx, 222, 0.75, 2.8);
    if (st.hoop) {
      // Translucent frost-cloth tunnel over PVC hoops
      ctx.beginPath();
      ctx.moveTo(128, 218);
      ctx.quadraticCurveTo(246, 132, 364, 218);
      ctx.closePath();
      ctx.fillStyle = "rgba(244, 250, 255, 0.56)";
      ctx.fill();
      ctx.strokeStyle = "#DCE9F0";
      ctx.lineWidth = 3.2;
      ctx.stroke();
    }
    if (st.frost > 0.2) v5DrawFrost(ctx, 2.8, st.frost);
    if (st.rain > 0.2) v5DrawRain(ctx, 2.8, st.rain);
    v5DepthBadge(ctx, 18, 16, st.label);
    ctx.restore();
    if (st.y0 > 0) line(ctx, [[0, st.y0], [540, st.y0]], "#1C1A18", 4);
  }
}

function eventCameraStudy(ctx) {
  const panels = [
    { zoom: 1.0, cx: 105, cy: 60, impact: false, arrow: false },
    { zoom: 1.24, cx: 92, cy: 64, impact: true, arrow: false },
    { zoom: 1.08, cx: 132, cy: 64, impact: false, arrow: true },
  ];
  for (let i = 0; i < 3; i++) {
    const p = panels[i];
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(i * 219, 0, 210, 120, 6);
    ctx.clip();
    ctx.translate(i * 219, 0);
    box(ctx, 0, 0, 210, 120, color("soil"));
    box(ctx, 0, 0, 210, 44, color("sky"));
    polygon(ctx, [[0, 32], [65, 25], [140, 31], [210, 24], [210, 44], [0, 44]], color("hill"));
    box(ctx, 0, 40, 210, 7, color("grass"));
    ctx.save();
    ctx.translate(105, 62);
    ctx.scale(p.zoom, p.zoom);
    ctx.translate(-p.cx, -p.cy);
    box(ctx, 30, 44, 108, 46, "#4B3021");
    box(ctx, 26, 44, 7, 48, color("cedar"));
    box(ctx, 134, 44, 7, 48, color("cedar"));
    line(ctx, [[20, 52], [134, 52], [168, 64], [168, 86]], "#4EA8B8", 4.5);
    if (p.impact) {
      oval(ctx, 84, 52, 16, 7, null, "#FFB830", 2.2);
      line(ctx, [[84, 30], [84, 44]], "#FFB830", 2.4);
      line(ctx, [[78, 39], [84, 45], [90, 39]], "#FFB830", 2.4);
    }
    if (p.arrow) {
      line(ctx, [[106, 52], [166, 52]], "#FFB830", 2.5, [4, 4]);
      line(ctx, [[160, 47], [167, 52], [160, 57]], "#FFB830", 2.5);
    }
    ctx.restore();
    ctx.strokeStyle = "#FFB830CC";
    ctx.lineWidth = 2;
    ctx.strokeRect(8, 8, 194, 104);
    ctx.restore();
  }
}

for (const [id, draw] of Object.entries({
  "depth-layers": depthLayersStudy,
  "weather-time": weatherTimeStudy,
  "event-camera": eventCameraStudy,
})) {
  const canvas = document.getElementById(id);
  if (!canvas) continue;
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  draw(ctx);
}
