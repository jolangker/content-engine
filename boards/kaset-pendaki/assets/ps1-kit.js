// Kaset Pendaki v3 — Reusable Three.js PS1 Low-Poly Kit & Analog Hi8 Overlay Engine
// Adapted from shortform-board/templates/low-poly (MIT; see LICENSE-UPSTREAM.txt)
// Internal WebGL render: 360x640 (3x nearest-neighbor upscale to 1080x1920)
// Pure deterministic functions of time t (zero Math.random per frame, zero Date.now).

import * as THREE from "./vendor/three.module.js";

export const W = 1080;
export const H = 1920;
export const RW = 360;
export const RH = 640;
export const CAPTION_REGION = [64, 1460, 952, 230];

export const C = {
  nightVoid: "#050906",
  phosphorDeep: "#0B140D",
  phosphorMid: "#1E3022",
  phosphorWash: "#445E48",
  phosphorLit: "#A6C2A7",
  flashPale: "#DCF0DA",
  inkLine: "#0A100B",
  alertRed: "#D93B30",
  alertSoft: "#EF7A70",
  pamaliAmber: "#E2AA59",
  basecampBg: "#12100D",
  basecampWarm: "#5A3B27",
  noteCardBg: "#101611",
  dawnMist: "#A9B8B4",
  captionText: "#EEF6EE",
};

export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const clamp01 = (x) => clamp(x, 0, 1);
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const easeOutExpo = (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(t)));
export const easeOutQuart = (t) => 1 - Math.pow(1 - clamp01(t), 4);

// Deterministic PRNG (Mulberry32)
export function makeRng(seedInit = 20031112) {
  let s = seedInit | 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ============================================================================
// CORE PS1 SHADER PATCH (vertex snap to 180x320 + 4x4 Bayer 15-bit dither)
// ============================================================================
const SNX = (RW / 2).toFixed(1);
const SNY = (RH / 2).toFixed(1);

export function ps1(material, tag = "ps1") {
  material.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace(
      "#include <project_vertex>",
      `#include <project_vertex>
      if (gl_Position.w > 0.0) {
        vec2 sn = vec2(${SNX}, ${SNY});
        gl_Position.xy = floor(gl_Position.xy / gl_Position.w * sn + 0.5) / sn * gl_Position.w;
      }`
    );
    sh.fragmentShader = sh.fragmentShader.replace(
      "#include <dithering_fragment>",
      `#include <dithering_fragment>
      {
        const float BY[16] = float[16](
          0., 8., 2., 10.,
          12., 4., 14., 6.,
          3., 11., 1., 9.,
          15., 7., 13., 5.
        );
        ivec2 q = ivec2(mod(gl_FragCoord.xy, 4.0));
        float th = (BY[q.x + q.y * 4] + 0.5) / 16.0 - 0.5;
        gl_FragColor.rgb = clamp(floor(gl_FragColor.rgb * 31.0 + th + 0.5) / 31.0, 0.0, 1.0);
      }`
    );
  };
  material.customProgramCacheKey = () => tag;
  return material;
}

export const lam = (opts) =>
  ps1(new THREE.MeshLambertMaterial(Object.assign({ flatShading: true }, opts)));
export const basic = (opts) => ps1(new THREE.MeshBasicMaterial(opts));

// ============================================================================
// PROCEDURAL 16-64px PIXEL TEXTURES (NearestFilter, mipmaps disabled)
// ============================================================================
const rgbOf = (h) => [(h >> 16) & 255, (h >> 8) & 255, h & 255];
const col = (h, k = 1) => {
  const [r, g, b] = rgbOf(h);
  return `rgb(${clamp(r * k, 0, 255) | 0},${clamp(g * k, 0, 255) | 0},${clamp(b * k, 0, 255) | 0})`;
};
const px = (g, x, y, c, w = 1, h = 1) => {
  g.fillStyle = c;
  g.fillRect(x, y, w, h);
};

