/**
 * Lines of Power — Visual v2 Motion Preview Controller (Obsidian Elevation + 2.5D Diorama + Epistemic Telemetry)
 * Seek-deterministic (`renderAt(t)`) war-room choreography synced frame-for-frame to Fish Audio
 * Documentary (UK) (`s3-pro-free`, 22.18s voiceover), D-minor orchestral underscore, and 28 war-room SFX cues.
 */
export async function createPilotController({ canvas, chronoTextEl, locatorWrapEl }) {
  const K = window.CartographyKit;
  const G = window.GeoTheaters;
  const S = window.BoardStudies;

  const W = canvas.width;
  const H = canvas.height;
  const ctx = canvas.getContext('2d');

  function makeLayer() {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    return { canvas: c, ctx: c.getContext('2d') };
  }
  const layerA = makeLayer();
  const layerB = makeLayer();
  const maskLayer = makeLayer();

  function loadImg(src) {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  const [mehmed2, constantine11, mehmedOil] = await Promise.all([
    loadImg('./assets/portraits/mehmed-duel.png'),
    loadImg('./assets/portraits/constantine-duel.png'),
    loadImg('./assets/portraits/mehmed-oil.png'),
  ]);
  window.PortraitImages = { mehmed2, constantine11, mehmedOil };

  const BBOX_MACRO = [-3.5, 23.2, 56.5, 54.2];
  const BBOX_THEATER = [19.2, 35.6, 36.8, 44.6];
  const BBOX_TACTICAL = [28.918, 40.990, 29.058, 41.066];
  const BBOX_LOCATOR_REGION = [22.0, 37.5, 34.0, 43.2];

  const baseMacro = K.getBaseMapCanvas('pilot_macro_v2_obs', W, H, G.ottoman_macro, BBOX_MACRO, 'strategic');
  const baseTheater = K.getBaseMapCanvas('pilot_theater_v2_obs', W, H, G.aegean_anatolia, BBOX_THEATER, 'strategic');
  const baseTactical = K.getBaseMapCanvas('pilot_tactical_v2_obs', W, H, G.golden_horn_1453, BBOX_TACTICAL, 'tactical');

  const macroEmpireLayer = makeLayer();
  K.drawTerritories(macroEmpireLayer.ctx, G.ottoman_macro, baseMacro.proj, [
    { coords: S.POLITIES.ottoman1683, color: K.PALETTE.imperialCrimson, washOpacity: 0.80, borderWidth: 2.5 },
  ], W, H);

  const theaterEmpire1683Layer = makeLayer();
  K.drawTerritories(theaterEmpire1683Layer.ctx, G.aegean_anatolia, baseTheater.proj, [
    { coords: S.POLITIES.ottoman1683, color: K.PALETTE.imperialCrimson, washOpacity: 0.78, borderWidth: 2.2 },
  ], W, H);

  // Pre-render v2 Smoked-Glass Brass Locator Mini-Map with coordinate header for Beat 4 (`data-board-chrome`)
  {
    const lw = 296, headerH = 26, mapH = 154, lh = headerH + mapH;
    const lCanvas = document.createElement('canvas');
    lCanvas.width = lw;
    lCanvas.height = lh;
    const lctx = lCanvas.getContext('2d');

    lctx.fillStyle = '#0F1520';
    lctx.fillRect(0, 0, lw, headerH);
    lctx.fillStyle = K.PALETTE.chronoGold;
    lctx.fillRect(0, 0, 4, headerH);
    lctx.font = '700 12px "JetBrains Mono", monospace';
    lctx.fillStyle = 'rgba(236, 226, 198, 0.90)';
    lctx.textAlign = 'left';
    lctx.textBaseline = 'middle';
    lctx.fillText("LOCATOR · 41°01'N 28°58'E", 12, headerH * 0.54);

    const mini = K.getBaseMapCanvas('pilot_locator_v2_obs', lw, mapH, G.aegean_anatolia, BBOX_LOCATOR_REGION, 'strategic');
    lctx.drawImage(mini.canvas, 0, headerH);

    const miniOverlay = document.createElement('canvas');
    miniOverlay.width = lw;
    miniOverlay.height = mapH;
    const moCtx = miniOverlay.getContext('2d');
    K.drawTerritories(moCtx, G.aegean_anatolia, mini.proj, [
      { coords: S.POLITIES.ottoman1451_anatolia, color: K.PALETTE.imperialCrimson, washOpacity: 0.72, borderWidth: 1.4 },
      { coords: S.POLITIES.ottoman1451_balkans, color: K.PALETTE.imperialCrimson, washOpacity: 0.72, borderWidth: 1.4 },
    ], lw, mapH);
    lctx.drawImage(miniOverlay, 0, headerH);

    const [p0x, p0y] = mini.proj.project(BBOX_TACTICAL[0], BBOX_TACTICAL[3]);
    const [p1x, p1y] = mini.proj.project(BBOX_TACTICAL[2], BBOX_TACTICAL[1]);
    const bw = Math.max(16, p1x - p0x);
    const bh = Math.max(12, p1y - p0y);
    lctx.strokeStyle = K.PALETTE.chronoGold;
    lctx.lineWidth = 2.6;
    lctx.strokeRect(p0x - bw * 0.35, headerH + p0y - bh * 0.35, bw * 1.7, bh * 1.7);
    locatorWrapEl.style.backgroundImage = `url("${lCanvas.toDataURL('image/png')}")`;
    locatorWrapEl.style.backgroundSize = 'cover';
  }

  // Deterministic damped war-table impact shake synced to Fish Audio SFX cues in mix.py
  const SHAKE_IMPACTS = [
    [0.06, 8.5],
    [3.08, 5.5],
    [4.22, 5.5],
    [7.95, 6.5],
    [10.98, 6.5],
    [15.02, 8.5],
    [15.12, 6.5],
    [17.64, 6.5],
    [19.58, 4.5],
    [20.96, 4.5],
    [21.96, 10.5],
  ];

  function computeShake(t) {
    let dx = 0, dy = 0, rot = 0;
    for (let i = 0; i < SHAKE_IMPACTS.length; i++) {
      const [ts, amp] = SHAKE_IMPACTS[i];
      const dt = t - ts;
      if (dt >= 0 && dt < 0.36) {
        const env = Math.exp(-dt * 11.5);
        dx += Math.sin(dt * 68 + i * 1.7) * amp * env;
        dy += Math.cos(dt * 54 + i * 2.3) * amp * 0.78 * env;
        rot += Math.sin(dt * 45 + i) * 0.0022 * (amp / 8) * env;
      }
    }
    return { dx, dy, rot };
  }

  function drawWithCamera(destCtx, srcCanvas, zoom, panX, panY, rotRad = 0, alpha = 1) {
    if (alpha <= 0.001) return;
    destCtx.save();
    destCtx.globalAlpha = alpha;
    destCtx.translate(W * 0.5 + panX, H * 0.5 + panY);
    if (rotRad) destCtx.rotate(rotRad);
    destCtx.scale(zoom, zoom);
    destCtx.drawImage(srcCanvas, -W * 0.5, -H * 0.5, W, H);
    destCtx.restore();
  }

  function drawRadialMaskedLayer(destCtx, srcCanvas, cx, cy, radiusPx, ringColor) {
    if (radiusPx <= 2) return;
    const mctx = maskLayer.ctx;
    mctx.clearRect(0, 0, W, H);
    mctx.save();
    mctx.beginPath();
    mctx.arc(cx, cy, radiusPx, 0, Math.PI * 2);
    mctx.clip();
    mctx.drawImage(srcCanvas, 0, 0);
    mctx.restore();
    destCtx.drawImage(maskLayer.canvas, 0, 0);

    if (ringColor && radiusPx < 1350) {
      destCtx.save();
      destCtx.strokeStyle = ringColor;
      destCtx.globalAlpha = K.clamp(1 - radiusPx / 1350, 0, 0.85);
      destCtx.lineWidth = 3.2;
      destCtx.beginPath();
      destCtx.arc(cx, cy, radiusPx, 0, Math.PI * 2);
      destCtx.stroke();
      destCtx.restore();
    }
  }

  // Beat 1: 0.00 - 7.10s — Obsidian Elevation DEM Surge + Triangulation + Vienna (4.26s) -> Persian Gulf (4.94s)
  function renderBeat1Macro(targetCtx, t) {
    const p = baseMacro.proj;
    targetCtx.clearRect(0, 0, W, H);
    targetCtx.drawImage(baseMacro.canvas, 0, 0);
    K.drawSeaCurrents(targetCtx, W, H, t, 0.16);

    const [cx, cy] = p.project(28.97, 41.01);
    const surgeP = K.easeOutExpo(K.clamp(t / 2.25, 0, 1));
    const surgeRadius = K.lerp(390, 1520, surgeP);
    drawRadialMaskedLayer(targetCtx, macroEmpireLayer.canvas, cx, cy, surgeRadius, '#F2C96B');

    K.applyRadialVignette(targetCtx, W, H, 0.36);

    if (t >= 0.05 && t < 0.95) {
      K.drawShockwaveBurst(targetCtx, cx, cy, (t - 0.05) / 0.85, 220, K.PALETTE.chronoGold);
    }

    const earlyVec = K.easeOutExpo(K.clamp((t - 0.12) / 1.80, 0, 1));
    K.drawCampaignArrow(targetCtx, p, [
      [28.97, 41.01], [23.5, 43.2], [19.0, 45.8], [16.6, 47.9],
    ], earlyVec, { color: '#F3F6FA', width: 10 });
    K.drawCampaignArrow(targetCtx, p, [
      [31.2, 31.2], [22.0, 31.8], [12.5, 33.5], [4.5, 35.8],
    ], K.easeOutExpo(K.clamp((t - 0.45) / 1.85, 0, 1)), { color: '#F3F6FA', width: 9 });

    K.drawWaterLabel(targetCtx, W * 0.31, H * 0.68, 'MEDITERRANEAN SEA', 23, 0.04);
    K.drawWaterLabel(targetCtx, W * 0.60, H * 0.32, 'BLACK SEA', 20, -0.04);
    K.drawWaterLabel(targetCtx, W * 0.64, H * 0.85, 'RED SEA', 19, 0.96);

    const [ox, oy] = p.project(27.8, 36.6);
    const titleScale = K.springSnap(K.clamp((t - 1.85) / 0.65, 0, 1), 0.78, 14);
    const baseAlpha = t < 1.85 ? 0.84 : 1.0;
    targetCtx.save();
    targetCtx.translate(ox, oy);
    const sc = t < 1.85 ? 1.0 : (0.92 + 0.08 * titleScale);
    targetCtx.scale(sc, sc);
    K.drawPolityLabel(targetCtx, 0, 0, 'OTTOMAN EMPIRE', 40, baseAlpha);
    targetCtx.restore();

    K.drawDiamondEmblem(targetCtx, cx, cy, 25, 'crescent', '#8E1B28', null);

    // "three continents" (3.14 - 3.98s)
    if (t >= 3.04) {
      const [ex, ey] = p.project(22.4, 44.3);
      const [ax, ay] = p.project(36.2, 32.8);
      const [fx, fy] = p.project(17.8, 29.8);
      const triP = K.easeOutExpo(K.clamp((t - 3.06) / 0.75, 0, 1));

      targetCtx.save();
      targetCtx.strokeStyle = 'rgba(232, 185, 58, 0.50)';
      targetCtx.lineWidth = 2.2;
      targetCtx.setLineDash([8, 6]);
      targetCtx.beginPath();
      targetCtx.moveTo(ex, ey);
      targetCtx.lineTo(K.lerp(ex, ax, triP), K.lerp(ey, ay, triP));
      if (triP > 0.4) {
        const p2 = (triP - 0.4) / 0.6;
        targetCtx.lineTo(K.lerp(ax, fx, p2), K.lerp(ay, fy, p2));
      }
      if (triP > 0.75) {
        const p3 = (triP - 0.75) / 0.25;
        targetCtx.lineTo(K.lerp(fx, ex, p3), K.lerp(fy, ey, p3));
      }
      targetCtx.stroke();
      targetCtx.restore();

      [
        [ex, ey, 'EUROPE', 3.08],
        [ax, ay, 'ASIA', 3.32],
        [fx, fy, 'AFRICA', 3.56],
      ].forEach(([lx, ly, name, t0]) => {
        if (t >= t0) {
          const dt = t - t0;
          K.drawShockwaveBurst(targetCtx, lx, ly, dt / 0.65, 85, K.PALETTE.chronoGold);
          K.drawPolityLabel(targetCtx, lx, ly, name, 24, K.easeOutExpo(K.clamp(dt / 0.35, 0, 1)));
        }
      });
    }

    // "from Vienna" (4.26s)
    if (t >= 4.18) {
      const dt = t - 4.18;
      const vProg = K.easeOutExpo(K.clamp(dt / 0.38, 0, 1));
      const [vx, vy] = p.project(16.37, 48.21);
      K.drawShockwaveBurst(targetCtx, vx, vy, dt / 0.70, 115, '#FF5252');
      K.drawTargetRings(targetCtx, vx, vy, vProg, dt * 1.4, K.PALETTE.chronoGold);
      K.drawCityPin(targetCtx, vx, vy, 'VIENNA · 1683', { align: 'right', darkPill: true, alpha: vProg });
    }

    // "to the Persian Gulf." (4.86 - 5.64s)
    if (t >= 4.82) {
      const gProg = K.easeInOutCubic(K.clamp((t - 4.82) / 0.95, 0, 1));
      K.drawCampaignArrow(targetCtx, p, [
        [29.4, 40.9], [36.8, 39.8], [42.8, 36.8], [46.6, 33.0], [48.5, 29.95],
      ], gProg, { color: K.PALETTE.chronoGold, width: 14 });

      if (t >= 5.38) {
        const dt = t - 5.38;
        const pAlpha = K.easeOutExpo(K.clamp(dt / 0.38, 0, 1));
        const [gx, gy] = p.project(48.6, 29.9);
        K.drawShockwaveBurst(targetCtx, gx, gy, dt / 0.72, 115, K.PALETTE.chronoGold);
        K.drawTargetRings(targetCtx, gx, gy, pAlpha, dt * 1.4, K.PALETTE.chronoGold);
        K.drawCityPin(targetCtx, gx, gy, 'PERSIAN GULF', { align: 'left', darkPill: true, alpha: pAlpha });
      }
    }

    K.drawWarRoomAtmosphere(targetCtx, W, H, t, 0.55);
  }

  // Beat 2 & 3: 6.32 - 18.30s — Rewind 1299 -> Constantinople Walls (10.99s) -> Encirclement (13.41s) -> Smoked-Glass Wing Slam (15.36s)!
  function renderBeat2And3Theater(targetCtx, t) {
    const p = baseTheater.proj;
    targetCtx.clearRect(0, 0, W, H);
    targetCtx.drawImage(baseTheater.canvas, 0, 0);
    K.drawSeaCurrents(targetCtx, W, H, t, 0.16);

    const [sx, sy] = p.project(29.95, 40.02);
    const [bx, by] = p.project(28.97, 41.01);

    if (t < 7.98) {
      const collapseP = K.easeInOutCubic(K.clamp((t - 6.35) / 1.58, 0, 1));
      const colRadius = K.lerp(1380, 58, collapseP);
      drawRadialMaskedLayer(targetCtx, theaterEmpire1683Layer.canvas, sx, sy, colRadius, '#FFF3B0');
    }

    const europeExpandAlpha = K.easeOutExpo(K.clamp((t - 13.55) / 1.45, 0, 1));
    const territories = [];
    if (europeExpandAlpha > 0.02) {
      territories.push(
        { coords: S.POLITIES.ottoman1451_anatolia, color: K.PALETTE.imperialCrimson, washOpacity: 0.78, alpha: europeExpandAlpha },
        { coords: S.POLITIES.ottoman1451_balkans, color: K.PALETTE.imperialCrimson, washOpacity: 0.78, alpha: europeExpandAlpha }
      );
    }
    territories.push(
      { coords: S.POLITIES.ottoman1299, color: K.PALETTE.imperialCrimson, washOpacity: 0.90, borderWidth: 2.8, alpha: 1.0 },
      { coords: S.POLITIES.byzantine1453, color: K.PALETTE.dynasticViolet, washOpacity: 0.88, borderWidth: 2.6, alpha: K.clamp((t - 7.1) / 0.65, 0, 1) },
      { coords: S.POLITIES.byzantineMorea, color: K.PALETTE.dynasticViolet, washOpacity: 0.78, alpha: K.clamp((t - 7.5) / 0.65, 0, 1) }
    );

    K.drawTerritories(targetCtx, G.aegean_anatolia, p, territories, W, H);
    K.applyRadialVignette(targetCtx, W, H, 0.36);

    K.drawWaterLabel(targetCtx, W * 0.34, H * 0.66, 'AEGEAN SEA', 22, -0.08);
    K.drawWaterLabel(targetCtx, W * 0.69, H * 0.18, 'BLACK SEA', 21, 0.04);

    if (t >= 7.92 && t < 8.80) {
      K.drawShockwaveBurst(targetCtx, sx, sy, (t - 7.92) / 0.80, 150, K.PALETTE.chronoGold);
    }

    // "one tiny border state" (8.99 - 10.37s)
    if (t >= 8.80 && t < 13.85) {
      const fadeIn = K.easeOutExpo(K.clamp((t - 8.80) / 0.45, 0, 1));
      const fadeOut = 1 - K.clamp((t - 13.30) / 0.50, 0, 1);
      const a = fadeIn * fadeOut;

      targetCtx.save();
      targetCtx.globalAlpha = a * 0.85;
      targetCtx.translate(sx, sy);
      targetCtx.rotate(t * 0.55);
      targetCtx.strokeStyle = K.PALETTE.chronoGold;
      targetCtx.lineWidth = 2.2;
      targetCtx.setLineDash([12, 8]);
      targetCtx.beginPath();
      targetCtx.arc(0, 0, 68, 0, Math.PI * 2);
      targetCtx.stroke();
      targetCtx.restore();

      K.drawTargetRings(targetCtx, sx, sy, a, (t - 8.80) * 1.25, K.PALETTE.chronoGold);
      if (a > 0.2) {
        targetCtx.save();
        targetCtx.globalAlpha = a;
        K.drawDiamondEmblem(targetCtx, sx, sy - 42, 23, 'crescent', '#8E1B28', 'OSMAN · 1299', 'right');
        targetCtx.restore();
      }
    }

    // "beside unbreakable Constantinople." (10.99 - 12.55s)
    if (t >= 10.92) {
      const dt = t - 10.92;
      const cAppear = K.easeOutExpo(K.clamp(dt / 0.45, 0, 1));
      K.drawShockwaveBurst(targetCtx, bx, by, dt / 0.78, 160, '#B87CFF');

      const ringAlpha = t < 15.35 ? cAppear * 0.90 : 0.75;
      targetCtx.save();
      targetCtx.globalAlpha = ringAlpha;
      targetCtx.translate(bx, by);
      [34, 48, 62].forEach((rad, idx) => {
        targetCtx.save();
        targetCtx.rotate((idx % 2 === 0 ? 1 : -1) * t * 0.65 + idx);
        targetCtx.strokeStyle = idx === 1 ? K.PALETTE.chronoGold : '#B87CFF';
        targetCtx.lineWidth = idx === 0 ? 3.2 : 2.0;
        targetCtx.setLineDash([18, 10]);
        targetCtx.beginPath();
        targetCtx.arc(0, 0, rad, 0, Math.PI * 2);
        targetCtx.stroke();
        targetCtx.restore();
      });
      targetCtx.restore();

      K.drawCityPin(targetCtx, bx, by - (t >= 15.35 ? 64 : 0), 'CONSTANTINOPLE', {
        align: t >= 15.35 ? 'right' : 'left',
        darkPill: t >= 15.35,
        accent: K.PALETTE.dynasticViolet,
        alpha: cAppear,
      });
    }

    // "By crossing into Europe first," (13.41 - 14.91s)
    if (t >= 13.38) {
      const routeFade = t >= 15.35 ? 0.85 : 1.0;
      targetCtx.save();
      targetCtx.globalAlpha = routeFade;

      const p1 = K.easeOutExpo(K.clamp((t - 13.38) / 1.35, 0, 1));
      K.drawCampaignArrow(targetCtx, p, [
        [29.75, 40.05], [27.6, 40.25], [26.65, 40.42], [26.1, 41.65], [23.2, 42.65],
      ], p1, { color: K.PALETTE.chronoGold, width: 14 });

      if (t >= 14.12) {
        const p2 = K.easeOutExpo(K.clamp((t - 14.12) / 0.95, 0, 1));
        K.drawCampaignArrow(targetCtx, p, [
          [26.1, 41.65], [27.5, 41.38], [28.74, 41.06],
        ], p2, { color: '#F3F6FA', width: 11 });
      }

      if (t >= 14.36) {
        const p3 = K.easeOutExpo(K.clamp((t - 14.36) / 0.90, 0, 1));
        K.drawCampaignArrow(targetCtx, p, [
          [30.15, 40.25], [29.65, 40.78], [29.14, 41.03],
        ], p3, { color: '#FF6B5B', width: 11 });
      }
      targetCtx.restore();
    }

    K.drawWarRoomAtmosphere(targetCtx, W, H, t, t >= 13.35 ? 0.90 : 0.45);
  }

  // Beat 4: 17.72 - 25.00s — Elevated 2.5D Tactical Diorama + Artillery Barrage + 70-Ship Convoy + Breach Climax (21.94s)!
  const SIEGE_VOLLEYS = [
    { start: 18.88, from: [28.920, 41.008], to: [28.929, 41.010] },
    { start: 19.06, from: [28.922, 41.028], to: [28.934, 41.026] },
    { start: 20.26, from: [28.921, 41.018], to: [28.932, 41.019] },
    { start: 20.44, from: [28.925, 41.035], to: [28.937, 41.034] },
    { start: 21.60, from: [28.922, 41.014], to: [28.931, 41.015] },
    { start: 21.68, from: [28.958, 41.030], to: [28.957, 41.016] },
  ];

  function renderBeat4Tactical(targetCtx, t) {
    const chainBlock = K.clamp((t - 17.86) / 0.36, 0, 1);
    const portageProgress = K.easeInOutCubic(K.clamp((t - 18.20) / 2.85, 0, 1));
    const pulsePhase = (t - 17.72) * 1.45;

    targetCtx.clearRect(0, 0, W, H);
    S.renderStudyGoldenHorn(targetCtx.canvas, {
      chainBlock,
      slam: true,
      portageProgress,
      animateCount: true,
      pulsePhase,
      time: t,
      skipChrome: true,
      skipTopTag: true,
    });

    K.drawSeaCurrents(targetCtx, W, H, t, 0.14);
    K.drawArtilleryBarrage(targetCtx, baseTactical.proj, SIEGE_VOLLEYS, t);

    // Multi-prong naval + land assault on "to take the city." (21.05s+)
    if (t >= 21.02) {
      const p = baseTactical.proj;
      const a1 = K.easeOutExpo(K.clamp((t - 21.02) / 0.85, 0, 1));
      const a2 = K.easeOutExpo(K.clamp((t - 21.20) / 0.85, 0, 1));
      const a3 = K.easeOutExpo(K.clamp((t - 21.34) / 0.85, 0, 1));

      K.drawCampaignArrow(targetCtx, p, [
        [28.958, 41.030], [28.955, 41.022], [28.954, 41.015],
      ], a1, { color: '#FFFFFF', width: 12, headLength: 28, headWidth: 18 });
      K.drawCampaignArrow(targetCtx, p, [
        [28.966, 41.026], [28.965, 41.020], [28.965, 41.014],
      ], a2, { color: '#FFFFFF', width: 11, headLength: 26, headWidth: 17 });
      K.drawCampaignArrow(targetCtx, p, [
        [28.921, 41.020], [28.933, 41.019], [28.946, 41.017],
      ], a3, { color: K.PALETTE.imperialCrimson, width: 13, headLength: 28, headWidth: 18 });

      // 21.94s Climax Breach Shockwave right as "city." finishes!
      if (t >= 21.92) {
        const dt = t - 21.92;
        const [kx, ky] = p.project(28.958, 41.014);
        K.drawShockwaveBurst(targetCtx, kx, ky, dt / 0.95, 250, K.PALETTE.chronoGold);
        K.drawShockwaveBurst(targetCtx, kx, ky, (dt - 0.14) / 0.95, 175, '#FF5252');
      }
    }

    K.drawWarRoomAtmosphere(targetCtx, W, H, t, 1.12);
  }

  function computeChronometerLabel(t) {
    if (t < 6.38) return '1683';
    if (t < 7.95) {
      const k = K.easeInOutCubic(K.clamp((t - 6.38) / 1.55, 0, 1));
      return String(Math.round(K.lerp(1683, 1299, k)));
    }
    if (t < 13.42) return '1299';
    if (t < 14.42) {
      const k = K.easeOutExpo(K.clamp((t - 13.42) / 0.85, 0, 1));
      return String(Math.round(K.lerp(1299, 1354, k)));
    }
    if (t < 15.34) {
      const k = K.easeOutExpo(K.clamp((t - 14.42) / 0.78, 0, 1));
      return String(Math.round(K.lerp(1354, 1453, k)));
    }
    if (t < 17.88) return '1453';
    return '22 APR 1453';
  }

  function renderAt(rawTime) {
    const t = K.clamp(Number.isFinite(rawTime) ? rawTime : 0, 0, 25.0);
    const shake = computeShake(t);

    ctx.fillStyle = K.PALETTE.ocean;
    ctx.fillRect(0, 0, W, H);

    // 1. Beat 1: Peak 1683 DEM Surge -> Whip-Pan Vienna -> Chase to Persian Gulf
    if (t < 7.05) {
      renderBeat1Macro(layerA.ctx, t);
      let zoom1 = 1.04, panX1 = 0, panY1 = 16, rot1 = 0;

      if (t < 2.65) {
        const k = K.easeOutExpo(t / 2.65);
        zoom1 = K.lerp(1.24, 1.03, k);
        panX1 = K.lerp(-35, 0, k);
        panY1 = K.lerp(-18, 22, k);
      } else if (t < 4.10) {
        const k = (t - 2.65) / 1.45;
        zoom1 = K.lerp(1.03, 1.07, k);
        panX1 = K.lerp(0, 20, k);
        panY1 = K.lerp(22, 32, k);
      } else if (t < 4.88) {
        const k = K.easeOutExpo((t - 4.10) / 0.78);
        zoom1 = K.lerp(1.07, 1.24, k);
        panX1 = K.lerp(20, 195, k);
        panY1 = K.lerp(32, 175, k);
        rot1 = K.lerp(0, -0.012, k);
      } else if (t < 6.32) {
        const k = K.easeInOutCubic((t - 4.88) / 1.44);
        zoom1 = K.lerp(1.24, 1.15, k);
        panX1 = K.lerp(195, -185, k);
        panY1 = K.lerp(175, -36, k);
        rot1 = K.lerp(-0.012, 0.010, k);
      } else {
        const k = K.easeInOutCubic((t - 6.32) / 0.73);
        zoom1 = K.lerp(1.15, 1.95, k);
        panX1 = K.lerp(-185, -40, k);
        panY1 = K.lerp(-36, 30, k);
      }

      drawWithCamera(ctx, layerA.canvas, zoom1, panX1 + shake.dx, panY1 + shake.dy, rot1 + shake.rot, 1.0);

      const tagA = K.easeOutExpo(K.clamp((t - 0.25) / 0.45, 0, 1)) * (1 - K.clamp((t - 5.95) / 0.5, 0, 1));
      if (tagA > 0.01) {
        K.drawEpistemicTag(ctx, 56, 46, 'OTTOMAN IMPERIAL EXTENT · 1683', 'THREE CONTINENTS LOCKED', { alpha: tagA });
      }
    }

    // 2. Beat 2 & 3: Rewind 1299 -> Constantinople Walls -> Encirclement -> Smoked-Glass Wing Slam!
    if (t >= 6.32 && t < 18.30) {
      const enter2 = t < 7.05 ? K.easeInOutCubic((t - 6.32) / 0.73) : 1.0;
      renderBeat2And3Theater(layerB.ctx, t);

      let zoom2 = 1.05, panX2 = 0, panY2 = 0, rot2 = 0;
      if (t < 8.75) {
        const k = K.easeOutExpo(K.clamp((t - 6.32) / 2.43, 0, 1));
        zoom2 = K.lerp(0.94, 1.24, k);
        panX2 = K.lerp(10, -110, k);
        panY2 = K.lerp(0, -18, k);
      } else if (t < 10.90) {
        const k = K.easeInOutCubic((t - 8.75) / 2.15);
        zoom2 = K.lerp(1.24, 1.32, k);
        panX2 = K.lerp(-110, -125, k);
        panY2 = K.lerp(-18, -24, k);
      } else if (t < 13.38) {
        const k = K.easeOutExpo(K.clamp((t - 10.90) / 0.90, 0, 1));
        const drift = K.clamp((t - 11.80) / 1.58, 0, 1) * 0.05;
        zoom2 = K.lerp(1.32, 1.36, k) + drift;
        panX2 = K.lerp(-125, -24, k);
        panY2 = K.lerp(-24, 58, k);
        rot2 = K.lerp(0, -0.010, k);
      } else if (t < 15.34) {
        const k = K.easeOutExpo((t - 13.38) / 1.96);
        zoom2 = K.lerp(1.41, 1.06, k);
        panX2 = K.lerp(-24, 24, k);
        panY2 = K.lerp(58, 16, k);
        rot2 = K.lerp(-0.010, 0.005, k);
      } else if (t < 17.72) {
        const k = (t - 15.34) / 2.38;
        zoom2 = K.lerp(1.06, 1.15, k);
        panX2 = K.lerp(24, -10, k);
        panY2 = K.lerp(16, 26, k);
      } else {
        const k = K.easeInOutCubic((t - 17.72) / 0.58);
        zoom2 = K.lerp(1.15, 2.35, k);
        panX2 = K.lerp(-10, -28, k);
        panY2 = K.lerp(26, 65, k);
      }

      drawWithCamera(ctx, layerB.canvas, zoom2, panX2 + shake.dx, panY2 + shake.dy, rot2 + shake.rot, enter2);

      if (t >= 8.00 && t < 15.25) {
        const tag2A = K.easeOutExpo(K.clamp((t - 8.00) / 0.40, 0, 1)) * (1 - K.clamp((t - 14.80) / 0.42, 0, 1));
        K.drawEpistemicTag(ctx, 56, 46, "BOSPHORUS THEATER · 41°01'N 28°58'E", t < 10.92 ? 'ANATOLIAN FRONTIER BASELINE' : 'ENCIRCLEMENT CORRIDOR', {
          alpha: tag2A,
        });
      }

      // v2 Smoked-Glass Tactical Wing Bezels Slam synced right into the breath before "Mehmed" (15.02 - 17.56s)
      if (t >= 15.02 && t < 17.62) {
        const duelIn = K.clamp((t - 15.02) / 0.42, 0, 1);
        const duelOut = 1 - K.easeInOutCubic(K.clamp((t - 17.24) / 0.38, 0, 1));
        const duelP = duelIn * duelOut;
        const countP = K.clamp((t - 15.10) / 0.88, 0, 1);

        ctx.save();
        ctx.translate(shake.dx * 0.55, shake.dy * 0.55);
        K.drawDuelOverlay(ctx, W, H, {
          accentColor: K.PALETTE.imperialCrimson,
          roleLabel: 'OTTOMAN SIEGE COMMAND',
          emblem: 'crescent',
          emblemBg: '#8E1B28',
          commanderId: 'mehmed2',
          name: 'Sultan Mehmed II',
          subtitle: 'Anatolian & Rumelian Field Army',
          troops: '≈ 60 000 – 80 000',
          countMin: 60000,
          countMax: 80000,
          sourceNote: '[EST. · MODERN SCHOLARLY RANGE]',
        }, {
          accentColor: K.PALETTE.dynasticViolet,
          roleLabel: 'IMPERIAL GARRISON',
          emblem: 'cross-byz',
          emblemBg: '#6B2480',
          commanderId: 'constantine11',
          name: 'Constantine XI',
          subtitle: 'Byzantine & Genoese Defenders',
          troops: '≈ 7 000 – 8 000',
          countMin: 7000,
          countMax: 8000,
          sourceNote: '[EST. · CHRONICLE / MODERN CONSENSUS]',
        }, duelP, {
          time: t,
          countProgress: countP,
          showForceBar: true,
          leftRatio: 0.90,
          ratioLabel: 'FORCE RATIO · ≈ 10 : 1 NUMERICAL ADVANTAGE',
        });

        if (t >= 15.12 && t < 15.78) {
          K.drawShockwaveBurst(ctx, W * 0.5, 474, (t - 15.12) / 0.62, 190, '#FFF3B0');
        }
        ctx.restore();
      }
    }

    // 3. Beat 4: Elevated 2.5D Tactical Diorama Dive + Artillery Barrage + 70-Ship Convoy + Breach Climax (17.72 - 25.00s)
    if (t >= 17.72) {
      const enter4 = K.easeOutExpo(K.clamp((t - 17.72) / 0.56, 0, 1));
      renderBeat4Tactical(layerA.ctx, t);

      let zoom4 = 1.06, panX4 = 0, panY4 = 0, rot4 = 0;
      if (t < 18.35) {
        const k = K.easeOutExpo((t - 17.72) / 0.63);
        zoom4 = K.lerp(1.55, 1.08, k);
        panX4 = K.lerp(-80, -45, k);
        panY4 = K.lerp(-40, 10, k);
      } else if (t < 21.05) {
        const k = K.easeInOutCubic((t - 18.35) / 2.70);
        zoom4 = K.lerp(1.08, 1.18, k);
        panX4 = K.lerp(-45, 52, k);
        panY4 = K.lerp(10, 34, k);
        rot4 = K.lerp(0, -0.008, k);
      } else {
        const k = K.easeOutExpo((t - 21.05) / 3.95);
        zoom4 = K.lerp(1.18, 1.28, k);
        panX4 = K.lerp(52, 82, k);
        panY4 = K.lerp(34, -24, k);
        rot4 = K.lerp(-0.008, 0.005, k);
      }

      drawWithCamera(ctx, layerA.canvas, zoom4, panX4 + shake.dx, panY4 + shake.dy, rot4 + shake.rot, enter4);

      K.drawEpistemicTag(ctx, W - 56, 46, '2.5D TACTICAL DIORAMA · CONTOUR 20M', 'GOLDEN HORN BYPASS', {
        align: 'right',
        alpha: enter4,
      });
    }

    const label = computeChronometerLabel(t);
    if (chronoTextEl.textContent !== label) {
      chronoTextEl.textContent = label;
    }

    let chronoPulse = 0;
    [0.08, 7.95, 15.36, 17.90, 21.94].forEach((pt) => {
      const dt = t - pt;
      if (dt >= 0 && dt < 0.45) {
        chronoPulse = Math.max(chronoPulse, Math.sin((dt / 0.45) * Math.PI));
      }
    });
    const cScale = 1.0 + 0.09 * chronoPulse;
    chronoTextEl.style.transform = `translateX(-50%) scale(${cScale.toFixed(3)})`;
    chronoTextEl.style.borderColor = chronoPulse > 0.15
      ? `rgba(232, 185, 58, ${(0.56 + 0.44 * chronoPulse).toFixed(2)})`
      : 'rgba(232, 185, 58, 0.56)';

    const locProgress = K.easeOutExpo(K.clamp((t - 17.95) / 0.50, 0, 1));
    locatorWrapEl.style.opacity = locProgress.toFixed(3);
    locatorWrapEl.style.transform = `translate3d(${((1 - locProgress) * -32).toFixed(1)}px, 0px, 0px)`;
  }

  return { renderAt };
}
