# Lines of Power — Revision 4 (`Kinetic Obsidian 2.5D`)

- **Slug:** `lines-of-power`
- **Status:** `approved` (`editorial v3 / visual v4`)
- **Approved by user:** 2026-12-08 (approved Revision 4 `Kinetic Obsidian 2.5D` static style board, 5-condition playable `motion-preview.mp4`, sculpted 3-tone `unit-icons.js` + v4 `cartography-kit.js`, `Fraunces` + `Plus Jakarta Sans` editorial system, and updated `CONTRACT.json`)
- **Previous approved revisions preserved:** [`revisions/v3/`](revisions/v3/DIRECTION.md) (`editorial v2 / visual v3`), [`revisions/v2/`](revisions/v2/DIRECTION.md) (`editorial v1 / visual v2`), [`revisions/v1/`](revisions/v1/DIRECTION.md) (`editorial v1 / visual v1`)

## Concept and evolution from Revision 3

Following direct review of Revision 3 (`alexander-the-great-on-the-map`), capping overhead maps at `<= 50%` and cutting frequently into `10–13 s` static `painterly-cutaway` paintings broke geographic continuity and felt sluggish. Revision 4 refines `lines-of-power` into **Kinetic Obsidian 2.5D** — an **`85–95%` Map-Dominated Living Documentary** where the map itself carries cinematic drama, battle motion, and editorial depth:

- **Editorial layer (`v3` — [EDITORIAL.md](EDITORIAL.md)):** Retains the `16:9` long-form (`10–22.5 min`), English-first (`lang: "en"`), 6-act causal documentary structure, Fish Audio `Documentary (UK)` narration ([AUDIO.json](AUDIO.json)), 6-act orchestral BGM + 20-SFX kit, destination account `@linesofpowermaps` ([ACCOUNTS.json](ACCOUNTS.json)), clean caption-free global master (`captions.region: null`), and 3-slot High-CTR YouTube Test & Compare thumbnail trio — while replacing v3's `<= 50%` map ceiling with an **`85–95%` living-map target**, retiring static `painterly-cutaway` slides and separate off-map Blender `diorama-3d` sets, and tightening `motion.max_static_seconds` to **`2.5 s`**.
- **Visual layer (`v4` — [frame.md](frame.md)):**
  1. **Living 2.5D Overscan Atlas (`cartography-kit.js`):** Full-resolution `Natural Earth` CC0 coastlines (`geo-theaters.js`), `0.55×` directional `315°` DEM relief with subtle elevation contours, carved rivers, continuous 2.5D pitch-tilt/bank camera (`createCamera25D`), elevated shadow-casting assault arcs with streaming chevron pulses (`drawLivingLine`), breathing territory washes, and warm amber-dusk climax battle clashes directly on terrain.
  2. **Sculpted 3-Tone Historical Silhouettes (`unit-icons.js`):** 12 unmistakable physical silhouettes (`warship`, `merchantShip`, `blockade`, `infantry`, `cavalry`, `archers`, `elephant`, `fortress`, `siege`, `crown`, `wagon`, `treasury`) with `315°` directional lighting and grounded shadows — zero abstract NATO `[X]` boxes, zero circle+X tokens, zero thick black cartoon outlines.
  3. **Borderless Full-Bleed Cinema Apertures (`drawCinemaAperture`):** Map-point popups redesigned from scratch to eliminate SaaS/AI-slop cards — sharp `0 px` full-bleed lifted plates with deep cast shadow, subtle top catchlight only, curved brass-pin tether, real terrain/formation interiors (sloped Alpine pass, Battle of Cannae encirclement valley, rocky maritime headland), and brief `3–5 s` **Cool Mineral-Stone Eyewitness Apertures** (`#EDF1F5` -> `#CFD8E0` with engraved slate compass arcs and Venetian crimson highlight) for luminance breath.
  4. **Editorial Typography Refresh:** Bundled SIL OFL **`Fraunces`** (optical serif, upright & italic, sentence case) + **`Plus Jakarta Sans`** (tabular numerals, sentence case) replace `JetBrains Mono` and `Newsreader` across all video frames; `Barlow Condensed 800` remains strictly for `1280 × 720` YouTube browse thumbnails.

## Canonical board package artifacts