export function makePixelTex(w, h, draw, repeat = true) {
  const cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  const g = cv.getContext("2d");
  g.imageSmoothingEnabled = false;
  draw(g, w, h);
  const t = new THREE.CanvasTexture(cv);
  t.magFilter = THREE.NearestFilter;
  t.minFilter = THREE.NearestFilter;
  t.generateMipmaps = false;
  t.wrapS = t.wrapT = repeat ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function scaleUV(geo, sx, sy) {
  const a = geo.attributes.uv;
  for (let i = 0; i < a.count; i++) a.setXY(i, a.getX(i) * sx, a.getY(i) * sy);
  return geo;
}

// 5x7 Bitmap font for diegetic 3D world signs
const GL = {
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  C: [".###.", "#...#", "#....", "#....", "#....", "#...#", ".###."],
  D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  F: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
  G: [".###.", "#...#", "#....", "#.###", "#...#", "#...#", ".####"],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  I: [".###.", "..#..", "..#..", "..#..", "..#..", "..#..", ".###."],
  J: ["..###", "...#.", "...#.", "...#.", "...#.", "#..#.", ".##.."],
  K: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
  N: ["#...#", "#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  S: [".###.", "#...#", "#....", ".###.", "....#", "#...#", ".###."],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  V: ["#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
  W: ["#...#", "#...#", "#...#", "#.#.#", "#.#.#", "#.#.#", ".#.#."],
  X: ["#...#", "#...#", ".#.#.", "..#..", ".#.#.", "#...#", "#...#"],
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  Z: ["#####", "....#", "...#.", "..#..", ".#...", "#....", "#####"],
  0: [".###.", "#...#", "#..##", "#.#.#", "##..#", "#...#", ".###."],
  1: ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", ".###."],
  2: [".###.", "#...#", "....#", "...#.", "..#..", ".#...", "#####"],
  3: ["####.", "....#", "....#", ".###.", "....#", "....#", "####."],
  4: ["...#.", "..##.", ".#.#.", "#..#.", "#####", "...#.", "...#."],
  5: ["#####", "#....", "####.", "....#", "....#", "#...#", ".###."],
  6: [".###.", "#....", "#....", "####.", "#...#", "#...#", ".###."],
  7: ["#####", "....#", "...#.", "..#..", ".#...", ".#...", ".#..."],
  8: [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  9: [".###.", "#...#", "#...#", ".####", "....#", "....#", ".###."],
  ".": [".....", ".....", ".....", ".....", ".....", ".....", "..#.."],
  "-": [".....", ".....", ".....", ".###.", ".....", ".....", "....."],
  " ": [".....", ".....", ".....", ".....", ".....", ".....", "....."],
};

export function drawBitText(g, str, x, y, s, color) {
  for (const ch of str.toUpperCase()) {
    const gl = GL[ch];
    if (gl) {
      gl.forEach((row, j) => {
        for (let i = 0; i < 5; i++) {
          if (row[i] === "#") px(g, x + i * s, y + j * s, color, s, s);
        }
      });
    }
    x += 6 * s;
  }
}

export function buildTexturePack() {
  const rnd = makeRng(20031112);
  const fillNoise = (g, x0, y0, w, h, base, j) => {
    for (let y = y0; y < y0 + h; y++) {
      for (let x = x0; x < x0 + w; x++) {
        px(g, x, y, col(base, 1 + (rnd() * 2 - 1) * j));
      }
    }
  };

  const T = {};

  // NightShot pine bark
  T.bark = makePixelTex(32, 32, (g) => {
    fillNoise(g, 0, 0, 32, 32, 0x2a3b2c, 0.14);
    for (let x = 0; x < 32; x += 4) {
      for (let y = 0; y < 32; y++) {
        px(g, x, y, col(0x142016, 0.85 + rnd() * 0.25));
        if (rnd() < 0.35) px(g, x + 1, y, col(0x465e48, 0.9 + rnd() * 0.15));
      }
    }
  });

  // NightShot pine foliage
  T.pine = makePixelTex(32, 32, (g) => {
    fillNoise(g, 0, 0, 32, 32, 0x263d29, 0.16);
    for (let k = 0; k < 90; k++) {
      const x = (rnd() * 32) | 0;
      const y = (rnd() * 32) | 0;
      px(g, x, y, col(rnd() < 0.55 ? 0x162418 : 0x4b6a4e), 1, 2);
    }
  });

  // Mossy damp mountain trail
  T.soil = makePixelTex(32, 32, (g) => {
    fillNoise(g, 0, 0, 32, 32, 0x2a3c2c, 0.16);
    for (let k = 0; k < 65; k++) {
      const x = (rnd() * 30) | 0;
      const y = (rnd() * 30) | 0;
      px(g, x, y, col(rnd() < 0.5 ? 0x1a291c : 0x567359), 2, 1);
    }
  });

  // Volcanic rock
  T.rock = makePixelTex(16, 16, (g) => {
    fillNoise(g, 0, 0, 16, 16, 0x3b4d3e, 0.14);
    for (let i = 0; i < 16; i += 5) px(g, 0, i, col(0x1f2d21), 16, 1);
  });

  // Hiker windbreaker jacket
  T.windbreaker = makePixelTex(32, 32, (g) => {
    fillNoise(g, 0, 0, 32, 32, 0x617c63, 0.08);
    px(g, 15, 0, col(0x223324), 2, 32); // front zipper
    for (let y = 4; y < 28; y += 6) px(g, 0, y, col(0x4b634d), 32, 1);
    px(g, 4, 18, col(0x3a4f3c), 8, 6);
    px(g, 20, 18, col(0x3a4f3c), 8, 6);
  });

  // Carrier pack nylon
  T.carrier = makePixelTex(32, 32, (g) => {
    fillNoise(g, 0, 0, 32, 32, 0x3f5442, 0.1);
    px(g, 0, 8, col(0x1b281d), 32, 2);
    px(g, 0, 22, col(0x1b281d), 32, 2);
    px(g, 7, 0, col(0x212f23), 3, 32);
    px(g, 22, 0, col(0x212f23), 3, 32);
    px(g, 12, 12, col(0x9bb59d), 8, 4); // reflective patch
  });

  // Rolled sleeping mat
  T.mat = makePixelTex(16, 16, (g) => {
    fillNoise(g, 0, 0, 16, 16, 0x7b987d, 0.08);
    px(g, 3, 0, col(0x1a261c), 2, 16);
    px(g, 11, 0, col(0x1a261c), 2, 16);
  });

  // Hiker pixel face (NightShot pale skin + startled eyes)
  T.faceHiker = makePixelTex(16, 16, (g) => {
    fillNoise(g, 0, 0, 16, 16, 0xbfd8be, 0.05);
    // beanie brow shadow
    px(g, 0, 0, col(0x243326), 16, 3);
    // eyebrows
    px(g, 3, 5, col(0x142016), 3, 1);
    px(g, 10, 5, col(0x142016), 3, 1);
    // wide startled eyes
    px(g, 3, 6, col(0xedf8ec), 3, 3);
    px(g, 10, 6, col(0xedf8ec), 3, 3);
    px(g, 4, 7, col(0x0c140d), 2, 2);
    px(g, 11, 7, col(0x0c140d), 2, 2);
    // nose shadow + mouth
    px(g, 7, 9, col(0x88a489), 2, 2);
    px(g, 6, 12, col(0x2d402f), 4, 1);
  }, false);

  // Elder pixel face (warm skin for basecamp amber)
  T.faceElder = makePixelTex(16, 16, (g) => {
    fillNoise(g, 0, 0, 16, 16, 0xc99c72, 0.06);
    // calm furrowed brows
    px(g, 3, 5, col(0x2e1f14), 3, 1);
    px(g, 10, 5, col(0x2e1f14), 3, 1);
    // eyes
    px(g, 4, 6, col(0x1b120b), 2, 2);
    px(g, 10, 6, col(0x1b120b), 2, 2);
    // nose & thin mustache
    px(g, 7, 8, col(0x9b704c), 2, 2);
    px(g, 5, 11, col(0x4b3b2f), 6, 1);
    px(g, 6, 13, col(0x523423), 4, 1);
  }, false);

  // Basecamp timber plank wall
  T.timber = makePixelTex(32, 32, (g) => {
    for (let y = 0; y < 32; y++) {
      const b = [0x6e4728, 0x5d3b20, 0x79502f, 0x654024][(y / 8) | 0];
      for (let x = 0; x < 32; x++) {
        px(g, x, y, col(b, 0.9 + rnd() * 0.15 + 0.04 * Math.sin(x * 0.6 + y)));
      }
    }
    for (let y = 7; y < 32; y += 8) px(g, 0, y, col(0x2c1a0d), 32, 1);
  });

  // Basecamp woven bamboo wainscot (gedek)
  T.bamboo = makePixelTex(32, 32, (g) => {
    for (let y = 0; y < 32; y += 4) {
      for (let x = 0; x < 32; x += 4) {
        const alt = ((x + y) >> 2) & 1;
        px(g, x, y, col(alt ? 0x8d6338 : 0x5e3e20, 0.92 + rnd() * 0.14), 4, 4);
        px(g, x, y, col(0x3a2412), 4, 1);
      }
    }
  });

  // Indonesian plaid sarong
  T.sarong = makePixelTex(32, 32, (g) => {
    fillNoise(g, 0, 0, 32, 32, 0x5c3621, 0.06);
    for (let i = 0; i < 32; i += 8) {
      px(g, i, 0, col(0xd49c4b), 2, 32);
      px(g, 0, i, col(0xd49c4b), 32, 2);
      px(g, i + 4, 0, col(0x2b1a10), 1, 32);
      px(g, 0, i + 4, col(0x2b1a10), 32, 1);
    }
  });

  // Framed mountain trail map poster in basecamp
  T.trailMap = makePixelTex(32, 40, (g) => {
    px(g, 0, 0, col(0x332012), 32, 40);
    fillNoise(g, 2, 2, 28, 36, 0xd8c39b, 0.04);
    // contour peak
    for (let x = 4; x < 28; x++) {
      const h = Math.max(0, 14 - Math.abs(x - 16));
      px(g, x, 24 - h, col(0x6d563c), 1, h);
    }
    // red trail line & pos markers
    for (let i = 0; i < 12; i++) px(g, 6 + i, 28 - i, col(0xb6372c), 2, 1);
    px(g, 17, 15, col(0xd93b30), 3, 3);
    px(g, 5, 31, col(0x3a2a1d), 22, 2);
    px(g, 7, 34, col(0x5b4634), 16, 1);
  }, false);

  // Translucent tent ripstop flysheet
  T.tentFabric = makePixelTex(32, 32, (g) => {
    fillNoise(g, 0, 0, 32, 32, 0x4d6b50, 0.07);
    for (let i = 0; i < 32; i += 8) {
      px(g, i, 0, col(0x3a533d), 1, 32);
      px(g, 0, i, col(0x3a533d), 32, 1);
    }
  });

  // Red boundary cloth (kain merah)
  T.redCloth = makePixelTex(16, 16, (g) => {
    fillNoise(g, 0, 0, 16, 16, 0xc9352b, 0.12);
    px(g, 0, 14, col(0x7d1c16), 16, 2);
  });

  // Diegetic wooden trail sign: POS 3 / 2.640 MDPL
  T.signPos3 = makePixelTex(128, 48, (g) => {
    fillNoise(g, 0, 0, 128, 48, 0x6b7f6c, 0.07);
    px(g, 0, 0, col(0x1f2e21), 128, 3);
    px(g, 0, 45, col(0x1f2e21), 128, 3);
    px(g, 0, 0, col(0x1f2e21), 3, 48);
    px(g, 125, 0, col(0x1f2e21), 3, 48);
    drawBitText(g, "POS 3", 34, 7, 2, col(0x0b140d));
    px(g, 8, 24, col(0x2b3e2e), 112, 2);
    drawBitText(g, "2.640 MDPL", 34, 31, 1, col(0x142216));
  }, false);

  // Diegetic basecamp sign
  T.signBasecamp = makePixelTex(128, 36, (g) => {
    fillNoise(g, 0, 0, 128, 36, 0x3b2414, 0.08);
    px(g, 0, 0, col(0x1c1008), 128, 2);
    px(g, 0, 34, col(0x1c1008), 128, 2);
    drawBitText(g, "BASECAMP", 16, 6, 2, col(0xe2aa59));
    drawBitText(g, "LAPOR PENDAKI", 25, 24, 1, col(0xd8c39b));
  }, false);

  return T;
}

// ============================================================================
// LOW-POLY 3D PRIMITIVES & INDONESIAN CHARACTER BUILDERS
// ============================================================================
export function addBox(parent, w, h, d, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

export function addCyl(parent, rt, rb, h, seg, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

export function addCone(parent, r, h, seg, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), mat);
  m.position.set(x, y, z);
  m.rotation.set(rx, ry, rz);
  parent.add(m);
  return m;
}

export function addContactShadow(parent, radius, x = 0, y = 0.015, z = 0, opacity = 0.55) {
  const m = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 8),
    basic({ color: 0x030604, transparent: true, opacity, depthWrite: false })
  );
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, y, z);
  parent.add(m);
  return m;
}

