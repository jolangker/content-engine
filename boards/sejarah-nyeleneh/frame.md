---
name: Sejarah Nyeleneh — Kronik Antah Barata
version: 3
status: approved
medium: 2.5d-cutout-multiplane-parallax
provenance: Visual v3 evolution of Sejarah Nyeleneh (upgraded from v2 Three.js 2.5D-in-3D toon diorama, archived under revisions/v2/) into a tactile 6-layer 2.5D Cutout Multiplane Parallax cinema stage with optical Depth of Field, painted Nusantara textures, living midground worlds, 3-angle camera variety, and a fluid 2-bone 3/4 articulated expressive character rig (M1 Snappy Cartoon physics).
colors:
  ink: "#191220"
  skinWarm: "#F5DBC0"
  skinShade: "#E2BF9F"
  skyDayTop: "#468FC9"
  skyDayMid: "#9FD0EA"
  skyDayHorizon: "#F6ECD4"
  skySunsetTop: "#C26444"
  skySunsetMid: "#F0A465"
  skySunsetHorizon: "#FDE2A0"
  grassMid: "#6A9D65"
  grassNear: "#5B8F52"
  foliageForeground: "#182E1C"
  brickCandi: "#BD4B2E"
  roofTerracotta: "#C65435"
  stonePlaza: "#CFC3A8"
  shadowDay: "#261C30"
  shadowSunsetIndigo: "#3B3468"
  royalCrimson: "#BD342B"
  patihNavy: "#2E4366"
  hakimMaroon: "#63263B"
  rakyatTeal: "#4E7C60"
  brassGold: "#ECB934"
  woodWarm: "#9C6234"
  impactYellow: "#FFE855"
  impactRed: "#FF5244"
  sweatBlue: "#8FE0FF"
typography:
  sheetTitle: { fontFamily: "Bricolage Grotesque", fontWeight: 700, fontSize: 48px, role: "off-canvas board sheet & external cover only" }
  sheetBody: { fontFamily: "Plus Jakarta Sans", fontWeight: 500, fontSize: 16px, role: "off-canvas board sheet only" }
  onScreenVideoText: { role: "none", note: "0% burned-in captions, titles, watermarks, or HUD chrome inside the 1080x1920 video frame" }
spacing:
  frame: 1080x1920
  logicalCanvas: 360x640
  topSkyClearancePct: 30
  captionRegion: null
---

# Sejarah Nyeleneh — visual specification v3 (2.5D Cutout Multiplane Parallax)

Reusable 6-layer 2.5D Cutout Multiplane Parallax stage engine and fluid 2-bone 3/4 articulated character kit live in [assets/stage-25d-v3.js](assets/stage-25d-v3.js) and [assets/puppet-kit-v3.js](assets/puppet-kit-v3.js) (using board SIL OFL fonts under `assets/fonts/`). Static rendered studies live in [style-board.html](style-board.html) / [style-board.png](style-board.png); playable 25.0 s pilot scene lives in [motion-preview/](motion-preview/) / [motion-preview.mp4](motion-preview.mp4).

## Visual thesis & craft principles (v2 → v3)

Visual v3 replaces v2's WebGL 3D block diorama and front-facing sprite cutouts with a **single-screen, tactile 6-layer 2.5D Cutout Multiplane Parallax** cinema language built specifically for satirical Nusantara storytelling:

- **One unified full-screen scene per shot (zero split-screen cutaways):** Every shot fills the full `1080 × 1920` portrait canvas as one cohesive environment. Scene or perspective shifts happen through decisive full-screen cuts, horizontal whip-pans, or sunset cross-dissolves—never dual top/bottom split screens.
- **Tactile lineless Nusantara architecture + crisp expressive characters:** Backgrounds, terrain, and monumental Nusantara architecture (*Candi Bentar*, *Joglo/Pendopo*, 3-tier Civic Bureaucracy Towers) use **lineless layered paper-cutout depth** enriched with procedural painted textures (staggered terracotta bricks, scalloped roof tiles, weathered plaza stone), soft layered drop shadows, and warm directional rim-lights. Characters retain clean `#191220` ink contours so facial expressions read instantaneously at phone scale.
- **Unified paper grain & lens polish:** Every frame finishes with a subtle procedural archival paper grain overlay and warm edge vignette (`<= 16%`) so all 6 depth planes feel printed on the same physical medium.

## 6-layer multiplane depth stack & optical DoF

