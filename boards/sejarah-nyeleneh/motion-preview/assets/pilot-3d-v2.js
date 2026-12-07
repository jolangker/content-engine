/**
 * Sejarah Nyeleneh v2 (Kronik Antah Barata) — Playable 25.0s Motion Preview Controller
 * Exercises:
 * - Painted-texture Nusantara 3D diorama (Candi Bentar, Pendopo, Village Houses, Bureaucracy Tower, Beringin, Palms)
 * - Upgraded volumetric 2D cutout characters (broad caricature officials + expressive chibi/storybook citizens)
 * - Continuous anticipation -> action -> overshoot -> settle kinematics (zero static loops)
 * - Snappy camera moves: Whip-Tilt + Crash-Zoom (Scene 1), Beat-Locked Snap Crane + Dutch-Tilt Slam (Scene 2)
 * - Hybrid 3D particle bursts + clean 0%-text 2D comic impact FX (hitstop flash, speed lines, starbursts)
 * - Deterministic explicit-time evaluation renderAt(t) for bit-identical HyperFrames seeking.
 */

import * as THREE from "./vendor/three.module.min.js";
import { createDynamicCharacter } from "./puppet-kit-v2.js";
import {
  clamp, lerp, smooth, easeOutExpo, easeOutBack, snapCurve,
  createToonGradientMap, createPaintedTextures, createSkyAndHorizon, createNusantaraGround,
  createCandiBentar, createPendopo, createBureaucracyTower, createVillageHouse,
  createBeringinTree, createCoconutPalm, createUmbulUmbul, createVolumetricCrowd,
  createSubtleDoFComposer, drawComicImpactFX, makeToonMaterial, addInkOutline, addBoxEdges,
} from "./toon-stage-v2.js";

const W = 1080;
const H = 1920;
const SCENE2_START = 11.82;

function setupLights(scene) {
  const hemi = new THREE.HemisphereLight(0xd9ecff, 0xc9b97b, 0.94);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff7e2, 1.35);
  sun.position.set(10, 18, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 2;
  sun.shadow.camera.far = 55;
  sun.shadow.camera.left = -16;
  sun.shadow.camera.right = 16;
  sun.shadow.camera.top = 16;
  sun.shadow.camera.bottom = -16;
  sun.shadow.normalBias = 0.02;
  sun.shadow.bias = -0.0006;
  scene.add(sun);
  return { hemi, sun };
}

