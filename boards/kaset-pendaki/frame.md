---
name: Kaset Pendaki
version: 3
status: approved
medium: 3d-threejs
provenance: "shortform-board/templates/low-poly (adapted from https://github.com/artemnovitckii/claude-animation-skills, MIT; see assets/LICENSE-UPSTREAM.txt)"
visualMedium:
  lock: "3D PS1/N64 retro low-poly Three.js WebGL rendered internally at 360x640 (3x nearest-neighbor upscale) with vertex-snap wobble and 15-bit Bayer dithering, adapted to recovered 2000s NightShot Hi8 camcorder playback, warm basecamp amber contrast, and forensic pause-zoom field notes"
  construction: "deterministic Three.js WebGL kit (assets/ps1-kit.js + assets/vendor/three.module.js) with flatShading low-poly primitives, ps1() vertex-snap + 4x4 Bayer 15-bit dither shader patch, 16-64px NearestFilter procedural pixel textures, 5x7 bitmap diegetic signs, and a crisp 1080x1920 2D overlay layer for Hi8 HUD, projected red forensic brackets, tactile PAMALI LERENG field-note slips, and captions"
  camera: "full 30fps deterministic PerspectiveCamera (fov 50-54, tight linear fog matching night/amber backdrop) driven purely by HyperFrames seek time t, slow handheld camcorder breathe, OTS trail tracking, passing foreground pine/mist wipes, damped freeze-jolt optical zoom on II PAUSED, and analog transitions (T01-T08)"
  exclusions: "smooth modern PBR shading, anti-aliased high-poly renders, bloom or post-processing glow, gore or rubber monsters, screaming jumpscares, generic neon-bordered dark UI boxes, scale(0) card pop-ins, fake FPS/BPM/slide-deck counters"
colors:
  nightVoid: "#050906"
  phosphorDeep: "#0B140D"
  phosphorMid: "#1E3022"
  phosphorWash: "#445E48"
  phosphorLit: "#A6C2A7"
  flashPale: "#DCF0DA"
  inkLine: "#0A100B"
  alertRed: "#D93B30"
  alertSoft: "#EF7A70"
  pamaliAmber: "#E2AA59"
  basecampBg: "#12100D"
  basecampWarm: "#5A3B27"
  noteCardBg: "#101611"
  dawnMist: "#A9B8B4"
typography:
  display:
    fontFamily: Oswald
    fontWeight: 700
    fontSize: 76px
    letterSpacing: "-0.01em"
  timecode:
    fontFamily: IBM Plex Mono
    fontWeight: 600
    fontSize: 30px
  pamaliTitle:
    fontFamily: IBM Plex Mono
    fontWeight: 600
    fontSize: 28px
  pamaliBody:
    fontFamily: Plus Jakarta Sans
    fontWeight: 500
    fontSize: 32px
    lineHeight: 1.35
  caption:
    fontFamily: Plus Jakarta Sans
    fontWeight: 600
    fontSize: 48px
    lineHeight: 1.28
  diegeticSign:
    fontFamily: Bitmap5x7
    fontWeight: 700
spacing:
  unit: 8px
  frame: 1080x1920
  internalRender: 360x640
  upscaleFactor: 3
  safeMarginX: 64px
  hudTopY: 72px
  scrubberY: 1412px
  pamaliCardMaxWidth: 804px
components:
  caption:
    referenceCanvas: 1080x1920
    fontFamily: Plus Jakarta Sans
    fontWeight: 600
    fontSize: 48px
    region: [64, 1460, 952, 230]
    background: "rgba(5, 9, 6, 0.95)"
    baseColor: "#EEF6EE"
    amberHighlight: "#E2AA59"
    alertHighlight: "#EF7A70"
    textAlign: center
  heroFraming:
    referenceCanvas: 1080x1920
    usableStage: "x=64..1016, y=150..1380"
    occupancyTarget: "45-68% of frame height for primary hiker, elder, landmark, or locked anomaly"
    captionClearance: "at least 60px above y=1460"
---

# Kaset Pendaki — visual specification v3 (Low-Poly PS1 3D)

Reusable visual system for fictional Indonesian mountain-hiking horror built on the `low-poly` PS1 retro 3D template (`shortform-board/templates/low-poly`), adapted to **Kaset Pendaki**'s recovered 2000s NightShot Hi8 phosphor-green palette, warm basecamp amber contrast, and forensic `II PAUSED` / `PAMALI LERENG` field-note analysis.

