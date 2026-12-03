// Kaset Pendaki v3 — Shared 3D PS1 Independent Studies (1080x1920) &
// 19.0s Deterministic HyperFrames Motion Preview Pilot.
// Pure deterministic function of timeline time t (zero Math.random per frame).

import * as THREE from "./vendor/three.module.js";
import {
  W,
  H,
  RW,
  RH,
  C,
  clamp,
  clamp01,
  lerp,
  smooth,
  easeOutExpo,
  lam,
  basic,
  scaleUV,
  buildTexturePack,
  addBox,
  addCyl,
  addCone,
  addContactShadow,
  buildPineTree,
  buildHiker,
  buildMbahJuruKunci,
  buildUncannyFigure,
  projectToScreen,
  drawScanlinesAndVignette,
  drawTrackingGlitch,
  drawDiegeticHud,
  drawForensicBrackets,
  drawPamaliFieldNoteSlip,
  drawHookTitle,
  drawCaptions,
} from "./ps1-kit.js";

// Caption clauses synced strictly to motion-preview/audio_meta.json timestamps
export const PILOT_CAPTIONS = [
  {
    start: 0.05,
    end: 2.38,
    lines: [[{ text: "Rombongan mereka ", accent: false }, { text: "cuma berlima.", accent: "amber" }]],
  },
  {
    start: 2.42,
    end: 4.78,
    lines: [
      [
        { text: "Tapi di ", accent: false },
        { text: "detik ke-14", accent: "amber" },
        { text: " kaset ini,", accent: false },
      ],
    ],
  },
  {
    start: 4.82,
    end: 6.96,
    lines: [
      [{ text: "ada ", accent: false }, { text: "satu orang lagi", accent: "red" }],
      [{ text: "di belakangnya.", accent: false }],
    ],
  },
  {
    start: 7.12,
    end: 10.52,
    lines: [
      [{ text: "Sebelum naik, ", accent: false }, { text: "Mbah penjaga pos", accent: "amber" }],
      [{ text: "sudah berpesan:", accent: false }],
    ],
  },
  {
    start: 10.54,
    end: 13.30,
    lines: [
      [{ text: "jangan hitung ulang", accent: "amber" }, { text: " rombongan", accent: false }],
      [{ text: "lewat tengah malam.", accent: false }],
    ],
  },
  {
    start: 13.45,
    end: 15.02,
    lines: [[{ text: "Begitu ", accent: false }, { text: "rekaman dijeda,", accent: "red" }]],
  },
  {
    start: 15.04,
    end: 18.95,
    lines: [
      [{ text: "bayangan di luar tenda itu", accent: false }],
      [{ text: "tak pernah bergerak.", accent: "red" }],
    ],
  },
];

// Expose readable non-caption text blocks for dom_lint.py readcheck verification
export function getPilotTexts(t) {
  const safeT = Math.max(0, Math.min(19.0, Number(t) || 0));
  const out = [];
  if (safeT >= 0.06 && safeT <= 4.07) {
    out.push({
      id: "hook-title",
      text: "ORANG KEENAM DI POS 3",
      bbox: [64 / W, 152 / H, 880 / W, 240 / H],
      fs: 76 / H,
    });
  }
  if (safeT >= 14.73 && safeT <= 19.0) {
    out.push({
      id: "pamali-card",
      text: "PAMALI POS 3 Jangan hitung ulang rombongan lewat pukul 00.00.",
      bbox: [530 / W, 1142 / H, 1016 / W, 1290 / H],
      fs: 26 / H,
    });
  }
  return out;
}

function activeCaptionAt(t) {
  for (const c of PILOT_CAPTIONS) {
    if (t >= c.start && t <= c.end) return c.lines;
  }
  return null;
}

