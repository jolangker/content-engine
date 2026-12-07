/**
 * Lines of Power — Visual v3 Draft Motion Preview Controller (Chiaroscuro Living Atlas)
 *
 * Seek-deterministic (`renderAt(t)`) 5-pillar hybrid documentary showcase synced to Fish Audio
 * Documentary (UK) (`s3-pro-free`) + calibrated orchestral score + SFX:
 *   Beat 1: Obsidian DEM Theater Map (Natural Earth Bosphorus 1453 encirclement + zoom dive)
 *   Beat 2: Eye-Level 2.5D Chiaroscuro Oil Cutaway (bespoke siege painting + parallax + embers)
 *   Beat 3: Illuminated Warm Archival Vellum Chronicle Plate (parchment wipe + copperplate + Barbaro quote + wax seal)
 *   Beat 4: Obsidian Astrolabe Desk System Diagram (1453 ~10:1 force ratio & overnight wall attrition)
 *   Beat 5: Selective Low-Angle 3D Battle Diorama (Blender 5.2 Cycles PBR video + pixel-locked brass arcs & spatial pin)
 */
export async function createPilotV3Controller({ stageCanvas, overlayCanvas }) {
  const K = window.CartographyKit;
  const G = window.GeoTheaters;
  const S = window.BoardStudies;
  const E = window.EditorialKit;

  const W = stageCanvas.width;
  const H = stageCanvas.height;
  const ctx = stageCanvas.getContext('2d');
  const octx = overlayCanvas.getContext('2d');

  // Exact beat cue timings locked to Wav2Vec2 CTC measured word timestamps (72/72 words)
  const BEATS = {
    b1End: 5.86,     // Breath after "continents." (5.48s) -> zoom dive into Beat 2 Oil Cutaway
    b2End: 11.72,    // Breath after "army." (11.38s) -> warm vellum sheet wipe into Beat 3 Chronicle
    b3End: 19.65,    // Breath after "masonry." (19.31s) -> shutter cut into Beat 4 Force-Ratio Desk
    b4End: 25.25,    // Breath after "overnight." (24.91s) -> shutter cut into Beat 5 Blender 3D Diorama (6.75s)
    b5Dur: 6.65,
    total: 31.9,
    wipeDur: 0.54,
    hiStart: 17.50,  // Word "shattered" (17.55s) -> vermilion ink sweep across "of solid masonry."
    hiDur: 1.60,
    sealStart: 18.85,
    shot1Start: 26.58, // Synced to cannon-siege.mp3 after "May twenty-ninth," (26.49s)
    shot1Dur: 1.38,
    shot2Start: 28.42, // Impacts breach right on "breach" (29.78s)
    shot2Dur: 1.36,
  };

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOutCubic = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  const easeOutQuart = (t) => 1 - Math.pow(1 - clamp(t, 0, 1), 4);
  const easeInOutCubic = (t) => {
    const x = clamp(t, 0, 1);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };

  function loadImg(src) {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = () => resolve(null);
      im.src = src;
    });
  }

  async function loadJson(src) {
    try {
      const r = await fetch(src);
      return r.ok ? await r.json() : null;
    } catch (_) {
      return null;
    }
  }

  const [siegeOil, engravingImg, dioramaHero, camJson] = await Promise.all([
    loadImg('assets/cutaways/constantinople-siege-painting.jpg'),
    loadImg('assets/cutaways/chronicle-engraving-1453.jpg'),
    loadImg('assets/3d/diorama-hero-study.png'),
    loadJson('assets/3d/diorama-camera.json'),
  ]);

  // Pre-bake Natural Earth Bosphorus & Aegean Obsidian DEM Theater Map for Beat 1
  const BBOX_THEATER = [19.8, 36.0, 36.8, 44.5];
  const baseTheater = K.getBaseMapCanvas('pilot_v3_theater', W, H, G.aegean_anatolia, BBOX_THEATER, 'strategic');

  const ottomanLayer = document.createElement('canvas');
  ottomanLayer.width = W;
  ottomanLayer.height = H;
  K.drawTerritories(ottomanLayer.getContext('2d'), G.aegean_anatolia, baseTheater.proj, [
    { coords: S.POLITIES.ottoman1451_anatolia, color: K.PALETTE.imperialCrimson, washOpacity: 0.80, borderWidth: 2.5 },
    { coords: S.POLITIES.ottoman1451_balkans, color: K.PALETTE.imperialCrimson, washOpacity: 0.80, borderWidth: 2.5 },
  ], W, H);

  const byzLayer = document.createElement('canvas');
  byzLayer.width = W;
  byzLayer.height = H;
  K.drawTerritories(byzLayer.getContext('2d'), G.aegean_anatolia, baseTheater.proj, [
    { coords: S.POLITIES.byzantine1453, color: K.PALETTE.dynasticViolet, washOpacity: 0.90, borderWidth: 2.5 },
  ], W, H);

  const maskBuf = document.createElement('canvas');
  maskBuf.width = W;
  maskBuf.height = H;
  const mctx = maskBuf.getContext('2d');

  const [constX, constY] = baseTheater.proj.project(28.97, 41.01);

  // Beat 1: Natural Earth 1453 Bosphorus Encirclement DEM Map
  function renderBeat1Map(t) {
    const dive = easeInOutCubic((t - (BEATS.b1End - 0.72)) / 0.72);
    const zoom = lerp(1.0, 2.25, dive) + 0.045 * clamp(t / (BEATS.b1End - 0.7), 0, 1);
    const camX = lerp(W * 0.5, constX, dive);
    const camY = lerp(H * 0.5, constY, dive);

    ctx.save();
    ctx.fillStyle = '#080C12';
    ctx.fillRect(0, 0, W, H);

    ctx.translate(W * 0.5, H * 0.5);
    ctx.scale(zoom, zoom);
    ctx.translate(-camX, -camY);

    ctx.drawImage(baseTheater.canvas, 0, 0);

    // Immediate Frame-0 radial Ottoman expansion surge (0.0 -> 0.8s)
    const surge = easeOutQuart(clamp((t + 0.08) / 0.95, 0, 1));
    const rad = 180 + 1450 * surge;
    mctx.clearRect(0, 0, W, H);
    mctx.save();
    mctx.beginPath();
    mctx.arc(constX, constY, rad, 0, Math.PI * 2);
    mctx.clip();
    mctx.drawImage(ottomanLayer, 0, 0);
    mctx.restore();
    ctx.drawImage(maskBuf, 0, 0);

    // Byzantine violet enclave at Constantinople
    ctx.drawImage(byzLayer, 0, 0);

    // Water labels (Newsreader Italic)
    K.drawWaterLabel(ctx, W * 0.63, H * 0.22, 'BLACK SEA', 28, -0.04);
    K.drawWaterLabel(ctx, W * 0.285, H * 0.725, 'AEGEAN SEA', 24, 0.06);

    // Two converging pincer arrows across Europe & Anatolia
    const arrowP = easeOutCubic(clamp((t - 0.35) / 1.45, 0, 1));
    K.drawCampaignArrow(ctx, baseTheater.proj, [
      [25.6, 41.95], [27.3, 41.48], [28.74, 41.05],
    ], arrowP, { color: K.PALETTE.chronoGold, width: 15 });
    K.drawCampaignArrow(ctx, baseTheater.proj, [
      [32.0, 39.85], [30.4, 40.55], [29.18, 41.02],
    ], arrowP, { color: '#F3F6FA', width: 14 });

    // Target lock & polity labels
    K.drawTargetRings(ctx, constX, constY, 1.0, (t * 0.45) % 1, K.PALETTE.chronoGold);
    const [ox, oy] = baseTheater.proj.project(32.5, 39.2);
    K.drawPolityLabel(ctx, ox, oy, 'OTTOMAN EMPIRE', 42);
    const [ex, ey] = baseTheater.proj.project(24.0, 42.3);
    K.drawPolityLabel(ctx, ex, ey, 'RUMELIA', 30);

    K.drawCityPin(ctx, constX, constY - 64, 'CONSTANTINOPLE', { darkPill: true, align: 'right' });

    // Heraldic standard diamond at Edirne staging base (offset slightly north of Rumelia arrow shaft)
    const [edx, edy] = baseTheater.proj.project(26.75, 42.12);
    K.drawDiamondEmblem(ctx, edx, edy, 26, 'crescent', '#8E1B28', 'MEHMED II', 'left');

    ctx.restore();

    K.applyRadialVignette(ctx, W, H, 0.34);
  }

  // Beat 2: 2.5D Chiaroscuro Oil Cutaway
  function renderBeat2Cutaway(t) {
    const lt = Math.max(0, t - BEATS.b1End);
    const dur = BEATS.b2End - BEATS.b1End;
    E.drawPainterlyCutaway(ctx, W, H, siegeOil, {
      progress: clamp(lt / dur, 0, 1),
      timeSec: t,
      title: 'THEODOSIAN WALLS · 1453',
      titleAlpha: clamp((lt - 0.15) / 0.5, 0, 1),
      reconstructed: true,
      embers: true,
      zoomStart: 1.02,
      zoomEnd: 1.12,
      panX: -36,
      panY: -10,
    });
  }

  // Beat 3: Illuminated Warm Archival Vellum Chronicle Plate
  function renderBeat3Chronicle(t) {
    const lt = Math.max(0, t - BEATS.b2End);
    const dur = BEATS.b3End - BEATS.b2End;
    const hiProg = clamp((t - BEATS.hiStart) / BEATS.hiDur, 0, 1);
    const sealProg = clamp((t - BEATS.sealStart) / 0.55, 0, 1);
    E.drawChroniclePlate(ctx, W, H, {
      engravingImg,
      quoteLines: ['A single stone shot', 'shattered seven feet', 'of solid masonry.'],
      highlightLineIndex: 2,
      highlightProgress: hiProg,
      enterProgress: clamp(lt / 0.55, 0, 1),
      sealProgress: sealProg,
      driftProgress: clamp(lt / dur, 0, 1),
      ruleProgress: clamp((t - 13.75) / 1.15, 0, 1),
      citation: 'NICOLÒ BARBARO · VENETIAN DIARY, MAY 1453',
      sealText: '1453',
    });
  }

  // Beat 4: Obsidian Astrolabe Desk Force-Ratio System Diagram
  function renderBeat4System(t) {
    const lt = Math.max(0, t - BEATS.b3End);
    E.drawForceRatioDiagram(ctx, W, H, {
      title: 'Siege Balance at the Walls · 1453',
      ratioBadge: '≈ 10 : 1 NUMERICAL RATIO',
      progress: clamp((lt - 0.15) / 1.75, 0, 1),     // Completes right on "ten to one," (21.55s)
      breachRate: clamp((lt - 3.35) / 1.65, 0, 1),   // Sweeps across "rebuild the walls overnight." (23.0-24.9s)
    });
  }

  // Beat 5 Overlay: Pixel-locked brass ballistic arcs & spatial pin above Blender 5.2 Cycles PBR video
  function renderBeat5Overlay(t) {
    const lt = Math.max(0, t - BEATS.b4End);
    const maxIdx = camJson && camJson.frames ? camJson.frames.length - 1 : 0;
    const frameIdx = clamp(Math.round((lt / BEATS.b5Dur) * maxIdx), 0, maxIdx);
    const anchors =
      camJson && camJson.frames && camJson.frames[frameIdx]
        ? camJson.frames[frameIdx].anchors
        : (camJson && camJson.hero_anchors) || {
            breach_crest: [960, 480],
            bombard_muzzle: [940, 810],
            regiment_w2: [520, 770],
          };

    // Fallback still underneath in case video is not yet decoded on static preview
    if (dioramaHero && dioramaHero.complete && dioramaHero.naturalWidth > 0) {
      ctx.drawImage(dioramaHero, 0, 0, W, H);
    }

    const s1 = clamp((t - BEATS.shot1Start) / BEATS.shot1Dur, 0, 1);
    const s2 = clamp((t - BEATS.shot2Start) / BEATS.shot2Dur, 0, 1);
    const impactAge = t >= BEATS.shot1Start + BEATS.shot1Dur ? t - (BEATS.shot1Start + BEATS.shot1Dur) : -1;

    E.drawDioramaOverlay(octx, W, H, anchors, {
      pinLabel: 'ST. ROMANUS BREACH',
      pinSub: 'THEODOSIAN TRIPLE WALLS · 29 MAY 1453',
      pinProgress: clamp((lt - 0.50) / 0.55, 0, 1),
      shot1Progress: s1,
      shot2Progress: s2,
      impactAge,
    });
  }

  function renderAt(t) {
    octx.clearRect(0, 0, W, H);

    // Beat 1 -> Beat 2 -> Beat 3 (Warm Vellum Wipe) -> Beat 4 -> Beat 5
    const wipeStart = BEATS.b2End - 0.24;
    const wipeT = easeInOutCubic((t - wipeStart) / BEATS.wipeDur);

    if (t < BEATS.b1End) {
      renderBeat1Map(t);
    } else if (t < wipeStart + BEATS.wipeDur) {
      renderBeat2Cutaway(t);
      if (wipeT > 0) {
        const wipeX = lerp(W, 0, wipeT);
        ctx.save();
        if (wipeT < 1) {
          const sh = ctx.createLinearGradient(wipeX - 72, 0, wipeX, 0);
          sh.addColorStop(0, 'rgba(0,0,0,0)');
          sh.addColorStop(1, 'rgba(0,0,0,0.52)');
          ctx.fillStyle = sh;
          ctx.fillRect(wipeX - 72, 0, 72, H);
        }
        ctx.beginPath();
        ctx.rect(wipeX, 0, W - wipeX, H);
        ctx.clip();
        renderBeat3Chronicle(t);
        ctx.restore();
      }
    } else if (t < BEATS.b3End) {
      renderBeat3Chronicle(t);
    } else if (t < BEATS.b4End) {
      renderBeat4System(t);
    } else {
      renderBeat5Overlay(t);
    }

    // Crisp architectural dark shutter pulses on hard cuts (b1End, b3End, b4End)
    for (const cut of [BEATS.b1End, BEATS.b3End, BEATS.b4End]) {
      const sh = Math.exp(-Math.pow((t - cut) / 0.085, 2));
      if (sh > 0.02) {
        octx.fillStyle = `rgba(8, 12, 18, ${0.86 * sh})`;
        octx.fillRect(0, 0, W, H);
      }
    }
  }

  return { renderAt, BEATS };
}
