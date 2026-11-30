# Kesemutan Habis Bersila

## Brief and execution

- **slug:** `kesemutan-habis-bersila`
- **topic:** Why a leg "falls asleep" and then tingles after sitting cross-legged (*duduk bersila*): sustained pressure squeezes a leg nerve and the tiny vessels that feed it, so signals stop (numb, heavy leg); after release, recovering sensory fibres fire spontaneous signals (pins-and-needles, *parestesia*) before settling — and the safe counter-move (straighten, move the ankle, wait before walking, shift position during long sitting).
- **topic_selection:** `auto` — delegated via `--topic=auto`; agent-selected recommended Topic #1 from the 10-topic shortlist below on 2026-11-29.
- **pillar rotation (user instruction "pastikan topik pilar dirotasi"):** Lab Koby history in pipeline order: `pedas-dan-air-putih` (Pillar A), `kopi-dan-utang-kantuk` (Pillar A), `popcorn-biji-bandel` (Pillar B). The previous episode was Pillar B, so this episode rotates to **Pillar A — Body, Brain & Everyday Reflexes**. Rule recorded for the next run: alternate A/B against the latest episode (next: Pillar B).
- **board:** `lab-koby` (`approved`, `editorial v1 / visual v1`)
  - Editorial direction: [EDITORIAL.md](../../boards/lab-koby/EDITORIAL.md)
  - Visual specification: [frame.md](../../boards/lab-koby/frame.md)
  - Board contract snapshot: [CONTRACT.json](CONTRACT.json) (`editorial v1 / visual v1`, SHA-256 `102659253b7065bd6e7c217547f031aa6ab9dc2d1028a449f44c430f883c97e9`, validated via `episode_qa.py --contract productions/kesemutan-habis-bersila`). No episode-specific overrides.
- **purpose:** Short-form Indonesian motion explainer (Pillar A) turning a universal *lesehan* moment into causal clarity: Koby stands up after long cross-legged sitting, his leg won't obey, then buzzes with static; we dive inside the squeezed nerve, see why it goes silent and why it "rings" when released, then return for the safe wake-up move.
- **audience:** Curious general Indonesian short-form viewers; immediate recognition (*"habis kondangan/pengajian duduk bersila, kaki langsung kesemutan"*) + memorable mechanism + concrete counter-move.
- **format:** Portrait `1080x1920`, `30 fps`, `1.0x`; 2D bold TV-toon cel illustration on an asymmetric textured single-stage card with dark-flip (`#161229`) nerve cutaways, C1–C4 cartoon callouts, T01–T12 transitions (≥3 of 4 families, max 2 uses per ID, no back-to-back repeats), cartoon/anime impact effects, centered kinetic captions (`[64, 1585, 952, 155]`).
- **duration_target:** `55–90 s`, `12–16 scenes`.
- **language:** Conversational lively Indonesian, `kamu`/`kita` throughout; max 2 explained terms (planned: *parestesia*, *saraf*).
- **audio:**
  - Narration: `use` — ElevenLabs `eleven_v4`, board voice Afri (`6jwMWfN6lKRW2Q3BIOsz`, [AUDIO.json](../../boards/lab-koby/AUDIO.json)).
  - SFX: `use` — bass impacts, electric zaps/static fizz for tingling, whooshes, pops locked to visible events.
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
- **independent_review route:** host sub-agent with fresh context (the workspace rules require a reviewer other than the author before the delivery render).
- **post-completion cleanup (user instruction "cleanup artifak produksi agar storage tetap lega setelah selesai"):** after the export, package and Drive archive are verified, delete this production's regenerable heavy artifacts (HyperFrames sources/renders, audio caches, stills/poses, `node_modules`, proof renders) and keep only the Git-archive set (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`). The MP4 is removed locally only when the Drive archive verifies it.
- **unresolved_inputs:** None.

## Topic selection & overlap check