// ============================================================================
// SCENE 1 WORLD: NIGHTSHOT FOREST TRAIL (HOOK & THUMBNAIL)
// ============================================================================
function buildHookWorld(T) {
  const scene = new THREE.Scene();
  const fogHex = 0x071009;
  scene.background = new THREE.Color(fogHex);
  scene.fog = new THREE.Fog(fogHex, 1.5, 11.5);

  const amb = new THREE.AmbientLight(0x27402a, 1.15);
  scene.add(amb);

  // Camera-mounted NightShot IR flash light
  const irFlash = new THREE.PointLight(0xdcf0da, 10.5, 11, 1.5);
  irFlash.position.set(0.15, 1.55, 2.0);
  scene.add(irFlash);

  // Secondary rim spill that reveals the 6th figure in the fog
  const rearSpill = new THREE.PointLight(0x9fc2a1, 2.8, 7.5, 1.4);
  rearSpill.position.set(0.4, 1.9, -1.6);
  scene.add(rearSpill);

  // Ground plane
  const groundGeo = scaleUV(new THREE.PlaneGeometry(16, 22, 8, 12), 8, 11);
  const ground = new THREE.Mesh(groundGeo, lam({ map: T.soil }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, 0, -4);
  scene.add(ground);

  // Rocks along trail edge
  const rockMat = lam({ map: T.rock });
  const rockPos = [
    [-0.9, 0.14, 0.6, 0.35],
    [0.95, 0.16, -0.4, 0.42],
    [-0.75, 0.12, -2.1, 0.3],
    [1.15, 0.2, -3.2, 0.5],
  ];
  for (const [x, y, z, s] of rockPos) {
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(s, 0), rockMat);
    r.position.set(x, y, z);
    r.scale.set(1.2, 0.7, 1.0);
    scene.add(r);
  }

  // Dense flanking pine grove
  const treeCoords = [
    [-1.75, -0.2, 1.05, 1],
    [1.8, -0.5, 1.12, 2],
    [-2.05, -2.4, 1.2, 3],
    [1.65, -2.8, 1.1, 4],
    [-1.25, -4.6, 1.25, 5],
    [1.45, -4.8, 1.3, 6],
    [-0.4, -6.4, 1.35, 7],
    [0.8, -6.9, 1.25, 8],
    [-2.4, -5.8, 1.15, 9],
  ];
  for (const [x, z, sc, sd] of treeCoords) {
    const tree = buildPineTree(T, sc, sd);
    tree.position.set(x, 0, z);
    scene.add(tree);
  }

  // Wooden POS 3 / 2.640 MDPL trail sign visible in midground
  const signGroup = new THREE.Group();
  signGroup.position.set(0.08, 0, -1.55);
  signGroup.rotation.y = -0.18;
  addCyl(signGroup, 0.045, 0.055, 1.45, 5, lam({ map: T.bark }), 0, 0.72, 0);
  const boardMats = [
    lam({ map: T.bark }),
    lam({ map: T.bark }),
    lam({ map: T.bark }),
    lam({ map: T.bark }),
    lam({ map: T.signPos3 }),
    lam({ map: T.bark }),
  ];
  const board = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.3, 0.05), boardMats);
  board.position.set(0.02, 1.24, 0.03);
  signGroup.add(board);
  scene.add(signGroup);

  // Hero hiker turning sharply toward camera (fully inside left-center frame)
  const hiker = buildHiker(T);
  hiker.position.set(-0.24, 0, 0.15);
  hiker.rotation.y = 0.44;
  scene.add(hiker);

  // Cold breath vapor puffs
  const breathMat = basic({ color: 0xcbe4ca, transparent: true, opacity: 0.45, side: THREE.DoubleSide });
  const breaths = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.06), breathMat);
    scene.add(m);
    breaths.push(m);
  }

  // Motionless uncanny 6th figure standing in the dark pines behind him
  const anomaly = buildUncannyFigure({ color: 0x162619, emissive: 0x050b06 });
  anomaly.position.set(0.56, 0, -2.55);
  anomaly.rotation.y = -0.15;
  scene.add(anomaly);

  // Drifting low-poly mist ribbons
  const mistMat = basic({ color: 0x4b6a4e, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false });
  const mists = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.85), mistMat);
    m.position.set(-1.5 + i * 0.65, 0.65 + (i % 2) * 0.45, -1.4 - i * 0.9);
    scene.add(m);
    mists.push({ m, baseX: m.position.x, speed: 0.14 + (i % 3) * 0.05 });
  }

  return { scene, irFlash, rearSpill, hiker, anomaly, breaths, mists };
}

