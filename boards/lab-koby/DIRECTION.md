# Lab Koby

Working name: **Lab Koby** (`boards/lab-koby`). Status: **approved** (`editorial v3 / visual v2`), ready for episode production selection. Previous approved `v1` package is preserved under [revisions/v1/](revisions/v1/) and previous `editorial v2` documents under [revisions/editorial-v2/](revisions/editorial-v2/).

## Brief and exploration history

- **2026-11-28 — Initial open brief:** The user requested a new motion-explainer board on any topic featuring a consistent mascot rich in actions and expressions (`/shortform-board bikin board motion explainer tentang apapun dengan maskot yang konsisten dan kaya kan aksi juga ekspresi`). Four distinct animated directions were pitched via an ephemeral direction peek; the user selected **Koby** (the elastic test-subject mascot).
- **2026-11-29 — Illustration, rig, and transition deep-dive:**
  1. **Illustration & stage style:** Selected **Variant A2** (*Bold TV-Toon Cel + Dark Stage Flip* — thick `#191624` outer contours, two-tone cel shading with subtle halftone dots, crisp rim highlights, and `#161229` dark cutaway scenes).
  2. **Frame cadence:** **Full 30fps** smooth deterministic motion across character acting, particles, and camera moves.
  3. **Editorial scope:** Expanded to cover both **Human Body, Brain & Reflexes** and **Everyday Household / Kitchen Micro-Science**.
  4. **Topic detail & stage composition:** Established the 5-layer topic illustration standard (inhabited multi-prop real-world environments + 80–90% occupancy cellular/molecular cutaways). Dropped multi-card bento stacking in favor of **one clean subtly textured card** (`3.5%` baked paper/film grain + halftone shadow accents + soft vignette) composed **asymmetrically** with alternating left/right Rule-of-Thirds polarity.
  5. **Callout cards & transition vocabulary:** Banned thin neon-bordered dark UI boxes and monospace labels; replaced them with four cartoon-ink textured asymmetric callout archetypes (`C1`–`C4`) and expanded the transition library to **12 smooth transitions (`T01`–`T12`) across 4 functional families** with anti-bias rules.
  6. **Direction approval & naming:** Accepted with *"approve dan kita pakai Lab Koby"*, authorizing creation of the draft board package (no episode production or publishing requested).
- **2026-11-29 — Draft v1.1 user review revisions:** After reviewing v1, the user requested three targeted upgrades:
  1. **Exciting young voiceover (*"ganti voiceover ke suara anak muda yang exciting"*):** Selected and configured **Afri – Young Social Media Creator** (`voice_id`: `6jwMWfN6lKRW2Q3BIOsz`, young upbeat Jakarta-accented Indonesian male voice) in [AUDIO.json](AUDIO.json), replacing the laid-back middle-aged `.env` fallback (`CwhRBWXzGAHq8TQ4Fs17`), and synthesized a punchier 50-word `eleven_v4` pilot narration take with expressive delivery tags.
  2. **Horizontally centered subtitles/CC (*"subtitle/cc ditaro tengah"*):** Moved timed kinetic captions to horizontal center (`x = 540`, `y = 1610`, contract region `[64, 1585, 952, 155]`, `38px` `Plus Jakarta Sans` 800) with a `1.16x -> 1.0x` active-word spring highlight pop in `#FFB82E`, while keeping headlines, subjects, and callouts strictly asymmetric.
  3. **Cartoon/anime impact effects (*"kurang di 'impact effects'"*):** Added procedural visual impact punctuation (`drawImpactStarburst`, concentric shockwave rings, directional splatter sparks, `drawActionSpeedLines` perimeter radial lines, `drawElectricStingSpikes`, and `getCameraImpact` damped trauma shake + snap-zoom on the world layer while keeping centered captions and card trim rock-steady) paired with a 16-cue layered impact & foley audio mix (`impact-bass-1/2`, snaps, pops, zaps, splashes, and whooshes).

## Package inventory