- **Overlap check:** Compared against every `TRACKER.json` production and the three Lab Koby episodes (`pedas-dan-air-putih` capsaicin/TRPV1; `kopi-dan-utang-kantuk` caffeine/adenosine; `popcorn-biji-bandel` kernel pressure vessel) plus the board pilot (onion tears). No production covers nerve compression, limb "falling asleep" or paresthesia. Distinct takeaway: a mechanical-pressure → nerve-signal mechanism (silence then misfire), not a receptor-chemical (capsaicin/caffeine) or physics (steam) mechanism. `di-balik-benda` covers no body topics.
- **Performance analysis:** none exists yet for `lab-koby`.
- **10-topic lightweight shortlist (2026-11-29):**
  1. **Kenapa habis duduk bersila lama, kaki "mati" lalu kesemutan kayak ditusuk jarum?** *(Pillar A — RECOMMENDED & SELECTED)* — Koby stands up after a long *lesehan* and his foot flops, then buzzes; dive into a squeezed nerve going silent and misfiring after release; payoff: straighten, move the ankle, wait before walking.
  2. **Kenapa minum es kecepetan bikin kepala ngilu (*brain freeze*)?** *(Pillar A)* — palate cooling and referred pain; repeats the drink-at-table set-up of Episode #1 and remedy evidence is thin.
  3. **Kenapa badan tersentak pas mau tidur (*hypnic jerk*)?** *(Pillar A)* — mechanism remains uncertain in the literature, so the dive would rest on hypotheses.
  4. **Kenapa cegukan datang mendadak?** *(Pillar A)* — diaphragm spasm + glottis closure; popular remedies are poorly evidenced, weakening the counter-move beat.
  5. **Kenapa jari keriput habis mandi lama?** *(Pillar A)* — nerve-mediated vasoconstriction; the functional "grip" explanation has mixed replication.
  6. **Kenapa kita merinding pas kedinginan atau dengar lagu bagus?** *(Pillar A)* — arrector pili reflex; the emotional half is harder to pin to one causal chain.
  7. **Kenapa perut keroncongan padahal belum tentu lapar?** *(Pillar A)* — migrating motor complex and gas movement; weak physical test.
  8. **Kenapa piring berminyak nggak bersih cuma dibilas air?** *(Pillar B)* — surfactant micelles; strong, but breaks the requested pillar rotation (last episode was Pillar B).
  9. **Kenapa apel yang dipotong cepat jadi cokelat?** *(Pillar B)* — enzymatic browning; mechanism shape repeats the onion pilot, and Pillar B again.
  10. **Kenapa nasi sisa semalam jadi keras?** *(Pillar B)* — starch retrogradation; less spectacular payoff, and Pillar B again.
- **Selection rationale:** #1 satisfies the pillar rotation (A after B), is a near-universal Indonesian moment (duduk bersila at kondangan, pengajian, lesehan), has a clear evidence-backed two-phase mechanism (silence while squeezed → misfire after release) that maps directly onto the board's dark-flip cutaway and electric impact vocabulary (`drawElectricStingSpikes`), carries a strong false guess (*"kakinya kehabisan darah / mati"*), and ends with a concrete, safe counter-move.

## Research questions

1. What happens in a "sleeping" limb: nerve compression vs. blood supply; why numbness first.
2. Why the tingling comes after release; what the nerve fibres are doing (ectopic firing).
3. How long it lasts; whether it is harmful in the transient case.
4. Evidence-backed counter-moves (change position, move; walking caution) and prevention during long sitting.
5. When tingling warrants medical attention (boundary line, no diagnosis).
- **Research:** complete — [SOURCES.md](SOURCES.md) (S1–S10, claim map C1–C9, limitations recorded).

## Hook options (2026-11-29, delegated under `--automation`)

No `lab-koby` performance analysis exists yet, so no mechanism has audience evidence for or against it.

