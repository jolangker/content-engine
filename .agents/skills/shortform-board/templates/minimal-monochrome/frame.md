---
name: Minimal Monochrome Line Art (Template)
version: 1
status: template
medium: 2d-svg-canvas
provenance: https://github.com/artemnovitckii/claude-animation-skills (skills/minimalistic-graphics + skills/dan-koe, MIT)
colors:
  dark:
    ground: "#000000"
    ink: "#F4F4F4"
    line: "#F2F2F2"
    dot: "#FFFFFF"
    soft: "#BDBDBD"
  light:
    ground: "#FFFFFF"
    ink: "#111111"
    line: "#111111"
    dot: "#000000"
    soft: "#555555"
typography:
  caption: { fontFamily: Poppins, fontWeight: 400, fontSize: 44px, lineHeight: 1.2, letterSpacing: "-0.005em", textTransform: lowercase }
spacing:
  frame: 1080x1920
  captionTop: 236px
  captionRegion: [100, 210, 880, 110]
  hairlineWidth: 2.6px
---

# Minimal Monochrome Line Art — visual template

Reference implementations (two interchangeable geometric motifs in one unified visual language):
- [reference-steps.html](reference-steps.html) — rising hairline steps + hopping dot + payoff orbit (SVG + GSAP).
- [reference-tree.html](reference-tree.html) — single root dot splitting into a binary hairline branching tree + lit tips + sparks (Canvas 2D + GSAP).

Best suited for calm, contemplative essays on choices, habits, compounding, mental models, or minimalist philosophy.

## Look

Pure monochrome (`#000000` ground with `#F4F4F4` ink/dot by default; optional inverted light mode `#FFFFFF` ground with `#111111` ink). Zero gradients, zero drop shadows, zero colour accents unless a board explicitly introduces one restrained highlight colour.

Visual primitives are razor-thin geometric hairlines (`1.0–3.2px` stroke, `lineCap: round`) paired with one solid circular dot (`r: 16–31px`) that acts as the protagonist:
- **Motif A (Steps & Orbit):** outlined rectangular steps rise one by one; the dot squashes, hops onto each step, and triggers a dashed orbit, tilted ellipse ring, pulse wave, and 22 radial sparks at the summit while the steps recede to `32%` opacity.
- **Motif B (Branching Tree):** one root dot grows upward into a recursive binary tree (`6–10` depths, stroke tapering from `3.2px` to `1px`); dots ride the growing tips, flash on arrival, and send a pulse ring + drifting crown sparks with a gentle damped sway.

## Framing and captions

- `1080 x 1920`, `30 fps`. Generous negative space is the signature—keep geometry cleanly inside `[130..950]` horizontally and `[420..1500]` vertically.
- Captions sit calmly at the top (`y: 236`, width `880px` centered), `Poppins` 400 `44px`, lowercase, ending with a period (`.`), max ~30 characters per line.
- Setup line holds during the build; turn/payoff line swaps in cleanly at the exact moment the climax lands.

## Motion

- Measured, unhurried easing (`power3.out` for geometry growth, `power2.out`/`power2.in` for parabolic hops, `back.out(3)` for subtle landing recovery).
- At the payoff, previous structure softens (`opacity: 0.32–0.50`) so the culminating orbit/crown reads immediately.
- When expanding into a full multi-scene episode (30–60s), chain distinct monochrome metaphors (steps, branching tree, pendulum, concentric rings, narrowing funnel, converging paths) with hard cuts or dot-continuity transitions where the dot carries from one metaphor into the next.

## Adapting this template to a new board

1. Pick dark mode (pure `#000000`) or light mode (`#FFFFFF`) as the board's fixed ground—never mix both randomly within an episode without narrative reason.
2. Keep the protagonist dot consistent across scenes so viewers track the idea effortlessly without heavy text.
3. Pair with a calm, unhurried narration voice or minimalist piano/ambient bed in `EDITORIAL.md` and `CONTRACT.json`.
