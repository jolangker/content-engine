---
name: Minecraft Voxel Build (Template)
version: 1
status: template
medium: 3d-threejs
provenance: https://github.com/artemnovitckii/claude-animation-skills (skills/minecraft, MIT)
colors:
  skyTop: "#5B93F0"
  skyHorizon: "#B9D3F8"
  caption: "#FFFFFF"
  captionShadow: "#2F2A25"
  grass: ["#5C9B3B", "#65A443", "#6FAD4B", "#558F37", "#79B655", "#4C8631"]
  dirt: ["#866043", "#7A573C", "#96704D", "#6B4A31"]
  plank: ["#B48C56", "#A7814D", "#BD975E", "#9E7848"]
  roof: ["#7A4A2E", "#6D4128", "#855236", "#633A23"]
  cobble: "#8B8B8B"
  windowGlow: "#FFA63C"
  lanternGlow: "#FFD66E"
typography:
  captionBuild: { fontFamily: Pixelify Sans, fontWeight: 700, fontSize: 92px, lineHeight: 1.0, letterSpacing: "0.01em", textTransform: lowercase }
  captionPayoff: { fontFamily: Pixelify Sans, fontWeight: 700, fontSize: 150px, lineHeight: 1.0, textTransform: lowercase }
spacing:
  frame: 1080x1920
  captionTop: 345px
  captionRegion: [60, 240, 960, 220]
  voxelUnit: 1.0
---

# Minecraft Voxel Build — visual template

Reference implementation: [reference.html](reference.html) (HyperFrames + Three.js WebGL with procedural 16x16 pixel textures and `InstancedMesh` voxel assembly).
Best suited for step-by-step builds, systems explanations, architecture/engineering breakdowns, or satisfying progression stories.

## Reusable 3D treatment

| Decision | Reusable direction |
| --- | --- |
| Form | Unit-grid voxel world (`BoxGeometry(1, 1, 1)` on integer coordinates) with terraced hills, blocky trees, flat blocky clouds, and multi-stage structures built block by block. |
| Materials | `MeshLambertMaterial` using procedurally generated `16 x 16` pixel-art `CanvasTexture`s (`magFilter: THREE.NearestFilter`, `SRGBColorSpace`, `anisotropy: 8`). Distinct face arrays for multi-face blocks (grass top/side/dirt, log top/side). Transparent glass uses `emissiveMap` so interior lights can switch on at payoff. |
| Light and depth | Bright daylight `HemisphereLight(0xf4f8ff, 0x8d9a78, 2.05)` + warm directional sun (`0xfff3df`, intensity `1.45`, `2048x2048` `PCFSoftShadowMap`), sky dome gradient (`#5B93F0` top to `#B9D3F8` horizon), and matching distant fog (`90..420`). |
| Camera and movement | `PerspectiveCamera(45)` with slight composition offset (`setViewOffset`), smooth orbital drift around the build. Blocks drop in layer-by-layer with gravity + squash/bounce; hero capstone piece slams in with dust puffs and warm window illumination + rising smoke particles. |
| Finishing and annotations | Clean antialiased render at full `1080 x 1920` (no post-processing blur). Bold pixel-font titles (`Pixelify Sans` 700) sit in the upper sky band (`y: 345`) with crisp hard pixel drop shadow (`7px 7px 0 #2F2A25`); keep build text under ~17 chars and payoff word under ~9 chars. |

## Performance & HyperFrames contract

- Use `THREE.InstancedMesh` for static terrain, foliage, and clouds to keep draw calls low in headless WebGL/SwiftShader.
- Drive every block drop, cloud drift, smoke puff, and light-up purely from explicit time `t` inside `render(t)` (zero `requestAnimationFrame` drift or `Math.random()`).

## Adapting this template to a new board

1. Keep the `16x16` procedural pixel texture generator (`makeTex`) and unit-grid voxel grammar; author new block materials (brick, water, redstone/circuit, crop, steel) in the same palette density.
2. Pair upper-sky `Pixelify Sans` beat headers with lower-third narration captions when expanding from a 4s loop to a full 45–90s narrated episode.
3. Follow `shortform-production/references/threejs.md` and Colab offload for multi-scene WebGL renders.