// ============================================================================
// SCENE 2 WORLD: INHABITED BASECAMP AMBER PORCH
// ============================================================================
function buildBasecampWorld(T) {
  const scene = new THREE.Scene();
  const fogHex = 0x120d09;
  scene.background = new THREE.Color(fogHex);
  scene.fog = new THREE.Fog(fogHex, 2.2, 12.5);

  const amb = new THREE.AmbientLight(0x4b311d, 1.0);
  scene.add(amb);

  // Swaying overhead tungsten hanging bulb
  const bulbPivot = new THREE.Group();
  bulbPivot.position.set(0.0, 2.68, 0.45);
  addCyl(bulbPivot, 0.008, 0.008, 0.68, 4, basic({ color: 0x1e140d }), 0, -0.34, 0);
  addCone(bulbPivot, 0.18, 0.1, 7, lam({ color: 0x2f2117 }), 0, -0.68, 0);
  const bulbMesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), basic({ color: 0xffe29a }));
  bulbMesh.position.set(0, -0.74, 0);
  bulbPivot.add(bulbMesh);
  const bulbLight = new THREE.PointLight(0xe2aa59, 14.5, 11, 1.4);
  bulbLight.position.set(0, -0.82, 0.1);
  bulbPivot.add(bulbLight);
  scene.add(bulbPivot);

  // Warm rim fill from kitchen doorway
  const sideLight = new THREE.PointLight(0xb86f32, 3.8, 8, 1.5);
  sideLight.position.set(-1.8, 1.4, 1.1);
  scene.add(sideLight);

  // Floor
  const floor = new THREE.Mesh(
    scaleUV(new THREE.PlaneGeometry(8, 8), 4, 4),
    lam({ map: T.timber, color: 0x7c5b3e })
  );
  floor.rotation.x = -Math.PI / 2;
  scene.add(floor);

  // Back timber wall + woven bamboo lower wainscot
  const upperWall = new THREE.Mesh(
    scaleUV(new THREE.PlaneGeometry(6.5, 2.2), 3, 1.2),
    lam({ map: T.timber })
  );
  upperWall.position.set(0, 2.1, -1.15);
  scene.add(upperWall);

  const lowerWall = new THREE.Mesh(
    scaleUV(new THREE.PlaneGeometry(6.5, 1.1), 4, 1),
    lam({ map: T.bamboo })
  );
  lowerWall.position.set(0, 0.55, -1.13);
  scene.add(lowerWall);

  // Porch timber posts
  const postMat = lam({ map: T.timber, color: 0x8b6240 });
  addBox(scene, 0.14, 3.2, 0.14, postMat, -1.45, 1.6, -1.05);
  addBox(scene, 0.14, 3.2, 0.14, postMat, 1.45, 1.6, -1.05);

  // Framed mountain trail map poster on left wall
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.85), lam({ map: T.trailMap }));
  poster.position.set(-0.78, 1.68, -1.09);
  scene.add(poster);

  // Diegetic BASECAMP wooden sign on upper right wall
  const bcSign = new THREE.Mesh(new THREE.PlaneGeometry(1.12, 0.32), lam({ map: T.signBasecamp }));
  bcSign.position.set(0.45, 2.02, -1.09);
  scene.add(bcSign);

  // Mbah Juru Kunci seated behind wooden warung table
  const mbah = buildMbahJuruKunci(T);
  mbah.position.set(0.08, 0.34, -0.05);
  scene.add(mbah);

  // Wooden bench behind Mbah
  addBox(scene, 1.1, 0.08, 0.36, postMat, 0.08, 0.42, -0.15);

  // Foreground wooden table + props (thermos, coffee mug, logbook)
  const tableTop = addBox(scene, 1.65, 0.08, 0.72, lam({ map: T.timber }), 0, 0.76, 0.62);
  addBox(scene, 0.09, 0.76, 0.09, postMat, -0.72, 0.38, 0.34);
  addBox(scene, 0.09, 0.76, 0.09, postMat, 0.72, 0.38, 0.34);
  addBox(scene, 0.09, 0.76, 0.09, postMat, -0.72, 0.38, 0.9);
  addBox(scene, 0.09, 0.76, 0.09, postMat, 0.72, 0.38, 0.9);

  // Metal thermos on left of table
  addCyl(scene, 0.055, 0.06, 0.3, 7, lam({ color: 0x9aa4a0 }), -0.42, 0.95, 0.62);
  addCyl(scene, 0.052, 0.055, 0.06, 7, lam({ color: 0x262422 }), -0.42, 1.13, 0.62);

  // Coffee glass on right of table
  addCyl(scene, 0.045, 0.038, 0.12, 7, lam({ color: 0xc2b299 }), 0.32, 0.86, 0.7);
  addCyl(scene, 0.04, 0.035, 0.08, 7, lam({ color: 0x26150c }), 0.32, 0.85, 0.7);

  // Open hiker logbook in center
  addBox(scene, 0.28, 0.025, 0.2, lam({ color: 0xd9c7a4 }), -0.04, 0.815, 0.74, 0, 0.14, 0);

  // Steaming coffee puffs
  const steamMat = basic({ color: 0xf4dec0, transparent: true, opacity: 0.42, side: THREE.DoubleSide });
  const steams = [];
  for (let i = 0; i < 4; i++) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.055, 0.055), steamMat);
    scene.add(m);
    steams.push(m);
  }

  return { scene, bulbPivot, mbah, steams, tableTop };
}

// ============================================================================
// SCENE 3 WORLD: OVER-THE-SHOULDER TRAIL POV + KAIN MERAH
// ============================================================================
function buildTrailPovWorld(T) {
  const scene = new THREE.Scene();
  const fogHex = 0x060e08;
  scene.background = new THREE.Color(fogHex);
  scene.fog = new THREE.Fog(fogHex, 1.3, 10.5);

  scene.add(new THREE.AmbientLight(0x203523, 1.0));

  // Headlamp beam shooting forward down the narrow trail
  const beam = new THREE.SpotLight(0xdcf0da, 18, 12, Math.PI / 5, 0.55, 1.3);
  beam.position.set(-0.22, 1.56, 0.1);
  beam.target.position.set(0.18, 1.0, -4.5);
  scene.add(beam);
  scene.add(beam.target);

  const camFill = new THREE.PointLight(0x95bd97, 6.2, 6.0, 1.5);
  camFill.position.set(0.4, 1.62, 1.35);
  scene.add(camFill);

  // Steep mossy ridge ground
  const ground = new THREE.Mesh(
    scaleUV(new THREE.PlaneGeometry(14, 24), 7, 12),
    lam({ map: T.soil })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, 0, -6);
  scene.add(ground);

  // Pines lining the narrow trail
  const trees = [
    [-1.45, -0.8, 1.1, 1],
    [1.3, -1.4, 1.05, 2],
    [-1.6, -3.1, 1.2, 3],
    [1.25, -3.5, 1.15, 4],
    [-1.1, -5.4, 1.25, 5],
    [1.4, -5.8, 1.3, 6],
    [0.1, -7.8, 1.35, 7],
  ];
  for (const [x, z, sc, sd] of trees) {
    const tr = buildPineTree(T, sc, sd);
    tr.position.set(x, 0, z);
    scene.add(tr);
  }

  // Gnarled overhanging branch + fluttering red boundary cloth (kain merah)
  const branchGroup = new THREE.Group();
  branchGroup.position.set(0.95, 1.55, -2.05);
  addCyl(branchGroup, 0.04, 0.07, 1.35, 5, lam({ map: T.bark }), -0.35, 0, 0, 0, 0, 1.32);
  const cloth = new THREE.Mesh(
    new THREE.PlaneGeometry(0.18, 0.42, 1, 3),
    lam({ map: T.redCloth, side: THREE.DoubleSide, emissive: 0x3b0b08 })
  );
  cloth.position.set(-0.62, -0.28, 0);
  branchGroup.add(cloth);
  scene.add(branchGroup);

  // Hiker walking away from camera (OTS carrier pack framing)
  const hiker = buildHiker(T);
  hiker.position.set(-0.24, 0, 0.0);
  hiker.rotation.y = Math.PI - 0.14;
  scene.add(hiker);

  // Distant uncanny silhouette barely visible down the trail
  const distantFig = buildUncannyFigure({ color: 0x152518 });
  distantFig.position.set(0.08, 0, -5.4);
  scene.add(distantFig);

  return { scene, hiker, cloth, beam };
}

