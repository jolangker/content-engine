# Kopi dan Utang Kantuk

## Brief and execution

- **slug:** `kopi-dan-utang-kantuk`
- **topic:** Why coffee wakes you up without adding cellular energy (caffeine competitively blocking brain adenosine receptors while sleep-pressure adenosine keeps piling up), why rebound fatigue hits once caffeine clears, why late-day caffeine sabotages sleep, and what actually clears adenosine (timing cutoff + short nap / sleep).
- **topic_selection:** `auto` — delegated via `--topic=auto`; selected recommended Topic #3 from the 10-topic Lab Koby shortlist on 2026-11-29.
- **board:** `lab-koby` (`approved`, `editorial v1 / visual v1`)
  - Editorial direction: [EDITORIAL.md](../../boards/lab-koby/EDITORIAL.md)
  - Visual specification: [frame.md](../../boards/lab-koby/frame.md)
  - Board contract snapshot: [CONTRACT.json](CONTRACT.json) (`editorial v1 / visual v1`, SHA-256 `f6bc8cce4a39991d060f5d0d2fbc830290310bee04b5285b67ee17fbe2a8cfff`, validated via `episode_qa.py --contract productions/kopi-dan-utang-kantuk`)
- **purpose:** Short-form Indonesian motion explainer turning a familiar daily habit (drinking coffee to fight afternoon drowsiness) into vivid cellular/neurobiological clarity—exposing the "energy battery" illusion via Koby's desk-to-synapse journey and ending with a concrete, evidence-backed physical counter-move.
- **audience:** Curious general Indonesian short-form viewers; immediate recognition (*"kok habis ngopi beberapa jam kemudian malah makin lemas?"*) + clear lock-and-key mechanism + actionable habit shift.
- **format:** Portrait `1080x1920`, `30 fps`, `1.0x` delivery speed; 2D bold TV-toon cel illustration on an asymmetric textured single-stage card with dark-flip (`#161229`) neural/molecular cutaways, C1–C4 cartoon callouts, T01–T12 smooth transitions (at least 3 of 4 families, max 2 uses per ID, no back-to-back repeats), cartoon/anime impact effects, and horizontally centered kinetic captions (`[64, 1585, 952, 155]`).
- **duration_target:** `55–90 seconds`, `12–16 scenes` (`4.0–6.0 s` average).
- **language:** Conversational, lively everyday Indonesian; consistent single pronoun system (`kamu`/`-mu` throughout), max 1–2 essential scientific terms explained immediately in plain Indonesian (`adenosin`, `kafein` / `reseptor kantuk`).
- **audio:**
  - Narration: `use` — ElevenLabs `eleven_v4`, board voice **Afri – Young Social Media Creator** (`voice_id`: `6jwMWfN6lKRW2Q3BIOsz` from [AUDIO.json](../../boards/lab-koby/AUDIO.json)). Word budget calibrated via `episode_qa.py --budget`.
  - SFX: `use` — layered cartoon/anime impact hits, slurps, zaps, mechanical lock clanks, ticking/whoosh transitions, and sleepy/refreshing foley locked to visual beats.
  - BGM: `null` (per board contract `CONTRACT.json`).
- **requested_endpoint:** `content_package` (default full production; no `--until` cap).
- **delivery:** `package` (verified export + `CONTENT_PACKAGE.md` + non-blocking Drive archive; no external Trypost delivery requested).
- **publishing_targets:** `[]` — inherited full empty account list from [boards/lab-koby/ACCOUNTS.json](../../boards/lab-koby/ACCOUNTS.json) (`schema_version: 1`, 2026-11-29).
- **schedule:** `none`
- **execution_policy:** `automation`
- **automation_after:** `none`
- **automation_state:** `active`
- **human_review:** `none`
- **pre_render_authorization:** `delegated by the user's --automation instruction`
- **unresolved_inputs:** None.

## Topic selection & overlap check

