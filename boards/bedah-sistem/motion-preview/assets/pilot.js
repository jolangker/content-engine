/**
 * Bedah Sistem v2 — Deterministic 18.0s 16:9 Motion Preview Controller
 * Synced to verified Fish Audio V3 Indonesian narration + 3-Mood BGM + Cold Silence Drop + Medium Foley.
 *
 * Shot arc (zero PowerPoint slide frames):
 *   0.00 - 2.85 s : V2C Sinema B&W Full-Bleed Dusk Storefronts + Depth-Masked "SEBELAHAN" + 2-cut archival montage
 *   2.85 - 5.35 s : Photo-to-Desk Pull-Back Match-Cut -> V2A Meja Redaksi (< 15 METER + red marker 1 PASAR)
 *   5.35 - 10.75s : Overhead Desk Whip-Pan -> V2A Ink Data Sheet (Rp420 Jt vs Rp95 Jt + 14 vs 38 Bulan + 4.4x stamp)
 *  10.68 - 12.22s : Cold Silence Drop + Live Cross-Scene Dual-Lime Split-Shutter ("HUKUM HOTELLING")
 *  11.82 - 15.25s : V2B Diorama 3D Architectural Street (3D orbit/dolly + storefronts sliding to center equilibrium)
 *  15.10 - 18.00s : Studio Light-Down -> Obsidian Dark-Flip Spotlight ("50%+" + "TRAFIK TERBUKTI − BIAYA RISET")
 */

