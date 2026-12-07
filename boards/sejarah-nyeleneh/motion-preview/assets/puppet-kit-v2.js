/**
 * Sejarah Nyeleneh v2 (Kronik Antah Barata) — Upgraded Dynamic Volumetric 2D Cutout Character Kit
 * Replaces simple stickmen with power-contrast illustrated Nusantara characters:
 * - Officials (raja, patih, hakim): broad-shouldered editorial caricature silhouettes, pompous jaw/mustache,
 *   beskap/official blazers, gold epaulettes, capes, sashes, medals, chunky boots, crown/peci.
 * - Citizens & Guards (rakyat, guard): nimble expressive chibi/storybook Nusantara proportions,
 *   tapered sleeves, batik/plaid sarongs, neck scarves, ribbed bamboo caping, chunky sandals/shoes.
 * Every pose, squash/stretch, expression, cape flutter, and flying hat derives deterministically from t.
 */

export const PALETTE_V2 = {
  ink: "#130016",
  skinWarm: "#F3DBC2",
  skinShade: "#DFC0A6",
  royalCrimson: "#B9332A",
  royalCrimsonShade: "#8C231D",
  patihNavy: "#2D3C5C",
  patihNavyShade: "#1D2840",
  hakimMaroon: "#5B2336",
  hakimMaroonShade: "#3F1725",
  guardCobalt: "#3B5C8C",
  guardCobaltShade: "#2A4368",
  rakyatTeal: "#4E7C60",
  rakyatTealShade: "#365A44",
  rakyatSlate: "#4E7299",
  rakyatSlateShade: "#385473",
  brassGold: "#E7BF31",
  goldBright: "#FFE07A",
  woodWarm: "#9B6434",
  woodDark: "#6D4422",
  sweatBlue: "#8FD8FF",
};

