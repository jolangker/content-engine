/**
 * Sejarah Nyeleneh — Playable 24.5s 2.5D-in-3D Motion Preview Controller (pilot-3d.js)
 * Illustrative topic: War of the Bucket (1325) — synced frame-accurately to audio_meta.json.
 * Zero on-screen text (clean cinema frame). 100% deterministic renderAt(t).
 */

import * as THREE from "./vendor/three.module.min.js";
import { PALETTE, createPuppetPlane } from "./puppet-kit.js";
import {
  createToonGradientMap,
  makeToonMaterial,
  addInkOutline,
  createDioramaGround,
  createSkyAndClouds,
  createToonTree,
  createMedievalTower,
  createFenceRow,
  createWheatField,
  create3DWoodenBucket,
  createMarblePlinth,
  createInstancedSoldierCrowd,
  createToonDoFStage,
  createTwoMoodLighting,
  mulberry32,
} from "./toon-stage.js";

function clamp01(v) { return Math.max(0, Math.min(1, v)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function easeOutCubic(t) { t = clamp01(t); return 1 - Math.pow(1 - t, 3); }
function easeInOutQuad(t) { t = clamp01(t); return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

export async function createPilotController({ canvas }) {
  const W = 1080;
  const H = 1920;

  const stage = createToonDoFStage(THREE, canvas, W, H);
  const gradMap = createToonGradientMap(THREE, [152, 224, 255]);
  const dummy = new THREE.Object3D();

  // =========================================================================
  // SCENE 1 (0.00 - 8.00s): Daylight Road Hook + Bucket Thief + Shocked Snap
  // =========================================================================
  function buildScene1() {
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(36, W / H, 0.25, 150);
    const ground = createDioramaGround(THREE, { roadCurve: "curve-s", seed: 101 });
    // Rotate ground slightly so terracotta road crosses diagonally with straw grass visible both sides
    ground.group.rotation.y = 0.72;
    scene.add(ground.group);

    const sky = createSkyAndClouds(THREE);
    scene.add(sky.skyMesh);
    scene.add(sky.cloudsGroup);

    const lights = createTwoMoodLighting(THREE, scene, ground.shadowMat);
    lights.setMood(0);

    // Golden wheat fields flanking the distant horizon (matches reference wheat band!)
    const wheatBack = createWheatField(THREE, gradMap, { width: 46, depth: 8, height: 1.05 });
    wheatBack.position.set(0, 0, -10.5);
    scene.add(wheatBack);

    // Wooden fence along road border
    const fenceBack = createFenceRow(THREE, gradMap, { count: 14, spacing: 1.8, height: 1.02 });
    fenceBack.position.set(0, 0, -5.8);
    scene.add(fenceBack);

    // Distant Modena tower & cel-shaded trees (softened by Z-buffer DoF!)
    const tower = createMedievalTower(THREE, gradMap, { height: 6.8, width: 2.1 });
    tower.position.set(2.5, 0, -19.5);
    scene.add(tower);

    [
      [-3.8, -11.5, 1.28],
      [4.9, -13.0, 1.38],
      [-7.8, -18.5, 1.5],
      [-0.4, -22.5, 1.4],
    ].forEach(([tx, tz, ts]) => {
      const tree = createToonTree(THREE, gradMap, { scale: ts });
      tree.group.position.set(tx, 0, tz);
      scene.add(tree.group);
    });

    // Subtle foreground grass tufts near lens (near-field DoF cue)
    const fgMat = makeToonMaterial(THREE, 0x9aa348, gradMap);
    const fgGroup = new THREE.Group();
    [[-1.6, 7.6, 0.34], [1.7, 7.8, 0.30], [-1.15, 8.1, 0.22]].forEach(([fx, fz, fr]) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(fr, 10, 8), fgMat);
      m.position.set(fx, fr * 0.55, fz);
      addInkOutline(THREE, m, 0.08);
      fgGroup.add(m);
    });
    scene.add(fgGroup);

    // Two Bologna Guards tightly framed inside 9:16 portrait safe area!
    const guardL = createPuppetPlane(THREE, { width: 1.72, height: 2.15 });
    guardL.mesh.position.set(-1.12, 0, 0.3);
    scene.add(guardL.mesh);

    const guardR = createPuppetPlane(THREE, { width: 1.74, height: 2.18 });
    guardR.mesh.position.set(1.12, 0, 0.45);
    scene.add(guardR.mesh);

    // Cheeky Modena Thief sprinting across the visible open center gap hugging the wooden bucket
    const thief = createPuppetPlane(THREE, { width: 1.65, height: 2.06 });
    thief.mesh.position.set(3.8, 0, -1.7);
    scene.add(thief.mesh);

    // Flying cartoon dust puffs trailing the sprinting thief
    const dustMat = makeToonMaterial(THREE, 0xe8d0a9, gradMap);
    const dustPuffs = [];
    for (let i = 0; i < 6; i++) {
      const pm = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), dustMat);
      addInkOutline(THREE, pm, 0.08);
      scene.add(pm);
      dustPuffs.push(pm);
    }

    // Oversized hero 3D wooden bucket dropping into punchline close-up at 5.80s!
    const heroBucket = create3DWoodenBucket(THREE, gradMap, 1.15);
    heroBucket.position.set(0, -10, 1.55);
    scene.add(heroBucket);

    return {
      scene, cam, sky,
      renderAt(t) {
        sky.update(t, 0);
        const punchCut = t >= 5.80;

        if (!punchCut) {
          // 0.00 - 5.80s: Wide daylight road hook — full body + generous 32% top sky!
          const p = clamp01(t / 5.80);
          const camX = lerp(0.32, -0.32, easeInOutQuad(p));
          const camZ = lerp(11.6, 10.2, easeInOutQuad(p));
          cam.position.set(camX, 2.05 + Math.sin(t * 1.4) * 0.04, camZ);
          cam.lookAt(camX * 0.18, 1.48, -1.0);

          // Thief crosses cleanly through the center gap between the two guards (visible at t=1.0..3.6s!)
          const runP = clamp01((t - 0.15) / 4.2);
          const thiefX = lerp(3.4, -4.4, runP);
          thief.mesh.visible = true;
          thief.mesh.position.set(thiefX, 0, -1.75);
          thief.update({
            t, tunic: PALETTE.uniformCobalt, helmetStyle: "kettle", helmetColor: "#7E8999",
            expr: "smug", facing: -1, stridePhase: t * 14.5, armPose: "carry-bucket",
          });
          thief.faceCameraY(cam);

          // Dust puffs trailing thief
          dustPuffs.forEach((pm, idx) => {
            const lag = (t * 2.5 + idx * 0.24) % 1.0;
            const visible = runP > 0.03 && runP < 0.96;
            pm.visible = visible;
            if (visible) {
              pm.position.set(thiefX + 0.65 + lag * 1.9, 0.22 + lag * 0.45, -1.7 + (idx % 2) * 0.22);
              const sc = Math.sin(lag * Math.PI) * 1.05;
              pm.scale.setScalar(Math.max(0.01, sc));
            }
          });

          // Guards look deadpan, then stern as thief streaks past center
          const passed = t > 2.3;
          guardL.mesh.position.set(-1.12, 0, 0.3);
          guardR.mesh.position.set(1.12, 0, 0.45);
          guardL.update({
            t, tunic: PALETTE.uniformCrimson, helmetStyle: "kettle", helmetColor: "#6B7482",
            expr: passed ? "stern" : "deadpan", facing: passed ? -1 : 1, armPose: "spear",
          });
          guardR.update({
            t, tunic: PALETTE.uniformCrimson, helmetStyle: "plume", helmetColor: "#636C7A",
            expr: passed ? "stern" : "deadpan", facing: -1, armPose: "spear", mustache: true,
          });
          guardL.faceCameraY(cam);
          guardR.faceCameraY(cam);

          heroBucket.visible = false;
          fgGroup.visible = true;

          stage.render(scene, cam, {
            focusDist: camZ - 0.2,
            focusRange: 5.2,
            maxBlurPx: 4.5,
            vignette: 0.14,
          });
        } else {
          // 5.80 - 8.00s: Punchline cut ("cuma gara-gara satu ember kayu") — BOTH guards 100% unclipped!
          const bt = t - 5.80;
          const jolt = Math.exp(-bt * 12) * Math.sin(bt * 42) * 0.08;
          const camZ = lerp(9.4, 8.6, easeOutCubic(clamp01(bt / 2.0)));
          cam.position.set(jolt, 1.82 + Math.abs(jolt) * 0.3, camZ);
          cam.lookAt(0, 1.42, 0.3);

          thief.mesh.visible = false;
          dustPuffs.forEach((pm) => { pm.visible = false; });
          fgGroup.visible = false;

          // Pull guards closer inward so both full figures + spears sit comfortably inside 9:16 frame
          guardL.mesh.position.set(-0.92, 0, 0.15);
          guardR.mesh.position.set(0.92, 0, 0.15);
          guardL.update({
            t, tunic: PALETTE.uniformCrimson, helmetStyle: "kettle", helmetColor: "#6B7482",
            expr: "shocked", facing: 1, armPose: "spear", sweat: true,
          });
          guardR.update({
            t, tunic: PALETTE.uniformCrimson, helmetStyle: "plume", helmetColor: "#636C7A",
            expr: "shocked", facing: -1, armPose: "spear", sweat: true, mustache: true,
          });
          guardL.faceCameraY(cam);
          guardR.faceCameraY(cam);

          // Hero 3D wooden bucket drops/pops cleanly in foreground center between both stunned knights!
          heroBucket.visible = true;
          const popP = clamp01(bt / 0.30);
          const bounceY = lerp(2.6, 0.0, easeOutCubic(popP)) + Math.abs(Math.sin(bt * 5.2)) * 0.08 * Math.exp(-bt * 1.4);
          heroBucket.position.set(0, bounceY, 2.25);
          heroBucket.rotation.y = bt * 1.45;

          stage.render(scene, cam, {
            focusDist: camZ - 0.5,
            focusRange: 4.5,
            maxBlurPx: 5.0,
            vignette: 0.15,
          });
        }
      },
    };
  }

  // =========================================================================
  // SCENE 2 (8.00 - 15.05s): Overhead Tactical Crowd -> Narrow Hill Bottleneck
  // =========================================================================
  function buildScene2() {
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(38, W / H, 0.25, 160);
    const ground = createDioramaGround(THREE, { roadCurve: "curve-s", seed: 202 });
    scene.add(ground.group);

    const sky = createSkyAndClouds(THREE);
    scene.add(sky.skyMesh);
    scene.add(sky.cloudsGroup);

    const lights = createTwoMoodLighting(THREE, scene, ground.shadowMat);
    lights.setMood(0);

    // Narrow rocky hill pass boulders creating the physical bottleneck at z = -4.8!
    const rockMat = makeToonMaterial(THREE, 0x9b927f, gradMap);
    [
      [-3.5, -5.2, 2.0, 2.0, 2.2],
      [-5.3, -5.8, 2.7, 2.8, 2.5],
      [3.5, -5.0, 2.1, 2.1, 2.2],
      [5.4, -5.6, 2.8, 2.9, 2.5],
    ].forEach(([rx, rz, sx, sy, sz]) => {
      const m = new THREE.Mesh(new THREE.DodecahedronGeometry(1.0, 1), rockMat);
      m.position.set(rx, sy * 0.52, rz);
      m.scale.set(sx, sy, sz);
      m.castShadow = true;
      addInkOutline(THREE, m, 0.055);
      scene.add(m);
    });

    // Distant Modena hilltop bastion behind the pass
    const tower = createMedievalTower(THREE, gradMap, { height: 6.4, width: 2.1 });
    tower.position.set(-0.2, 0, -17.5);
    scene.add(tower);

    // Cel trees dotting the hillside
    [[-8.5, -1.0, 1.3], [8.5, -2.5, 1.4], [-9.2, -12.0, 1.45], [8.8, -13.0, 1.35]].forEach(([tx, tz, ts]) => {
      const tree = createToonTree(THREE, gradMap, { scale: ts });
      tree.group.position.set(tx, 0, tz);
      scene.add(tree.group);
    });

    // InstancedMesh 110 Bologna Crimson Knights marching up the winding road (1 draw call!)
    const crowdCount = 110;
    const crowd = createInstancedSoldierCrowd(THREE, {
      count: crowdCount,
      tunic: PALETTE.uniformCrimson,
      helmetStyle: "kettle",
      helmetColor: "#6B7482",
      expr: "stern",
      armPose: "spear",
      facing: 1,
      width: 1.25,
      height: 1.56,
    });
    scene.add(crowd.inst);

    const rand = mulberry32(1325);
    const crowdSeeds = [];
    for (let i = 0; i < crowdCount; i++) {
      const row = Math.floor(i / 6);
      const col = (i % 6) - 2.5;
      crowdSeeds.push({
        baseZ: 12.5 - row * 0.92 + (rand() - 0.5) * 0.30,
        baseX: col * 0.85 + (rand() - 0.5) * 0.26,
        phase: rand() * Math.PI * 2,
      });
    }

    // Two focal bottleneck knights cleanly in front of the piled-up army!
    const jamL = createPuppetPlane(THREE, { width: 1.72, height: 2.15 });
    const jamR = createPuppetPlane(THREE, { width: 1.72, height: 2.15 });
    scene.add(jamL.mesh);
    scene.add(jamR.mesh);

    return {
      scene, cam, sky,
      renderAt(t) {
        const lt = t - 8.00;
        sky.update(t, 0);
        const jamPhase = lt >= 3.70; // 11.70s ("tapi barisan raksasa itu malah macet di bukit sempit")

        if (!jamPhase) {
          // 8.00 - 11.70s: High elevated tactical overhead shot showing massive army funneling into pass!
          const p = clamp01(lt / 3.70);
          cam.position.set(lerp(-1.8, 1.2, easeInOutQuad(p)), lerp(14.5, 11.5, p), lerp(15.8, 11.0, p));
          cam.lookAt(0, 0.5, -2.8);

          jamL.mesh.visible = false;
          jamR.mesh.visible = false;

          const advance = lt * 1.45;
          for (let i = 0; i < crowdCount; i++) {
            const s = crowdSeeds[i];
            const z = s.baseZ - advance;
            const squeeze = z < 0 ? Math.max(0.42, 1.0 - clamp01((-z) / 8.0) * 0.58) : 1.0;
            const curveX = Math.sin((z / 38) * Math.PI * 2.1) * 1.7;
            const x = curveX + s.baseX * squeeze;
            const hop = Math.abs(Math.sin(lt * 9 + s.phase)) * 0.14;
            dummy.position.set(x, hop, z);
            dummy.lookAt(cam.position.x, dummy.position.y + 4.5, cam.position.z);
            dummy.scale.setScalar(1.0);
            dummy.updateMatrix();
            crowd.inst.setMatrixAt(i, dummy.matrix);
          }
          crowd.inst.instanceMatrix.needsUpdate = true;

          stage.render(scene, cam, {
            focusDist: 17.5,
            focusRange: 10.0,
            maxBlurPx: 3.4,
            vignette: 0.14,
          });
        } else {
          // 11.70 - 15.05s: Snappy push onto narrow boulder pass — two panicked knights cleanly in front of crowd!
          const bt = lt - 3.70;
          const slamTime = 1.95; // 13.65s ("macet")
          const hit = bt >= slamTime ? Math.exp(-(bt - slamTime) * 10) * Math.sin((bt - slamTime) * 44) * 0.15 : 0;
          const camZ = lerp(6.8, 5.4, easeOutCubic(clamp01(bt / 2.8)));
          cam.position.set(hit, 2.35 + Math.abs(hit) * 0.4, camZ);
          cam.lookAt(0, 1.42, -3.5);

          // Crowd piled behind the jammed front pair (z from -5.6 back to -13.5, zero overlap on focal heroes!)
          for (let i = 0; i < crowdCount; i++) {
            const row = Math.floor(i / 7);
            const col = (i % 7) - 3;
            const z = -5.6 - row * 0.55 - (i % 3) * 0.14;
            const x = col * 0.52 + Math.sin(bt * 12 + i) * 0.08;
            const hop = Math.abs(Math.sin(bt * 11 + i)) * 0.12;
            dummy.position.set(x, hop, z);
            dummy.lookAt(cam.position.x, dummy.position.y, cam.position.z);
            dummy.scale.setScalar(0.88);
            dummy.updateMatrix();
            crowd.inst.setMatrixAt(i, dummy.matrix);
          }
          crowd.inst.instanceMatrix.needsUpdate = true;

          // Two focal foreground stuck knights squeezed between boulders!
          const jammed = bt >= 1.45;
          const sq = jammed ? 0.56 + Math.sin(bt * 18) * 0.05 : lerp(1.05, 0.60, clamp01(bt / 1.45));
          jamL.mesh.visible = true;
          jamR.mesh.visible = true;
          jamL.mesh.position.set(-sq, 0, -3.4);
          jamR.mesh.position.set(sq, 0, -3.3);
          jamL.update({
            t, tunic: PALETTE.uniformCrimson, helmetStyle: "kettle", helmetColor: "#6B7482",
            expr: jammed ? "shocked" : "stern", facing: 1, armPose: jammed ? "panic" : "spear", sweat: jammed,
          });
          jamR.update({
            t, tunic: PALETTE.uniformCrimson, helmetStyle: "plume", helmetColor: "#636C7A",
            expr: jammed ? "shocked" : "stern", facing: -1, armPose: jammed ? "panic" : "spear", sweat: jammed,
          });
          jamL.faceCameraY(cam);
          jamR.faceCameraY(cam);

          stage.render(scene, cam, {
            focusDist: camZ + 3.4,
            focusRange: 4.0,
            maxBlurPx: 4.8,
            vignette: 0.16,
          });
        }
      },
    };
  }

  // =========================================================================
  // SCENE 3 (15.05 - 19.60s): Sunset Dramatic Shift + Long Indigo Shadows + Feather Gag
  // =========================================================================
  function buildScene3() {
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, W / H, 0.25, 160);
    const ground = createDioramaGround(THREE, { roadCurve: "curve-s", seed: 303 });
    ground.group.rotation.y = 0.85;
    scene.add(ground.group);

    const sky = createSkyAndClouds(THREE);
    scene.add(sky.skyMesh);
    scene.add(sky.cloudsGroup);

    const lights = createTwoMoodLighting(THREE, scene, ground.shadowMat);
    lights.setMood(1.0); // Rich warm apricot sunset + long deep indigo shadows (#424A83)!

    // Sunset-tinted silhouette trees casting dramatic long indigo shadows across golden earth
    [[-4.2, -9.5, 1.35], [4.8, -11.5, 1.45], [-8.5, -16.5, 1.55]].forEach(([tx, tz, ts]) => {
      const tree = createToonTree(THREE, gradMap, { scale: ts, sunsetTint: true });
      tree.group.position.set(tx, 0, tz);
      scene.add(tree.group);
    });

    // Instanced defeated Bologna army retreating slowly across the sunset ridge (DoF background!)
    const retreatCount = 48;
    const retreat = createInstancedSoldierCrowd(THREE, {
      count: retreatCount,
      tunic: PALETTE.uniformCrimson,
      helmetStyle: "kettle",
      helmetColor: "#5C6478",
      expr: "deadpan",
      armPose: "idle",
      facing: -1,
      width: 1.40,
      height: 1.75,
    });
    scene.add(retreat.inst);

    // Foreground sharp Modena commander proudly holding bucket on right (100% unclipped!)
    const commander = createPuppetPlane(THREE, { width: 1.85, height: 2.32 });
    commander.mesh.position.set(0.82, 0, 0.8);
    scene.add(commander.mesh);

    // Mid-left defeated Bologna knight who catches the drifting feather on his hat at 17.90s!
    const defeatedSoldier = createPuppetPlane(THREE, { width: 1.70, height: 2.12 });
    defeatedSoldier.mesh.position.set(-0.92, 0, -0.35);
    scene.add(defeatedSoldier.mesh);

    // Drifting comic feather falling from sky at 16.2s..17.9s!
    const fCanvas = document.createElement("canvas");
    fCanvas.width = 128; fCanvas.height = 128;
    const fCtx = fCanvas.getContext("2d");
    fCtx.translate(64, 64); fCtx.rotate(-0.4);
    fCtx.fillStyle = "#7D624D"; fCtx.strokeStyle = PALETTE.ink; fCtx.lineWidth = 8;
    fCtx.beginPath(); fCtx.ellipse(0, 0, 20, 48, 0, 0, Math.PI * 2); fCtx.fill(); fCtx.stroke();
    fCtx.beginPath(); fCtx.moveTo(0, 52); fCtx.lineTo(0, -48); fCtx.stroke();
    const fTex = new THREE.CanvasTexture(fCanvas);
    fTex.colorSpace = THREE.SRGBColorSpace;
    const featherMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(0.50, 0.50),
      new THREE.MeshBasicMaterial({ map: fTex, alphaTest: 0.5, side: THREE.DoubleSide })
    );
    scene.add(featherMesh);

    return {
      scene, cam, sky,
      renderAt(t) {
        const lt = t - 15.05;
        sky.update(t, 1.0);
        const fadeIn = lt < 0.45 ? (1.0 - easeOutCubic(lt / 0.45)) * 0.55 : 0.0;

        // Pulled back cleanly so both commander + bucket + defeated knight stay 100% inside 9:16 margins!
        const camZ = lerp(10.6, 9.6, easeInOutQuad(clamp01(lt / 4.5)));
        cam.position.set(lerp(-0.18, 0.18, clamp01(lt / 4.5)), 1.88, camZ);
        cam.lookAt(0.0, 1.50, 0.0);

        // Retreating army trudging right-to-left behind in soft sunset DoF
        for (let i = 0; i < retreatCount; i++) {
          const row = Math.floor(i / 12);
          const col = i % 12;
          const x = -11 + ((col * 2.1 - lt * 1.1 + 25.2) % 25.2);
          const z = -6.5 - row * 2.2;
          const bob = Math.abs(Math.sin(lt * 5.2 + i)) * 0.08;
          dummy.position.set(x, bob, z);
          dummy.lookAt(cam.position.x, dummy.position.y, cam.position.z);
          dummy.scale.setScalar(1.0);
          dummy.updateMatrix();
          retreat.inst.setMatrixAt(i, dummy.matrix);
        }
        retreat.inst.instanceMatrix.needsUpdate = true;

        // Foreground Modena commander holding bucket smugly/deadpan
        commander.update({
          t, tunic: PALETTE.uniformCobalt, helmetStyle: "officer-cap", helmetColor: "#425982",
          expr: "smug", facing: -1, armPose: "hold-bucket-up", mustache: true,
        });
        commander.faceCameraY(cam);

        // Defeated Bologna knight + feather landing neatly at t = 17.90s (lt = 2.85s)!
        const landed = lt >= 2.85;
        defeatedSoldier.update({
          t, tunic: PALETTE.uniformCrimson, helmetStyle: "kettle", helmetColor: "#6B7482",
          expr: "deadpan", facing: 1, armPose: "idle", slump: 0.65, featherInHat: landed,
        });
        defeatedSoldier.faceCameraY(cam);

        if (!landed && lt >= 1.1) {
          const fp = clamp01((lt - 1.1) / 1.75);
          featherMesh.visible = true;
          featherMesh.position.set(
            -1.08 + Math.sin(fp * Math.PI * 2.5) * 0.36 * (1 - fp),
            lerp(4.4, 2.02, easeInOutQuad(fp)),
            -0.25
          );
          featherMesh.rotation.z = Math.sin(fp * Math.PI * 3) * 0.45;
        } else {
          featherMesh.visible = false;
        }

        stage.render(scene, cam, {
          focusDist: camZ - 0.2,
          focusRange: 4.2,
          maxBlurPx: 5.5,
          vignette: 0.18,
          fadeBlack: fadeIn,
        });
      },
    };
  }

  // =========================================================================
  // SCENE 4 (19.60 - 24.50s): Symmetrical Daylight Monument Plinth + Crane Pull-Back
  // =========================================================================
  function buildScene4() {
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, W / H, 0.25, 160);
    const ground = createDioramaGround(THREE, { roadCurve: "courtyard", seed: 404 });
    scene.add(ground.group);

    const sky = createSkyAndClouds(THREE);
    scene.add(sky.skyMesh);
    scene.add(sky.cloudsGroup);

    const lights = createTwoMoodLighting(THREE, scene, ground.shadowMat);
    lights.setMood(0.0);

    // Golden wheat band + fence + Modena town skyline in soft far distance
    const wheatBack = createWheatField(THREE, gradMap, { width: 46, depth: 10, height: 1.05 });
    wheatBack.position.set(0, 0, -14.5);
    scene.add(wheatBack);

    const fence = createFenceRow(THREE, gradMap, { count: 16, spacing: 1.9, height: 1.05 });
    fence.position.set(0, 0, -9.2);
    scene.add(fence);

    const towerL = createMedievalTower(THREE, gradMap, { height: 6.2, width: 2.0 });
    towerL.position.set(-4.2, 0, -18.5);
    scene.add(towerL);

    const towerR = createMedievalTower(THREE, gradMap, { height: 7.8, width: 2.1 });
    towerR.position.set(4.5, 0, -21.0);
    scene.add(towerR);

    [[-7.2, -11.0, 1.35], [7.4, -12.0, 1.45], [-1.8, -16.5, 1.3]].forEach(([tx, tz, ts]) => {
      const tree = createToonTree(THREE, gradMap, { scale: ts });
      tree.group.position.set(tx, 0, tz);
      scene.add(tree.group);
    });

    // Symmetrical Marble Plinth + Hero 3D Wooden Bucket center-stage!
    const plinth = createMarblePlinth(THREE, gradMap);
    plinth.position.set(0, 0, 0);
    scene.add(plinth);

    const trophyBucket = create3DWoodenBucket(THREE, gradMap, 1.40);
    trophyBucket.position.set(0, 1.95, 0);
    scene.add(trophyBucket);

    // Symmetrical flanking proud Modena honor guards cleanly inside plinth step!
    const honorL = createPuppetPlane(THREE, { width: 1.56, height: 1.95 });
    honorL.mesh.position.set(-1.38, 0.34, 0.05);
    scene.add(honorL.mesh);

    const honorR = createPuppetPlane(THREE, { width: 1.56, height: 1.95 });
    honorR.mesh.position.set(1.38, 0.34, 0.05);
    scene.add(honorR.mesh);

    return {
      scene, cam, sky,
      renderAt(t) {
        const lt = t - 19.60;
        const p = easeInOutQuad(clamp01(lt / 4.90));
        sky.update(t, 0.0);

        // Smooth 3D crane pull-back starting wide enough that BOTH honor guards sit 100% inside 9:16 frame!
        const camZ = lerp(11.4, 15.8, p);
        const camY = lerp(2.15, 3.65, p);
        cam.position.set(0, camY, camZ);
        cam.lookAt(0, lerp(1.58, 1.45, p), 0);

        trophyBucket.rotation.y = lt * 0.45;

        honorL.update({
          t, tunic: PALETTE.uniformCobalt, helmetStyle: "plume", helmetColor: "#788596",
          expr: "happy", facing: 1, armPose: "spear",
        });
        honorR.update({
          t, tunic: PALETTE.uniformCobalt, helmetStyle: "plume", helmetColor: "#788596",
          expr: "smug", facing: -1, armPose: "spear", mustache: true,
        });
        honorL.faceCameraY(cam);
        honorR.faceCameraY(cam);

        stage.render(scene, cam, {
          focusDist: camZ,
          focusRange: 7.2,
          maxBlurPx: 4.2,
          vignette: 0.14,
        });
      },
    };
  }

  const s1 = buildScene1();
  const s2 = buildScene2();
  const s3 = buildScene3();
  const s4 = buildScene4();

  // Warm shader compilation before capture
  s1.renderAt(0);
  s2.renderAt(8.5);
  s3.renderAt(16.0);
  s4.renderAt(20.0);
  s1.renderAt(0);

  return {
    renderAt(rawT) {
      const t = Math.max(0, Math.min(24.5, Number(rawT) || 0));
      if (t < 8.00) {
        s1.renderAt(t);
      } else if (t < 15.05) {
        s2.renderAt(t);
      } else if (t < 19.60) {
        s3.renderAt(t);
      } else {
        s4.renderAt(t);
      }
    },
    getPerfStats() {
      return stage.getPerfStats();
    },
    dispose() {
      stage.dispose();
    },
  };
}
