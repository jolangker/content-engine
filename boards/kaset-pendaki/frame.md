---
name: Kaset Pendaki
version: 1
status: draft
colors:
  nightVoid: "#050906"
  phosphorDeep: "#0B140D"
  phosphorMid: "#1E3022"
  phosphorWash: "#445E48"
  phosphorLit: "#A6C2A7"
  flashPale: "#DCF0DA"
  inkLine: "#0A100B"
  alertRed: "#D93B30"
  pamaliAmber: "#E2AA59"
  basecampBg: "#12100D"
  basecampWarm: "#5A3B27"
typography:
  display: { fontFamily: Oswald, fontWeight: 700, fontSize: 76px }
  timecode: { fontFamily: IBM Plex Mono, fontWeight: 600, fontSize: 30px }
  pamaliTitle: { fontFamily: IBM Plex Mono, fontWeight: 600, fontSize: 28px }
  pamaliBody: { fontFamily: Plus Jakarta Sans, fontWeight: 500, fontSize: 32px }
  caption: { fontFamily: Plus Jakarta Sans, fontWeight: 600, fontSize: 48px }
spacing:
  frame: 1080x1920
  safeMarginX: 64px
  hudTopY: 72px
  scrubberY: 1412px
  captionRegion: [64, 1460, 952, 230]
  pamaliCardMaxWidth: 580px
---

# Kaset Pendaki — visual specification v1

Reusable visual system for fictional Indonesian mountain-hiking horror told as recovered 2000s NightShot camcorder tapes paired with forensic pause/zoom playback and local *pamali* field-note annotations.

## Medium and mark-making

The board is built from one unified physical medium: **illustrated 2000s Hi8 / MiniDV NightShot camcorder playback** rendered with bold graphic-novel ink contours and directional flash lighting.

1. **Ground & NightShot lighting:** Deep phosphor-green nocturnal void (`#050906` to `#0B140D`) illuminated by a directional radial flash spill (`#DCF0DA` hot center tapering through `#445E48` into pitch black). Never use smooth neon glow halos or full-screen linear banding gradients; keep radial light cones motivated by either the on-camera IR emitter or a hiker's headlamp.
2. **Basecamp amber contrast mode:** Pre-hike warning scenes with local residents or *juru kunci* shift to warm tungsten porch light (`#12100D` wood shadow, `#5A3B27` warm timber/clothing, `#E2AA59` overhead bulb) so the safe human world contrasts sharply against the cold green NightShot mountain.
3. **Ink-and-plane character craft:** Characters are semi-realistic 2D illustrated figures with crisp dark contours (`#0A100B`, `4–6px` at 1080p) and hard two-tone flash shading (pale overexposed `#DCF0DA` face/front fabric on the camera-facing side, abruptly dropping into `#1E3022` shadow on the far side). Eyes carry bright pinpoint specular highlights that catch the IR lamp.
4. **Indonesian hiking & cultural specificity:** Every character wears recognizable local trail gear (bulky 50–60L carrier backpack with rolled mat, windbreaker/ponco, beanie or neck buff, headlamp strap, trekking pole); basecamp elders wear grounded local attire (peci, weathered jacket, sarong). Keep supernatural presences subtle, still, and partially obscured at the margin of light—never cartoonish monsters or gore.
5. **Analog tape texture:** Subtle horizontal scanlines (`4px` pitch at `18–24%` dark opacity), soft corner lens vignette, and brief 3–5 frame horizontal tracking-tear bars reserved strictly for tape cuts, emotional jolts, or the `II PAUSED` freeze beat.

## Composition and diegetic chrome

- **Canvas:** `1080 × 1920`, `30 fps` (vertical 9:16).
- **Hero framing:** Primary character or trail landmark fills at least `40–65%` of the frame height so expressions, silhouettes, and anomalies remain unmistakable at `360–390px` phone width.
- **Diegetic camcorder HUD (intentional board chrome):**
  - Top-left (`x = 64px, y = 72px`): Active recording badge (`● REC · SP` in `#DCF0DA` with `#D93B30` pulse dot) OR playback freeze pill (`II PAUSED` outlined in `#D93B30`).
  - Top-right (`x = 1016px, y = 72px`): Mode/context readout (`NIGHTSHOT` or `ZOOM 2X · POS 3`) in `IBM Plex Mono 30px`.
  - Lower tape strip (`y = 1368–1420px`, directly above the caption band): Date/timecode stamp (`12 NOV 2003 · 02:18:44`) and thin tape scrubber bar (`#253828` track, `#D93B30` progress fill, `#DCF0DA` playhead dot).
  - Never include fake `FPS`, `BPM`, or `01 / 05` slide-deck counters in the HUD.
- **Forensic pause & *Pamali* card (G3 mechanic):**
  - When the tape freezes on an anomalous detail, four crisp `#D93B30` corner brackets lock onto the anomaly inside the frame (sized generously for phone legibility, `stroke-width: 5–6px`).
  - A dashed leader line connects the bracket to a grounded dark field-note card (`#111310` at `94%` opacity, `2.5px solid #E2AA59`, `10px` radius, max width `580px`, positioned cleanly above `y = 1320px` without occluding the hero face or anomaly).
  - Card header uses `IBM Plex Mono 28px` uppercase in `#E2AA59` (e.g., `PAMALI LERENG · POS 3`); body copy uses `Plus Jakarta Sans 32px` in `#EEF5ED` (max 2 short lines, readable within hold window).