function drawVolumetricLimb(ctx, x1, y1, x2, y2, w1, w2, fill, cuffFill = null) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  ctx.fillStyle = fill;
  ctx.strokeStyle = PALETTE_V2.ink;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(x1 + nx * w1, y1 + ny * w1);
  ctx.lineTo(x2 + nx * w2, y2 + ny * w2);
  ctx.arc(x2, y2, w2, Math.atan2(ny, nx), Math.atan2(-ny, -nx), false);
  ctx.lineTo(x1 - nx * w1, y1 - ny * w1);
  ctx.arc(x1, y1, w1, Math.atan2(-ny, -nx), Math.atan2(ny, nx), false);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  if (cuffFill) {
    ctx.fillStyle = cuffFill;
    ctx.beginPath();
    ctx.arc(x2, y2, w2 * 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
}

/**
 * Render one upgraded volumetric Nusantara character onto a 512x640 canvas.
 * Feet anchor cleanly at bottom-center (256, 598) for exact y=0 grounding in Three.js.
 */
export function renderAntahBarataCharacter(ctx, opts = {}) {
  const {
    role = "raja", // 'raja' | 'patih' | 'hakim' | 'rakyat' | 'guard'
    variant = 0, // alternate citizen shirt colors
    expr = "deadpan", // 'deadpan' | 'smug' | 'shocked' | 'panic' | 'lookUp' | 'laugh'
    sqX = 1,
    sqY = 1,
    lean = 0,
    headTilt = 0,
    lArmAng = 0.55,
    rArmAng = -0.55,
    lLegAng = 0.06,
    rLegAng = -0.06,
    hatPopY = 0,
    hatSpin = 0,
    capeWave = 0,
    prop = null, // 'scissors' | 'stamp' | 'gavel' | 'scroll' | 'coinBag'
    propState = 0,
    facing = 1,
  } = opts;

  const INK = PALETTE_V2.ink;
  const isOfficial = role === "raja" || role === "patih" || role === "hakim";

  ctx.clearRect(0, 0, 512, 640);
  ctx.save();
  ctx.translate(256, 598);
  ctx.scale(facing * sqX, sqY);
  ctx.rotate(lean);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Power-contrast silhouette proportions: broad caricature officials vs nimble expressive citizens
  const shoulderW = isOfficial ? 98 : 70;
  const waistW = isOfficial ? 78 : 62;
  const torsoTop = isOfficial ? -294 : -308;
  const hipY = isOfficial ? -132 : -142;
  const headY = isOfficial ? -378 : -388;
  const headRx = isOfficial ? 78 : 76;
  const headRy = isOfficial ? 82 : 74;

  const coatCol =
    role === "raja"
      ? PALETTE_V2.royalCrimson
      : role === "patih"
        ? PALETTE_V2.patihNavy
        : role === "hakim"
          ? PALETTE_V2.hakimMaroon
          : role === "guard"
            ? PALETTE_V2.guardCobalt
            : variant % 2 === 0
              ? PALETTE_V2.rakyatTeal
              : PALETTE_V2.rakyatSlate;

  const coatShade =
    role === "raja"
      ? PALETTE_V2.royalCrimsonShade
      : role === "patih"
        ? PALETTE_V2.patihNavyShade
        : role === "hakim"
          ? PALETTE_V2.hakimMaroonShade
          : role === "guard"
            ? PALETTE_V2.guardCobaltShade
            : variant % 2 === 0
              ? PALETTE_V2.rakyatTealShade
              : PALETTE_V2.rakyatSlateShade;

  const pantCol = role === "rakyat" ? "#334658" : "#24212C";
  const skin = PALETTE_V2.skinWarm;
  const skinShade = PALETTE_V2.skinShade;

  // 0. Fluttering cape behind officials
  if (isOfficial) {
    ctx.fillStyle = role === "raja" ? "#841E1A" : role === "hakim" ? "#3B1320" : "#1D2840";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-shoulderW * 0.84, torsoTop + 16);
    ctx.quadraticCurveTo(
      -shoulderW * 1.42 + capeWave * 28,
      (torsoTop + hipY) * 0.5,
      -shoulderW * 1.2 + capeWave * 44,
      hipY + 72
    );
    ctx.quadraticCurveTo(0, hipY + 94, shoulderW * 1.12 + capeWave * 24, hipY + 68);
    ctx.lineTo(shoulderW * 0.84, torsoTop + 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // 1. Volumetric legs & chunky illustrated boots/sandals
  function drawLeg(hipX, ang) {
    const legLen = Math.abs(hipY) - 24;
    const fx = hipX + Math.sin(ang) * legLen;
    const fy = hipY + Math.cos(ang) * legLen;
    drawVolumetricLimb(ctx, hipX, hipY, fx, fy, 24, 18, pantCol);
    ctx.save();
    ctx.translate(fx, fy + 10);
    ctx.rotate(ang * 0.45);
    ctx.fillStyle = role === "rakyat" ? PALETTE_V2.woodDark : "#221C26";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(10, 4, 30, 15, 0, Math.PI, 0);
    ctx.lineTo(40, 14);
    ctx.lineTo(-20, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = isOfficial ? PALETTE_V2.brassGold : "rgba(255,255,255,0.22)";
    ctx.fillRect(0, -4, 14, 7);
    ctx.restore();
  }
  drawLeg(-28, lLegAng);
  drawLeg(28, rLegAng);

  // 2. Back arm (left)
  {
    const sx = -shoulderW * 0.82;
    const sy = torsoTop + 34;
    const ex = sx - Math.sin(lArmAng) * 98;
    const ey = sy + Math.cos(lArmAng) * 98;
    drawVolumetricLimb(ctx, sx, sy, ex, ey, 22, 16, coatShade, skin);
  }

  // 3. Layered Nusantara torso (beskap, blazer, robes, batik sarong)
  ctx.fillStyle = coatCol;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(-shoulderW, torsoTop + 18);
  ctx.quadraticCurveTo(0, torsoTop - 10, shoulderW, torsoTop + 18);
  ctx.lineTo(waistW, hipY + 12);
  ctx.quadraticCurveTo(0, hipY + 32, -waistW, hipY + 12);
  ctx.closePath();
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = coatShade;
  ctx.fillRect(shoulderW * 0.25, torsoTop - 20, shoulderW, 240);

  if (role === "raja") {
    ctx.fillStyle = PALETTE_V2.brassGold;
    ctx.beginPath();
    ctx.moveTo(-shoulderW * 0.72, torsoTop + 10);
    ctx.lineTo(-shoulderW * 0.24, torsoTop + 10);
    ctx.lineTo(waistW * 0.85, hipY + 16);
    ctx.lineTo(waistW * 0.35, hipY + 16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V2.goldBright;
    ctx.beginPath();
    ctx.arc(-28, torsoTop + 76, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-28, torsoTop + 114, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (role === "patih") {
    ctx.fillStyle = "#FAF3E3";
    ctx.beginPath();
    ctx.moveTo(-24, torsoTop + 8);
    ctx.lineTo(24, torsoTop + 8);
    ctx.lineTo(0, torsoTop + 78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#C63A2B";
    ctx.beginPath();
    ctx.moveTo(-9, torsoTop + 26);
    ctx.lineTo(9, torsoTop + 26);
    ctx.lineTo(12, torsoTop + 98);
    ctx.lineTo(0, torsoTop + 112);
    ctx.lineTo(-12, torsoTop + 98);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V2.brassGold;
    ctx.fillRect(-waistW, hipY - 14, waistW * 2, 22);
  } else if (role === "hakim") {
    // Judicial white jabot collar + gold robe trim
    ctx.fillStyle = "#FFF8EC";
    ctx.beginPath();
    ctx.moveTo(-34, torsoTop + 10);
    ctx.lineTo(34, torsoTop + 10);
    ctx.lineTo(20, torsoTop + 92);
    ctx.lineTo(0, torsoTop + 76);
    ctx.lineTo(-20, torsoTop + 92);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V2.brassGold;
    ctx.fillRect(-waistW, hipY - 12, waistW * 2, 18);
  } else if (role === "rakyat") {
    // Woven batik/plaid sarong waist wrap & neck scarf
    ctx.fillStyle = variant % 2 === 0 ? "#B95032" : "#2C4256";
    ctx.fillRect(-waistW - 5, hipY - 46, waistW * 2 + 10, 68);
    ctx.strokeStyle = PALETTE_V2.brassGold;
    ctx.lineWidth = 4;
    for (let x = -waistW; x <= waistW; x += 26) {
      ctx.beginPath();
      ctx.moveTo(x, hipY - 44);
      ctx.lineTo(x, hipY + 22);
      ctx.stroke();
    }
    ctx.fillStyle = "#D9B972";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(0, torsoTop + 20, 42, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Guard cross belt + badge
    ctx.fillStyle = PALETTE_V2.brassGold;
    ctx.fillRect(-waistW, hipY - 22, waistW * 2, 20);
    ctx.beginPath();
    ctx.arc(26, torsoTop + 66, 13, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(-shoulderW, torsoTop + 18);
  ctx.quadraticCurveTo(0, torsoTop - 10, shoulderW, torsoTop + 18);
  ctx.lineTo(waistW, hipY + 12);
  ctx.quadraticCurveTo(0, hipY + 32, -waistW, hipY + 12);
  ctx.closePath();
  ctx.stroke();

  if (isOfficial) {
    ctx.fillStyle = PALETTE_V2.brassGold;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(-shoulderW + 8, torsoTop + 22, 22, 11, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(shoulderW - 8, torsoTop + 22, 22, 11, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 4. Expressive Head
  ctx.save();
  ctx.translate(0, headY);
  ctx.rotate(headTilt);

  ctx.fillStyle = skinShade;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 9;
  ctx.fillRect(-20, headRy - 18, 40, 32);
  ctx.strokeRect(-20, headRy - 18, 40, 32);

  // Cartoon ears
  ctx.fillStyle = skin;
  ctx.beginPath();
  ctx.arc(-headRx + 2, 6, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(headRx - 2, 6, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = skin;
  ctx.lineWidth = 12;
  ctx.beginPath();
  if (isOfficial) {
    // Editorial caricature broad jaw
    ctx.moveTo(-headRx * 0.85, -headRy * 0.72);
    ctx.quadraticCurveTo(0, -headRy * 1.05, headRx * 0.85, -headRy * 0.72);
    ctx.quadraticCurveTo(headRx * 1.12, headRy * 0.55, headRx * 0.72, headRy * 0.92);
    ctx.quadraticCurveTo(0, headRy * 1.15, -headRx * 0.72, headRy * 0.92);
    ctx.quadraticCurveTo(-headRx * 1.12, headRy * 0.55, -headRx * 0.85, -headRy * 0.72);
  } else {
    ctx.ellipse(0, 0, headRx, headRy, 0, 0, Math.PI * 2);
  }
  ctx.fill();

  ctx.save();
  ctx.clip();
  ctx.fillStyle = skinShade;
  ctx.beginPath();
  ctx.arc(headRx * 0.45, 16, headRx * 0.85, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(220, 105, 85, 0.22)";
  ctx.beginPath();
  ctx.ellipse(-36, 18, 16, 10, 0, 0, Math.PI * 2);
  ctx.ellipse(36, 18, 16, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#241C26";
  ctx.beginPath();
  ctx.ellipse(0, -headRy * 0.78, headRx * 0.95, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.stroke();

  // Face expressions
  ctx.strokeStyle = INK;
  ctx.fillStyle = INK;
  ctx.lineWidth = 8.5;
  ctx.beginPath();
  ctx.arc(4, 6, 8, -0.5, 1.8);
  ctx.stroke();

  if (expr === "shocked" || expr === "panic") {
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.ellipse(-28, -14, 24, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(28, -14, 24, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-26, -12, 7.5, 0, Math.PI * 2);
    ctx.arc(26, -12, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-54, -46);
    ctx.lineTo(-10, -54);
    ctx.moveTo(10, -54);
    ctx.lineTo(54, -46);
    ctx.stroke();
    ctx.fillStyle = "#581522";
    ctx.beginPath();
    ctx.ellipse(0, 38, 24, expr === "panic" ? 30 : 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#E06262";
    ctx.beginPath();
    ctx.ellipse(0, 52, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE_V2.sweatBlue;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(92, -48);
    ctx.quadraticCurveTo(116, -10, 92, 4);
    ctx.quadraticCurveTo(68, -10, 92, -48);
    ctx.fill();
    ctx.stroke();
  } else if (expr === "lookUp") {
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.ellipse(-28, -14, 20, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(28, -14, 20, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-28, -26, 7.5, 0, Math.PI * 2);
    ctx.arc(28, -26, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 34, 12, 14, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === "smug" || expr === "laugh") {
    ctx.beginPath();
    ctx.arc(-28, -12, 16, Math.PI, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(28, -12, 16, Math.PI, 0);
    ctx.stroke();
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-48, -34);
    ctx.lineTo(-10, -28);
    ctx.moveTo(10, -28);
    ctx.lineTo(48, -34);
    ctx.stroke();
    ctx.lineWidth = 8.5;
    if (expr === "laugh") {
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(0, 26, 26, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-26, 32);
      ctx.quadraticCurveTo(6, 46, 36, 24);
      ctx.stroke();
    }
  } else {
    // Expressive half-lidded cartoon deadpan
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(-28, -12, 17, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(28, -12, 17, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-28, -6, 6.5, 0, Math.PI * 2);
    ctx.arc(28, -6, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-48, -24);
    ctx.lineTo(-8, -24);
    ctx.moveTo(8, -24);
    ctx.lineTo(48, -24);
    ctx.stroke();
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(-22, 34);
    ctx.lineTo(22, 34);
    ctx.stroke();
  }

  // Pompous mustache on Patih & Hakim
  if (role === "patih" || role === "hakim") {
    ctx.fillStyle = role === "hakim" ? "#E2DED6" : "#241C26";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 18);
    ctx.quadraticCurveTo(-24, 6, -46, 24);
    ctx.quadraticCurveTo(-24, 34, 0, 24);
    ctx.quadraticCurveTo(24, 34, 46, 24);
    ctx.quadraticCurveTo(24, 6, 0, 18);
    ctx.fill();
    ctx.stroke();
  }

  // Independent popping headgear (crown, caping, peci)
  ctx.save();
  ctx.translate(0, -headRy * 0.72 + hatPopY);
  ctx.rotate(hatSpin);
  ctx.lineWidth = 10;
  if (role === "raja") {
    ctx.fillStyle = PALETTE_V2.brassGold;
    ctx.beginPath();
    ctx.moveTo(-66, 8);
    ctx.lineTo(-56, -72);
    ctx.lineTo(-22, -28);
    ctx.lineTo(0, -96);
    ctx.lineTo(22, -28);
    ctx.lineTo(56, -72);
    ctx.lineTo(66, 8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#C63A2B";
    ctx.fillRect(-62, -6, 124, 16);
    ctx.strokeRect(-62, -6, 124, 16);
    ctx.beginPath();
    ctx.arc(0, -34, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (role === "rakyat") {
    ctx.fillStyle = "#E2C073";
    ctx.beginPath();
    ctx.moveTo(-118, 12);
    ctx.lineTo(0, -82);
    ctx.lineTo(118, 12);
    ctx.quadraticCurveTo(0, 34, -118, 12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(130, 82, 24, 0.55)";
    ctx.lineWidth = 5;
    for (const rx of [-72, -36, 0, 36, 72]) {
      ctx.beginPath();
      ctx.moveTo(0, -78);
      ctx.lineTo(rx, 16);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = role === "hakim" ? "#3B1320" : "#221E2A";
    ctx.beginPath();
    ctx.roundRect(-62, -58, 124, 62, 16);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V2.brassGold;
    ctx.fillRect(-62, -12, 124, 12);
    ctx.strokeRect(-62, -12, 124, 12);
    ctx.beginPath();
    ctx.arc(0, -34, 10, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore(); // end head

  // 5. Front Action Arm (right) + Dynamic Prop
  {
    const sx = shoulderW * 0.82;
    const sy = torsoTop + 34;
    const ex = sx + Math.sin(-rArmAng) * 102;
    const ey = sy + Math.cos(-rArmAng) * 102;
    drawVolumetricLimb(ctx, sx, sy, ex, ey, 22, 16, coatCol, skin);

    if (prop === "scissors") {
      ctx.save();
      ctx.translate(ex, ey);
      const open = 0.45 * (1 - propState) + 0.04 * propState;
      ctx.strokeStyle = PALETTE_V2.brassGold;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(-open) * 88, Math.sin(-open) * 88);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(open) * 88, Math.sin(open) * 88);
      ctx.stroke();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(-6, -12, 12, 0, Math.PI * 2);
      ctx.arc(-6, 12, 12, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    } else if (prop === "stamp") {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(-0.4 * (1 - propState) + 0.1 * propState);
      ctx.fillStyle = "#8B421E";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.roundRect(-18, -76, 36, 78, 14);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE_V2.brassGold;
      ctx.fillRect(-58, -6, 116, 22);
      ctx.strokeRect(-58, -6, 116, 22);
      ctx.fillStyle = "#C63A2B";
      ctx.fillRect(-52, 16, 104, 16);
      ctx.strokeRect(-52, 16, 104, 16);
      ctx.restore();
    } else if (prop === "gavel") {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(-0.6 + propState * 1.15);
      ctx.fillStyle = "#8B421E";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 9;
      ctx.fillRect(-10, -86, 20, 92);
      ctx.strokeRect(-10, -86, 20, 92);
      ctx.fillStyle = "#6D3516";
      ctx.beginPath();
      ctx.roundRect(-48, -108, 96, 38, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = PALETTE_V2.brassGold;
      ctx.fillRect(-20, -108, 40, 38);
      ctx.strokeRect(-20, -108, 40, 38);
      ctx.restore();
    } else if (prop === "scroll") {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(-0.35);
      ctx.fillStyle = "#F8F0DC";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.roundRect(-16, -42, 32, 84, 10);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#C63A2B";
      ctx.fillRect(-18, -8, 36, 16);
      ctx.strokeRect(-18, -8, 36, 16);
      ctx.restore();
    }
  }
  ctx.restore();
}

export function createDynamicCharacter(THREE, role, opts = {}) {
  const { heightM = 2.2, variant = 0 } = opts;
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;

  const w = heightM * (512 / 640);
  const geo = new THREE.PlaneGeometry(w, heightM);
  geo.translate(0, heightM * 0.48, 0);
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.45, side: THREE.DoubleSide });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;

  mesh.updatePose = (poseOpts = {}) => {
    renderAntahBarataCharacter(ctx, { role, variant, ...poseOpts });
    tex.needsUpdate = true;
  };
  mesh.disposeCharacter = () => {
    geo.dispose();
    mat.dispose();
    tex.dispose();
  };
  mesh.updatePose({});
  return mesh;
}

export function createCrowdSpriteTexture(THREE, role = "rakyat", opts = {}) {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 640;
  renderAntahBarataCharacter(c.getContext("2d"), { role, expr: "deadpan", ...opts });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
