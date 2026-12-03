# Visual style templates and shot primitives

`shortform-board` ships a curated catalog of reusable **visual style templates** and **shot primitives** under `../templates/`, adapted from [artemnovitckii/claude-animation-skills](https://github.com/artemnovitckii/claude-animation-skills) (MIT License; see [LICENSE-UPSTREAM.txt](../templates/LICENSE-UPSTREAM.txt)).

A template seeds only the **Visual direction** layer (`frame.md` tokens, shader/rig reference code, motion and caption grammar). It does **not** replace the board's **Editorial framework** (`EDITORIAL.md`, `CONTRACT.json`, `ACCOUNTS.json`, `AUDIO.json`), static `style-board`, `motion-preview`, or user approval gates.

## Full visual style templates (6)

Offer these when the user starts a new board and chooses **Start from a style template** (or names one directly):

| Template slug | Medium | Visual character | Best-fit niches | Reference files |
| --- | --- | --- | --- | --- |
| `kurzgesagt` | 2D SVG + GSAP | Deep navy-purple glow, flat geometric bodies with single-side dark crescent shading, bright pill labels, hero payoff tag | Science, scale comparisons, space, biology, systems explainers | [frame.md](../templates/kurzgesagt/frame.md), [reference.html](../templates/kurzgesagt/reference.html) |
| `low-poly` | 3D Three.js (PS1) | `360x640` 3x nearest-neighbor upscale, vertex-snap wobble shader, 15-bit Bayer dithering, `16–64px` pixel textures, small yellow outlined captions | Nostalgic, eerie, historical, animal, or bittersweet true stories | [frame.md](../templates/low-poly/frame.md), [reference.html](../templates/low-poly/reference.html) |
| `minecraft` | 3D Three.js (Voxel) | Unit-grid voxel assembly, `16x16` procedural pixel textures, bouncy block drop-ins, daylight shadows, `Pixelify Sans` titles | Step-by-step builds, architecture, engineering, progression stories | [frame.md](../templates/minecraft/frame.md), [reference.html](../templates/minecraft/reference.html) |
| `stick-figure` | 2D Canvas | Bright cartoon world, thick `#221C22` ink outlines, big white-headed `drawStick` IK rig, whip-pan transitions, 1–2 word lowercase captions | Punchy "what if", myth-busting, history, comedic explainers | [frame.md](../templates/stick-figure/frame.md), [stick-kit.js](../templates/stick-figure/stick-kit.js) |
| `zach-3d` | 3D Three.js | Stylized procedural 3D cartoon human rig (`makeHuman` + `ikArm`), blue studio sky, PMREM metallic reflections, slow-mo impacts, red force ripple, DoF + bloom | "Could X stop Y", physics, anatomy/body, mechanical "what if" shorts | [frame.md](../templates/zach-3d/frame.md), [src/](../templates/zach-3d/src/) |
| `minimal-monochrome` | 2D SVG / Canvas | Pure `#000000` / `#FFFFFF` hairline geometry + single protagonist dot (steps/orbit and branching-tree motifs), quiet top lowercase captions | Calm essays, mental models, habits, choices, philosophy | [frame.md](../templates/minimal-monochrome/frame.md), [steps](../templates/minimal-monochrome/reference-steps.html), [tree](../templates/minimal-monochrome/reference-tree.html) |

## Reusable shot primitives (3)

These are single-purpose visual patterns rather than full board identities. Recommend or attach them to a board's motion vocabulary when a niche regularly needs charts, route maps, or 3D teardowns:

- `graph` — animated Catmull-Rom line chart + counting hero stat ([graph.html](../templates/primitives/graph.html))
- `map-route` — 3D white isometric city + self-drawing route + ETA card ([map-route.html](../templates/primitives/map-route.html))
- `breakdown` — dark-studio 3D exploded view + SVG leader lines + mono callouts ([breakdown.html](../templates/primitives/breakdown.html))

See [primitives/README.md](../templates/primitives/README.md) for usage and re-skinning rules.

## Workflow when a user selects a template

> **Reference HTML files are not standalone renders.** Like HyperFrames' `frame-presets`, the `reference*.html` and `primitives/*.html` files are reference treatments to inspect for visual/motion mechanics; their relative `vendor/` (GSAP, Three.js) and `fonts/` paths are placeholders that must be wired to the target board or production HyperFrames project's local dependencies and `assets/fonts/` before rendering.

1. **Confirm seed and customizations:** Copy the template's `frame.md` into `boards/<slug>/frame.md` (switching `status: template` to `status: draft`, updating `name`, and rewriting its relative links so kit links point to `assets/`—e.g. `assets/stick-kit.js` or `assets/zach-3d/`—and template-local `reference*.html` links are removed or replaced with the board's own `style-board.html` / `motion-preview/`). Copy any needed kit/shader modules (`stick-kit.js`, `zach-3d/src/*`) into `boards/<slug>/assets/` along with `LICENSE-UPSTREAM.txt` attribution. Ask only whether the user wants to tweak palette/accents/language or keep the template defaults.
2. **Skip open-ended visual exploration:** Because the visual direction is already chosen, do not run a 3–5 option direction-peek pitch unless the user asks to remix multiple templates.
3. **Keep `content-engine` pipeline ownership:** All narration, alignment, SFX/BGM, rendering, and QA use `content-engine`'s HyperFrames + `narration.py` + `episode_qa.py` + Colab offload pipeline—never upstream Kokoro/Parakeet or standalone Playwright runners.
4. **Complete the remaining board layers:** Develop `DIRECTION.md` (recording the template provenance), `EDITORIAL.md`, `CONTRACT.json`, `ACCOUNTS.json`, `AUDIO.json`, static `style-board.html/png`, and `motion-preview/` + `motion-preview.mp4`, then run the normal visual craft review and approval gates before marking the board `approved`.