- [Editorial framework v3](EDITORIAL.md) — 5 topic pillars (`Body & Everyday Physiological Reflexes`, `Everyday Kitchen, Household & Micro-Science`, `Nature, Weather & Everyday Creatures`, `Everyday Myth-Busters`, `Psychology Concepts & Behavioral Effects`)
- [Visual specification v2](frame.md)
- [Production contract (`editorial v3 / visual v2`)](CONTRACT.json) — validated with `episode_qa.py --contract boards/lab-koby` (`craft.dom_lint: true`, `craft.rubric_min_score: 7.0`, `craft.require_wow_fix: true`)
- [Editable style board v2](style-board.html) and [rendered PNG](style-board.png), exported via [export-board.py](export-board.py)
- [Four independent 1080×1920 studies](studies/studies.html): [hook.png](studies/hook.png), [cutaway.png](studies/cutaway.png), [molecular.png](studies/molecular.png), [habit.png](studies/habit.png)
- [Playable motion preview MP4](motion-preview.mp4) and [editable HyperFrames project](motion-preview/index.html)
- [Canonical v2 drawing, darkMode rig, callout, transition & impact kit](assets/kit.js), [studies & pilot choreography](assets/scenes.js), [vendored MarkKit](assets/procedural-kit/mark-making.js), [vendored MotionKit](assets/procedural-kit/motion-kit.js), [Variant B thumbnail kit](assets/thumbnail-kit.js), [local font rules](assets/type.css)
- [Episode thumbnail exporter](export-thumbnail.py) — renders each episode's fresh Variant B (*Big-Face Reaction Close-Up*) `video/thumbnail.html` into `exports/thumbnail.png` (`1080 × 1920`) for `content_package` and Google Drive archival (`lab-koby/<slug>/thumbnail.png`)
- [Social media branding kit](social/SOCIAL_BRANDING.md) — avatar ([profile-avatar.png](social/profile-avatar.png)), YouTube banner ([youtube-banner.png](social/youtube-banner.png)), Facebook cover ([facebook-cover.png](social/facebook-cover.png)), and Indonesian bios/descriptions
- [Voice configuration](AUDIO.json): reset to `{"schema_version": 1, "voice_id": null}` on 2026-12-06 to inherit the workspace Fish Audio (`s3-pro-free`) default (historical pilot voice: ElevenLabs **Afri – Young Social Media Creator**, `6jwMWfN6lKRW2Q3BIOsz`, `eleven_v4`)
- [Publishing accounts](ACCOUNTS.json): empty (`[]`), awaiting user target selection
- [Preserved approved v1 archive](revisions/v1/) — retained intact for historical episodes (`pedas-dan-air-putih`, `kopi-dan-utang-kantuk`, `popcorn-biji-bandel`, `kesemutan-habis-bersila`)
- [Preserved approved editorial v2 archive](revisions/editorial-v2/) — retained intact for episodes snapshotted on `editorial v2 / visual v2` (`nasi-sisa-nasi-goreng`)

## Provenance and licenses

- **Artwork & rig:** 100% original procedural 2D Canvas illustrations and parametric rig built in code for `Lab Koby`; no external images or reference watermarks. Illustrative copy and figures in the four sample studies and pilot are format demonstrations to be re-verified per episode.
- **Typography:**
  - *Bricolage Grotesque Bold* — Atelier Anchor, SIL Open Font License 1.1 (`assets/fonts/BricolageGrotesque-Bold.ttf`, `assets/fonts/BricolageGrotesque-OFL.txt`).
  - *Plus Jakarta Sans Variable* — Tokotype / The Plus Jakarta Sans Project Authors, SIL Open Font License 1.1 (`assets/fonts/PlusJakartaSans-Variable.ttf`, `assets/fonts/PlusJakartaSans-OFL.txt`).
- **Pilot audio:**
  - *Narration:* One authorized `eleven_v4` take for v1.1 via `elevenlabs_api` (`narration.py`), 50 spoken Indonesian words in `16.64 s` (`motion-preview/.media/audio/voice/narration-5906e9d3ed75ca11c1b2.mp3`, `request_sha256: 5906e9d3ed75ca11c1b23478a3caaf86bd86812405dd659946dfdcaf642c8b7e`, metadata in `motion-preview/audio_meta.json`). Previous v1 take (`narration-096f45f6f810fb5f4ab9.mp3`) is preserved in `.media/audio/voice/`.
  - *Sound effects:* Reused from bundled `media-use` SFX (`impact-bass-1.mp3`, `impact-bass-2.mp3`, `ping.mp3`, `glitch-1.mp3`, `pop.mp3`, `whoosh.mp3`, `whoosh-short.mp3`, `chime.mp3`) and workspace CC0 Freesound/Openverse foley (`pvc-snap.mp3` by LordForklift CC0 1.0; `water-splash.mp3` by Joao_Janz CC0 1.0). Mixed via [mix.py](motion-preview/audio/mix.py) across 16 synchronized cues to `17.2 s` (`-14.63 LUFS` pre-mux / `-14.66 LUFS` muxed MP4).

## Rendered visual & audio review (v1.1)

Inspected on 2026-11-29 across board scale (`1440 px`), full `1080 × 1920` studies, decoded MP4 impact contact sheets, and native audio playback:

