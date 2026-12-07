# Lines of Power — Revision 3 (`Chiaroscuro Living Atlas`)

- **Slug:** `lines-of-power`
- **Status:** `approved` (`editorial v2 / visual v3`)
- **Approved by user:** 2026-12-07 (approved full Revision 3 `Chiaroscuro Living Atlas` static style board, 5-pillar playable `motion-preview.mp4`, and 3-slot High-CTR YouTube Thumbnail System led by **Option A Chiaroscuro Split** + 2 complementary A/B variants **Option B Cinema Poster** & **Option C Warm Vellum Pattern-Interrupt**, with optional **Option D 3D Tactical Diorama** swap for siege/engineering episodes)
- **Previous approved revisions preserved:** [`revisions/v2/`](revisions/v2/DIRECTION.md) (`editorial v1 / visual v2`), [`revisions/v1/`](revisions/v1/DIRECTION.md) (`editorial v1 / visual v1`)

## Concept and evolution from Revision 2

Following empirical review of Revision 2 (`mongol-empire-on-the-map` ran 73.9% pure overhead DEM maps / 92.8% map-background scenes), Revision 3 upgrades `lines-of-power` into a **50/50 Hybrid Documentary** (`Chiaroscuro Living Atlas`) that keeps the board's proven cartographic authority while eliminating single-mode visual monotony:

- **Editorial layer (`v2` — [EDITORIAL.md](EDITORIAL.md)):** Retains the `16:9` long-form (`10–22.5 min`), English-first (`lang: "en"`), 6-act causal documentary spine, Fish Audio `Documentary (UK)` narration ([AUDIO.json](AUDIO.json)), 6-act orchestral BGM + 20-SFX library, destination targets ([ACCOUNTS.json](ACCOUNTS.json)), and clean caption-free visual master—while capping pure overhead DEM maps at `<= 50%` of runtime, limiting consecutive overhead map runs to `<= 3` (`storyboard.max_same_shot_run: 2`), mandating off-map staging for non-geographic mechanisms, and shipping a **3-slot YouTube Test & Compare high-CTR thumbnail trio** per episode.
- **Visual layer (`v3` — [frame.md](frame.md)):** Unifies two tonal worlds under one typography trio (`Barlow Condensed`, `Newsreader`, `JetBrains Mono`):
  1. **Dark War-Room & Cinema (`#080C12` / `#11161E`):** Sculpted `Obsidian Elevation` DEM maps (`Natural Earth` CC0 + `315°` ridge hillshade), Smoked-Glass Tactical Wing Bezels, eye-level **2.5D Chiaroscuro Oil Cutaways** (`painterly-cutaway`), Obsidian Astrolabe Desk institutional charts (`system-diagram`), and selective **Low-Angle 3D Battle Dioramas** (`diorama-3d`, Blender 5.2 LTS / Three.js PBR).
  2. **Warm Archival Vellum (`#ECE2CC` / `#DFD2B6`):** Illuminated primary-source **Chronicle Plates** (`chronicle-plate` with copperplate engraving, `Newsreader Italic` quotes, vermilion brush highlight, embossed crimson wax seal) and quantitative **Logistics/Economy System Diagrams** (`system-diagram`) providing light-tonal visual breaks across Acts II–V.
  3. **High-CTR YouTube Packaging (3-Slot Test & Compare):** Primary **Option A (`Chiaroscuro Split`)** gaze-cued commander portrait × Prussian Sapphire glowing encirclement map (`<= 4` words, zero title repetition) paired with **Option B (`Cinema Event Poster`)** and **Option C (`Warm Vellum Pattern-Interrupt`)** (plus optional **Option D `3D Tactical Diorama`** swap).

## Canonical board package artifacts

