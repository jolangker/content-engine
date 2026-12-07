---
name: Sejarah Nyeleneh
version: 1
status: approved
medium: 2.5d-in-3d-threejs-toon
provenance: video-to-board from https://files.catbox.moe/3e6vsu.mp4 (Tier B adaptation: Three.js 3D Toon Stage + 2D Articulated Cutout Puppets + Subtle Z-Buffer DoF)
colors:
  ink: "#130016"
  headCream: "#F1DCC5"
  headShade: "#E1C7B5"
  skyDayTop: "#86B9EB"
  skyDayMid: "#C3DCF6"
  skySunsetTop: "#E09E7A"
  skySunsetHorizon: "#FDBD81"
  groundStraw: "#C6BA77"
  groundStrawBright: "#CDC17A"
  roadTerracotta: "#BC6626"
  roadTerracottaDeep: "#9B4E1A"
  wheatGold: "#E4BB41"
  foliageSunlit: "#A5AC56"
  foliageShade: "#546478"
  shadowDayViolet: "#3E2A42"
  shadowSunsetIndigo: "#424A83"
  uniformKhaki: "#9B8746"
  uniformCrimson: "#C14338"
  uniformCobalt: "#47699B"
  leatherBelt: "#723605"
  brassGold: "#E7BF31"
  woodWarm: "#B8763C"
  stoneLight: "#E2DAC9"
typography:
  sheetTitle: { fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 44px, role: "off-canvas board sheet only" }
  sheetBody: { fontFamily: "Plus Jakarta Sans", fontWeight: 500, fontSize: 16px, role: "off-canvas board sheet only" }
  onScreenVideoText: { role: "none", note: "0% burned-in captions, titles, or HUD chrome by default (clean cinema frame matching reference)" }
spacing:
  frame: 1080x1920
  topSkyClearancePct: 30
  captionRegion: null
  outlineInkPxAtMedium: 7
---

# Sejarah Nyeleneh — visual specification v1

Reusable 2.5D-in-3D toon diorama engine and articulated 2D stick-puppet rig live in [assets/toon-stage.js](assets/toon-stage.js) and [assets/puppet-kit.js](assets/puppet-kit.js). Static rendered studies live in [style-board.html](style-board.html) / [style-board.png](style-board.png); playable pilot scene lives in [motion-preview/](motion-preview/) / [motion-preview.mp4](motion-preview.mp4).

## 3D treatment (Tier B: 2.5D-in-3D)

### Form
- **Hybrid 2.5D-in-3D diorama (`1 unit = 1 m`, ground plane at `y = 0`):** Environments, curving terracotta roads, hills, wooden fences, stone towers, tents, plinths, and puffy clustered foliage are built as clean stylized 3D geometry in Three.js with uniform plum-black `#130016` ink outlines (inverted-hull `BackSide` shells on organic/curved forms and crisp `EdgesGeometry` lines on architectural/wooden boxes).
- **Articulated 2D cutout puppets (`puppet-kit.js`):** Human characters and animals are rendered deterministically in Canvas 2D onto crisp high-resolution `CanvasTexture` planes (`512 × 640`, `alphaTest: 0.5`, `transparent: false`) planted upright at `y = 0` inside the 3D scene so they cast real 3D directional shadows and sort cleanly without transparency flicker.
  - **Signature character proportions:** Slightly squashed round warm-cream head (`#F1DCC5` with subtle `#E1C7B5` crescent shade, `1.05 : 1` aspect), bold `#130016` contour ink, pill/capsule torso (`~0.85×` head width, `~1.4×` head height) with flat-shaded period tunic details, belt (`#723605`) & brass buckle (`#E7BF31`), thin articulated 2-bone IK arms ending in round dot hands, and slender stick legs with boots/puttees.
  - **Deadpan facial grammar:** Minimal horizontal ink dashes for resting brows, eyes, and mouth (`deadpan`), snapping instantaneously (`<= 2 frames`) to wide white ovals + open `O` mouth + blue sweat drop (`shocked`), mischievous upward arcs (`smug`), furrowed frowns (`stern`), or joyful arcs (`happy`).
  - **Crowd instancing:** Groups of `>= 8` marching/running soldiers or animals use `THREE.InstancedMesh` with animated stride phases so 80–200+ figures render in 1–2 draw calls (`<= 150` draw calls total per frame).
- **Optional complex 3D hero props:** Vehicles or turning machinery that require full 3D camera orbit (e.g., vintage trucks, cannons, ships) are authored headlessly in Blender 5.2 (`blender_kit`) as lightweight web-optimized `.glb` assets and dressed with the same toon gradient + `#130016` ink outline pipeline.

### Materials
- **Stepped cel shading:** All 3D terrain, props, and foliage use `MeshToonMaterial` with a 3-step nearest-neighbor `DataTexture` `gradientMap` (`THREE.NearestFilter`, `NoColorSpace`) for crisp cartoon light/shade bands rather than smooth glossy PBR gradients.
- **Flat-swatch color fidelity:** Renderer uses `THREE.SRGBColorSpace` with `THREE.NoToneMapping` so reference-measured hex tokens (`#86B9EB`, `#C6BA77`, `#BC6626`, `#E4BB41`, `#F1DCC5`, `#FDBD81`, `#424A83`) stay vivid without ACES darkening.
- **Tinted cast shadows (never muddy grey):** The 3D ground plane applies stylized colored shadow tinting (`#3E2A42` cool violet in daylight, `#424A83` deep indigo at sunset) over warm straw/ochre surfaces, matching the signature warm-highlight / cool-shadow harmony of `3e6vsu.mp4`.