// ============================================================================
// SCENE 4 WORLD: TENT INTERIOR & FORENSIC II PAUSED REVEAL
// ============================================================================
function buildTentWorld(T) {
  const scene = new THREE.Scene();
  const fogHex = 0x060d08;
  scene.background = new THREE.Color(fogHex);
  scene.fog = new THREE.Fog(fogHex, 1.6, 8.5);

  scene.add(new THREE.AmbientLight(0x28402b, 1.05));

  // Small phosphor camp lantern on tent floor
  const lanternLight = new THREE.PointLight(0xbbe0ba, 9.5, 6.5, 1.5);
  lanternLight.position.set(-0.08, 0.42, 0.18);
  scene.add(lanternLight);

  // Exterior backlight illuminating the translucent rear tent wall so the shadow looms starkly
  const backSpill = new THREE.PointLight(0x9bc49d, 10.0, 5.5, 1.2);
  backSpill.position.set(0.32, 1.15, -2.55);
  scene.add(backSpill);

  // Tent groundsheet floor
  const floor = new THREE.Mesh(
    scaleUV(new THREE.PlaneGeometry(3.2, 4.0), 2, 3),
    lam({ color: 0x1a281c })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, 0, -0.2);
  scene.add(floor);

  // Translucent A-frame tent walls
  const wallMat = lam({
    map: T.tentFabric,
    color: 0x7da080,
    transparent: true,
    opacity: 0.76,
    side: THREE.DoubleSide,
  });
  const backWallMat = lam({
    map: T.tentFabric,
    color: 0xb2d4b5,
    emissive: 0x2c4a30,
    transparent: true,
    opacity: 0.48,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  // Left & right A-frame sloped walls meeting at the ridge pole (0, 1.66)
  // Using YXZ Euler order so local X tilt pitches each wall inward toward x=0
  const slopeAngle = Math.atan2(1.05, 1.66);
  const slopeLen = Math.hypot(1.05, 1.66);

  const leftWall = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(3.6, slopeLen), 2, 2), wallMat);
  leftWall.position.set(-0.525, 0.83, -0.25);
  leftWall.rotation.order = "YXZ";
  leftWall.rotation.y = Math.PI / 2;
  leftWall.rotation.x = slopeAngle;
  scene.add(leftWall);

  const rightWall = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(3.6, slopeLen), 2, 2), wallMat);
  rightWall.position.set(0.525, 0.83, -0.25);
  rightWall.rotation.order = "YXZ";
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.rotation.x = slopeAngle;
  scene.add(rightWall);

  // Back triangular translucent wall
  const backWall = new THREE.Mesh(scaleUV(new THREE.PlaneGeometry(2.5, 1.9), 2, 2), backWallMat);
  backWall.position.set(0, 0.9, -1.35);
  backWall.renderOrder = 2;
  scene.add(backWall);

  // Ridge pole, rear pole & center zipper seam
  const poleMat = lam({ color: 0x202d22 });
  addCyl(scene, 0.022, 0.022, 3.6, 5, poleMat, 0, 1.66, -0.25, Math.PI / 2, 0, 0);
  addCyl(scene, 0.02, 0.02, 1.72, 5, poleMat, 0, 0.86, -1.33);
  addBox(scene, 0.025, 1.65, 0.015, basic({ color: 0x111a12 }), 0, 0.84, -1.32);

  // Camp lantern mesh on floor
  addCyl(scene, 0.055, 0.065, 0.14, 6, basic({ color: 0xdcf0da }), -0.06, 0.12, 0.18);
  addCyl(scene, 0.068, 0.068, 0.04, 6, poleMat, -0.06, 0.03, 0.18);
  addCyl(scene, 0.068, 0.068, 0.035, 6, poleMat, -0.06, 0.2, 0.18);

  // Sleeping mat inside tent
  addBox(scene, 0.65, 0.04, 1.4, lam({ map: T.mat }), -0.48, 0.025, 0.15);

  // Seated startled hiker on left turning toward the back-right wall
  const hiker = buildHiker(T);
  hiker.position.set(-0.46, -0.46, 0.18);
  hiker.rotation.y = 0.88;
  hiker.userData.head.rotation.y = -0.25;
  scene.add(hiker);

  // Stark dark motionless silhouette standing right OUTSIDE the translucent rear tent wall
  const shadowFig = buildUncannyFigure({ color: 0x020403, emissive: 0x000000 });
  shadowFig.position.set(0.32, 0.02, -1.52);
  shadowFig.scale.set(0.98, 0.9, 0.98);
  scene.add(shadowFig);

  // Subtle backlit outer moon/mist glow plane behind the exterior figure so silhouette pops unmistakably
  const outerGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.1),
    basic({ color: 0x4b6e4e })
  );
  outerGlow.position.set(0.15, 0.95, -2.15);
  scene.add(outerGlow);

  return { scene, hiker, shadowFig, lanternLight };
}