- **Core specs & configs:** [EDITORIAL.md](EDITORIAL.md) · [frame.md](frame.md) · [CONTRACT.json](CONTRACT.json) · [AUDIO.json](AUDIO.json) · [ACCOUNTS.json](ACCOUNTS.json)
- **Static style board (7 panels, including approved High-CTR Thumbnail Trio):** [style-board.html](style-board.html) · [style-board.png](style-board.png) · [style-board.pdf](style-board.pdf)
- **Playable 5-pillar motion preview (`1920×1080 @ 30fps`, `31.9s`):** [motion-preview.mp4](motion-preview.mp4) · [motion-preview/index.html](motion-preview/index.html) · [motion-preview/assets/pilot-v3.js](motion-preview/assets/pilot-v3.js) · [motion-preview/subtitles.vtt](motion-preview/subtitles.vtt) · [motion-preview/audio_meta.json](motion-preview/audio_meta.json)
- **Reusable kits & shared media under `assets/`:**
  - Cartography, fonts, portraits & audio: `assets/map-kit/`, `assets/fonts/`, `assets/portraits/`, `assets/bgm/`, `assets/sfx/`
  - Editorial Vellum & Systems Kit: [assets/editorial-kit.js](assets/editorial-kit.js)
  - Bespoke Chiaroscuro Artwork: [assets/cutaways/constantinople-siege-painting.jpg](assets/cutaways/constantinople-siege-painting.jpg) · [assets/cutaways/chronicle-engraving-1453.jpg](assets/cutaways/chronicle-engraving-1453.jpg) · [assets/cutaways/mehmed-ii-portrait.jpg](assets/cutaways/mehmed-ii-portrait.jpg)
  - Headless Blender 5.2 LTS 3D Diorama Pipeline: [assets/3d/build_diorama_v3.py](assets/3d/build_diorama_v3.py) · [assets/3d/theodosian-breach.glb](assets/3d/theodosian-breach.glb) · [assets/3d/diorama-hero-study.png](assets/3d/diorama-hero-study.png) · [assets/3d/diorama-orbit.mp4](assets/3d/diorama-orbit.mp4) · [assets/3d/diorama-camera.json](assets/3d/diorama-camera.json) · [assets/3d/review/review_sheet.png](assets/3d/review/review_sheet.png)
  - High-CTR YouTube Thumbnail Reference Kit: [assets/thumbnails/thumbnail-contact-sheet.png](assets/thumbnails/thumbnail-contact-sheet.png) · [assets/thumbnails/draft-thumbs.html](assets/thumbnails/draft-thumbs.html) · [assets/thumbnails/thumb-A-chiaroscuro-split.png](assets/thumbnails/thumb-A-chiaroscuro-split.png) · [assets/thumbnails/thumb-B-cinema-poster.png](assets/thumbnails/thumb-B-cinema-poster.png) · [assets/thumbnails/thumb-C-vellum-interrupt.png](assets/thumbnails/thumb-C-vellum-interrupt.png) · [assets/thumbnails/thumb-D-3d-diorama.png](assets/thumbnails/thumb-D-3d-diorama.png)

## Verification and review log

1. **Contract validation:** `episode_qa.py --contract boards/lines-of-power` passed with `0` errors (`revision: "editorial v2 / visual v3"`, enforcing `storyboard.max_same_shot_run: 2`, `motion.max_static_seconds: 4.5`, `captions.region: null`, `packaging.max_cover_words: 4`, and 12 board judged rules including `hybrid-map-ceiling`, `non-geographic-off-map`, `tonal-and-perspective-rhythm`, and `high-ctr-thumbnail-trio`).
2. **Blender 5.2 LTS 3D asset audit (Colab T4 GPU):** `theodosian-breach.glb` (`272 KB`, meshopt + WebP) passed `bx_audit.deliverable(..., profile="game")` with **`pass: True, errors: []`** after resolving coplanar regiment/rubble intersections and remapping `ShaderNodeTexBrick` to `(X + Y, Z)` for horizontal ashlar stone courses. Visually inspected `review_sheet.png`, `diorama-hero-study.png`, and banking frames.
3. **Audio synthesis, CTC alignment & native listening:** Synthesized 72-word pilot narration via Fish Audio `Documentary (UK)` (`c3958f083c2d407982263c77cfa831e3`, `s3-pro-free`, `31.11s`), aligned `72/72` words via Colab T4 `facebook/wav2vec2-base-960h` CTC, verified `VO -15.83 LUFS` vs `BGM ducked -45.72 LUFS` (**`29.89 dB` headroom** `>= 20 dB`), and natively listened to raw take, `pilot-mix.wav`, and muxed `motion-preview.mp4` audio.
4. **HyperFrames check & decoded QA fingerprint:**
   - `hyperframes check --json` (256 craft samples): **`ok: true`**, `0` errors, `0` warnings.
   - `episode_qa.py --fingerprint boards/lines-of-power/motion-preview.mp4`: `1920×1080 @ 30.0 fps`, `duration_seconds: 31.9`, `first_motion_seconds: 0.2`, **`longest_static_seconds: 1.6`** (`<= 4.5` after adding archival rostrum push-in on Beat 3 copperplate medallion), `held_share: 0.09`, **`integrated_lufs: -14.12`**, **`true_peak_dbtp: -1.15`**.
   - Visually inspected decoded MP4 frames across all 5 pillars & transitions, fixing 3D pin badge auto-width, second ballistic arc impact coordinates, Beat 1 label clearance, and Beat 4 right-card footer padding.
5. **High-CTR Thumbnail Trio review & polish:** Visually inspected all four `1280×720` drafts plus YouTube Dark/Light browse simulator (`340px` + `18:42` timestamp badge), fixing full-canvas radial scrims (zero gradient clip lines), portrait full-height bleed on Option C, and Great Bombard muzzle alignment on Option D. User approved **Option A Primary + 2 companion variants (Options B & C, optional D swap)** and reviewed deliverables on Google Drive.
6. **Resource & archive hygiene:** Warm Colab session `ce-gpu` terminated (`0.00/hr`, `Active assignments: 0`). Previous Revision 2 preserved cleanly under [`revisions/v2/`](revisions/v2/DIRECTION.md); existing v2 productions retain their own contract snapshots untouched.

## Next action

Board `lines-of-power` (`editorial v2 / visual v3`) is **approved and ready for new long-form episodes** via `shortform-production`.
