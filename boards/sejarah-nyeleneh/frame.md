---
name: Sejarah Nyeleneh — Kronik Antah Barata
version: 2
status: approved
medium: 2.5d-in-3d-threejs-toon-dynamic
provenance: Visual v2 evolution of Sejarah Nyeleneh v1 (Three.js 2.5D-in-3D Toon Diorama), upgraded with rich painted-texture Nusantara environments, volumetric caricature + expressive chibi/storybook 2D cutout characters, continuous dynamic action kinematics, snap camera grammar, and hybrid 3D + 2D comic impact FX.
colors:
  ink: "#130016"
  skinWarm: "#F3DBC2"
  skinShade: "#DFC0A6"
  skyDayTop: "#66A4E3"
  skyDayMid: "#9BC7F0"
  skySunsetTop: "#D5825B"
  skySunsetHorizon: "#FECF91"
  grassWarm: "#B5BE67"
  grassTropical: "#6C9A52"
  foliageBeringin: "#528044"
  foliageSunlit: "#7BA853"
  roadTerracotta: "#BC6626"
  roadAsphalt: "#5A5F6B"
  brickCandi: "#B84D30"
  roofTerracotta: "#C45434"
  stonePalace: "#DCD2BF"
  riverBlue: "#4A8FB5"
  shadowDayViolet: "#3E2A42"
  shadowSunsetIndigo: "#3B3468"
  royalCrimson: "#B9332A"
  patihNavy: "#2D3C5C"
  rakyatTeal: "#4E7C60"
  brassGold: "#E7BF31"
  woodWarm: "#9B6434"
  impactYellow: "#FFE855"
  impactRed: "#FF5244"
  impactSplash: "#9CE4FF"
typography:
  sheetTitle: { fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 44px, role: "off-canvas board sheet only" }
  sheetBody: { fontFamily: "Plus Jakarta Sans", fontWeight: 500, fontSize: 16px, role: "off-canvas board sheet only" }
  onScreenVideoText: { role: "none", note: "0% burned-in captions, titles, watermarks, or HUD chrome inside the 1080x1920 video frame" }
spacing:
  frame: 1080x1920
  topSkyClearancePct: 30
  captionRegion: null
  outlineInkPxAtMedium: 7
---

# Sejarah Nyeleneh — visual specification v2 (Kronik Antah Barata)

Upgraded reusable 2.5D-in-3D Nusantara diorama engine and volumetric dynamic 2D cutout character rig live in [assets/toon-stage-v2.js](assets/toon-stage-v2.js) and [assets/puppet-kit-v2.js](assets/puppet-kit-v2.js) (using vendored Three.js r170 ESM and board fonts under `assets/`). Static rendered studies live in [style-board.html](style-board.html) / [style-board.png](style-board.png); playable pilot scene lives in [motion-preview/](motion-preview/) / [motion-preview.mp4](motion-preview.mp4).

## 3D treatment (Tier B+: Rich Textured 2.5D-in-3D Nusantara Diorama)

### Form
- **Rich 4-layer Nusantara 3D diorama (`1 unit = 1 m`, ground plane at `y = 0`):** Upgrades v1's sparse savannah stage into densely layered Indonesian-satire architecture and landscapes with uniform `#130016` plum-black ink outlines (inverted-hull `BackSide` shells on organic forms and crisp `EdgesGeometry` lines on architectural geometry):
  - **Horizon layer:** Twin atmospheric tropical volcanoes, terraced foothill mounds, and drifting matte cel clouds.
  - **Modular Nusantara architecture:** Multi-tiered red-brick *Candi Bentar* split gates with gold lintels and detachable crests, *Joglo/Limasan* Pendopo halls with timber columns and gold *mustaka* finials, 3-tier Civic Bureaucracy Towers, terracotta-roofed village houses, stone river lanterns, plank-and-railing wooden bridges, market awning stalls, and fluttering *umbul-umbul* banners.
  - **Tropical vegetation & satirical props:** Aerial-rooted *beringin* trees, leaning coconut palms, patched asphalt boulevards, terracotta potholed roads with water puddles, bound decree-paper stacks, wooden carts, gilded royal carriages, oversized scales of justice, and giant wooden stamps.
