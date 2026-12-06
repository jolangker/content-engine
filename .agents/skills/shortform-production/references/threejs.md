# Three.js Craft for HyperFrames Productions & Boards

Self-contained 3D authoring standard for `shortform-production` and `shortform-board`. Read before planning, building, or revising any WebGL/Three.js scene, storyboard pose, or reusable 3D board study. Pair with HyperFrames' [3D direction](../../hyperframes/references/types/3d.md) and [runtime protocol](../../hyperframes/references/runtimes.md) for composition structure, and with [headless Blender 5.2 craft](blender.md) whenever custom `.glb` modeling, Geometry Nodes, sculpting, or offline raytraced passes are needed.

## 1. Medium choice & asset sourcing (zero external model marketplaces)

Choose the lightest 3D path that communicates the beat clearly at phone scale:

| Need | Canonical route |
| --- | --- |
| Seekable 3D camera moves, twin-world split dioramas, procedural mechanisms/capsules, live cutaways, or 3D data staging | Author directly in **Three.js** inside HyperFrames following this guide. |
| Custom architectural props, vehicles, machined parts, boolean cutaways, organic meshes, or Grease Pencil 3D Line Art | Author and audit headlessly in **Blender 5.2 LTS** ([`blender.md`](blender.md) + `blender_kit`), bake to `.glb` (`preset="web"`), and load locally via `GLTFLoader`. |
| Raytraced glass/caustics, heavy simulations, or stylized offline 3D renders | Pre-render a `1080x1920` (or alpha-transparent) sequence in **Blender 5.2 LTS** (`CYCLES` / `BLENDER_EEVEE`) and composite in HyperFrames. |
| Tactile 2D/2.5D illustrated mechanisms | Keep the board's 2D/2.5D medium under [procedural mark-making & cutaways](../../shortform-board/references/illustration-and-mechanisms.md). |

