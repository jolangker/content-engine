---
name: Stick-Figure Cartoon Explainer (Template)
version: 1
status: template
medium: 2d-canvas
provenance: https://github.com/artemnovitckii/claude-animation-skills (skills/stick-figure, MIT)
colors:
  ink: "#221C22"
  head: "#F6F2EA"
  headShadow: "#DCD5CA"
  caption: "#FFFFFF"
  captionStroke: "#111111"
  accents:
    red: "#E0392F"
    blue: "#2F63C9"
    yellow: "#F2B52A"
    green: "#3FA35B"
    navy: "#2A3F8F"
    purple: "#7A4BC4"
    burstGold: "#FFD23A"
    sweatBlue: "#8FD8FF"
typography:
  caption: { fontFamily: Poppins, fontWeight: 700, fontSize: 70px, lineHeight: 1.1, textTransform: lowercase }
  accentLabel: { fontFamily: Lora, fontWeight: 700, fontSize: 44px }
spacing:
  frame: 1080x1920
  captionCenterY: 1345px
  captionRegion: [60, 1275, 960, 145]
  outlineScale: 0.017
  limbScale: 0.028
---

# Stick-Figure Cartoon Explainer — visual template

Reusable 2D canvas kit: [stick-kit.js](stick-kit.js) (adapted from upstream `lib.js` + `chars.js`; audio/TTS/alignment/rendering stay on `content-engine`'s HyperFrames + `narration.py` pipeline).

## Look

Bright, saturated cartoon world drawn in HTML5 Canvas 2D with thick rounded `#221C22` ink outlines, flat fills, and one-sided cel shading (`rgba(30, 10, 40, 0.16–0.18)` clipped to the shadow side of shapes).

Characters use the `drawStick` rig:
- Big warm-white circular head (`#F6F2EA` with crescent shadow `#DCD5CA`) and expressive faces (brows, eyes, mouths, sweat drops, blush).
- Rounded bean torso with solid or striped colour palette (`PAL.red`, `blue`, `yellow`, `green`, `navy`, `purple`), optional vest/belt, plus 2-segment legs and 2-bone IK arms (`ik()`).
- Contact shadow ellipse beneath feet (`rgba(40, 20, 30, 0.22)`).

## Framing and captions

- `1080 x 1920`, `30 fps`. Keep character action and props readable above the caption band (`y < 1260`).
- Captions are lowercase 1–2 word chunks (max ~13 chars, punctuation stripped), centered at `y: 1345` (~70% down), `Poppins` 700 `70px`, white fill with `13px` `#111111` stroke and soft drop shadow, popping in with `backOut` scale (`0.82 -> 1.0` over `0.1s`).
- Subtle finishing pass: soft edge vignette (`rgba(10, 5, 20, 0.32)`) and 7% overlay film grain tiled from 4 deterministic pre-baked 256x256 noise canvases.

## Motion

- Constant camera life: gentle pan/zoom, handheld `shake(t, amp)` on impacts, and body `bob`/`squash`/`lean` on characters.
- Fast explainer rhythm: target `1.8–3.5s` per shot, driven by narration clauses.
- Transitions: hard cuts by default, plus 0.4s horizontal whip-pan motion blur (`0.2s` out + `0.2s` in, 9-sample horizontal smear) between major scene shifts.
- Comic effects included in `stick-kit.js`: `puff()` smoke/dust clouds, `burst()` impact stars, `star5()`, `sweat()`, `drawCloud()`.

## Adapting this template to a new board

1. Import `stick-kit.js` into the board's `assets/` (or copy and extend with niche-specific hats/props/environments).
2. Keep audio generation on `narration.py` (default `fish_audio`, optional `elevenlabs`) and `media-use` SFX/BGM rather than upstream's Kokoro/Parakeet scripts.
3. Define domain-specific storytelling rules, sourcing standards, and duration limits in `EDITORIAL.md` and `CONTRACT.json`.
