/**
 * Sejarah Nyeleneh v2 (Kronik Antah Barata) — Rich Painted-Texture Nusantara 2.5D-in-3D Diorama Engine
 * Features:
 * - Painted procedural surface CanvasTextures (Candi bricks, scalloped roof tiles, palace stone, red-ribbon papers)
 * - 3-step cel-shaded MeshToonMaterial + #130016 plum-black outlines + THREE.NoToneMapping flat-swatch accuracy
 * - Reusable Nusantara 3D builders: Candi Bentar, Joglo Pendopo, Bureaucracy Tower, Village Houses,
 *   Beringin Trees, Coconut Palms, Umbul-Umbul, Plank Bridge, Royal Carriage, Scales of Justice, Stone Lanterns
 * - Deterministic Z-buffer Subtle DoF composer (linear->sRGB single encoding)
 * - Snappy camera easing curves (whip-tilt, crash-zoom, Dutch-tilt, whip-pan) & screen-space Comic Impact FX
 */

import { createCrowdSpriteTexture } from "./puppet-kit-v2.js";

export const INK_HEX = 0x130016;
export const INK_STR = "#130016";

export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
export const easeOutExpo = (t) => {
  const u = clamp(t, 0, 1);
  return u === 1 ? 1 : 1 - Math.pow(2, -10 * u);
};
export const easeInOutExpo = (t) => {
  const u = clamp(t, 0, 1);
  if (u === 0 || u === 1) return u;
  return u < 0.5 ? Math.pow(2, 20 * u - 10) / 2 : (2 - Math.pow(2, -20 * u + 10)) / 2;
};
export const easeOutBack = (t, s = 1.9) => {
  const u = clamp(t, 0, 1) - 1;
  return 1 + (s + 1) * u * u * u + s * u * u;
};
export const snapCurve = (a, b, x) => easeInOutExpo((x - a) / (b - a));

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

export function createToonGradientMap(THREE, levels = [150, 218, 255]) {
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
  return new THREE.MeshToonMaterial({ color, gradientMap, ...extra });
}

export function addInkOutline(THREE, mesh, thickness = 0.045, inkColor = INK_HEX) {
  const outline = new THREE.Mesh(
    mesh.geometry,
    new THREE.MeshBasicMaterial({ color: inkColor, side: THREE.BackSide })
  );
  outline.scale.setScalar(1 + thickness);
  mesh.add(outline);
  return outline;
}

export function addBoxEdges(THREE, mesh, inkColor = INK_HEX, thresholdAngle = 24) {
  const lines = new THREE.LineSegments(
    new THREE.EdgesGeometry(mesh.geometry, thresholdAngle),
    new THREE.LineBasicMaterial({ color: inkColor })
  );
  lines.scale.setScalar(1.004);
  mesh.add(lines);
  return lines;
}

function concatBufferGeometries(THREE, geos) {
  const normalized = geos.map((g) => (g.index ? g.toNonIndexed() : g.clone()));
  const attrs = ["position", "normal", "uv"].filter((name) =>
    normalized.every((g) => g.getAttribute(name))
  );
  let totalVerts = 0;
  for (const g of normalized) totalVerts += g.getAttribute("position").count;
  const out = new THREE.BufferGeometry();
  for (const name of attrs) {
    const itemSize = normalized[0].getAttribute(name).itemSize;
    const arr = new Float32Array(totalVerts * itemSize);
    let offset = 0;
    for (const g of normalized) {
      const src = g.getAttribute(name).array;
      arr.set(src, offset);
      offset += src.length;
    }
    out.setAttribute(name, new THREE.BufferAttribute(arr, itemSize));
  }
  for (const g of normalized) g.dispose();
  return out;
}

/**
 * Merges static child meshes by material and edge LineSegments into minimal draw-call batches.
 * Keeps dynamic/excluded children untouched so animated parts stay individually transformable.
 */
export function optimizeStaticGroup(THREE, root, excludeSet = new Set()) {
  root.updateMatrixWorld(true);
  const invRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const meshBuckets = new Map();
  const lineBuckets = new Map();
  const toRemove = [];

  root.traverse((obj) => {
    if (obj === root) return;
    let cur = obj;
    while (cur && cur !== root) {
      if (excludeSet.has(cur)) return;
      cur = cur.parent;
    }
    if (obj.isMesh && !obj.isInstancedMesh && obj.geometry && obj.material) {
      const m = new THREE.Matrix4().multiplyMatrices(invRoot, obj.matrixWorld);
      const g = obj.geometry.clone();
      g.applyMatrix4(m);
      const key = obj.material;
      if (!meshBuckets.has(key)) {
        meshBuckets.set(key, {
          geos: [],
          castShadow: obj.castShadow,
          receiveShadow: obj.receiveShadow,
        });
      }
      const b = meshBuckets.get(key);
      b.geos.push(g);
      b.castShadow = b.castShadow || obj.castShadow;
      b.receiveShadow = b.receiveShadow || obj.receiveShadow;
      toRemove.push(obj);
    } else if (obj.isLineSegments && obj.geometry && obj.material) {
      const m = new THREE.Matrix4().multiplyMatrices(invRoot, obj.matrixWorld);
      const g = obj.geometry.clone();
      g.applyMatrix4(m);
      const key = obj.material.color ? obj.material.color.getHex() : INK_HEX;
      if (!lineBuckets.has(key)) lineBuckets.set(key, { geos: [], mat: obj.material });
      lineBuckets.get(key).geos.push(g);
      toRemove.push(obj);
    }
  });

  for (const obj of toRemove) {
    if (obj.parent) obj.parent.remove(obj);
  }
  // Prune empty non-excluded intermediate groups
  for (let i = root.children.length - 1; i >= 0; i--) {
    const ch = root.children[i];
    if (!excludeSet.has(ch) && ch.isGroup && ch.children.length === 0) root.remove(ch);
  }

  for (const [mat, b] of meshBuckets.entries()) {
    const merged = new THREE.Mesh(concatBufferGeometries(THREE, b.geos), mat);
    merged.castShadow = b.castShadow;
    merged.receiveShadow = b.receiveShadow;
    root.add(merged);
    for (const g of b.geos) g.dispose();
  }
  for (const b of lineBuckets.values()) {
    const merged = new THREE.LineSegments(concatBufferGeometries(THREE, b.geos), b.mat);
    root.add(merged);
    for (const g of b.geos) g.dispose();
  }
  return root;
}