- **Overlap check:** Verified against all 50 entries in `TRACKER.json`, untracked production folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), the Lab Koby onion-tears board pilot (`boards/lab-koby/EDITORIAL.md`), and the sole previous Lab Koby episode (`productions/pedas-dan-air-putih`, capsaicin / TRPV1 / water vs milk). Zero overlap in topic, setting, mechanism, or takeaway.
- **Performance analysis note:** `lab-koby` has no published performance analysis snapshot yet; selection is guided by [EDITORIAL.md](../../boards/lab-koby/EDITORIAL.md), [frame.md](../../boards/lab-koby/frame.md), and lessons from `pedas-dan-air-putih/video/REVIEW.md`.
- **10-topic lightweight shortlist (2026-11-29):**
  1. **Kenapa minum es terlalu cepat bikin kepala mendadak ngilu (*brain freeze*)?** *(Pillar A)* — Koby gulps an iced drink and gets a forehead jolt; explores palatal cold-triggered blood vessel reflex & trigeminal referred pain, ending with pressing the warm tongue to the roof of the mouth. *(Strong, but shares drink-at-table + trigeminal nerve overlap with Episode #1.)*
  2. **Kenapa habis duduk bersila lama kaki jadi kesemutan?** *(Pillar A)* — Koby stands up with a static-buzzing foot; debunks the pure "stopped blood" guess, dives into compressed peripheral nerve fibers misfiring recovery signals, and shows safe uncrossing/movement.
  3. **Kenapa kopi bikin melek padahal nggak nambah energi — dan kenapa pas efeknya habis malah makin lemas?** *(Pillar A — RECOMMENDED & SELECTED)* — Koby chugs iced coffee to fight afternoon drowsiness; flips the "battery recharge" myth, dives into adenosine sleep-pressure molecules piling up behind caffeine-blocked brain receptors, explains the rebound crash and late-day sleep sabotage, and closes with a timed cutoff + short nap/sleep test that actually clears adenosine.
  4. **Kenapa piring berminyak nggak bersih cuma dibilas air, tapi langsung kesat kena sabun?** *(Pillar B)* — Koby rinses a greasy pan under tap water; dives into hydrophobic oil repelling water vs two-faced surfactant micelles lifting grease. *(Skipped for Episode #2 because Episode #1 already used soap-like casein micelles in S12.)*
  5. **Kenapa habis berenang atau mandi lama ujung jari justru keriput seperti kismis?** *(Pillar A)* — Koby checks wrinkled fingers after soaking; flips the water-absorption sponge myth to sympathetic vasoconstriction in fingertip vessels. *(Wet-grip evolutionary hypothesis has mixed replication, making the practical closing test trickier.)*
  6. **Kenapa pas hampir ketiduran badan mendadak tersentak kaget seperti jatuh (*hypnic jerk*)?** *(Pillar A)* — Koby jolts off the mattress while drifting off; unpacks sudden muscle relaxation vs alert brainstem motor misfire during sleep onset and calming pre-sleep habits.
  7. **Kenapa baju basah langsung kelihatan jauh lebih gelap padahal airnya bening?** *(Pillar B)* — Koby splashes clear water on a pastel shirt; dives into light rays scattering off cotton fibers vs getting trapped via refractive index matching and internal reflection inside the water film.
  8. **Kenapa apel yang baru dipotong cepat jadi cokelat, dan kenapa jeruk nipis bisa menahannya?** *(Pillar B)* — Koby slices an apple and sees it turn rusty brown; dives into damaged fruit cells exposing polyphenol oxidase to oxygen, then shows acid lowering pH to slow browning.
  9. **Kenapa cegukan datang mendadak dan susah berhenti?** *(Pillar A)* — Koby gets rattled by involuntary "HIK!" jolts; unpacks phrenic nerve / diaphragm spasms snapping the vocal-cord glottis shut and controlled breath maneuvers.
  10. **Kenapa biji jagung bisa meledak jadi popcorn mengembang puluhan kali lipat?** *(Pillar B)* — Koby tests heating kernels; dives inside the sealed hull where superheated moisture bursts steam pressure and flashes gelatinized starch into foam.
- **Selection rationale (delegated via `--topic=auto`):** Topic #3 (`kopi-dan-utang-kantuk`) offers the strongest contrast with Episode #1 (`pedas-dan-air-putih`), moving from a spicy kitchen table to a relatable Indonesian work/study desk and brain-synapse molecular lock-and-key world. It delivers an unmistakable myth-flip (*kopi tidak menambah energi*), rich physical cartoon comedy for Koby (sleepy droop -> wired buzz -> receptor traffic jam -> crash avalanche -> smart timing/nap reset), and high everyday utility backed by classic peer-reviewed sleep neurobiology.

## Research questions to verify

1. How extracellular **adenosine** accumulates in the brain during wakefulness (linked to cellular energy/ATP use) and binds to **A1 / A2A adenosine receptors** to increase sleep pressure (*rasa kantuk*).
2. How **caffeine** acts as a competitive **adenosine receptor antagonist**—sharing structural features that let it bind and block A1/A2A receptors without activating them—temporarily masking sleepiness without generating new cellular energy (ATP).
3. Caffeine pharmacokinetics: absorption to peak concentration (~30–60 minutes) and typical elimination half-life in healthy adults (~3–7 hours, mean ~5 hours via hepatic CYP1A2), plus what happens as caffeine clears and accumulated adenosine binds the newly unblocked receptors (rebound fatigue / *caffeine crash*).
4. Effects of late-afternoon / evening caffeine on nighttime sleep: peer-reviewed evidence showing caffeine taken even 6 hours before bed (Drake et al., 2013) or within ~8.8 hours (Gardiner et al., 2023 meta-analysis) significantly reduces total sleep duration and deep sleep.
5. Evidence-backed practical physical counter-moves: what actually reduces brain adenosine (sleep / short nap), plus evidence on timing caffeine earlier in the day (avoiding late-day cutoffs) or a brief 15–20 min "coffee nap" before caffeine peaks (Reyner & Horne, 1997; Hayashi et al., 2003) — checking exact wording and limitations so no overclaimed pop-science myth (such as the unverified "must wait 90 min after waking" claim) enters the script.

## Research status

- **Completed:** 2026-11-29 — all 5 research questions verified against primary peer-reviewed PubMed/PMC studies and NCBI pharmacology references in [SOURCES.md](SOURCES.md):
  - Extracellular adenosine buildup from brain ATP metabolism during wakefulness & sleep pressure via A1/A2A receptors: Porkka-Heiskanen et al. (1997, *Science*, PMID 9157887); Porkka-Heiskanen & Kalinchuk (2011, PMID 20970361); Reichert, Deboer & Landolt (2022, PMC9541543).
  - Caffeine as competitive A1/A2A adenosine receptor antagonist (masking sleepiness, not generating ATP or substituting for sleep): Fredholm (1995, PMID 7746802); Fredholm et al. (1999, *Pharmacol Rev*, PMID 10049999); Svenningsson et al. (1997, PMID 9219939); Landolt (2015, PMID 24549722).
  - Pharmacokinetics (~99% absorbed within 45 min, peak plasma ~15–120 min / mean ~30–60 min, hepatic CYP1A2 metabolism with mean plasma half-life ~5 h, range 1.5–9.5 h): Institute of Medicine (2001, NBK223808); Nehlig (2018, PMID 29514871); Grzegorzewski et al. (2022, PMID 35280254); Antonio et al. (2024, PMC10930107).
  - Late-day caffeine sleep disruption (6h prior cuts sleep significantly; meta-analysis average −45 min total sleep, −7% efficiency, ~8.8h cutoff for standard cup): Drake et al. (2013, PMC3805807); Gardiner et al. (2023, PMID 36870101); Gardiner et al. (2024, PMID 39377163).
  - Sleep clearance & <15-min coffee nap beating caffeine alone (9% vs 34% drowsy incidents of placebo) while deliberately excluding unproven "wait 90–120 min after waking" claims: Reyner & Horne (1997, PMID 9401427); Horne & Reyner (1999, PMID 10472301); Antonio et al. (2024, PMC10930107 Section 15).

## Hook options (delegated under active `--automation`)

*Performance analysis note:* `lab-koby` has no published episodes or performance analysis yet; options are evaluated against [EDITORIAL.md](../../boards/lab-koby/EDITORIAL.md), [frame.md](../../boards/lab-koby/frame.md), and [CONTRACT.json](CONTRACT.json) (`first_sentence_max_seconds: 5.0`, `first_motion_max_seconds: 1.0`, measured Afri pace `2.58 wps`).

### Option 1 (Recommended & Selected) — Myth-Flip + Backfired Reflex
- **Mechanism:** Puzzling everyday aftermath (drinking coffee wakes you up yet ends with heavier fatigue).
- **Spoken line (10 words, ~3.88 s @ 2.58 wps):** *"Kenapa kopi bikin kamu melek, tapi ujungnya malah makin lemas?"*
- **Frame 0 & motion (<0.5 s):** Warm asymmetric afternoon work desk (Koby slumped droopy-eyed on the left third grabbing a tall iced coffee beside a laptop & books on the right two-thirds). By `t = 0.25 s`, Koby gulps a sip and gets slammed by an electric amber starburst + damped camera shake as his eyes snap wide (`wired`) and antennae crackle `#C8F53B`, while a cartoon battery icon above him stubbornly stays stuck at `15%` red.
- **On-screen line:** Top-right asymmetric display headline with `#FF4D38` vertical accent bar: **`MELEK TAPI`** / **`MAKIN LEMAS?`** + centered kinetic caption (`x = 540`).
- **Angle & appeal:** Immediately mirrors the universal afternoon coffee paradox while visually teasing the "stuck battery" myth-flip without spoiling adenosine or the coffee-nap payoff.
- **Promise fulfilled:** Exposes why coffee adds zero new cellular energy, unpacks the adenosine/caffeine receptor traffic jam and ~5-hour rebound crash, explains late-day sleep sabotage, and closes with the 15-minute coffee nap + 6–8 hour bedtime cutoff.

### Option 2 — Direct Counter-Intuitive Reveal ("Zero Energy")
- **Mechanism:** Direct myth-flip contradicting the viewer's assumption about caffeine.
- **Spoken line (10 words, ~3.88 s @ 2.58 wps):** *"Ternyata segelas kopi sebenarnya sama sekali nggak menambah energi tubuhmu!"*
- **Frame 0 & motion (<0.5 s):** Warm asymmetric café counter: Koby on the right two-thirds plugs a giant coffee-cup power cord into his belly, while a huge cartoon battery meter on the left flashes `0%` with a coral X starburst + camera shake at `t = 0.25 s`.
- **On-screen line:** Top-left asymmetric headline with `#FF4D38` accent bar: **`NOL ENERGI`** / **`TAMBAHAN!`** + centered kinetic caption (`x = 540`).
- **Angle & appeal:** Fast shock value, though slightly more didactic up front than opening with the viewer's lived crash sensation.
- **Promise fulfilled:** Explains adenosine receptor blockade, caffeine half-life rebound, and sleep/coffee-nap clearance.

### Option 3 — Result-First Lab Experiment ("Coffee Nap")
- **Mechanism:** Result shown first via an immediate head-to-head comparison.
- **Spoken line (11 words, ~4.26 s @ 2.58 wps):** *"Minum kopi lalu tidur lima belas menit justru kalahkan kopi doang!"*
- **Frame 0 & motion (<0.5 s):** Warm asymmetric lab desk: split comparison of refreshed Koby after a `15 MENIT` nap + cup on the right vs slumped dizzy Koby with an empty mug on the left; at `t = 0.25 s`, the right alertness bar rockets up with a golden starburst.
- **On-screen line:** Top-left asymmetric headline with deep teal `#0D9480` text / `#2CE0C2` bar: **`KOPI + TIDUR`** / **`15 MENIT?`** + centered kinetic caption (`x = 540`).
- **Angle & appeal:** Showcases the counter-intuitive practical hack immediately, though revealing the closing fix in Frame 0 lowers the escalation payoff at S13.
- **Promise fulfilled:** Unpacks why coffee alone merely blocks adenosine while a 15-minute nap clears adenosine before caffeine peaks.

- **Recommendation & delegated selection:** **Option 1** — selected by agent under active `--automation` delegation (`human_review: none`). Strongest match for Lab Koby's 5-beat story shape (`symptom hook -> false guess -> dark-flip mechanism -> physical counter-move -> causal payoff`), preserving both major twists (zero energy / adenosine queue and 15-min coffee nap + bedtime cutoff) for rising momentum.

## Script check (v1, `SCRIPT.md`, 2026-11-29)

- **Artifact:** [SCRIPT.md](SCRIPT.md) (`14 scenes`, `S01`–`S14`)
- **Spoken word count & budget:** `181 words`. `episode_qa.py --budget 181 --voice 6jwMWfN6lKRW2Q3BIOsz --production productions/kopi-dan-utang-kantuk` reports measured Afri pace `2.58 wps` (`1` measured production), `narration_seconds: 70.1 s`, `film_seconds: 73.6 s`, `fits: true` inside `55–90 s` (`words_for_range: [135, 221]`).
- **First sentence:** `10 words` — *"Kenapa kopi bikin kamu melek, tapi ujungnya malah makin lemas?"* → `3.88 s` @ `2.58 wps`, comfortably passing `hook.first_sentence_max_seconds <= 5.0 s`.
- **Selected hook three parts:**
  1. *Spoken line:* "Kenapa kopi bikin kamu melek, tapi ujungnya malah makin lemas?" (10 words, `~3.88 s`).
  2. *Frame 0 & first motion:* Asymmetric warm desk with droopy-eyed Koby (left third) holding iced coffee beside laptop/notebooks (right two-thirds); at `t = 0.25 s`, gulp triggers electric amber starburst + damped shake snapping eyes `wired` while battery gauge stays stuck at `15%` red.
  3. *On-screen line:* Top-right headline with `#FF4D38` bar `MELEK TAPI` / `MAKIN LEMAS?` + centered kinetic caption (`x = 540`).
- **Cold-read & continuity check:** Read complete pure-narration block alone without headings or visuals.
  - *Pronoun & role mapping:* Narrator = energetic young lab partner addressing viewer 100% consistently as `kamu` / `-mu` (`kamu` S01/S04/S10, `otakmu` S03/S12, `matamu` S05, `malammu` S11); `"ia"` in S06 cleanly resolves to `"kafein"`; zero drift to `lu`/`gue`/`Anda`/`kalian`.
  - *Repairs applied before lock:* Tightened S01 from 11 to 10 words (`ujungnya`); replaced repeated `"tidur"` in S11–S12 with `"kualitas istirahat malammu"` and `"tidur lelap"`; removed em-dashes in S07 and S14 for clean TTS prosody; kept all claims strictly within [SOURCES.md](SOURCES.md) (omitting unproven 90-min morning-delay myth).
  - *Result:* **PASS** — every causal step resolves clearly from speech alone.
- **Contract judged rules (script-relevant):**
  - `[pass] hook-frame`: S01 Frame 0 opens mid-action with sleepy Koby grabbing iced coffee at afternoon desk, `0.25 s` wired starburst + stuck `15%` battery, and phone-sized top-right headline `MELEK TAPI / MAKIN LEMAS?`.
  - `[pass] pictures-alone`: S01–S14 visual chain tells the full causal story from stuck `15%` battery & `0%` energy cup -> ATP burning to violet adenosine -> receptor slowdown -> amber caffeine plug -> piling adenosine queue -> 5h liver breakdown -> avalanche crash -> late-afternoon clock/sleep loss -> cyan sleep-flush -> 15-min coffee nap -> closing cutoff payoff.
  - `[pass] event-density`: Every scene S01–S14 carries 2–3 distinct visible state changes beyond captions (`1.5–3.0 s` internal cadence).
  - `[pass] motion-variety`: 13 scene cuts span all 4 transition families (`T05, T09, T01, T04, T06, T07, T03, T08, T12, T01, T08, T11, T10`), zero consecutive repeats, max 2 uses per ID, and alternating shot scales (`max_same_shot_run: 1`).
  - `[pass] subject-scale`: Real-world desk/bedroom stages and dark-flip neural/molecular cutaways planned at 80–90% usable stage occupancy.
  - `[pass] ear-test`: Cold-read passed; every pronoun, actor, and causal transition resolves cleanly from Indonesian speech alone.
  - `[pass] koby-test-subject`: Koby appears in Frame 0 experiencing afternoon drowsiness/caffeine jolt and remains physically present across all warm and dark cutaway scenes.
  - `[pass] asymmetric-textured-stage`: All 14 scenes alternate left/right Rule-of-Thirds polarity strictly on a single textured card (`S01..S14` L/R alternating).
  - `[pass] five-layer-topic-detail`: Inhabited desk/room backdrops, windows, shelves, and cabinetry planned for warm scenes; layered neural/synaptic/clock/wave cutaways (`#161229`) for S04–S09 and S11–S12.
  - `[pass] cartoon-callout-cards`: On-screen copy uses only `C1`–`C4` cartoon callouts and asymmetric accent-bar headlines; zero dark neon boxes, monospace labels, or scene counters.
  - `[pass] diverse-smooth-transitions`: Uses all 4 families (`A, B, C, D`) across 13 seams with zero consecutive repeats and max 2 uses per ID.
  - `[pass] kinetic-impact-effects-and-centered-cc`: Starbursts, shockwaves, electric sting spikes, speed-lines, and damped shakes mapped to S01, S03, S06, S09, S11, S13 alongside centered kinetic captions (`x = 540`).
  - `[pass] actionable-closing-answer`: S13–S14 return to the warm desk demonstrating the 15-min coffee nap + 6–8h bedtime cutoff and directly answering the opening hook with zero follow/like CTA.
  - `[pass] consistent-pronouns-and-sourcing`: 100% `kamu`/`-mu`; exactly 2 jargon terms (`adenosin`, `kafein`) immediately explained; every claim mapped to primary PubMed/PMC sources in [SOURCES.md](SOURCES.md).
- **Script acceptance:** Agent-verified under active `--automation` delegation (`human_review: none`).

## Visual storyboard (v1, 2026-11-29)

- **Artifacts:**
  - Scene plan: [video/STORYBOARD.md](video/STORYBOARD.md) (`14 frames`, `S01`–`S14`, provisional duration `74.5 s`)
  - HTML review board: [video/boards/storyboard.html](video/boards/storyboard.html)
  - Full-page composite PNG: [video/boards/storyboard.png](video/boards/storyboard.png) (`1560 × 6459 px`, `45/45` images loaded cleanly with zero console or missing-image errors)
  - Individual stills (`14`): `video/boards/stills/frame-00-at-2.2s.png` .. `frame-13-at-71.9s.png`
  - Change-over-time poses (`31`): `video/boards/poses/hook-0.0s.png`, `hook-0.3s.png`, `hook-3.0s.png`, plus `01-a-start.png`/`01-b-end.png` through `14-a-start.png`/`14-b-end.png`
- **Verification & quality gate:**
  - `storyboard_lint.py --production productions/kopi-dan-utang-kantuk --strict`: **PASSED** (`14 frames`, `max_push_streak: 1`, `text_dominated_share: 0.0`, `0 errors`, `0 warnings`)
  - `npx hyperframes check --json`: **0 errors** across lint (`16` files), runtime, layout, contrast, and craft (`594` samples; only expected pre-audio `film_silent` warning)
  - `episode_qa.py --production productions/kopi-dan-utang-kantuk --stage storyboard`: **PASSED** ([video/verification/quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json), `disclose: []`)
- **Visual inspection & polish applied before lock:** Inspected `contact-sheet-1.jpg`, `contact-sheet-2.jpg`, `storyboard.png`, `hook-0.0s.png`, and `hook-0.3s.png` directly. Fixed 6 craft items: locked S01 headline & enlarged `15%` battery visible from Frame 0, added presynaptic canopies and postsynaptic intracellular pulse cables across S05–S09 & S12 dark cutaways for 80–90% occupancy, replaced S11's dark card with a tilted warm-cream cartoon clipboard & retro `01:30` alarm clock, lifted S10's `23:00 MALAM` clock cleanly above the pillow, and upgraded S14's left summary into a pinned zine poster with larger `100%` battery.
- **Storyboard acceptance:** Agent-verified under active `--automation` delegation (`human_review: none`).
- **Preview server lifecycle:** Ephemeral Python HTTP server used to capture `storyboard.png` shut down cleanly in `finally`; no background preview server started or left running.

## Audio, composition & verification (v1, 2026-11-29)

- **Narration synthesis (single take, cached & preserved):**
  - Transport: `elevenlabs_api` (`tier: starter`), model `eleven_v4`, board voice **Afri – Young Social Media Creator** (`voice_id`: `6jwMWfN6lKRW2Q3BIOsz` from `boards/lab-koby/AUDIO.json`).
  - Cached raw take: `video/.media/audio/voice/narration-6eb9beef90297d7e1e60.mp3` (`request_sha256: 6eb9beef90297d7e1e603f9bfb9c4435935d1cc39deece12ea4b8b068aa0ce0d`, `72.56 s`, `181 words`).
  - Placed narration: `video/assets/audio/narration-placed.wav` (`76.300 s`, `2289 frames @ 30fps`, `0.24 s` editorial pauses spliced in 13 verified quiet regions, normalized once to `-14.3 LUFS`, receipt in [video/audio_boundaries.json](video/audio_boundaries.json)).
  - Measured pacing: `2.49 wps` raw / `2.37 wps` placed; first spoken sentence ends at `3.40 s` (`<= 5.0 s`).
  - Listening & ASR check: Native ear listening `unavailable` in this session & worker (disclosed in gate records); mitigated with `faster-whisper` (`small`, `lang: id`, `prob: 1.0`) verifying all 181 words decoded cleanly with zero spoken delivery tags.
- **Sound design & timing:**
  - `bgm: null` per board contract; `sfx: use` via [video/sound_design.json](video/sound_design.json) (`40` event-locked cues across `14` distinct local assets including de-duplicated `whoosh-short.mp3`, trimmed `whoosh-cinematic.mp3`, `click.mp3`, and `notification.mp3`, `40/40` matched at ~`0.0 s`, `vocal_masking: passed`, `median_vocal_band_snr_db: 34.50 dB`).
- **Verification & independent jury review ([video/REVIEW.md](video/REVIEW.md)):**
  - *Pass 1 (`ctx_592c836982a1`, Orca fresh-context worker):* Identified 8 blocking visual/compositing P0s (`s01` starburst occlusion, `T01`/`T04`/`T06`/`T07`/`T10` compositing, dark cutaway occupancy in `s04`/`s05`/`s06`/`s12`, `s05` dark status bar, `s09` left-hand clip, `s11` clock-on-antennae & low-contrast `TERPANGKAS!`, `s14` poster/battery overlap & cup edge graze) + duplicate `whoosh-short` asset — all fixed and re-rendered.
  - *Pass 2 (`ctx_c673d3145bcd`, composition SHA-256 `2b25241e138cb8e505675420d0156fdab00c1f2e8a341a1b664099142b94ac9f`):* **PASSED** — `14/14` judged rules pass, `0` open visual P0s, `7–8/10` across all 7 rubric dimensions (`mean 7.86/10`).
  - Automated checks: `npx hyperframes check --json` (`0` errors, `0` warnings across `599` craft samples), `dom_lint.py` (`passed`, `0` G5 / `0` readcheck fails), `audio_boundaries.py` (`13/13` passed), `sound_design.py` (`40/40` passed), `episode_qa.py --stage verification --dom-lint` **PASSED** ([video/verification/quality-gate-verification.json](video/verification/quality-gate-verification.json), `disclose: [listening: unavailable]`).

## Export, content package & Google Drive archive (2026-11-29)

- **Authorization:** Agent-verified delivery render under active `--automation` delegation (`human_review: none`, `pre_render_authorization: delegated by the user's --automation instruction`).
- **Delivered files:**
  - Final MP4: [exports/kopi-dan-utang-kantuk.mp4](exports/kopi-dan-utang-kantuk.mp4) (`76.300 s`, `1080×1920 @ 30.0 fps`, `83,755,178 bytes` / `79.9 MB`, `CRF 16`, SHA-256 `db0a505d57b2ed155ca603ad7d613a13bc8f32d8eaafbf2ccb60386e16004528`, `-13.81 LUFS`, `-1.08 dBTP`, `first_motion: 0.2 s`, `longest_static: 0.0 s`)
  - Sidecar subtitles: [exports/kopi-dan-utang-kantuk.srt](exports/kopi-dan-utang-kantuk.srt) (`49` blocks, `181` words)
  - Cover PNG: [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, fresh Variant B authored in [video/thumbnail.html](video/thumbnail.html) via `boards/lab-koby/export-thumbnail.py`)
  - Content package: [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (platform-neutral Indonesian copy; `boards/lab-koby/ACCOUNTS.json` has `[]` configured targets)
- **Export quality gate:** `episode_qa.py --stage export --film productions/kopi-dan-utang-kantuk/exports/kopi-dan-utang-kantuk.mp4` **PASSED** ([video/verification/quality-gate-export.json](video/verification/quality-gate-export.json), `disclose: [listening: unavailable]`), plus `audio_boundaries.py --export` (`13/13` passed) and `sound_design.py --export` (`40/40` passed).
- **Google Drive archive (`gdrive.py sync-all --board lab-koby`):**
  - `drive_archive: ok` (`env_source: doppler`, `synced_at: 2026-11-29T16:46:56Z`)
  - `remote_path:` `lab-koby/kopi-dan-utang-kantuk`
  - `folder_id:` `1xWYS2KEVmPAJFpafyvHOud83QAbFgv-G`
  - `folder_url:` https://drive.google.com/drive/folders/1xWYS2KEVmPAJFpafyvHOud83QAbFgv-G
  - Synced files (`0 uploaded, 2 updated, 2 skipped` on fresh Variant B refresh):
    - `kopi-dan-utang-kantuk.mp4` (MD5 `e5f8017a72675d757fdb647401ee7415`, `skipped`)
    - `kopi-dan-utang-kantuk.srt` (MD5 `4f2d014f51b6a0f72a15b58f659e695f`, `skipped`)
    - `thumbnail.png` (MD5 `230cbea14daa40e80e3023fabf07cab1`, `updated`, `3,016,784 bytes`)
    - `CONTENT_PACKAGE.md` (MD5 `3471b796f38d163bf8aea01c6b234800`, `updated`, `4,996 bytes`)
- **Preview server lifecycle:** No background HyperFrames preview server was started or left running.

## Status

- **Stage:** `content_package` (`complete`)
- **Next action:** Optional human ear-check of the exported MP4 audio (`listening: unavailable` disclosed), or connect target publishing accounts in `boards/lab-koby/ACCOUNTS.json` and run external delivery (`--delivery=draft|queue|publish`) when ready.