// Low-poly Indonesian pine tree
export function buildPineTree(T, scale = 1, seed = 1) {
  const g = new THREE.Group();
  const trunkMat = lam({ map: T.bark });
  const leafMat = lam({ map: T.pine });
  const h = 3.2 * scale;
  addCyl(g, 0.11 * scale, 0.19 * scale, h, 6, trunkMat, 0, h * 0.5, 0);
  addCone(g, 0.95 * scale, 1.8 * scale, 6, leafMat, 0, h * 0.62, 0, 0, seed * 0.7, 0);
  addCone(g, 0.76 * scale, 1.55 * scale, 6, leafMat, 0, h * 0.88, 0, 0, seed * 1.3, 0);
  addCone(g, 0.52 * scale, 1.25 * scale, 6, leafMat, 0, h * 1.12, 0, 0, seed * 1.9, 0);
  addContactShadow(g, 0.75 * scale, 0, 0.015, 0, 0.45);
  return g;
}

// Low-poly Indonesian mountain hiker (1.70m tall) with carrier pack, mat, beanie, headlamp
export function buildHiker(T, opts = {}) {
  const root = new THREE.Group();
  const jacketMat = lam({ map: T.windbreaker, color: opts.jacketTint || 0xd6ecd6 });
  const pantsMat = lam({ color: opts.pantsColor || 0x263528 });
  const bootMat = lam({ color: 0x151e16 });
  const beanieMat = lam({ color: opts.beanieColor || 0x223224 });
  const packMat = lam({ map: T.carrier });
  const matMat = lam({ map: T.mat });
  const skinMat = lam({ color: 0xb7d0b6 });
  const faceMat = lam({ map: T.faceHiker });
  const lampLensMat = basic({ color: 0xeafae8 });

  // Ground shadow
  addContactShadow(root, 0.34, 0, 0.015, 0, 0.5);

  // Legs
  const leftLeg = new THREE.Group();
  leftLeg.position.set(-0.11, 0.76, 0);
  addBox(leftLeg, 0.14, 0.68, 0.15, pantsMat, 0, -0.34, 0);
  addBox(leftLeg, 0.16, 0.12, 0.24, bootMat, 0, -0.7, 0.04);
  root.add(leftLeg);

  const rightLeg = new THREE.Group();
  rightLeg.position.set(0.11, 0.76, 0);
  addBox(rightLeg, 0.14, 0.68, 0.15, pantsMat, 0, -0.34, 0);
  addBox(rightLeg, 0.16, 0.12, 0.24, bootMat, 0, -0.7, 0.04);
  root.add(rightLeg);

  // Torso group
  const torso = new THREE.Group();
  torso.position.set(0, 0.78, 0);
  addBox(torso, 0.44, 0.56, 0.24, jacketMat, 0, 0.28, 0);
  // Collar / hood ridge
  addBox(torso, 0.34, 0.11, 0.26, beanieMat, 0, 0.56, -0.02);
  // Carrier shoulder straps on chest
  addBox(torso, 0.06, 0.48, 0.04, bootMat, -0.14, 0.28, 0.13);
  addBox(torso, 0.06, 0.48, 0.04, bootMat, 0.14, 0.28, 0.13);

  // 55L Carrier pack on back
  const pack = new THREE.Group();
  pack.position.set(0, 0.32, -0.25);
  addBox(pack, 0.4, 0.64, 0.26, packMat, 0, 0, 0);
  // Top lid flap
  addBox(pack, 0.42, 0.14, 0.28, packMat, 0, 0.34, 0.01);
  // Rolled sleeping mat strapped horizontally on top
  addCyl(pack, 0.085, 0.085, 0.48, 7, matMat, 0, 0.44, -0.02, 0, 0, Math.PI / 2);
  torso.add(pack);

  // Articulated arms
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.27, 0.5, 0);
  addBox(leftArm, 0.13, 0.44, 0.13, jacketMat, 0, -0.2, 0);
  addBox(leftArm, 0.1, 0.1, 0.1, skinMat, 0, -0.44, 0.02);
  torso.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.27, 0.5, 0);
  addBox(rightArm, 0.13, 0.44, 0.13, jacketMat, 0, -0.2, 0);
  addBox(rightArm, 0.1, 0.1, 0.1, skinMat, 0, -0.44, 0.02);
  torso.add(rightArm);

  // Head + beanie + headlamp
  const head = new THREE.Group();
  head.position.set(0, 0.61, 0.02);
  const headMats = [skinMat, skinMat, beanieMat, skinMat, faceMat, beanieMat];
  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.24), headMats);
  headMesh.position.set(0, 0.13, 0);
  head.add(headMesh);
  // Knit beanie cap
  addBox(head, 0.26, 0.11, 0.26, beanieMat, 0, 0.24, -0.01);
  addBox(head, 0.27, 0.04, 0.27, bootMat, 0, 0.2, 0); // headlamp elastic band
  // Headlamp housing + lens
  addBox(head, 0.08, 0.055, 0.05, bootMat, 0, 0.21, 0.145);
  const lampLens = addBox(head, 0.055, 0.038, 0.02, lampLensMat, 0, 0.21, 0.172);
  torso.add(head);

  root.add(torso);
  root.userData = { torso, head, leftArm, rightArm, leftLeg, rightLeg, pack, lampLens };
  return root;
}