/**
 * Painted procedural surface maps (V2-C standard): Candi bricks, scalloped roof tiles,
 * chiseled palace stone, and stacked red-ribbon decree papers.
 */
export function createPaintedTextures(THREE) {
  function build(kind) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext("2d");
    const rand = mulberry32(kind.length * 997 + 17);

    if (kind === "brick") {
      ctx.fillStyle = "#B84D30";
      ctx.fillRect(0, 0, 256, 256);
      const rh = 25.6;
      const cw = 64;
      for (let r = 0; r < 10; r++) {
        const off = (r % 2) * 32;
        for (let col = -1; col <= 4; col++) {
          const s = 0.9 + rand() * 0.2;
          ctx.fillStyle = `rgb(${Math.round(184 * s)},${Math.round(77 * s)},${Math.round(48 * s)})`;
          ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
        }
        ctx.fillStyle = "rgba(19,0,22,0.28)";
        ctx.fillRect(0, r * rh, 256, 2.2);
      }
    } else if (kind === "tiles") {
      ctx.fillStyle = "#C45434";
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 22) {
        for (let x = 0; x < 256; x += 28) {
          const ox = x + ((y / 22) % 2) * 14;
          ctx.fillStyle = rand() > 0.5 ? "#CE5D3B" : "#B3472A";
          ctx.beginPath();
          ctx.arc(ox, y + 10, 14, 0, Math.PI);
          ctx.fill();
          ctx.strokeStyle = "rgba(19,0,22,0.34)";
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    } else if (kind === "stone") {
      ctx.fillStyle = "#DCD2BF";
      ctx.fillRect(0, 0, 256, 256);
      ctx.strokeStyle = "rgba(19,0,22,0.22)";
      ctx.lineWidth = 2;
      for (let y = 0; y < 256; y += 32) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(256, y);
        ctx.stroke();
        for (let x = ((y / 32) % 2) * 24; x < 256; x += 48) {
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x, y + 32);
          ctx.stroke();
        }
      }
    } else if (kind === "papers") {
      ctx.fillStyle = "#F5ECD6";
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y += 16) {
        ctx.fillStyle = y % 32 === 0 ? "#EFE2C4" : "#FAF3E3";
        ctx.fillRect(0, y, 256, 14);
        ctx.fillStyle = "rgba(19,0,22,0.34)";
        ctx.fillRect(0, y + 14, 256, 2);
      }
      ctx.fillStyle = "#C63A2B";
      ctx.fillRect(114, 0, 28, 256);
      ctx.fillStyle = "rgba(19,0,22,0.35)";
      ctx.fillRect(112, 0, 2, 256);
      ctx.fillRect(142, 0, 2, 256);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(2, 2);
    tex.needsUpdate = true;
    return tex;
  }

  return {
    brick: build("brick"),
    tiles: build("tiles"),
    stone: build("stone"),
    papers: build("papers"),
  };
}

/**
 * Sky Dome + Drifting Clouds + Twin Tropical Volcanoes + Foothill Mounds.
 * Set encodeSrgb: false when rendering into the linear Z-buffer DoF render target (single sRGB output pass).
 */
