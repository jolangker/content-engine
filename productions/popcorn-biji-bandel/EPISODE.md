# Popcorn dan Biji Bandel

## Brief and execution

- **slug:** `popcorn-biji-bandel`
- **topic:** Why a hard dried corn kernel pops into fluffy popcorn — the sealed pericarp hull acts as a pressure vessel, kernel moisture superheats and flashes to steam, the gelatinized starch puffs into a foam that sets — and why some kernels stay hard and unpopped (damaged/leaky hull or too little moisture).
- **topic_selection:** `auto` — delegated via `--topic=auto`; agent-selected recommended Topic #1 from the 10-topic shortlist below on 2026-11-29.
- **run note:** The user's first run of this invocation found a parallel agent already producing `productions/kopi-dan-utang-kantuk` (caffeine/adenosine) with the same options. The user chose *"buat episode lain"*, so caffeine was excluded and this separate production was created.
- **board:** `lab-koby` (`approved`, `editorial v1 / visual v1`)
  - Editorial direction: [EDITORIAL.md](../../boards/lab-koby/EDITORIAL.md)
  - Visual specification: [frame.md](../../boards/lab-koby/frame.md)
  - Board contract snapshot: [CONTRACT.json](CONTRACT.json) (`editorial v1 / visual v1`, SHA-256 `f6bc8cce4a39991d060f5d0d2fbc830290310bee04b5285b67ee17fbe2a8cfff`, validated via `episode_qa.py --contract productions/popcorn-biji-bandel`). No episode-specific overrides.
- **purpose:** Short-form Indonesian motion explainer (Pillar B — kitchen micro-science) turning a familiar snack moment into crisp causal clarity: Koby heats kernels in a pan, gets blasted by pops, dives inside a kernel to see the pressure-vessel mechanism, then proves it with a pricked-kernel test.
- **audience:** Curious general Indonesian short-form viewers; immediate recognition (*"kok selalu ada biji yang nggak mau meletus?"*) + memorable mechanism + concrete kitchen test.
- **format:** Portrait `1080x1920`, `30 fps`, `1.0x`; 2D bold TV-toon cel illustration on an asymmetric textured single-stage card with dark-flip (`#161229`) kernel/starch cutaways, C1–C4 cartoon callouts, T01–T12 transitions (≥3 of 4 families, max 2 uses per ID, no back-to-back repeats), cartoon/anime impact effects, centered kinetic captions (`[64, 1585, 952, 155]`).
- **duration_target:** `55–90 s`, `12–16 scenes`.
- **language:** Conversational lively Indonesian, `kamu`/`-mu` throughout; max 2 explained terms (planned: *perikarp* / kulit biji, *pati*).
- **audio:**
  - Narration: `use` — ElevenLabs `eleven_v4`, board voice Afri (`6jwMWfN6lKRW2Q3BIOsz`, [AUDIO.json](../../boards/lab-koby/AUDIO.json)).
  - SFX: `use` — pops, sizzles, pressure hiss, bass impacts, whooshes locked to visible bursts.
  - BGM: `null` (board contract).
- **requested_endpoint:** `content_package` (no `--until`).
- **delivery:** `package` (verified export + `CONTENT_PACKAGE.md` + non-blocking Drive archive; no Trypost delivery).
- **publishing_targets:** `[]` — inherited full (empty) account list from [boards/lab-koby/ACCOUNTS.json](../../boards/lab-koby/ACCOUNTS.json) on 2026-11-29.
- **schedule:** `none`
- **execution_policy:** `automation`
- **automation_after:** `none`
- **automation_state:** `active`
- **human_review:** `none`
- **pre_render_authorization:** `delegated by the user's --automation instruction`
- **independent_review route:** Host sub-agents are not used in this session unless the user explicitly asks; if no fresh-context reviewer is available at verification, the gate's `needs_human_review` final-preview checkpoint is kept (per quality gate).
- **unresolved_inputs:** None.

## Topic selection & overlap check