- **Core specs & configs:** [EDITORIAL.md](EDITORIAL.md) · [frame.md](frame.md) · [CONTRACT.json](CONTRACT.json) · [AUDIO.json](AUDIO.json) · [ACCOUNTS.json](ACCOUNTS.json)
- **Static style board (palette, typography, 12-icon roster, 4 hero studies, 4 motion poses, 3-slot YouTube thumbnail trio):** [style-board.html](style-board.html) · [style-board.png](style-board.png) · [style-board.pdf](style-board.pdf)
- **Playable v4 motion preview (`1920 × 1080 @ 30 fps`, `33.6 s`):** [motion-preview.mp4](motion-preview.mp4) · [motion-preview/index.html](motion-preview/index.html) · [motion-preview/assets/pilot-v4.js](motion-preview/assets/pilot-v4.js) · [motion-preview/audio/mix.py](motion-preview/audio/mix.py) · [motion-preview/subtitles.vtt](motion-preview/subtitles.vtt) · [motion-preview/audio_meta.json](motion-preview/audio_meta.json)
- **Reusable kits & shared media under `assets/`:**
  - Upgraded v4 Map & Unit Engine: [assets/map-kit/cartography-kit.js](assets/map-kit/cartography-kit.js) · [assets/map-kit/unit-icons.js](assets/map-kit/unit-icons.js) · [assets/map-kit/geo-theaters.js](assets/map-kit/geo-theaters.js)
  - Bundled SIL OFL Fonts: `assets/fonts/Fraunces-Variable.ttf`, `assets/fonts/Fraunces-Italic-Variable.ttf`, `assets/fonts/PlusJakartaSans-Variable.ttf`, `assets/fonts/PlusJakartaSans-Italic-Variable.ttf`, `assets/fonts/BarlowCondensed-*.ttf` (YouTube thumbnails only)
  - Audio & High-CTR Thumbnail Reference Kit: `assets/bgm/`, `assets/sfx/`, [assets/thumbnails/thumbnail-contact-sheet.png](assets/thumbnails/thumbnail-contact-sheet.png)

## Verification and review log

1. **Contract validation:** `episode_qa.py --contract boards/lines-of-power` passed with `0` errors (`revision: "editorial v3 / visual v4"`, SHA-256 `74fbc0d5840889481724ef2295d38aaeeb8beebbaaa20698ebf4d5865109480f`, enforcing `motion.max_static_seconds: 2.5`, `storyboard.max_same_shot_run: 3`, `captions.region: null`, `packaging.max_cover_words: 4`, and 12 v4 board judged rules including `map-dominated-living-atlas`, `kinetic-lines-and-on-map-combat`, `sculpted-historical-silhouettes`, and `borderless-cinema-apertures`).
2. **Static style board visual audit:** Exported `style-board.png` (`3200 × 6156` at `2×` scale, `0` browser/console errors) and `style-board.pdf`. Visual close-up inspection caught and fixed `UnitIcons.draw` options-object signature support (enabling true faction colors and large legible showcase scales across all 12 icons), stacked study captions, Rome label clearance, Pose 2 battle spacing, and Act VI synthesis arc visibility.
3. **Narration, forced CTC alignment & audio mix:** Synthesized fresh 73-word Hannibal pilot narration via Fish Audio `Documentary (UK)` (`c3958f083c2d407982263c77cfa831e3`, `s3-pro-free`, `32.78 s`, SHA-256 `fe5eb805a0ccdd9b82ca`), aligned `73/73` words locally via `faster-whisper:base.en` + `facebook/wav2vec2-base-960h` CTC (`asr_passed: true`, `similarity: 0.9589`), calibrated `audio/mix.py` (`VO -16.79 LUFS` vs `BGM ducked -43.97 LUFS`, **`27.18 dB` headroom** `>= 20.0 dB`; master `pilot-mix.wav` **`-14.08 LUFS`**, **`-1.20 dBTP`**, `LRA 3.60 LU`), and natively listened to raw take, stereo mix, and muxed MP4 audio confirming zero tag leaks, zero clipping, and zero SFX masking.
4. **HyperFrames check & decoded MP4 QA fingerprint:**
   - `npx hyperframes check --json` (269 craft samples, 23 overlap samples, 9 layout samples, 5/5 contrast samples): **`ok: true`**, `0` errors, `0` warnings.
   - `episode_qa.py --fingerprint boards/lines-of-power/motion-preview.mp4`: `1920 × 1080 @ 30.0 fps`, `duration_seconds: 33.6`, **`first_motion_seconds: 0.2`** (`<= 0.6`), **`longest_static_seconds: 0.0`** (`<= 2.5`), **`held_share: 0.0`**, **`integrated_lufs: -14.1`**, **`true_peak_dbtp: -1.19`**.
   - Visually inspected 8 decoded frames across all 5 conditions (`0.5 s`, `3.8 s`, `10.5 s`, `14.8 s`, `19.6 s`, `23.8 s`, `28.5 s`, `32.4 s`), then re-rendered after fixing three micro-details: moving `Alpine speed` label above synthesis pin `1` clear of the brass line, clamping the patrolling warship lane cleanly inside the frame at `32.4 s`, restoring Rome fortress visibility on macro opening shots, and widening unit separation during the 2.5D battle dive.
5. **Version preservation & hygiene:** Revision 3 preserved intact under [`revisions/v3/`](revisions/v3/DIRECTION.md). Existing episodes under `productions/` remain untouched.

## Next action

Board `lines-of-power` (`editorial v3 / visual v4`) is **approved and ready for new long-form episodes** via `shortform-production`.
