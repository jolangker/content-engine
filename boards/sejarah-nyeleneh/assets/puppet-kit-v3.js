/**
 * Sejarah Nyeleneh v3 (Kronik Antah Barata) — Fluid 2-Bone 3/4 Articulated Character Kit
 *
 * Upgrades v2's front-facing cutout sprites into a true 2-bone articulated 2.5D character rig:
 * - Articulated 2-bone limbs (upper arm + elbow + forearm + poseable hand; thigh + knee + shin + articulated boot)
 * - Continuous 3/4 head rotation (`headTurn: -1..+1`) shifting eyes, brows, sculpted nose, cheeks, mustache,
 *   mouth, ear tuck, and headgear asymmetrically in spherical perspective
 * - Living facial acting: periodic blinks, directional pupil look-targets (`lookX`, `lookY`),
 *   expressions (`smug`, `laugh`, `deadpan`, `lookUp`, `shocked`, `panic`, `guilty`, `strain`),
 *   hand poses (`fist`, `point`, `open`, `splay`), comic sweat drops, and motion smear arcs
 * - Delayed secondary physics: multi-curve billowing cape, independent flying crown/caping/peci,
 *   elastic squash-and-stretch, and dynamic air-scaled ground contact shadows
 * - All 5 canonical Antah Barata roles: `raja`, `patih`, `hakim`, `rakyat`, `guard`
 *
 * 100% deterministic: every pose derives strictly from explicit parameters / seek time `t`.
 */

export const PALETTE_V3 = {
  ink: "#191220",
  skinWarm: "#F5DBC0",
  skinShade: "#E2BF9F",
  cheekBlush: "rgba(220, 102, 88, 0.30)",
  royalCrimson: "#BD342B",
  royalCrimsonShade: "#8A201A",
  royalCape: "#841C17",
  patihNavy: "#2E4366",
  patihNavyShade: "#1E2E4A",
  hakimMaroon: "#63263B",
  hakimMaroonShade: "#421827",
  guardCobalt: "#3B5E8C",
  guardCobaltShade: "#274166",
  rakyatTeal: "#4E7C60",
  rakyatTealShade: "#355A44",
  rakyatSlate: "#4E7294",
  rakyatSlateShade: "#36516B",
  brassGold: "#ECB934",
  goldBright: "#FFF2AD",
  sarongRust: "#A65B36",
  sarongGold: "#E6B965",
  capingWarm: "#D9B06B",
  capingRib: "#9E7334",
  woodWarm: "#9C6234",
  woodDark: "#6E4220",
  sweatBlue: "#8FE0FF",
  rimDay: "rgba(255, 240, 195, 0.55)",
  rimSunset: "rgba(255, 222, 148, 0.78)",
  shadowDay: "rgba(38, 28, 48, 0.28)",
  shadowSunset: "rgba(59, 52, 104, 0.54)",
};

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));

function roundRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

/**
 * Draw an articulated hand pose (`fist` | `point` | `open` | `splay`).
 */
