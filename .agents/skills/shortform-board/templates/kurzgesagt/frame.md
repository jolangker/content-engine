---
name: Kurzgesagt Flat-Vector Glow (Template)
version: 1
status: template
medium: 2d-svg
provenance: https://github.com/artemnovitckii/claude-animation-skills (skills/kurzgesagt, MIT)
colors:
  groundTop: "#140C3F"
  groundMid: "#0C0830"
  groundLow: "#26103F"
  haze: "#3A1F86"
  ink: "#FFFFFF"
  starSoft: "#6F5FD6"
  starBright: "#D9D2FF"
  sparkle: "#B9AAFF"
  nightShadow: "#1C1653"
  measureLine: "#8D7DFF"
  accents:
    heroTag: "#FF3D6E"
    heroBadge: "#FFC93B"
    heroBadgeInk: "#2A1250"
    blue: "#2F8CFF"
    mint: "#3CF2A0"
    mintInk: "#0D2A1E"
    amber: "#E9B44C"
    coral: "#FF5A4D"
    cyan: "#2FC6C9"
    violet: "#8D7DFF"
typography:
  caption: { fontFamily: Poppins, fontWeight: 500, fontSize: 46px, lineHeight: 1.2, letterSpacing: "-0.005em" }
  tag: { fontFamily: Poppins, fontWeight: 600, fontSize: 27px, lineHeight: 1.0 }
  heroTag: { fontFamily: Poppins, fontWeight: 600, fontSize: 36px, lineHeight: 1.0 }
spacing:
  frame: 1080x1920
  captionTop: 1408px
  captionRegion: [60, 1380, 960, 140]
  tagRadius: 12px
  heroTagRadius: 16px
---

# Kurzgesagt Flat-Vector Glow — visual template

Reference implementation: [reference.html](reference.html) (HyperFrames + GSAP SVG).
Inspired by flat-vector science explainers; do not copy trademarked characters (birds) or specific channel artwork.

## Look

Deep navy-purple backdrop (`#140C3F` to `#0C0830` to `#26103F`) with a centered radial haze (`#3A1F86` at 45% opacity) to avoid H.264 banding, populated by small twinkling dot stars and four-point sparkles.

Subjects are clean, flat-vector geometric bodies without heavy black outlines:
- Base flat fill plus subtle surface bands or blotches clipped inside the silhouette.
- Consistent single-direction lighting: one dark crescent shadow (`#1C1653` at ~78% opacity) on the left/night side and a soft blurred specular highlight (`#FFFFFF` at 16% opacity) on the upper-right.
- Soft coloured outer glow halo (`feGaussianBlur stdDeviation="18"` at 50% opacity) matching each body's base colour.

## Framing and captions

- `1080 x 1920`, `30 fps`. Keep focal comparisons centered vertically between `y: 350` and `y: 1360`, leaving clear headroom for a hero payoff badge (`y ~ 250`) and bottom clearance for captions.
- Labels are bright rounded pills (`border-radius: 12px`, Poppins 600, white text—or dark `#0D2A1E` on mint `#3CF2A0`), anchored to the left or right of their subject with zero overlap.
- One hero payoff tag (`#FF3D6E` pill with `#FFC93B` icon badge, tilted `-3deg`) marks the reveal.
- Captions sit low and centered (`y: 1408`, Poppins 500, 46px, white with soft dark shadow), plain sentence case, one short line at a time.

## Motion

- First visible change inside `0.2s` (anchor elements pop in with `back.out(2.5)`).
- Sequential items enter one at a time from alternating sides (`back.out(1.25)` overshoot, `~0.25–0.35s` stagger), followed by their label pill scaling from `0 -> 1` (`back.out(2.2)`).
- Payoff moment: gentle whole-scene scale pulse (`1 -> 1.035 -> 1`), bracket/measurement highlight turns mint (`#3CF2A0`), and the hero tag pops in.
- Subtle continuous ambient life: twinkling stars and slow vertical camera drift across the scene so no frame is static.

## Adapting this template to a new board

1. Keep the lighting grammar (flat base + clipped detail + consistent dark crescent + outer halo + pill labels) and swap the subject domain (space, biology, physics, economics, tech scale).
2. Tune the backdrop gradient hue if the niche is non-space (e.g., deep teal for ocean/biology, warm indigo for society), while keeping dark saturation high enough for bright glowing accents.
3. Develop the board's `EDITORIAL.md` and `CONTRACT.json` for full multi-scene episodes; this template seeds only the visual layer (`frame.md`).
4. Verify every numerical comparison and scale claim during production research—authoritative infographic visuals punish factual errors.