export function createPilotController(canvas) {
  const ctx = canvas.getContext('2d');
  const W = 1920;
  const H = 1080;
  const K = window.BedahSistemV2;

  function renderDeskAndCinema(t) {
    // Photo-to-desk pull-back match-cut (2.82 -> 3.56s) + overhead desk whip-pan (5.34 -> 6.08s)
    const pullP = K.easeInOutCubic(K.invLerp(2.82, 3.56, t));
    const panP = K.easeInOutCubic(K.invLerp(5.34, 6.08, t));
    const deskCamX = K.lerp(0, -1820, panP);
    const deskCamY = K.lerp(0, -18, panP);
    const deskZoom =
      K.lerp(1.0, 1.032, K.easeOutCubic(K.invLerp(3.56, 5.34, t))) +
      0.032 * K.easeOutCubic(K.invLerp(6.08, 10.75, t));

    // Render physical tactile paper desk whenever pullP > 0
    if (pullP > 0.001) {
      ctx.fillStyle = K.PALETTE.canvasPaper;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(W * 0.5, H * 0.5);
      ctx.scale(deskZoom, deskZoom);
      ctx.translate(-W * 0.5 + deskCamX, -H * 0.5 + deskCamY);

      K.drawCuttingMat(ctx, -200, -160, 4000, H + 160, 96);

      // --- DESK ZONE 1 (Right beside landed photo print): Torn Dossier (< 15 METER + 1 PASAR) ---
      const dIn = K.easeOutCubic(K.invLerp(3.02, 3.65, t));
      ctx.save();
      ctx.globalAlpha = dIn;
      const dx = 1350 + (1 - dIn) * 260;
      const dy = 540;
      K.drawTornDossier(ctx, dx, dy, 810, 670, 0.022, 11);

      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(0.022);
      // Editorial structural column bars (texture, not prose walls)
      ctx.fillStyle = '#E4E4E7';
      ctx.fillRect(-332, -262, 240, 16);
      ctx.fillRect(-332, -230, 410, 13);
      ctx.fillRect(-332, 200, 480, 13);
      ctx.fillRect(-332, 228, 340, 13);

      // Wet #A3E635 highlighter sweeping "< 15 METER" (3.38 -> 4.05s)
      const hl1 = K.easeOutCubic(K.invLerp(3.38, 4.05, t));
      K.drawWetHighlighter(ctx, -338, -148, 630, 148, hl1);
      ctx.fillStyle = K.PALETTE.inkDark;
      ctx.font = '800 108px "Space Grotesk", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('< 15 METER', -318, -72);

      // Hand-drawn #EF4444 red marker circling "1 PASAR YANG SAMA" (4.10 -> 4.92s)
      ctx.fillStyle = K.PALETTE.inkMuted;
      ctx.font = '700 48px "Space Grotesk", sans-serif';
      ctx.fillText('1 PASAR YANG SAMA', -312, 102);
      const pen1 = K.easeOutCubic(K.invLerp(4.10, 4.92, t));
      K.drawRedMarkerLoop(ctx, -28, 100, 326, 62, pen1, 9);
      ctx.restore();
      ctx.restore();

      // --- DESK ZONE 2 (Whip-Pan Target, x ~ 1820..3740): Receipt Comparison + Millimeter Ink Curve ---
      // Left: Taped crowd photo print top-left + overlapping cost dossier below-left
      K.drawTapedPhotoPrint(ctx, 2290, 345, 760, 455, -0.028, (g, iw, ih) => {
        K.drawArchivalCrowd(g, iw, ih);
      }, 1.0);

      // Cost comparison clipping card overlapping lower-left
      const cx2 = 2325, cy2 = 755;
      K.drawTornDossier(ctx, cx2, cy2, 800, 430, 0.016, 19);
      ctx.save();
      ctx.translate(cx2, cy2);
      ctx.rotate(0.016);

      // Row 1: Riset Sendiri Rp420 Jt + red marker circle (6.4 -> 7.6s)
      const r1P = K.easeOutCubic(K.invLerp(6.05, 6.85, t));
      ctx.globalAlpha = r1P;
      ctx.fillStyle = K.PALETTE.inkMuted;
      ctx.font = '600 28px "Sora", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('RISET SENDIRI', -330, -142);

      ctx.fillStyle = K.PALETTE.accentCoral;
      ctx.font = '700 68px "Space Grotesk", sans-serif';
      const val1 = Math.round(420 * K.easeOutCubic(K.invLerp(6.1, 7.15, t)));
      ctx.fillText(`Rp${val1} Jt`, -330, -72);

      const pen2 = K.easeOutCubic(K.invLerp(6.75, 7.55, t));
      K.drawRedMarkerLoop(ctx, -162, -72, 196, 52, pen2, 8);

      // Row 2: Menempel Lawan stacked symmetrically above Rp95 Jt + wet lime highlight (8.55 -> 9.45s)
      const r2P = K.easeOutCubic(K.invLerp(8.50, 9.05, t));
      if (r2P > 0.01) {
        ctx.globalAlpha = r2P;
        ctx.fillStyle = K.PALETTE.inkMuted;
        ctx.font = '600 28px "Sora", sans-serif';
        ctx.fillText('MENEMPEL LAWAN', -330, 26);

        const hl2 = K.easeOutCubic(K.invLerp(8.75, 9.45, t));
        K.drawWetHighlighter(ctx, -342, 58, 360, 88, hl2);
        ctx.fillStyle = K.PALETTE.inkDark;
        ctx.font = '700 68px "Space Grotesk", sans-serif';
        const val2 = Math.round(95 * K.easeOutCubic(K.invLerp(8.55, 9.25, t)));
        ctx.fillText(`Rp${val2} Jt`, -326, 104);
      }
      ctx.restore();

      // Right: Overlapping Millimeter-Grid Paper Sheet with self-drawing payback curve + tilted 4.4x stamp
      const mx = 3230, my = 540, mw = 860, mh = 760;
      K.drawMillimeterSheet(ctx, mx, my, mw, mh, -0.015);
      ctx.save();
      ctx.translate(mx, my);
      ctx.rotate(-0.015);

      ctx.fillStyle = K.PALETTE.inkDark;
      ctx.font = '800 44px "Sora", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('BALIK MODAL GERAI', -340, -295);

      // Dashed coral slow payback (38 Bulan)
      const slowP = K.easeOutCubic(K.invLerp(6.40, 8.15, t));
      ctx.strokeStyle = K.PALETTE.accentCoral;
      ctx.lineWidth = 7;
      ctx.setLineDash([16, 12]);
      ctx.beginPath();
      ctx.moveTo(-340, 215);
      ctx.lineTo(K.lerp(-340, 330, slowP), K.lerp(215, 85, slowP));
      ctx.stroke();
      ctx.setLineDash([]);

      // Self-drawing fast black/lime ink curve (14 Bulan)
      const fastP = K.easeOutCubic(K.invLerp(8.55, 9.85, t));
      const pts = [];
      for (let i = 0; i <= 36; i++) {
        const u = i / 36;
        pts.push([K.lerp(-340, 326, u), 215 - Math.pow(u, 1.85) * 410]);
      }
      K.drawInkCurve(ctx, pts, fastP);

      // Axis anchor label cleanly clear at bottom-right
      const yrA = K.easeOutCubic(K.invLerp(9.35, 9.85, t));
      if (yrA > 0.01) {
        ctx.save();
        ctx.globalAlpha = yrA;
        ctx.fillStyle = K.PALETTE.inkMuted;
        ctx.font = '700 32px "Space Grotesk", sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText('14 vs 38 BULAN', 332, 286);
        ctx.restore();
      }

      // Tilted physical lime stamp cleanly centered in open upper-left grid pocket (zero overlap!)
      const stScale = K.easeOutBack(K.invLerp(9.86, 10.32, t));
      K.drawTiltedStamp(ctx, -112, -108, '4.4x LEBIH HEMAT', K.PALETTE.accentLime, K.PALETTE.inkDark, -0.035, stScale, 34);
      ctx.restore();

      ctx.restore(); // end desk camera transform
    }

    // --- MATCH-CUT HERO: Full-Bleed B&W Dusk Storefronts shrinking cleanly into a taped photo on the desk! ---
    const kb = K.lerp(1.0, 1.075, K.easeOutCubic(K.invLerp(0.0, 2.82, t)));
    const s = K.lerp(kb, 0.415 * deskZoom, pullP);
    const px = K.lerp(W * 0.5, W * 0.5 + (520 - W * 0.5 + deskCamX) * deskZoom, pullP);
    const py = K.lerp(H * 0.5, H * 0.5 + (536 - H * 0.5 + deskCamY) * deskZoom, pullP);
    const rot = K.lerp(0, -0.042, pullP);

    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rot);
    ctx.scale(s, s);

    if (pullP > 0.04) {
      const bA = K.easeOutCubic(K.invLerp(0.08, 0.85, pullP));
      ctx.save();
      ctx.globalAlpha = bA;
      ctx.shadowColor = 'rgba(9, 9, 11, 0.24)';
      ctx.shadowBlur = 75;
      ctx.shadowOffsetX = 22;
      ctx.shadowOffsetY = 44;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(-W * 0.5 - 56, -H * 0.5 - 56, W + 112, H + 190);
      ctx.restore();
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(-W * 0.5, -H * 0.5, W, H);
    ctx.clip();
    ctx.translate(-W * 0.5, -H * 0.5);

    // Rapid 2-cut B&W archival montage inside Beat 1 (1.55 - 2.24 s) synced to shutter clicks!
    if (t >= 1.55 && t < 1.92) {
      const p1 = K.lerp(1.0, 1.06, K.invLerp(1.55, 1.92, t));
      ctx.save();
      ctx.translate(W * 0.5, H * 0.5); ctx.scale(p1, p1); ctx.translate(-W * 0.5, -H * 0.5);
      K.drawArchivalStoreAisle(ctx, W, H);
      ctx.restore();
    } else if (t >= 1.92 && t < 2.24) {
      const p2 = K.lerp(1.0, 1.06, K.invLerp(1.92, 2.24, t));
      ctx.save();
      ctx.translate(W * 0.5, H * 0.5); ctx.scale(p2, p2); ctx.translate(-W * 0.5, -H * 0.5);
      K.drawArchivalCrowd(ctx, W, H);
      ctx.restore();
    } else {
      const conv = K.easeOutCubic(K.invLerp(0.08, 1.25, t));
      const wordSlide = K.easeOutCubic(K.invLerp(0.12, 0.95, t));
      const wordAlpha = 1 - K.easeOutCubic(K.invLerp(0.35, 0.85, pullP));
      K.drawArchivalStreetStorefronts(ctx, W, H, {
        depthWord: 'SEBELAHAN',
        wordAlpha,
        wordSlide,
        converge: K.lerp(0.24, 1.0, conv)
      });
    }
    ctx.restore();

    // Masking tape strip appearing on corner once photo settles onto desk
    if (pullP > 0.62) {
      const tapeA = K.easeOutCubic(K.invLerp(0.62, 1.0, pullP));
      ctx.save();
      ctx.globalAlpha = tapeA;
      ctx.translate(-W * 0.5 + 85, -H * 0.5 - 20);
      ctx.rotate(-0.34);
      ctx.fillStyle = 'rgba(226, 225, 214, 0.86)';
      ctx.fillRect(-190, -48, 380, 96);
      ctx.restore();
    }
    ctx.restore();

    // Unified surface grain (film grain during full-bleed cinema -> tactile paper grain on desk)
    if (pullP < 0.5) {
      K.drawFilmGrain(ctx, W, H, t, 0.78);
    } else {
      K.drawPaperGrain(ctx, W, H, 0.85);
    }
  }

  function renderDioramaAndDarkFlip(t) {
    // 11.45 -> 18.00 s (localT = 0..6.55s)
    const localT = Math.max(0, t - 11.82);
    const darkMix = K.easeInOutCubic(K.invLerp(15.10, 15.78, t));
    const slideP = K.easeInOutCubic(K.invLerp(12.05, 14.10, t));

    K.renderHotellingStreet3D(ctx, W, H, localT, darkMix, { slideProgress: slideP });

    // Beat 5 (15.60 - 18.00 s): Obsidian Dark-Flip Spotlight Synthesis Lockup on right half!
    const synP = K.easeOutCubic(K.invLerp(15.58, 16.22, t));
    if (synP > 0.01) {
      const creep = K.lerp(0, -14, K.invLerp(16.22, 18.0, t));
      ctx.save();
      ctx.globalAlpha = synP;
      const sx = W * 0.545 + (1 - synP) * 44 + creep;

      // Vertical electric-lime accent rule
      ctx.fillStyle = K.PALETTE.accentLime;
      ctx.fillRect(sx - 36, H * 0.30, 9, 360 * synP);

      // Giant equilibrium hero figure (35% -> 50%+)
      const pctP = K.easeOutCubic(K.invLerp(15.65, 16.40, t));
      const pctNum = Math.round(35 + 15 * pctP);
      ctx.fillStyle = K.PALETTE.accentLime;
      ctx.font = '800 156px "Space Grotesk", sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(pctP > 0.94 ? '50%+' : `${pctNum}%`, sx, H * 0.40);

      // Tilted tactile 1-line formula strip
      const fScale = K.easeOutBack(K.invLerp(15.95, 16.55, t));
      K.drawTiltedStamp(
        ctx,
        sx + 345,
        H * 0.585,
        'TRAFIK TERBUKTI − BIAYA RISET',
        '#F7F7F8',
        K.PALETTE.inkDark,
        -0.016,
        fScale,
        38
      );
      ctx.restore();
    }

    K.drawPaperGrain(ctx, W, H, darkMix > 0.5 ? 0.55 : 0.35);
  }

  function renderAt(t) {
    ctx.clearRect(0, 0, W, H);

    // Live cross-scene compositing across Split-Shutter Bumper (10.68 -> 12.22s):
    // Before shutter peak midpoint (11.45s), draw outgoing desk scene; after 11.45s, draw live incoming 3D diorama!
    if (t < 11.45) {
      renderDeskAndCinema(t);
    } else {
      renderDioramaAndDarkFlip(t);
    }

    // Live Dual-Lime Split-Shutter Bumper (10.68 -> 12.22s) composited over active scenes (zero black flash!)
    if (t >= 10.68 && t <= 12.22) {
      const sp = K.invLerp(10.68, 12.22, t);
      K.drawSplitShutter(ctx, W, H, sp, 'HUKUM HOTELLING');
    }
  }

  return { renderAt };
}
