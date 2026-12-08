/**
 * Lines of Power — Sculpted 3-Tone Historical Miniature Silhouettes (v4)
 *
 * Non-cartoon war-room miniature icon library (`window.UnitIcons`).
 * Zero thick black cartoon outlines; zero abstract NATO X-boxes.
 * Every silhouette uses directional 315-degree top-left highlights, desaturated
 * three-tone faction enamel/timber/bronze shading, and soft SE grounded cast shadows.
 * 100% seek-deterministic (pure function of explicit time `t`).
 */
(function (global) {
  'use strict';

  const FACTIONS = {
    rome:      { light: '#4E8CD4', mid: '#2665AD', dark: '#143B6B' },
    carthage:  { light: '#DF4856', mid: '#BA2836', dark: '#6E141D' },
    ottoman:   { light: '#DC4654', mid: '#B92634', dark: '#6B131B' },
    byzantine: { light: '#9D6AC9', mid: '#7846A6', dark: '#422261' },
    macedon:   { light: '#5290D6', mid: '#2968B0', dark: '#153C6B' },
    persia:    { light: '#DEA248', mid: '#BC7F26', dark: '#6B4510' },
    mongol:    { light: '#54BBA8', mid: '#349987', dark: '#19574C' },
    venice:    { light: '#E29E48', mid: '#C07B28', dark: '#6E4311' },
    neutral:   { light: '#8E9AA8', mid: '#5D6976', dark: '#303942' },
  };

  function resolvePalette(factionOrPalette) {
    if (!factionOrPalette) return FACTIONS.rome;
    if (typeof factionOrPalette === 'string') {
      if (FACTIONS[factionOrPalette]) return FACTIONS[factionOrPalette];
      // Derive clean 3-tone fallback if caller passes a raw hex color
      return { light: factionOrPalette, mid: factionOrPalette, dark: '#1A222B' };
    }
    return {
      light: factionOrPalette.light || factionOrPalette.mid || '#4E8CD4',
      mid: factionOrPalette.mid || '#2665AD',
      dark: factionOrPalette.dark || '#143B6B',
    };
  }

  // 1. Sculpted Classical War Galley / Trireme
  function warship(ctx, pal, opts) {
    const o = opts || {};
    const t = o.t || 0;
    const oar = Math.sin(t * 7.8) * 2.3;
    ctx.save();
    if (o.flip) ctx.scale(-1, 1);

    if (o.wake) {
      for (let w = 0; w < 3; w++) {
        const wp = ((t * 1.65 + w * 0.33) % 1);
        ctx.strokeStyle = `rgba(196, 232, 255, ${(1 - wp) * 0.46})`;
        ctx.lineWidth = 1.6 - wp * 0.8;
        ctx.beginPath();
        ctx.moveTo(-15 - wp * 12, 8.2); ctx.lineTo(-26 - wp * 22, 3.2 - wp * 5);
        ctx.moveTo(-15 - wp * 12, 9.6); ctx.lineTo(-26 - wp * 22, 14.8 + wp * 5);
        ctx.stroke();
      }
    }

    ctx.fillStyle = 'rgba(4, 11, 20, 0.46)';
    ctx.beginPath(); ctx.ellipse(1, 11.2, 21, 3.6, 0, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = 'rgba(222, 204, 164, 0.82)';
    ctx.lineWidth = 1.15;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 3.4, 7.2);
      ctx.lineTo(i * 3.4 - 2.6 + oar, 12.8);
      ctx.stroke();
    }

    const hullG = ctx.createLinearGradient(0, 1, 0, 10);
    hullG.addColorStop(0, pal.light);
    hullG.addColorStop(0.55, pal.mid);
    hullG.addColorStop(1, pal.dark);
    ctx.fillStyle = hullG;
    ctx.beginPath();
    ctx.moveTo(-18, 1.5);
    ctx.quadraticCurveTo(-20.5, -4, -15.5, -6.5);
    ctx.quadraticCurveTo(-16.5, -1, -13.5, 3);
    ctx.lineTo(13.5, 3);
    ctx.lineTo(23.5, 6.2);
    ctx.lineTo(14, 9.6);
    ctx.lineTo(-14.5, 9.6);
    ctx.closePath();
    ctx.fill();

    // Lit bronze prow ram + gunwale rim
    ctx.fillStyle = '#E5BE68';
    ctx.beginPath(); ctx.moveTo(16, 4.4); ctx.lineTo(23.5, 6.2); ctx.lineTo(16.5, 8.2); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 245, 224, 0.40)';
    ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.moveTo(-13.5, 3.6); ctx.lineTo(15, 3.6); ctx.stroke();

    ctx.strokeStyle = '#C8B084';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, 3); ctx.lineTo(0, -16.5); ctx.stroke();

    const sailG = ctx.createLinearGradient(-9, -12, 12, 2);
    sailG.addColorStop(0, '#F7F3E9');
    sailG.addColorStop(0.65, '#E4DCCA');
    sailG.addColorStop(1, '#B5AD9E');
    ctx.fillStyle = sailG;
    ctx.beginPath();
    ctx.moveTo(-9.5, -12.5);
    ctx.quadraticCurveTo(2.5, -13.5, 10.5, -11.2);
    ctx.quadraticCurveTo(13.5, -4.5, 9.2, 1.2);
    ctx.quadraticCurveTo(2, -1.2, -9.2, 1.2);
    ctx.quadraticCurveTo(-5, -5.2, -9.5, -12.5);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = pal.mid;
    ctx.beginPath();
    ctx.moveTo(-7.2, -7.2); ctx.quadraticCurveTo(3, -8.2, 10.8, -6.5);
    ctx.lineTo(10.5, -3.8); ctx.quadraticCurveTo(2.8, -5.2, -6.8, -4.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // 2. Sculpted Trade Caravel / Merchant Ship
  function merchantShip(ctx, pal, opts) {
    const o = opts || {};
    const t = o.t || 0;
    const rock = Math.sin(t * 2.8) * 0.03;
    ctx.save();
    if (o.flip) ctx.scale(-1, 1);
    ctx.rotate(rock);
    ctx.fillStyle = 'rgba(4, 11, 20, 0.42)';
    ctx.beginPath(); ctx.ellipse(0, 10.8, 16, 3.4, 0, 0, Math.PI * 2); ctx.fill();

    const hg = ctx.createLinearGradient(0, 1, 0, 10);
    hg.addColorStop(0, '#A87444');
    hg.addColorStop(1, '#54371F');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(-15, 1.5); ctx.lineTo(14.5, 2.2); ctx.lineTo(10.5, 9.6); ctx.lineTo(-11.5, 9.6);
    ctx.closePath(); ctx.fill();

    [[-3, -14.5, 6.5, 0.5], [7.5, -9.2, 13.5, 1.4]].forEach(([mx, ty, rx, by]) => {
      const sg = ctx.createLinearGradient(mx - 4, ty, rx, by);
      sg.addColorStop(0, '#F5EFE0');
      sg.addColorStop(1, '#BDB29C');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.moveTo(mx, ty);
      ctx.quadraticCurveTo(rx + 3.2, (ty + by) * 0.5, rx, by);
      ctx.lineTo(mx - 3.5, by);
      ctx.closePath(); ctx.fill();
    });
    ctx.restore();
  }

  // 3. Forged Iron Harbor Chain / Naval Blockade (twin stone chain towers + heavy iron links)
  function blockade(ctx, pal, opts) {
    const t = (opts && opts.t) || 0;
    const sway = Math.sin(t * 3.0) * 0.8;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 10, 18, 0.46)';
    ctx.beginPath(); ctx.ellipse(0, 8, 22, 4, 0, 0, Math.PI * 2); ctx.fill();

    // Twin limestone harbor bastion posts (315-deg split lighting)
    [-18, 18].forEach((px) => {
      ctx.fillStyle = '#DCD4C2'; ctx.fillRect(px - 4, -10, 4.2, 16);
      ctx.fillStyle = '#8F8677'; ctx.fillRect(px + 0.2, -10, 3.8, 16);
      ctx.fillStyle = '#EAE3D2'; ctx.fillRect(px - 4.6, -12.5, 9.2, 2.6);
    });

    // Forged bronze/iron chain links slung across harbor mouth
    for (let i = -2; i <= 2; i++) {
      const lx = i * 6.8;
      const ly = 1.6 - (i * i) * 0.65 + sway * (1 - Math.abs(i) * 0.28);
      ctx.strokeStyle = i % 2 === 0 ? '#D9A74A' : '#B8C4D2';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.ellipse(lx, ly, 4.2, 2.5, i * 0.14, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Faction warning pennant on east bastion
    ctx.fillStyle = pal.light;
    ctx.beginPath(); ctx.moveTo(18, -12.5); ctx.lineTo(18, -19.5); ctx.lineTo(25, -17.2); ctx.lineTo(18, -15); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 4. Sculpted Multi-Rank Infantry Cohort (curved shields, metallic helms, tapered spears)
  function infantry(ctx, pal, opts) {
    const o = opts || {};
    const t = o.t || 0;
    const rCount = o.ranks || 1;
    const bob = Math.sin(t * 7.5) * 0.4;
    ctx.save();
    ctx.fillStyle = 'rgba(4, 9, 14, 0.42)';
    ctx.beginPath();
    ctx.ellipse(2, 9 + (rCount - 1) * 5, 19, 4.5 + (rCount - 1) * 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    for (let r = 0; r < rCount; r++) {
      const ry = (r - (rCount - 1) * 0.5) * 8 + bob;
      const rxOff = (r % 2) * 1.5;

      for (let i = 0; i < 4; i++) {
        const sx = -10.5 + i * 7 + rxOff;
        const tipX = sx + 3.2, tipY = ry - 18.5;
        ctx.strokeStyle = 'rgba(214, 198, 166, 0.78)';
        ctx.lineWidth = 1.25;
        ctx.beginPath(); ctx.moveTo(sx, ry + 5); ctx.lineTo(tipX, tipY + 4); ctx.stroke();
        ctx.fillStyle = '#E6EEF5';
        ctx.beginPath();
        ctx.moveTo(tipX + 0.5, tipY - 1.5);
        ctx.lineTo(tipX - 1.1, tipY + 4.2);
        ctx.lineTo(tipX + 1.4, tipY + 4.2);
        ctx.closePath(); ctx.fill();
      }

      [-8.5, 0, 8.5].forEach((sx, idx) => {
        const x = sx + rxOff, y = ry + (idx === 1 ? 1.1 : 0);
        ctx.fillStyle = '#8F9AA6';
        ctx.beginPath(); ctx.arc(x, y - 5.2, 3.4, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#DCE4EC';
        ctx.beginPath(); ctx.arc(x - 0.9, y - 6.0, 1.8, Math.PI, 0); ctx.closePath(); ctx.fill();
        ctx.fillStyle = pal.mid;
        ctx.beginPath(); ctx.ellipse(x - 0.5, y - 9.0, 2.5, 1.3, -0.25, 0, Math.PI * 2); ctx.fill();

        const sg = ctx.createLinearGradient(x - 4.5, y - 3.5, x + 4.5, y + 10);
        sg.addColorStop(0, pal.light);
        sg.addColorStop(0.55, pal.mid);
        sg.addColorStop(1, pal.dark);
        ctx.fillStyle = sg;
        ctx.beginPath(); ctx.roundRect(x - 4.3, y - 3.2, 8.6, 12.8, 1.5); ctx.fill();

        ctx.strokeStyle = 'rgba(255, 248, 232, 0.34)';
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(x - 4.1, y + 8.5); ctx.lineTo(x - 4.1, y - 3.0); ctx.lineTo(x + 3.6, y - 3.0);
        ctx.stroke();

        ctx.fillStyle = '#DFC48A';
        ctx.beginPath(); ctx.arc(x, y + 3.2, 1.4, 0, Math.PI * 2); ctx.fill();
      });
    }
    ctx.restore();
  }

  // 5. Sculpted Galloping Cavalry / Mounted Lancers
  function cavalry(ctx, pal, opts) {
    const o = opts || {};
    const t = o.t || 0;
    const ph = t * 13.5;
    const s1 = Math.sin(ph), s2 = Math.cos(ph);
    ctx.save();
    if (o.flip) ctx.scale(-1, 1);

    ctx.fillStyle = 'rgba(4, 9, 14, 0.42)';
    ctx.beginPath(); ctx.ellipse(1, 12.5, 17, 3.6, 0, 0, Math.PI * 2); ctx.fill();

    ctx.strokeStyle = '#9D8E78'; ctx.lineWidth = 2.0; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-12.5, 0); ctx.quadraticCurveTo(-19, -1.5 + s1 * 1.4, -21, 3.8); ctx.stroke();

    // Far shaded legs
    ctx.strokeStyle = '#8F826E'; ctx.lineWidth = 2.1; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(6.5, 3); ctx.lineTo(9.5 - s2 * 3, 7); ctx.lineTo(13 - s1 * 3.5, 11.2);
    ctx.moveTo(-7.5, 3); ctx.lineTo(-10.5 + s2 * 3, 7.2); ctx.lineTo(-13.5 + s1 * 3.5, 11.4);
    ctx.stroke();

    const hg = ctx.createLinearGradient(-10, -10, 10, 8);
    hg.addColorStop(0, '#E8DFCC');
    hg.addColorStop(0.55, '#C4B79E');
    hg.addColorStop(1, '#7D705C');
    ctx.fillStyle = hg;
    ctx.beginPath();
    ctx.moveTo(-12.5, 0.5);
    ctx.quadraticCurveTo(-8, -3.5, -1, -2.2);
    ctx.quadraticCurveTo(4, -2.5, 9.5, -9.5);
    ctx.lineTo(14.5, -9.2);
    ctx.lineTo(17.8, -4.8);
    ctx.lineTo(14.8, -2.6);
    ctx.quadraticCurveTo(11.5, -0.5, 10, 3.5);
    ctx.quadraticCurveTo(2, 5.8, -8, 4.8);
    ctx.quadraticCurveTo(-13, 4.0, -12.5, 0.5);
    ctx.closePath();
    ctx.fill();

    // Near lit legs
    ctx.strokeStyle = '#DDD2BC'; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(7.5, 3); ctx.lineTo(11.5 + s1 * 3.2, 7.2); ctx.lineTo(15.2 + s2 * 3.6, 11.2);
    ctx.moveTo(-8.5, 3); ctx.lineTo(-12.5 - s1 * 3.2, 7.2); ctx.lineTo(-16.2 - s2 * 3.6, 11.0);
    ctx.stroke();

    const rg = ctx.createLinearGradient(-6, -14, 4, 2);
    rg.addColorStop(0, pal.light);
    rg.addColorStop(0.6, pal.mid);
    rg.addColorStop(1, pal.dark);
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.moveTo(-7, -2.5); ctx.lineTo(4.5, -2); ctx.lineTo(3, 3.5); ctx.lineTo(-6.5, 3); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-3, -2); ctx.lineTo(2.5, -9.8); ctx.lineTo(-2.2, -10.8);
    ctx.quadraticCurveTo(-9, -8.5 + s1 * 0.9, -15, -5.2 + s1 * 1.4);
    ctx.quadraticCurveTo(-8.5, -3.5, -3, -2);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#D5BC84';
    ctx.beginPath();
    ctx.moveTo(-1.2, -10.5); ctx.quadraticCurveTo(-0.5, -14.8, 3.2, -13.6);
    ctx.lineTo(4.4, -10.8); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = pal.light; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-0.5, -13.5); ctx.quadraticCurveTo(-5.5, -14.5 + s1 * 0.8, -8.5, -11.5); ctx.stroke();

    ctx.strokeStyle = '#E8DAB8'; ctx.lineWidth = 1.45;
    ctx.beginPath(); ctx.moveTo(-7, -6.2); ctx.lineTo(24, -10.4); ctx.stroke();
    ctx.fillStyle = '#F2F6FA';
    ctx.beginPath(); ctx.moveTo(27.5, -10.9); ctx.lineTo(22.5, -11.7); ctx.lineTo(22.8, -9.2); ctx.closePath(); ctx.fill();
    ctx.fillStyle = pal.light;
    ctx.beginPath(); ctx.moveTo(20, -9.8); ctx.lineTo(13, -6.5 + s1 * 0.9); ctx.lineTo(14.5, -9.8); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 6. Sculpted Composite Bowmen / Archers
  function archers(ctx, pal, opts) {
    const o = opts || {};
    ctx.save();
    if (o.flip) ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(4, 9, 14, 0.42)';
    ctx.beginPath(); ctx.ellipse(0, 12, 14, 3.4, 0, 0, Math.PI * 2); ctx.fill();

    // Sculpted laminate recurve bow stave
    const bg = ctx.createLinearGradient(-4, -15, 11, 15);
    bg.addColorStop(0, '#E8C472'); bg.addColorStop(1, '#8C6226');
    ctx.strokeStyle = bg; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-3, -15); ctx.quadraticCurveTo(10, -8, 10, 0); ctx.quadraticCurveTo(10, 8, -3, 15);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(240, 232, 212, 0.72)'; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-3, -15); ctx.lineTo(-11, 0); ctx.lineTo(-3, 15); ctx.stroke();

    ctx.strokeStyle = '#EDE4D0'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(18, 0); ctx.stroke();
    ctx.fillStyle = '#F2F6FA';
    ctx.beginPath(); ctx.moveTo(21.5, 0); ctx.lineTo(15, -2.8); ctx.lineTo(15, 2.8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = pal.light;
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-17.5, -3.6); ctx.lineTo(-10, -2); ctx.lineTo(-10, 2); ctx.lineTo(-17.5, 3.6); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 7. Sculpted War Elephant with Timber Howdah
  function elephant(ctx, pal, opts) {
    const o = opts || {};
    ctx.save();
    if (o.flip) ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(4, 9, 14, 0.46)';
    ctx.beginPath(); ctx.ellipse(1, 12.2, 18, 3.8, 0, 0, Math.PI * 2); ctx.fill();

    // Sculpted timber war howdah tower
    const tw = ctx.createLinearGradient(-7, -15, 6, -5);
    tw.addColorStop(0, pal.light); tw.addColorStop(1, pal.dark);
    ctx.fillStyle = tw; ctx.fillRect(-7, -14, 12, 9);
    ctx.fillStyle = '#DFC078'; ctx.fillRect(-8, -15.5, 14, 2.2);

    // 3-tone elephant body silhouette
    const eg = ctx.createLinearGradient(-12, -8, 12, 11);
    eg.addColorStop(0, '#B5BEC8'); eg.addColorStop(0.55, '#86909C'); eg.addColorStop(1, '#4C5560');
    ctx.fillStyle = eg;
    ctx.beginPath();
    ctx.moveTo(-14.5, -1);
    ctx.quadraticCurveTo(-12, -8.5, 6, -7.2);
    ctx.quadraticCurveTo(13.5, -7, 15.5, -2);
    ctx.quadraticCurveTo(20.5, 0, 21.5, -5.2);
    ctx.quadraticCurveTo(19.5, 3, 13.5, 3.2);
    ctx.lineTo(12.2, 11.2); ctx.lineTo(7.4, 11.2); ctx.lineTo(6.2, 5.2);
    ctx.lineTo(-6.2, 5.2); ctx.lineTo(-7.4, 11.2); ctx.lineTo(-12.2, 11.2); ctx.lineTo(-14.5, 3.2);
    ctx.closePath(); ctx.fill();

    ctx.strokeStyle = '#F7F3E6'; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(12, 0.2); ctx.quadraticCurveTo(18, 2.2, 20.5, -1.2); ctx.stroke();

    ctx.fillStyle = pal.mid;
    ctx.beginPath(); ctx.roundRect(-8, -5.5, 13, 6.8, 1.5); ctx.fill();
    ctx.restore();
  }

  // 8. Sculpted Limestone Watchtower / Fortified City
  function fortress(ctx, pal) {
    ctx.save();
    ctx.fillStyle = 'rgba(4, 9, 14, 0.46)';
    ctx.beginPath(); ctx.ellipse(4, 6, 15, 3.8, 0, 0, Math.PI * 2); ctx.fill();

    // Curtain wall
    ctx.fillStyle = '#C9C0AE'; ctx.fillRect(-11, -3, 22, 11);
    ctx.fillStyle = '#8F8778'; ctx.fillRect(0, -3, 11, 11);

    // Twin 315-deg lit limestone bastion towers
    [-14, 6].forEach((tx) => {
      ctx.fillStyle = '#E2DAC9'; ctx.fillRect(tx, -12, 4.4, 20);
      ctx.fillStyle = '#968D7D'; ctx.fillRect(tx + 4.4, -12, 3.8, 20);
      ctx.fillStyle = '#EDE6D6'; ctx.fillRect(tx - 0.8, -15, 3.2, 3.2);
      ctx.fillStyle = '#A89F8F'; ctx.fillRect(tx + 5.8, -15, 3.2, 3.2);
    });
    // Recessed dark gate arch
    ctx.fillStyle = '#182028';
    ctx.beginPath(); ctx.moveTo(-3.4, 8); ctx.lineTo(-3.4, 2); ctx.arc(0, 2, 3.4, Math.PI, 0); ctx.lineTo(3.4, 8); ctx.closePath(); ctx.fill();

    // Pennant on east tower
    ctx.strokeStyle = '#D9C08B'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(10, -15); ctx.lineTo(10, -24); ctx.stroke();
    ctx.fillStyle = pal.light;
    ctx.beginPath(); ctx.moveTo(10, -24); ctx.lineTo(19, -21.5); ctx.lineTo(10, -19); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  // 9. Sculpted Bronze Siege Bombard / Artillery
  function siege(ctx, pal, opts) {
    const o = opts || {};
    ctx.save();
    if (o.flip) ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(4, 9, 14, 0.45)';
    ctx.beginPath(); ctx.ellipse(0, 11.8, 17, 3.5, 0, 0, Math.PI * 2); ctx.fill();

    const bg = ctx.createLinearGradient(-12, -8, 14, 6);
    bg.addColorStop(0, '#DFC076'); bg.addColorStop(0.55, '#9F7B38'); bg.addColorStop(1, '#59421B');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.moveTo(-14, 1); ctx.lineTo(13, -10); ctx.lineTo(16, -3.5); ctx.lineTo(-10, 7.5);
    ctx.closePath(); ctx.fill();

    ctx.fillStyle = '#6E4828'; ctx.fillRect(-14, 4, 16, 4.8);
    ctx.strokeStyle = '#8F633C'; ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(0, 7.2, 5.8, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#DFC48A'; ctx.beginPath(); ctx.arc(0, 7.2, 1.8, 0, Math.PI * 2); ctx.fill();

    if (o.firing !== false) {
      const fg = ctx.createRadialGradient(18, -7.5, 0.5, 18, -7.5, 6);
      fg.addColorStop(0, '#FFF7CC'); fg.addColorStop(0.5, '#F08B3E'); fg.addColorStop(1, 'rgba(240,139,62,0)');
      ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(18, -7.5, 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // 10. Sculpted Imperial Crown
  function crown(ctx, pal) {
    ctx.save();
    ctx.fillStyle = 'rgba(4, 9, 14, 0.42)';
    ctx.beginPath(); ctx.ellipse(0, 10.5, 15, 3.4, 0, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = pal.dark;
    ctx.beginPath(); ctx.ellipse(0, -1, 10.5, 7.5, 0, Math.PI, 0); ctx.fill();

    const cg = ctx.createLinearGradient(-14, -10, 14, 8);
    cg.addColorStop(0, '#F5DA8C'); cg.addColorStop(0.55, '#D4A13B'); cg.addColorStop(1, '#855E17');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(-14, 8); ctx.lineTo(-16, -6); ctx.lineTo(-7, 0);
    ctx.lineTo(0, -11); ctx.lineTo(7, 0); ctx.lineTo(16, -6); ctx.lineTo(14, 8);
    ctx.closePath(); ctx.fill();

    [-7.5, 0, 7.5].forEach((jx) => {
      ctx.fillStyle = jx === 0 ? '#F2F4F6' : pal.light;
      ctx.beginPath(); ctx.arc(jx, 4.4, 1.8, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }

  // 11. Sculpted Ox-Drawn Supply Wagon
  function wagon(ctx, pal, opts) {
    const o = opts || {};
    const t = o.t || 0;
    ctx.save();
    if (o.flip) ctx.scale(-1, 1);
    ctx.fillStyle = 'rgba(4, 9, 14, 0.44)';
    ctx.beginPath(); ctx.ellipse(0, 12.2, 19, 3.5, 0, 0, Math.PI * 2); ctx.fill();

    const cg = ctx.createLinearGradient(-12, -12, 10, 3);
    cg.addColorStop(0, '#EFE9DA'); cg.addColorStop(0.6, '#CFC5B0'); cg.addColorStop(1, '#8E8371');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(-14, 2); ctx.quadraticCurveTo(-14, -12.5, -1, -12.5);
    ctx.quadraticCurveTo(12, -12.5, 12, 2); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = 'rgba(56, 46, 36, 0.24)'; ctx.lineWidth = 1.0;
    [-6.5, 2.5].forEach(rx => { ctx.beginPath(); ctx.moveTo(rx, -11.8); ctx.lineTo(rx, 2); ctx.stroke(); });

    ctx.fillStyle = '#6E4A2C'; ctx.fillRect(-15, 1.2, 29, 5.2);
    ctx.fillStyle = '#9B6E44'; ctx.fillRect(-15, 1.2, 29, 1.4);
    ctx.strokeStyle = '#B89E78'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(14, 3.8); ctx.lineTo(22.5, 4.2); ctx.stroke();

    [-9, 7.5].forEach((wx) => {
      ctx.save(); ctx.translate(wx, 8.0); ctx.rotate(t * 3.4);
      ctx.strokeStyle = '#8F643E'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, 4.8, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#C9B188'; ctx.lineWidth = 0.9;
      for (let a = 0; a < 4; a++) {
        const ang = a * Math.PI / 4;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * -4.2, Math.sin(ang) * -4.2);
        ctx.lineTo(Math.cos(ang) * 4.2, Math.sin(ang) * 4.2);
        ctx.stroke();
      }
      ctx.fillStyle = '#DFC48A'; ctx.beginPath(); ctx.arc(0, 0, 1.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    });
    ctx.restore();
  }

  // 12. Sculpted Treasury / Coin Stack & Trade Pouch
  function treasury(ctx, pal) {
    ctx.save();
    ctx.fillStyle = 'rgba(4, 9, 14, 0.44)';
    ctx.beginPath(); ctx.ellipse(0, 11.5, 16, 3.4, 0, 0, Math.PI * 2); ctx.fill();

    const pg = ctx.createLinearGradient(-12, -6, 6, 10);
    pg.addColorStop(0, pal.light); pg.addColorStop(1, pal.dark);
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.moveTo(-9, -6); ctx.quadraticCurveTo(-15, 8, -4, 10); ctx.lineTo(5, 10);
    ctx.quadraticCurveTo(10, 4, 4, -6); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#D9A74A'; ctx.fillRect(-7, -8, 10, 2.5);

    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = i === 3 ? '#F7E29C' : (i % 2 === 0 ? '#D4A13B' : '#B58425');
      ctx.beginPath(); ctx.ellipse(8.5, 8.2 - i * 3.2, 6.8, 2.7, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  const RENDERERS = {
    warship,
    merchantShip,
    blockade,
    infantry,
    cavalry,
    archers,
    elephant,
    fortress,
    siege,
    crown,
    wagon,
    treasury,
  };

  function draw(ctx, iconKey, x, y, scaleOrOpts, factionOrPalette, opts) {
    const fn = RENDERERS[iconKey];
    if (!fn) return;
    let sc = 1;
    let fac = factionOrPalette;
    let o = opts || {};
    if (scaleOrOpts && typeof scaleOrOpts === 'object') {
      o = scaleOrOpts;
      sc = o.scale == null ? 1 : o.scale;
      fac = o.faction != null ? o.faction : o.palette;
    } else if (typeof scaleOrOpts === 'number') {
      sc = scaleOrOpts;
    }
    const pal = resolvePalette(fac);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc || 1, sc || 1);
    fn(ctx, pal, o);
    ctx.restore();
  }

  global.UnitIcons = {
    FACTIONS,
    RENDERERS,
    resolvePalette,
    draw,
  };
})(window);