- **Overlap check:** Compared against all `TRACKER.json` productions (incl. in-flight `kopi-dan-utang-kantuk`), the board pilot (onion tears) and the only finished Lab Koby episode `pedas-dan-air-putih` (capsaicin/TRPV1, water vs milk). No production covers popcorn, kernel physics, steam pressure or starch puffing. Distinct takeaway: a physical pressure-vessel mechanism (thermodynamics + material), not a receptor/body mechanism.
- **Performance analysis:** none exists yet for `lab-koby`; selection guided by EDITORIAL.md / frame.md and the impact-effect strengths noted in `pedas-dan-air-putih/video/REVIEW.md`.
- **10-topic lightweight shortlist (2026-11-29):**
  1. **Kenapa biji jagung keras bisa meletus jadi popcorn — dan kenapa selalu ada biji yang bandel nggak meletus?** *(Pillar B — RECOMMENDED & SELECTED)* — Koby shakes a pan of kernels and gets pelted by pops; dive inside a kernel: hull as sealed pressure vessel, moisture → steam, starch foam; payoff test with a pricked/cracked kernel that only toasts.
  2. **Kenapa habis duduk bersila lama kaki kesemutan?** *(Pillar A)* — compressed nerve conduction & post-release misfiring; Koby at a lesehan gathering.
  3. **Kenapa minum es kecepetan bikin kepala ngilu (*brain freeze*)?** *(Pillar A)* — palate cooling and trigeminal referred pain; remedy evidence is thin, and it repeats the drink-at-table set-up of Episode #1.
  4. **Kenapa apel yang baru dipotong cepat cokelat, dan jeruk nipis menahannya?** *(Pillar B)* — enzymatic browning; mechanism shape (cell rupture + enzyme mixing) repeats the board's onion pilot.
  5. **Kenapa baju basah kelihatan lebih gelap?** *(Pillar B)* — light scattering vs water film; weak actionable test.
  6. **Kenapa cegukan datang mendadak?** *(Pillar A)* — diaphragm spasm + glottis closure; remedies poorly evidenced.
  7. **Kenapa badan tersentak pas mau tidur (*hypnic jerk*)?** *(Pillar A)* — mechanism still uncertain in literature.
  8. **Kenapa jari keriput habis mandi lama?** *(Pillar A)* — nerve-mediated vasoconstriction; functional explanation has mixed replication.
  9. **Kenapa cermin kamar mandi berembun?** *(Pillar B)* — condensation below dew point; thin on body/Koby physical comedy.
  10. **Kenapa nasi/roti sisa semalam jadi keras?** *(Pillar B)* — starch retrogradation; good but less spectacular visual payoff.
- **Research:** complete — [SOURCES.md](SOURCES.md) (S1–S9, claim map C1–C12, limitations recorded).
- **Selection rationale:** #1 maximises the board's signature impact vocabulary (every pop is a genuine physical rupture → starbursts, shockwaves, camera trauma), gives a crisp dark-flip cutaway inside one kernel (hull / endosperm / water / steam particles at 80–90% occupancy), is a universal Indonesian snack moment (berondong / popcorn bioskop), moves the board to Pillar B for variety after the body-themed Episode #1 and in-flight caffeine episode, and closes with a concrete kitchen test (a pricked kernel fails to pop) that proves the mechanism.

## Research questions

1. What structurally makes popcorn pop: pericarp as a moisture-tight pressure vessel; internal moisture content; temperature and internal pressure at rupture.
2. What happens to the starch at popping: gelatinization, rapid expansion into foam, setting as it cools; expansion ratio.
3. What causes unpopped kernels ("old maids"): pericarp damage/leaks, too low/high moisture.
4. Source of the "pop" sound and the jump, if used.
5. A safe, evidence-backed kitchen test/counter-move (pricked kernel; storage in a closed container to keep moisture).

## Hook options (2026-11-29, delegated under `--automation`)

No `lab-koby` performance analysis exists yet, so no mechanism has audience evidence for or against it.

### Option 1 — Puzzling behaviour inside a moment *(RECOMMENDED · SELECTED)*
- **Spoken (10 words, ~3.9 s):** *"Kenapa selalu ada biji jagung bandel yang nggak mau meletus?"*
- **Frame 0:** Warm kitchen stove; Koby (goggles, oven mitt) on the left third lifting the lid of a pan erupting with popcorn on the right two-thirds; at `0.25 s` a flake slams the lid → starburst + shake; by `2 s` one hard kernel sits alone at the bottom.
- **On-screen:** `SI BANDEL NGGAK MELETUS?` (top-right, coral bar) + centered captions.
- **Appeal / promise:** Everyone has seen the leftover kernels; the episode pays it with the pressure-vessel mechanism (C1–C6) and a leaky-hull answer proven by the needle test (C9–C11).