export function createSkyAndHorizon(THREE, gradientMap, opts = {}) {
  const { hillColor = 0x7da050, encodeSrgb = false } = opts;
  const group = new THREE.Group();

  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunsetMix: { value: 0.0 },
      uSunDir: { value: new THREE.Vector3(0.3, 0.16, -0.94).normalize() },
      uDayTop: { value: new THREE.Color("#66A4E3") },
      uDayMid: { value: new THREE.Color("#9BC7F0") },
      uDayHor: { value: new THREE.Color("#DCEAF5") },
      uSunTop: { value: new THREE.Color("#D5825B") },
      uSunMid: { value: new THREE.Color("#F3A46B") },
      uSunHor: { value: new THREE.Color("#FECF91") },
    },
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uSunsetMix;
      uniform vec3 uSunDir, uDayTop, uDayMid, uDayHor, uSunTop, uSunMid, uSunHor;
      varying vec3 vDir;
      void main() {
        float h = clamp(vDir.y * 2.55, 0.0, 1.0);
        vec3 d = mix(uDayHor, mix(uDayMid, uDayTop, smoothstep(0.15, 0.72, h)), smoothstep(0.0, 0.36, h));
        vec3 s = mix(uSunHor, mix(uSunMid, uSunTop, smoothstep(0.15, 0.72, h)), smoothstep(0.0, 0.34, h));
        vec3 col = mix(d, s, uSunsetMix);
        float sd = max(0.0, dot(normalize(vDir), normalize(uSunDir)));
        col += vec3(1.0, 0.92, 0.68) * (smoothstep(0.994, 0.998, sd) * 0.85 + pow(sd, 24.0) * 0.45) * uSunsetMix;
        gl_FragColor = vec4(col, 1.0);
        ${encodeSrgb ? "#include <colorspace_fragment>" : ""}
      }
    `,
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(118, 24, 16), skyMat));

  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const cDay = new THREE.Color("#FFFFFF");
  const cSun = new THREE.Color("#FCDCC0");
  const clouds = [
    [-13, 14.5, -34, 1.25],
    [12, 16.5, -40, 1.1],
    [-2, 12.2, -46, 1.45],
    [22, 13.5, -32, 1.0],
  ].map(([cx, cy, cz, cs]) => {
    const cg = new THREE.Group();
    [
      [-2.2, 0, 0, 1.4],
      [-0.4, 0.75, 0.1, 1.85],
      [1.7, 0.2, -0.1, 1.45],
      [3.1, -0.25, 0, 1.05],
    ].forEach(([x, y, z, r]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 11, 9), cloudMat);
      m.position.set(x, y, z);
      m.scale.set(1.25, 0.72, 0.7);
      cg.add(m);
    });
    cg.position.set(cx, cy, cz);
    cg.scale.setScalar(cs);
    optimizeStaticGroup(THREE, cg);
    group.add(cg);
    return { node: cg, baseX: cx };
  });

  const vDay = new THREE.Color("#7FA5C2");
  const vSun = new THREE.Color("#7A5B74");
  const volcMat = new THREE.MeshBasicMaterial({ color: vDay.clone() });
  const v1 = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 17, 13.5, 16), volcMat);
  v1.position.set(-14, 6.2, -46);
  const v2 = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 14.5, 11.2, 16), volcMat);
  v2.position.set(15, 5.1, -44);
  group.add(v1, v2);

  const hillMat = makeToonMaterial(THREE, hillColor, gradientMap);
  [
    [-13, -24, 11, 3.2],
    [0, -28, 14, 2.7],
    [14, -23, 11, 3.4],
  ].forEach(([hx, hz, rx, ry]) => {
    const h = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), hillMat);
    h.scale.set(rx, ry, rx * 0.65);
    h.position.set(hx, -0.4, hz);
    addInkOutline(THREE, h, 0.03);
    group.add(h);
  });

  return {
    group,
    update(t, sunset) {
      skyMat.uniforms.uSunsetMix.value = sunset;
      cloudMat.color.copy(cDay).lerp(cSun, sunset);
      volcMat.color.copy(vDay).lerp(vSun, sunset);
      clouds.forEach((c, idx) => {
        c.node.position.x = c.baseX + t * 0.22 + Math.sin(t * 0.35 + idx) * 0.8;
      });
    },
  };
}

/**
 * Multi-preset Nusantara ground plane + dedicated colored shadow receiver plane.
 */
export function createNusantaraGround(THREE, opts = {}) {
  const { mode = "countryside", grass = "#B5BE67", road = "#BC6626", seed = 101 } = opts;
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  const rand = mulberry32(seed);

  ctx.fillStyle = grass;
  ctx.fillRect(0, 0, size, size);
  ctx.fillStyle = "rgba(255,255,210,0.14)";
  for (let i = 0; i < 65; i++) {
    ctx.beginPath();
    ctx.ellipse(rand() * size, rand() * size, 30 + rand() * 70, 14 + rand() * 32, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  if (mode === "plaza") {
    ctx.fillStyle = "#D7CBB4";
    ctx.fillRect(size * 0.28, 0, size * 0.44, size);
    ctx.fillStyle = road;
    ctx.fillRect(size * 0.33, 0, size * 0.34, size);
    ctx.fillStyle = "#484C56";
    for (let i = 0; i < 14; i++) {
      ctx.fillRect(size * 0.35 + rand() * size * 0.24, rand() * size, 28 + rand() * 55, 22 + rand() * 44);
    }
    ctx.fillStyle = "#F2DA84";
    for (let y = 20; y < size; y += 64) ctx.fillRect(size * 0.5 - 4, y, 8, 34);
    ctx.fillStyle = "#C99B72";
    ctx.fillRect(size * 0.18, size * 0.28, size * 0.64, size * 0.24);
  } else if (mode === "river") {
    ctx.fillStyle = "#D5C7AE";
    ctx.fillRect(size * 0.42, 0, size * 0.16, size);
    ctx.fillStyle = "#866342";
    ctx.fillRect(0, size * 0.52, size, size * 0.21);
    ctx.fillStyle = "#4A8FB5";
    ctx.fillRect(0, size * 0.545, size, size * 0.16);
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 3;
    for (let i = 0; i < 40; i++) {
      const rx = rand() * size;
      const ry = size * 0.56 + rand() * size * 0.13;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + 28, ry);
      ctx.stroke();
    }
  } else if (mode === "courtyard") {
    ctx.fillStyle = "#D8CBB4";
    ctx.fillRect(0, 0, size, size);
    ctx.strokeStyle = "rgba(19,0,22,0.16)";
    ctx.lineWidth = 2;
    for (let g = 0; g < size; g += 48) {
      ctx.beginPath();
      ctx.moveTo(g, 0);
      ctx.lineTo(g, size);
      ctx.moveTo(0, g);
      ctx.lineTo(size, g);
      ctx.stroke();
    }
    // Red royal carpet runner down center of Pendopo courtroom
    ctx.fillStyle = "#B9332A";
    ctx.fillRect(size * 0.44, size * 0.25, size * 0.12, size * 0.55);
    ctx.fillStyle = "#E7BF31";
    ctx.fillRect(size * 0.445, size * 0.25, 6, size * 0.55);
    ctx.fillRect(size * 0.555 - 6, size * 0.25, 6, size * 0.55);
  } else {
    ctx.fillStyle = road;
    ctx.beginPath();
    for (let y = 0; y <= size; y += 12) {
      const cx = size * 0.5 + Math.sin(y * 0.008) * 30 + Math.sin(y * 0.18) * 10;
      if (y === 0) ctx.moveTo(cx - 88, y);
      else ctx.lineTo(cx - 88, y);
    }
    for (let y = size; y >= 0; y -= 12) {
      const cx = size * 0.5 + Math.sin(y * 0.008) * 30 + Math.cos(y * 0.21) * 10;
      ctx.lineTo(cx + 88, y);
    }
    ctx.closePath();
    ctx.fill();
    // Fresh ceremonial asphalt patch right under gate
    ctx.fillStyle = "#5D616C";
    ctx.fillRect(size * 0.41, size * 0.42, size * 0.18, size * 0.1);
    // Comedic muddy pothole in foreground
    ctx.fillStyle = "#5E361E";
    ctx.beginPath();
    ctx.ellipse(size * 0.52, size * 0.61, 44, 28, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#6A97B2";
    ctx.beginPath();
    ctx.ellipse(size * 0.52, size * 0.61, 34, 20, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_STR;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(size * 0.52, size * 0.61, 44, 28, -0.1, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;

  const group = new THREE.Group();
  const geo = new THREE.PlaneGeometry(72, 72);
  geo.rotateX(-Math.PI / 2);
  group.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex })));
  const shadowMat = new THREE.ShadowMaterial({ color: new THREE.Color("#3E2A42"), opacity: 0.42 });
  const sm = new THREE.Mesh(geo, shadowMat);
  sm.position.y = 0.015;
  sm.receiveShadow = true;
  group.add(sm);
  return { group, shadowMat };
}

export function createCandiBentar(THREE, grad, tex, gap = 3.5) {
  const g = new THREE.Group();
  const bMat = makeToonMaterial(THREE, 0xffffff, grad, { map: tex.brick });
  const bDark = makeToonMaterial(THREE, 0x983b24, grad);
  const gMat = makeToonMaterial(THREE, 0xe5b53b, grad);

  [-1, 1].forEach((side) => {
    const p = new THREE.Group();
    [
      [1.85, 0.55, 1.85, 0.275],
      [1.55, 1.35, 1.55, 1.22],
      [1.34, 1.25, 1.34, 2.52],
      [1.14, 1.05, 1.14, 3.67],
      [0.92, 0.85, 0.92, 4.62],
      [0.64, 0.72, 0.64, 5.4],
    ].forEach(([w, h, d, y], i) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), i % 2 === 0 ? bMat : bDark);
      box.position.y = y;
      box.castShadow = true;
      box.receiveShadow = true;
      addBoxEdges(THREE, box);
      p.add(box);
      const band = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.14, d + 0.16), gMat);
      band.position.y = y + h * 0.5 + 0.05;
      addBoxEdges(THREE, band);
      p.add(band);
    });
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.36, 0.92, 4), gMat);
    spire.rotation.y = Math.PI / 4;
    spire.position.y = 6.26;
    spire.castShadow = true;
    addInkOutline(THREE, spire, 0.06);
    p.add(spire);
    p.position.x = side * (gap * 0.5 + 0.9);
    g.add(p);
  });

  const lintel = new THREE.Mesh(new THREE.BoxGeometry(gap + 1.4, 0.52, 0.72), gMat);
  lintel.position.y = 4.65;
  lintel.castShadow = true;
  addBoxEdges(THREE, lintel);
  g.add(lintel);

  const crest = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), makeToonMaterial(THREE, 0xc63a2b, grad));
  crest.scale.set(1.0, 1.15, 0.45);
  crest.position.set(0, 4.68, 0.42);
  addInkOutline(THREE, crest, 0.09);
  g.add(crest);

  optimizeStaticGroup(THREE, g, new Set([crest]));
  return { group: g, crest };
}

export function createPendopo(THREE, grad, tex, w = 6.2, d = 4.6) {
  const g = new THREE.Group();
  const baseMat = makeToonMaterial(THREE, 0xffffff, grad, { map: tex.stone });
  const roofMat = makeToonMaterial(THREE, 0xffffff, grad, { map: tex.tiles });
  const woodMat = makeToonMaterial(THREE, 0x744220, grad);

  const pl = new THREE.Mesh(new THREE.BoxGeometry(w, 0.55, d), baseMat);
  pl.position.y = 0.275;
  pl.castShadow = true;
  addBoxEdges(THREE, pl);
  g.add(pl);

  const px = w * 0.41;
  const pz = d * 0.4;
  [
    [-px, -pz],
    [px, -pz],
    [-px, pz],
    [px, pz],
    [0, -pz],
    [0, pz],
  ].forEach(([x, z]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.2, 8), woodMat);
    col.position.set(x, 1.65, z);
    col.castShadow = true;
    addInkOutline(THREE, col, 0.12);
    g.add(col);
  });

  const inner = new THREE.Mesh(new THREE.BoxGeometry(w * 0.64, 2.0, d * 0.55), baseMat);
  inner.position.y = 1.55;
  inner.castShadow = true;
  addBoxEdges(THREE, inner);
  g.add(inner);

  const r1 = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.34, w * 0.78, 1.15, 4), roofMat);
  r1.rotation.y = Math.PI / 4;
  r1.position.y = 3.25;
  r1.castShadow = true;
  addInkOutline(THREE, r1, 0.035);
  addBoxEdges(THREE, r1);
  g.add(r1);

  const r2 = new THREE.Mesh(new THREE.ConeGeometry(w * 0.38, 1.85, 4), roofMat);
  r2.rotation.y = Math.PI / 4;
  r2.position.y = 4.65;
  r2.castShadow = true;
  addInkOutline(THREE, r2, 0.045);
  addBoxEdges(THREE, r2);
  g.add(r2);

  const fin = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), makeToonMaterial(THREE, 0xe5b53b, grad));
  fin.position.y = 5.62;
  addInkOutline(THREE, fin, 0.12);
  g.add(fin);
  return optimizeStaticGroup(THREE, g);
}

export function createBureaucracyTower(THREE, grad, tex) {
  const g = new THREE.Group();
  const wallMat = makeToonMaterial(THREE, 0xffffff, grad, { map: tex.stone });
  const trimMat = makeToonMaterial(THREE, 0xffffff, grad, { map: tex.tiles });
  const winMat = new THREE.MeshBasicMaterial({ color: 0x26324d });

  [
    [4.8, 2.2, 3.8, 1.1],
    [3.9, 2.0, 3.2, 3.2],
    [3.0, 1.7, 2.5, 5.05],
  ].forEach(([w, h, d, y]) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), wallMat);
    b.position.y = y;
    b.castShadow = true;
    addBoxEdges(THREE, b);
    g.add(b);
    const eave = new THREE.Mesh(new THREE.ConeGeometry(w * 0.78, 0.65, 4), trimMat);
    eave.rotation.y = Math.PI / 4;
    eave.scale.set(1.05, 1, d / w);
    eave.position.y = y + h * 0.5 + 0.25;
    eave.castShadow = true;
    addBoxEdges(THREE, eave);
    g.add(eave);
    for (let wx = -w * 0.3; wx <= w * 0.31; wx += w * 0.3) {
      const wn = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, d + 0.06), winMat);
      wn.position.set(wx, y, 0);
      g.add(wn);
    }
  });
  const topRoof = new THREE.Mesh(new THREE.ConeGeometry(2.4, 2.0, 4), trimMat);
  topRoof.rotation.y = Math.PI / 4;
  topRoof.position.y = 6.9;
  topRoof.castShadow = true;
  addInkOutline(THREE, topRoof, 0.04);
  addBoxEdges(THREE, topRoof);
  g.add(topRoof);
  const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.9, 6), makeToonMaterial(THREE, 0xe5b53b, grad));
  spire.position.y = 8.2;
  addInkOutline(THREE, spire, 0.18);
  g.add(spire);
  return optimizeStaticGroup(THREE, g);
}

export function createVillageHouse(THREE, grad, tex, scale = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.5, 1.75, 2.1), makeToonMaterial(THREE, 0xeee4cf, grad));
  body.position.y = 0.875;
  body.castShadow = true;
  addBoxEdges(THREE, body);
  g.add(body);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.05, 0.08), makeToonMaterial(THREE, 0x6e4122, grad));
  door.position.set(-0.35, 0.54, 1.04);
  addBoxEdges(THREE, door);
  g.add(door);
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.08), makeToonMaterial(THREE, 0xffe189, grad));
  win.position.set(0.58, 0.92, 1.04);
  addBoxEdges(THREE, win);
  g.add(win);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.4, 4), makeToonMaterial(THREE, 0xffffff, grad, { map: tex.tiles }));
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1.12, 1, 0.95);
  roof.position.y = 2.42;
  roof.castShadow = true;
  addInkOutline(THREE, roof, 0.04);
  addBoxEdges(THREE, roof);
  g.add(roof);
  g.scale.setScalar(scale);
  return optimizeStaticGroup(THREE, g);
}

export function createBeringinTree(THREE, grad, opts = {}) {
  const { scale = 1, leafCol = 0x528044, hiCol = 0x7ba853 } = opts;
  const g = new THREE.Group();
  const trMat = makeToonMaterial(THREE, 0x7c5334, grad);
  const lMat = makeToonMaterial(THREE, leafCol, grad);
  const hMat = makeToonMaterial(THREE, hiCol, grad);

  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.42, 2.4, 8), trMat);
  trunk.position.y = 1.2;
  trunk.castShadow = true;
  addInkOutline(THREE, trunk, 0.11);
  g.add(trunk);

  [
    [-0.85, 0.25],
    [-0.55, -0.35],
    [0.75, 0.2],
    [0.55, -0.3],
  ].forEach(([rx, rz]) => {
    const rt = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 2.1, 5), trMat);
    rt.position.set(rx, 1.15, rz);
    addInkOutline(THREE, rt, 0.22);
    g.add(rt);
  });

  [
    [-0.95, 2.6, 0.1, 1.1, 0.72, lMat],
    [0.98, 2.55, -0.08, 1.05, 0.7, lMat],
    [0.05, 3.15, 0, 1.38, 0.86, hMat],
    [-0.35, 2.75, 0.65, 0.92, 0.64, lMat],
  ].forEach(([px, py, pz, rx, ry, mat]) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(rx, 12, 10), mat);
    m.position.set(px, py, pz);
    m.scale.set(1, ry / rx, 0.9);
    m.castShadow = true;
    addInkOutline(THREE, m, 0.06);
    g.add(m);
  });
  g.scale.setScalar(scale);
  return optimizeStaticGroup(THREE, g);
}

export function createCoconutPalm(THREE, grad, scale = 1, lean = 0.25) {
  const g = new THREE.Group();
  const trMat = makeToonMaterial(THREE, 0x9a6d43, grad);
  const fMat = makeToonMaterial(THREE, 0x5c8b47, grad);
  for (let i = 0; i < 6; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.14 - i * 0.012, 0.16 - i * 0.012, 0.72, 7), trMat);
    seg.position.set(lean * i * i * 0.08, 0.36 + i * 0.66, 0);
    seg.rotation.z = -lean * (0.1 + i * 0.06);
    seg.castShadow = true;
    addInkOutline(THREE, seg, 0.14);
    g.add(seg);
  }
  const topX = lean * 2.0 + 0.1;
  const topY = 4.25;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const f = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.1, 0.42), fMat);
    f.position.set(topX + Math.cos(ang) * 0.78, topY - 0.12, Math.sin(ang) * 0.78);
    f.rotation.y = -ang;
    f.rotation.z = -0.35;
    f.castShadow = true;
    addBoxEdges(THREE, f);
    g.add(f);
  }
  g.scale.setScalar(scale);
  return optimizeStaticGroup(THREE, g);
}

export function createUmbulUmbul(THREE, grad, col) {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 4.6, 6), makeToonMaterial(THREE, 0x7c5334, grad));
  pole.position.y = 2.3;
  pole.rotation.z = -0.08;
  addInkOutline(THREE, pole, 0.25);
  g.add(pole);
  const flag = new THREE.Mesh(new THREE.ConeGeometry(0.46, 3.6, 4), makeToonMaterial(THREE, col, grad));
  flag.scale.set(1, 1, 0.12);
  flag.position.set(0.32, 2.75, 0);
  flag.rotation.z = -0.08;
  flag.castShadow = true;
  addInkOutline(THREE, flag, 0.08);
  g.add(flag);
  return { group: g, flag };
}

export function createPlankBridgeHalf(THREE, grad, zCenter) {
  const g = new THREE.Group();
  const wA = makeToonMaterial(THREE, 0x9b6434, grad);
  const wB = makeToonMaterial(THREE, 0x825128, grad);
  for (let i = 0; i < 5; i++) {
    const pl = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.16, 0.46), i % 2 === 0 ? wA : wB);
    pl.position.set(0, 0.32, (i - 2) * 0.54);
    pl.castShadow = true;
    addBoxEdges(THREE, pl);
    g.add(pl);
  }
  [-1.48, 1.48].forEach((rx) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 2.75), wB);
    rail.position.set(rx, 0.96, 0);
    rail.castShadow = true;
    addBoxEdges(THREE, rail);
    g.add(rail);
    [-1.05, 0, 1.05].forEach((rz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.92, 0.14), wB);
      post.position.set(rx, 0.52, rz);
      addBoxEdges(THREE, post);
      g.add(post);
    });
  });
  g.position.set(0, 0, zCenter);
  return optimizeStaticGroup(THREE, g);
}

export function createRoyalCarriage(THREE, grad) {
  const carriage = new THREE.Group();
  const cab = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.25, 1.3), makeToonMaterial(THREE, 0xc63a2b, grad));
  cab.position.y = 1.0;
  cab.castShadow = true;
  addBoxEdges(THREE, cab);
  carriage.add(cab);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.4, 0.55, 4), makeToonMaterial(THREE, 0xe7bf31, grad));
  roof.rotation.y = Math.PI / 4;
  roof.scale.set(1.2, 1, 0.85);
  roof.position.y = 1.9;
  addBoxEdges(THREE, roof);
  carriage.add(roof);
  [-0.75, 0.75].forEach((wx) => {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 12), makeToonMaterial(THREE, 0xe7bf31, grad));
    wh.rotation.x = Math.PI / 2;
    wh.position.set(wx, 0.42, 0.68);
    addInkOutline(THREE, wh, 0.1);
    carriage.add(wh);
  });
  return optimizeStaticGroup(THREE, carriage);
}

export function createStoneLantern(THREE, grad, tex) {
  const g = new THREE.Group();
  const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.5, 0.32), makeToonMaterial(THREE, 0xffffff, grad, { map: tex.stone }));
  post.position.y = 0.75;
  addBoxEdges(THREE, post);
  g.add(post);
  const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 0.38), new THREE.MeshBasicMaterial({ color: 0xffe494 }));
  bulb.position.y = 1.65;
  addBoxEdges(THREE, bulb);
  g.add(bulb);
  return g;
}

export function createJusticeScale(THREE, grad) {
  const g = new THREE.Group();
  const gold = makeToonMaterial(THREE, 0xe7bf31, grad);
  const dark = makeToonMaterial(THREE, 0x723605, grad);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.95, 0.4, 10), dark);
  base.position.y = 0.2;
  base.castShadow = true;
  addBoxEdges(THREE, base);
  g.add(base);
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 3.1, 8), gold);
  pillar.position.y = 1.75;
  pillar.castShadow = true;
  addInkOutline(THREE, pillar, 0.1);
  g.add(pillar);

  const beamGroup = new THREE.Group();
  beamGroup.position.y = 3.2;
  const beam = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.18, 0.18), gold);
  beam.castShadow = true;
  addBoxEdges(THREE, beam);
  beamGroup.add(beam);

  function makePan(sideX, loadKind) {
    const p = new THREE.Group();
    p.position.set(sideX, -0.1, 0);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.15, 6), dark);
    chain.position.y = -0.58;
    p.add(chain);
    const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.5, 0.18, 10), gold);
    dish.position.y = -1.2;
    dish.castShadow = true;
    addInkOutline(THREE, dish, 0.06);
    p.add(dish);
    if (loadKind === "coins") {
      const sack = new THREE.Mesh(new THREE.SphereGeometry(0.48, 10, 8), makeToonMaterial(THREE, 0xdfc47a, grad));
      sack.scale.set(1.1, 0.95, 1.0);
      sack.position.y = -0.78;
      addInkOutline(THREE, sack, 0.07);
      p.add(sack);
    } else {
      const mango = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), makeToonMaterial(THREE, 0x7cb342, grad));
      mango.scale.set(1.2, 0.95, 0.95);
      mango.position.y = -0.96;
      addInkOutline(THREE, mango, 0.1);
      p.add(mango);
    }
    return p;
  }
  const panL = makePan(-1.55, "mango");
  const panR = makePan(1.55, "coins");
  beamGroup.add(panL, panR);
  g.add(beamGroup);

  return {
    group: g,
    setTilt(rad) {
      beamGroup.rotation.z = rad;
      panL.rotation.z = -rad;
      panR.rotation.z = -rad;
    },
  };
}

export function createVolumetricCrowd(THREE, count, role = "rakyat", opts = {}) {
  const { width = 1.5, height = 1.88, variant = 0 } = opts;
  const tex = createCrowdSpriteTexture(THREE, role, { variant });
  const geo = new THREE.PlaneGeometry(width, height);
  geo.translate(0, height * 0.48, 0);
  const mat = new THREE.MeshBasicMaterial({ map: tex, alphaTest: 0.45, side: THREE.DoubleSide });
  const mesh = new THREE.InstancedMesh(geo, mat, count);
  mesh.castShadow = true;
  return mesh;
}

/**
 * Deterministic Z-buffer Subtle Depth-of-Field post composer (12-tap Poisson disc).
 * Performs single linear -> sRGB conversion + subtle warm edge vignette.
 */
export function createSubtleDoFComposer(THREE, renderer, width, height) {
  const depthTexture = new THREE.DepthTexture(width, height);
  depthTexture.type = THREE.UnsignedIntType;
  const rt = new THREE.WebGLRenderTarget(width, height, {
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
    depthBuffer: true,
    depthTexture,
  });

  const postScene = new THREE.Scene();
  const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const postMat = new THREE.ShaderMaterial({
    depthWrite: false,
    depthTest: false,
    uniforms: {
      tDiffuse: { value: rt.texture },
      tDepth: { value: depthTexture },
      uRes: { value: new THREE.Vector2(width, height) },
      uNear: { value: 0.25 },
      uFar: { value: 160.0 },
      uFocusDist: { value: 14.0 },
      uFocusRange: { value: 6.5 },
      uMaxBlurPx: { value: 4.0 },
    },
    vertexShader: `
      varying vec2 vUv;
      void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
    `,
    fragmentShader: `
      uniform sampler2D tDiffuse;
      uniform sampler2D tDepth;
      uniform vec2 uRes;
      uniform float uNear, uFar, uFocusDist, uFocusRange, uMaxBlurPx;
      varying vec2 vUv;

      float linearDepth(float z) {
        float ndc = z * 2.0 - 1.0;
        return (2.0 * uNear * uFar) / (uFar + uNear - ndc * (uFar - uNear));
      }

      void main() {
        float d = linearDepth(texture2D(tDepth, vUv).r);
        float coc = clamp((abs(d - uFocusDist) - uFocusRange) / max(uFocusDist * 0.85, 1.0), 0.0, 1.0);
        float rad = coc * uMaxBlurPx;
        vec2 px = rad / uRes;

        vec3 sum = texture2D(tDiffuse, vUv).rgb;
        if (rad > 0.2) {
          vec2 taps[12];
          taps[0] = vec2(-0.326, -0.406); taps[1] = vec2(-0.840, -0.074);
          taps[2] = vec2(-0.696,  0.457); taps[3] = vec2(-0.203,  0.621);
          taps[4] = vec2( 0.962, -0.195); taps[5] = vec2( 0.473, -0.480);
          taps[6] = vec2( 0.519,  0.767); taps[7] = vec2( 0.185, -0.893);
          taps[8] = vec2( 0.507,  0.064); taps[9] = vec2( 0.896,  0.412);
          taps[10] = vec2(-0.322, -0.933); taps[11] = vec2(-0.792, -0.598);
          for (int i = 0; i < 12; i++) {
            sum += texture2D(tDiffuse, vUv + taps[i] * px).rgb;
          }
          sum /= 13.0;
        }

        // Subtle warm edge vignette (<= 15%)
        vec2 c = vUv - 0.5;
        float vig = 1.0 - smoothstep(0.32, 0.78, length(c)) * 0.15;
        gl_FragColor = vec4(sum * vig, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  postScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), postMat));

  return {
    render(scene, camera, opts = {}) {
      postMat.uniforms.uNear.value = camera.near;
      postMat.uniforms.uFar.value = camera.far;
      if (opts.focusDist !== undefined) postMat.uniforms.uFocusDist.value = opts.focusDist;
      if (opts.focusRange !== undefined) postMat.uniforms.uFocusRange.value = opts.focusRange;
      if (opts.maxBlurPx !== undefined) postMat.uniforms.uMaxBlurPx.value = opts.maxBlurPx;

      renderer.setRenderTarget(rt);
      renderer.render(scene, camera);
      renderer.setRenderTarget(null);
      renderer.render(postScene, postCam);
    },
    dispose() {
      rt.dispose();
      depthTexture.dispose();
      postMat.dispose();
    },
  };
}