Reusable 3D kit and scenes: [assets/ps1-kit.js](assets/ps1-kit.js), [assets/ps1-scenes.js](assets/ps1-scenes.js), vendored Three.js in [assets/vendor/](assets/vendor/), upstream MIT attribution in [assets/LICENSE-UPSTREAM.txt](assets/LICENSE-UPSTREAM.txt), static studies in [style-board.html](style-board.html) -> [style-board.png](style-board.png), and playable pilot in [motion-preview/index.html](motion-preview/index.html) -> [motion-preview.mp4](motion-preview.mp4).

## 1. Reusable 3D treatment (PS1 Low-Poly + NightShot Hi8)

| Decision | Reusable direction |
| --- | --- |
| **Form** | Chunky PS1/N64 low-poly silhouettes built from boxes, cones, cylinders, and low-segment primitives (`4–8` radial segments) with `flatShading: true` so polygon facets catch IR flash and tungsten light crisply. Scene scale: `1 unit = 1 meter` (adult hiker `~1.70 m` tall, carrier pack `~0.75 m`, A-frame tent `~1.45 m` ridge height). |
| **Materials** | `MeshLambertMaterial` and `MeshBasicMaterial` patched via `ps1(material)` in `assets/ps1-kit.js`: screen-space vertex snapping to the internal half-resolution grid (`vec2(180.0, 320.0)`) and 4x4 Bayer-matrix 15-bit colour dithering (`31.0` levels per RGB channel). Procedural canvas textures drawn at `16–64 px` with `NearestFilter` and `generateMipmaps = false` (pine bark, pine needles, mossy soil, timber planks, woven bamboo, tent flysheet, nylon carrier, windbreaker, peci, sarong). No PBR roughness/metalness reflections or smooth high-res maps. |
| **Light and depth** | Two distinct motivated lighting moods with tight linear fog (`THREE.Fog(fogHex, near, far)`) matching `scene.background` so distant pines dissolve into oppressive darkness: (1) **NightShot IR mode** (`#050906` / `#0B140D` fog, `near: 2.2, far: 13.5`) lit by a camera-mounted cold phosphor-green IR flash (`#DCF0DA` / `#A6C2A7` `PointLight` + `SpotLight` headlamp cone) and minimal ambient (`#1E3022`), and (2) **Basecamp Amber mode** (`#12100D` fog, `near: 3.0, far: 16.0`) lit by a swaying warm tungsten hanging bulb (`#E2AA59` `PointLight`) with dark timber shadow fill (`#3B2618`). Grounded dark contact shadow discs under feet, boots, tables, and props. |
| **Camera and movement** | `THREE.PerspectiveCamera` (`fov: 50–54`, aspect `360/640`, `near: 0.08, far: 60`) evaluated purely as a deterministic function of HyperFrames seek time `t` (`renderAt(t)` — zero `requestAnimationFrame`, zero `Math.random` per frame). Slow deliberate handheld camcorder breathe (`0.015–0.03 m`), OTS trail tracking behind the carrier pack, passing foreground pine trunks/mist for temporal wipes, restrained character motion (head turn, breath rise, swaying bulb, fluttering red cloth), and a damped tape-stop optical zoom (`fov` tighten + micro-jolt) on `II PAUSED`. |
| **Finishing and annotations** | Render WebGL internally at `360 x 640` (`antialias: false`, `pixelRatio: 1`) and display at `1080 x 1920` via CSS `image-rendering: pixelated; image-rendering: crisp-edges`. No bloom or modern post-processing. Layer a crisp `1080 x 1920` 2D overlay canvas on top for subtle Hi8 scanlines (`6px` pitch, `14–18%` alpha), lens vignette, diegetic camcorder HUD (`● REC · SP` / `II PAUSED`, timecode, analog scrubber), 3D-projected `#D93B30` forensic brackets (`worldPos.project(camera)`), tactile `PAMALI LERENG` field-note slip, and `Plus Jakarta Sans` captions in `[64, 1460, 952, 230]`. Diegetic in-world signs (`POS 3`, `BASECAMP`) use the `5x7` bitmap pixel font baked onto low-res textures. |

### Core PS1 shader recipe (`assets/ps1-kit.js`)

