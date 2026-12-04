---
name: Low-Poly PS1 Retro 3D (Template)
version: 1
status: template
medium: 3d-threejs
provenance: https://github.com/artemnovitckii/claude-animation-skills (skills/low-poly, MIT)
colors:
  ground: "#3A2A1F"
  fog: "#4A3426"
  caption: "#FFF21A"
  captionStroke: "#000000"
  warmPlaster: "#D9BE8F"
  concrete: "#9C9282"
  wood: "#8A5A34"
  tactileAccent: "#E2B11C"
  eveningSky: ["#FFD27A", "#F8A65F", "#DB7A5E", "#7F5268"]
typography:
  caption: { fontFamily: Inter, fontWeight: 700, fontSize: 50px, lineHeight: 1.1, letterSpacing: "0.05em", textTransform: lowercase }
  diegeticSign: { fontFamily: Bitmap5x7, fontWeight: 700 }
spacing:
  frame: 1080x1920
  internalRender: 360x640
  upscaleFactor: 3
  captionTop: 1272px
  captionRegion: [60, 1250, 880, 110]
---

# Low-Poly PS1 Retro 3D — visual template

Reference implementation: [reference.html](reference.html) (HyperFrames + Three.js WebGL with custom PS1 shader patch).
Best suited for nostalgic, eerie, historical, animal, or bittersweet true-story shorts.

## Reusable 3D treatment

| Decision | Reusable direction |
| --- | --- |
| Form | Chunky PS1/N64 low-poly silhouettes built from simple boxes, cones, cylinders, and low-segment primitives; flat shading (`flatShading: true`) with deliberately visible polygon edges. |
| Materials | `MeshLambertMaterial` and `MeshBasicMaterial` patched via `onBeforeCompile`: screen-space vertex snapping to the internal half-resolution grid (`vec2(180.0, 320.0)`) and 4x4 Bayer-matrix 15-bit colour dithering (`31.0` steps). Procedural canvas textures drawn at `16–64 px` with `NearestFilter` and mipmaps disabled. |
| Light and depth | Warm, flat nostalgic lighting paired with tight linear fog (`scene.fog = new THREE.Fog(color, 10, 30)`) that matches the background colour so distant geometry dissolves into atmosphere. |
| Camera and movement | Wide lens (`fov: 52`) placed close to the subject; slow, deliberate camera pans/breaths, passing foreground occluders (vehicles, doors, crowds) for temporal wipes, and minimal restrained subject movement (head turn, subtle idle). |
| Finishing and annotations | Render WebGL internally at `360 x 640` (`antialias: false`, `pixelRatio: 1`) and display at `1080 x 1920` via CSS `image-rendering: pixelated; image-rendering: crisp-edges`. No bloom or modern post-processing. Diegetic signs use a 5x7 bitmap pixel font; captions are small yellow lowercase Inter 700 (`#FFF21A`) with a crisp 3px black outline at `y: 1272` (~66% down), no trailing period. |

## Core PS1 shader recipe

Every scene material passes through the `ps1(material)` patch in `reference.html`:
- **Vertex snap:** quantizes `gl_Position.xy / gl_Position.w` to `vec2(180.0, 320.0)` inside `#include <project_vertex>` to create authentic PS1 vertex wobble.
- **15-bit Bayer dither:** applies a 4x4 Bayer threshold matrix inside `#include <dithering_fragment>` and quantizes RGB to `31` levels per channel.

## Framing, captions, and pacing

- `1080 x 1920`, `30 fps`. Keep the hero subject slightly off-center or framed against recognizable architectural planes (platform, street corner, room) so pixel edges stay legible.
- Captions: lowercase, no full stops, 3–6 words per beat, yellow `#FFF21A` with solid black outline (`text-shadow` 8-way 3px).
- Pacing: calm and deliberate; use passing foreground geometry or hard cuts between time-lapsed states (e.g., spring petals -> winter snow) to convey elapsed time visually.

## Adapting this template to a new board

1. Preserve the 4 signature rules: `360x640` 3x nearest-neighbor canvas, `ps1()` vertex-snap + Bayer dither shader, `16–64px` procedural nearest-filtered textures, and small yellow outlined captions.
2. Swap the environment palette/fog colour per episode mood (warm sepia station, cold blue sea, muted green forest, dark interior).
3. Pair with `shortform-production/references/threejs.md` and Colab GPU/CPU offload when rendering multi-shot episodes.
