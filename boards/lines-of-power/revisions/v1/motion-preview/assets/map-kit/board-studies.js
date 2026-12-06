/**
 * Reusable scene studies for Lines of Power style-board.html and motion-preview.
 * Uses window.GeoTheaters and window.CartographyKit deterministically.
 */
(function (global) {
  'use strict';

  const K = global.CartographyKit;
  const G = global.GeoTheaters;

  // Organic historical polygon contours (clipped automatically to 1:10m Natural Earth land)
  const POLITIES = {
    ottoman1683: [
      [11.5, 32.4], [18.0, 30.8], [25.5, 31.0], [31.5, 30.2], [34.8, 27.2], [39.2, 21.5],
      [44.5, 25.0], [48.6, 29.9], [48.2, 34.5], [46.8, 38.6], [43.5, 41.8], [39.5, 45.2],
      [36.2, 47.2], [31.2, 48.6], [26.8, 48.8], [22.0, 48.3], [17.8, 47.9], [16.3, 46.2],
      [15.4, 44.4], [18.8, 42.1], [20.5, 36.2], [11.2, 37.3], [3.0, 36.9], [2.8, 33.4],
    ],
    ottoman1299: [
      [28.85, 39.55], [29.65, 39.38], [30.55, 39.52], [30.95, 39.95],
      [30.78, 40.55], [29.95, 40.68], [29.25, 40.52], [28.78, 40.08],
    ],
    ottoman1451_anatolia: [
      [26.0, 38.2], [27.2, 37.1], [29.4, 36.6], [31.2, 37.3], [32.6, 37.9],
      [33.8, 38.6], [35.1, 39.4], [36.2, 40.3], [36.6, 41.3], [34.5, 42.1],
      [31.5, 41.8], [29.18, 41.18], [26.1, 40.1],
    ],
    ottoman1451_balkans: [
      [19.6, 39.6], [21.2, 38.7], [23.6, 38.4], [26.5, 40.4], [28.62, 41.38],
      [28.1, 42.8], [28.7, 43.9], [26.4, 44.1], [23.8, 43.9], [21.4, 44.3],
      [20.1, 43.2], [19.8, 41.4],
    ],
    byzantine1453: [
      [28.68, 40.94], [29.01, 40.97], [29.01, 41.21], [28.65, 41.17],
    ],
    byzantineMorea: [
      [21.2, 36.3], [23.3, 36.3], [23.2, 38.1], [21.3, 38.1],
    ],
    carthage218: [
      [-9.2, 35.8], [-1.0, 35.8], [0.6, 40.7], [-2.5, 40.9], [-5.8, 40.2], [-9.2, 38.2],
    ],
    carthageAfrica: [
      [-6.5, 33.0], [11.6, 32.2], [11.4, 37.5], [4.0, 37.2], [-6.5, 36.4],
    ],
    rome218: [
      [9.4, 44.5], [12.8, 44.2], [16.4, 41.8], [18.6, 40.1], [15.6, 36.6],
      [12.2, 37.5], [8.4, 39.2], [10.0, 42.2],
    ],
    malacca1511: [
      [99.6, 0.2], [104.8, 1.1], [104.4, 5.7], [100.1, 6.3], [98.2, 3.9], [101.6, -1.1],
    ],
    javaPorts1511: [
      [105.5, -5.8], [114.6, -6.6], [114.6, -8.8], [105.5, -8.1],
    ],
    spiceIslands: [
      [126.5, -4.8], [129.8, -4.8], [129.8, 2.2], [126.5, 2.2],
    ],
  };

  // Study A: 1511 Strait of Malacca Bottleneck & Maritime Spice Web (1920x1080)
  function renderStudyMalacca(canvas) {
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext('2d');
    const bbox = [94.2, -9.8, 130.5, 8.4];
    const base = K.getBaseMapCanvas('studyA_v2', W, H, G.malacca_spice, bbox, 'strategic');
    ctx.drawImage(base.canvas, 0, 0);

    K.drawTerritories(ctx, G.malacca_spice, base.proj, [
      { coords: POLITIES.malacca1511, color: K.PALETTE.steppeTeal, washOpacity: 0.76 },
      { coords: POLITIES.javaPorts1511, color: K.PALETTE.imperialAmber, washOpacity: 0.72 },
      { coords: POLITIES.spiceIslands, color: K.PALETTE.dynasticViolet, washOpacity: 0.78 },
    ], W, H);
    K.applyRadialVignette(ctx, W, H, 0.36);

    K.drawWaterLabel(ctx, W * 0.16, H * 0.74, 'INDIAN OCEAN', 25, 0.12);
    K.drawWaterLabel(ctx, W * 0.56, H * 0.31, 'SOUTH CHINA SEA', 22, -0.06);

    // Spice supply route from Maluku -> Java -> Malacca
    K.drawCampaignArrow(ctx, base.proj, [
      [127.8, -0.8], [120.5, -5.4], [112.7, -6.8], [104.8, -1.2], [102.45, 2.05],
    ], 1.0, { color: K.PALETTE.chronoGold, width: 11 });

    // Portuguese assault arrow across Indian Ocean to Malacca
    K.drawCampaignArrow(ctx, base.proj, [
      [95.2, 3.6], [98.6, 3.4], [101.85, 2.28],
    ], 1.0, { color: '#F4F5F7', width: 13 });

    const [mx, my] = base.proj.project(102.25, 2.19);
    K.drawTargetRings(ctx, mx, my, 1, 0.2, K.PALETTE.chronoGold);
    K.drawCityPin(ctx, mx, my, 'MALACCA', { accent: K.PALETTE.imperialCrimson });

    const [tx, ty] = base.proj.project(127.4, 0.78);
    K.drawCityPin(ctx, tx, ty, 'MALUKU SPICE ISLANDS', { align: 'left', darkPill: true });

    // Separated cleanly with zero collision
    const [sx, sy] = base.proj.project(102.4, 5.25);
    K.drawPolityLabel(ctx, sx, sy, 'SULTANATE OF MALACCA', 23);
    const [jx, jy] = base.proj.project(110.4, -7.55);
    K.drawPolityLabel(ctx, jx, jy, 'JAVANESE PORTS', 23);

    K.drawDiamondEmblem(ctx, W * 0.065, H * 0.53, 25, 'portugal', '#F4F5F7', 'ALBUQUERQUE · 18 SHIPS', 'right');
    K.drawParchmentMedallion(ctx, W * 0.37, H * 0.16, 35, 'ship', { blocked: true });
    K.drawParchmentMedallion(ctx, W * 0.44, H * 0.16, 35, 'coins', { blocked: true });

    K.drawChronometerCanvas(ctx, W, H, '1511');
  }

  // Study B: 1453 Siege of Constantinople — Twin Commander Duel Cards
  function renderStudyDuel1453(canvas, enterProgress) {
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext('2d');
    const bbox = [19.0, 35.2, 37.2, 44.8];
    const base = K.getBaseMapCanvas('studyB_v2', W, H, G.aegean_anatolia, bbox, 'strategic');
    ctx.drawImage(base.canvas, 0, 0);

    K.drawTerritories(ctx, G.aegean_anatolia, base.proj, [
      { coords: POLITIES.ottoman1451_anatolia, color: K.PALETTE.imperialCrimson, washOpacity: 0.76 },
      { coords: POLITIES.ottoman1451_balkans, color: K.PALETTE.imperialCrimson, washOpacity: 0.76 },
      { coords: POLITIES.byzantine1453, color: K.PALETTE.dynasticViolet, washOpacity: 0.85 },
      { coords: POLITIES.byzantineMorea, color: K.PALETTE.dynasticViolet, washOpacity: 0.78 },
    ], W, H);
    K.applyRadialVignette(ctx, W, H, 0.35);

    K.drawDuelOverlay(ctx, W, H, {
      topColor: '#781722',
      midColor: '#2B1014',
      emblem: 'crescent',
      emblemBg: '#8E1B28',
      commanderId: 'mehmed2',
      name: 'Mehmed II',
      troops: '≈ 60 000 – 80 000',
    }, {
      topColor: '#5B1E6E',
      midColor: '#22112B',
      emblem: 'cross-byz',
      emblemBg: '#6B2480',
      commanderId: 'constantine11',
      name: 'Constantine XI',
      troops: '≈ 7 000 – 8 000',
    }, enterProgress == null ? 1.0 : enterProgress);

    K.drawChronometerCanvas(ctx, W, H, '1453');
  }

  // Study C: Tactical Satellite Zoom — 22 Apr 1453 Golden Horn Overland Ship Portage
  function renderStudyGoldenHorn(canvas, opts) {
    const o = opts || {};
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext('2d');
    const bbox = [28.918, 40.990, 29.058, 41.066];
    const base = K.getBaseMapCanvas('studyC', W, H, G.golden_horn_1453, bbox, 'tactical');
    ctx.drawImage(base.canvas, 0, 0);
    K.applyRadialVignette(ctx, W, H, 0.38);

    const proj = base.proj;
    const s = W / 1920;

    // Theodosian Land Walls
    const wallPts = [
      [28.925, 40.992], [28.932, 41.018], [28.939, 41.040],
    ].map(([lon, lat]) => proj.project(lon, lat));
    ctx.save();
    ctx.strokeStyle = '#E53935';
    ctx.lineWidth = 6 * s;
    ctx.lineCap = 'round';
    ctx.beginPath();
    wallPts.forEach(([x, y], idx) => (idx ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.stroke();
    ctx.strokeStyle = '#F4EFE0';
    ctx.lineWidth = 2.2 * s;
    ctx.setLineDash([8 * s, 6 * s]);
    ctx.stroke();
    ctx.restore();

    // Iron Harbor Chain blocking mouth of Golden Horn
    const [cx0, cy0] = proj.project(28.984, 41.016);
    const [cx1, cy1] = proj.project(28.985, 41.024);
    ctx.save();
    ctx.strokeStyle = '#ECC138';
    ctx.lineWidth = 5 * s;
    ctx.setLineDash([7 * s, 5 * s]);
    ctx.beginPath();
    ctx.moveTo(cx0, cy0);
    ctx.lineTo(cx1, cy1);
    ctx.stroke();
    ctx.restore();

    const chainProgress = o.chainBlock == null ? 1 : o.chainBlock;
    if (chainProgress > 0.02) {
      const mx = (cx0 + cx1) * 0.5 + 48 * s;
      const my = (cy0 + cy1) * 0.5 + 16 * s;
      const slamScale = o.slam ? K.lerp(1.72, 1.0, K.easeOutExpo(chainProgress)) : K.springSnap(chainProgress, 0.8, 14);
      K.drawParchmentMedallion(ctx, mx, my, 30, 'chain', {
        blocked: true,
        blockProgress: chainProgress,
        scale: slamScale,
      });
      if (o.slam && chainProgress < 0.98) {
        K.drawShockwaveBurst(ctx, mx, my, chainProgress, 95, '#FF5252');
      }
    }

    const routeProgress = o.portageProgress == null ? 1 : o.portageProgress;
    K.drawPortageConvoy(ctx, proj, [
      [29.004, 41.035], [28.994, 41.041], [28.980, 41.042], [28.967, 41.036], [28.959, 41.031],
    ], routeProgress, o.time || 0);

    const [tx, ty] = proj.project(28.958, 41.030);
    if (routeProgress > 0.65) {
      K.drawTargetRings(ctx, tx, ty, (routeProgress - 0.65) / 0.35, o.pulsePhase || 0.25, K.PALETTE.chronoGold);
    }

    const [kx, ky] = proj.project(28.958, 41.011);
    K.drawPolityLabel(ctx, kx, ky, 'CONSTANTINOPLE', 30);
    const [gx, gy] = proj.project(28.980, 41.031);
    if (routeProgress > 0.18) {
      const shipCount = o.animateCount ? Math.max(8, Math.round(70 * K.easeOutExpo(K.clamp((routeProgress - 0.12) / 0.82, 0, 1)))) : 70;
      K.drawCityPin(ctx, gx, gy, `GALATA HILL · ${shipCount} SHIPS`, {
        darkPill: true,
        alpha: K.clamp((routeProgress - 0.18) / 0.22, 0, 1),
      });
    }

    const [bx, by] = proj.project(29.004, 41.015);
    K.drawWaterLabel(ctx, bx, by, 'BOSPHORUS', 22, -1.12);
    const [mx, my] = proj.project(28.972, 40.994);
    K.drawWaterLabel(ctx, mx, my, 'SEA OF MARMARA', 21, 0);

    if (!o.skipChrome) {
      K.drawLocatorMiniMap(ctx, W, H, G.aegean_anatolia, [22.0, 37.5, 34.0, 43.2], bbox);
      K.drawChronometerCanvas(ctx, W, H, '22 APR 1453');
    }
  }

  // Study D: 218 BC Hannibal's Alpine Crossing & 1-2-3 Causal Synthesis
  function renderStudyHannibal(canvas) {
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext('2d');
    const bbox = [-9.5, 32.2, 19.0, 47.4];
    const base = K.getBaseMapCanvas('studyD_v2', W, H, G.punic_w_med, bbox, 'strategic');
    ctx.drawImage(base.canvas, 0, 0);

    K.drawTerritories(ctx, G.punic_w_med, base.proj, [
      { coords: POLITIES.carthage218, color: K.PALETTE.dynasticViolet, washOpacity: 0.75 },
      { coords: POLITIES.carthageAfrica, color: K.PALETTE.dynasticViolet, washOpacity: 0.75 },
      { coords: POLITIES.rome218, color: K.PALETTE.imperialCrimson, washOpacity: 0.76 },
    ], W, H);
    K.applyRadialVignette(ctx, W, H, 0.35);

    K.drawWaterLabel(ctx, W * 0.44, H * 0.62, 'MEDITERRANEAN SEA', 24, 0.05);

    K.drawCampaignArrow(ctx, base.proj, [
      [-0.98, 37.6], [0.8, 41.2], [4.8, 43.8], [6.9, 45.1], [9.2, 45.0], [11.6, 43.5],
    ], 1.0, { color: K.PALETTE.chronoGold, width: 12 });

    const [hx, hy] = base.proj.project(6.9, 45.15);
    K.drawDiamondEmblem(ctx, hx, hy, 25, 'crescent', '#6B2480', 'HANNIBAL', 'left');

    const [rx, ry] = base.proj.project(12.5, 41.9);
    K.drawTargetRings(ctx, rx, ry, 1, 0.15, K.PALETTE.chronoGold);
    K.drawCityPin(ctx, rx, ry, 'ROME', { accent: K.PALETTE.imperialCrimson });

    const [ix, iy] = base.proj.project(-4.4, 38.5);
    K.drawPolityLabel(ctx, ix, iy, 'CARTHAGE', 28);
    const [itx, ity] = base.proj.project(14.9, 41.2);
    K.drawPolityLabel(ctx, itx, ity, 'ROMAN REPUBLIC', 24);

    const my = H * 0.80;
    [
      [W * 0.39, 'ship', 1],
      [W * 0.50, 'alliance', 2],
      [W * 0.61, 'cannon', 3],
    ].forEach(([mx, ic, num]) => {
      K.drawParchmentMedallion(ctx, mx, my, 36, ic, { goldRim: true, number: num });
    });

    K.drawChronometerCanvas(ctx, W, H, '218 BC');
  }

  // YouTube 16:9 Browse-Contrast Thumbnail Study (#102846 ocean + unclipped bold white arrows + Bellini oil portrait)
  function renderThumbnailStudy(canvas) {
    const W = canvas.width, H = canvas.height;
    const ctx = canvas.getContext('2d');
    const bbox = [13.0, 30.0, 48.0, 49.0];
    const base = K.getBaseMapCanvas('thumb1453_v2', W, H, G.ottoman_macro, bbox, 'thumbnail');
    ctx.drawImage(base.canvas, 0, 0);

    K.drawTerritories(ctx, G.ottoman_macro, base.proj, [
      { coords: POLITIES.ottoman1683, color: '#D92B3A', washOpacity: 0.88, borderWidth: 3.4 },
      { coords: POLITIES.ottoman1299, color: '#7A111B', washOpacity: 0.95, borderWidth: 3.0 },
    ], W, H);
    K.applyRadialVignette(ctx, W, H, 0.42);

    // All bold white expansion arrows land cleanly above the bottom-left headline
    K.drawCampaignArrow(ctx, base.proj, [[29.6, 40.3], [24.2, 43.2], [19.4, 46.2]], 1.0, {
      color: '#FFFFFF', width: 22, headLength: 48, headWidth: 32, casingWidth: 3.8,
    });
    K.drawCampaignArrow(ctx, base.proj, [[30.1, 39.8], [33.8, 38.2], [36.2, 36.6]], 1.0, {
      color: '#FFFFFF', width: 20, headLength: 44, headWidth: 30, casingWidth: 3.8,
    });
    K.drawCampaignArrow(ctx, base.proj, [[29.2, 40.0], [25.2, 38.8], [20.8, 38.4]], 1.0, {
      color: '#FFFFFF', width: 18, headLength: 42, headWidth: 28, casingWidth: 3.6,
    });

    const [dx, dy] = base.proj.project(28.97, 41.01);
    K.drawDiamondEmblem(ctx, dx, dy, 40, 'crescent', '#8E1B28', null);

    // Right-third classical museum oil portrait of Mehmed II looking toward the map
    const s = W / 1920;
    const rGrad = ctx.createLinearGradient(W * 0.54, 0, W, 0);
    rGrad.addColorStop(0, 'rgba(10, 22, 42, 0)');
    rGrad.addColorStop(0.38, 'rgba(10, 22, 42, 0.72)');
    rGrad.addColorStop(1, 'rgba(8, 18, 34, 0.95)');
    ctx.fillStyle = rGrad;
    ctx.fillRect(W * 0.54, 0, W * 0.46, H);

    const oilImg = (global.PortraitImages || {}).mehmedOil;
    if (oilImg && oilImg.complete && oilImg.naturalWidth > 0) {
      const ph = H * 0.98;
      const pw = ph * (oilImg.naturalWidth / oilImg.naturalHeight);
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.75)';
      ctx.shadowBlur = 36 * s;
      ctx.drawImage(oilImg, W - pw + 26 * s, H - ph + 8 * s, pw, ph);
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(W * 0.82, H * 0.54);
      ctx.scale(-1, 1);
      K.drawCommanderBust(ctx, 0, 0, 760 * s, 'mehmed2');
      ctx.restore();
    }

    // Bottom dark scrim behind 2-line YouTube headline
    const bGrad = ctx.createLinearGradient(0, H * 0.66, 0, H);
    bGrad.addColorStop(0, 'rgba(6, 12, 22, 0)');
    bGrad.addColorStop(1, 'rgba(6, 12, 22, 0.78)');
    ctx.fillStyle = bGrad;
    ctx.fillRect(0, H * 0.66, W, H * 0.34);

    ctx.save();
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.shadowColor = 'rgba(0,0,0,0.95)';
    ctx.shadowBlur = 24 * s;
    ctx.shadowOffsetY = 6 * s;

    ctx.font = `900 ${Math.round(92 * s)}px "Montserrat", sans-serif`;
    ctx.fillStyle = '#FFFFFF';
    ctx.fillText('HOW ONE SIEGE', 64 * s, H - 156 * s);

    ctx.font = `900 ${Math.round(104 * s)}px "Montserrat", sans-serif`;
    ctx.fillStyle = '#F5B81D';
    ctx.fillText('REDREW THE MAP?', 64 * s, H - 50 * s);
    ctx.restore();
  }

  global.BoardStudies = {
    POLITIES,
    renderStudyMalacca,
    renderStudyDuel1453,
    renderStudyGoldenHorn,
    renderStudyHannibal,
    renderThumbnailStudy,
  };
})(window);