Every scene distributes geometry across six explicit Z-depth planes driven by `createMultiplaneStage(ctx, pixelW, pixelH, { camX, camY, zoom, roll })`. Both parallax speed (`z`) and optical Depth-of-Field blur (`ctx.filter = blur(...)`, scaled automatically to `pixelW / 360`) separate near, hero, and far layers:

| Layer | Z-Depth | Optical DoF Blur (at `360×640` logical) | Contents & visual role |
| --- | --- | --- | --- |
| **L1 · Sky** | `0.00` | `0 px` | Smooth vertical gradient cross-fading between Tropical Daylight (`#468FC9 → #9FD0EA → #F6ECD4`) and Apricot Sunset (`#C26444 → #F0A465 → #FDE2A0`). |
| **L2 · Far Horizon** | `0.16–0.25` | `2.0–3.2 px` | Twin Nusantara volcanoes, low glowing sunset disc, drifting matte clouds, gliding distant birds, and soft aerial haze veil. |
| **L3 · Living Midground** | `0.45–0.52` | `1.1–1.8 px` | Rolling hills, distant Joglo roofs, fluttering *umbul-umbul* banners, market awning stalls, and animated caping-wearing citizen crowd silhouettes reacting in unison. |
| **L4 · Architecture & Ground** | `0.72–0.82` | `0 px` *(sharp)* | Tactile painted-brick *Candi Bentar*, scalloped-tile *Pendopo* / Bureaucracy Tower, weathered stone plazas, potholed roads, tilting carts, red carpets, volumetric god-rays, and tinted cast shadows. |
| **L5 · Hero Action Plane** | `1.00` | `0 px` *(razor-sharp)* | 2-bone 3/4 articulated *Antah Barata* characters, active props (giant scissors, oversized stamp, gavel, scales of justice), comic impact starbursts, and drifting sunlit dust motes. |
| **L6 · Near Foreground Lens** | `1.65–1.72` | `4.2–5.0 px` | Creamy out-of-focus foreground tropical beringin fronds, stone balustrades, or hurtling decree papers sweeping fast across lens edges during camera pans/dollies. |

## Fluid 2-bone 3/4 articulated character rig (`puppet-kit-v3.js`)

Replaces rigid single-segment arms and front-locked heads with **M1 Snappy Cartoon Physics**:

- **2-bone articulated limbs (`draw2BoneLimb`):** Every character has shoulder → elbow → wrist → hand and hip → knee → shin → articulated boot segments, enabling genuine full-body sprint cycles, leaning skids, crouching anticipation coils, mid-air panic leaps with kicking legs, and elastic landing rebounds.
- **Continuous 3/4 head rotation (`headTurn: -1..+1`):** Eyes (foreshortened asymmetrically), eyebrows, sculpted nose contour, rosy cheeks, mustaches, mouths, far-ear tuck, and headgear all shift in spherical perspective as characters turn to run, peer at hazards, or dart suspicious glances.
- **Poseable hands (`drawHandPose`):** Four explicit hand silhouettes (`fist`, `point`, `open`, `splay`) so boasting officials point dramatically, gripping hands hold scissors/stamps/gavels cleanly, and panicked characters throw splayed fingers into the air.
- **Living facial acting & delayed secondary motion:** Natural blinks, directional pupil look-targets (`lookX`, `lookY`) for eye-dart anticipation, 8 expressive states (`smug`, `laugh`, `deadpan`, `lookUp`, `shocked`, `panic`, `guilty`, `strain`), elastic squash-and-stretch (`0.80–1.22`), 2–3 frame motion smear arcs on fast snips/slams, multi-curve billowing capes, independent spinning/popping headgear, and dynamic air-scaled ground shadows.
- **5 canonical *Antah Barata* roles:** Broad-shouldered editorial caricatures (**Raja**, **Patih**, **Hakim**) paired with nimble expressive storybook silhouettes (**Rakyat**, **Aparat/Guard**).

## Camera-angle variety & motion grammar

Never chain repetitive eye-level horizons across consecutive beats (`storyboard.max_same_shot_run: 2`). Episodes continuously rotate four distinct portrait camera grammars:

1. **Low-Angle Looming Shot (`horizon ~76–80%`):** Tilts upward at towering painted-brick gates, monuments, or pompous officials backed by volumetric god-rays to satirize official grandiosity.
2. **Elevated High-Angle Plaza/Crowd Shot (`horizon ~24–30%`):** Looks down across expansive textured stone courtyards, winding citizen queues, or sprawling paper stacks before dollying smoothly down onto the active bureaucrat.
3. **Extreme Close-Up 3/4 Facial Acting (`zoom 1.75–1.95×`):** Fills the frame with one expressive character face so subtle 3/4 head turns, guilty eye darts, sweat drops, and eyebrow twitches land comedic reversals without a single burned-in word.
4. **Symmetrical Sunset Crane Pull-Back:** Smooth cross-dissolve (`0.55–0.65 s`) into warm apricot sunset + deep indigo cast shadows (`#3B3468`) pulling steadily backward through parting foreground foliage to expose ironic aftermath.