- **Static studies & style board (`style-board.png`, `studies/*.png`):** Re-exported via `export-board.py` with centered `38px` captions (`x = 540, y = 1610`), auto-sized `C1`–`C4` cartoon callouts, comic starburst flashes, shockwave rings, perimeter radial speed-lines, and electric nerve sting spikes across `hook.png`, `cutaway.png`, `molecular.png`, and `habit.png`. Zero text clipping or caption collisions; full hex/font parity with [frame.md](frame.md) and [CONTRACT.json](CONTRACT.json).
- **Motion preview (`motion-preview.mp4`):** `17.2 s`, `1080 × 1920`, `30 fps`, rendered via HyperFrames `0.9.86` (`hyperframes check` passed with `0` errors). Demonstrates:
  - Scene 1 asymmetric kitchen hook (`0.0–3.94 s`) with twin knife-chop starbursts + camera shakes (`0.50 s`, `1.75 s`) and tear-flood impact burst (`2.86 s`);
  - `T01` logarithmic portal zoom-in (`3.94–4.86 s`) framed by radial action speed-lines;
  - Scene 2 honeycomb plant cells + `C1` chamfered slab (`4.86–9.42 s`) with full cell-rupture starburst + shockwave explosion at `7.46 s` (*"pecah!"*);
  - `T04` upward camera follow-track along rising sulfur gas (`9.42–10.32 s`);
  - Scene 3 cornea/tear-film/lacrimal cutaway + `C2` stepped ticket (`10.32–13.12 s`) with electric nerve sting spikes + trauma shake at `12.10 s` (*"perih banget!"*);
  - `T07`/`T09` falling tear match-cut + ice-bowl splash impact (`13.12–13.94 s`);
  - Scene 4 cold onion counter-move + `C3` trapezoid note + Koby eureka starburst (`13.94–17.20 s`).
- **QA fingerprint (`episode_qa.py --fingerprint --caption-region 64,1585,952,155`):**
  - `first_motion_seconds`: `0.2 s` (contract max `1.0 s`)
  - `longest_static_seconds`: `0.0 s` (contract max `2.5 s`)
  - `held_share`: `0.0`
  - `integrated_lufs`: `-14.66 LUFS` (contract window `-15.0` to `-13.0 LUFS`)
  - `true_peak_dbtp`: `-1.47 dBTP` (contract max `-0.5 dBTP`)
- **Audio & native listening (`listening: agent`):** Both the raw Afri `eleven_v4` narration take (`16.64 s`, 50 words) and the assembled 16-cue `pilot-mix.wav` were listened to natively by the agent. Delivery is lively, young, and expressive, zero delivery tags were spoken aloud, Indonesian pronunciation (*belerang*, *enzimnya*, *perih*) is crisp, and low-end bass impacts + snaps/zaps/splashes punctuate hits cleanly without masking speech.
- **Preview server lifecycle:** `export-board.py` shut down its ephemeral local HTTP server in `finally`; HyperFrames `render` ran headless with no background preview server started or left running.
- **Remaining review items / limits:**
  - The pilot demonstrates 4 of the 12 transitions (`T01`, `T04`, `T07`, `T09`) and 3 of the 4 callout cards (`C1`, `C2`, `C3`); `C4` is demonstrated in static study `habit.png`, and the full `T01`–`T12` set is catalogued in `frame.md` and `style-board.png`.
  - [ACCOUNTS.json](ACCOUNTS.json) remains empty (`[]`) until the user specifies publishing accounts.

## Approval & next action