### Option 2 — Result first / scale shock
- **Spoken (11 words, ~4.3 s):** *"Biji jagung sekeras batu ini bisa meledak dalam seperseratus detik."*.
- **Frame 0:** Macro kernel on a pan with a cracking hull; `0.3 s` burst into a flake twice its size.
- **On-screen:** `MELEDAK DALAM SEKEJAP`
- **Appeal / promise:** Spectacle-led; pays with the mechanism but the unpopped-kernel twist arrives late.

### Option 3 — Myth flip
- **Spoken (11 words, ~4.3 s):** *"Popcorn meletus bukan karena jagungnya gosong, tapi karena bom uap."*
- **Frame 0:** Koby blamed a burnt pan; the pan is clean while a kernel bulges with steam.
- **On-screen:** `BUKAN GOSONG — BOM UAP`
- **Appeal / promise:** Sharp flip, but "gosong" is not a widely held belief, so the myth is weak, and "bom" overstates.

- **Selected:** Option 1 — `agent` choice under delegated authorization (`--automation`), not human approval. Reason: strongest everyday recognition, the turn ("rahasianya ada di dalam biji") lands by ~13 s, and the ending answers the opening question with a visible test.

## Script check (v1, [SCRIPT.md](SCRIPT.md), 2026-11-29)