function buildScene1(grad, tex) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#C9DFF0", 28, 72);
  const camera = new THREE.PerspectiveCamera(38, W / H, 0.25, 160);
  const { hemi, sun } = setupLights(scene);
  const sky = createSkyAndHorizon(THREE, grad, { hillColor: 0x92a854, encodeSrgb: false });
  scene.add(sky.group);

  const ground = createNusantaraGround(THREE, { mode: "countryside", grass: "#B5BE67", road: "#BC6626", seed: 101 });
  scene.add(ground.group);

  const gate = createCandiBentar(THREE, grad, tex, 3.5);
  gate.group.position.set(0, 0, -2.5);
  scene.add(gate.group);

  const pendopo = createPendopo(THREE, grad, tex, 5.4, 4.2);
  pendopo.position.set(3.4, 0, -11.8);
  pendopo.rotation.y = -0.22;
  scene.add(pendopo);

  const h1 = createVillageHouse(THREE, grad, tex, 1.0);
  h1.position.set(-4.5, 0, -9.8);
  h1.rotation.y = 0.28;
  scene.add(h1);

  const b1 = createBeringinTree(THREE, grad, { scale: 1.15 });
  b1.position.set(-4.9, 0, -4.5);
  scene.add(b1);
  const b2 = createBeringinTree(THREE, grad, { scale: 1.1 });
  b2.position.set(5.1, 0, -4.8);
  scene.add(b2);
  const p1 = createCoconutPalm(THREE, grad, 1.15, -0.25);
  p1.position.set(-3.4, 0, -12.8);
  scene.add(p1);
  const p2 = createCoconutPalm(THREE, grad, 1.05, 0.28);
  p2.position.set(1.8, 0, -14.8);
  scene.add(p2);

  const u1 = createUmbulUmbul(THREE, grad, 0xd43f30);
  u1.group.position.set(-3.5, 0, -1.6);
  scene.add(u1.group);
  const u2 = createUmbulUmbul(THREE, grad, 0xe5b53b);
  u2.group.position.set(3.5, 0, -1.6);
  scene.add(u2.group);

  // Ceremonial Red Ribbon
  const ribbonL = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.16, 0.06), makeToonMaterial(THREE, 0xd9342b, grad));
  ribbonL.position.set(-0.95, 1.35, -1.7);
  addBoxEdges(THREE, ribbonL);
  scene.add(ribbonL);
  const ribbonR = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.16, 0.06), makeToonMaterial(THREE, 0xd9342b, grad));
  ribbonR.position.set(0.95, 1.35, -1.7);
  addBoxEdges(THREE, ribbonR);
  scene.add(ribbonR);

  // Foreground wooden cart tilted in pothole
  const cart = new THREE.Group();
  const cBox = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.55, 0.88), makeToonMaterial(THREE, 0xb8763c, grad));
  cBox.position.y = 0.55;
  cBox.castShadow = true;
  addBoxEdges(THREE, cBox);
  cart.add(cBox);
  const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.14, 12), makeToonMaterial(THREE, 0x6e4120, grad));
  wh.rotation.x = Math.PI / 2;
  wh.position.set(0, 0.32, 0.48);
  addInkOutline(THREE, wh, 0.1);
  cart.add(wh);
  cart.position.set(0.7, -0.05, 4.4);
  cart.rotation.set(0, 0.18, -0.18);
  scene.add(cart);

  // 3D Confetti & Shockwave Dust (InstancedMesh for minimal draw calls!)
  const confCols = [0xe5b53b, 0xd9342b, 0xffffff, 0x568d4a];
  const confGeo = new THREE.BoxGeometry(0.18, 0.12, 0.04);
  const confMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const confettiMesh = new THREE.InstancedMesh(confGeo, confMat, 20);
  const confData = [];
  for (let i = 0; i < 20; i++) {
    confettiMesh.setColorAt(i, new THREE.Color(confCols[i % 4]));
    const ang = (i / 20) * Math.PI * 2;
    confData.push({ vx: Math.cos(ang) * (1.5 + (i % 3) * 0.65), vy: 2.8 + (i % 4) * 0.75, vz: Math.sin(ang) * 1.2 });
  }
  confettiMesh.instanceColor.needsUpdate = true;
  confettiMesh.frustumCulled = false;
  scene.add(confettiMesh);

  const dustGeo = new THREE.SphereGeometry(0.36, 8, 8);
  const dustMat = new THREE.MeshBasicMaterial({ color: 0xf7eed8 });
  const dustMesh = new THREE.InstancedMesh(dustGeo, dustMat, 8);
  dustMesh.frustumCulled = false;
  scene.add(dustMesh);

  // Dynamic upgraded Nusantara characters
  const raja = createDynamicCharacter(THREE, "raja", { heightM: 2.25 });
  raja.position.set(0, 0, -1.0);
  scene.add(raja);
  const rakyat = createDynamicCharacter(THREE, "rakyat", { heightM: 2.02, variant: 0 });
  rakyat.position.set(-1.38, 0, 4.15);
  scene.add(rakyat);
  const guards = [-1.75, 1.75].map((gx) => {
    const g = createDynamicCharacter(THREE, "patih", { heightM: 1.88 });
    g.position.set(gx, 0, -4.1);
    scene.add(g);
    return g;
  });

  const dummy = new THREE.Object3D();
  const dayShadow = new THREE.Color("#3E2A42");
  const sunShadow = new THREE.Color("#3B3468");
  const dayFog = new THREE.Color("#C9DFF0");
  const sunFog = new THREE.Color("#F5B882");

  return {
    scene,
    camera,
    update(t) {
      // Subtle warm shift right on bonk impact
      const warmTint = smooth(9.5, 10.6, t) * 0.45;
      sky.update(t, warmTint);
      ground.shadowMat.color.copy(dayShadow).lerp(sunShadow, warmTint);
      scene.fog.color.copy(dayFog).lerp(sunFog, warmTint);
      sun.position.set(lerp(10, 16, warmTint), lerp(18, 9, warmTint), lerp(12, 2, warmTint));
      hemi.intensity = lerp(0.94, 0.8, warmTint);

      u1.flag.rotation.y = Math.sin(t * 6.2) * 0.28;
      u2.flag.rotation.y = Math.sin(t * 6.2 + 1.2) * 0.28;

      // SNAPPY CAMERA CHOREOGRAPHY synced to audio cues:
      // 0.0-4.1s: Smooth brisk push toward ornate Candi Bentar & Raja strutting out
      // 4.15-6.2s ("tepat di atas jalan berlubang"): Snap tilt-down/pull showing muddy pothole & cart!
      // 6.25-8.35s ("Baru saja pita digunting"): Snap push back to Raja snipping ribbon!
      // 8.40-9.15s ("ornamen gerbangnya"): WHIP-TILT UP to wobbling crimson crest!
      // 9.15-9.62s: Snap back down -> 9.62s ("menghantam mahkota raja"): CRASH-ZOOM + recoil shake!
      let camX = Math.sin(t * 0.65) * 0.22;
      let camY = 3.7;
      let camZ = 18.4;
      let lookY = 2.75;
      let lookZ = -2.6;
      let roll = 0;

      const pIntro = smooth(0, 3.8, t);
      camZ = lerp(18.8, 15.2, pIntro);
      camY = lerp(3.8, 3.05, pIntro);
      lookY = lerp(2.85, 2.35, pIntro);

      // Pothole reveal snap (4.12 -> 6.15s)
      const potReveal = snapCurve(4.12, 4.45, t) - snapCurve(6.05, 6.42, t);
      camZ += potReveal * 1.4;
      camY += potReveal * 0.65;
      lookY -= potReveal * 1.25;
      lookZ += potReveal * 4.5;

      // Whip-tilt UP to wobbling gate crest (8.38 -> 9.25s)
      const whipUp = snapCurve(8.38, 8.68, t) - snapCurve(9.05, 9.35, t);
      lookY += whipUp * 2.55;
      camZ -= whipUp * 2.4;

      // CRASH-ZOOM on BONK at 9.62s!
      if (t >= 9.62) {
        const cr = easeOutExpo((t - 9.62) / 0.24);
        camZ = lerp(15.2, 10.1, cr) + smooth(10.6, 11.8, t) * 1.6;
        camY = lerp(3.05, 2.35, cr);
        lookY = lerp(2.35, 1.85, cr);
        lookZ = lerp(-2.6, -1.4, cr);
        if (t < 10.22) {
          const dec = 1 - (t - 9.62) / 0.6;
          camX += Math.sin(t * 95) * 0.36 * dec;
          camY += Math.cos(t * 82) * 0.24 * dec;
          roll = Math.sin(t * 65) * 0.068 * dec;
        }
      }

      camera.position.set(camX, camY, camZ);
      camera.lookAt(0, lookY, lookZ);
      camera.rotation.z += roll;

      // DYNAMIC RAJA CHOREOGRAPHY
      const strutP = smooth(0.0, 2.2, t);
      const stride = t < 2.2 ? Math.sin(t * 11) : 0;
      raja.position.z = lerp(-3.0, -1.0, strutP);
      raja.position.y = t < 2.2 ? Math.abs(stride) * 0.15 : 0;

      let rSqX = 1, rSqY = 1, rLean = 0, rExpr = "smug", hatPop = 0, hatSpin = 0;
      let lArm = 0.55, rArm = -0.65, snipP = 0;
      if (t < 2.2) {
        rLean = 0.08; lArm = 0.65 * stride; rArm = -0.65 * stride;
      } else if (t < 6.4) {
        // Puffs chest smugly waving toward the gate
        rExpr = "smug"; rArm = -1.25 + Math.sin(t * 4) * 0.16; lArm = 0.7;
        rSqY = 1.03 + Math.sin(t * 5) * 0.02; rSqX = 1 / rSqY;
      } else if (t < 7.15) {
        // Anticipation lean back lifting giant golden scissors!
        const ant = smooth(6.4, 7.08, t);
        rLean = -0.14 * ant; rSqX = 1 + 0.07 * ant; rSqY = 1 - 0.07 * ant;
        rArm = lerp(-1.2, -1.85, ant); rExpr = "smug";
      } else if (t < 9.22) {
        // SNAP SNIP + smug victory pose!
        const sn = easeOutBack((t - 7.15) / 0.25);
        rArm = lerp(-1.85, -0.95, clamp(sn, 0, 1.2));
        snipP = clamp((t - 7.12) / 0.1, 0, 1);
        rExpr = "laugh"; rSqY = 1.05 + Math.sin(t * 8) * 0.03; rSqX = 1 / rSqY;
      } else if (t < 9.62) {
        // Eyes dart UP right before impact!
        rExpr = "lookUp"; rLean = -0.07; rArm = -1.95; lArm = 1.95;
      } else {
        // MASSIVE SQUASH & REBOUND + CROWN SPINNING INTO THE AIR!
        const dt = t - 9.62;
        const sq = Math.exp(-dt * 7.2) * Math.cos(dt * 24);
        rSqY = 1 - 0.34 * Math.max(0, sq) + 0.12 * Math.max(0, -sq);
        rSqX = 1 / rSqY;
        rExpr = "shocked";
        rLean = Math.sin(dt * 12) * 0.14 * Math.exp(-dt * 1.1);
        lArm = 2.4 + Math.sin(dt * 18) * 0.28; rArm = -2.4 - Math.sin(dt * 18) * 0.28;
        const hp = clamp(dt / 1.35, 0, 1);
        hatPop = -Math.sin(hp * Math.PI) * 195;
        hatSpin = dt * 6.8;
      }
      raja.updatePose({
        expr: rExpr, sqX: rSqX, sqY: rSqY, lean: rLean, headTilt: rLean * 0.55,
        lArmAng: lArm, rArmAng: rArm, lLegAng: stride * 0.45, rLegAng: -stride * 0.45,
        hatPopY: hatPop, hatSpin, capeWave: Math.sin(t * 7.5),
        prop: t >= 5.8 && t < 9.62 ? "scissors" : null, propState: snipP,
      });

      // Rakyat tilts cart subtly, then bursts out laughing after Raja gets bonked!
      const laugh = t >= 9.85;
      cart.rotation.z = -0.18 - smooth(4.2, 5.2, t) * 0.08 + Math.sin(t * 4) * 0.015;
      rakyat.updatePose({
        expr: laugh ? "laugh" : "deadpan",
        lean: laugh ? -0.14 + Math.sin(t * 16) * 0.06 : 0,
        lArmAng: laugh ? 1.85 : 0.45, rArmAng: laugh ? -1.85 : -0.45,
        sqY: laugh ? 1 + Math.sin(t * 18) * 0.05 : 1,
        sqX: laugh ? 1 - Math.sin(t * 18) * 0.04 : 1,
      });
      guards.forEach((g, idx) => {
        const gHop = t >= 7.15 && t < 9.62 ? Math.abs(Math.sin(t * 9 + idx)) * 0.24 : 0;
        g.position.y = gHop;
        g.updatePose({
          expr: t >= 9.65 ? "shocked" : t >= 7.15 ? "laugh" : "deadpan",
          lArmAng: t >= 7.15 ? 2.2 : 0.5, rArmAng: t >= 7.15 ? -2.2 : -0.5,
          hatPopY: t >= 9.65 ? -Math.sin(clamp((t - 9.65) / 0.7, 0, 1) * Math.PI) * 80 : 0,
        });
      });

      // Ribbon snap at 7.15s + 3D confetti burst!
      if (t >= 7.15) {
        const dr = easeOutExpo((t - 7.15) / 0.42);
        ribbonL.position.set(-1.15, 1.35 - dr * 0.85, -1.7); ribbonL.rotation.z = -dr * 0.72;
        ribbonR.position.set(1.15, 1.35 - dr * 0.85, -1.7); ribbonR.rotation.z = dr * 0.72;
      } else {
        ribbonL.position.set(-0.95, 1.35, -1.7); ribbonL.rotation.z = 0;
        ribbonR.position.set(0.95, 1.35, -1.7); ribbonR.rotation.z = 0;
      }
      const ct = t - 7.15;
      for (let i = 0; i < 20; i++) {
        if (ct > 0 && ct < 1.85) {
          const c = confData[i];
          dummy.position.set(c.vx * ct, 1.55 + c.vy * ct - 4.0 * ct * ct, -1.5 + c.vz * ct);
          dummy.rotation.set(ct * 9 + i, ct * 7, ct * 5);
          dummy.scale.setScalar(1);
        } else {
          dummy.position.set(0, -50, 0); dummy.scale.setScalar(0.001);
        }
        dummy.updateMatrix(); confettiMesh.setMatrixAt(i, dummy.matrix);
      }
      confettiMesh.instanceMatrix.needsUpdate = true;

      // Gate crest wobbles (8.3..9.12s) -> drops fast -> bonks at 9.62s!
      if (t < 9.12) {
        const wob = t > 8.25 ? Math.sin(t * 46) * 0.24 : 0;
        gate.crest.position.set(wob * 0.25, 4.68, 0.42);
        gate.crest.rotation.set(0, 0, wob);
      } else if (t < 9.62) {
        const f = (t - 9.12) / 0.5;
        gate.crest.position.set(0, lerp(4.68, 2.25, f * f), lerp(0.42, 1.5, f));
        gate.crest.rotation.z = f * 5.2;
      } else {
        const b = clamp((t - 9.62) / 0.75, 0, 1);
        gate.crest.position.set(lerp(0, 2.0, b), 2.25 + Math.sin(b * Math.PI) * 1.4 - b * 2.0, 1.5 + b * 0.8);
        gate.crest.rotation.z = 5.2 + b * 7.0;
      }

      // 3D Shockwave Dust Puffs on Bonk (9.62s)
      const dp = (t - 9.62) / 0.82;
      for (let i = 0; i < 8; i++) {
        if (dp > 0 && dp < 1) {
          const ang = (i / 8) * Math.PI * 2;
          const r = 0.45 + easeOutExpo(dp) * 2.55;
          dummy.position.set(Math.cos(ang) * r, 0.26 + dp * 0.4, -1.0 + Math.sin(ang) * r * 0.6);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.setScalar((1 - dp) * 1.35);
        } else {
          dummy.position.set(0, -50, 0); dummy.scale.setScalar(0.001);
        }
        dummy.updateMatrix(); dustMesh.setMatrixAt(i, dummy.matrix);
      }
      dustMesh.instanceMatrix.needsUpdate = true;

      const bonkP = (t - 9.62) / 0.58;
      const snipP2 = (t - 7.15) / 0.42;
      return {
        focusDist: Math.max(8, camZ - 1.2),
        focusRange: 6.5,
        fx: {
          flash: (t >= 9.62 && t < 9.74) ? 1.0 : (t >= 7.15 && t < 7.24) ? 0.55 : 0,
          speedLines: (t >= 9.62 && t < 10.45) ? (1 - (t - 9.62) / 0.83) : 0,
          whipBlur: (t > 8.42 && t < 8.64) ? 0.72 : 0,
          burst: (bonkP > 0 && bonkP < 1)
            ? { x: 0.5, y: 0.44, p: bonkP, color: "#FFE855", ringCol: "#FFFFFF", scale: 1.15 }
            : (snipP2 > 0 && snipP2 < 1)
              ? { x: 0.52, y: 0.53, p: snipP2, color: "#FF6B57", ringCol: "#FFE855", scale: 0.78 }
              : null,
        },
      };
    },
  };
}