- **2026-11-29 — Package accepted (`approved`):** User approved the complete `Lab Koby` (`editorial v1 / visual v1`) board package including `style-board.png`, `motion-preview.mp4`, Afri narration voice (`6jwMWfN6lKRW2Q3BIOsz`), centered kinetic captions, and cartoon/anime impact effects. `TRACKER.json` updated to `approved` and draft badge replaced with `APPROVED` on `style-board.html` / `style-board.png`.
- **2026-11-29 — Operational deliverable update (fresh Variant B episode thumbnail + Drive archive & social kit):** Per user request and 4-variant thumbnail direction review on `pedas-dan-air-putih`, locked **Variant B (*Big-Face Reaction Close-Up*)** as the required fresh standalone `1080 × 1920` episode thumbnail (`video/thumbnail.html` → `exports/thumbnail.png` via [export-thumbnail.py](export-thumbnail.py), never raw video-frame grabs) + Google Drive archival (`lab-koby/<slug>/thumbnail.png`) in [frame.md](frame.md#7-episode-thumbnail--google-drive-deliverable-variant-b--big-face-reaction), [EDITORIAL.md](EDITORIAL.md#deliverables-and-archive), and [CONTRACT.json](CONTRACT.json), and added social branding assets under [social/](social/SOCIAL_BRANDING.md). Board approval and creative revision remain unchanged.
- **2026-11-29 — Approved script refinement (natural `"Koby"` mentions + smooth `"Lab Koby"` closing CTA):** Per user approval, updated [EDITORIAL.md](EDITORIAL.md#mascot-mention--smooth-closing-cta), [frame.md](frame.md#6-cartoon--anime-impact-effects-centered-captions-and-audio), [CONTRACT.json](CONTRACT.json), and [assets/kit.js](assets/kit.js) for future productions: mention `"Koby"` naturally `2–3×` per episode (opening `S01/S02`, optional physical test `S11–S13`, closing `S14`), rotate across three anti-cliché closing CTA patterns weaving consecutive **`Lab Koby`**, hold `#FFB82E` highlight across both words of **`Lab Koby`**, and softly fade in the configured `ACCOUNTS.json` handle beneath the caption in the final ~2 s. Existing delivered episodes keep their original snapshots.
- **2026-11-30 — v2 refinement accepted (`approved`, `editorial v2 / visual v2`):** User accepted the `draft-v2/` package with *"approve"*. Archived the previous approved `v1` documents, visual source, exports, and assets under [revisions/v1/](revisions/v1/) (existing delivered episodes keep their original `v1` snapshots untouched), promoted `v2` into `boards/lab-koby/`, updated `APPROVED · EDITORIAL V2 & VISUAL V2` badges, and re-exported `style-board.png` + `studies/*.png`.
  - *Upgrades locked in v2:* Physical **Bold TV-Toon Ink + Zine Risograph Halftone** mark-making hand + 3-layer split cutaways via vendored [mark-making.js](assets/procedural-kit/mark-making.js) & [motion-kit.js](assets/procedural-kit/motion-kit.js); caption-safe `Camera2D`, `impulseTrain` cell flex, `laggedFollowThrough` antennae, `lerpOklch`, `drawSmearArc`, `drawDappledLight`, `drawContactShadow`, `drawSpecularSweep`; `darkMode: true` Koby white sticker rim & amber stalks/legs; fixed `C2` tag capsule contrast bug (`MISEL`/`ASAM!`); `27px` phone-legible callouts entering via oversize/edge settle (zero `scale(0)`); `warmTeal (#0D9480)` warm-card contrast guard; wider active-word caption clearance; layered back/front starbursts; canonical cross-composited `renderTransition` (`T01`–`T12`) with arched `T11` eyelids; and enabled `CONTRACT.json` craft gating (`craft.dom_lint: true`, `craft.rubric_min_score: 7.0`, `craft.require_wow_fix: true`).
  - *Verified v2 QA fingerprint (`episode_qa.py --fingerprint boards/lab-koby/motion-preview.mp4 --caption-region 64,1585,952,155`):* `first_motion_seconds: 0.2 s`, `longest_static_seconds: 0.0 s`, `held_share: 0.0`, `caption_region_masked: true`, `integrated_lufs: -14.65 LUFS`, `true_peak_dbtp: -1.45 dBTP`; `hyperframes check` passed (`ok: true`, `0` errors).
  - *Preview server lifecycle:* `export-board.py` shut down its ephemeral local HTTP server in `finally`; `hyperframes` ran headless with no background server left running.
- **2026-12-01 — Editorial v3 accepted (`approved`, `editorial v3 / visual v2`):** User approved the 5-pillar editorial expansion (`"approve dan buatkan pr"`). Preserved previous `editorial v2` `EDITORIAL.md` and `CONTRACT.json` under [revisions/editorial-v2/](revisions/editorial-v2/), promoted `EDITORIAL.md` (`editorial v3`) and `CONTRACT.json` (`editorial v3 / visual v2`) into `boards/lab-koby/`, and removed `draft-editorial-v3/`.
  - *5 active topic pillars:* **Pillar A — Body & Everyday Physiological Reflexes**, **Pillar B — Everyday Kitchen, Household & Micro-Science**, **Pillar C — Nature, Weather & Everyday Creatures**, **Pillar D — Everyday Myth-Busters**, and **Pillar E — Psychology Concepts & Behavioral Effects (*Konsep Psikologi*)**, with explicit non-overlap guards against `ruang-di-antara`, `budidaya-di-halaman`, and `di-balik-benda` plus replication-checked psychology sourcing.
  - *Visual v2 preserved:* `frame.md`, `style-board.png`, `studies/*.png`, `motion-preview.mp4`, and `assets/` remain unchanged and valid.
- **Next action:** Ready for new episode productions across all 5 pillars on `Lab Koby` (`editorial v3 / visual v2`) via `/shortform-production` (and optional future updates to [ACCOUNTS.json](ACCOUNTS.json) or [social/SOCIAL_BRANDING.md](social/SOCIAL_BRANDING.md)).
