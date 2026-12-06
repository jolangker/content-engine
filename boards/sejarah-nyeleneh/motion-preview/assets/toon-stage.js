/**
 * Sejarah Nyeleneh — Reusable Three.js 2.5D-in-3D Cel-Shaded Diorama Engine (toon-stage.js)
 * Features:
 * - 3-step nearest-neighbor MeshToonMaterial + inverted-hull (#130016) & edge ink outlines
 * - Flat-swatch color fidelity (THREE.NoToneMapping + THREE.SRGBColorSpace)
 * - Real 3D DirectionalLight cast shadows tinted violet (#3E2A42 daylight) / indigo (#424A83 sunset)
 * - Smooth two-mood Sky Dome & atmospheric horizon fog (daylight <-> dramatic sunset)
 * - Deterministic Z-buffer Subtle Depth-of-Field (12-tap Poisson disc + subtle warm vignette)
 * - InstancedMesh crowd soldiers (1 draw call for 100+ animated figures)
 */

import { PALETTE, renderStickPuppet } from "./puppet-kit.js";

export const INK_HEX = 0x130016;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createToonGradientMap(THREE, levels = [155, 222, 255]) {
  const data = new Uint8Array(levels.length * 4);
  for (let i = 0; i < levels.length; i++) {
    data[i * 4] = levels[i];
    data[i * 4 + 1] = levels[i];
    data[i * 4 + 2] = levels[i];
    data[i * 4 + 3] = 255;
  }
  const tex = new THREE.DataTexture(data, levels.length, 1, THREE.RGBAFormat);
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export function makeToonMaterial(THREE, color, gradientMap, extra = {}) {
  return new THREE.MeshToonMaterial({
    color,
    gradientMap,
    ...extra,
  });
}

export function addInkOutline(THREE, mesh, thickness = 0.045, inkColor = INK_HEX) {
  const outlineMat = new THREE.MeshBasicMaterial({
    color: inkColor,
    side: THREE.BackSide,
  });
  const outline = new THREE.Mesh(mesh.geometry, outlineMat);
  outline.scale.setScalar(1 + thickness);
  outline.castShadow = false;
  outline.receiveShadow = false;
  mesh.add(outline);
  return outline;
}

export function addBoxEdges(THREE, mesh, inkColor = INK_HEX, thresholdAngle = 22) {
  const edgesGeo = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
  const lineMat = new THREE.LineBasicMaterial({ color: inkColor });
  const lines = new THREE.LineSegments(edgesGeo, lineMat);
  lines.scale.setScalar(1.003);
  mesh.add(lines);
  return lines;
}

/**
 * Procedural stylized outback/countryside ground CanvasTexture with curving terracotta road,
 * jagged painted grass border tufts, cart ruts, and dry earth speckles matching 12s5.png & 38s0.png.
 */
export function createCountrysideGroundTexture(THREE, opts = {}) {
  const {
    grassColor = "#C6BA77",
    grassBright = "#CDC17A",
    roadColor = "#BC6626",
    roadEdgeDark = "#A3521A",
    roadCurve = "straight-z", // 'straight-z' | 'curve-s' | 'courtyard'
    seed = 1325,
  } = opts;

  const size = 1024;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const rand = mulberry32(seed);

  // Base straw-olive grass
  ctx.fillStyle = grassColor;
  ctx.fillRect(0, 0, size, size);

  // Subtle sunlit grass patches
  ctx.fillStyle = grassBright;
  for (let i = 0; i < 65; i++) {
    const x = rand() * size;
    const y = rand() * size;
    ctx.beginPath();
    ctx.ellipse(x, y, 36 + rand() * 75, 16 + rand() * 34, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Tiny dark grass blades
  ctx.strokeStyle = "rgba(92, 86, 36, 0.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 240; i++) {
    const gx = rand() * size;
    const gy = rand() * size;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx - 3, gy - 7);
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + 3, gy - 6);
    ctx.stroke();
  }

  if (roadCurve === "courtyard") {
    // Wide terracotta plaza floor
    ctx.fillStyle = roadColor;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "rgba(255, 224, 178, 0.24)";
    for (let i = 0; i < 420; i++) {
      ctx.beginPath();
      ctx.ellipse(rand() * size, rand() * size, 2 + rand() * 5, 1.5 + rand() * 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    const roadCenterAt = (y) => {
      if (roadCurve === "curve-s") {
        return size * 0.5 + Math.sin((y / size) * Math.PI * 2.1 - 0.5) * 145;
      }
      return size * 0.5 + Math.sin((y / size) * Math.PI) * 32;
    };
    const halfW = 98;

    // Terracotta road with jagged cartoon edge teeth
    ctx.fillStyle = roadColor;
    ctx.beginPath();
    for (let y = 0; y <= size; y += 10) {
      const jag = (Math.sin(y * 0.23) * 14 + Math.cos(y * 0.57) * 9);
      const x = roadCenterAt(y) - halfW + jag;
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    for (let y = size; y >= 0; y -= 10) {
      const jag = (Math.sin(y * 0.29 + 1.4) * 14 + Math.cos(y * 0.61) * 9);
      const x = roadCenterAt(y) + halfW + jag;
      ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();

    // Subtle cart wheel ruts
    ctx.strokeStyle = roadEdgeDark;
    ctx.lineWidth = 11;
    ctx.globalAlpha = 0.42;
    [-38, 38].forEach((off) => {
      ctx.beginPath();
      for (let y = 0; y <= size; y += 16) {
        const x = roadCenterAt(y) + off;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    ctx.globalAlpha = 1;

    // Warm sunlit dust pebbles along road
    ctx.fillStyle = "rgba(255, 224, 178, 0.36)";
    for (let i = 0; i < 260; i++) {
      const py = rand() * size;
      const px = roadCenterAt(py) + (rand() - 0.5) * halfW * 1.75;
      ctx.beginPath();
      ctx.ellipse(px, py, 2.5 + rand() * 5, 1.5 + rand() * 3, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Ground plane + dedicated colored shadow-receiver plane (violet in daylight, deep indigo at sunset).
 */
export function createDioramaGround(THREE, opts = {}) {
  const { width = 76, depth = 76, roadCurve = "straight-z", seed = 1325 } = opts;
  const group = new THREE.Group();

  const groundTex = createCountrysideGroundTexture(THREE, { roadCurve, seed });
  const baseGeo = new THREE.PlaneGeometry(width, depth);
  baseGeo.rotateX(-Math.PI / 2);
  const baseMat = new THREE.MeshBasicMaterial({ map: groundTex });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.position.y = 0;
  baseMesh.receiveShadow = false;
  group.add(baseMesh);

  // Colored cast-shadow receiver overlay slightly above ground
  const shadowGeo = new THREE.PlaneGeometry(width, depth);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.ShadowMaterial({
    color: new THREE.Color("#3E2A42"),
    opacity: 0.44,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.position.y = 0.012;
  shadowMesh.receiveShadow = true;
  group.add(shadowMesh);

  return { group, baseMesh, shadowMesh, shadowMat, groundTex };
}

/**
 * Smooth Sky Dome shader with seamless daylight (#86B9EB -> #C3DCF6) <-> sunset (#E09E7A -> #FDBD81)
 * plus glowing low sunset disc & drifting cel cloud puffs.
 * Outputs linear-space colors into the off-screen DoF render target so sRGB encoding happens exactly once.
 */
export function createSkyAndClouds(THREE) {
  const skyGeo = new THREE.SphereGeometry(125, 24, 16);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunsetMix: { value: 0.0 },
      uSunDir: { value: new THREE.Vector3(0.32, 0.16, -0.93).normalize() },
      uDayTop: { value: new THREE.Color("#6DA9E6") },
      uDayMid: { value: new THREE.Color("#9BC6EE") },
      uDayHor: { value: new THREE.Color("#D8E8F5") },
      uSunTop: { value: new THREE.Color("#D88E68") },
      uSunMid: { value: new THREE.Color("#F3A975") },
      uSunHor: { value: new THREE.Color("#FECF91") },
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uSunsetMix;
      uniform vec3 uSunDir;
      uniform vec3 uDayTop;
      uniform vec3 uDayMid;
      uniform vec3 uDayHor;
      uniform vec3 uSunTop;
      uniform vec3 uSunMid;
      uniform vec3 uSunHor;
      varying vec3 vWorldDir;
      void main() {
        // Map typical portrait eye-level sky elevation (0.0 .. 0.38) across full rich gradient
        float h = clamp(vWorldDir.y * 2.55, 0.0, 1.0);
        vec3 dayCol = mix(uDayHor, mix(uDayMid, uDayTop, smoothstep(0.16, 0.72, h)), smoothstep(0.0, 0.35, h));
        vec3 sunCol = mix(uSunHor, mix(uSunMid, uSunTop, smoothstep(0.16, 0.72, h)), smoothstep(0.0, 0.32, h));
        vec3 col = mix(dayCol, sunCol, uSunsetMix);

        // Glowing low sun disc during sunset
        float sunDot = max(0.0, dot(normalize(vWorldDir), normalize(uSunDir)));
        float sunDisc = smoothstep(0.995, 0.9985, sunDot);
        float sunHalo = pow(sunDot, 26.0) * 0.48;
        col += vec3(1.0, 0.92, 0.68) * (sunDisc * 0.85 + sunHalo) * uSunsetMix;

        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);

  // Soft puffy clouds placed in distant sky (opaque silhouettes softened cleanly by Z-buffer DoF!)
  const cloudsGroup = new THREE.Group();
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: false });
  const dayCloudCol = new THREE.Color("#FFFFFF");
  const sunCloudCol = new THREE.Color("#FCDCC0");
  const cloudSeeds = [
    [-16, 15.5, -36, 1.35],
    [13, 18.0, -42, 1.15],
    [-4, 13.5, -48, 1.55],
    [24, 14.5, -30, 1.05],
    [-26, 16.5, -28, 1.1],
  ];
  const cloudNodes = cloudSeeds.map(([cx, cy, cz, cs]) => {
    const cg = new THREE.Group();
    const parts = [
      [-2.4, 0.0, 0, 1.45],
      [-0.5, 0.75, 0.1, 1.95],
      [1.8, 0.25, -0.1, 1.55],
      [3.3, -0.25, 0, 1.1],
    ];
    parts.forEach(([px, py, pz, pr]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(pr, 12, 10), cloudMat);
      m.position.set(px, py, pz);
      m.scale.set(1.25, 0.75, 0.7);
      cg.add(m);
    });
    cg.position.set(cx, cy, cz);
    cg.scale.setScalar(cs);
    cloudsGroup.add(cg);
    return { node: cg, baseX: cx };
  });

  return {
    skyMesh,
    skyMat,
    cloudsGroup,
    cloudMat,
    update(t, sunsetMix) {
      skyMat.uniforms.uSunsetMix.value = sunsetMix;
      cloudMat.color.copy(dayCloudCol).lerp(sunCloudCol, sunsetMix);
      cloudNodes.forEach((c, idx) => {
        c.node.position.x = c.baseX + Math.sin(t * 0.12 + idx) * 1.4 + t * 0.16;
      });
    },
  };
}

/**
 * Stylized 3D cel-shaded clustered puffy tree with #130016 inverted-hull ink outlines.
 */
export function createToonTree(THREE, gradientMap, opts = {}) {
  const { scale = 1, sunsetTint = false } = opts;
  const g = new THREE.Group();

  // Pale eucalyptus/olive bark trunk
  const trunkGeo = new THREE.CylinderGeometry(0.14, 0.22, 2.5, 8);
  trunkGeo.translate(0, 1.25, 0);
  const trunkMat = makeToonMaterial(THREE, sunsetTint ? 0x9c7b6f : 0xd9d1bf, gradientMap);
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.castShadow = true;
  addInkOutline(THREE, trunk, 0.14);
  g.add(trunk);

  // Forked upper branch
  const brGeo = new THREE.CylinderGeometry(0.08, 0.12, 1.15, 7);
  brGeo.translate(0, 0.55, 0);
  const br = new THREE.Mesh(brGeo, trunkMat);
  br.position.set(0.06, 1.75, 0);
  br.rotation.z = -0.45;
  br.castShadow = true;
  addInkOutline(THREE, br, 0.16);
  g.add(br);

  // Puffy clustered crown spheres (olive-lime sunlit / cool shaded underside)
  const leafMat = makeToonMaterial(THREE, sunsetTint ? 0x5c6696 : 0xa5ac56, gradientMap);
  const puffs = [
    [-0.78, 2.75, 0.08, 0.92, 0.68],
    [0.82, 2.65, -0.06, 0.88, 0.65],
    [0.05, 3.18, 0.0, 1.15, 0.76],
    [0.0, 2.68, 0.52, 0.78, 0.60],
  ];
  puffs.forEach(([px, py, pz, rx, ry]) => {
    const sGeo = new THREE.SphereGeometry(rx, 14, 12);
    const sMesh = new THREE.Mesh(sGeo, leafMat);
    sMesh.position.set(px, py, pz);
    sMesh.scale.set(1.0, ry / rx, 0.9);
    sMesh.castShadow = true;
    addInkOutline(THREE, sMesh, 0.065);
    g.add(sMesh);
  });

  g.scale.setScalar(scale);
  return { group: g, leafMat, trunkMat };
}

/**
 * Stylized 3D cel-shaded medieval stone tower / Modena Ghirlandina landmark.
 */
export function createMedievalTower(THREE, gradientMap, opts = {}) {
  const { height = 7.2, width = 2.1, roofColor = 0xb84f2a } = opts;
  const g = new THREE.Group();
  const stoneMat = makeToonMaterial(THREE, 0xe2dac9, gradientMap);
  const darkStoneMat = makeToonMaterial(THREE, 0xc8bfa8, gradientMap);
  const roofMat = makeToonMaterial(THREE, roofColor, gradientMap);

  const bodyGeo = new THREE.BoxGeometry(width, height, width);
  bodyGeo.translate(0, height * 0.5, 0);
  const body = new THREE.Mesh(bodyGeo, stoneMat);
  body.castShadow = true;
  body.receiveShadow = true;
  addBoxEdges(THREE, body);
  g.add(body);

  // Top battlement collar
  const topGeo = new THREE.BoxGeometry(width * 1.14, 0.7, width * 1.14);
  topGeo.translate(0, height + 0.35, 0);
  const top = new THREE.Mesh(topGeo, darkStoneMat);
  top.castShadow = true;
  addBoxEdges(THREE, top);
  g.add(top);

  // Pitched terracotta spire roof
  const roofGeo = new THREE.ConeGeometry(width * 0.88, 2.2, 4);
  roofGeo.rotateY(Math.PI / 4);
  roofGeo.translate(0, height + 0.7 + 1.1, 0);
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.castShadow = true;
  addInkOutline(THREE, roof, 0.045);
  addBoxEdges(THREE, roof);
  g.add(roof);

  // Dark arched window cutouts
  const winMat = new THREE.MeshBasicMaterial({ color: INK_HEX });
  [height * 0.45, height * 0.74].forEach((wy) => {
    const wGeo = new THREE.BoxGeometry(0.36, 0.78, width + 0.05);
    const wMesh = new THREE.Mesh(wGeo, winMat);
    wMesh.position.y = wy;
    g.add(wMesh);
  });

  return g;
}

/**
 * Stylized 3D wooden fence segment row with #130016 ink edges.
 */
export function createFenceRow(THREE, gradientMap, opts = {}) {
  const { count = 7, spacing = 1.65, height = 1.05 } = opts;
  const g = new THREE.Group();
  const woodMat = makeToonMaterial(THREE, 0x875c32, gradientMap);
  const wireMat = new THREE.MeshBasicMaterial({ color: INK_HEX });

  const totalLen = (count - 1) * spacing;
  for (let i = 0; i < count; i++) {
    const pGeo = new THREE.BoxGeometry(0.14, height, 0.14);
    pGeo.translate(0, height * 0.5, 0);
    const post = new THREE.Mesh(pGeo, woodMat);
    post.position.x = -totalLen * 0.5 + i * spacing;
    post.castShadow = true;
    addBoxEdges(THREE, post);
    g.add(post);
  }
  [height * 0.36, height * 0.74].forEach((ry) => {
    const rGeo = new THREE.BoxGeometry(totalLen + 0.2, 0.06, 0.06);
    const rail = new THREE.Mesh(rGeo, wireMat);
    rail.position.y = ry;
    g.add(rail);
  });
  return g;
}

/**
 * Stylized 3D golden wheat field strip (bright #E4BB41 hedge + soft stalks) matching reference farms.
 */
export function createWheatField(THREE, gradientMap, opts = {}) {
  const { width = 18, depth = 12, height = 0.95 } = opts;
  const g = new THREE.Group();
  const mat = makeToonMaterial(THREE, 0xe4bb41, gradientMap);
  const geo = new THREE.BoxGeometry(width, height, depth);
  geo.translate(0, height * 0.5, 0);
  const block = new THREE.Mesh(geo, mat);
  block.receiveShadow = true;
  addBoxEdges(THREE, block, 0x9b7416);
  g.add(block);
  return g;
}

/**
 * Stylized 3D wooden bucket hero prop (with iron hoops, staves & bail handle) for pedestals & close-ups.
 */
export function create3DWoodenBucket(THREE, gradientMap, scale = 1) {
  const g = new THREE.Group();
  const woodMat = makeToonMaterial(THREE, 0xb8763c, gradientMap);
  const darkWoodMat = makeToonMaterial(THREE, 0x6e421b, gradientMap);
  const ironMat = makeToonMaterial(THREE, 0x4b5563, gradientMap);

  const bodyGeo = new THREE.CylinderGeometry(0.36, 0.28, 0.64, 12);
  bodyGeo.translate(0, 0.32, 0);
  const body = new THREE.Mesh(bodyGeo, woodMat);
  body.castShadow = true;
  addInkOutline(THREE, body, 0.065);
  g.add(body);

  // Dark inner opening
  const innerGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.04, 12);
  const inner = new THREE.Mesh(innerGeo, darkWoodMat);
  inner.position.y = 0.63;
  g.add(inner);

  // Two iron hoops
  [0.18, 0.48].forEach((hy, idx) => {
    const r = idx === 0 ? 0.315 : 0.348;
    const hGeo = new THREE.CylinderGeometry(r, r - 0.008, 0.085, 12);
    const hoop = new THREE.Mesh(hGeo, ironMat);
    hoop.position.y = hy;
    addInkOutline(THREE, hoop, 0.055);
    g.add(hoop);
  });

  // Iron handle arch
  const archGeo = new THREE.TorusGeometry(0.34, 0.028, 8, 18, Math.PI);
  const arch = new THREE.Mesh(archGeo, new THREE.MeshBasicMaterial({ color: INK_HEX }));
  arch.position.y = 0.62;
  g.add(arch);

  g.scale.setScalar(scale);
  return g;
}

/**
 * Stylized 3D marble display plinth (reference 01:07 coat-of-arms monument framing).
 */
export function createMarblePlinth(THREE, gradientMap) {
  const g = new THREE.Group();
  const stoneMat = makeToonMaterial(THREE, 0xe8e0cf, gradientMap);
  const stepMat = makeToonMaterial(THREE, 0xd8ceb9, gradientMap);

  const wideStep = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.34, 1.8), stepMat);
  wideStep.position.y = 0.17;
  wideStep.castShadow = true;
  wideStep.receiveShadow = true;
  addBoxEdges(THREE, wideStep);
  g.add(wideStep);

  const pedBase = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.24, 1.35), stepMat);
  pedBase.position.y = 0.46;
  pedBase.castShadow = true;
  addBoxEdges(THREE, pedBase);
  g.add(pedBase);

  const column = new THREE.Mesh(new THREE.BoxGeometry(1.25, 1.15, 1.1), stoneMat);
  column.position.y = 0.58 + 0.575;
  column.castShadow = true;
  addBoxEdges(THREE, column);
  g.add(column);

  const cap = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.22, 1.32), stepMat);
  cap.position.y = 1.73 + 0.11;
  cap.castShadow = true;
  addBoxEdges(THREE, cap);
  g.add(cap);

  return g;
}

/**
 * InstancedMesh marching/running stick-figure soldier crowd (1 draw call for 100+ figures!).
 */
export function createInstancedSoldierCrowd(THREE, opts = {}) {
  const {
    count = 96,
    tunic = PALETTE.uniformCrimson,
    helmetStyle = "kettle",
    helmetColor = "#6F7987",
    expr = "stern",
    armPose = "spear",
    facing = 1,
    width = 1.35,
    height = 1.69,
  } = opts;

  const canvas = document.createElement("canvas");
  canvas.width = 384;
  canvas.height = 480;
  const ctx = canvas.getContext("2d");
  renderStickPuppet(ctx, 384, 480, {
    t: 0,
    tunic,
    helmetStyle,
    helmetColor,
    expr,
    armPose,
    facing,
    stridePhase: 0.7,
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;

  const geo = new THREE.PlaneGeometry(width, height);
  geo.translate(0, height * 0.5, 0);

  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    alphaTest: 0.5,
    transparent: false,
    side: THREE.DoubleSide,
  });

  const inst = new THREE.InstancedMesh(geo, mat, count);
  inst.castShadow = true;
  inst.receiveShadow = false;
  inst.customDepthMaterial = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    map: tex,
    alphaTest: 0.5,
  });

  return { inst, tex, geo, mat };
}

/**
 * Core 2.5D-in-3D Renderer + Deterministic Z-Buffer Subtle Depth-of-Field Post Pass.
 * Keeps midground characters razor sharp while gently softening distant horizon & near foreground!
 */
export function createToonDoFStage(THREE, canvas, width = 1080, height = 1920) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: false,
    preserveDrawingBuffer: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.info.autoReset = false;

  // Off-screen render target with hardware DepthTexture for deterministic Z-buffer DoF
  const depthTexture = new THREE.DepthTexture(width, height);
  depthTexture.type = THREE.UnsignedIntType;
  const rt = new THREE.WebGLRenderTarget(width, height, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    format: THREE.RGBAFormat,
    depthBuffer: true,
    depthTexture,
  });

  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMat = new THREE.ShaderMaterial({
    uniforms: {
      tColor: { value: rt.texture },
      tDepth: { value: depthTexture },
      uResolution: { value: new THREE.Vector2(width, height) },
      uCameraNear: { value: 0.25 },
      uCameraFar: { value: 160.0 },
      uFocusDist: { value: 10.0 },
      uFocusRange: { value: 6.5 },
      uMaxBlurPx: { value: 4.5 },
      uVignette: { value: 0.16 },
      uFadeBlack: { value: 0.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D tColor;
      uniform sampler2D tDepth;
      uniform vec2 uResolution;
      uniform float uCameraNear;
      uniform float uCameraFar;
      uniform float uFocusDist;
      uniform float uFocusRange;
      uniform float uMaxBlurPx;
      uniform float uVignette;
      uniform float uFadeBlack;
      varying vec2 vUv;

      float linearizeDepth(float d) {
        float z = d * 2.0 - 1.0;
        return (2.0 * uCameraNear * uCameraFar) / (uCameraFar + uCameraNear - z * (uCameraFar - uCameraNear));
      }

      void main() {
        float rawDepth = texture2D(tDepth, vUv).x;
        float dist = linearizeDepth(rawDepth);

        // Compute subtle Circle of Confusion (0 inside focus band, smooth ramp outside)
        float diff = max(0.0, abs(dist - uFocusDist) - uFocusRange * 0.35);
        float coc = clamp(diff / max(0.001, uFocusRange * 1.45), 0.0, 1.0);
        // Slightly stronger softening on near foreground elements (< focusDist)
        if (dist < uFocusDist - uFocusRange * 0.3) {
          coc = clamp(coc * 1.35, 0.0, 1.0);
        }
        float radiusPx = coc * uMaxBlurPx;

        vec4 center = texture2D(tColor, vUv);
        vec3 acc = center.rgb;

        if (radiusPx > 0.25) {
          vec2 texel = radiusPx / uResolution;
          // 12-tap deterministic Poisson disc gather
          vec2 taps[12];
          taps[0]  = vec2(-0.326, -0.406);
          taps[1]  = vec2(-0.840, -0.074);
          taps[2]  = vec2(-0.696,  0.457);
          taps[3]  = vec2(-0.203,  0.621);
          taps[4]  = vec2( 0.962, -0.195);
          taps[5]  = vec2( 0.473, -0.480);
          taps[6]  = vec2( 0.519,  0.767);
          taps[7]  = vec2( 0.185, -0.893);
          taps[8]  = vec2( 0.507,  0.064);
          taps[9]  = vec2( 0.896,  0.412);
          taps[10] = vec2(-0.322, -0.933);
          taps[11] = vec2(-0.792, -0.598);

          float wSum = 1.0;
          for (int i = 0; i < 12; i++) {
            vec2 suv = clamp(vUv + taps[i] * texel, vec2(0.001), vec2(0.999));
            float sDist = linearizeDepth(texture2D(tDepth, suv).x);
            // Prevent crisp midground foreground silhouettes from bleeding awkwardly into background blur
            float sDiff = max(0.0, abs(sDist - uFocusDist) - uFocusRange * 0.28);
            float sCoc = clamp(sDiff / max(0.001, uFocusRange * 1.45), 0.0, 1.0);
            float w = mix(0.22, 1.0, max(coc, sCoc));
            acc += texture2D(tColor, suv).rgb * w;
            wSum += w;
          }
          acc /= wSum;
        }

        // Subtle warm cinema vignette
        vec2 centered = vUv - 0.5;
        float vig = 1.0 - smoothstep(0.32, 0.82, length(centered)) * uVignette;
        acc *= vig;
        acc *= (1.0 - uFadeBlack);

        gl_FragColor = vec4(acc, 1.0);
        #include <colorspace_fragment>
      }
    `,
    depthTest: false,
    depthWrite: false,
  });

  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat);
  postScene.add(quad);

  let lastCalls = 0;
  let lastTriangles = 0;

  return {
    renderer,
    rt,
    postMat,
    render(scene, camera, dofOpts = {}) {
      const {
        focusDist = 10.0,
        focusRange = 6.0,
        maxBlurPx = 4.5,
        vignette = 0.16,
        fadeBlack = 0.0,
      } = dofOpts;

      renderer.info.reset();
      renderer.setRenderTarget(rt);
      renderer.clear();
      renderer.render(scene, camera);

      lastCalls = renderer.info.render.calls;
      lastTriangles = renderer.info.render.triangles;

      postMat.uniforms.uCameraNear.value = camera.near;
      postMat.uniforms.uCameraFar.value = camera.far;
      postMat.uniforms.uFocusDist.value = focusDist;
      postMat.uniforms.uFocusRange.value = focusRange;
      postMat.uniforms.uMaxBlurPx.value = maxBlurPx;
      postMat.uniforms.uVignette.value = vignette;
      postMat.uniforms.uFadeBlack.value = fadeBlack;

      renderer.setRenderTarget(null);
      renderer.render(postScene, postCam);
    },
    getPerfStats() {
      return { calls: lastCalls, triangles: lastTriangles };
    },
    dispose() {
      rt.dispose();
      depthTexture.dispose();
      quad.geometry.dispose();
      postMat.dispose();
      renderer.dispose();
    },
  };
}

/**
 * Standard Two-Mood Lighting Rig (Daylight violet shadows <-> Sunset long indigo shadows).
 */
export function createTwoMoodLighting(THREE, scene, shadowMat) {
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
  keyLight.position.set(12, 22, 10);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.left = -22;
  keyLight.shadow.camera.right = 22;
  keyLight.shadow.camera.top = 22;
  keyLight.shadow.camera.bottom = -22;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 70;
  keyLight.shadow.normalBias = 0.025;
  keyLight.shadow.bias = -0.0004;
  scene.add(keyLight);

  const hemiLight = new THREE.HemisphereLight(0xd9ecff, 0xc9b583, 0.92);
  scene.add(hemiLight);

  const fog = new THREE.Fog(0xd8e8f2, 34, 98);
  scene.fog = fog;

  const dayShadowCol = new THREE.Color("#3E2A42");
  const sunShadowCol = new THREE.Color("#424A83");
  const dayFogCol = new THREE.Color("#D8E8F2");
  const sunFogCol = new THREE.Color("#F8C48E");
  const dayKeyCol = new THREE.Color("#FFFFFF");
  const sunKeyCol = new THREE.Color("#FFD39E");
  const dayHemiSky = new THREE.Color("#D9ECFF");
  const sunHemiSky = new THREE.Color("#FFB57D");
  const dayHemiGnd = new THREE.Color("#C9B583");
  const sunHemiGnd = new THREE.Color("#525891");

  return {
    keyLight,
    hemiLight,
    fog,
    setMood(sunsetMix) {
      const m = Math.max(0, Math.min(1, sunsetMix));
      // Lower sun angle dramatically at sunset to stretch long indigo cast shadows!
      keyLight.position.set(
        12 + m * 14,
        22 - m * 16.2,
        10 - m * 22
      );
      keyLight.color.copy(dayKeyCol).lerp(sunKeyCol, m);
      keyLight.intensity = 1.55 + m * 0.25;
      hemiLight.color.copy(dayHemiSky).lerp(sunHemiSky, m);
      hemiLight.groundColor.copy(dayHemiGnd).lerp(sunHemiGnd, m);
      fog.color.copy(dayFogCol).lerp(sunFogCol, m);
      if (shadowMat) {
        shadowMat.color.copy(dayShadowCol).lerp(sunShadowCol, m);
        shadowMat.opacity = 0.44 + m * 0.24;
      }
    },
  };
}