### Option 1 — Question inside a moment *(RECOMMENDED · SELECTED)*
- **Spoken (11 words, ~4.2 s):** *"Kenapa habis duduk bersila lama, kaki bisa mati rasa lalu kesemutan?"*
- **Frame 0:** Warm lesehan room; Koby sitting cross-legged on a tikar (left third) already pushing up to stand beside a low table with teh and kerupuk (right two-thirds). At `0.3 s` his foot buckles flat — starburst + camera shake; by `2.4 s` he hops staring at the floppy foot.
- **On-screen:** `KAKI MATI, LALU NYETRUM?` (top-right, coral bar) + centered captions.
- **Appeal / promise:** Universal *lesehan* recognition, names both phases (numb → tingling); paid by the squeeze/silence mechanism (C1–C4), the release/misfire mechanism (C5–C6) and the counter-move (C7–C8).

### Option 2 — Result first
- **Spoken (10 words, ~3.8 s):** *"Kaki Koby barusan 'mati', dan sekarang rasanya kayak disetrum."*
- **Frame 0:** Koby frozen on one leg with electric sting spikes crackling around the dangling foot.
- **On-screen:** `KAKI 'MATI' → NYETRUM`
- **Appeal / promise:** Instant physical comedy, but no question for the viewer's own experience and the "why numb first" half is implicit.

### Option 3 — Myth flip
- **Spoken (8 words, ~3.1 s):** *"Kesemutan itu bukan karena kakimu kehabisan darah."*
- **Frame 0:** A blood drop icon stamped with an X over Koby's sleeping foot.
- **On-screen:** `BUKAN KEHABISAN DARAH`
- **Appeal / promise:** Sharp flip, but reveals the answer before the viewer is curious and overstates (blood supply to the nerve does play a part, C3).

- **Selected:** Option 1 — `agent` choice under delegated authorization (`--automation`), not human approval. Reason: strongest everyday recognition, sets up both phases the episode explains, the turn (*"Ternyata yang paling ngambek itu sarafnya"*) lands by ~14 s, and the ending answers it directly.

## Script check (v1, [SCRIPT.md](SCRIPT.md), 2026-11-29)