Every scene material passes through `ps1(material)`:
- **Vertex snap:** quantizes `gl_Position.xy / gl_Position.w` to `vec2(180.0, 320.0)` inside `#include <project_vertex>` for authentic PS1 vertex wobble.
- **15-bit Bayer dither:** applies a 4x4 Bayer threshold matrix inside `#include <dithering_fragment>` and quantizes RGB to `31` levels per channel, giving NightShot fog gradients authentic retro banding and grit.

## 2. Inhabited 3D environments, character craft & cultural specificity

Empty primitive planes and generic capsules are prohibited:

1. **NightShot Mountain Trail & Camp (`#050906` -> `#DCF0DA`):** Layered low-poly pine groves with gnarled trunks and stacked conical needle tiers, uneven mossy dirt trail with scattered rocks, wooden `POS 3 · 2.640 MDPL` bitmap-font signpost, drifting low-poly mist planes, and a motivated camera IR flash or headlamp cone. Tent interiors stage an actual 3D A-frame shelter with translucent ribbed flysheet walls, ridge poles, center zipper seam, sleeping mat, lantern, and a dark human silhouette standing outside against the back wall.
2. **Basecamp Amber Contrast Mode (`#12100D` -> `#E2AA59`):** Pre-hike warning scenes with local residents or *juru kunci* shift to warm tungsten porch/warung light so the human world contrasts starkly against the cold NightShot mountain. Populate the 3D porch with timber plank walls, bamboo railing, framed pixel-art mountain trail map poster, wooden table with metal thermos and steaming coffee glass, and a gently swaying overhead hanging bulb.
3. **Low-Poly Indonesian Character Craft (`buildHiker`, `buildMbahJuruKunci`):** Chunky flat-shaded PS1 figures with unmistakable Indonesian hiking and local gear — 50–60L carrier pack with rolled foam sleeping mat strapped on top, hooded windbreaker jacket, knit beanie, headlamp unit on forehead with glowing lens, trekking boots; basecamp elders wear a black *peci*, weathered jacket, and patterned woven *sarong*.
4. **Uncanny Restraint (`buildUncannyFigure`):** Supernatural presences remain motionless, human-proportioned, featureless dark silhouettes positioned at the outer edge of the IR flash cone, between deep pine trunks, or looming behind translucent tent fabric — never gore, glowing neon eyes, or cartoonish monsters.

## 3. Diegetic camcorder HUD, tactile `PAMALI LERENG` field-note card & `dom_lint.py` compatibility

- **Canvas stack:** `1080 x 1920` composition hosting `<canvas id="gl" width="360" height="640">` (CSS-scaled 3x with `image-rendering: pixelated`) beneath `<canvas id="hud" width="1080" height="1920">` (crisp 2D analog HUD, brackets, `PAMALI LERENG` slip, and captions).
- **Intentional Diegetic Camcorder Chrome (Board Chrome Contract):**
  - Top-left (`x = 64px, y = 72px`): Active recording badge (`● REC · SP` in `#DCF0DA` with `#D93B30` blinking tally dot) OR playback freeze pill (`II PAUSED` with `#D93B30` border and red phosphor tint).
  - Top-right (`x = 1016px, y = 72px`): Context readout (`NIGHTSHOT`, `BASECAMP`, `2.640 MDPL`, or `ZOOM 2X · POS 3`) in `IBM Plex Mono 30px`.
  - Lower tape strip (`y = 1360–1422px`, over a grounded bottom scrim above the caption band): Date/timecode (`12 NOV 2003 · 02:18:44`) and thin analog scrubber (`#253828` track, `#D93B30` / `#E2AA59` progress fill, playhead dot).
  - **Gate G5 (`dom_lint.py`) Compatibility:** Diegetic camcorder HUD renders on the 2D `<canvas id="hud">` layer (or any DOM chrome is tagged `data-board-chrome`). Never include fake `FPS`, `BPM`, or `01 / 05` slide-deck counters. Expose non-caption readable text blocks (episode display title & `PAMALI LERENG` slip) via `window.TEXTS(t)` so `dom_lint.py` `readcheck` verifies reading hold times (`>= 0.50s + 0.28s * words`).