- **Upgraded volumetric dynamic 2D cutout characters (`puppet-kit-v2.js` — ZERO stickmen):** Characters are rendered deterministically per frame onto high-resolution `512 × 640` `CanvasTexture` upright planes (`alphaTest: 0.45`, `transparent: false`) planted cleanly at `y = 0` so they cast real directional 3D shadows while displaying fluid 2D animation:
  - **Power-contrast silhouette hierarchy (Hybrid Editorial Caricature + Expressive Chibi/Storybook):**
    - **Officials / Raja / Patih:** Broad-shouldered, top-heavy satirical caricature silhouettes (`shoulderW` emphasized, pompous jaw/mustache, crimson royal *beskap* or navy official blazer with gold epaulettes, diagonal royal sash, fluttering cape, medals, chunky boots, crown or gold-trimmed *peci*).
    - **Citizens (*Rakyat*) & Guards:** Leaner, nimble expressive chibi/storybook proportions with layered Nusantara clothing (tapered sleeves, woven plaid/batik sarong waist wraps, neck scarves, detailed ribbed bamboo *caping* hats, chunky sandals/shoes, ears, cheeks, and expressive half-lidded cartoon eyes).
  - **Dynamic continuous action kinematics (no static loops):** Characters animate smoothly every frame through **anticipation → action → overshoot → settle**, driven by closed-form functions of time `t`: full volumetric arm/leg stride cycles, torso lean, elastic `squash & stretch` (`sqX` / `sqY`), fluttering capes, eye-dart anticipation (`lookUp`), 2-frame explosive `shocked`/`panic` jaw-drops, and independent flying headgear (`hatPopY` / `hatSpin`) on impact.
  - **Crowd instancing:** Queues and crowds of `>= 8` citizens/guards use `THREE.InstancedMesh` upgraded with volumetric character sprites (`1–2` draw calls for `40–150+` animated figures, staying cleanly under `<= 150` draw calls total per frame).
- **Optional complex 3D hero props:** Multi-part vehicles or mechanisms requiring full 3D camera orbit can be authored headlessly in Blender 5.2 (`blender_kit`) as lightweight `.glb` assets dressed with the same toon gradient + `#130016` outline pipeline.

### Materials
- **Painted-surface cel shading (V2-C standard):** Combines `MeshToonMaterial` 3-step nearest-neighbor `gradientMap` (`THREE.NearestFilter`, `NoColorSpace`) with crisp **procedural painted `CanvasTexture` surface maps** (`SRGBColorSpace`): staggered *Candi* red-brick courses (`TEX_BRICK`), scalloped terracotta roof tiles (`TEX_TILES`), chiseled palace stone blocks (`TEX_STONE`), stacked red-ribboned decree paper edges (`TEX_PAPERS`), and textured ground presets (warm countryside potholed road, patched-asphalt Alun-Alun plaza, and stone terrace + rippling blue river).
- **Flat-swatch color fidelity:** Renderer uses `THREE.SRGBColorSpace` with `THREE.NoToneMapping` so vibrant Nusantara swatches (`#66A4E3`, `#B84D30`, `#528044`, `#E7BF31`, `#FECF91`, `#5A5F6B`) stay vivid and crisp without ACES darkening.
- **Tinted cast shadows (never muddy grey):** Dedicated ground `ShadowMaterial` shifts smoothly from `#3E2A42` cool violet in daylight to `#3B3468` deep indigo at sunset.

### Light and depth
- **Two canonical lighting moods (smoothly cross-faded via `moodMix: 0 → 1`):**
  1. **Tropical Daylight (`moodMix = 0`, default):** Vertical sky dome `#66A4E3 → #9BC7F0 → #DCEAF5`, drifting opaque clouds, high-elevation sun `DirectionalLight` (`2048 × 2048` shadow map, `normalBias: 0.02`, tight shadow frustum), warm-cool `HemisphereLight`, and cool violet cast shadows (`#3E2A42`).
  2. **Dramatic Sunset Pivot (`moodMix = 1`, ironic aftermath & punchline beats):** Warm apricot sky `#D5825B → #F3A46B → #FECF91` with glowing low sun disc, raking low-angle sun casting long deep-indigo shadows (`#3B3468`), and warm lantern glow accents.
- **Deterministic Z-buffer subtle depth of field (`createSubtleDoFComposer`):** 12-tap Poisson disc GLSL shader driven purely by `focusDist(t)` and `focusRange`. Keeps midground heroes razor-sharp while gently softening horizon volcanoes/clouds (`2–4 px`) and close foreground edges (`4–7 px`).

### Camera and movement
- **Format & lens:** `1080 × 1920` (`9:16`), `30 fps`, `PerspectiveCamera` with `fov: 35°–40°` (`near: 0.25`, `far: 160`).
- **Portrait framing discipline:** Pull camera distances cleanly (`z = 11–20` wide, `z = 8.5–11` impact punch-in) so full architecture, flanking banners, and characters sit comfortably inside horizontal safe margins while preserving `~30%` open sky clearance at the top of standard eye-level shots.
- **Snappy comedic camera grammar (v2 signature):** Replaces slow linear drifts with crisp exponential & overshoot curves (`easeInOutExpo`, `easeOutExpo`, `easeOutBack`) across three reusable signature moves:
  1. **Whip-Tilt + Crash-Zoom:** Fast exponential tilt up to a hazard (e.g., wobbling ornament) → snap back → high-speed crash-zoom punch-in (`0.22–0.28 s`) with damped rotational recoil shake on impact.
  2. **Beat-Locked Snap Zooms + Dutch-Tilt Jolt:** Multi-step rhythmic crane punch-ins synced to visual enumerations, accented by brief `±3°–5°` Dutch-angle camera roll jolts on heavy slams.
  3. **Fast Tracking Pan + Whip-Pan Reveal:** Dynamic horizontal tracking alongside sprinting characters → high-speed whip-pan (`0.25 s`, paired with subtle screen-space horizontal speed streaks) to an ironic contrasting subject.