- **Spoken words:** `198`. `episode_qa.py --budget` has no measured Afri take in the workspace (earlier video folders were cleaned), so the planning pace is `2.6 wps` (popcorn's recorded `2.63 wps`): ~76 s speech, ~80 s film — **fits** `55–90 s`. Re-budget after the take.
- **First sentence:** 11 words → ~4.2 s (≤ 5.0 s) — pass (verify on the measured take).
- **Selected hook three parts:** see Option 1 above.
- **Cold read:** Read the pure-narration block alone. `Koby` is introduced by name in sentence 2 so `Kakinya … punya dia` resolves to Koby; `kamu`/`kakimu` = viewer; `dia` in S05 (*"yang ngasih dia makan"*) = the nerve, resolved by the preceding `Sarafnya`; imperatives in S13 address the viewer (*"Kalau lagi kesemutan, tiru yang Koby lakuin"*); `kita` = narrator + viewer. Repairs: S13 opener changed from *"Jadi kalau kesemutan"* to *"Kalau lagi kesemutan"* to avoid two consecutive *"Jadi"* openings; S03 says *"yang paling ngambek"* (main culprit) rather than denying any blood role (C2 limit). **Result: pass.**
- **Contract judged rules (script-relevant):**
  - `[pass] koby-test-subject`: S01 frame 0 Koby physically rising from bersila as his foot buckles; Koby present in S04–S12 cutaways (riding the cable, empty O₂ canister, dragging the numb foot, shoving the frame).
  - `[pass] asymmetric-textured-stage`: planned polarity alternates scene to scene (S01 Koby L → S02 Koby R → … → S14 Koby L); no centered subject.
  - `[pass] five-layer-topic-detail`: warm lesehan room S01–S03, S13, S14 (tikar, low table, teh, kerupuk, window, cabinet); dark leg/nerve/membrane cutaways S04–S12 at 80–90 % occupancy with pulse/blood/O₂ particle flows.
  - `[pass] cartoon-callout-cards`: only C1–C4 + accent-bar headline planned.
  - `[pass] diverse-smooth-transitions`: 13 seams T05, T09, T03, T04, T01, T07, T06, T10, T08, T02, T12, T11, T05 — all 4 families, no back-to-back repeats, max 2 per ID (T05 ×2).
  - `[pass] kinetic-impact-effects-and-centered-cc`: impacts at S01 foot buckle, S02 sting, S03 X stamp, S05 weight slam, S08 foot thud, S09 bzzzt, S14 foot stamp; centered captions throughout.
  - `[pass] actionable-closing-answer`: S13 counter-move on the warm stage; S14 answers the hook (*"kakimu bukan mati … kaget pas nyala lagi"*) then the Next-Experiment Request CTA with consecutive `Lab Koby`; no like/follow/subscribe.
  - `[pass] koby-natural-mentions`: 3 — S02, S13, S14 (`Lab Koby`); no greeting.
  - `[pass] consistent-pronouns-and-sourcing`: `kamu`/`kita` only; 2 terms (`saraf`, `parestesia`) defined at first use; claims map to SOURCES.md C1–C8.

## Visual storyboard (v1, 2026-11-29 — estimated timing)

- **Artifacts:** [video/STORYBOARD.md](video/STORYBOARD.md) (14 frames, estimated 77.6 s from `tools/plan_timing.py --estimate`), [video/boards/storyboard.html](video/boards/storyboard.html), [video/boards/storyboard.png](video/boards/storyboard.png) (`1680 × 5838 px`; 45 images loaded, 0 broken, 0 console errors), 14 stills `video/boards/stills/frame-00-at-2.42s.png` … `frame-13-at-73.41s.png`, 31 poses in `video/boards/poses/` (`hook-0.0s/0.4s/3.0s`, `NN-a-start`/`NN-b-end` for all 14 frames).
- **Build:** stills and poses are `npx hyperframes snapshot` captures of the real composition (`index.html` → `compositions/sNN.html` → `assets/episode.js`, bundled by `tools/build.py` from `src/kit.js` (board kit copy; only the caption word gap widened 18 → 30 px so the popped highlight never clips a neighbour), `src/props.js`, `src/episode.js`), so the storyboard layouts are the animation's starting layouts.
- **Agent visual inspection (delegated under `--automation`):** three snapshot passes. Fixes before assembly: non-ASCII glyphs (`−`, `→`, `·`, `O₂`) mis-decoded → bundle now escapes them; callouts scaled 1.25× for phone legibility and re-placed (S04 C1, S10 C2, S05 C4, S14 C4); S05 weight block + Koby moved right so the KEGENCET ribbon sits clear; S06 O₂ bubbles enlarged; S10 touch-free finger icon redrawn; S12 Koby enlarged; S13 C3 copy re-broken (`Luruskan, gerakin, / tunggu dulu`); caption highlight overlap fixed. Final PNG opened and checked: all 14 frames present, ordered and readable, with act headings, hook strip and per-frame poses.
- **Checks:** `storyboard_lint.py --strict` **passed** (14 frames, `max_push_streak: 1`, `text_dominated_share: 0.0`). `npx hyperframes check --json`: `ok: true` (only `film_silent` before audio). `episode_qa.py --stage storyboard` **passed** ([video/verification/quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json), `disclose: []`).
- **Review:** agent-verified under delegated authorization (no human storyboard approval).
- **Preview server lifecycle:** no HyperFrames preview server started; `tools/frames.py` and `tools/build_board.py` use ephemeral in-process HTTP servers shut down in `finally`.

## Audio (v1, 2026-11-30)

- **Blocker history:** on 2026-11-29 no ElevenLabs transport was available (no `DOPPLER_TOKEN` in the agent shell, no root `.env`, CLI logged out, no MCP); the production was recorded `audio: blocked`. On 2026-11-30 the user re-checked the environment ("coba cek env doppler token lagi"); `DOPPLER_TOKEN` was present and `narration.py --check-api` returned `ok` (`elevenlabs_api`, tier `starter`), so the automated run resumed.
- **Take (one):** `video/.media/audio/voice/narration-e3c004d02b83b942eb5f.mp3` (`request_sha256 e3c004d0…5fdd`, `78.16 s`, 198 words, `2.53 wps`), voice Afri `6jwMWfN6lKRW2Q3BIOsz` (`board_config`), `eleven_v4`, tagged text in `video/audio_request.json`.
- **Placement:** `video/tools/place_narration.py` with the maintained `audio_boundaries.place` → `video/assets/audio/narration-placed.wav` (pre-roll 0.1 s, 13 editorial pauses inside measured quiet gaps — 0.25–0.45 s, 1.2 s after the BZZZT so the climax stays on screen, 0.6 s before the T12 split — tail 1.8 s, normalized once). Film `85.37 s`. Receipt `video/audio_boundaries.json`; preflight and export boundary checks passed 13/13.
- **First sentence:** ends at `4.13 s` (≤ 5.0 s).
- **Measured re-budget:** Afri pace on this take `2.53 wps` (198 words / 78.16 s).
- **Word-locked visual cues:** 23 cues in `timing.json` (e.g. foot buckle 0.36 s, zap on "nyetrum", X stamp on "Ternyata", block slam on "ketindih", thud on "berat", BZZZT on "bzzzt", stomp on "mati", Lab Koby ribbon on "Lab").
- **BGM:** `none` (board contract `bgm: null`).
- **SFX:** `use` — 36 cues from bundled media-use SFX (impact-bass-1/2, glitch-1/2/3, pop, ping, click, click-soft, error, whoosh, whoosh-short, sparkle, chime) plus the board's CC0 `water-splash`, planned in `video/sound_design.json` via `tools/sfx_plan.py`; every cue ends ≥ 0.12 s before the next scene cut; layered duplicates removed after cue-detection checks; mix trimmed to narration gain 0.78 and SFX ×0.82 for the loudness window.
- **Listening:** `unavailable` — this session and its sub-agents cannot take audio input natively. Objective substitute: faster-whisper `medium` ASR of the raw take matched the script word for word with no spoken delivery tags (near-misses "Kobi", "macek", "praba" unconfirmed by ear).

## Production & verification (v1, 2026-11-30)

- **Composition:** HyperFrames `0.9.107` project in `video/`: 14 canvas sub-compositions `compositions/s01–s14.html` + `captions.html`, all drawn by `assets/episode.js` (bundled by `tools/build.py` from `src/kit.js` — board kit copy with episode-local tweaks — `src/props.js` and `src/episode.js`, plus `timing.json`); `tools/rebuild.sh` rebuilds composition, storyboard plan and SFX plan. STORYBOARD frames all `status: animated`.
- **Storyboard (measured re-capture):** stills, poses, HTML and PNG re-captured on the measured timing (`1680 × 5838 px`, 45 images, 0 broken); `storyboard_lint --strict` passed; `episode_qa --stage storyboard` **passed** (`disclose: []`).
- **Independent review:** `subagent` — a fresh-context, vision-capable host sub-agent (read-only), given only the judged rules, SCRIPT.md, STORYBOARD.md and proof sheets/frames, reviewed draft proofs v2–v8 (7 rounds); the author fixed its P0/P1 notes between rounds (caption hold to the end, cartoon-ink monitor, S06 power-down gag, S08 phone-line gag + sneaker, S11 needle leg, transition double-Koby fixes, finish/texture passes, typography, loudness). On v8 it cleared the delivery render: all 16 judged rules pass, no P0; final rubric style 7, concept 7.5, motion 7, typography 7, finish 7, sound 7.5, technical 7.5. Remaining P1 polish (T02 double exposure, handset read, no dial-tone SFX, flat cross-section bands at phone size, ribbon shrink-out) recorded as open in `video/REVIEW.md`. (An earlier sub-agent without image access could not see frames; its pass was discarded.)
- **Draft proof v8:** `video/verification/proof.mp4` — `1080×1920 @ 30 fps`, `85.37 s`, first motion 0.2 s, longest static 0.2 s, −14.66 LUFS, −0.95 dBTP.
- **Checks:** `hyperframes check` ok; `dom_lint` passed (14 scenes, g5 0, readcheck 0); `audio_boundaries --export` 13/13; `sound_design --export` 36/36 cues, median vocal-band SNR 37.41 dB.
- **Review record:** [video/REVIEW.md](video/REVIEW.md) (`composition_sha256 adc4c7c3…5145`; a post-review metadata-only `end` key added to timing.json moved the hash from `d4cfc6d8…b184`, frames unchanged); weakest shot T02 pull-back midpoint (~54.3 s).
- **Verification gate:** `episode_qa --stage verification --dom-lint` → **`passed`** (disclose `listening: unavailable`).

## Export & content package (v1, 2026-11-30)

- **Delivery render:** authorized by the user's `--automation` instruction after the independent review cleared v8 (no human final-preview approval). `npx hyperframes render --quality looks` → `exports/kesemutan-habis-bersila.mp4`: `85.37 s`, `1080×1920 @ 30 fps`, H.264 yuv420p + AAC 48 kHz stereo, `87,046,924 bytes`, SHA-256 `9191310e01e6ce531ea78940e09d7231d0c1e45572f24457e50fdf51b118e0d7`, MD5 `c1f500ab0b3eeffa20a4765b2fc81332`.
- **Export checks:** `audio_boundaries --export` 13/13 quiet cuts; `sound_design --export` 36/36 cues, median vocal-band SNR 37.41 dB; fingerprint first motion 0.2 s, longest static 0.2 s, −14.66 LUFS, −0.95 dBTP; frames at 49.2 s and 84.5 s inspected.
- **Export gate:** `episode_qa --stage export --film exports/kesemutan-habis-bersila.mp4` → **`passed`** (disclose `listening: unavailable`).
- **Cover:** fresh Variant B in `video/thumbnail.html` → [exports/thumbnail.png](exports/thumbnail.png) (`BZZZT!` stamp, headline `KAKI MATI?` / `Kok Malah Nyetrum!`).
- **Content package:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) — platform-neutral, Indonesian; recommended title *"Kenapa Habis Duduk Bersila Kaki Mati Rasa, Terus Kesemutan?"*; optional upload settings `unset`.
- **Preview server lifecycle:** no HyperFrames preview server was started in this run (automation; reviews used rendered proofs and ephemeral in-process HTTP servers closed in `finally`).

