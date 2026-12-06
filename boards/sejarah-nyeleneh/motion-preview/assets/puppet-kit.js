/**
 * Sejarah Nyeleneh — Reusable 2D Articulated Cutout Puppet Kit (puppet-kit.js)
 * Renders deterministic high-contrast cartoon stick-figure puppets & animals onto CanvasTextures
 * for grounded placement inside the Three.js 2.5D-in-3D toon diorama stage.
 * Zero Math.random(): every pose, blink, stride, and expression derives purely from seek time t.
 */

export const PALETTE = {
  ink: "#130016",
  headCream: "#F1DCC5",
  headShade: "#E1C7B5",
  beltLeather: "#723605",
  brassGold: "#E7BF31",
  sweatBlue: "#8FD8FF",
  woodWarm: "#B8763C",
  woodDark: "#6E421B",
  ironGrey: "#4B5563",
  steelLight: "#D2D9E1",
  uniformKhaki: "#9B8746",
  uniformCrimson: "#C14338",
  uniformCobalt: "#47699B",
  uniformOlive: "#62733A",
  uniformGold: "#D4A338",
};

function drawBucket2D(ctx, x, y, scale, ink) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  // Bail handle
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(0, -24, 28, Math.PI * 1.06, Math.PI * 1.94);
  ctx.stroke();
  // Wooden body
  ctx.fillStyle = PALETTE.woodWarm;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(-30, -22);
  ctx.lineTo(30, -22);
  ctx.lineTo(23, 28);
  ctx.lineTo(-23, 28);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Staves
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-10, -21); ctx.lineTo(-7, 27);
  ctx.moveTo(10, -21); ctx.lineTo(7, 27);
  ctx.stroke();
  // Iron hoops
  ctx.fillStyle = PALETTE.ironGrey;
  ctx.lineWidth = 4;
  ctx.fillRect(-29, -11, 58, 9);
  ctx.strokeRect(-29, -11, 58, 9);
  ctx.fillRect(-25, 10, 50, 9);
  ctx.strokeRect(-25, 10, 50, 9);
  // Top rim
  ctx.fillStyle = PALETTE.woodDark;
  ctx.beginPath();
  ctx.ellipse(0, -22, 30, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawHeadgear(ctx, style, helmetColor, ink) {
  ctx.save();
  ctx.strokeStyle = ink;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  if (style === "kettle") {
    ctx.fillStyle = helmetColor || "#6F7987";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(0, -34, 62, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -36, 86, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,0.34)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(-14, -52, 34, Math.PI * 1.12, Math.PI * 1.56);
    ctx.stroke();
  } else if (style === "plume") {
    // Crimson feather plume
    ctx.fillStyle = "#D13F34";
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(-4, -84);
    ctx.quadraticCurveTo(44, -120, 62, -74);
    ctx.quadraticCurveTo(26, -64, -2, -70);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Steel dome + brim
    ctx.fillStyle = helmetColor || "#66707E";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(0, -34, 64, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -36, 82, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Gold brow crest
    ctx.fillStyle = PALETTE.brassGold;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, -48, 12, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (style === "officer-cap") {
    ctx.fillStyle = helmetColor || "#7F7241";
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.moveTo(-66, -42);
    ctx.lineTo(-76, -82);
    ctx.quadraticCurveTo(0, -98, 76, -82);
    ctx.lineTo(66, -42);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Cap band
    ctx.fillStyle = "#5B4A23";
    ctx.fillRect(-66, -54, 132, 16);
    ctx.strokeRect(-66, -54, 132, 16);
    // Visor
    ctx.fillStyle = "#2E2418";
    ctx.beginPath();
    ctx.ellipse(0, -38, 72, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Brass badge
    ctx.fillStyle = PALETTE.brassGold;
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.arc(0, -68, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (style === "peasant-hat") {
    ctx.fillStyle = helmetColor || "#8B5E34";
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.ellipse(0, -38, 92, 19, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-54, -40);
    ctx.quadraticCurveTo(-48, -94, -14, -92);
    ctx.quadraticCurveTo(0, -86, 14, -92);
    ctx.quadraticCurveTo(48, -94, 54, -40);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Hat ribbon
    ctx.fillStyle = "#5C3618";
    ctx.fillRect(-52, -52, 104, 14);
    ctx.strokeRect(-52, -52, 104, 14);
  } else if (style === "farmer-cap") {
    ctx.fillStyle = helmetColor || "#7F6D52";
    ctx.lineWidth = 8.5;
    ctx.beginPath();
    ctx.ellipse(0, -40, 74, 24, -0.06, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(18, -38, 66, 12, 0.04, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

/**
 * Draw one articulated cartoon stick-figure puppet into a 512x640 canvas.
 * Feet anchor cleanly at y = 608 (bottom-center x = 256) so grounding at y = 0 in 3D is exact.
 */
export function renderStickPuppet(ctx, width, height, opts = {}) {
  const {
    t = 0,
    ink = PALETTE.ink,
    headFill = PALETTE.headCream,
    headShade = PALETTE.headShade,
    tunic = PALETTE.uniformCrimson,
    belt = PALETTE.beltLeather,
    buckle = PALETTE.brassGold,
    helmetStyle = "kettle",
    helmetColor = "#6F7987",
    expr = "deadpan",
    facing = 1,
    stridePhase = null,
    armPose = "idle",
    sweat = false,
    mustache = false,
    featherInHat = false,
    slump = 0,
  } = opts;

  ctx.clearRect(0, 0, width, height);
  ctx.save();
  // Anchor bottom-center at (256, 612)
  ctx.translate(width * 0.5, height * 0.955);
  const scale = width / 512;
  ctx.scale(scale, scale);

  const bob = stridePhase !== null ? -Math.abs(Math.sin(stridePhase)) * 12 : Math.sin(t * 3.0) * 2.5;
  const lean = stridePhase !== null ? facing * 0.08 : slump * 0.14;
  ctx.translate(0, bob);
  ctx.rotate(lean);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Legs (articulated 2-segment stride)
  const legSwing = stridePhase !== null ? Math.sin(stridePhase) * 44 : 0;
  const liftL = stridePhase !== null ? Math.max(0, -Math.cos(stridePhase)) * 22 : 0;
  const liftR = stridePhase !== null ? Math.max(0, Math.cos(stridePhase)) * 22 : 0;

  ctx.strokeStyle = ink;
  ctx.lineWidth = 12.5;
  // Left leg
  ctx.beginPath();
  ctx.moveTo(-22, -134);
  ctx.lineTo(-26 - legSwing * 0.72, -68 - liftL * 0.45);
  ctx.lineTo(-28 - legSwing, -liftL);
  ctx.stroke();
  // Right leg
  ctx.beginPath();
  ctx.moveTo(22, -134);
  ctx.lineTo(26 + legSwing * 0.72, -68 - liftR * 0.45);
  ctx.lineTo(28 + legSwing, -liftR);
  ctx.stroke();

  // Puttees / tall boots tint
  ctx.strokeStyle = tunic;
  ctx.lineWidth = 6.5;
  ctx.beginPath();
  ctx.moveTo(-27 - legSwing * 0.86, -48 - liftL * 0.7);
  ctx.lineTo(-28 - legSwing, -4 - liftL);
  ctx.moveTo(27 + legSwing * 0.86, -48 - liftR * 0.7);
  ctx.lineTo(28 + legSwing, -4 - liftR);
  ctx.stroke();

  // Optional Spear held in back/side
  if (armPose === "spear") {
    ctx.save();
    const sx = 54 * facing;
    ctx.strokeStyle = "#6B431E";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(sx - 6 * facing, 2);
    ctx.lineTo(sx + 6 * facing, -430);
    ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3.5;
    ctx.stroke();
    // Spear blade
    ctx.fillStyle = PALETTE.steelLight;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(sx + 7 * facing, -482);
    ctx.lineTo(sx - 10 * facing, -418);
    ctx.lineTo(sx + 24 * facing, -418);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Pill Torso (with cel bottom shade, chest pockets, belt & brass buckle)
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, -214, 56, 88, 0, 0, Math.PI * 2);
  ctx.fillStyle = tunic;
  ctx.fill();
  ctx.save();
  ctx.clip();
  // Lower cel shadow band
  ctx.fillStyle = "rgba(19, 0, 22, 0.16)";
  ctx.fillRect(-70, -168, 140, 56);
  // Twin uniform pockets
  ctx.strokeStyle = ink;
  ctx.lineWidth = 4.5;
  ctx.fillStyle = "rgba(255,255,255,0.08)";
  ctx.fillRect(-38, -264, 28, 28);
  ctx.strokeRect(-38, -264, 28, 28);
  ctx.fillRect(10, -264, 28, 28);
  ctx.strokeRect(10, -264, 28, 28);
  // Pocket flaps
  ctx.beginPath();
  ctx.moveTo(-38, -256); ctx.lineTo(-24, -248); ctx.lineTo(-10, -256);
  ctx.moveTo(10, -256); ctx.lineTo(24, -248); ctx.lineTo(38, -256);
  ctx.stroke();
  // Leather belt
  ctx.fillStyle = belt;
  ctx.fillRect(-62, -184, 124, 21);
  ctx.strokeRect(-62, -184, 124, 21);
  // Brass buckle
  ctx.fillStyle = buckle;
  ctx.fillRect(-12, -188, 24, 28);
  ctx.strokeRect(-12, -188, 24, 28);
  // Buttons
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(0, -276, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, -220, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.restore();
  // Crisp outer torso ink contour (re-declared after clip restore!)
  ctx.beginPath();
  ctx.ellipse(0, -214, 56, 88, 0, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 11.5;
  ctx.stroke();
  ctx.restore();

  // Articulated Arms
  ctx.strokeStyle = ink;
  ctx.lineWidth = 11;
  if (armPose === "carry-bucket") {
    ctx.beginPath();
    ctx.moveTo(-44, -252);
    ctx.quadraticCurveTo(14 * facing, -206, 46 * facing, -218);
    ctx.moveTo(42, -252);
    ctx.quadraticCurveTo(60 * facing, -224, 62 * facing, -218);
    ctx.stroke();
    drawBucket2D(ctx, 64 * facing, -202, 1.38, ink);
  } else if (armPose === "hold-bucket-up") {
    ctx.beginPath();
    ctx.moveTo(-50, -252);
    ctx.quadraticCurveTo(-76, -218, -62, -162);
    ctx.moveTo(48, -252);
    ctx.quadraticCurveTo(84 * facing, -242, 86 * facing, -280);
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.arc(-62, -162, 8.5, 0, Math.PI * 2); ctx.fill();
    drawBucket2D(ctx, 88 * facing, -258, 1.25, ink);
  } else if (armPose === "panic") {
    const wave = Math.sin(t * 14) * 16;
    ctx.beginPath();
    ctx.moveTo(-50, -252);
    ctx.quadraticCurveTo(-86, -296, -74, -342 + wave);
    ctx.moveTo(50, -252);
    ctx.quadraticCurveTo(86, -296, 74, -342 - wave);
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.arc(-74, -342 + wave, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(74, -342 - wave, 8.5, 0, Math.PI * 2); ctx.fill();
  } else {
    // Idle or holding spear
    const sway = Math.sin(t * 2.4) * 4;
    ctx.beginPath();
    ctx.moveTo(-52, -254);
    ctx.quadraticCurveTo(-70, -202, -62 + sway, -158);
    ctx.moveTo(52, -254);
    ctx.quadraticCurveTo(70, -202, 54 * facing, armPose === "spear" ? -198 : -162 - sway);
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.arc(-62 + sway, -158, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(54 * facing, armPose === "spear" ? -198 : -162 - sway, 8.5, 0, Math.PI * 2); ctx.fill();
  }

  // Round Cream Head (slightly squashed 1.05:1 matching 38s0.png reference)
  ctx.save();
  ctx.translate(0, -366);
  ctx.beginPath();
  ctx.ellipse(0, 0, 74, 69, 0, 0, Math.PI * 2);
  ctx.fillStyle = headFill;
  ctx.fill();
  ctx.save();
  ctx.clip();
  // Soft warm rim shadow on shaded side
  ctx.fillStyle = headShade;
  ctx.beginPath();
  ctx.ellipse(20, 18, 74, 69, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = headFill;
  ctx.beginPath();
  ctx.ellipse(-10, -10, 68, 63, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Crisp outer head ink contour
  ctx.beginPath();
  ctx.ellipse(0, 0, 74, 69, 0, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 12;
  ctx.stroke();

  // Facial expressions
  const fx = facing * 6;
  ctx.strokeStyle = ink;
  ctx.fillStyle = ink;
  ctx.lineWidth = 8.5;

  if (expr === "deadpan") {
    ctx.beginPath();
    ctx.moveTo(-34 + fx, -22); ctx.lineTo(-10 + fx, -20);
    ctx.moveTo(10 + fx, -20); ctx.lineTo(34 + fx, -22);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-36 + fx, -2); ctx.lineTo(-10 + fx, -2);
    ctx.moveTo(10 + fx, -2); ctx.lineTo(36 + fx, -2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-14 + fx, 28); ctx.lineTo(14 + fx, 28);
    ctx.stroke();
  } else if (expr === "stern") {
    ctx.beginPath();
    ctx.moveTo(-36 + fx, -24); ctx.lineTo(-8 + fx, -14);
    ctx.moveTo(36 + fx, -24); ctx.lineTo(8 + fx, -14);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-34 + fx, -2); ctx.lineTo(-10 + fx, -2);
    ctx.moveTo(10 + fx, -2); ctx.lineTo(34 + fx, -2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(fx, 38, 16, Math.PI * 1.18, Math.PI * 1.82);
    ctx.stroke();
  } else if (expr === "shocked") {
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(-22 + fx, -26, 13, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(22 + fx, -26, 13, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    // Wide white eyes
    ctx.fillStyle = "#FFFFFF";
    ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.ellipse(-22 + fx, -2, 14.5, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(22 + fx, -2, 14.5, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.arc(-22 + fx, -2, 4.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(22 + fx, -2, 4.8, 0, Math.PI * 2); ctx.fill();
    // Open O mouth
    ctx.fillStyle = "#B8342A";
    ctx.beginPath(); ctx.ellipse(fx, 32, 13, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (expr === "smug" || expr === "happy") {
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(-22 + fx, 2, 12.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(22 + fx, 2, 12.5, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    if (expr === "happy") {
      ctx.fillStyle = "#FFFFFF";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(fx, 22, 19, 0.05 * Math.PI, 0.95 * Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(fx, 22, 15, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    }
  }

  if (mustache) {
    ctx.fillStyle = "#613619";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(fx, 14);
    ctx.quadraticCurveTo(fx - 16, 10, fx - 26, 20);
    ctx.quadraticCurveTo(fx - 12, 22, fx, 18);
    ctx.quadraticCurveTo(fx + 12, 22, fx + 26, 20);
    ctx.quadraticCurveTo(fx + 16, 10, fx, 14);
    ctx.fill();
    ctx.stroke();
  }

  if (sweat) {
    ctx.save();
    ctx.translate(-58 * facing, -22 + Math.sin(t * 8.5) * 6);
    ctx.fillStyle = PALETTE.sweatBlue;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.quadraticCurveTo(14, 4, 0, 18);
    ctx.quadraticCurveTo(-14, 4, 0, -18);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Headgear
  drawHeadgear(ctx, helmetStyle, helmetColor, ink);

  // Optional comedic stray feather tucked in hat (reference 00:38 gag)
  if (featherInHat) {
    ctx.save();
    ctx.translate(-34, -76);
    ctx.rotate(-0.42);
    ctx.fillStyle = "#6F5947";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, -24, 15, 36, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 16); ctx.lineTo(0, -56);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore(); // head
  ctx.restore(); // puppet
}

/**
 * Draw an articulated cartoon Pig puppet (illustrative study: Pig War 1859)
 */
export function renderPigPuppet(ctx, width, height, opts = {}) {
  const { t = 0, ink = PALETTE.ink, facing = 1, munch = true } = opts;
  ctx.clearRect(0, 0, width, height);
  ctx.save();
  ctx.translate(width * 0.5, height * 0.94);
  const s = width / 512;
  ctx.scale(s * facing, s);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const bob = Math.sin(t * 6) * 4;
  ctx.translate(0, bob);

  // Stubby dark legs
  ctx.strokeStyle = ink;
  ctx.lineWidth = 14;
  [[-64, -70], [-28, -68], [32, -70], [66, -68]].forEach(([lx, ly]) => {
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx, -6);
    ctx.stroke();
  });

  // Curly tail
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(-98, -126);
  ctx.bezierCurveTo(-132, -138, -138, -104, -114, -104);
  ctx.stroke();

  // Round plump pink body
  ctx.beginPath();
  ctx.ellipse(0, -128, 108, 74, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#F3A9B2";
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "#DF8894";
  ctx.beginPath();
  ctx.ellipse(0, -92, 110, 62, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  ctx.ellipse(0, -128, 108, 74, 0, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 12;
  ctx.stroke();

  // Head + ears + snout
  ctx.save();
  ctx.translate(92, -148 + (munch ? Math.sin(t * 10) * 6 : 0));
  // Ears
  ctx.fillStyle = "#F3A9B2";
  ctx.beginPath();
  ctx.moveTo(-26, -42); ctx.lineTo(-42, -88); ctx.lineTo(2, -56);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 58, 52, 0, 0, Math.PI * 2);
  ctx.fillStyle = "#F3A9B2";
  ctx.fill(); ctx.stroke();
  // Snout
  ctx.fillStyle = "#E88D9B";
  ctx.beginPath();
  ctx.ellipse(48, 8, 22, 26, 0, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = ink;
  ctx.beginPath(); ctx.arc(44, 4, 4.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(54, 4, 4.5, 0, Math.PI * 2); ctx.fill();
  // Unbothered happy/deadpan eye
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(8, -12, 11, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  // Potato in mouth
  ctx.fillStyle = "#C69553";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(36, 38, 24, 16, 0.2, 0, Math.PI * 2);
  ctx.fill(); ctx.stroke();
  ctx.restore();

  ctx.restore();
}

/**
 * Create a grounded 3D puppet mesh inside Three.js with real cutout shadow casting.
 */
export function createPuppetPlane(THREE, opts = {}) {
  const {
    width = 1.65,
    height = 2.06,
    canvasW = 512,
    canvasH = 640,
    drawFn = renderStickPuppet,
    initialOpts = {},
  } = opts;

  const canvas = document.createElement("canvas");
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext("2d");
  drawFn(ctx, canvasW, canvasH, initialOpts);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  // Pivot plane bottom-center at y = 0 for exact metric grounding
  const geo = new THREE.PlaneGeometry(width, height);
  geo.translate(0, height * 0.5, 0);

  const mat = new THREE.MeshBasicMaterial({
    map: texture,
    alphaTest: 0.5,
    transparent: false,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = false;
  // Exact silhouette shadow map via customDepthMaterial!
  mesh.customDepthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    map: texture,
    alphaTest: 0.5,
  });

  const api = {
    mesh,
    canvas,
    ctx,
    texture,
    update(newOpts) {
      drawFn(ctx, canvasW, canvasH, newOpts);
      texture.needsUpdate = true;
    },
    faceCameraY(camera) {
      const dx = camera.position.x - mesh.position.x;
      const dz = camera.position.z - mesh.position.z;
      mesh.rotation.y = Math.atan2(dx, dz);
    },
    dispose() {
      geo.dispose();
      mat.dispose();
      mesh.customDepthMaterial.dispose();
      texture.dispose();
    },
  };
  return api;
}