- **Deterministic clock:** Every camera transform, character pose, particle trajectory, DoF focus distance, and impact FX frame derives purely from explicit HyperFrames seek time `t` (`renderAtTime(t)`). Zero `requestAnimationFrame` drift or unseeded `Math.random()`.

### Impact FX & finishing
- **Hybrid 3D + 2D Comic Impact FX (zero text):** Every major comedic collision, stamp slam, or structural collapse layers synchronized physical 3D particles with crisp screen-space comic punch overlays (`drawComicImpactFX`):
  - **3D world-space particles:** Tumbling confetti, exploding decree paper sheets, expanding 3D shockwave dust rings, wooden bridge splinters, and water splash plumes—all computed via closed-form ballistic equations `pos(localT)`.
  - **Screen-space 2D comic overlay (`0%` text):** Brief 2-frame warm **hitstop flash** (`<= 34%` alpha so scene color contrast stays vivid), **radial speed lines** around frame borders during crash-zooms, **jagged comic starbursts & concentric shockwave rings** anchored to the projected impact point, and **horizontal speed streaks** during whip-pans.
- **Clean cinema frame (`0%` text default):** Zero burned-in captions, titles, `[FIKSI]` tags, corner badges, or HUD overlays inside the `1080 × 1920` video master. Subtle warm edge vignette (`<= 16%`).
- **Canonical Thumbnail / Cover Spec (Approved Opsi #1 — *Shock Freeze-Frame Impact*, external `exports/thumbnail.png` only):**
  - **Staging:** Live-rendered Three.js 2.5D-in-3D peak-impact freeze-frame (`1080 × 1920`, `fov: 38°–40°`, subtle `~1.5°` camera roll) pairing one wide-eyed `shocked` hero character (with flying crown/hat, `#FFE855` comic starburst, and radial speed lines) with an unmistakable foreground physical contradiction prop + contrasting bystander, keeping 100% of key faces and headline inside the safe `3:4` IG profile center-crop band (`y = 18%–76%`).
  - **Cover typography (`<= 4` words per `CONTRACT.json` `packaging.max_cover_words`):** Two-line stacked `Bricolage Grotesque` 800 (`~116–122 px` on `1080 × 1920`), slight `-1.5°` tilt, thick `#130016` ink contour (`24 px`) + hard offset drop shadow, **Line 1 `#FFFFFF`** (grand premise) + **Line 2 `#FFE855`** (ironic reversal) placed at `y = 22%–30%` over a soft top scrim (`rgba(19, 0, 22, 0.52) → 0`). Zero watermarks or title-echoing filler.
  - **Template reference:** [thumbnails/thumbnail-drafts.html](thumbnails/thumbnail-drafts.html) (`?thumb=1`) → [thumbnails/thumb-01-gapura-emas.png](thumbnails/thumb-01-gapura-emas.png).

## Audio direction (paired with visual package)
- **Voice-led Indonesian narration:** Brisk, conversational, deadpan mock-archival storyteller (`~2.4–3.2 wps`) with `0.3–0.5 s` comedic breaths before ironic punchlines; resolved via [AUDIO.json](AUDIO.json) (inheriting workspace default `fish_audio` `s3-pro-free` or configured voice).
- **BGM:** Playful `118–128 BPM` comedic pizzicato/marimba/brass orchestral bed, smoothly ducked under speech with micro-dips on snap/impact beats and a cheeky brass fanfare resolve at the closing button.
- **SFX:** Dense, frame-synced comic & physical cues on camera snaps (`whoosh-short`), ribbon snips/reveals (`pop`, `sparkle`), heavy slams/bonks/collapses (`impact-bass-1`), flying papers/splashes, and finale cadence (`chime`). Mix target: `-15.5` to `-13.0 LUFS`, true peak `<= -0.5 dBTP`.

## Assets & provenance
- **3D Runtime & Fonts:** Vendored Three.js r170 ESM (`assets/vendor/`) and SIL OFL 1.1 sheet fonts (`assets/fonts/BricolageGrotesque-Bold.ttf`, `assets/fonts/PlusJakartaSans-Variable.ttf`).
- **Upgraded v2 Kits:** [assets/puppet-kit-v2.js](assets/puppet-kit-v2.js) (volumetric caricature + chibi/storybook dynamic character engine) and [assets/toon-stage-v2.js](assets/toon-stage-v2.js) (painted-texture Nusantara 3D architecture/landscape builders, snap camera curves, Z-buffer DoF composer, and screen-space comic impact FX overlay).