// Low-poly Mbah Juru Kunci (seated elder in black peci & woven sarong)
export function buildMbahJuruKunci(T) {
  const root = new THREE.Group();
  const jacketMat = lam({ color: 0x3f2e22 });
  const sarongMat = lam({ map: T.sarong });
  const peciMat = lam({ color: 0x161210 });
  const skinMat = lam({ color: 0xc99c72 });
  const faceMat = lam({ map: T.faceElder });

  // Seated sarong lower body
  addBox(root, 0.48, 0.44, 0.42, sarongMat, 0, 0.26, 0.08);
  // Torso
  const torso = new THREE.Group();
  torso.position.set(0, 0.48, 0);
  addBox(torso, 0.46, 0.52, 0.26, jacketMat, 0, 0.26, 0);
  // Draped sarong scarf over left shoulder
  addBox(torso, 0.14, 0.54, 0.29, sarongMat, -0.15, 0.27, 0.01);

  // Arms
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.28, 0.44, 0);
  addBox(leftArm, 0.13, 0.4, 0.13, jacketMat, 0, -0.18, 0.06, -0.5, 0, 0);
  addBox(leftArm, 0.1, 0.09, 0.1, skinMat, 0, -0.34, 0.22);
  torso.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.28, 0.44, 0);
  addBox(rightArm, 0.13, 0.38, 0.13, jacketMat, 0, -0.16, 0.1, -0.85, 0, 0);
  addBox(rightArm, 0.1, 0.09, 0.1, skinMat, 0, -0.26, 0.28);
  torso.add(rightArm);

  // Head + black Indonesian peci
  const head = new THREE.Group();
  head.position.set(0, 0.54, 0.02);
  const headMats = [skinMat, skinMat, skinMat, skinMat, faceMat, skinMat];
  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(0.23, 0.25, 0.23), headMats);
  headMesh.position.set(0, 0.125, 0);
  head.add(headMesh);
  // Iconic black peci
  addBox(head, 0.24, 0.12, 0.28, peciMat, 0, 0.26, 0);
  torso.add(head);

  root.add(torso);
  root.userData = { torso, head, leftArm, rightArm };
  return root;
}