// ============================================================================
// MAIN REUSABLE ENGINE (SHARED BY STUDIES & 19.0s MOTION PREVIEW PILOT)
// ============================================================================
export function createKasetEngine(glCanvas, hudCanvas) {
  const renderer = new THREE.WebGLRenderer({
    canvas: glCanvas,
    antialias: false,
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(1);
  renderer.setSize(RW, RH, false);

  const hudCtx = hudCanvas.getContext("2d");
  const camera = new THREE.PerspectiveCamera(52, RW / RH, 0.08, 60);

  const T = buildTexturePack();
  const hookW = buildHookWorld(T);
  const baseW = buildBasecampWorld(T);
  const povW = buildTrailPovWorld(T);
  const tentW = buildTentWorld(T);

  // Foreground pine occluder for T06 wipe-by transition (13.15 -> 13.55s)
  function drawPineWipeOverlay(ctx, progress) {
    if (progress <= 0 || progress >= 1) return;
    const cx = lerp(W + 320, -320, progress);
    ctx.save();
    ctx.fillStyle = "#040805";
    ctx.fillRect(cx - 210, 0, 420, H);
    // Jagged pine silhouettes on edges of the wiping trunk
    ctx.fillStyle = "#0A140C";
    for (let y = 0; y < H; y += 90) {
      ctx.beginPath();
      ctx.moveTo(cx - 210, y);
      ctx.lineTo(cx - 320, y + 45);
      ctx.lineTo(cx - 210, y + 90);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(cx + 210, y);
      ctx.lineTo(cx + 320, y + 45);
      ctx.lineTo(cx + 210, y + 90);
      ctx.fill();
    }
    ctx.restore();
  }

  // Render Scene 1 at local time lt (0..7.0s)
  function renderHookScene(lt, opts = {}) {
    camera.fov = opts.fov || 52;
    camera.updateProjectionMatrix();

    const breatheX = 0.025 * Math.sin(lt * 1.4);
    const breatheY = 0.018 * Math.cos(lt * 1.1);
    const revealPan = smooth(4.2, 6.2, lt);

    camera.position.set(
      lerp(-0.04, 0.14, revealPan) + breatheX,
      1.46 + breatheY,
      lerp(2.42, 2.22, revealPan)
    );
    camera.lookAt(lerp(-0.04, 0.12, revealPan), 1.24, -1.6);
    camera.updateMatrixWorld();

    // Hiker subtle turn toward lens + breathing
    const turn = smooth(0.15, 1.35, lt);
    hookW.hiker.userData.head.rotation.set(
      -0.04 + 0.02 * Math.sin(lt * 2.2),
      lerp(-0.42, 0.24, turn),
      0
    );
    hookW.hiker.userData.leftArm.rotation.x = -0.55;
    hookW.hiker.userData.rightArm.rotation.x = -0.35 + 0.06 * Math.sin(lt * 1.9);
    hookW.hiker.userData.torso.scale.y = 1 + 0.012 * Math.sin(lt * 2.4);

    // Rear spill intensifies slightly when the 6th figure is called out
    hookW.rearSpill.intensity = lerp(2.2, 5.2, smooth(4.2, 5.6, lt));

    // Breath vapor puffs
    hookW.breaths.forEach((b, i) => {
      const ph = ((lt * 0.45 + i * 0.25) % 1 + 1) % 1;
      b.position.set(-0.22 + ph * 0.16, 1.44 + ph * 0.24, 0.42 + ph * 0.12);
      b.scale.setScalar(0.7 + ph * 1.4);
      b.lookAt(camera.position);
    });

    // Drifting mist
    for (const item of hookW.mists) {
      item.m.position.x = item.baseX + Math.sin(lt * item.speed + item.baseX) * 0.45;
      item.m.lookAt(camera.position);
    }

    renderer.render(hookW.scene, camera);

    const anomalyScreen = projectToScreen(new THREE.Vector3(0.56, 1.12, -2.55), camera);
    return { anomalyScreen };
  }

  // Render Scene 2 at local time lt (0..6.4s)
  function renderBasecampScene(lt) {
    camera.fov = 50;
    camera.updateProjectionMatrix();

    const push = smooth(0.0, 5.8, lt);
    camera.position.set(
      lerp(-0.08, 0.06, push) + 0.015 * Math.sin(lt * 1.1),
      1.34 + 0.012 * Math.cos(lt * 0.9),
      lerp(2.22, 1.95, push)
    );
    camera.lookAt(0.04, 1.12, -0.2);
    camera.updateMatrixWorld();

    // Swaying overhead hanging tungsten bulb
    baseW.bulbPivot.rotation.z = Math.sin(lt * 1.85) * 0.075;
    baseW.bulbPivot.rotation.x = Math.cos(lt * 1.3) * 0.03;

    // Mbah calm nod & hand gesture
    baseW.mbah.userData.head.rotation.set(
      0.04 + 0.06 * Math.sin(lt * 1.9),
      0.08 * Math.sin(lt * 0.9),
      0
    );
    baseW.mbah.userData.rightArm.rotation.x = -0.15 + 0.12 * Math.sin(lt * 2.1);

    // Rising coffee steam
    baseW.steams.forEach((s, i) => {
      const ph = ((lt * 0.42 + i * 0.25) % 1 + 1) % 1;
      s.position.set(0.32 + Math.sin(lt * 2 + i) * 0.025, 0.94 + ph * 0.28, 0.7);
      s.scale.setScalar(0.6 + ph * 1.1);
      s.lookAt(camera.position);
    });

    renderer.render(baseW.scene, camera);
  }

  // Render Scene 3 (Trail POV + kain merah) at local time lt
  function renderTrailPovScene(lt) {
    camera.fov = 54;
    camera.updateProjectionMatrix();

    const walk = lt * 3.8;
    camera.position.set(
      0.34 + 0.03 * Math.sin(walk),
      1.56 + 0.03 * Math.abs(Math.sin(walk)),
      1.52
    );
    camera.lookAt(-0.05, 1.16, -2.8);
    camera.updateMatrixWorld();

    povW.hiker.userData.leftLeg.rotation.x = Math.sin(walk) * 0.32;
    povW.hiker.userData.rightLeg.rotation.x = -Math.sin(walk) * 0.32;
    povW.hiker.userData.leftArm.rotation.x = -Math.sin(walk) * 0.25;
    povW.hiker.userData.rightArm.rotation.x = Math.sin(walk) * 0.25;
    povW.hiker.userData.head.rotation.y = 0.18 * Math.sin(lt * 1.1);

    // Fluttering red boundary cloth
    povW.cloth.rotation.z = 0.12 + 0.18 * Math.sin(lt * 4.2);
    povW.cloth.rotation.y = 0.25 * Math.cos(lt * 3.1);

    renderer.render(povW.scene, camera);
  }

  // Render Scene 4 (Tent interior + forensic II PAUSED) at local time lt (0..5.6s)
  function renderTentScene(lt, opts = {}) {
    const freezeAt = opts.freezeAt !== undefined ? opts.freezeAt : 0.95;
    const isFrozen = lt >= freezeAt;
    const animT = isFrozen ? freezeAt : lt;
    const zoomP = isFrozen ? smooth(freezeAt, freezeAt + 0.55, lt) : 0;

    // Damped tape-stop jolt on freeze
    const dtFreeze = Math.max(0, lt - freezeAt);
    const jolt = isFrozen ? Math.exp(-dtFreeze * 11) * Math.sin(dtFreeze * 46) * 0.045 : 0;

    camera.fov = lerp(54, 46, zoomP);
    camera.updateProjectionMatrix();

    camera.position.set(
      lerp(-0.04, 0.04, zoomP) + jolt + (isFrozen ? 0 : 0.02 * Math.sin(animT * 2.0)),
      lerp(0.98, 1.02, zoomP) + jolt * 0.5,
      lerp(1.88, 1.56, zoomP)
    );
    camera.lookAt(lerp(-0.06, 0.06, zoomP), lerp(0.88, 0.94, zoomP), -1.45);
    camera.updateMatrixWorld();

    tentW.hiker.userData.head.rotation.y = lerp(-0.05, -0.32, smooth(0.0, 0.75, animT));
    tentW.lanternLight.intensity = 9.0 + 0.7 * Math.sin(animT * 7.5);

    renderer.render(tentW.scene, camera);

    const headTop = projectToScreen(new THREE.Vector3(0.32, 1.58, -1.52), camera);
    const torsoBot = projectToScreen(new THREE.Vector3(0.32, 0.78, -1.52), camera);
    const shadowBox = {
      cx: (headTop.x + torsoBot.x) * 0.5,
      cy: (headTop.y + torsoBot.y) * 0.5,
      bw: 276,
      bh: Math.max(360, Math.abs(torsoBot.y - headTop.y) + 72),
    };
    return { isFrozen, zoomP, shadowBox };
  }

  // ============================================================================
  // 5 INDEPENDENT 1080x1920 STATIC STUDIES
  // ============================================================================
  function renderStudy(studyName) {
    hudCtx.clearRect(0, 0, W, H);

    if (studyName === "hook") {
      renderHookScene(5.2);
      drawScanlinesAndVignette(hudCtx);
      drawDiegeticHud(hudCtx, {
        paused: false,
        modeLabel: "NIGHTSHOT · 2.640 MDPL",
        timecode: "12 NOV 2003 · 02:18:44",
        progress: 0.24,
        tallyOn: true,
      });
      drawHookTitle(hudCtx, "ORANG KEENAM DI POS 3", 1);
      drawCaptions(hudCtx, [
        [{ text: "Rombongan mereka ", accent: false }, { text: "cuma berlima.", accent: "amber" }],
      ]);
      return;
    }

    if (studyName === "basecamp") {
      renderBasecampScene(2.4);
      drawScanlinesAndVignette(hudCtx, { scanAlpha: 0.11 });
      drawDiegeticHud(hudCtx, {
        paused: false,
        modeLabel: "BASECAMP · 19:42 WIB",
        timecode: "11 NOV 2003 · 19:42:10",
        progress: 0.48,
        tallyOn: true,
      });
      drawCaptions(hudCtx, [
        [{ text: "jangan hitung ulang", accent: "amber" }, { text: " rombongan", accent: false }],
        [{ text: "lewat tengah malam.", accent: false }],
      ]);
      return;
    }

    if (studyName === "trail-pov") {
      renderTrailPovScene(1.8);
      drawScanlinesAndVignette(hudCtx);
      drawDiegeticHud(hudCtx, {
        paused: false,
        modeLabel: "NIGHTSHOT · POS 2 -> 3",
        timecode: "12 NOV 2003 · 00:47:19",
        progress: 0.62,
        tallyOn: true,
      });
      drawCaptions(hudCtx, [
        [{ text: "Kain merah di dahan itu", accent: "red" }],
        [{ text: "tanda batas jalur terlarang.", accent: false }],
      ]);
      return;
    }

    if (studyName === "pause-pamali") {
      const { shadowBox } = renderTentScene(2.4, { freezeAt: 0.95 });
      drawScanlinesAndVignette(hudCtx, { scanAlpha: 0.18 });
      drawDiegeticHud(hudCtx, {
        paused: true,
        modeLabel: "ZOOM 2X · POS 3",
        timecode: "12 NOV 2003 · 02:19:02",
        progress: 0.82,
      });
      const bx = clamp(shadowBox.cx, 500, 860);
      const by = clamp(shadowBox.cy, 380, 760);
      drawForensicBrackets(hudCtx, bx, by, shadowBox.bw, shadowBox.bh, 1);
      drawPamaliFieldNoteSlip(hudCtx, {
        progress: 1,
        anchorX: bx,
        anchorY: by + shadowBox.bh / 2,
        x: 530,
        y: 1142,
      });
      drawCaptions(hudCtx, [
        [{ text: "bayangan di luar tenda itu", accent: false }],
        [{ text: "tak pernah bergerak.", accent: "red" }],
      ]);
      return;
    }

    if (studyName === "thumbnail") {
      // Option A — Forensic NightShot Tape Frame (central 1:1 safe zone y=420..1500, zero subtitles)
      const { anomalyScreen } = renderHookScene(5.6, { fov: 49 });
      drawScanlinesAndVignette(hudCtx, { scanAlpha: 0.16 });

      // Seamless top readability scrim (y = 0..860)
      const sc = hudCtx.createLinearGradient(0, 0, 0, 860);
      sc.addColorStop(0, "rgba(5, 9, 6, 0.86)");
      sc.addColorStop(0.55, "rgba(5, 9, 6, 0.52)");
      sc.addColorStop(1, "rgba(5, 9, 6, 0)");
      hudCtx.fillStyle = sc;
      hudCtx.fillRect(0, 0, W, 860);

      drawDiegeticHud(hudCtx, {
        paused: true,
        modeLabel: "ZOOM 2X · POS 3",
        hideBottomStrip: true,
      });

      // Red forensic brackets around background 6th figure
      const bx = clamp(anomalyScreen.x, 600, 880);
      const by = clamp(anomalyScreen.y, 680, 1140);
      drawForensicBrackets(hudCtx, bx, by, 230, 380, 1);

      // 2-line Oswald 700 headline inside 1:1 central safe zone (y = 440..720)
      hudCtx.save();
      hudCtx.font = '700 132px "Oswald", sans-serif';
      hudCtx.textAlign = "left";
      hudCtx.textBaseline = "top";
      const hx = 68;
      const hy = 436;
      hudCtx.fillStyle = "rgba(5, 9, 6, 0.9)";
      hudCtx.fillText("ORANG KEENAM", hx + 6, hy + 6);
      hudCtx.fillText("DI POS 3", hx + 6, hy + 144);
      hudCtx.fillStyle = C.flashPale;
      hudCtx.fillText("ORANG KEENAM", hx, hy);
      hudCtx.fillStyle = C.pamaliAmber;
      hudCtx.fillText("DI POS 3", hx, hy + 144);

      // Tilted amber PAMALI archival stamp cleanly placed to the right of DI POS 3
      hudCtx.translate(776, 650);
      hudCtx.rotate(-0.11);
      hudCtx.fillStyle = "rgba(16, 22, 17, 0.94)";
      hudCtx.fillRect(-130, -34, 260, 68);
      hudCtx.strokeStyle = C.pamaliAmber;
      hudCtx.lineWidth = 4;
      hudCtx.strokeRect(-130, -34, 260, 68);
      hudCtx.font = '600 32px "IBM Plex Mono", monospace';
      hudCtx.fillStyle = C.pamaliAmber;
      hudCtx.textAlign = "center";
      hudCtx.textBaseline = "middle";
      hudCtx.fillText("PAMALI · 04", 0, 2);
      hudCtx.restore();
    }
  }

  // ============================================================================
  // 19.0s DETERMINISTIC MOTION PREVIEW PILOT
  // Scene 1: 0.0 - 7.0s (Hook NightShot + 6th figure reveal)
  // T01 Tracking tear glitch: 6.85 - 7.20s
  // Scene 2: 7.0 - 13.4s (Inhabited Basecamp Amber + Mbah Juru Kunci)
  // T06 Foreground pine wipe-by: 13.15 - 13.55s
  // Scene 4: 13.4 - 19.0s (Tent interior + T08 freeze-jolt II PAUSED at 14.35s + PAMALI slip)
  // ============================================================================
  function renderPilot(tRaw) {
    const t = clamp(Number(tRaw) || 0, 0, 19.0);
    hudCtx.clearRect(0, 0, W, H);
    const tallyOn = Math.floor(t * 2) % 2 === 0;
    const progress = t / 19.0;

    if (t < 7.0) {
      renderHookScene(t);
      drawScanlinesAndVignette(hudCtx);

      // T01 tracking-tear onset at end of scene 1
      if (t > 6.82) {
        drawTrackingGlitch(hudCtx, (t - 6.82) / 0.18, Math.floor(t * 30));
      }

      drawDiegeticHud(hudCtx, {
        paused: false,
        modeLabel: "NIGHTSHOT · 2.640 MDPL",
        timecode: `12 NOV 2003 · 02:18:${String(40 + Math.floor(t)).padStart(2, "0")}`,
        progress,
        tallyOn,
      });

      if (t >= 0.06 && t <= 4.07) {
        const titleP = t < 3.65 ? smooth(0.06, 0.42, t) : 1 - smooth(3.65, 4.07, t);
        drawHookTitle(hudCtx, "ORANG KEENAM DI POS 3", titleP);
      }
    } else if (t < 13.4) {
      const lt = t - 7.0;
      renderBasecampScene(lt);
      drawScanlinesAndVignette(hudCtx, { scanAlpha: 0.11 });

      // T01 tracking-tear settle into basecamp
      if (t < 7.22) {
        drawTrackingGlitch(hudCtx, 1 - (t - 7.0) / 0.22, Math.floor(t * 30));
      }

      drawDiegeticHud(hudCtx, {
        paused: false,
        modeLabel: "BASECAMP · 19:42 WIB",
        timecode: `11 NOV 2003 · 19:42:${String(10 + Math.floor(lt)).padStart(2, "0")}`,
        progress,
        tallyOn,
      });

      // T06 foreground pine wipe-by entry
      if (t > 13.15) {
        drawPineWipeOverlay(hudCtx, (t - 13.15) / 0.4);
      }
    } else {
      const lt = t - 13.4;
      const freezeAt = 0.95; // t = 14.35s
      const { isFrozen, shadowBox } = renderTentScene(lt, { freezeAt });
      drawScanlinesAndVignette(hudCtx, { scanAlpha: isFrozen ? 0.18 : 0.14 });

      // T06 foreground pine wipe-by exit
      if (t < 13.55) {
        drawPineWipeOverlay(hudCtx, (t - 13.15) / 0.4);
      }

      // T08 tape-stop glitch flash right at freeze
      if (lt >= freezeAt && lt < freezeAt + 0.24) {
        drawTrackingGlitch(hudCtx, 1 - (lt - freezeAt) / 0.24, Math.floor(t * 30));
      }

      drawDiegeticHud(hudCtx, {
        paused: isFrozen,
        modeLabel: isFrozen ? "ZOOM 2X · POS 3" : "NIGHTSHOT · TENDA",
        timecode: isFrozen
          ? "12 NOV 2003 · 02:19:02"
          : `12 NOV 2003 · 02:19:0${Math.min(2, Math.floor(lt * 2))}`,
        progress,
        tallyOn,
      });

      if (isFrozen) {
        const dtF = lt - freezeAt;
        const bx = clamp(shadowBox.cx, 500, 860);
        const by = clamp(shadowBox.cy, 380, 760);
        drawForensicBrackets(hudCtx, bx, by, shadowBox.bw, shadowBox.bh, dtF / 0.28);

        if (dtF >= 0.35) {
          drawPamaliFieldNoteSlip(hudCtx, {
            progress: (dtF - 0.35) / 0.55,
            anchorX: bx,
            anchorY: by + shadowBox.bh / 2,
            x: 530,
            y: 1142,
          });
        }
      }
    }

    const cap = activeCaptionAt(t);
    if (cap) drawCaptions(hudCtx, cap);
  }

  return { renderStudy, renderPilot };
}