## Google Drive archive

- **Status:** `ok` (`env_source: doppler`)
- **Remote path:** `lab-koby/kesemutan-habis-bersila`
- **Folder ID:** `1InSYbBiIhZqQCoTimfgIHWUhettA7fZ1`
- **Folder URL:** https://drive.google.com/drive/folders/1InSYbBiIhZqQCoTimfgIHWUhettA7fZ1
- **Synced at:** `2026-11-30T05:27:09Z`
- **Files:** `kesemutan-habis-bersila.mp4` (`uploaded`, 87,046,924 bytes, MD5 `c1f500ab0b3eeffa20a4765b2fc81332` — matches local), `thumbnail.png` (`uploaded`, 3,023,962 bytes, MD5 `a95e1b67233c1831e798ac8d55e4ff27`), `CONTENT_PACKAGE.md` (`uploaded`, 5,829 bytes, MD5 `289ce51d0300b2a627b9be1e85f1209b`)

## Storage cleanup (user request)

- After the export gate, package and Drive archive verified (Drive MD5 = local MD5 for the MP4), the production's regenerable heavy artifacts were deleted locally to keep storage free: the MP4 export (archived in Drive), `video/` sources/renders/caches (`assets/`, `.media/`, `compositions/`, `src/`, `tools/`, `verification/`, `boards/stills|poses|storyboard.html`, `.hyperframes/`, timing/audio JSON, `index.html`, `thumbnail.html`). Kept: the Git-archive set (`EPISODE.md`, `CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`). A re-render needs the composition rebuilt from its sources, which are no longer local.

## Status

- **Stage:** `content_package` (`complete`)
- **Next action:** Complete (`requested_endpoint: content_package`, `delivery: package`). Ready for manual upload from the Drive folder using [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md). Next Lab Koby episode should be Pillar B (rotation). Optional: listen to the mix (check "Koby"/"macet" pronunciation), the open P1 polish in REVIEW.md, or configure `boards/lab-koby/ACCOUNTS.json` for Trypost delivery.