### Light and depth
- **Two canonical lighting moods (smoothly cross-faded via `moodMix: 0 → 1`):**
  1. **Daylight (`moodMix = 0`, default):** Vertical sky dome `#86B9EB → #C3DCF6` with soft drifting cloud puffs, high-elevation sun `DirectionalLight` (`2048 × 2048` shadow map, normalBias `0.02`), warm-cool `HemisphereLight`, cool violet cast shadows (`#3E2A42`), and subtle warm atmospheric horizon fog.
  2. **Sunset Dramatic Pivot (`moodMix = 1`, turning points & mock-epic beats):** Warm apricot sky dome `#E09E7A → #FDBD81` with glowing low sun disc, raking low-angle `DirectionalLight` casting long diagonal deep-indigo shadows (`#424A83`) across golden earth.
- **Deterministic Z-buffer subtle depth of field (`createSubtleDoFComposer`):** Built directly on core Three.js `WebGLRenderTarget` + `DepthTexture` + 12-tap Poisson disc GLSL shader driven purely by `focusDist(t)` and `focusRange`. Keeps midground puppets `0 px` razor-sharp while gently softening distant clouds/horizon (`2–4 px`) and close foreground grass/props (`4–7 px`), supporting smooth deterministic rack-focus moves.

### Camera and movement
- **Format & lens:** `1080 × 1920` (`9:16`), `30 fps`, `PerspectiveCamera` with `fov: 34°–42°` (`near: 0.25`, `far: 160`).
- **Billboard & overhead rule:** Characters orient as cylindrical Y-billboards for eye-level and medium-high angles (`pitch < 45°`); on extreme bird's-eye crowd shots (`pitch >= 45°`), instanced figures tilt slightly (`~35°`) or switch to overhead crown/helmet pawns so silhouettes never flatten to thin slivers.
- **Framing discipline:** Leave the top `~30–35%` open sky/atmosphere in standard eye-level shots so vertical platform UI overlays stay clear effortlessly. Vary shot scale across consecutive scenes (eye-level medium → elevated overhead crowd → sunset low hero → symmetrical crane pull-back); never repeat the same shot scale 3× in a row.
- **Constant life & punctuation:** Continuous gentle camera drift, dolly, pan, or actor motion from frame 0 (`first_motion <= 0.5 s`, `longest_static <= 1.5 s`, `held_share <= 10%`). Use crisp hard cuts for action and rapid inventories; reserve `0.35–0.55 s` cross-dissolves strictly for time jumps or daylight-to-sunset pivots.
- **Deterministic clock:** Every camera transform, puppet IK pose, crowd stride, dust puff, and DoF `focusDist(t)` derives purely from explicit HyperFrames seek time `t` (`renderAtTime(t)`). Zero `requestAnimationFrame` drift or unseeded `Math.random()`.

### Finishing and annotations
- **Clean cinema frame (0% text default):** Zero burned-in spoken captions, title banners, corner tags, episode numbers, or decorative HUD chrome inside the `9:16` video frame. Visual action, deadpan reaction snaps, physical props, and narration carry the entire story. (Sidecar `.srt` subtitles may be exported externally when platforms require them.)
- **Minimal finishing:** Subtle warm edge vignette (`<= 18%` corner darkening) baked into the final composite shader; no lens flares, chromatic aberration, or heavy bloom.

## Audio direction (paired with visual package)
- **Voice-led Indonesian narration:** Brisk, conversational, warm young male storyteller (`~2.8–3.2 wps`) with brief `0.3–0.5 s` comedic breaths before deadpan punchlines; resolved via `AUDIO.json` (currently `null`, inheriting root default).
- **BGM:** Playful mid-tempo comedic acoustic/pizzicato/mallet orchestral bed (`~115–130 BPM`), ducked smoothly under voice, with brief pauses/dips on punchlines and a short playful brass/orchestral fanfare resolve at the closing button.
- **SFX:** Dense, crisp, frame-synced cartoon/diegetic cues on physical actions (footsteps/whoosh on sprints, comic pop/shock on expression snaps, clanks/thuds on visual counters, marching cadence on crowds, triumphant chime/fanfare on finale). Mix target: `-15` to `-13 LUFS`, true peak `<= -0.5 dBTP`.

## Assets & provenance
- **3D Runtime:** Three.js r170 ESM (`assets/vendor/three.module.min.js`, `BufferGeometryUtils.js`, `GLTFLoader.js`, MIT License; mirrored from workspace vendor in `boards/dua-dunia/motion-preview/assets/vendor/`).
- **Reusable Board Kits:** `assets/puppet-kit.js` (original procedural 2D articulated stick-figure rig) and `assets/toon-stage.js` (original Three.js 2.5D-in-3D cel-shaded stage, tinted shadow ground, crowd instancer, and deterministic Z-buffer DoF shader).
- **Off-Canvas Sheet Fonts:** `assets/fonts/BricolageGrotesque-Bold.ttf` & `assets/fonts/PlusJakartaSans-Variable.ttf` (SIL OFL 1.1, used strictly on `style-board.html` surrounding layout, never stamped inside sample video frames).