- **Forensic Pause & Tactile `PAMALI LERENG` Field-Note Slip:**
  - On `II PAUSED`, four crisp `#D93B30` forensic corner brackets (`8px` stroke) snap (`1.24x -> 1.0x`, `0.26s expo.out`) onto the 3D anomaly's screen-projected bounding box (`worldPos.project(camera)`), accompanied by a damped tape-stop jolt.
  - A self-drawing leader line grows from the bracket into a compact, non-blocking notched archival micro-slip (`#101611` at `84%` opacity, `9px` amber left spine tab, notched top-right corner, `<= 500 x 160px`, tucked cleanly in the lower-right safe zone above `y = 1320px` with 1–2 ultra-short lines `<= 8` words so it never covers the hero face or silhouette).
  - **No `scale(0)` pops:** Enters via vertical clip-reveal + subtle settle (`1.03x -> 1.0x`) and holds dead still while read.

## 4. Shot grammar & motion personality (*Atmospheric / Uncanny PS1 Camcorder*)

Rotate shot scales across every episode (`max_same_shot_run <= 2`, `max_push_streak <= 2`, `first_motion <= 0.6 s`, `longest_static <= 2.5 s`):
1. **Direct-Flash NightShot Close-Up (Hook):** Tight low-poly framing on a hiker turning sharply toward the camcorder's IR flash while a motionless 6th figure stands deep in the fog behind them.
2. **Basecamp Amber Medium Shot:** *Juru kunci* seated at the warm wooden porch table beneath a swaying tungsten bulb delivering the local taboo.
3. **Over-the-Shoulder Trail POV:** Camera tracks behind the hiker's carrier pack as their headlamp sweeps dark pine trunks and a fluttering red boundary cloth (*kain merah*).
4. **Wide Ridge / Camp / Dawn Silhouette:** Distant hikers or glowing tent walls in heavy PS1 fog conveying isolation and cold morning aftermath.
5. **Forensic `II PAUSED` Optical Zoom:** Smooth deterministic `fov` / dolly tighten onto the frozen 3D anomaly with projected red brackets and the `PAMALI LERENG` field-note slip.

## 5. Analog transition vocabulary (`T01`–`T08`) & anti-bias rules

Episodes use at least 3 of 4 transition families (no back-to-back ID repeats, max 3 uses per ID, zero unintended blank frames):
- **Tape Transport (`T01` Hi8 tracking-tear horizontal band shift, `T02` VHS static snow burst)** — scene/time jumps between trail and basecamp.
- **Spatial / Occluder (`T05` headlamp flare wash, `T06` passing 3D foreground pine/mist wipe-by)** — continuous trail progression.
- **Forensic Lock (`T07` IR exposure dip & snap, `T08` tape-stop jolt into `II PAUSED` freeze-lock)** — climax reveal.
- **Atmospheric Dissolve (`T03` phosphor-to-amber color crossfade, `T04` fog-bank luminance dissolve)** — dawn aftermath and eerie pauses.

## 6. Typography, captions & audio discipline

- **Fonts:** `Oswald 700` (display hook title & thumbnail headline), `IBM Plex Mono 600` (HUD timecode, `II PAUSED`, `PAMALI LERENG` header), `Plus Jakarta Sans 500/600` (field-note body & captions), plus `Bitmap5x7` pixel font for diegetic 3D world signs.
- **Captions:** Fixed lower band `[64, 1460, 952, 230]`, 1–2 short lines (`Plus Jakarta Sans 600`, `48px`, auto-fit within `952px`), `#EEF6EE` base with `#E2AA59` amber or `#EF7A70` red emphasis on key phrases, backed by `rgba(5, 9, 6, 0.95)` scrim.
- **Audio:** Calm Indonesian storyteller narration (`AUDIO.json`, `-15.5..-12.5 LUFS`, `<= -0.5 dBTP`), frame-aligned tape/glitch/footstep/bass SFX from `media-use`, and ultra-restrained nocturnal mountain wind/tape-hum bed with pre-pause dip.

## 7. Episode thumbnail & Google Drive deliverable (Option A — Forensic NightShot Tape Frame)

Every episode authors a fresh, standalone `1080 x 1920` Option A **Forensic NightShot Tape Frame** thumbnail (`video/thumbnail.html` -> `exports/thumbnail.png`, never a raw video-frame grab):
- Dedicated PS1 3D NightShot close-up render of the hiker + subtle background anomaly locked in `#D93B30` forensic brackets,
- Top `II PAUSED` + `ZOOM 2X` camcorder HUD,
- 2-line `Oswald 700` headline + tilted amber `PAMALI` archival stamp inside the central `1:1` safe zone (`y = 420..1500`),
- Zero subtitles/captions.