- **Spoken words:** `192`. `episode_qa.py --budget` (Afri, 1 measured production, `2.58 wps`): 175 words → 71.2 s film; `words_for_range` `135–221`; 192 words → ~74.4 s speech, ~78 s film — **fits** `55–90 s`.
- **First sentence:** 10 words → ~3.9 s at 2.58 wps (≤ 5.0 s) — pass.
- **Selected hook three parts:** see Option 1 above (spoken line, frame 0 with `0.25 s` lid-slam starburst, on-screen `SI BANDEL NGGAK MELETUS?`).
- **Cold read:** Read the pure-narration block alone. `dia` (S03, S13) resolves to the lone kernel / the pricked kernel; `kita` (S13) = narrator + viewer running the test; listener is `kamu` (S03) only — no `lu`/`Anda`/`kalian`. Repairs made: S13 "Koby tusuk" → "coba kita tusuk" (Koby's name is not introduced in speech); S12 "biasanya" → "sering" to match C9 evidence strength. **Result: pass.**
- **Contract judged rules (script-relevant):**
  - `[pass] koby-test-subject`: S01 frame 0 shows Koby physically lifting the erupting pan lid; Koby stays in S04–S10 cutaways (knocking the hull, poking the jelly, shoving the frame).
  - `[pass] asymmetric-textured-stage`: planned polarity alternates S01 L/R → S14 L/R with no centered subject.
  - `[pass] five-layer-topic-detail`: warm stove/kitchen scenes S01–S03, S11, S13, S14; dark kernel/molecular cutaways S04–S10, S12 at 80–90 % occupancy.
  - `[pass] cartoon-callout-cards`: only C1–C4 + accent-bar headlines planned.
  - `[pass] diverse-smooth-transitions`: 13 seams T05, T09, T01, T07, T04, T03, T08, T10, T06, T02, T12, T11, T05 — all 4 families, no back-to-back repeats, max 2 per ID (T05 ×2).
  - `[pass] kinetic-impact-effects-and-centered-cc`: impacts at S01 lid slam, S02 pops, S04 knock, S09 rupture, S13 pops; centered captions throughout.
  - `[pass] actionable-closing-answer`: S13 needle test + S14 answer return to the warm kitchen; no CTA.
  - `[pass] consistent-pronouns-and-sourcing`: `kamu`/`kita` only; 2 terms (`perikarp`, `pati`) defined at first use; claims map to SOURCES.md C1–C11.

## Visual storyboard (v1, 2026-11-29)

- **Artifacts:** [video/STORYBOARD.md](video/STORYBOARD.md) (14 frames, estimated 81.7 s), [video/boards/storyboard.html](video/boards/storyboard.html), [video/boards/storyboard.png](video/boards/storyboard.png) (`1560 × 5139 px`; 45 images loaded, 0 broken, 0 console errors), 14 stills `video/boards/stills/frame-00-at-2.6s.png` … `frame-13-at-78.45s.png`, 31 poses in `video/boards/poses/` (`hook-0.0s/0.3s/3.0s`, `NN-a-start`/`NN-b-end` for all 14 frames).
- **Build:** stills and poses are snapshots of the real composition (`index.html` → `compositions/sNN.html` → `assets/episode-scenes.js`), so the storyboard layouts are the animation's starting layouts.
- **Agent visual inspection (delegated under `--automation`):** Two snapshot passes. Fixes before assembly: S03 X stamp moved off the C3 title; S04/S06/S09/S12 cutaways enlarged to 80–90 % stage occupancy; S07 molecules kept clear of the instrument column; S10 foam clip rebuilt as separate lobes (removed a wedge artefact) and restyled to read as steam bubbles → crisp white foam; S11/S14 stray stove plate removed; S14 kernel placed in Koby's hand; S02 lid angle fixed. Final PNG opened and checked: all 14 frames are present, in order and readable.
- **Checks:** `storyboard_lint.py --strict` **passed** (14 frames, `max_push_streak: 2`, `text_dominated_share: 0.0`); one number-sync failure was fixed by changing S11 copy `1/8` → `seperdelapan`. `npx hyperframes check --json`: `ok: true` (only expected `film_silent` before audio). `episode_qa.py --stage storyboard` **passed** ([video/verification/quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json), `disclose: []`).
- **Review:** agent-verified under delegated authorization (no human storyboard approval).
- **Preview server lifecycle:** no HyperFrames preview started; the board capture used an ephemeral in-process HTTP server that `tools/build_storyboard.py` shuts down in `finally`.

## Audio (v1, 2026-11-29)

- **Transport:** `elevenlabs_api` (`narration.py --check-api` ok, tier `starter`); model `eleven_v4`; voice Afri `6jwMWfN6lKRW2Q3BIOsz` (`board_config`, `boards/lab-koby/AUDIO.json`).
- **Take (one, cached):** `video/.media/audio/voice/narration-c0097583716be63b5d28.mp3` (`request_sha256 c0097583…cc9`, `72.96 s`, 192 words, `2.63 wps`). Tagged text in [video/audio_request.json](video/audio_request.json).
- **Placement:** `tools/place_narration.py` uses the maintained `audio_boundaries.place` → `video/assets/audio/narration-placed.wav` (`76.08 s`; 13 × 0.24 s pauses inside measured quiet gaps; normalized once to −14.3 LUFS / −2 dBTP). Film `77.5 s` (1.4 s tail). Receipt [video/audio_boundaries.json](video/audio_boundaries.json); preflight and proof-export boundary checks passed 13/13.
- **Word-locked visual cues:** e.g. S09 rupture on "duar" (45.26 s), S03 X stamp on "Ternyata" (10.92 s), S13 pin on "tusuk" (64.01 s) — stored in `timing.json` `cues`.
- **First sentence:** ends at 3.05 s (≤ 5.0 s).
- **BGM:** `none` (board contract `bgm: null`).
- **SFX:** `use` — 74 cues from bundled media-use SFX plus the board's `pvc-snap`, in [video/sound_design.json](video/sound_design.json) (cue table in STORYBOARD.md); no cue spans a scene cut. Redundant layered pops directly under louder cues were removed after the first export match.
- **Listening:** `unavailable` — this session cannot take audio input natively. Objective substitutes: faster-whisper `medium` on three slices matched the script with no spoken tags (`small` dropped the opening and hallucinated a clause; disregarded); ASR heard "bandel" as "Bundle" (phonetic near-miss, unconfirmed); vocal masking passed.

## Production & verification (v1, 2026-11-29)

- **Composition:** 14 canvas sub-compositions `video/compositions/s01–s14.html` + `captions.html`, rendered by `video/assets/episode-scenes.js` (+ `props.js`, board `kit.js`); built from `timing.json` by `tools/build_comps.py`. STORYBOARD frames all `status: animated`.
- **Draft proof:** [video/verification/proof.mp4](video/verification/proof.mp4) — `1080×1920 @ 30 fps`, `77.5 s`, first motion 0.2 s, longest static 0.0 s, −14.36 LUFS, −1.08 dBTP.
- **Checks:** `hyperframes check` ok (0 errors/0 warnings); `dom_lint` passed (g5 0, readcheck 0); `audio_boundaries --export` passed 13/13; `sound_design --export` passed 74/74 (median vocal-band SNR 33.88 dB); storyboard gate re-run on the measured plan: passed.
- **Review record:** [video/REVIEW.md](video/REVIEW.md) (`composition_sha256 4990beac…0597`); author pass with 5 P1 fixes; weakest shot s07 (pressure build reads mostly from the gauge).
- **Verification gate:** `episode_qa.py --stage verification --dom-lint` → **`needs_human_review`** (exit 2; [video/verification/quality-gate-verification.json](video/verification/quality-gate-verification.json)). Disclose: `independent-review: unavailable` (no sub-agent/worker used without the user's explicit request), `listening: unavailable`. All other gate checks passed.

## Preview server lifecycle

- **Project:** `productions/popcorn-biji-bandel/video`; **created by this run** via `npx hyperframes@0.9.104 preview --background`.
- **PID** `29268`, **port** `3002`, Studio URL `http://127.0.0.1:3002/#project/video`, log `C:\Users\muhth\AppData\Local\hyperframes\previews\c77a189c3a7b92a0.log`.
- **Hold:** kept alive for the human final-preview review required by the gate; release after the user's decision and any delivery render/export verification.

## Final preview, export & content package (v1, 2026-11-29)

- **Human final-preview review:** approved by the user (`"approve"`) on 2026-11-29, covering `video/verification/proof.mp4` and `composition_sha256 4990beac685222e7bddf021b3f176e27a3f8567be4a56ecfecd644694c450597`. Recorded as `independent_review: human` in [video/REVIEW.md](video/REVIEW.md). `listening` stays `unavailable` because the user did not state they listened.
- **Verification gate (re-run):** `passed` (disclose: `listening: unavailable`).
- **Delivery render:** authorized by the user's approval together with `--automation`. `npx hyperframes@0.9.104 render --quality looks` (CRF 16) → [exports/popcorn-biji-bandel.mp4](exports/popcorn-biji-bandel.mp4): `77.50 s`, `1080×1920 @ 30 fps`, H.264 yuv420p + AAC 48 kHz stereo, `144,304,214 bytes`, SHA-256 `9fa5ac59164906e7fd40acdb33fc4b4da60d0000af0c95334e3f025a8ccf27a3`.
- **Export checks:** `audio_boundaries --export` 13/13 quiet cuts; `sound_design --export` 74/74 cues, vocal masking passed (median SNR 33.88 dB); fingerprint first motion 0.2 s, longest static 0.0 s, −14.36 LUFS, −1.08 dBTP.
- **Export gate:** `episode_qa.py --stage export --film exports/popcorn-biji-bandel.mp4` → **`passed`** ([video/verification/quality-gate-export.json](video/verification/quality-gate-export.json); disclose `listening: unavailable`).
- **Cover:** fresh Variant B (*Big-Face Reaction*) authored in [video/thumbnail.html](video/thumbnail.html) and exported via `boards/lab-koby/export-thumbnail.py` → [exports/thumbnail.png](exports/thumbnail.png).
- **Content package:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) — platform-neutral, Indonesian; recommended title *"Kenapa Selalu Ada Biji Jagung yang Nggak Mau Meletus?"*; optional upload settings left `unset`.
- **Preview release:** `preview --stop` → `not-running`; PID 29268 gone and port 3002 free (verified 2026-11-29).

## Google Drive archive

- **Status:** `ok` (`env_source: doppler`)
- **Remote path:** `lab-koby/popcorn-biji-bandel`
- **Folder ID:** `13jFSel25dbuJuCS0Qwx4FKZFDkuEL54C`
- **Folder URL:** https://drive.google.com/drive/folders/13jFSel25dbuJuCS0Qwx4FKZFDkuEL54C
- **Synced at:** `2026-11-29T16:47:03Z`
- **Files:** `popcorn-biji-bandel.mp4` (`skipped`, 144,304,214 bytes, MD5 `5e7453b55716e00e2dc8b181805c3810`), `thumbnail.png` (`updated`, fresh Variant B, 2,989,797 bytes, MD5 `4c2f1d8866fad71837022859b29da2ba`), `CONTENT_PACKAGE.md` (`updated`, 5,497 bytes, MD5 `1ca9416468f5c60f5b1472202f47d64c`)

## Status

- **Stage:** `content_package` (`complete`)
- **Next action:** Complete (`requested_endpoint: content_package`, `delivery: package`). Ready for manual upload using [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md). Optional follow-ups: listen to the mix (check how "bandel" is pronounced), the s07 wow_upgrade, or connect accounts in `boards/lab-koby/ACCOUNTS.json` for Trypost delivery.
