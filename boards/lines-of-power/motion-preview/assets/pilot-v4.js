/**
 * Lines of Power — Revision 4 (Kinetic Obsidian 2.5D) Playable Motion Preview Controller
 * 1920 x 1080 @ 30 fps · 33.6 s · 100% seek-deterministic pure renderAt(t) function.
 * Demonstrates all 5 v4 board conditions synchronized to measured Fish Audio CTC word timings:
 *   0.00– 5.90 s : Living map, multi-vector surge, elevated shadow-casting chevron line & naval patrol
 *   5.90–14.10 s : Sloped Alpine pass Cinema Aperture (65 km/day cavalry vs 18 km/day ox wagons)
 *  14.10–20.80 s : Warm amber-dusk 2.5D battle dive -> Battle of Cannae formation-density Aperture
 *  20.80–25.95 s : Cool mineral-stone Eyewitness Aperture (Polybius, 4.9 s luminance breath)
 *  25.95–33.60 s : Control of the Sea Aperture -> Act VI numbered 1-2-3 synthesis macro pullback
 */
export async function createPilotV4Controller({ stageCanvas, dateAnchorEl }) {
  const CK = window.CartographyKit;
  const UI = window.UnitIcons;
  const THEATER = window.GeoTheaters.ottoman_macro;
  const BBOX = [5.8, 36.6, 20.6, 46.6];

  const W = stageCanvas.width || 1920;
  const H = stageCanvas.height || 1080;
  const s = W / 1920;
  const ctx = stageCanvas.getContext('2d');

  const ITALIAN_RIVERS = [
    [[7.3, 44.8], [8.6, 45.1], [10.1, 45.05], [11.6, 44.92], [12.45, 44.95]], // Po
    [[12.05, 43.8], [12.35, 42.9], [12.50, 42.1], [12.25, 41.75]],            // Tiber
    [[11.7, 43.75], [11.25, 43.77], [10.28, 43.68]],                           // Arno
    [[15.1, 40.9], [15.7, 41.1], [16.22, 41.36]],                              // Ofanto
  ];

  const ROMAN_ITALY = [
    [8.9, 44.3], [9.6, 44.6], [10.6, 44.8], [11.7, 44.8], [12.5, 44.5], [13.2, 43.9],
    [14.2, 42.8], [15.3, 42.0], [16.5, 41.9], [18.8, 40.2], [18.0, 39.4], [16.9, 37.8],
    [15.4, 37.8], [14.8, 40.2], [12.4, 41.4], [10.6, 42.5], [9.8, 43.9], [9.2, 44.2],
  ];

  const MAIN_ROUTE = [
    [6.7, 45.2], [8.3, 45.0], [9.8, 44.9], [11.2, 44.2], [12.2, 43.2],
    [13.7, 43.3], [14.7, 42.3], [15.5, 41.7], [16.15, 41.30],
  ];
  const FLEET_ROUTE = [[10.5, 37.8], [11.4, 39.1], [11.7, 40.4], [11.9, 41.35]];

  const ALPS_GEO = [7.65, 45.02];
  const ROME_GEO = [12.48, 41.90];
  const CANNAE_GEO = [16.15, 41.30];
  const SEA_GEO = [11.45, 40.15];

  // Build crisp overscanned Natural Earth 0.55x DEM base map once
  const base = CK.getOverscanBaseMapCanvas('italy_v4_pilot', W, H, THEATER, BBOX, {
    bleed: 0.45,
    demScale: 0.55,
    rivers: ITALIAN_RIVERS,
  });
  const proj = base.proj;

  const [alpsX, alpsY] = proj.project(ALPS_GEO[0], ALPS_GEO[1]);
  const [romeX, romeY] = proj.project(ROME_GEO[0], ROME_GEO[1]);
  const [cannaeX, cannaeY] = proj.project(CANNAE_GEO[0], CANNAE_GEO[1]);
  const [seaX, seaY] = proj.project(SEA_GEO[0], SEA_GEO[1]);

  function traceLand(c2) {
    c2.beginPath();
    const polys = THEATER.land || [];
    for (let i = 0; i < polys.length; i++) {
      const ring = polys[i].outer;
      if (!ring || ring.length < 3) continue;
      for (let k = 0; k < ring.length; k++) {
        const [x, y] = proj.project(ring[k][0], ring[k][1]);
        if (k === 0) c2.moveTo(x, y);
        else c2.lineTo(x, y);
      }
      c2.closePath();
    }
  }

  // Continuous 33.6s 2.5D camera keyframe table: [t, focusX, focusY, zoom, tiltY, bank]
  const CAM_KF = [
    [0.00,  W * 0.44,         H * 0.45,        1.04, 0.96, -0.020],
    [5.60,  W * 0.48,         H * 0.48,        1.19, 0.89,  0.018],
    [6.45,  alpsX + 318 * s,  alpsY + 176 * s, 1.28, 0.90,  0.010],
    [13.85, alpsX + 338 * s,  alpsY + 184 * s, 1.33, 0.90,  0.016],
    [14.75, cannaeX + 12 * s, cannaeY - 6 * s, 1.72, 0.72,  0.036], // Steep 2.5D Battle Dive
    [15.85, cannaeX + 275 * s, cannaeY + 12 * s, 1.34, 0.86, 0.022], // Open room for Cannae Aperture
    [20.55, cannaeX + 292 * s, cannaeY + 16 * s, 1.39, 0.86, 0.025],
    [21.35, romeX + 292 * s,  romeY + 18 * s,  1.30, 0.90, -0.012], // Slide to Rome for Mineral Eyewitness
    [25.65, romeX + 308 * s,  romeY + 22 * s,  1.34, 0.90, -0.009],
    [26.35, seaX + 312 * s,   seaY - 26 * s,   1.28, 0.89,  0.014], // Glide to Sea Strait Aperture
    [30.30, seaX + 328 * s,   seaY - 20 * s,   1.32, 0.89,  0.017],
    [31.35, W * 0.47,         H * 0.48,        1.05, 0.95, -0.014], // Act VI Synthesis Pullback
    [33.60, W * 0.45,         H * 0.46,        1.02, 0.96, -0.018],
  ];

  function getCamera(t) {
    let i = 0;
    while (i < CAM_KF.length - 2 && t >= CAM_KF[i + 1][0]) i++;
    const a = CAM_KF[i];
    const b = CAM_KF[i + 1];
    const p = CK.easeInOutCubic(CK.span(t, a[0], b[0]));
    return CK.createCamera25D(
      W, H,
      CK.lerp(a[1], b[1], p),
      CK.lerp(a[2], b[2], p),
      CK.lerp(a[3], b[3], p),
      CK.lerp(a[4], b[4], p),
      CK.lerp(a[5], b[5], p)
    );
  }

  let lastDateStr = '';

  function renderAt(rawT) {
    const t = Math.max(0, Number(rawT) || 0);
    const cam = getCamera(t);

    // Update quiet Fraunces DOM date anchor (data-board-chrome)
    const dateStr = t < 13.95 ? '218 BC' : (t < 25.85 ? '216 BC' : (t < 30.55 ? '215 BC' : '218–215 BC'));
    if (dateAnchorEl && dateStr !== lastDateStr) {
      dateAnchorEl.textContent = dateStr;
      lastDateStr = dateStr;
    }

    ctx.fillStyle = '#070E15';
    ctx.fillRect(0, 0, W, H);

    // 1. High-resolution overscanned Natural Earth 2.5D base map + rivers + territory washes
    ctx.save();
    cam.applyTransform(ctx);
    ctx.drawImage(base.canvas, -base.padX, -base.padY);

    // Drifting ocean currents
    ctx.strokeStyle = 'rgba(165, 208, 244, 0.13)';
    ctx.lineWidth = 1.9 * s;
    for (let i = 0; i < 20; i++) {
      const rx = ((CK.hash2(i * 13, 5) * W * 1.5 + t * 28 * s) % (W * 1.5)) - W * 0.25;
      const ry = CK.hash2(i * 29, 17) * H;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + 26 * s, ry + Math.sin(t * 2.1 + i) * 4.5 * s, rx + 52 * s, ry);
      ctx.stroke();
    }

    // Smooth clipped Roman Republic cobalt territory + pulsing crimson conquest wake
    ctx.save();
    traceLand(ctx);
    ctx.clip();

    ctx.beginPath();
    ROMAN_ITALY.forEach(([lo, la], i) => {
      const [x, y] = proj.project(lo, la);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = 'rgba(38, 101, 173, 0.42)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(232, 242, 255, 0.55)';
    ctx.lineWidth = 2.4 * s;
    ctx.stroke();

    // Already actively growing from Frame 0 (first_motion_seconds <= 0.2s!)
    const lineProg = CK.easeOutCubic(CK.span(t, -0.40, 5.45));
    if (lineProg > 0.04) {
      CK.drawLivingLine(ctx, proj, MAIN_ROUTE, lineProg, t, {
        mode: 'frontline',
        color: 'rgba(186, 40, 54, 0.44)',
        width: 80,
      });
    }
    ctx.restore();
    ctx.restore(); // end map world transform

    // 2. Elevated Shadow-Casting Living Campaign Line + Streaming Chevrons + Cavalry Spearhead
    const lineInfo = CK.drawLivingLine(ctx, proj, MAIN_ROUTE, lineProg, t, {
      mode: 'assault',
      cam25d: cam,
      color: CK.PALETTE.warmBrass,
      width: 7.4,
      altitude: 24,
    });
    const headAlpha = 1 - CK.span(t, 5.4, 6.0);
    if (lineInfo && headAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = headAlpha;
      UI.draw(ctx, 'cavalry', lineInfo.endPoint[0], lineInfo.endPoint[1] - 18 * s, {
        faction: 'carthage',
        scale: 1.78 * s,
        t,
      });
      ctx.restore();
    }

    // 3. Sculpted Roman Trireme Patrol Fleet on the live Tyrrhenian Sea
    const fleetVis = (1 - CK.span(t, 5.8, 6.3)) + CK.span(t, 25.4, 26.1);
    if (fleetVis > 0.02) {
      ctx.save();
      ctx.globalAlpha = CK.clamp(fleetVis, 0, 1);
      const seaInfo = CK.drawLivingLine(ctx, proj, FLEET_ROUTE, 1.0, t, {
        mode: 'maritime',
        cam25d: cam,
        width: 3.4,
      });
      if (seaInfo && seaInfo.points.length > 16) {
        const nPts = seaInfo.points.length;
        const idx1 = Math.min(nPts - 2, Math.floor(CK.lerp(Math.floor(nPts * 0.34), nPts - 8, (t % 7.5) / 7.5)));
        const idx2 = Math.max(Math.floor(nPts * 0.22), idx1 - 16);
        const s1 = seaInfo.points[idx1];
        const s2 = seaInfo.points[idx2];
        UI.draw(ctx, 'warship', s1[0], s1[1], { faction: 'rome', wake: true, scale: 1.84 * s, t });
        UI.draw(ctx, 'warship', s2[0] - 38 * s, s2[1] + 24 * s, { faction: 'rome', wake: true, scale: 1.60 * s, t: t + 0.35 });
      }
      ctx.restore();
    }

    // Quiet Rome sculpted watchtower + sentence-case label (visible whenever uncovered by right-side apertures)
    const [rsx, rsy] = cam.projectPoint(romeX, romeY, 0);
    const romeCoveredByRightAperture = (t > 6.35 && t < 13.85 && rsx > W * 0.41) || (t > 15.85 && t < 20.55 && rsx > W * 0.42);
    if (!romeCoveredByRightAperture && rsx > 70 * s && rsx < W * 0.90 && rsy > 80 * s && rsy < H - 110 * s) {
      UI.draw(ctx, 'fortress', rsx, rsy - 2 * s, { faction: 'rome', scale: 1.65 * s, t });
      CK.drawQuietMapLabel(ctx, rsx - 32 * s, rsy - 7 * s, 'Rome', { align: 'right', fontSize: 28 });
    }

    // 4. CONDITION 3A (13.95s–16.25s): WARM AMBER-DUSK ON-MAP 2.5D BATTLE CLASH AT CANNAE
    const [csx, csy] = cam.projectPoint(cannaeX, cannaeY, 0);
    const warmMood = CK.span(t, 13.85, 14.80) * (1 - CK.span(t, 20.30, 21.05));
    if (warmMood > 0.01) {
      const wg = ctx.createRadialGradient(csx, csy, 30 * s, csx, csy, W * 0.56);
      wg.addColorStop(0, `rgba(218, 128, 52, ${0.24 * warmMood})`);
      wg.addColorStop(0.55, `rgba(148, 42, 48, ${0.11 * warmMood})`);
      wg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = wg;
      ctx.fillRect(0, 0, W, H);
    }

    const onMapBattle = CK.span(t, 13.95, 14.55) * (1 - CK.span(t, 15.85, 16.50));
    if (onMapBattle > 0.02) {
      const cp = CK.easeInOutCubic(CK.span(t, 14.10, 15.80));
      ctx.save();
      ctx.globalAlpha = onMapBattle;
      const r1 = cam.projectPoint(cannaeX + CK.lerp(-52, -24, cp), cannaeY - 17, 0);
      const r2 = cam.projectPoint(cannaeX + CK.lerp(-46, -18, cp), cannaeY + 17, 0);
      const c1 = cam.projectPoint(cannaeX + CK.lerp(28, 40, cp), cannaeY, 0);
      const f1 = cam.projectPoint(cannaeX + CK.lerp(22, -28, cp), cannaeY - 44, 0);
      const f2 = cam.projectPoint(cannaeX + CK.lerp(22, -28, cp), cannaeY + 44, 0);

      UI.draw(ctx, 'infantry', r1[0], r1[1], { faction: 'rome', ranks: 2, scale: 1.92 * s, t });
      UI.draw(ctx, 'infantry', r2[0], r2[1], { faction: 'rome', ranks: 2, scale: 1.92 * s, t: t + 0.2 });
      UI.draw(ctx, 'infantry', c1[0], c1[1], { faction: 'carthage', ranks: 1, scale: 1.98 * s, t: t + 0.1 });
      UI.draw(ctx, 'cavalry', f1[0], f1[1], { faction: 'carthage', flip: true, scale: 1.92 * s, t });
      UI.draw(ctx, 'cavalry', f2[0], f2[1], { faction: 'carthage', flip: true, scale: 1.92 * s, t: t + 0.25 });

      for (let v = 0; v < 4; v++) {
        const vp = (t * 1.55 + v * 0.25) % 1;
        const p0 = cam.projectPoint(cannaeX + 28, cannaeY - 15 + v * 10, 16);
        const pM = cam.projectPoint(cannaeX + 4, cannaeY - 9 + v * 7, 94);
        const pC = cam.projectPoint(
          CK.lerp(cannaeX + 28, cannaeX - 10, vp),
          CK.lerp(cannaeY - 15 + v * 10, cannaeY - 6 + v * 6, vp),
          Math.sin(vp * Math.PI) * 86
        );
        ctx.strokeStyle = `rgba(248, 206, 114, ${0.80 * (1 - vp * 0.32)})`;
        ctx.lineWidth = 3.2 * s;
        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.quadraticCurveTo(pM[0], pM[1], pC[0], pC[1]);
        ctx.stroke();
      }
      ctx.restore();
    }

    // -----------------------------------------------------------------------
    // CONDITION 2 APERTURE (6.15s–14.05s): SLOPED ALPINE PASS
    // Synced: cavalry climbs 7.70–11.20s ("65 km a day"), wagon crawls 11.35–13.70s ("18")
    // -----------------------------------------------------------------------
    const alpsOpen = CK.easeOutQuart(CK.span(t, 6.15, 6.90)) * (1 - CK.easeOutCubic(CK.span(t, 13.55, 14.05)));
    if (alpsOpen > 0.01) {
      const [apx, apy] = cam.projectPoint(alpsX, alpsY, 0);
      const rect = { x: W * 0.43, y: H * 0.10, w: W * 0.51, h: H * 0.70 };
      const pCav = CK.easeInOutCubic(CK.span(t, 7.60, 11.25));
      const pWag = CK.easeInOutCubic(CK.span(t, 11.20, 13.65));
      const pPar = CK.span(t, 6.15, 14.05);
      const pTxt = CK.easeOutCubic(CK.span(t, 6.55, 7.20)) * (1 - CK.span(t, 13.50, 13.95));

      CK.drawCinemaAperture(ctx, W, H, apx, apy, rect, alpsOpen, t, (x, y, w, h, sc) => {
        const sky = ctx.createLinearGradient(0, y, 0, y + h);
        sky.addColorStop(0, '#0D1926');
        sky.addColorStop(0.45, '#1F3346');
        sky.addColorStop(1, '#111921');
        ctx.fillStyle = sky;
        ctx.fillRect(x, y, w, h);

        const pxShift = (pPar - 0.5) * 34 * sc;
        function drawAlpineRange(baseY, amp, freq, seed, col, rimA, pxFactor) {
          ctx.beginPath();
          ctx.moveTo(x - 40 * sc, y + h);
          const pts = [];
          for (let i = 0; i <= 72; i++) {
            const fx = i / 72;
            const n = CK.ridgedFbm(fx * freq + seed, seed * 0.8, 4) * 0.76 + CK.noise2(fx * freq * 2.5, seed) * 0.24;
            const py = baseY - n * amp;
            const rx = x + fx * w + pxShift * pxFactor;
            pts.push([rx, py]);
            ctx.lineTo(rx, py);
          }
          ctx.lineTo(x + w + 50 * sc, y + h);
          ctx.closePath();
          ctx.fillStyle = col;
          ctx.fill();
          if (rimA > 0) {
            ctx.strokeStyle = `rgba(235, 244, 252, ${rimA})`;
            ctx.lineWidth = 2.4 * sc;
            ctx.beginPath();
            for (let i = 1; i < pts.length; i++) {
              if (pts[i][1] < pts[i - 1][1]) {
                ctx.moveTo(pts[i - 1][0], pts[i - 1][1]);
                ctx.lineTo(pts[i][0], pts[i][1]);
              }
            }
            ctx.stroke();
          }
        }
        drawAlpineRange(y + h * 0.44, 232 * sc, 2.7, 3.1, '#192B3C', 0.25, 0.35);
        drawAlpineRange(y + h * 0.52, 168 * sc, 3.5, 7.6, '#233546', 0.14, 0.65);

        const mist = ctx.createLinearGradient(0, y + h * 0.30, 0, y + h * 0.50);
        mist.addColorStop(0, 'rgba(196, 218, 238, 0)');
        mist.addColorStop(1, 'rgba(196, 218, 238, 0.15)');
        ctx.fillStyle = mist;
        ctx.fillRect(x, y + h * 0.30, w, h * 0.20);

        const x0 = x + 68 * sc, x1 = x + w - 68 * sc, sw = x1 - x0;
        const passPts = CK.sampleSpline([
          [x0, y + h * 0.50], [x0 + sw * 0.32, y + h * 0.44], [x0 + sw * 0.66, y + h * 0.40], [x1, y + h * 0.43],
        ], 60);

        ctx.fillStyle = '#172430';
        ctx.beginPath();
        ctx.moveTo(x, y + h);
        ctx.lineTo(x, passPts[0][1] + 9 * sc);
        passPts.forEach((p) => ctx.lineTo(p[0], p[1]));
        ctx.lineTo(x + w, passPts[passPts.length - 1][1] + 6 * sc);
        ctx.lineTo(x + w, y + h);
        ctx.closePath();
        ctx.fill();

        const cIdx = Math.min(58, Math.floor(CK.lerp(4, 54, pCav)));
        ctx.strokeStyle = 'rgba(242,244,246,0.16)';
        ctx.lineWidth = 2.4 * sc;
        ctx.beginPath();
        passPts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.stroke();

        ctx.strokeStyle = CK.PALETTE.warmBrass;
        ctx.lineWidth = 4.8 * sc;
        ctx.beginPath();
        for (let i = 0; i <= cIdx; i++) i ? ctx.lineTo(passPts[i][0], passPts[i][1]) : ctx.moveTo(passPts[i][0], passPts[i][1]);
        ctx.stroke();

        UI.draw(ctx, 'cavalry', passPts[cIdx][0], passPts[cIdx][1] - 26 * sc, { faction: 'carthage', scale: 2.04 * sc, t });
        if (cIdx > 6) {
          UI.draw(ctx, 'cavalry', passPts[cIdx - 6][0], passPts[cIdx - 6][1] - 24 * sc, { faction: 'carthage', scale: 1.84 * sc, t: t + 0.3 });
        }

        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.font = `700 ${Math.round(33 * sc)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = '#F2D694';
        ctx.fillText(`${Math.round(CK.lerp(6, 65, pCav))} km a day`, x0, y + h * 0.56);
        ctx.font = `400 ${Math.round(21.5 * sc)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = 'rgba(226,234,242,0.72)';
        ctx.fillText('Carthaginian cavalry', x0 + 215 * sc, y + h * 0.565);

        const roadPts = CK.sampleSpline([
          [x0, y + h * 0.72], [x0 + sw * 0.45, y + h * 0.70], [x1, y + h * 0.71],
        ], 60);
        ctx.fillStyle = '#101821';
        ctx.beginPath();
        ctx.moveTo(x, y + h);
        ctx.lineTo(x, roadPts[0][1]);
        roadPts.forEach((p) => ctx.lineTo(p[0], p[1]));
        ctx.lineTo(x + w, roadPts[roadPts.length - 1][1]);
        ctx.lineTo(x + w, y + h);
        ctx.closePath();
        ctx.fill();

        const wIdx = Math.min(58, Math.floor(CK.lerp(2, 16, pWag)));
        ctx.strokeStyle = 'rgba(130, 175, 224, 0.22)';
        ctx.lineWidth = 2.4 * sc;
        ctx.beginPath();
        roadPts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.stroke();

        ctx.strokeStyle = '#4B8CE0';
        ctx.lineWidth = 4.4 * sc;
        ctx.beginPath();
        for (let i = 0; i <= wIdx; i++) i ? ctx.lineTo(roadPts[i][0], roadPts[i][1]) : ctx.moveTo(roadPts[i][0], roadPts[i][1]);
        ctx.stroke();

        UI.draw(ctx, 'wagon', roadPts[wIdx][0], roadPts[wIdx][1] - 24 * sc, { scale: 1.96 * sc, t });

        ctx.font = `700 ${Math.round(33 * sc)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = '#A8CCF5';
        ctx.fillText(`${Math.round(CK.lerp(2, 18, pWag))} km a day`, x0, y + h * 0.77);
        ctx.font = `400 ${Math.round(21.5 * sc)}px "Plus Jakarta Sans", sans-serif`;
        ctx.fillStyle = 'rgba(226,234,242,0.72)';
        ctx.fillText('Ox supply train', x0 + 215 * sc, y + h * 0.775);

        CK.drawQuietApertureTitle(ctx, x, y, w, h, sc, 'Speed across the Alps', null, pTxt);
      });
    }

    // -----------------------------------------------------------------------
    // CONDITION 3B APERTURE (15.65s–20.75s): BATTLE OF CANNAE
    // Synced: center bows 15.7–18.8s, cavalry closes pincer 18.4–20.4s ("double encirclement")
    // -----------------------------------------------------------------------
    const cannaeOpen = CK.easeOutQuart(CK.span(t, 15.65, 16.35)) * (1 - CK.easeOutCubic(CK.span(t, 20.25, 20.75)));
    if (cannaeOpen > 0.01) {
      const rect = { x: W * 0.44, y: H * 0.10, w: W * 0.50, h: H * 0.70 };
      const pPush = CK.easeInOutCubic(CK.span(t, 15.75, 19.20));
      const pPinc = CK.easeInOutCubic(CK.span(t, 16.40, 20.20));
      const pTxt = CK.easeOutCubic(CK.span(t, 16.05, 16.65)) * (1 - CK.span(t, 20.20, 20.65));

      CK.drawCinemaAperture(ctx, W, H, csx, csy, rect, cannaeOpen, t, (x, y, w, h, sc) => {
        const bg = ctx.createLinearGradient(x, y, x + w, y + h);
        bg.addColorStop(0, '#27332A');
        bg.addColorStop(0.52, '#363C2E');
        bg.addColorStop(1, '#1B211A');
        ctx.fillStyle = bg;
        ctx.fillRect(x, y, w, h);

        const sun = ctx.createRadialGradient(x + w * 0.26, y + h * 0.36, 15 * sc, x + w * 0.38, y + h * 0.46, w * 0.65);
        sun.addColorStop(0, 'rgba(232, 182, 106, 0.16)');
        sun.addColorStop(1, 'rgba(232, 182, 106, 0)');
        ctx.fillStyle = sun;
        ctx.fillRect(x, y, w, h);

        for (let i = 5; i >= 0; i--) {
          ctx.fillStyle = `rgba(218, 198, 158, ${0.025 + (5 - i) * 0.008})`;
          ctx.beginPath();
          ctx.ellipse(x + w * 0.76, y + h * 0.82, (142 + i * 78) * sc, (84 + i * 45) * sc, -0.22, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = 'rgba(235, 224, 198, 0.08)';
          ctx.lineWidth = 1.5 * sc;
          ctx.stroke();
        }

        ctx.save();
        ctx.strokeStyle = 'rgba(186, 168, 132, 0.28)';
        ctx.lineWidth = 68 * sc;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x - 30 * sc, y + 135 * sc);
        ctx.bezierCurveTo(x + w * 0.32, y + 72 * sc, x + w * 0.68, y + 170 * sc, x + w + 30 * sc, y + 98 * sc);
        ctx.stroke();
        ctx.strokeStyle = '#255F8F';
        ctx.lineWidth = 33 * sc;
        ctx.stroke();
        ctx.strokeStyle = 'rgba(196, 232, 255, 0.30)';
        ctx.lineWidth = 3.0 * sc;
        ctx.setLineDash([24 * sc, 21 * sc]);
        ctx.lineDashOffset = -t * 42 * sc;
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.restore();

        ctx.font = `italic 500 ${Math.round(21.5 * sc)}px "Fraunces", Georgia, serif`;
        ctx.fillStyle = 'rgba(202, 232, 252, 0.72)';
        ctx.fillText('Ofanto river', x + w * 0.68, y + 98 * sc);

        const midY = y + h * 0.49;
        const dust = ctx.createRadialGradient(x + w * 0.50, midY, 12 * sc, x + w * 0.50, midY, 158 * sc);
        dust.addColorStop(0, `rgba(222, 194, 146, ${0.22 * pPush})`);
        dust.addColorStop(1, 'rgba(222, 194, 146, 0)');
        ctx.fillStyle = dust;
        ctx.beginPath();
        ctx.arc(x + w * 0.50, midY, 158 * sc, 0, Math.PI * 2);
        ctx.fill();

        [-1, 1].forEach((sg) => {
          const pts = [
            [x + w * 0.73, midY + sg * 132 * sc],
            [x + w * 0.44, midY + sg * 192 * sc],
            [x + w * 0.16, midY + sg * 147 * sc],
            [x + w * 0.14, midY + sg * 36 * sc],
          ];
          const curve = CK.sampleSpline(pts, 52);
          const k = Math.max(2, Math.floor(51 * pPinc));
          for (let i = 1; i <= k; i++) {
            const f = i / Math.max(1, k);
            ctx.strokeStyle = `rgba(194, 43, 56, ${0.18 + 0.72 * f})`;
            ctx.lineWidth = (3.0 + 7.8 * f) * sc;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(curve[i - 1][0], curve[i - 1][1]);
            ctx.lineTo(curve[i][0], curve[i][1]);
            ctx.stroke();
          }
          for (let d = 1; d <= 3; d++) {
            const dp = curve[Math.max(0, k - d * 3)];
            ctx.fillStyle = `rgba(224, 204, 168, ${(0.24 - d * 0.06) * pPinc})`;
            ctx.beginPath();
            ctx.arc(dp[0] + 9 * sc, dp[1] + 14 * sc, (6 + d * 5.2) * sc, 0, Math.PI * 2);
            ctx.fill();
          }
          UI.draw(ctx, 'cavalry', curve[k][0], curve[k][1], { faction: 'carthage', flip: true, scale: 2.06 * sc, t });
        });

        const romX = CK.lerp(x + w * 0.25, x + w * 0.44, pPush);
        const sq = CK.lerp(1.0, 0.74, CK.span(pPinc, 0.50, 1.0));
        [[-51, -36], [-51, 36], [0, -33], [0, 33], [48, -27], [48, 27]].forEach(([ox, oy], i) => {
          UI.draw(ctx, 'infantry', romX + ox * sc * sq, midY + oy * sc * sq, { faction: 'rome', ranks: 2, scale: 1.86 * sc, t: t + i * 0.18 });
        });

        const bowX = CK.lerp(x + w * 0.65, x + w * 0.76, pPush);
        UI.draw(ctx, 'infantry', bowX, midY, { faction: 'carthage', ranks: 1, scale: 2.04 * sc, t: t + 0.1 });
        const wingX = CK.lerp(x + w * 0.66, x + w * 0.57, pPush);
        [-1, 1].forEach((sg, idx) => {
          UI.draw(ctx, 'infantry', wingX, midY + sg * CK.lerp(114 * sc, 80 * sc, pPush), { faction: 'carthage', ranks: 2, scale: 1.95 * sc, t: t + idx * 0.3 });
        });

        for (let v = 0; v < 4; v++) {
          const vp = (t * 1.45 + v * 0.25) % 1;
          const sx = bowX - 24 * sc, sy = midY - 45 * sc + v * 30 * sc;
          const ex = romX + 48 * sc, ey = midY - 27 * sc + v * 18 * sc;
          const px = CK.lerp(sx, ex, vp), py = CK.lerp(sy, ey, vp) - Math.sin(vp * Math.PI) * 54 * sc;
          ctx.strokeStyle = `rgba(246, 212, 138, ${0.65 * (1 - vp * 0.35)})`;
          ctx.lineWidth = 2.8 * sc;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.quadraticCurveTo((sx + ex) * 0.5, (sy + ey) * 0.5 - 56 * sc, px, py);
          ctx.stroke();
        }

        CK.drawQuietApertureTitle(ctx, x, y, w, h, sc, 'Battle of Cannae', '≈ 50,000 against 86,000', pTxt);
      });
    }

    // -----------------------------------------------------------------------
    // CONDITION 4 APERTURE (20.95s–25.90s): COOL MINERAL-STONE EYEWITNESS BREATH
    // Synced: Venetian crimson wash sweeps 22.30–23.85s ("surrounded on every side")
    // -----------------------------------------------------------------------
    const archOpen = CK.easeOutQuart(CK.span(t, 20.95, 21.55)) * (1 - CK.easeOutCubic(CK.span(t, 25.40, 25.90)));
    if (archOpen > 0.01) {
      const rect = { x: W * 0.45, y: H * 0.16, w: W * 0.48, h: H * 0.56 };
      const pHL = CK.easeOutCubic(CK.span(t, 22.30, 23.85));
      const pTxt = CK.easeOutCubic(CK.span(t, 21.25, 21.85)) * (1 - CK.span(t, 25.35, 25.85));

      CK.drawCinemaAperture(ctx, W, H, rsx, rsy, rect, archOpen, t, (x, y, w, h, sc) => {
        CK.drawMineralEyewitnessInterior(ctx, x, y, w, h, sc, {
          lines: [
            '“The Romans were',
            'surrounded on every side,',
            'cut down where they stood.”',
          ],
          attribution: 'Polybius, Histories, Book III',
          highlightLineIndex: 1,
          highlightProgress: pHL,
          textAlpha: pTxt,
        });
      }, { lightMineral: true });
    }

    // -----------------------------------------------------------------------
    // CONDITION 5 APERTURE (26.05s–30.55s): CONTROL OF THE SEA
    // Synced: 26.22–29.59s ("Rome commanded 220 warships offshore")
    // -----------------------------------------------------------------------
    const seaOpen = CK.easeOutQuart(CK.span(t, 26.05, 26.65)) * (1 - CK.easeOutCubic(CK.span(t, 30.05, 30.55)));
    if (seaOpen > 0.01) {
      const [spx, spy] = cam.projectPoint(seaX, seaY, 0);
      const rect = { x: W * 0.44, y: H * 0.10, w: W * 0.50, h: H * 0.70 };
      const pSail = CK.easeInOutCubic(CK.span(t, 26.10, 30.20));
      const pTxt = CK.easeOutCubic(CK.span(t, 26.35, 26.95)) * (1 - CK.span(t, 30.00, 30.50));

      CK.drawCinemaAperture(ctx, W, H, spx, spy, rect, seaOpen, t, (x, y, w, h, sc) => {
        const sea = ctx.createRadialGradient(x + w * 0.40, y + h * 0.34, 30 * sc, x + w * 0.5, y + h * 0.5, w * 0.76);
        sea.addColorStop(0, '#1B4466');
        sea.addColorStop(0.56, '#102942');
        sea.addColorStop(1, '#081523');
        ctx.fillStyle = sea;
        ctx.fillRect(x, y, w, h);

        ctx.strokeStyle = 'rgba(182, 224, 255, 0.14)';
        ctx.lineWidth = 2.1 * sc;
        for (let i = 0; i < 18; i++) {
          const wy = y + 54 * sc + CK.hash2(i * 7, 13) * (h - 135 * sc);
          const wx = x + ((CK.hash2(i * 19, 3) * w + t * (26 + (i % 4) * 10) * sc) % (w + 135 * sc)) - 68 * sc;
          const len = (54 + (i % 3) * 30) * sc;
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.quadraticCurveTo(wx + len * 0.5, wy - 6.8 * sc, wx + len, wy);
          ctx.stroke();
        }

        const headland = [
          [x + w * 0.64, y], [x + w * 0.68, y + 45 * sc], [x + w * 0.75, y + 72 * sc],
          [x + w * 0.79, y + 126 * sc], [x + w * 0.90, y + 153 * sc], [x + w, y + 189 * sc], [x + w, y],
        ];
        ctx.save();
        ctx.beginPath();
        headland.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
        ctx.closePath();
        ctx.strokeStyle = 'rgba(64, 146, 186, 0.34)';
        ctx.lineWidth = 42 * sc;
        ctx.lineJoin = 'round';
        ctx.stroke();
        ctx.fillStyle = '#333F46';
        ctx.fill();
        ctx.strokeStyle = 'rgba(222, 236, 248, 0.32)';
        ctx.lineWidth = 2.0 * sc;
        ctx.stroke();
        ctx.restore();

        UI.draw(ctx, 'fortress', x + w * 0.86, y + 96 * sc, { faction: 'rome', scale: 1.95 * sc, t });

        const patrolX = x + w * 0.56;
        ctx.strokeStyle = 'rgba(138, 200, 255, 0.42)';
        ctx.lineWidth = 3.0 * sc;
        ctx.setLineDash([12 * sc, 10 * sc]);
        ctx.lineDashOffset = -t * 36 * sc;
        ctx.beginPath();
        ctx.moveTo(patrolX - 15 * sc, y + 63 * sc);
        ctx.quadraticCurveTo(patrolX + 69 * sc, y + h * 0.44, patrolX - 42 * sc, y + h * 0.78);
        ctx.stroke();
        ctx.setLineDash([]);

        [
          [patrolX + 12 * sc, y + h * 0.23 + CK.lerp(-32 * sc, 24 * sc, pSail), 2.30],
          [patrolX + 51 * sc, y + h * 0.42 + CK.lerp(-26 * sc, 26 * sc, pSail), 2.46],
          [patrolX - 9 * sc,  y + h * 0.60 + CK.lerp(-24 * sc, 24 * sc, pSail), 2.24],
        ].forEach(([gx, gy, scU], idx) => {
          UI.draw(ctx, 'warship', gx, gy, { faction: 'rome', flip: true, wake: true, scale: scU * sc, t: t + idx * 0.35 });
        });

        const curveBack = Math.sin(pSail * Math.PI);
        const merchX = x + w * 0.21 + curveBack * 48 * sc;
        [[merchX, y + h * 0.34], [merchX - 45 * sc, y + h * 0.52]].forEach(([mx, my], idx) => {
          ctx.strokeStyle = 'rgba(242, 234, 212, 0.28)';
          ctx.lineWidth = 2.4 * sc;
          ctx.setLineDash([8 * sc, 8 * sc]);
          ctx.beginPath();
          ctx.moveTo(x + 42 * sc, my + 18 * sc);
          ctx.quadraticCurveTo(mx + 30 * sc, my + 12 * sc, mx, my + 6 * sc);
          ctx.stroke();
          ctx.setLineDash([]);
          UI.draw(ctx, 'merchantShip', mx, my, { scale: 2.02 * sc, t: t + idx * 0.4 });
        });

        CK.drawQuietApertureTitle(ctx, x, y, w, h, sc, 'Control of the sea', '220 Roman warships sealing the strait', pTxt);
      });
    }

    // -----------------------------------------------------------------------
    // ACT VI SYNTHESIS PULLBACK (30.65s–33.60s): 1–2–3 NUMBERED BRASS DRIVERS
    // Synced: 30.15–32.52s ("victory on land never starved the capital")
    // -----------------------------------------------------------------------
    const synthAlpha = CK.easeOutCubic(CK.span(t, 30.65, 31.35));
    if (synthAlpha > 0.01) {
      const pins = [
        { num: '1', geo: ALPS_GEO, label: 'Alpine speed', align: 'left', dx: 44, dy: -36, delay: 0.0 },
        { num: '2', geo: CANNAE_GEO, label: 'Cannae encirclement', align: 'right', dx: -48, dy: 0, delay: 0.22 },
        { num: '3', geo: SEA_GEO, label: 'Roman sea blockade', align: 'left', dx: 48, dy: 0, delay: 0.44 },
      ];
      const scrPins = pins.map((p) => {
        const [mx, my] = proj.project(p.geo[0], p.geo[1]);
        return cam.projectPoint(mx, my, 10);
      });

      ctx.save();
      ctx.globalAlpha = synthAlpha;
      ctx.strokeStyle = 'rgba(217, 167, 74, 0.56)';
      ctx.lineWidth = 3.2 * s;
      ctx.setLineDash([12 * s, 9 * s]);
      ctx.lineDashOffset = -t * 36 * s;
      ctx.beginPath();
      ctx.moveTo(scrPins[0][0], scrPins[0][1]);
      ctx.quadraticCurveTo(W * 0.55, H * 0.25, scrPins[1][0], scrPins[1][1]);
      ctx.quadraticCurveTo(W * 0.52, H * 0.74, scrPins[2][0], scrPins[2][1]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      pins.forEach((p, idx) => {
        const pa = CK.easeOutCubic(CK.span(t, 30.75 + p.delay, 31.25 + p.delay));
        if (pa <= 0.01) return;
        const [sx, sy] = scrPins[idx];
        ctx.save();
        ctx.globalAlpha = pa;
        ctx.shadowColor = 'rgba(0,0,0,0.85)';
        ctx.shadowBlur = 22 * s;
        ctx.fillStyle = '#0D1721';
        ctx.beginPath();
        ctx.arc(sx, sy, 32 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = CK.PALETTE.warmBrass;
        ctx.lineWidth = 4.0 * s;
        ctx.stroke();
        ctx.shadowColor = 'transparent';
        ctx.font = `600 ${Math.round(34 * s)}px "Fraunces", Georgia, serif`;
        ctx.fillStyle = CK.PALETTE.chalkIvory;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(p.num, sx, sy + 2 * s);
        ctx.restore();
        CK.drawQuietMapLabel(ctx, sx + p.dx * s, sy + (p.dy || 0) * s, p.label, { fontSize: 30, align: p.align, alpha: pa });
      });
    }

    // Subtle film vignette + deterministic 3% organic grain unifying map & apertures
    CK.applyRadialVignette(ctx, W, H, 0.42);
    CK.applyFilmGrain(ctx, W, H);
  }

  return { renderAt };
}