export function drawHandPose(ctx, x, y, rot, size, pose = "fist", ink = PALETTE_V3.ink) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rot);
  ctx.fillStyle = PALETTE_V3.skinWarm;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.8;

  if (pose === "point") {
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.82, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    roundRect(ctx, size * 0.25, -size * 0.44, size * 1.6, size * 0.52, size * 0.25);
    ctx.fill();
    ctx.stroke();
  } else if (pose === "splay") {
    for (let f = -1.5; f <= 1.5; f += 1) {
      ctx.save();
      ctx.rotate(f * 0.34);
      roundRect(ctx, 0, -size * 0.24, size * 1.48, size * 0.44, size * 0.2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.78, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (pose === "open") {
    ctx.beginPath();
    ctx.ellipse(size * 0.25, 0, size * 1.05, size * 0.78, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(-size * 0.1, -size * 0.75, size * 0.55, size * 0.32, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draw a 2-bone articulated limb (upper segment + elbow/knee joint + lower segment + hand/boot).
 * Angles are in radians measured from straight down (+ rotates forward/right).
 */
export function draw2BoneLimb(
  ctx,
  sx,
  sy,
  ang1,
  ang2,
  len1,
  len2,
  w1,
  w2,
  color,
  shade,
  ink = PALETTE_V3.ink,
  isLeg = false,
  bootTilt = 0,
  handPose = "fist",
) {
  const ex = sx + Math.sin(ang1) * len1;
  const ey = sy + Math.cos(ang1) * len1;
  const wx = ex + Math.sin(ang1 + ang2) * len2;
  const wy = ey + Math.cos(ang1 + ang2) * len2;

  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Ink contour pass
  ctx.strokeStyle = ink;
  ctx.lineWidth = w1 + 4.4;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  ctx.lineWidth = w2 + 4.4;
  ctx.beginPath();
  ctx.moveTo(ex, ey);
  ctx.lineTo(wx, wy);
  ctx.stroke();

  // Fill pass
  ctx.strokeStyle = color;
  ctx.lineWidth = w1;
  ctx.beginPath();
  ctx.moveTo(sx, sy);
  ctx.lineTo(ex, ey);
  ctx.stroke();

  ctx.strokeStyle = shade;
  ctx.lineWidth = w2;
  ctx.beginPath();
  ctx.moveTo(ex, ey);
  ctx.lineTo(wx, wy);
  ctx.stroke();

  if (isLeg) {
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(bootTilt);
    ctx.fillStyle = "#251E2E";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(-5, -4);
    ctx.lineTo(10, -4);
    ctx.quadraticCurveTo(15, 0, 13, 5);
    ctx.lineTo(-6, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else {
    drawHandPose(ctx, wx, wy, -(ang1 + ang2) + Math.PI * 0.5, w2 * 0.72, handPose, ink);
  }
  return { ex, ey, wx, wy };
}

/**
 * Draw a living, 2-bone articulated 3/4 Nusantara character grounded cleanly at (x, y).
 * Designed in logical 360x640 stage units (automatically crisp at any scaled resolution).
 */
export function drawArticulatedCharacter(ctx, x, y, rig = {}) {
  const {
    role = "raja", // 'raja' | 'patih' | 'hakim' | 'rakyat' | 'guard'
    variant = 0,
    scale = 1.0,
    facing = 1, // 1 = faces right, -1 = mirrored left
    jumpY = 0,
    sqX = 1,
    sqY = 1,
    hipY = 0,
    torsoLean = 0,
    headTilt = 0,
    headTurn = 0, // -1 (left 3/4) .. 0 (front) .. +1 (right 3/4)
    lThigh = 0.08,
    lKnee = -0.1,
    lBoot = 0,
    rThigh = -0.08,
    rKnee = -0.1,
    rBoot = 0,
    lUpper = -0.42,
    lElbow = 0.52,
    lHand = "open",
    rUpper = 0.52,
    rElbow = 0.72,
    rHand = "fist",
    capeWave = 0,
    capeLift = 0,
    expr = "smug", // 'smug' | 'laugh' | 'deadpan' | 'lookUp' | 'shocked' | 'panic' | 'guilty' | 'strain'
    lookX = 0,
    lookY = 0,
    blink = 0,
    mouthOpen = 0,
    hatPop = 0,
    hatTilt = 0,
    sweat = 0,
    prop = null, // null | 'scissors' | 'stamp' | 'gavel' | 'scroll' | 'coinBag'
    propState = 0,
    smear = 0,
    rimColor = PALETTE_V3.rimDay,
    shadowColor = PALETTE_V3.shadowDay,
  } = rig;

  const INK = PALETTE_V3.ink;
  const isOfficial = role === "raja" || role === "patih" || role === "hakim";
  const ht = clamp(headTurn, -1, 1);

  const coat =
    role === "raja"
      ? PALETTE_V3.royalCrimson
      : role === "patih"
        ? PALETTE_V3.patihNavy
        : role === "hakim"
          ? PALETTE_V3.hakimMaroon
          : role === "guard"
            ? PALETTE_V3.guardCobalt
            : variant % 2 === 0
              ? PALETTE_V3.rakyatTeal
              : PALETTE_V3.rakyatSlate;

  const coatShade =
    role === "raja"
      ? PALETTE_V3.royalCrimsonShade
      : role === "patih"
        ? PALETTE_V3.patihNavyShade
        : role === "hakim"
          ? PALETTE_V3.hakimMaroonShade
          : role === "guard"
            ? PALETTE_V3.guardCobaltShade
            : variant % 2 === 0
              ? PALETTE_V3.rakyatTealShade
              : PALETTE_V3.rakyatSlateShade;

  const pant = isOfficial ? "#262033" : "#39404B";

  ctx.save();
  ctx.translate(x, y);

  // Air-responsive grounded contact shadow
  const airFactor = clamp(1 - jumpY / 92, 0.34, 1);
  ctx.fillStyle = shadowColor;
  ctx.beginPath();
  ctx.ellipse(0, 0, (isOfficial ? 29 : 21) * scale * airFactor, 6.5 * scale * airFactor, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.translate(0, -jumpY * scale);
  ctx.scale(scale * facing * sqX, scale * sqY);

  const pelY = -28 + hipY;

  // 1. Multi-curve billowing royal cape (for Raja & Hakim robe)
  if (role === "raja" || role === "hakim") {
    const cw = Math.sin(capeWave) * 9;
    const cw2 = Math.cos(capeWave * 1.15) * 7;
    ctx.fillStyle = role === "raja" ? PALETTE_V3.royalCape : "#3E1423";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(-14, pelY - 38);
    ctx.bezierCurveTo(
      -34 - capeLift * 14,
      pelY - 16 + cw * 0.5,
      -44 - capeLift * 22,
      pelY + 10 + cw,
      -36 - capeLift * 18,
      pelY + 24 - capeLift * 10 + cw2,
    );
    ctx.quadraticCurveTo(-8, pelY + 20 + cw * 0.4, 22, pelY + 18 + cw2 * 0.5);
    ctx.quadraticCurveTo(26, pelY - 12, 14, pelY - 38);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Shoulder anchor with subtle 3/4 counter-twist
  const shX = Math.sin(torsoLean) * 34;
  const shY = pelY - Math.cos(torsoLean) * 34;
  const shTwist = ht * 4;

  // 2. Back Arm (2-bone)
  draw2BoneLimb(ctx, shX - 10 + shTwist, shY + 4, lUpper, lElbow, 17, 15, 7.5, 6.5, coatShade, coatShade, INK, false, 0, lHand);

  // 3. Legs (2-bone articulated)
  draw2BoneLimb(ctx, -6, pelY + 2, lThigh, lKnee, 15, 14, 8.5, 7.5, pant, "#1E1928", INK, true, lBoot);
  draw2BoneLimb(ctx, 6, pelY + 2, rThigh, rKnee, 15, 14, 8.5, 7.5, "#372F46", pant, INK, true, rBoot);

  // 4. Curved Flexible Torso (broad caricature officials vs nimble storybook citizens)
  ctx.save();
  ctx.translate(0, pelY + 2);
  ctx.rotate(torsoLean);
  const bw = isOfficial ? 42 : 30;
  const bh = isOfficial ? 42 : 34;

  ctx.fillStyle = coat;
  roundRect(ctx, -bw / 2, -bh, bw, bh + 4, 13);
  ctx.fill();

  ctx.save();
  roundRect(ctx, -bw / 2, -bh, bw, bh + 4, 13);
  ctx.clip();
  ctx.fillStyle = coatShade;
  ctx.fillRect(4 + ht * 4, -bh, bw / 2 + 6, bh + 4);
  // Warm directional rim-light edge
  ctx.fillStyle = rimColor;
  ctx.fillRect(-bw / 2, -bh, 4.5, bh);

  if (role === "raja") {
    ctx.strokeStyle = PALETTE_V3.brassGold;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-16 + ht * 4, -bh + 2);
    ctx.lineTo(18 + ht * 4, -2);
    ctx.stroke();
    ctx.fillStyle = PALETTE_V3.goldBright;
    ctx.beginPath();
    ctx.arc(9 + ht * 5, -bh + 14, 3.2, 0, Math.PI * 2);
    ctx.arc(15 + ht * 5, -bh + 18, 2.6, 0, Math.PI * 2);
    ctx.fill();
  } else if (role === "patih") {
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.fillRect(-bw / 2, -bh, 6, 12);
    ctx.fillRect(bw / 2 - 6, -bh, 6, 12);
    ctx.beginPath();
    ctx.arc(ht * 5, -bh + 16, 2.8, 0, Math.PI * 2);
    ctx.arc(ht * 5, -bh + 27, 2.8, 0, Math.PI * 2);
    ctx.fill();
  } else if (role === "hakim") {
    // Ceremonial white judicial jabot/bib + gold trim
    ctx.fillStyle = "#FAF5EA";
    ctx.beginPath();
    ctx.moveTo(-8 + ht * 4, -bh);
    ctx.lineTo(8 + ht * 4, -bh);
    ctx.lineTo(5 + ht * 4, -bh + 18);
    ctx.lineTo(-5 + ht * 4, -bh + 18);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.fillRect(-bw / 2, -bh, bw, 4);
  } else if (role === "guard") {
    ctx.strokeStyle = PALETTE_V3.brassGold;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-12 + ht * 3, -bh + 2);
    ctx.lineTo(12 + ht * 3, -4);
    ctx.stroke();
    ctx.fillStyle = "#1E2636";
    ctx.fillRect(-bw / 2, -11, bw, 6);
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.fillRect(-4 + ht * 3, -11, 8, 6);
  } else {
    // Nusantara batik sarong waist wrap + kerchief
    ctx.fillStyle = PALETTE_V3.sarongRust;
    ctx.fillRect(-bw / 2, -13, bw, 17);
    ctx.fillStyle = PALETTE_V3.sarongGold;
    ctx.fillRect(-bw / 2, -13, bw, 3.5);
    ctx.fillStyle = "#C84A32";
    ctx.beginPath();
    ctx.moveTo(-11 + ht * 4, -bh + 2);
    ctx.lineTo(11 + ht * 4, -bh + 2);
    ctx.lineTo(3 + ht * 5, -bh + 12);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  roundRect(ctx, -bw / 2, -bh, bw, bh + 4, 13);
  ctx.stroke();

  // 5. TRUE 3/4 TURNING EXPRESSIVE HEAD
  ctx.save();
  ctx.translate(ht * 2, -bh - 19);
  ctx.rotate(headTilt);

  // Far ear tucks smoothly behind head when turned 3/4
  ctx.fillStyle = "#E8C5A5";
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  if (ht < 0.68) {
    ctx.beginPath();
    ctx.arc(-20 + ht * 4, 1, 5 * clamp(1 - ht * 0.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  if (ht > -0.68) {
    ctx.beginPath();
    ctx.arc(20 + ht * 4, 1, 5 * clamp(1 + ht * 0.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Head base + volumetric crescent shade + rim-light + rosy cheeks
  ctx.fillStyle = PALETTE_V3.skinWarm;
  ctx.beginPath();
  ctx.ellipse(0, 0, 21, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, 21, 22, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = PALETTE_V3.skinShade;
  ctx.beginPath();
  ctx.ellipse(13 + ht * 3, 4, 16, 23, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = rimColor;
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(-2, 0, 19.5, Math.PI * 0.65, Math.PI * 1.38);
  ctx.stroke();

  const fx = ht * 8.5;
  ctx.fillStyle = PALETTE_V3.cheekBlush;
  ctx.beginPath();
  ctx.ellipse(fx - 10 * (1 - ht * 0.15), 6, 4.6, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(fx + 10 * (1 + ht * 0.15), 6, 4.6, 2.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.ellipse(0, 0, 21, 22, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Foreshortened 3/4 eyes with blinks & pupil look-direction
  const eyeH = expr === "shocked" || expr === "panic" ? 6.6 : 5.0;
  const eyeScaleY = Math.max(0.12, 1 - blink);
  const lEyeX = fx - 7.5 * (1 - Math.max(0, ht) * 0.22);
  const rEyeX = fx + 7.5 * (1 - Math.max(0, -ht) * 0.22);
  const lEyeW = 5.4 * (1 - Math.max(0, -ht) * 0.28);
  const rEyeW = 5.4 * (1 - Math.max(0, ht) * 0.28);

  if (expr === "laugh") {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(lEyeX, -2, lEyeW * 0.9, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(rEyeX, -2, rEyeW * 0.9, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
  } else if (expr === "strain") {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(lEyeX - 4, -6);
    ctx.lineTo(lEyeX + 3, -2.5);
    ctx.lineTo(lEyeX - 4, 1);
    ctx.moveTo(rEyeX + 4, -6);
    ctx.lineTo(rEyeX - 3, -2.5);
    ctx.lineTo(rEyeX + 4, 1);
    ctx.stroke();
  } else {
    [
      [lEyeX, lEyeW],
      [rEyeX, rEyeW],
    ].forEach(([ex, ew]) => {
      ctx.save();
      ctx.translate(ex, -3);
      ctx.scale(1, eyeScaleY);
      ctx.fillStyle = "#FFFFFF";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.ellipse(0, 0, ew, eyeH, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      const pRad = expr === "panic" || expr === "shocked" ? 1.8 : 2.3;
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(lookX * 2.4, lookY * 2.5, pRad, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(lookX * 2.4 - 0.8, lookY * 2.5 - 0.8, 0.8, 0, Math.PI * 2);
      ctx.fill();
      if (expr === "smug" || expr === "deadpan" || expr === "guilty") {
        ctx.fillStyle = "#E8C5A5";
        ctx.fillRect(-ew - 1, -eyeH - 1, ew * 2 + 2, expr === "guilty" ? 3.2 : 4.2);
        ctx.strokeStyle = INK;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-ew, -eyeH + (expr === "guilty" ? 2.2 : 3.2));
        ctx.lineTo(ew, -eyeH + (expr === "guilty" ? 2.2 : 3.2));
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  // Judge spectacles for Hakim
  if (role === "hakim") {
    ctx.strokeStyle = PALETTE_V3.brassGold;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(lEyeX, -3, lEyeW + 1.5, 5.8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(rEyeX, -3, rEyeW + 1.5, 5.8, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(lEyeX + lEyeW + 1.5, -3);
    ctx.lineTo(rEyeX - rEyeW - 1.5, -3);
    ctx.stroke();
  }

  // Sculpted 3/4 nose contour
  ctx.strokeStyle = "#9C6D50";
  ctx.lineWidth = 1.9;
  ctx.beginPath();
  ctx.moveTo(fx + ht * 1.5, -1);
  ctx.quadraticCurveTo(fx + ht * 5.2, 2, fx + ht * 1.8, 4.2);
  ctx.stroke();

  // Dynamic eyebrows
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.5;
  if (expr === "shocked" || expr === "panic" || expr === "lookUp" || expr === "guilty") {
    const lb = lookY < -0.2 ? -2.5 : 0;
    ctx.beginPath();
    ctx.moveTo(lEyeX - 5, -11 + lb);
    ctx.quadraticCurveTo(lEyeX, -15.5 + lb, lEyeX + 5, -12.5 + lb);
    ctx.moveTo(rEyeX - 5, -12.5 + lb);
    ctx.quadraticCurveTo(rEyeX, -15.5 + lb, rEyeX + 5, -11 + lb);
    ctx.stroke();
  } else if (expr === "smug" || expr === "laugh") {
    ctx.beginPath();
    ctx.moveTo(lEyeX - 5, -10.5);
    ctx.quadraticCurveTo(lEyeX, -14, lEyeX + 5, -11);
    ctx.moveTo(rEyeX - 5, -12.5);
    ctx.quadraticCurveTo(rEyeX, -16, rEyeX + 5.5, -11);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(lEyeX - 4.5, -10);
    ctx.lineTo(lEyeX + 4.5, -9.5);
    ctx.moveTo(rEyeX - 4.5, -9.5);
    ctx.lineTo(rEyeX + 4.5, -10);
    ctx.stroke();
  }

  // Expressive mouth
  const mx = fx * 0.92;
  if (expr === "panic" || expr === "shocked") {
    const mh = 6.2 + mouthOpen * 3.5;
    ctx.fillStyle = "#6E1E26";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.ellipse(mx, 11, 5.8, mh, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#DE6B72";
    ctx.beginPath();
    ctx.ellipse(mx, 11 + mh * 0.45, 3.4, 2.4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === "laugh") {
    const mh = 7.2 + mouthOpen * 2.6;
    ctx.fillStyle = "#7A1F24";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.arc(mx, 8.5, mh, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(mx - mh * 0.78, 8.5, mh * 1.56, 3);
  } else if (expr === "strain") {
    ctx.fillStyle = "#FFFFFF";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    roundRect(ctx, mx - 7, 7, 14, 6.5, 3);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(mx - 7, 10.2);
    ctx.lineTo(mx + 7, 10.2);
    ctx.stroke();
  } else if (expr === "lookUp") {
    ctx.fillStyle = "#6E1E26";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(mx + 1, 10.5, 3.4, 4.2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (expr === "guilty") {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(mx - 5.5, 11);
    ctx.quadraticCurveTo(mx, 8.5, mx + 5.5, 11.5);
    ctx.stroke();
  } else if (expr === "smug") {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(mx - 5, 10);
    ctx.quadraticCurveTo(mx + 2, 14, mx + 9, 7.5);
    ctx.stroke();
  } else {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(mx - 5.5, 10.5);
    ctx.lineTo(mx + 5.5, 9.5);
    ctx.stroke();
  }

  // Mustaches / beard for officials
  if (role === "raja") {
    const mWag = mouthOpen * 1.8;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.moveTo(mx, 4.5);
    ctx.quadraticCurveTo(mx - 8, 1 - mWag, mx - 14, 5.5 - mWag * 0.5);
    ctx.quadraticCurveTo(mx - 9, 10.5, mx, 7.8);
    ctx.quadraticCurveTo(mx + 9, 10.5, mx + 14, 5.5 - mWag * 0.5);
    ctx.quadraticCurveTo(mx + 8, 1 - mWag, mx, 4.5);
    ctx.closePath();
    ctx.fill();
  } else if (role === "patih") {
    ctx.fillStyle = INK;
    ctx.fillRect(mx - 8, 5, 16, 3.5);
  } else if (role === "hakim") {
    ctx.fillStyle = "#E8E2D8";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(mx - 10, 5);
    ctx.quadraticCurveTo(mx, 2, mx + 10, 5);
    ctx.quadraticCurveTo(mx + 7, 10, mx, 8.5);
    ctx.quadraticCurveTo(mx - 7, 10, mx - 10, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  // Comic sweat drop
  if (sweat > 0.05) {
    ctx.save();
    ctx.globalAlpha = clamp(sweat);
    ctx.fillStyle = PALETTE_V3.sweatBlue;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    const sx = ht >= 0 ? -19 : 19;
    const sy = -13 + (1 - sweat) * 18;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 6.5);
    ctx.quadraticCurveTo(sx + 5, sy + 2, sx, sy + 6);
    ctx.quadraticCurveTo(sx - 5, sy + 2, sx, sy - 6.5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Secondary-motion headgear
  ctx.save();
  ctx.translate(ht * 1.8, -18 - hatPop);
  ctx.rotate(hatTilt);
  if (role === "raja") {
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-16, 2);
    ctx.lineTo(-19, -15);
    ctx.lineTo(-7, -7);
    ctx.lineTo(0, -21);
    ctx.lineTo(7, -7);
    ctx.lineTo(19, -15);
    ctx.lineTo(16, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#C9382E";
    ctx.beginPath();
    ctx.arc(ht * 5, -4.5, 3.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (role === "patih") {
    ctx.fillStyle = "#1C2230";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    roundRect(ctx, -16, -13, 32, 16, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.fillRect(-15, -1, 30, 3.5);
  } else if (role === "hakim") {
    // Traditional judicial cap
    ctx.fillStyle = "#3D1826";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    roundRect(ctx, -17, -14, 34, 17, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.fillRect(-16, -2, 32, 4);
  } else if (role === "guard") {
    ctx.fillStyle = "#2A4368";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 17, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.fillRect(-17, -2, 34, 4);
  } else {
    ctx.fillStyle = PALETTE_V3.capingWarm;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-31, 2);
    ctx.quadraticCurveTo(ht * 4, -22, 31, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = PALETTE_V3.capingRib;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(ht * 4, -10);
    ctx.lineTo(-17, 1);
    ctx.moveTo(ht * 4, -10);
    ctx.lineTo(17, 1);
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
  ctx.restore();

  // 6. Front Arm (2-bone articulated + hand pose + optional prop + smear arc)
  const fHand = draw2BoneLimb(
    ctx,
    shX + 10 - shTwist * 0.5,
    shY + 4,
    rUpper,
    rElbow,
    17,
    16,
    8,
    6.8,
    coat,
    coat,
    INK,
    false,
    0,
    rHand,
  );

  if (smear > 0.04) {
    ctx.save();
    ctx.globalAlpha = smear * 0.68;
    ctx.strokeStyle = "#FFF5C2";
    ctx.lineWidth = 11 * smear;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(shX + 10, shY + 4, 36, -0.95, 0.55);
    ctx.stroke();
    ctx.restore();
  }

  // Props attached cleanly to front hand
  if (prop === "scissors") {
    ctx.save();
    ctx.translate(fHand.wx, fHand.wy);
    ctx.rotate(-(rUpper + rElbow) + 1.1);
    const sp = 0.06 + clamp(1 - propState) * 0.44;
    [-1, 1].forEach((dir) => {
      ctx.save();
      ctx.rotate(dir * sp);
      ctx.fillStyle = PALETTE_V3.brassGold;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(0, -2.5);
      ctx.lineTo(31, -1);
      ctx.lineTo(27, 3.5);
      ctx.lineTo(0, 2.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    });
    ctx.strokeStyle = "#C9382E";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-6, -5, 4.5, 0, Math.PI * 2);
    ctx.arc(-6, 5, 4.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  } else if (prop === "stamp") {
    ctx.save();
    ctx.translate(fHand.wx, fHand.wy);
    ctx.rotate(-(rUpper + rElbow) + 1.55);
    ctx.fillStyle = PALETTE_V3.woodWarm;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    roundRect(ctx, -7, -26, 14, 24, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#C94630";
    roundRect(ctx, -28, -2, 56, 18, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.fillRect(-26, 1, 52, 4);
    ctx.restore();
  } else if (prop === "gavel") {
    ctx.save();
    ctx.translate(fHand.wx, fHand.wy);
    ctx.rotate(-(rUpper + rElbow) + 1.25);
    ctx.fillStyle = PALETTE_V3.woodWarm;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    roundRect(ctx, -3, -24, 6, 30, 3);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V3.woodDark;
    roundRect(ctx, -16, -28, 32, 13, 4);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE_V3.brassGold;
    ctx.fillRect(-14, -28, 4, 13);
    ctx.fillRect(10, -28, 4, 13);
    ctx.restore();
  } else if (prop === "scroll") {
    ctx.save();
    ctx.translate(fHand.wx, fHand.wy);
    ctx.rotate(0.25);
    ctx.fillStyle = "#FFF7E2";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    roundRect(ctx, -14, -6, 28, 12, 5);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#C94630";
    ctx.fillRect(-3, -6, 6, 12);
    ctx.restore();
  }

  ctx.restore();
}

/**
 * Draw an animated midground citizen silhouette wearing a Nusantara caping.
 */
export function drawCrowdSilhouette(ctx, x, y, sc, t, idx, gasp = 0, fill = "#486854") {
  const bob = Math.abs(Math.sin(t * 4.5 + idx * 1.7)) * 2.5 + gasp * 9;
  ctx.save();
  ctx.translate(x, y - bob * sc);
  ctx.scale(sc, sc);
  ctx.fillStyle = fill;
  roundRect(ctx, -10, -28, 20, 28, 6);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, -34, 7.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-19, -35);
  ctx.quadraticCurveTo(0, -49, 19, -35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