**Signature camera moves & impact accents:**
- **Lateral Parallax Pan & Dolly-In** across all 6 Z-layers.
- **Whip-Pan Transition** (`0.25–0.30 s`) paired with subtle screen-space horizontal speed streaks.
- **Beat-Locked Dutch-Tilt Jolt (`±3.5°–4.5°`) & Crash-Zoom** paired with damped camera recoil shake, brief warm hitstop flash (`<= 34%` alpha), radial speed lines, and 0%-text comic starbursts (`drawComicImpactFX`).
- **Deterministic clock (`renderAt(t)`):** Every camera transform, character joint, 3/4 head turn, particle trajectory, and transition derives strictly from explicit seek time `t` (`0` pixel diff on arbitrary forward/backward HyperFrames seeks).

## Clean frame & canonical cover / thumbnail spec

- **Clean cinema video master (`captions.region: null`):** `0%` burned-in spoken captions, title cards, `[FIKSI]` watermarks, or HUD chrome inside the `1080 × 1920` video frame.
- **Canonical Thumbnail / Cover Spec (Approved Opsi #1 — *Shock Freeze-Frame Impact*, external `exports/thumbnail.png` only):**
  - **Staging:** Live-rendered v3 2.5D Multiplane peak-impact freeze-frame (`1080 × 1920`, subtle `1.5°` Dutch roll) featuring a large 3/4 `panic`/`shocked` Raja (with flying crown, splayed hands, `#FFE855` comic starburst, and radial speed lines) framed against the looming painted-brick *Candi Bentar*, fallen golden finial, and blurred foreground fronds—keeping 100% of faces and cover typography safely inside the `3:4` IG profile center-crop band (`y = 18%–76%`).
  - **Cover typography (`<= 4` words per `CONTRACT.json` `packaging.max_cover_words`):** Two-line stacked `Bricolage Grotesque` 800 (`~116–122 px` on `1080 × 1920`), slight `-1.5°` tilt, thick `#191220` ink contour (`24 px`) + hard offset drop shadow, **Line 1 `#FFFFFF`** (grand premise) + **Line 2 `#FFE855`** (ironic reversal) over a soft top scrim (`rgba(25, 18, 32, 0.52) → 0`).
  - **Template reference:** [thumbnails/thumbnail-drafts.html](thumbnails/thumbnail-drafts.html) → [thumbnails/thumb-01-gapura-emas.png](thumbnails/thumb-01-gapura-emas.png).

## Audio direction (paired with visual package)

- **Voice-led Indonesian narration:** Brisk, conversational, deadpan mock-archival storyteller (`~2.4–3.2 wps`) with `0.3–0.5 s` comedic breaths before ironic punchlines; resolved via [AUDIO.json](AUDIO.json) (`fish_audio` `s3-pro-free` default).
- **BGM:** Playful `118–128 BPM` comedic pizzicato/marimba/brass orchestral bed, smoothly ducked under speech with micro-dips on impact beats and a playful brass cadence resolve at the closing button.
- **SFX:** Dense, frame-synced comic & physical cues on camera whip-pans (`whoosh-short`), ribbon snips/reveals (`pop`, `sparkle`), heavy slams/bonks (`impact-bass-1`), flying papers, and finale cadence (`chime`). Mix target: `-15.5` to `-13.0 LUFS`, true peak `<= -0.5 dBTP`.

## Assets & provenance

- **Sheet & Cover Fonts (SIL OFL 1.1):** `assets/fonts/BricolageGrotesque-Bold.ttf`, `assets/fonts/PlusJakartaSans-Variable.ttf`.
- **Reusable v3 Kits:** [assets/puppet-kit-v3.js](assets/puppet-kit-v3.js) (fluid 2-bone 3/4 articulated Nusantara character engine) and [assets/stage-25d-v3.js](assets/stage-25d-v3.js) (6-layer multiplane parallax & optical DoF camera, procedural tactile painted textures, Nusantara cutout architecture builders, lighting moods, and 0%-text comic impact FX).
- **Archived Previous Revisions:** v1 (`video-to-board` original) under [revisions/v1/](revisions/v1/) and v2 (Three.js 2.5D-in-3D toon diorama) under [revisions/v2/](revisions/v2/).