// Motionless uncanny dark human silhouette (restraint: zero monster features, zero glowing eyes)
export function buildUncannyFigure(opts = {}) {
  const root = new THREE.Group();
  const darkMat = lam({ color: opts.color || 0x101c12, emissive: opts.emissive || 0x040905 });
  addContactShadow(root, 0.32, 0, 0.015, 0, 0.6);
  addBox(root, 0.14, 0.78, 0.14, darkMat, -0.1, 0.39, 0);
  addBox(root, 0.14, 0.78, 0.14, darkMat, 0.1, 0.39, 0);
  addBox(root, 0.42, 0.62, 0.22, darkMat, 0, 1.08, 0);
  addBox(root, 0.11, 0.52, 0.11, darkMat, -0.27, 1.02, 0);
  addBox(root, 0.11, 0.52, 0.11, darkMat, 0.27, 1.02, 0);
  // Slightly tilted motionless head with hood
  addBox(root, 0.23, 0.27, 0.23, darkMat, 0, 1.54, 0, 0.04, 0, 0.06);
  return root;
}

// Project a 3D world point to 1080x1920 screen pixel coordinates
export function projectToScreen(worldVec3, camera) {
  const v = worldVec3.clone().project(camera);
  return {
    x: (v.x * 0.5 + 0.5) * W,
    y: (-v.y * 0.5 + 0.5) * H,
    z: v.z,
  };
}

