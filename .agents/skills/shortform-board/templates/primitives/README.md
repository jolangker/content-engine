# Reusable Shot Primitives

Adapted from [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) (MIT License; see `../LICENSE-UPSTREAM.txt`).

Unlike the 6 full visual style templates, these 3 files are **specialized shot primitives**—reusable single-purpose visual patterns meant to be embedded into a board's motion vocabulary or used as reference shots inside multi-scene episodes (e.g., a stat reveal, a route transition, or a 3D exploded cutaway).

| Primitive | File | Medium | What it demonstrates | Best fit in `content-engine` |
| --- | --- | --- | --- | --- |
| `graph` | [graph.html](graph.html) | 2D SVG + GSAP | Smooth Catmull-Rom line drawing itself while a hero tabular number counts up with the tip, ending in a halo pulse and dashed drop line (light or dark mode). | Data beats, growth/decline reveals, 10-year simulation curves (`dua-dunia`, finance/stats boards). |
| `map-route` | [map-route.html](map-route.html) | 3D Three.js | Isometric white procedural city with river/bridges/parks, self-drawing rounded route, follow-cam pull-back, pin drop, live ETA countdown, and destination card. | Location/journey beats, logistics, local-scale explainers, travel/history timelines. |
| `breakdown` | [breakdown.html](breakdown.html) | 3D Three.js + SVG overlay | Dark-studio `RoomEnvironment` PBR exploded-view assembly lifting layer-by-layer with projected SVG leader lines and numbered monospace callouts (`01`..`06`). | Hardware/mechanism teardowns (`di-balik-benda`, product/engineering explainers). |

## Usage rules

1. Treat these files as **reference treatments, not standalone renders**: wire their relative `vendor/` (GSAP, Three.js) and `fonts/` paths to the target HyperFrames project's local dependencies and `assets/fonts/`, and re-skin their palette (`--bg`, `--fg`, `--accent`) and fonts to match the active board's `frame.md` before shipping.
2. Never invent data in `graph` or technical specs in `breakdown`; verify every number via `shortform-production/references/research.md`.
3. For 3D primitives (`map-route`, `breakdown`), follow `shortform-production/references/threejs.md` and offload heavy WebGL renders to Colab when building full episodes.
