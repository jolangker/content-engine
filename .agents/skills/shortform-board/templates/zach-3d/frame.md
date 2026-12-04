---
name: Zach 3D Cartoon Explainer (Template)
version: 1
status: template
medium: 3d-threejs
provenance: https://github.com/artemnovitckii/claude-animation-skills (skills/zach-d-films, MIT)
colors:
  skyTop: "#2B78D6"
  skyMid: "#5B9FEA"
  skyHorizon: "#92C3F2"
  skyFloor: "#A9CDF1"
  shadowTint: "#1A3A66"
  caption: "#FFFFFF"
  skin: "#D99B7A"
  steel: "#C4C6CA"
  copper: "#D9733F"
  forceRipple: "#FF2A2A"
typography:
  caption: { fontFamily: Montserrat, fontWeight: 700, fontSize: 69px, lineHeight: 1.1, letterSpacing: "-0.45px" }
spacing:
  frame: 1080x1920
  captionTop: 1452px
  captionRegion: [60, 1390, 960, 140]
---

# Zach 3D Cartoon Explainer — visual template

Reusable Three.js kit: [src/](src/) (`stage.js`, `anim.js`, `textures.js`, `materials.js`, `human.js`, `props.js`, adapted from upstream `zach-d-films/engine/src/`).
Best suited for 3D "what if / could X stop Y / how does X physically happen" shorts: question, misconception, "but" twist, escalating tests, and payoff. Audio/TTS/alignment/rendering stay on `content-engine`'s HyperFrames + `narration.py` + Colab pipeline.

## Reusable 3D treatment

| Decision | Reusable direction |
| --- | --- |
| Form | Stylized procedural 3D cartoon characters (`makeHuman(outfit)` with articulated joints + jaw `setMouth` + 2-bone `ikArm`) and simplified hard-surface props. Clean silhouettes readable at phone scale; no uncanny photorealistic humans. |
| Materials | Physically based `MeshPhysicalMaterial` / `MeshStandardMaterial` driven by procedural canvas textures (`textures.js`): brushed steel scratches, chainmail rings, wood grain, fabric weave, and soft skin sheen (`sheen: 0.6`, subtle clearcoat). |
| Light and depth | Clean blue studio sky dome shader (`#2B78D6` top -> `#5B9FEA` mid -> `#92C3F2` horizon), custom PMREM studio softbox environment for crisp metallic reflections, `ShadowMaterial` ground (`#1A3A66` at `0.32` opacity), warm key directional light (`0xfff3e6`, intensity `2.3`, `PCFSoftShadowMap`), hemisphere fill (`0xcfe4ff` / `0x7f93ad`), and cool rim light (`0xdbe9ff`, `1.2`). |
| Camera and movement | `ACESFilmicToneMapping` (`exposure: 1.0`). Dynamic dolly/orbit moves, camera shake on impact, dramatic slow-motion hero beats (projectile deformation, sparks, shockwaves), and quick cuts or brief dips to black between demonstrations. |
| Finishing and annotations | `EffectComposer` chain: `RenderPass` -> per-shot `BokehPass` (DoF enabled on close-ups) -> restrained `UnrealBloomPass` (`strength ~ 0.21`) -> `OutputPass` -> subtle vignette (`0.28`) + fine grain (`0.018`). Red translucent force-ripple overlay (`rippleOverlay`) visualizes internal kinetic impact. Captions are bold white `Montserrat` 700, 1–3 words, centered in the lower third (`y: 1452` at `1080x1920`, scaled from upstream `968` at `720x1280`) with soft dark shadow and subtle stroke. |

## Performance & HyperFrames contract

- Every shot exposes `{ scene, camera, update(lt, t) }` evaluated deterministically at any time `t` inside HyperFrames (zero wall-clock timers).
- Because this template uses `EffectComposer` + `BokehPass` + `UnrealBloomPass` + `PMREMGenerator`, offload multi-shot renders to Google Colab GPU via `colab_runner.py` (see `shortform-production/references/colab-offload.md`).

## Adapting this template to a new board

1. Copy the needed modules from `src/` into the board's `assets/` and extend `human.js` outfits or `props.js` for the new niche (medical/body, physics, history, engineering, survival).
2. Tune sky gradient colours per board identity if you want a distinct studio atmosphere while preserving the softbox PMREM + key/rim lighting rig.
3. Keep `EDITORIAL.md` and `CONTRACT.json` anchored to verified factual claims (use `shortform-production/references/research.md`).