- **No Polyfork:** Do not query `polyfork.dev` (MCP, CLI, or REST) or introduce external Polyfork dependencies. New topic-specific 3D props and environments are built either procedurally in Three.js or baked to `.glb` through our headless Blender 5.2 pipeline (`blender.md`). Existing CC-licensed `.glb` files already vendored inside an approved board folder may be reused with their recorded attribution.
- **Board inheritance:** When a board defines an accepted 3D treatment in `frame.md` (see [reusable 3D treatment](../../shortform-board/references/visual-craft.md#define-a-reusable-3d-treatment)), inherit its palette, tone-mapping rule, roughness/metalness envelope, camera FOV range, and vendored runtime/assets. Resolve episode-specific props, paths, and timings in `EPISODE.md`.

---

## 2. HyperFrames frame-seeking contract (mandatory determinism)

HyperFrames captures frames out of order and across arbitrary seeks. Every Three.js scene must obey six invariants:

1. **One explicit clock (`renderAtTime(t)`):** Derive every camera transform, object pose, light intensity, morph target, shader uniform (`uTime`), and post-processing parameter as a pure function of HyperFrames' explicit timestamp `t`. Never run an autonomous `requestAnimationFrame`, `renderer.setAnimationLoop`, `THREE.Clock.getDelta()` accumulator, or `vel += acc` state step. If GSAP drives scene values, keep the GSAP timeline paused and seek it from the single HyperFrames clock.
2. **Clean local time scope:** Convert global composition time to scene-local time (`localT = Math.max(0, globalT - sceneStart)`) in one place. Never subtract `sceneStart` twice or feed global time into a local clip. Verify scenes that start later in the video at their own `localT = 0` and midpoint.
3. **Stateless `AnimationMixer` evaluation:** `mixer.update(dt)` depends on playback history and drifts on backward seeks. Sample glTF skeletal/morph clips deterministically at `localT`:
   ```js
   mixer.setTime(0);
   for (const action of activeActions) {
     action.reset();
     action.play();
   }
   mixer.setTime(localT);
   scene.updateMatrixWorld(true);
   ```
4. **Seeded randomness & precomputed physics:** Seed PRNGs once with a fixed integer seed (`mulberry32(seed)`). Express springs, orbits, stride cycles, and particle positions in closed form (`pos(localT)`), or prebake a deterministic frame table during initialization and interpolate by timestamp.
5. **Ready before capture:** Vendor or pin the Three.js runtime locally in the project (`video/assets/vendor/` or pinned local `node_modules`). Await all `.glb` models, textures, fonts, PMREM environment maps, and `await renderer.compileAsync(scene, camera)` (or synchronous `renderer.compile(scene, camera)`) **before** resolving HyperFrames' readiness hook. If a seek triggers async work, hold capture completion via the HyperFrames seek-readiness promise.
6. **Fixed canvas & pixel ratio:** Size the WebGL canvas to exact composition coordinates (e.g. `1080 x 1920`, or `1080 x 960` per split-screen viewport) with `renderer.setPixelRatio(1)` at full render dimensions—never `window.devicePixelRatio` from a preview browser. Keep `camera.aspect`, `renderer.setSize(w, h, false)`, and `composer.setSize(w, h)` locked in agreement.

---

## 3. Metric staging, 9:16 framing, lighting & color management

### Metric scale & grounding
- Author in **real metres (`1 unit = 1 m`, Y-up)**. Place grounded buildings, vehicles, furniture, and characters at `y = 0` with their pivot at the bottom center of their footprint (matching `bx_export.ground()` from `blender_kit`).
- Never apply arbitrary non-uniform scale (`scale.set(1.7, 0.4, 2.3)`) to force-fit a model; adjust normals or rebuild the mesh to real dimensions instead.

### Vertical 9:16 camera & caption clearance
- **Focal length:** Default to `PerspectiveCamera` with `fov: 32°–45°` (or `OrthographicCamera` / `fov: 28°–35°` for isometric dioramas and technical cutaways). Avoid wide lenses (`fov > 55°`) on close props or faces—they distort silhouettes at phone width.
- **Near / far planes:** Keep `near` as large as framing allows (`0.1–0.5`) and `far` tight around the set (`80–300`) to preserve 24-bit depth buffer precision and prevent z-fighting on stacked surfaces.
- **Safe-zone clearance:** Project hero contact points, character faces, and diegetic plaques above the board's caption band (`>= 60 px` margin above `captions.region`, typically keeping critical action inside `y = 180..1300` on `1080x1920`). Check readability at `360–390 px` CSS width.

### Color space & single-pass tone mapping
- **Texture color spaces:** Every color/albedo/emissive texture (`map`, `emissiveMap`, `sheenColorMap`, sky background texture) **must** set `tex.colorSpace = THREE.SRGBColorSpace`. Every data map (`normalMap`, `roughnessMap`, `metalnessMap`, `aoMap`, `displacementMap`, `alphaMap`) **must** remain linear (`THREE.NoColorSpace`). Note: `GLTFLoader` assigns these automatically for embedded maps; set `tex.flipY = false` when manually swapping an external texture onto glTF UVs.
- **Renderer output & tone mapping (apply exactly once):**
  - Default PBR / lit scenes: `renderer.outputColorSpace = THREE.SRGBColorSpace`, `renderer.toneMapping = THREE.AgXToneMapping` or `THREE.ACESFilmicToneMapping`, `renderer.toneMappingExposure = 1.0`.
  - Stylized / flat-palette miniature boards (when `frame.md` locks exact hex swatches, e.g. `dua-dunia`): `renderer.toneMapping = THREE.NoToneMapping` with `THREE.SRGBColorSpace` so swatches do not darken by ~30%.
  - **When using `EffectComposer`:** Let `OutputPass` perform tone mapping and sRGB conversion at the end of the composer chain; keep `renderer.toneMapping = THREE.NoToneMapping` on the renderer if custom passes expect linear input so tone mapping is never applied twice.

### Lighting & shadow hygiene
- **Environment is mandatory for PBR:** `MeshStandardMaterial` and `MeshPhysicalMaterial` reflect black without an `environment` map. Generate a lightweight procedural studio IBL via `PMREMGenerator` + `RoomEnvironment` (`scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; pmrem.dispose()`) or load a small `.hdr` / `.exr` when the board specifies one.
- **Motivated 3-point hierarchy:**
  1. *Key light* (`DirectionalLight` or `SpotLight`, intensity `1.4–2.5`, only light with `castShadow = true`).
  2. *Sky/ground fill* (`HemisphereLight`, intensity `0.6–1.2`, separating top planes from undersides without flattening shadow walls).
  3. *Rim / kicker* (`DirectionalLight` from behind-side, intensity `0.5–1.2`, no shadows) when dark subjects sit against dark grounds.
- **Tight shadow frustums & zero acne:** Never leave `DirectionalLight.shadow.camera` at default `-5..5` if your hero mechanism is `0.3 m` wide or your street block is `40 m` wide. Fit `left/right/top/bottom/near/far` tightly around shadow casters, use `shadow.mapSize.set(1024, 1024)` or `2048`, and set `light.shadow.normalBias = 0.015` + `light.shadow.bias = -0.0004` to cure surface striping without detaching feet from the floor. For tabletop props, `ContactShadows` (or a soft dark radial ground decal under `y = 0.002`) anchors objects cleanly.

---

## 4. Materials, 3D cutaways, shaders & post-processing

### Material discipline
- Let `frame.md` dictate the surface family:
  - **Matte diorama / clay miniature:** `MeshStandardMaterial({ roughness: 0.78–0.92, metalness: 0.0–0.08 })`.
  - **Machined / industrial cutaway:** Distinct roughness separation—brushed metal (`metalness: 0.85, roughness: 0.28`), matte polymer housing (`metalness: 0.0, roughness: 0.65`), rubber seals (`roughness: 0.9`), and **one hero accent color** reserved strictly for the active part carrying the story.
  - **Cel / stylized:** `MeshToonMaterial` with a 3- or 4-step `DataTexture` `gradientMap` (`minFilter = magFilter = THREE.NearestFilter`, `NoColorSpace`) paired with inverted-hull (`BackSide`) or post-process outlines.
- Avoid `transparent: true` on opaque meshes; for crisp foliage/cutout decals use `alphaTest: 0.5` (`transparent: false`) so depth sorting never flickers across seeks.

### Solid-wall 3D cutaways (no paper-thin shells)
When slicing a cylinder, pipe, or housing open in Three.js to expose an internal mechanism:
1. Enable `renderer.localClippingEnabled = true` and define `const cutPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), offset)`.
2. Either model real wall thickness + boolean cutter in Blender (`bx_hardsurface` -> `.glb`), **or** use two-pass stencil capping in Three.js (`BackSide` increment / `FrontSide` decrement stencil + colored cap plane with `roughness: 0.9` in a distinct cut-rim swatch) so the viewer sees solid cross-section walls around the inner moving parts.

### Restraint in post-processing
- Fix silhouette, value contrast, or camera angle **before** adding effects.
- When `frame.md` calls for post-processing, keep the chain deterministic and lightweight:
  `RenderPass` -> optional `GTAOPass` (subtle contact depth) -> optional `UnrealBloomPass` (`threshold >= 0.85`, `strength <= 0.30`, `radius <= 0.4` so HUD/emissive accents glow without washing out readability) -> `SMAAPass` (or WebGL2 MSAA `WebGLRenderTarget` with `samples: 4`) -> `OutputPass`.
- Never use unseeded noise/glitch or temporal feedback passes that change appearance when seeking directly to frame `N`.

---

## 5. GLB asset pipeline & performance gates

### Optimizing & loading `.glb` assets
Inspect and compress external or Blender-baked `.glb` models before bundling into `video/assets/models/`:

```bash
npx @gltf-transform/cli inspect asset.glb
npx @gltf-transform/cli validate asset.glb
# Fast decode + compact textures capped at 1024px for phone 9:16
npx @gltf-transform/cli optimize raw.glb asset.glb --compress meshopt --texture-compress webp --texture-size 1024
```

Wire decoders matching `extensionsRequired` (check via `npx @gltf-transform/cli inspect` or `python3 -c "from bx_export import glb_summary; ..."`):

```js
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

// Share ONE KTX2Loader across the app if KHR_texture_basisu is used
const ktx2 = new KTX2Loader().setTranscoderPath("./assets/vendor/basis/").detectSupport(renderer);
const loader = new GLTFLoader()
  .setMeshoptDecoder(MeshoptDecoder)
  .setDRACOLoader(new DRACOLoader().setDecoderPath("./assets/vendor/draco/"))
  .setKTX2Loader(ktx2);
```

### Performance budget & draw-call discipline
Measure `renderer.info.render` immediately after `renderer.render(scene, camera)` on the heaviest scene (set `renderer.info.autoReset = false` and call `renderer.info.reset()` manually when rendering split viewports or multi-pass effects):

- **Target ceiling per 1080x1920 frame:** `<= 150` draw calls (`info.render.calls`), `<= 500,000` triangles (`info.render.triangles`), texture resolution `<= 1024–2048 px`.
- **Instance repeated props:** Any prop repeated `>= 5` times with the same material (street trees, tenement windows, bolts, crowd capsules, particles) uses `THREE.InstancedMesh` (remember `instanced.instanceMatrix.needsUpdate = true` and `instanced.computeBoundingSphere()` after updating matrices) or `THREE.BatchedMesh`.
- **Merge static clusters:** Non-moving background geometry sharing one material merges via `BufferGeometryUtils.mergeGeometries(parts)`.
- **Avoid accidental 2x render passes:** `MeshPhysicalMaterial` with `transmission > 0` forces a second full-scene opaque pass; `DoubleSide` + `transparent: true` draws twice unless `forceSinglePass: true`. Reserve transmission strictly for close-up glass heroes where simple `opacity` + fresnel specular cannot explain the mechanism.
- **Clean disposal:** When tearing down temporary study canvases or switching heavy scenes, explicitly call `.dispose()` on geometries, materials, textures, PMREM targets, and `EffectComposer` buffers so headless Chromium / Colab GPU memory never leaks across long renders.
- **Colab GPU routing:** When `COLAB_REFRESH_TOKEN` is configured, WebGL/Three.js HyperFrames renders and snapshots automatically upgrade to GPU (`ce-gpu`) via [colab_runner.py](../../../scripts/colab_runner.py).

---

## 6. Verification within existing checkpoints

Integrate 3D checks directly into `shortform-board` and `shortform-production`'s existing checkpoints (no extra approval gate):

1. **Storyboard hero pose (`storyboard`):** Render the actual executable Three.js scene (never a hand-drawn placeholder for a 3D beat) into the scene stills and composite `video/boards/storyboard.png`. Verify silhouette clarity, part contact (zero floating parts or mesh interpenetration), value separation, and `>= 60 px` caption clearance at phone scale.
2. **Seek-identity proof (`verification`):** Capture a representative mid-action timestamp `t_ref`, seek forward (`t_ref + 2.5s`) and backward (`0.2s`), then return to `t_ref` and capture again. Pixel-compare both captures—repair any pose drift, particle jump, or blank async frame before delivery render. Also verify a late-film scene at its own start and middle.
3. **Heaviest-frame audit (`verification` & `export`):** Record `renderer.info.render.calls`, `triangles`, runtime version, and inspected timestamps in `video/REVIEW.md` (or `DIRECTION.md` for board studies), then verify representative frames in the final exported `.mp4`.