/**
 * Screen-space 2D Comic Impact FX Overlay (0% text — pure visual punch!).
 * Layers cleanly over the WebGL canvas on hitstop / snap / collision frames.
 */
export function drawComicImpactFX(ctx, w, h, fx = {}) {
  const sScale = w / 450;
  if (fx.flash > 0.01) {
    ctx.save();
    ctx.fillStyle = `rgba(255, 248, 210, ${fx.flash * 0.34})`;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }
  if (fx.speedLines > 0.01) {
    ctx.save();
    const cx = (fx.cx ?? 0.5) * w;
    const cy = (fx.cy ?? 0.52) * h;
    ctx.strokeStyle = `rgba(19, 0, 22, ${fx.speedLines * 0.5})`;
    for (let i = 0; i < 34; i++) {
      const ang = (i / 34) * Math.PI * 2 + (i % 3) * 0.03;
      const rIn = (lerp(195, 130, fx.speedLines) + (i % 4) * 18) * sScale;
      const rOut = 560 * sScale;
      ctx.lineWidth = (i % 3 === 0 ? 4.5 : 2.2) * sScale;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
      ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
      ctx.stroke();
    }
    ctx.restore();
  }
  if (fx.whipBlur > 0.01) {
    ctx.save();
    ctx.strokeStyle = `rgba(255, 252, 240, ${fx.whipBlur * 0.55})`;
    for (let i = 0; i < 18; i++) {
      const y = (70 + i * 42) * sScale;
      const len = (90 + (i % 4) * 65) * sScale;
      const x = ((i * 73) % 390) * sScale;
      ctx.lineWidth = (i % 2 === 0 ? 3.5 : 1.8) * sScale;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y);
      ctx.stroke();
    }
    ctx.restore();
  }
  if (fx.burst && fx.burst.p > 0 && fx.burst.p < 1) {
    const { x = 0.5, y = 0.5, p, color = "#FFE855", ringCol = "#FFFFFF", scale = 1 } = fx.burst;
    const alpha = 1 - Math.pow(p, 1.8);
    const k = scale * sScale;
    ctx.save();
    ctx.translate(x * w, y * h);
    ctx.strokeStyle = ringCol;
    ctx.globalAlpha = alpha * 0.9;
    ctx.lineWidth = (1 - p) * 9 * k;
    ctx.beginPath();
    ctx.arc(0, 0, (22 + p * 125) * k, 0, Math.PI * 2);
    ctx.stroke();

    if (p < 0.55) {
      const sp = p / 0.55;
      const sc = easeOutBack(sp, 1.4) * k * (1 - sp * 0.25);
      ctx.globalAlpha = 1 - sp * 0.85;
      ctx.fillStyle = color;
      ctx.strokeStyle = INK_STR;
      ctx.lineWidth = 4 * sScale;
      ctx.beginPath();
      const spikes = 10;
      for (let i = 0; i < spikes * 2; i++) {
        const ang = (i / (spikes * 2)) * Math.PI * 2;
        const r = (i % 2 === 0 ? 68 : 28) * sc;
        if (i === 0) ctx.moveTo(Math.cos(ang) * r, Math.sin(ang) * r);
        else ctx.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const ang = (i / 8) * Math.PI * 2 + 0.35;
      const d = (28 + p * 140) * k;
      ctx.globalAlpha = alpha;
      ctx.fillStyle = i % 2 === 0 ? color : "#FFFFFF";
      ctx.strokeStyle = INK_STR;
      ctx.lineWidth = 2.5 * sScale;
      ctx.beginPath();
      ctx.arc(Math.cos(ang) * d, Math.sin(ang) * d, (1 - p) * 10 * k, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }
}