function buildScene2(grad, tex) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog("#BFE0F5", 30, 76);
  const camera = new THREE.PerspectiveCamera(38, W / H, 0.25, 160);
  const { hemi, sun } = setupLights(scene);
  const sky = createSkyAndHorizon(THREE, grad, { hillColor: 0x628f4b, encodeSrgb: false });
  scene.add(sky.group);

  const ground = createNusantaraGround(THREE, { mode: "plaza", grass: "#6C9A52", road: "#5A5F6B", seed: 202 });
  scene.add(ground.group);

  const tower = createBureaucracyTower(THREE, grad, tex);
  tower.position.set(0, 0, -7.8);
  scene.add(tower);

  [
    [-6.8, -5.5, 1.0, 0.2],
    [6.8, -5.2, 1.0, -0.2],
    [-6.8, 1.2, 0.92, 0.12],
    [6.8, 1.4, 0.92, -0.12],
  ].forEach(([x, z, sc, ry]) => {
    const h = createVillageHouse(THREE, grad, tex, sc);
    h.position.set(x, 0, z);
    h.rotation.y = ry;
    scene.add(h);
  });

  [
    [-4.7, -2.4, 1.0],
    [4.7, -2.4, 1.0],
    [-4.8, 5.4, 1.1],
    [4.8, 5.4, 1.1],
  ].forEach(([x, z, sc]) => {
    const b = createBeringinTree(THREE, grad, { scale: sc, leafCol: 0x4f7e44, hiCol: 0x76a452 });
    b.position.set(x, 0, z);
    scene.add(b);
  });

  // 3 Waves of Red-Ribbon Decree Paper Towers (synced to 15.55s, 16.35s, 17.15s!)
  const paperMat = makeToonMaterial(THREE, 0xffffff, grad, { map: tex.papers });
  const stacks = [];
  for (let i = 0; i < 9; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    const sx = (col - 1) * 1.45;
    const sz = -2.4 + row * 0.9;
    const h = 1.65 + ((i * 5) % 3) * 0.55;
    const st = new THREE.Mesh(new THREE.BoxGeometry(0.88, h, 0.65), paperMat);
    st.position.set(sx, 0, sz);
    st.castShadow = true;
    addBoxEdges(THREE, st);
    scene.add(st);
    stacks.push({ mesh: st, baseH: h, trigger: 15.55 + row * 0.8 });
  }

  // Exploding 3D Paper Sheets (InstancedMesh = 1 draw call!)
  const sheetGeo = new THREE.BoxGeometry(0.32, 0.02, 0.42);
  const sheetMat = new THREE.MeshBasicMaterial({ color: 0xfff8e6 });
  const sheetMesh = new THREE.InstancedMesh(sheetGeo, sheetMat, 24);
  sheetMesh.frustumCulled = false;
  const sheetData = [];
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    sheetData.push({
      vx: Math.cos(a) * (1.5 + (i % 3) * 0.75),
      vy: 3.1 + (i % 4) * 0.85,
      vz: Math.sin(a) * 1.4,
      driftX: ((i % 7) - 3) * 1.15,
      driftY: 3.5 + (i % 5) * 0.9,
      driftZ: -3 + (i % 4) * 1.4,
    });
  }
  scene.add(sheetMesh);

  // Broad-shouldered Caricature Patih + Foreground Reactive Citizens + Instanced Queue Crowd
  const patih = createDynamicCharacter(THREE, "patih", { heightM: 2.35 });
  patih.position.set(0, 0, 0.2);
  scene.add(patih);
  const front1 = createDynamicCharacter(THREE, "rakyat", { heightM: 2.0, variant: 0 });
  front1.position.set(-1.35, 0, 3.2);
  scene.add(front1);
  const front2 = createDynamicCharacter(THREE, "rakyat", { heightM: 1.95, variant: 1 });
  front2.position.set(1.4, 0, 3.5);
  scene.add(front2);

  const COUNT = 32;
  const crowd = createVolumetricCrowd(THREE, COUNT, "rakyat", { width: 1.5, height: 1.88 });
  const cPos = [];
  for (let i = 0; i < COUNT; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    cPos.push([(col - 1.5) * 1.25 + Math.sin(row) * 0.4, 5.2 + row * 1.2, i * 0.7]);
  }
  scene.add(crowd);

  const dummy = new THREE.Object3D();
  const dayShadow = new THREE.Color("#3E2A42");
  const sunShadow = new THREE.Color("#3B3468");
  const dayFog = new THREE.Color("#BFE0F5");
  const sunFog = new THREE.Color("#F2B17A");

  return {
    scene,
    camera,
    update(t) {
      // Smooth apricot sunset cross-dissolve at 18.80 -> 19.50s!
      const sunset = smooth(18.8, 19.5, t);
      sky.update(t, sunset);
      ground.shadowMat.color.copy(dayShadow).lerp(sunShadow, sunset);
      scene.fog.color.copy(dayFog).lerp(sunFog, sunset);
      sun.position.set(lerp(12, 18, sunset), lerp(19, 6.2, sunset), lerp(10, -12, sunset));
      hemi.intensity = lerp(0.94, 0.72, sunset);

      // BEAT-LOCKED SNAP CAMERA + DUTCH-TILT SLAM + SYMMETRICAL SUNSET CRANE PULL-BACK!
      const s1 = snapCurve(12.0, 12.65, t);
      const s2 = snapCurve(13.45, 13.85, t);
      const slamZ = easeOutExpo((t - 14.62) / 0.22);
      const wavePull = smooth(15.5, 18.0, t) * 2.8;
      const finalePull = smooth(18.8, 24.9, t);

      let camX = 0;
      let camY = lerp(11.4, 6.2, s1);
      let camZ = lerp(20.4, 14.4, s1);
      let lookY = lerp(0.8, 1.9, s1);
      let lookZ = lerp(3.4, -0.5, s1);
      let roll = 0;

      camY = lerp(camY, 3.55, s2);
      camZ = lerp(camZ, 10.8, s2);
      lookY = lerp(lookY, 2.2, s2);
      lookZ = lerp(lookZ, -1.8, s2);

      if (t >= 14.62) {
        camZ = lerp(camZ, 8.8, slamZ) + wavePull + finalePull * 6.4;
        camY = lerp(camY, 3.0, slamZ) + wavePull * 0.35 + finalePull * 2.2;
        lookY = lerp(lookY, 2.05, slamZ) + finalePull * 0.85;
        lookZ = lerp(lookZ, -1.8, slamZ) - finalePull * 1.4;
        if (t < 15.22) {
          const dec = 1 - (t - 14.62) / 0.6;
          camX += Math.sin(t * 92) * 0.34 * dec;
          camY += Math.cos(t * 78) * 0.25 * dec;
          roll = 0.085 * dec * (t < 14.82 ? 1 : Math.cos((t - 14.82) * 40));
        }
      }
      camera.position.set(camX, camY, camZ);
      camera.lookAt(0, lookY, lookZ);
      camera.rotation.z += roll;

      // DYNAMIC PATIH STAMP SLAM CHOREOGRAPHY
      let pSqX = 1, pSqY = 1, pLean = 0, pArm = -0.8, pExpr = "smug", pPropState = 0;
      if (t < 13.45) {
        pArm = -0.8 + Math.sin(t * 6) * 0.16;
      } else if (t < 14.5) {
        const wu = smooth(13.45, 14.42, t);
        pLean = -0.22 * wu; pSqY = 1 + 0.18 * wu; pSqX = 1 - 0.12 * wu;
        pArm = lerp(-0.8, -2.85, wu); pExpr = "smug";
      } else if (t < 14.62) {
        const sl = (t - 14.5) / 0.12;
        pLean = lerp(-0.22, 0.28, sl); pArm = lerp(-2.85, -0.35, sl); pPropState = sl;
      } else {
        const dt = t - 14.62;
        const sq = Math.exp(-dt * 8) * Math.cos(dt * 28);
        pSqY = 1 - 0.32 * Math.max(0, sq); pSqX = 1 / pSqY;
        pLean = lerp(0.28, 0.04, clamp(dt / 0.55, 0, 1));
        pArm = -0.45 + Math.sin(t * 3.5) * 0.06;
        pExpr = t < 18.8 ? "laugh" : "smug";
        pPropState = 1;
      }
      patih.updatePose({
        expr: pExpr, sqX: pSqX, sqY: pSqY, lean: pLean, headTilt: pLean * 0.5,
        lArmAng: t > 13.5 && t < 14.65 ? 1.65 : 0.65, rArmAng: pArm,
        prop: "stamp", propState: pPropState, capeWave: Math.sin(t * 7.5),
      });

      // 3 Waves of Decree Paper Towers erupting with spring overshoot!
      stacks.forEach((s) => {
        const scY = t < s.trigger ? 0.25 : lerp(0.25, 1.36, easeOutBack((t - s.trigger) / 0.38, 2.2));
        s.mesh.scale.y = scY;
        s.mesh.position.y = s.baseH * scY * 0.5;
      });

      // Flying 3D Papers on Slam -> Peaceful drifting decree sheets during Sunset Ironic Button!
      const pt = t - 14.62;
      for (let i = 0; i < 24; i++) {
        const sh = sheetData[i];
        if (pt > 0 && pt < 2.6) {
          dummy.position.set(sh.vx * pt, 1.2 + sh.vy * pt - 2.1 * pt * pt, 0.2 + sh.vz * pt);
          dummy.rotation.set(pt * 6 + i, pt * 8, pt * 5);
          dummy.scale.setScalar(1);
        } else if (t >= 18.8) {
          const ft = t - 18.8;
          const yLoop = 5.4 - ((ft * 0.48 + i * 0.37) % 4.8);
          dummy.position.set(sh.driftX + Math.sin(ft * 2.1 + i) * 0.65, yLoop, sh.driftZ);
          dummy.rotation.set(ft * 1.4 + i, ft * 1.8, Math.sin(ft * 2 + i) * 0.6);
          dummy.scale.setScalar(i % 2 === 0 ? 0.9 : 0.001);
        } else {
          dummy.position.set(0, -50, 0); dummy.scale.setScalar(0.001);
        }
        dummy.updateMatrix(); sheetMesh.setMatrixAt(i, dummy.matrix);
      }
      sheetMesh.instanceMatrix.needsUpdate = true;

      // Foreground citizens knocked back on slam, then slumped deadpan at sunset
      [front1, front2].forEach((rk, idx) => {
        const dt = t - 14.66;
        if (dt > 0 && dt < 1.2) {
          const hop = Math.sin(clamp(dt / 0.6, 0, 1) * Math.PI);
          rk.position.y = hop * 0.78;
          rk.updatePose({
            expr: "panic", lean: (idx === 0 ? -0.18 : 0.18) * hop,
            lArmAng: 2.4, rArmAng: -2.4, lLegAng: 0.4 * hop, rLegAng: -0.4 * hop,
            hatPopY: -hop * 125, hatSpin: (idx === 0 ? -1 : 1) * hop * 0.85,
          });
        } else {
          const shuf = Math.sin(t * 5.2 + idx);
          rk.position.y = Math.abs(shuf) * 0.05;
          rk.updatePose({
            expr: t >= 15.8 ? "deadpan" : "deadpan",
            lean: t >= 18.8 ? (idx === 0 ? -0.05 : 0.05) : 0,
            lArmAng: 0.48 + shuf * 0.12, rArmAng: -0.48 - shuf * 0.12,
          });
        }
      });

      // InstancedMesh crowd continuously alive
      const tiltX = lerp(-0.36, -0.08, s2);
      for (let i = 0; i < COUNT; i++) {
        const [bx, bz, ph] = cPos[i];
        dummy.position.set(bx, Math.abs(Math.sin(t * 4.5 + ph)) * 0.09, bz);
        dummy.rotation.set(tiltX, 0, Math.sin(t * 3.5 + ph) * 0.055);
        dummy.scale.setScalar(1);
        dummy.updateMatrix(); crowd.setMatrixAt(i, dummy.matrix);
      }
      crowd.instanceMatrix.needsUpdate = true;

      const slamP = (t - 14.62) / 0.58;
      return {
        focusDist: Math.max(8, camZ - 1.5),
        focusRange: 7.2,
        fx: {
          flash: (t >= 14.62 && t < 14.74) ? 0.95 : 0,
          speedLines: (t >= 14.62 && t < 15.42) ? (1 - (t - 14.62) / 0.8) : 0,
          whipBlur: (t >= 11.82 && t < 12.02) ? 0.65 : 0,
          burst: (slamP > 0 && slamP < 1)
            ? { x: 0.5, y: 0.55, p: slamP, color: "#FF5244", ringCol: "#FFE855", scale: 1.2 }
            : null,
        },
      };
    },
  };
}