// ============================================================================
// 2D ANALOG HI8 OVERLAY COMPOSITOR (1080x1920 crisp HUD, brackets, PAMALI slip, captions)
// ============================================================================
export function drawScanlinesAndVignette(ctx, opts = {}) {
  const scanAlpha = opts.scanAlpha !== undefined ? opts.scanAlpha : 0.15;
  ctx.save();
  ctx.fillStyle = `rgba(0, 0, 0, ${scanAlpha})`;
  for (let y = 0; y < H; y += 6) {
    ctx.fillRect(0, y, W, 2);
  }
  // Radial lens vignette
  const grad = ctx.createRadialGradient(W * 0.5, H * 0.45, 240, W * 0.5, H * 0.48, 1180);
  grad.addColorStop(0, "rgba(0,0,0,0)");
  grad.addColorStop(0.68, "rgba(3,6,4,0.16)");
  grad.addColorStop(1, "rgba(2,4,3,0.72)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}

export function drawTrackingGlitch(ctx, strength, seed = 1) {
  if (strength <= 0.01) return;
  ctx.save();
  const rng = makeRng((seed * 9973) | 0);
  const bands = 8;
  for (let i = 0; i < bands; i++) {
    const y = rng() * H;
    const h = 10 + rng() * 54 * strength;
    const isBright = rng() > 0.45;
    ctx.fillStyle = isBright
      ? `rgba(220, 240, 218, ${(0.12 + rng() * 0.25) * strength})`
      : `rgba(5, 9, 6, ${(0.45 + rng() * 0.4) * strength})`;
    ctx.fillRect(0, y, W, h);
  }
  ctx.restore();
}

export function drawDiegeticHud(ctx, opts = {}) {
  const paused = !!opts.paused;
  const modeLabel = opts.modeLabel || "NIGHTSHOT";
  const timecode = opts.timecode || "12 NOV 2003 · 02:18:44";
  const progress = clamp01(opts.progress !== undefined ? opts.progress : 0.35);
  const tallyOn = opts.tallyOn !== undefined ? opts.tallyOn : true;
  const hideBottomStrip = !!opts.hideBottomStrip;

  ctx.save();
  // Subtle top scrim for HUD legibility
  const topScrim = ctx.createLinearGradient(0, 0, 0, 170);
  topScrim.addColorStop(0, "rgba(5, 9, 6, 0.72)");
  topScrim.addColorStop(1, "rgba(5, 9, 6, 0)");
  ctx.fillStyle = topScrim;
  ctx.fillRect(0, 0, W, 170);

  // Top-left status: REC or II PAUSED
  ctx.font = '600 30px "IBM Plex Mono", monospace';
  ctx.textBaseline = "middle";
  const hudY = 82;

  if (paused) {
    const pillW = 248;
    const pillH = 54;
    ctx.fillStyle = "rgba(217, 59, 48, 0.22)";
    ctx.fillRect(64, hudY - pillH / 2, pillW, pillH);
    ctx.strokeStyle = C.alertRed;
    ctx.lineWidth = 3;
    ctx.strokeRect(64, hudY - pillH / 2, pillW, pillH);
    ctx.fillStyle = C.flashPale;
    ctx.textAlign = "left";
    ctx.fillText("II PAUSED", 92, hudY + 1);
  } else {
    if (tallyOn) {
      ctx.fillStyle = C.alertRed;
      ctx.beginPath();
      ctx.arc(78, hudY, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = C.flashPale;
    ctx.textAlign = "left";
    ctx.fillText("REC · SP", 102, hudY + 1);
  }

  // Top-right mode readout
  ctx.textAlign = "right";
  ctx.fillStyle = paused ? C.alertSoft : C.phosphorLit;
  ctx.fillText(modeLabel, W - 64, hudY + 1);

  if (!hideBottomStrip) {
    // Grounded bottom scrim behind scrubber + caption area
    const botScrim = ctx.createLinearGradient(0, 1320, 0, H);
    botScrim.addColorStop(0, "rgba(5, 9, 6, 0)");
    botScrim.addColorStop(0.2, "rgba(5, 9, 6, 0.86)");
    botScrim.addColorStop(1, "rgba(5, 9, 6, 0.96)");
    ctx.fillStyle = botScrim;
    ctx.fillRect(0, 1320, W, H - 1320);

    // Date / timecode
    ctx.font = '600 26px "IBM Plex Mono", monospace';
    ctx.textAlign = "left";
    ctx.fillStyle = C.phosphorLit;
    ctx.fillText(timecode, 64, 1384);

    // Tape label right
    ctx.textAlign = "right";
    ctx.fillStyle = "rgba(166, 194, 167, 0.72)";
    ctx.fillText("HI8 · KASET 04", W - 64, 1384);

    // Thin analog scrubber
    const sx = 64;
    const sw = W - 128;
    const sy = 1412;
    ctx.fillStyle = "#253828";
    ctx.fillRect(sx, sy, sw, 5);
    ctx.fillStyle = paused ? C.alertRed : C.pamaliAmber;
    ctx.fillRect(sx, sy, sw * progress, 5);
    ctx.fillStyle = C.flashPale;
    ctx.beginPath();
    ctx.arc(sx + sw * progress, sy + 2.5, 7, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawForensicBrackets(ctx, cx, cy, bw, bh, animProgress = 1) {
  const p = easeOutExpo(clamp01(animProgress));
  const scale = lerp(1.24, 1.0, p);
  const w = bw * scale;
  const h = bh * scale;
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const x1 = cx + w / 2;
  const y1 = cy + h / 2;
  const arm = Math.min(w, h) * 0.24;

  ctx.save();
  ctx.globalAlpha = clamp01(animProgress * 2.5);
  ctx.strokeStyle = C.alertRed;
  ctx.lineWidth = 8;
  ctx.lineCap = "square";

  const corners = [
    [x0, y0, 1, 1],
    [x1, y0, -1, 1],
    [x0, y1, 1, -1],
    [x1, y1, -1, -1],
  ];
  for (const [x, y, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(x + dx * arm, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * arm);
    ctx.stroke();
  }

  // Subtle reticle tick at top-right of bracket
  ctx.font = '600 22px "IBM Plex Mono", monospace';
  ctx.fillStyle = C.alertSoft;
  ctx.textAlign = "left";
  ctx.textBaseline = "bottom";
  ctx.fillText("ANOMALI · 06", x0, y0 - 12);
  ctx.restore();
}

export function drawPamaliFieldNoteSlip(ctx, opts = {}) {
  const progress = clamp01(opts.progress !== undefined ? opts.progress : 1);
  if (progress <= 0.01) return;

  const anchorX = opts.anchorX !== undefined ? opts.anchorX : 720;
  const anchorY = opts.anchorY !== undefined ? opts.anchorY : 740;
  const cardW = opts.w !== undefined ? opts.w : 486;
  const cardH = opts.h !== undefined ? opts.h : 148;
  const cardX = opts.x !== undefined ? opts.x : 530;
  const cardY = opts.y !== undefined ? opts.y : 1142;
  const header = opts.header || "PAMALI · POS 3";
  const lines = opts.lines || [
    { text: "Jangan hitung ulang rombongan", accent: false },
    { text: "lewat pukul 00.00.", accent: true },
  ];

  // Phase 1: self-drawing leader line (0.0 -> 0.45)
  const lineP = clamp01(progress / 0.45);
  const endX = clamp(anchorX, cardX + 64, cardX + cardW - 64);
  const endY = cardY;
  const midX = anchorX;
  const midY = lerp(anchorY, endY, 0.55);

  ctx.save();
  ctx.strokeStyle = C.pamaliAmber;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(anchorX, anchorY);
  if (lineP <= 0.5) {
    const k = lineP * 2;
    ctx.lineTo(lerp(anchorX, midX, k), lerp(anchorY, midY, k));
  } else {
    const k = (lineP - 0.5) * 2;
    ctx.lineTo(midX, midY);
    ctx.lineTo(lerp(midX, endX, k), lerp(midY, endY, k));
  }
  ctx.stroke();

  // Anchor dot
  ctx.fillStyle = C.alertRed;
  ctx.beginPath();
  ctx.arc(anchorX, anchorY, 6, 0, Math.PI * 2);
  ctx.fill();

  // Phase 2: vertical clip-reveal + subtle oversize settle (1.03 -> 1.0, zero scale(0) pop)
  const cardP = easeOutQuart(clamp01((progress - 0.25) / 0.75));
  if (cardP > 0.01) {
    const s = lerp(1.03, 1.0, cardP);
    const clipH = cardH * cardP;
    const notch = 18;

    ctx.save();
    ctx.translate(cardX + cardW / 2, cardY + cardH / 2);
    ctx.scale(s, s);
    ctx.translate(-(cardX + cardW / 2), -(cardY + cardH / 2));

    ctx.beginPath();
    ctx.rect(cardX - 6, cardY - 6, cardW + 12, clipH + 12);
    ctx.clip();

    // Compact notched translucent archival slip
    ctx.beginPath();
    ctx.moveTo(cardX, cardY);
    ctx.lineTo(cardX + cardW - notch, cardY);
    ctx.lineTo(cardX + cardW, cardY + notch);
    ctx.lineTo(cardX + cardW, cardY + cardH);
    ctx.lineTo(cardX, cardY + cardH);
    ctx.closePath();
    ctx.fillStyle = "rgba(16, 22, 17, 0.84)";
    ctx.fill();
    ctx.strokeStyle = "rgba(226, 170, 89, 0.58)";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Left amber spine tab
    ctx.fillStyle = C.pamaliAmber;
    ctx.fillRect(cardX, cardY, 9, cardH);

    // Header
    ctx.font = '600 22px "IBM Plex Mono", monospace';
    ctx.fillStyle = C.pamaliAmber;
    ctx.textAlign = "left";
    ctx.textBaseline = "top";
    ctx.fillText(header, cardX + 28, cardY + 20);

    // Divider line
    ctx.fillStyle = "rgba(226, 170, 89, 0.30)";
    ctx.fillRect(cardX + 28, cardY + 52, cardW - 56, 1.5);

    // Body lines (max 2 concise lines)
    lines.forEach((ln, idx) => {
      ctx.font = ln.accent
        ? '600 26px "Plus Jakarta Sans", sans-serif'
        : '500 26px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = ln.accent ? C.pamaliAmber : C.captionText;
      ctx.fillText(ln.text, cardX + 28, cardY + 66 + idx * 36);
    });

    ctx.restore();
  }
  ctx.restore();
}

export function drawHookTitle(ctx, title, progress = 1) {
  const p = easeOutQuart(clamp01(progress));
  if (p <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = p;
  ctx.font = '700 76px "Oswald", sans-serif';
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  const x = 64;
  const y = 152;
  // Soft shadow behind display title
  ctx.fillStyle = "rgba(5, 9, 6, 0.85)";
  ctx.fillText(title, x + 4, y + 4);
  ctx.fillStyle = C.flashPale;
  ctx.fillText(title, x, y);
  // Self-drawing amber underline
  const tw = ctx.measureText(title).width;
  ctx.fillStyle = C.pamaliAmber;
  ctx.fillRect(x, y + 86, tw * p, 6);
  ctx.restore();
}

export function drawCaptions(ctx, lines) {
  if (!lines || !lines.length) return;
  const [rx, ry, rw, rh] = CAPTION_REGION;
  ctx.save();
  // Measure widest line and auto-fit inside rw (952px)
  let fontSize = 48;
  ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
  const fullTexts = lines.map((segs) => segs.map((s) => s.text).join(""));
  let maxW = 0;
  for (const txt of fullTexts) maxW = Math.max(maxW, ctx.measureText(txt).width);
  if (maxW > rw - 32) {
    fontSize = Math.floor(fontSize * ((rw - 32) / maxW));
    ctx.font = `600 ${fontSize}px "Plus Jakarta Sans", sans-serif`;
  }

  const lineH = Math.round(fontSize * 1.32);
  const totalH = lines.length * lineH;
  const startY = ry + Math.max(12, (rh - totalH) * 0.35);

  ctx.textBaseline = "top";
  ctx.textAlign = "left";

  lines.forEach((segs, idx) => {
    const full = fullTexts[idx];
    const lineW = ctx.measureText(full).width;
    let cx = rx + (rw - lineW) / 2;
    const cy = startY + idx * lineH;

    // Grounded dark pill backing
    ctx.fillStyle = "rgba(5, 9, 6, 0.92)";
    ctx.fillRect(cx - 18, cy - 8, lineW + 36, lineH + 2);

    for (const seg of segs) {
      ctx.fillStyle =
        seg.accent === "amber"
          ? C.pamaliAmber
          : seg.accent === "red"
          ? C.alertSoft
          : C.captionText;
      ctx.fillText(seg.text, cx, cy);
      cx += ctx.measureText(seg.text).width;
    }
  });
  ctx.restore();
}