## Shot grammar

Rotate shot scales across each episode (never more than 2 consecutive shots at the same scale):
1. **Basecamp Amber Medium Shot:** Local resident / *juru kunci* beneath warm porch bulb delivering the mountain's taboo.
2. **Over-the-Shoulder Trail POV:** Camera trails behind a companion's bulky carrier pack as the headlamp cone sweeps narrow forest trees and trail markers.
3. **Close-Up Direct-Flash Reaction:** Tight framing on a hiker turning sharply toward the camera lens—wide eyes, cold breath vapor, dark lurking silhouette barely visible behind one shoulder.
4. **Wide Ridge / Camp Silhouette:** Small hikers or glowing tent walls inside vast dark pines/savanna to convey isolation and scale.
5. **Forensic `II PAUSED` Zoom:** `1.14×–1.28×` optical push into the frozen anomaly with red target brackets and the `PAMALI LERENG` card.

## Typography and captions

- **Display (`Oswald` 700, bundled in HyperFrames):** Short punchy episode/tape titles (`72–88px`, `-0.01em` tracking, `#DCF0DA` with subtle dark ink drop shadow). Land cleanly and hold dead still while read.
- **Timecode / HUD (`IBM Plex Mono` 500–600, bundled in HyperFrames):** Minimum `28–30px` at 1080p so timestamps and pamali headers stay sharp on mobile screens.
- **Captions (`Plus Jakarta Sans` 600–700, bundled at `assets/fonts/PlusJakartaSans-Variable.ttf`):**
  - Fixed lower band `[64, 1460, 952, 230]` over a dark grounded scrim (`rgba(5, 9, 6, 0.92)`), keeping all faces, tape scrubber, and pamali cards above `y = 1420px`.
  - Short 1–2 line Indonesian spoken clauses (`48px`, `line-height: 1.28`), `#EEF6EE` base fill with the key dramatic phrase highlighted in `#E2AA59` (pamali/tension) or `#EF7A70` (anomaly/warning). Never animate caption position while being read.

## Motion language

- **Deterministic clock:** Every handheld sway, breath puff, scanline flicker, headlamp sweep, and zoom curve is a pure function of HyperFrames timeline time `t` (no `Math.random()`, no `Date.now()`, no `repeat: -1`).
- **Handheld breathe:** Low-frequency deterministic camera drift (`±6–10px` X/Y, `±0.4°` roll) keeps every NightShot clip physically alive (`first_motion <= 0.6s`, `max_static <= 2.5s`) without nauseating jitter.
- **Character acting:** Crisp `0.14–0.22s` (`expo.out`) head-turn or eye-glance snaps, drifting cold breath vapor puffs, slow headlamp sweep across trees (`power2.inOut`, `1.2–2.0s`).
- **Tape pause & reveal cadence:**
  - `3-frame` (`0.10s`) horizontal tracking tear + brief dip cut (`40%` darken for 2 frames) into `II PAUSED`.
  - Optical zoom push (`0.35s power4.out`, zero bounce `zeta = 1.0`) + red bracket snap from `1.18×` → `1.0×` (`0.22s expo.out`).
  - Pamali card enters via vertical clip-path / crisp `0.28s power4.out` settle, holding `>= 0.5s + 0.3s/word` dead still while read.
  - Exits accelerate `40–50%` faster than entrances (`0.18s power3.in`).

## Audio direction

- **Narration (`use`):** Low, intimate, calm Indonesian male storyteller (`eleven_v4`), conversational campfire/basecamp pacing (~2.0–2.4 words/sec) with natural dread pauses before the `II PAUSED` turn. Integrated loudness `-15.5` to `-12.5 LUFS`, true peak `<= -0.5 dBTP`.
- **SFX (`use`):** Essential storytelling texture—tape transport click/whir on `REC` and `II PAUSED`, subtle static glitch burst on tracking tear, nocturnal mountain crickets/wind rustle, footsteps on gravel/twigs, distant soft gamelan/forest ambience at subtle beds (`-26` to `-32 dB` below voice). Never use cheap screech jumpscares.
- **BGM (`use`):** Ultra-restrained nocturnal atmospheric drone / sparse dark ambient tension bed sitting `24–30 dB` beneath narration, dipping near-silent right before the forensic pause reveal so the tape click hits hard.

## Assets & provenance

- **Font (bundled locally):** `assets/fonts/PlusJakartaSans-Variable.ttf` (Google Fonts, SIL OFL 1.1, license at `assets/fonts/PlusJakartaSans-OFL.txt`).
- **Fonts (HyperFrames bundled):** `Oswald` (700) and `IBM Plex Mono` (500, 600) resolved natively by HyperFrames.
- **Motion preview SFX:** Sourced from workspace bundled `.agents/skills/media-use/audio/assets/sfx/` (`click.mp3`, `glitch-1.mp3`, `glitch-3.mp3`, `impact-bass-1.mp3`) plus deterministic synthesized tape-hum/night-wind ambience documented in `motion-preview/sound_design.json`.