export async function createPilotV2Controller({ glCanvas, fxCanvas }) {
  const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.info.autoReset = false;

  const grad = createToonGradientMap(THREE);
  const tex = createPaintedTextures(THREE);
  const dof = createSubtleDoFComposer(THREE, renderer, W, H);
  const fxCtx = fxCanvas.getContext("2d");

  const scene1 = buildScene1(grad, tex);
  const scene2 = buildScene2(grad, tex);

  // Pre-compile both scenes synchronously so first seek has zero lazy shader stutter
  scene1.update(0);
  renderer.compile(scene1.scene, scene1.camera);
  scene2.update(SCENE2_START);
  renderer.compile(scene2.scene, scene2.camera);

  let maxCalls = 0;
  let maxTris = 0;
  let lastCalls = 0;
  let lastTris = 0;

  return {
    renderAt(rawT) {
      const t = clamp(Number(rawT) || 0, 0, 25.0);
      const active = t < SCENE2_START ? scene1 : scene2;
      const state = active.update(t);

      renderer.info.reset();
      dof.render(active.scene, active.camera, {
        focusDist: state.focusDist,
        focusRange: state.focusRange,
        maxBlurPx: 3.6,
      });
      lastCalls = renderer.info.render.calls;
      lastTris = renderer.info.render.triangles;
      maxCalls = Math.max(maxCalls, lastCalls);
      maxTris = Math.max(maxTris, lastTris);

      fxCtx.clearRect(0, 0, W, H);
      if (state.fx) drawComicImpactFX(fxCtx, W, H, state.fx);
    },
    getPerfStats() {
      return { lastCalls, lastTris, maxCalls, maxTris };
    },
  };
}
