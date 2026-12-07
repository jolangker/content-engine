# Sejarah Nyeleneh — Board Direction & Review State

- **Board slug:** `sejarah-nyeleneh`
- **Working name:** Sejarah Nyeleneh (*Kronik Antah Barata*)
- **Status:** `approved` (**Visual Package v2, Editorial Framework v2, `CONTRACT.json` v2 & Canonical Thumbnail Spec Opsi #1** accepted 2026-12-07; previous approved v1 archived intact under [revisions/v1/](revisions/v1/) to preserve `perang-babi-1859`).
- **Current phase:** Approved v2 & ready for episode production (`/shortform-production --board sejarah-nyeleneh`).
- **Last updated:** 2026-12-07

## Accepted direction (v2 — *Kronik Antah Barata*, approved 2026-12-07)

Full editorial and visual evolution of `sejarah-nyeleneh` from literal historical anecdotes (v1, archived in [revisions/v1/](revisions/v1/)) into **100% fictional satirical chronicles of Indonesian-style governance, bureaucracy, and public policy** set inside one consistent cross-era fictional Nusantara universe: **Antah Barata**.

- **Accepted Editorial Framework v2:** [EDITORIAL.md](EDITORIAL.md) + [CONTRACT.json](CONTRACT.json) — cross-era fictional universe **Antah Barata** (named in sentence 1 for zero-watermark fictional cue), **5 recurring satirical governance pillars** (*Birokrasi & Stempel*, *Proyek Mercusuar & Anggaran*, *Drama Istana & Pencitraan*, *Pajak & Ekonomi Rakyat*, *Hukum Tebang Pilih*), 4-check decoding/systemic-satire litmus test (non-defamatory, zero real living officials/parties/agencies named), 5 concrete Indonesian spoken-voice anchors, 55–75 s runtime (`140–225` words), 7-beat comedic spine, and clean-frame `0%`-text ironic button endings.
- **Accepted Visual Package v2:** [frame.md](frame.md), [style-board.png](style-board.png), [motion-preview.mp4](motion-preview.mp4) — **Tier B+: Painted-Texture Nusantara 2.5D-in-3D Toon Diorama** (`THREE.NoToneMapping`, `#130016` ink outlines, procedural painted `CanvasTexture` bricks/roof tiles/stone/papers, volumetric power-contrast 2D characters [broad-shouldered editorial caricature officials + expressive chibi/storybook citizens — zero stickmen], continuous anticipation-action-overshoot kinematics, 3-move snap camera grammar, hybrid 3D particle + 0%-text 2D comic impact FX, and deterministic Z-buffer subtle DoF).
- **Operational configurations (undecided stubs):**
  - Narration voice: [AUDIO.json](AUDIO.json) (`voice_id: null`, inheriting workspace default `fish_audio` `s3-pro-free` via `FISH_AUDIO_VOICE_ID`).
  - Publishing destinations: [ACCOUNTS.json](ACCOUNTS.json) (`accounts: []`).

## Active v2 package deliverables

- **Editorial framework & contract:** [EDITORIAL.md](EDITORIAL.md), [CONTRACT.json](CONTRACT.json) (`revision: "editorial v2 / visual v2"`, validated via `episode_qa.py --contract boards/sejarah-nyeleneh` — exit code `0`, `10` board-specific `judged` rules + `6` standing gate rules, all anchors verified).
- **Canonical visual spec:** [frame.md](frame.md)
- **Reusable v2 kits & runtime:** [assets/puppet-kit-v2.js](assets/puppet-kit-v2.js), [assets/toon-stage-v2.js](assets/toon-stage-v2.js), `assets/vendor/` (Three.js r170 ESM, MIT), `assets/fonts/` (`Bricolage Grotesque`, `Plus Jakarta Sans`, SIL OFL 1.1).
- **Static style board v2:** [style-board.html](style-board.html) → [style-board.png](style-board.png) (4 independent live-rendered Three.js 9:16 *Antah Barata* studies across Pillars 1–5, canonical palette tokens, 5-character volumetric rig strip, snap camera & impact FX spec, live WebGL audit: `129` draw calls / `14,918` tris).
- **Playable motion preview v2:** [motion-preview/](motion-preview/) → [motion-preview.mp4](motion-preview.mp4) (`25.0 s`, `1080 × 1920`, `30.0 fps`, `29.8 MB`, Fish Audio `s3-pro-free` Indonesian narration + comedic pizzicato BGM + 14 frame-synced bundled SFX).
- **Approved canonical thumbnail / cover style (Opsi #1 — *Shock Freeze-Frame Impact*, accepted 2026-12-07):** [thumbnails/thumb-01-gapura-emas.png](thumbnails/thumb-01-gapura-emas.png) (editable generator: [thumbnails/thumbnail-drafts.html](thumbnails/thumbnail-drafts.html)`?thumb=1`; codified in [frame.md](frame.md#impact-fx--finishing)). Full 4-archetype exploration sheet remains archived for reference at [thumbnails/thumbnail-sheet.png](thumbnails/thumbnail-sheet.png).
- **Google Drive v2 review folder:** `Content Engine Media/sejarah-nyeleneh/_board-preview-v2` (`https://drive.google.com/drive/folders/1Cd4rvMlN17-LHcU3WwFJ0_fwsiSTh700`).

## Visual craft review & technical verification (v2)

### Inspection & fixes applied
1. **Draw-call batching (`287 → 129/130` calls):** Added zero-dependency `optimizeStaticGroup()` in `toon-stage-v2.js` merging static same-material meshes and edge `LineSegments` per structure, keeping heaviest draw calls cleanly under `<= 150`.
2. **Style Board v2 framing & sheet margin:** Pulled Study 4 camera (`z = 16.4`) and tightened character X spacing so all courtroom figures and Study 3 caping rims stay inside horizontal safe margins, placed Study 4's starburst strictly on the gavel clear of Hakim's face, and increased sheet height (`2200 × 1620`).
3. **Thumbnail drafts framing & 3D-projected callouts:** Pulled camera distances across all 4 thumbnail drafts so flanking citizens sit 100% uncropped inside both `9:16` and `3:4` IG profile center-crops, projected the 3D world position of the green mango onto 2D screen space in Draft 4 so the crimson ring & arrow lock dead-center onto the mango, and shifted Hakim's gavel starburst completely clear of his face.

### Verification metrics (`motion-preview.mp4` v2)

| Check / Metric | Board Pilot v2 (`motion-preview.mp4`) | Status |
| --- | --- | --- |
| `hyperframes check --json` (Colab `ce-cpu`) | `0` lint, `0` runtime, `0` layout (`9` samples, `23/23` overlap), `0` contrast, `0` craft (`121` samples / `200/200`), `0` audio | **Pass** |
| Seek-identity proof (`threejs.md#6`) | `max_pixel_diff = 0` at `t = 9.7 s` (`9.7→18.0→0.2→9.7`) and `t = 14.7 s` (`14.7→0.2→24.0→14.7`) | **Pass** |
| Heaviest-frame WebGL budget | Max `130` draw calls, `14,566` tris (`77` calls / `8,870` tris in Scene 2 crowd + flying papers) | **Pass** (`<= 150` calls / `<= 500k` tris) |
| First picture motion / static holds | `first_motion = 0.20 s`, `longest_static = 0.00 s`, `held_share = 0.0%`, `mean_active_area = 0.3076` | **Pass** *(measured via FFmpeg + stdlib; system Python lacks `numpy`)* |
| Integrated loudness / true peak | `-13.72 LUFS` / `-0.98 dBTP` | **Pass** (`-15.5..-13.0 LUFS`, `<= -0.5 dBTP`) |
| Native playback & listening review | Full `25.0 s` MP4 watched & heard natively (`agent`); crisp Fish Audio `s3-pro-free` ID delivery, zero read-aloud tags, tight SFX sync | **Pass** |
| Cleanup (preview servers & Colab) | Ephemeral local HTTP servers closed in `finally`; all Colab sessions stopped/unassigned (`0` live sessions / `0` active assignments) | **Clean** |

## Archived previous revision (`v1`)

Previous approved Visual Package v1 + Editorial Framework v1 (derived via `/video-to-board` from `3e6vsu.mp4`, with quantitative provenance in [references/ANALYSIS.md](references/ANALYSIS.md) and Drive review folder `https://drive.google.com/drive/folders/1PbFE-k9l7cs2zYLGnodOdY7jYmeU_10Q`) is preserved intact under [revisions/v1/](revisions/v1/) so existing production `perang-babi-1859` retains its recorded v1 direction.

## Next action

- **v2 (`Kronik Antah Barata`) is `approved` and active** (including canonical Thumbnail Spec Opsi #1) for new episodes via `/shortform-production --board sejarah-nyeleneh`.
- Optional operational updates (non-breaking): assign a dedicated narrator voice in [AUDIO.json](AUDIO.json) or destination handles in [ACCOUNTS.json](ACCOUNTS.json) whenever ready.
