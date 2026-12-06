/**
 * Lines of Power — Dramatic War-Room Motion Preview Controller (pilot.js v2)
 * Zero-static, seek-deterministic (`renderAt(t)`) choreography synchronized to
 * George (`eleven_v4`), orchestral D-minor siege score, and 28 war-room SFX cues.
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

  const baseMacro = K.getBaseMapCanvas('pilot_macro_v2', W, H, G.ottoman_macro, BBOX_MACRO, 'strategic');
  const baseTheater = K.getBaseMapCanvas('pilot_theater_v2', W, H, G.aegean_anatolia, BBOX_THEATER, 'strategic');
  const baseTactical = K.getBaseMapCanvas('pilot_tactical_v2', W, H, G.golden_horn_1453, BBOX_TACTICAL, 'tactical');

  // Pre-bake full 1683 crimson territory layer so radial surge/collapse is blazingly fast & crisp
  const macroEmpireLayer = makeLayer();
  K.drawTerritories(macroEmpireLayer.ctx, G.ottoman_macro, baseMacro.proj, [
    { coords: S.POLITIES.ottoman1683, color: K.PALETTE.imperialCrimson, washOpacity: 0.80, borderWidth: 2.5 },
  ], W, H);

  const theaterEmpire1683Layer = makeLayer();
  K.drawTerritories(theaterEmpire1683Layer.ctx, G.aegean_anatolia, baseTheater.proj, [
    { coords: S.POLITIES.ottoman1683, color: K.PALETTE.imperialCrimson, washOpacity: 0.76, borderWidth: 2.2 },
  ], W, H);

  // Render static locator mini-map offscreen once for Beat 4 `data-board-chrome`
  {
    const lw = 280, lh = 168;
    const lCanvas = document.createElement('canvas');
    lCanvas.width = lw;
    lCanvas.height = lh;
    const lctx = lCanvas.getContext('2d');
    const mini = K.getBaseMapCanvas('pilot_locator_v2', lw, lh, G.aegean_anatolia, BBOX_LOCATOR_REGION, 'strategic');
    lctx.drawImage(mini.canvas, 0, 0);
    K.drawTerritories(lctx, G.aegean_anatolia, mini.proj, [
      { coords: S.POLITIES.ottoman1451_anatolia, color: K.PALETTE.imperialCrimson, washOpacity: 0.72, borderWidth: 1.4 },
      { coords: S.POLITIES.ottoman1451_balkans, color: K.PALETTE.imperialCrimson, washOpacity: 0.72, borderWidth: 1.4 },
    ], lw, lh);
    const [p0x, p0y] = mini.proj.project(BBOX_TACTICAL[0], BBOX_TACTICAL[3]);
    const [p1x, p1y] = mini.proj.project(BBOX_TACTICAL[2], BBOX_TACTICAL[1]);
    const bw = Math.max(16, p1x - p0x);
    const bh = Math.max(12, p1y - p0y);
    lctx.strokeStyle = K.PALETTE.chronoGold;
    lctx.lineWidth = 2.6;
    lctx.strokeRect(p0x - bw * 0.35, p0y - bh * 0.35, bw * 1.7, bh * 1.7);
    locatorWrapEl.style.backgroundImage = `url("${lCanvas.toDataURL('image/png')}")`;
    locatorWrapEl.style.backgroundSize = 'cover';
  }

  // Deterministic damped war-table impact shake synced to SFX hits in mix.py
  const SHAKE_IMPACTS = [
    [0.06, 8.5],
    [3.05, 5.5],
    [4.74, 5.5],
    [8.52, 6.5],
    [12.02, 6.5],
    [16.40, 9.0],
    [16.52, 6.5],
    [19.16, 7.0],
    [20.62, 4.5],
    [22.22, 4.5],
    [23.34, 10.0],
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

  // Beat 1: 0.00 - 8.10s — Dynamic 3-Continent Surge + Whip-Pan Vienna -> Persian Gulf
  function renderBeat1Macro(targetCtx, t) {
    const p = baseMacro.proj;
    targetCtx.clearRect(0, 0, W, H);
    targetCtx.drawImage(baseMacro.canvas, 0, 0);
    K.drawSeaCurrents(targetCtx, W, H, t, 0.17);

    // Frame 0 already shows large core Ottoman heartland (radius 390px), surging to full 3-continent empire by 2.4s!
    const [cx, cy] = p.project(28.97, 41.01);
    const surgeP = K.easeOutExpo(K.clamp(t / 2.35, 0, 1));
    const surgeRadius = K.lerp(390, 1520, surgeP);
    drawRadialMaskedLayer(targetCtx, macroEmpireLayer.canvas, cx, cy, surgeRadius, '#FFD269');

    K.applyRadialVignette(targetCtx, W, H, 0.38);

    // Opening shockwave on 1683 war-drum hit (0.06s)
    if (t >= 0.05 && t < 0.95) {
      K.drawShockwaveBurst(targetCtx, cx, cy, (t - 0.05) / 0.85, 220, K.PALETTE.chronoGold);
    }

    // Early expansion vectors (Balkans + North Africa) racing outward during 0.15 - 3.0s
    const earlyVec = K.easeOutExpo(K.clamp((t - 0.12) / 1.85, 0, 1));
    K.drawCampaignArrow(targetCtx, p, [
      [28.97, 41.01], [23.5, 43.2], [19.0, 45.8], [16.6, 47.9],
    ], earlyVec, { color: '#F4F5F7', width: 10 });
    K.drawCampaignArrow(targetCtx, p, [
      [31.2, 31.2], [22.0, 31.8], [12.5, 33.5], [4.5, 35.8],
    ], K.easeOutExpo(K.clamp((t - 0.45) / 1.9, 0, 1)), { color: '#F4F5F7', width: 9 });

    K.drawWaterLabel(targetCtx, W * 0.31, H * 0.68, 'MEDITERRANEAN SEA', 23, 0.04);
    K.drawWaterLabel(targetCtx, W * 0.60, H * 0.32, 'BLACK SEA', 20, -0.04);
    K.drawWaterLabel(targetCtx, W * 0.64, H * 0.85, 'RED SEA', 19, 0.96);

    const [ox, oy] = p.project(27.8, 36.6);
    const titleScale = K.springSnap(K.clamp((t - 1.85) / 0.65, 0, 1), 0.78, 14);
    if (t >= 0.0) {
      const baseAlpha = t < 1.85 ? 0.82 : 1.0;
      targetCtx.save();
      targetCtx.translate(ox, oy);
      const sc = t < 1.85 ? 1.0 : (0.92 + 0.08 * titleScale);
      targetCtx.scale(sc, sc);
      K.drawPolityLabel(targetCtx, 0, 0, 'OTTOMAN EMPIRE', 38, baseAlpha);
      targetCtx.restore();
    }

    K.drawDiamondEmblem(targetCtx, cx, cy, 25, 'crescent', '#8E1B28', null);

    // "locked three continents" (3.04 - 4.48s): Golden geopolitical triangulation + shockwaves!
    if (t >= 2.98) {
      const [ex, ey] = p.project(22.4, 44.3);
      const [ax, ay] = p.project(36.2, 32.8);
      const [fx, fy] = p.project(17.8, 29.8);
      const triP = K.easeOutExpo(K.clamp((t - 3.02) / 0.85, 0, 1));

      targetCtx.save();
      targetCtx.strokeStyle = 'rgba(236, 193, 56, 0.48)';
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
        [ex, ey, 'EUROPE', 3.02],
        [ax, ay, 'ASIA', 3.28],
        [fx, fy, 'AFRICA', 3.54],
      ].forEach(([lx, ly, name, t0]) => {
        if (t >= t0) {
          const dt = t - t0;
          K.drawShockwaveBurst(targetCtx, lx, ly, dt / 0.65, 85, K.PALETTE.chronoGold);
          K.drawPolityLabel(targetCtx, lx, ly, name, 23, K.easeOutExpo(K.clamp(dt / 0.35, 0, 1)));
        }
      });
    }

    // "from Vienna" (4.72s+)
    if (t >= 4.68) {
      const dt = t - 4.68;
      const vProg = K.easeOutExpo(K.clamp(dt / 0.42, 0, 1));
      const [vx, vy] = p.project(16.37, 48.21);
      K.drawShockwaveBurst(targetCtx, vx, vy, dt / 0.72, 115, '#FF5252');
      K.drawTargetRings(targetCtx, vx, vy, vProg, dt * 1.4, K.PALETTE.chronoGold);
      K.drawCityPin(targetCtx, vx, vy, 'VIENNA · 1683', {
        align: 'right',
        darkPill: true,
        alpha: vProg,
      });
    }

    // "to the Persian Gulf" (5.38s+)
    if (t >= 5.32) {
      const gProg = K.easeInOutCubic(K.clamp((t - 5.32) / 1.15, 0, 1));
      K.drawCampaignArrow(targetCtx, p, [
        [29.4, 40.9], [36.8, 39.8], [42.8, 36.8], [46.6, 33.0], [48.5, 29.95],
      ], gProg, { color: K.PALETTE.chronoGold, width: 14 });

      if (t >= 6.02) {
        const dt = t - 6.02;
        const pAlpha = K.easeOutExpo(K.clamp(dt / 0.42, 0, 1));
        const [gx, gy] = p.project(48.6, 29.9);
        K.drawShockwaveBurst(targetCtx, gx, gy, dt / 0.75, 115, K.PALETTE.chronoGold);
        K.drawTargetRings(targetCtx, gx, gy, pAlpha, dt * 1.4, K.PALETTE.chronoGold);
        K.drawCityPin(targetCtx, gx, gy, 'PERSIAN GULF', {
          align: 'left',
          darkPill: true,
          alpha: pAlpha,
        });
      }
    }

    K.drawWarRoomAtmosphere(targetCtx, W, H, t, 0.55);
  }

  // Beat 2 & 3: 7.28 - 19.45s — Time-Collapse Rewind to 1299 -> Multi-Pincer Gallipoli -> 1453 Duel Slam
  function renderBeat2And3Theater(targetCtx, t) {
    const p = baseTheater.proj;
    targetCtx.clearRect(0, 0, W, H);
    targetCtx.drawImage(baseTheater.canvas, 0, 0);
    K.drawSeaCurrents(targetCtx, W, H, t, 0.18);

    const [sx, sy] = p.project(29.95, 40.02); // Söğüt / Osman 1299 center
    const [bx, by] = p.project(28.97, 41.01); // Constantinople

    // 7.28..8.52s: Physical implosion of 1683 empire radially inward onto Söğüt!
    if (t < 8.55) {
      const collapseP = K.easeInOutCubic(K.clamp((t - 7.30) / 1.22, 0, 1));
      const colRadius = K.lerp(1380, 58, collapseP);
      drawRadialMaskedLayer(targetCtx, theaterEmpire1683Layer.canvas, sx, sy, colRadius, '#FFF3B0');
    }

    // 14.50..16.25s: Rapid European & Anatolian encirclement washes
    const europeExpandAlpha = K.easeOutExpo(K.clamp((t - 14.65) / 1.45, 0, 1));
    const territories = [];
    if (europeExpandAlpha > 0.02) {
      territories.push(
        { coords: S.POLITIES.ottoman1451_anatolia, color: K.PALETTE.imperialCrimson, washOpacity: 0.78, alpha: europeExpandAlpha },
        { coords: S.POLITIES.ottoman1451_balkans, color: K.PALETTE.imperialCrimson, washOpacity: 0.78, alpha: europeExpandAlpha }
      );
    }
    territories.push(
      { coords: S.POLITIES.ottoman1299, color: K.PALETTE.imperialCrimson, washOpacity: 0.90, borderWidth: 2.8, alpha: 1.0 },
      { coords: S.POLITIES.byzantine1453, color: K.PALETTE.dynasticViolet, washOpacity: 0.88, borderWidth: 2.6, alpha: K.clamp((t - 7.7) / 0.65, 0, 1) },
      { coords: S.POLITIES.byzantineMorea, color: K.PALETTE.dynasticViolet, washOpacity: 0.78, alpha: K.clamp((t - 8.1) / 0.65, 0, 1) }
    );

    K.drawTerritories(targetCtx, G.aegean_anatolia, p, territories, W, H);
    K.applyRadialVignette(targetCtx, W, H, 0.38);

    K.drawWaterLabel(targetCtx, W * 0.34, H * 0.66, 'AEGEAN SEA', 22, -0.08);
    K.drawWaterLabel(targetCtx, W * 0.69, H * 0.18, 'BLACK SEA', 21, 0.04);

    // 8.52s war-drum lock shockwave on 1299 border state!
    if (t >= 8.50 && t < 9.35) {
      K.drawShockwaveBurst(targetCtx, sx, sy, (t - 8.50) / 0.80, 150, K.PALETTE.chronoGold);
    }

    // "one tiny border state" (9.45 - 14.95s): Rotating tactical reticle + OSMAN · 1299
    if (t >= 9.45 && t < 15.05) {
      const fadeIn = K.easeOutExpo(K.clamp((t - 9.45) / 0.45, 0, 1));
      const fadeOut = 1 - K.clamp((t - 14.42) / 0.55, 0, 1);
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

      K.drawTargetRings(targetCtx, sx, sy, a, (t - 9.45) * 1.25, K.PALETTE.chronoGold);
      if (a > 0.2) {
        targetCtx.save();
        targetCtx.globalAlpha = a;
        K.drawDiamondEmblem(targetCtx, sx, sy - 42, 23, 'crescent', '#8E1B28', 'OSMAN · 1299', 'right');
        targetCtx.restore();
      }
    }

    // "beside unbreakable Constantinople" (11.95s+): Triple fortress shield arcs + shockwave slam!
    if (t >= 11.95) {
      const dt = t - 11.95;
      const cAppear = K.easeOutExpo(K.clamp(dt / 0.45, 0, 1));
      const cardDim = 1 - K.clamp((t - 16.35) / 0.4, 0, 1);
      K.drawShockwaveBurst(targetCtx, bx, by, dt / 0.78, 160, '#B87CFF');

      // Rotating Byzantine triple-wall defensive arcs (11.95..16.5s)
      if (cardDim > 0.05) {
        targetCtx.save();
        targetCtx.globalAlpha = cAppear * cardDim * 0.9;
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

        K.drawCityPin(targetCtx, bx, by, 'CONSTANTINOPLE', {
          align: 'left',
          accent: K.PALETTE.dynasticViolet,
          alpha: cAppear * cardDim,
        });
      }
    }

    // "By crossing into Europe first" (14.45 - 16.5s): 3 coordinated encirclement pincers!
    if (t >= 14.44) {
      const routeFade = 1 - 0.65 * K.clamp((t - 16.42) / 0.45, 0, 1);
      targetCtx.save();
      targetCtx.globalAlpha = routeFade;

      // 1. Primary Gallipoli -> Balkans sweep
      const p1 = K.easeOutExpo(K.clamp((t - 14.44) / 1.35, 0, 1));
      K.drawCampaignArrow(targetCtx, p, [
        [29.75, 40.05], [27.6, 40.25], [26.65, 40.42], [26.1, 41.65], [23.2, 42.65],
      ], p1, { color: K.PALETTE.chronoGold, width: 14 });

      // 2. Western Thracian pincer clamping Constantinople's land walls
      if (t >= 15.15) {
        const p2 = K.easeOutExpo(K.clamp((t - 15.15) / 0.95, 0, 1));
        K.drawCampaignArrow(targetCtx, p, [
          [26.1, 41.65], [27.5, 41.38], [28.74, 41.06],
        ], p2, { color: '#F4F5F7', width: 11 });
      }

      // 3. Eastern Anatolian pincer closing Bosphorus shore
      if (t >= 15.38) {
        const p3 = K.easeOutExpo(K.clamp((t - 15.38) / 0.90, 0, 1));
        K.drawCampaignArrow(targetCtx, p, [
          [30.15, 40.25], [29.65, 40.78], [29.14, 41.03],
        ], p3, { color: '#FF6B5B', width: 11 });
      }
      targetCtx.restore();
    }

    K.drawWarRoomAtmosphere(targetCtx, W, H, t, t >= 14.4 ? 0.95 : 0.45);
  }

  // Beat 4: 18.85 - 25.00s — Tactical Satellite Dive + Artillery Barrage + 70-Ship Overland Convoy!
  const SIEGE_VOLLEYS = [
    { start: 19.94, from: [28.920, 41.008], to: [28.929, 41.010] },
    { start: 20.12, from: [28.922, 41.028], to: [28.934, 41.026] },
    { start: 21.54, from: [28.921, 41.018], to: [28.932, 41.019] },
    { start: 21.72, from: [28.925, 41.035], to: [28.937, 41.034] },
    { start: 23.00, from: [28.922, 41.014], to: [28.931, 41.015] },
    { start: 23.08, from: [28.958, 41.030], to: [28.957, 41.016] },
  ];

  function renderBeat4Tactical(targetCtx, t) {
    const chainBlock = K.clamp((t - 18.96) / 0.36, 0, 1);
    const portageProgress = K.easeInOutCubic(K.clamp((t - 19.32) / 2.95, 0, 1));
    const pulsePhase = (t - 18.85) * 1.45;

    targetCtx.clearRect(0, 0, W, H);
    S.renderStudyGoldenHorn(targetCtx.canvas, {
      chainBlock,
      slam: true,
      portageProgress,
      animateCount: true,
      pulsePhase,
      time: t,
      skipChrome: true,
    });

    K.drawSeaCurrents(targetCtx, W, H, t, 0.14);
    K.drawArtilleryBarrage(targetCtx, baseTactical.proj, SIEGE_VOLLEYS, t);

    // Multi-prong naval + land assault on Constantinople ("to take the city", 22.35s+)
    if (t >= 22.30) {
      const p = baseTactical.proj;
      const a1 = K.easeOutExpo(K.clamp((t - 22.30) / 0.85, 0, 1));
      const a2 = K.easeOutExpo(K.clamp((t - 22.48) / 0.85, 0, 1));
      const a3 = K.easeOutExpo(K.clamp((t - 22.62) / 0.85, 0, 1));

      // Golden Horn sea-wall landing vectors
      K.drawCampaignArrow(targetCtx, p, [
        [28.958, 41.030], [28.955, 41.022], [28.954, 41.015],
      ], a1, { color: '#FFFFFF', width: 12, headLength: 28, headWidth: 18 });
      K.drawCampaignArrow(targetCtx, p, [
        [28.966, 41.026], [28.965, 41.020], [28.965, 41.014],
      ], a2, { color: '#FFFFFF', width: 11, headLength: 26, headWidth: 17 });
      // Western Theodosian land-wall breach vector
      K.drawCampaignArrow(targetCtx, p, [
        [28.921, 41.020], [28.933, 41.019], [28.946, 41.017],
      ], a3, { color: K.PALETTE.imperialCrimson, width: 13, headLength: 28, headWidth: 18 });

      // 23.34s Climax Breach Shockwave + Crimson Conquest Pulse over Constantinople!
      if (t >= 23.32) {
        const dt = t - 23.32;
        const [kx, ky] = p.project(28.958, 41.014);
        K.drawShockwaveBurst(targetCtx, kx, ky, dt / 0.95, 240, K.PALETTE.chronoGold);
        K.drawShockwaveBurst(targetCtx, kx, ky, (dt - 0.12) / 0.95, 165, '#FF5252');
      }
    }

    K.drawWarRoomAtmosphere(targetCtx, W, H, t, 1.15);
  }

  function computeChronometerLabel(t) {
    if (t < 7.32) return '1683';
    if (t < 8.52) {
      const k = K.easeInOutCubic(K.clamp((t - 7.32) / 1.20, 0, 1));
      return String(Math.round(K.lerp(1683, 1299, k)));
    }
    if (t < 14.48) return '1299';
    if (t < 15.48) {
      const k = K.easeOutExpo(K.clamp((t - 14.48) / 0.85, 0, 1));
      return String(Math.round(K.lerp(1299, 1354, k)));
    }
    if (t < 16.38) {
      const k = K.easeOutExpo(K.clamp((t - 15.48) / 0.78, 0, 1));
      return String(Math.round(K.lerp(1354, 1453, k)));
    }
    if (t < 19.00) return '1453';
    return '22 APR 1453';
  }

  function renderAt(rawTime) {
    const t = K.clamp(Number.isFinite(rawTime) ? rawTime : 0, 0, 25.0);
    const shake = computeShake(t);

    ctx.fillStyle = K.PALETTE.ocean;
    ctx.fillRect(0, 0, W, H);

    // 1. Beat 1: Dynamic pull-back -> Whip-Pan NW to Vienna -> Sweep SE to Persian Gulf -> Dive into Anatolia!
    if (t < 8.05) {
      renderBeat1Macro(layerA.ctx, t);
      let zoom1 = 1.04, panX1 = 0, panY1 = 16, rot1 = 0;

      if (t < 2.85) {
        // Pull back from 1.24x heartland as empire surges across 3 continents
        const k = K.easeOutExpo(t / 2.85);
        zoom1 = K.lerp(1.24, 1.03, k);
        panX1 = K.lerp(-35, 0, k);
        panY1 = K.lerp(-18, 22, k);
      } else if (t < 4.55) {
        // Slow dramatic glide across 3-continent triangle
        const k = (t - 2.85) / 1.70;
        zoom1 = K.lerp(1.03, 1.07, k);
        panX1 = K.lerp(0, 20, k);
        panY1 = K.lerp(22, 32, k);
      } else if (t < 5.42) {
        // Kinetic whip-zoom NW onto VIENNA · 1683!
        const k = K.easeOutExpo((t - 4.55) / 0.87);
        zoom1 = K.lerp(1.07, 1.24, k);
        panX1 = K.lerp(20, 195, k);
        panY1 = K.lerp(32, 175, k);
        rot1 = K.lerp(0, -0.012, k);
      } else if (t < 7.28) {
        // Sweeping camera chase SE along gold spline to PERSIAN GULF!
        const k = K.easeInOutCubic((t - 5.42) / 1.86);
        zoom1 = K.lerp(1.24, 1.15, k);
        panX1 = K.lerp(195, -185, k);
        panY1 = K.lerp(175, -36, k);
        rot1 = K.lerp(-0.012, 0.010, k);
      } else {
        // Dive into Anatolia for Beat 2 transition (7.28 .. 8.05s)
        const k = K.easeInOutCubic((t - 7.28) / 0.77);
        zoom1 = K.lerp(1.15, 1.95, k);
        panX1 = K.lerp(-185, -40, k);
        panY1 = K.lerp(-36, 30, k);
      }

      drawWithCamera(ctx, layerA.canvas, zoom1, panX1 + shake.dx, panY1 + shake.dy, rot1 + shake.rot, 1.0);
    }

    // 2. Beat 2 & 3: Time-Collapse Rewind -> Tight 1299 Reticle -> Constantinople Walls -> Gallipoli Pincers -> Duel Slam!
    if (t >= 7.28 && t < 19.42) {
      const enter2 = t < 8.05 ? K.easeInOutCubic((t - 7.28) / 0.77) : 1.0;
      renderBeat2And3Theater(layerB.ctx, t);

      let zoom2 = 1.05, panX2 = 0, panY2 = 0, rot2 = 0;
      if (t < 9.40) {
        // Settle from wide theater into Bithynia as 1683 collapses to 1299
        const k = K.easeOutExpo(K.clamp((t - 7.28) / 2.12, 0, 1));
        zoom2 = K.lerp(0.94, 1.24, k);
        panX2 = K.lerp(10, -110, k);
        panY2 = K.lerp(0, -18, k);
      } else if (t < 11.85) {
        // Tight dramatic push on tiny OSMAN · 1299 border state
        const k = K.easeInOutCubic((t - 9.40) / 2.45);
        zoom2 = K.lerp(1.24, 1.32, k);
        panX2 = K.lerp(-110, -125, k);
        panY2 = K.lerp(-18, -24, k);
      } else if (t < 14.44) {
        // Whip-pan NW to unbreakable CONSTANTINOPLE triple walls!
        const k = K.easeOutExpo(K.clamp((t - 11.85) / 0.95, 0, 1));
        const drift = K.clamp((t - 12.80) / 1.64, 0, 1) * 0.05;
        zoom2 = K.lerp(1.32, 1.36, k) + drift;
        panX2 = K.lerp(-125, -24, k);
        panY2 = K.lerp(-24, 58, k);
        rot2 = K.lerp(0, -0.010, k);
      } else if (t < 16.38) {
        // Pull wide across Balkans + Anatolia as 3 encirclement pincers surround the city!
        const k = K.easeOutExpo((t - 14.44) / 1.94);
        zoom2 = K.lerp(1.41, 1.05, k);
        panX2 = K.lerp(-24, 35, k);
        panY2 = K.lerp(58, 12, k);
        rot2 = K.lerp(-0.010, 0.006, k);
      } else if (t < 18.82) {
        // Slow ominous push behind the Twin Commander Duel Cards
        const k = (t - 16.38) / 2.44;
        zoom2 = K.lerp(1.05, 1.14, k);
        panX2 = K.lerp(35, 0, k);
        panY2 = K.lerp(12, 24, k);
      } else {
        // Satellite zoom-dive straight into Constantinople (18.82 .. 19.42s)!
        const k = K.easeInOutCubic((t - 18.82) / 0.60);
        zoom2 = K.lerp(1.14, 2.35, k);
        panX2 = K.lerp(0, -28, k);
        panY2 = K.lerp(24, 65, k);
      }

      drawWithCamera(ctx, layerB.canvas, zoom2, panX2 + shake.dx, panY2 + shake.dy, rot2 + shake.rot, enter2);

      // Twin Commander Duel Cards Slam + Scimitar Clash + Live Troop Count-up + 10:1 Power Bar!
      if (t >= 16.38 && t < 19.05) {
        const duelIn = K.clamp((t - 16.38) / 0.44, 0, 1);
        const duelOut = 1 - K.easeInOutCubic(K.clamp((t - 18.68) / 0.37, 0, 1));
        const duelP = duelIn * duelOut;
        const countP = K.clamp((t - 16.46) / 0.88, 0, 1);

        ctx.save();
        ctx.translate(shake.dx * 0.65, shake.dy * 0.65);
        K.drawDuelOverlay(ctx, W, H, {
          topColor: '#781722',
          midColor: '#2B1014',
          emblem: 'crescent',
          emblemBg: '#8E1B28',
          commanderId: 'mehmed2',
          name: 'Mehmed II',
          troops: '≈ 60 000 – 80 000',
          countMin: 60000,
          countMax: 80000,
        }, {
          topColor: '#5B1E6E',
          midColor: '#22112B',
          emblem: 'cross-byz',
          emblemBg: '#6B2480',
          commanderId: 'constantine11',
          name: 'Constantine XI',
          troops: '≈ 7 000 – 8 000',
          countMin: 7000,
          countMax: 8000,
        }, duelP, {
          time: t,
          countProgress: countP,
          showForceBar: true,
          leftRatio: 0.90,
          ratioLabel: 'OTTOMAN SIEGE FORCE · ≈ 10 : 1 NUMERICAL ADVANTAGE',
        });

        // Impact flash burst right as scimitars clash at 16.52s
        if (t >= 16.50 && t < 17.15) {
          K.drawShockwaveBurst(ctx, W * 0.5, 448, (t - 16.50) / 0.62, 190, '#FFF3B0');
        }
        ctx.restore();
      }
    }

    // 3. Beat 4: High-Velocity Satellite Dive onto Golden Horn + Ship Convoy Chase + Breach Climax!
    if (t >= 18.82) {
      const enter4 = K.easeOutExpo(K.clamp((t - 18.82) / 0.58, 0, 1));
      renderBeat4Tactical(layerA.ctx, t);

      let zoom4 = 1.06, panX4 = 0, panY4 = 0, rot4 = 0;
      if (t < 19.45) {
        // Dive in from 1.55x -> 1.08x onto Golden Horn chain mouth
        const k = K.easeOutExpo((t - 18.82) / 0.63);
        zoom4 = K.lerp(1.55, 1.08, k);
        panX4 = K.lerp(-80, -45, k);
        panY4 = K.lerp(-40, 10, k);
      } else if (t < 22.35) {
        // Dynamic tracking shot following the 70 warships over Galata Ridge into Golden Horn!
        const k = K.easeInOutCubic((t - 19.45) / 2.90);
        zoom4 = K.lerp(1.08, 1.18, k);
        panX4 = K.lerp(-45, 52, k);
        panY4 = K.lerp(10, 34, k);
        rot4 = K.lerp(0, -0.008, k);
      } else {
        // Dramatic climax push onto breached CONSTANTINOPLE peninsula!
        const k = K.easeOutExpo((t - 22.35) / 2.65);
        zoom4 = K.lerp(1.18, 1.26, k);
        panX4 = K.lerp(52, 78, k);
        panY4 = K.lerp(34, -22, k);
        rot4 = K.lerp(-0.008, 0.004, k);
      }

      drawWithCamera(ctx, layerA.canvas, zoom4, panX4 + shake.dx, panY4 + shake.dy, rot4 + shake.rot, enter4);
    }

    // Update persistent DOM chronometer pill (`data-board-chrome="true"`) + kinetic era-jump pulse!
    const label = computeChronometerLabel(t);
    if (chronoTextEl.textContent !== label) {
      chronoTextEl.textContent = label;
    }

    let chronoPulse = 0;
    [0.08, 8.52, 16.40, 19.02, 23.34].forEach((pt) => {
      const dt = t - pt;
      if (dt >= 0 && dt < 0.45) {
        chronoPulse = Math.max(chronoPulse, Math.sin((dt / 0.45) * Math.PI));
      }
    });
    const cScale = 1.0 + 0.09 * chronoPulse;
    chronoTextEl.style.transform = `translateX(-50%) scale(${cScale.toFixed(3)})`;
    chronoTextEl.style.borderColor = chronoPulse > 0.15
      ? `rgba(236, 193, 56, ${(0.35 + 0.65 * chronoPulse).toFixed(2)})`
      : 'rgba(240, 242, 245, 0.26)';

    // Update tactical locator mini-map DOM card (`data-board-chrome="true"`)
    const locProgress = K.easeOutExpo(K.clamp((t - 19.05) / 0.50, 0, 1));
    locatorWrapEl.style.opacity = locProgress.toFixed(3);
    locatorWrapEl.style.transform = `translate3d(${((1 - locProgress) * -32).toFixed(1)}px, 0px, 0px)`;
  }

  return { renderAt };
}
