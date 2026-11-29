# Pedas dan Air Putih

## Brief and execution

- **slug:** `pedas-dan-air-putih`
- **topic:** Why spicy food (capsaicin) makes the tongue feel burned, triggers sweating and a runny nose, why plain water fails to put it out, and why milk works better as a physical counter-move.
- **topic_selection:** `user` — selected recommended Topic #1 from the 10-topic Lab Koby shortlist on 2026-11-29 (`"setuju"`).
- **board:** `lab-koby` (`approved`, `editorial v1 / visual v1`)
  - Editorial direction: [EDITORIAL.md](../../boards/lab-koby/EDITORIAL.md)
  - Visual specification: [frame.md](../../boards/lab-koby/frame.md)
  - Board contract snapshot: [CONTRACT.json](CONTRACT.json) (`editorial v1 / visual v1`, SHA-256 `f6bc8cce4a39991d060f5d0d2fbc830290310bee04b5285b67ee17fbe2a8cfff`, validated via `episode_qa.py --contract productions/pedas-dan-air-putih`)
- **purpose:** Short-form Indonesian motion explainer combining immediate everyday recognition (eating spicy food and reaching for plain water) with crisp causal clarity across both neurobiology (heat receptors & trigeminal reflexes) and kitchen micro-chemistry (hydrophobic capsaicin vs polar water vs milk proteins/fats).
- **audience:** Curious general Indonesian short-form viewers; immediate recognition (*"kok minum air malah makin pedas?"*) + memorable mechanism + practical physical fix.
- **format:** Portrait `1080x1920`, `30 fps`, `1.0x` delivery speed; 2D bold TV-toon cel illustration on an asymmetric textured single-stage card with dark-flip (`#161229`) anatomical/molecular cutaways, C1–C4 cartoon callouts, T01–T12 smooth transitions (at least 3 of 4 families), cartoon/anime impact effects, and horizontally centered kinetic captions (`[64, 1585, 952, 155]`).
- **duration_target:** `55–90 seconds`, `12–16 scenes` (`4.0–6.0 s` average).
- **language:** Conversational, lively everyday Indonesian; consistent single pronoun system (`kamu/kita` proposed as warm default unless user prefers `lu/kita`), max 1–2 scientific terms explained immediately in plain Indonesian (e.g., *kapsaisin*, *reseptor panas / TRPV1*, *kasein*).
- **audio:**
  - Narration: `use` — ElevenLabs `eleven_v4`, board voice **Afri – Young Social Media Creator** (`voice_id`: `6jwMWfN6lKRW2Q3BIOsz` from [AUDIO.json](../../boards/lab-koby/AUDIO.json)). No recorded production pace in `episode_qa.py` yet (board pilot measured 50 words / 16.64 s ≈ 3.0 wps; script budget plans at 2.4 wps default and targets 160–190 words so both 2.4 wps and faster delivery fit safely inside 55–90 s, then re-budgets after first take).
  - SFX: `use` — layered cartoon/anime impact hits, sizzles, splashes, electric nerve stings, and smooth transition whooshes locked to visual bursts.
  - BGM: `null` (optional per board contract; resolve explicitly during audio stage).
- **requested_endpoint:** `content_package` (default full production; no `--until` cap).
- **delivery:** `package` (local content package + non-blocking Drive archive; no external Trypost delivery requested).
- **publishing_targets:** `[]` — inherited full empty account list from [boards/lab-koby/ACCOUNTS.json](../../boards/lab-koby/ACCOUNTS.json) (`schema_version: 1`, 2026-11-29).
- **schedule:** `none`
- **execution_policy:** `default` (standard human review checkpoints: hook selection, script approval, visual storyboard approval, final preview approval).
- **automation_after:** `none`
- **automation_state:** `inactive`
- **human_review:** `defaults` (all human checkpoints active)
- **pre_render_authorization:** `human final-preview approval required`
- **unresolved_inputs:** None (hook Option 1 and warm-casual `kamu`/`-mu` pronoun register confirmed by user on 2026-11-29).

## Topic selection & overlap check

- **Overlap check:** Verified against all 49 entries in `TRACKER.json`, untracked production folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), and the Lab Koby onion-tears pilot in `boards/lab-koby/EDITORIAL.md`. Zero overlap in topic, mechanism, or takeaway. First episode under `lab-koby`.
- **Shortlist comparison (2026-11-29):** Evaluated 10 candidates across Pillar A (body/brain/reflexes: capsaicin & water, brain freeze, pins-and-needles, hypnic jerk, caffeine/adenosine) and Pillar B (kitchen/household micro-science: soap micelles, wet dark cloth, slippery ice, popcorn explosion, foggy bathroom mirror). Topic #1 (*Kenapa makan pedas bikin lidah terasa terbakar, hidung meler, dan air putih nggak mempan?*) was recommended and selected because it bridges both pillars of Lab Koby, pairs an iconic Indonesian everyday reflex with a strong false guess (*"air memadamkan api di lidah"*), supports dramatic cartoon impact effects and dual-level dark-flip cutaways, and ends on a concrete testable comparison (plain water vs milk).

## Research questions to verify

1. Exact receptor mechanism: How capsaicin activates TRPV1 heat-sensitive ion channels on oral sensory neurons, normal heat threshold (~43°C), and why no actual thermal tissue burn occurs from ordinary spicy food.
2. Why spicy food causes facial sweating, tearing, and a runny nose (*gustatory rhinitis* / trigeminal autonomic reflex).
3. Molecular polarity & solubility: Why capsaicin is hydrophobic/lipophilic (poorly soluble in water) and why plain water fails to wash it off TRPV1 receptors (and can spread it).
4. Peer-reviewed beverage efficacy: What controlled sensory trials (e.g., Nolden, Lenart & Hayes 2019, Penn State) actually show for skim milk, whole milk, water, sugary drinks, etc., and the chemical roles of milk protein (casein) and fat.
5. Practical physical counter-moves supported by evidence (milk/dairy vs water, plus secondary options like starch/bread/rice if relevant) for the closing real-world test.

## Research status

- **Completed:** 2026-11-29 — all 5 research questions verified against primary peer-reviewed PubMed studies and PubChem chemical data in [SOURCES.md](SOURCES.md):
  - TRPV1 heat receptor (>43°C) & capsaicin false thermal alarm: Caterina et al. (1997, *Nature*, PMID 9349813); Alawi & Keeble (2010, PMID 19896501).
  - Runny nose (*gustatory rhinitis* via trigeminal parasympathetic reflex) & heat-loss sweating/flushing: Jovancevic et al. (2010, *Rhinology*, PMID 20502728); Georgalas & Jovancevic (2012, PMID 22143339); Botonis et al. (2019, *Physiological Reports*, PMID 31883232).
  - Hydrophobic/water-insoluble capsaicin (`XLogP = 3.6`): PubChem CID 1548943.
  - Beverage efficacy (whole milk & skim milk beat water) & micellar casein binding free capsaicin: Nolden, Lenart & Hayes (2019, *Physiology & Behavior*, PMID 31121171, n=72); Farah, Hayes & Coupland (2023, *Journal of Food Science*, PMID 36510373, n=89), qualified against severe gel-soak limits (PMID 36403780).

## Hook options (awaiting human selection)

*Performance analysis note:* `lab-koby` has no published episodes or performance analysis yet; options are evaluated against [EDITORIAL.md](../../boards/lab-koby/EDITORIAL.md), [frame.md](../../boards/lab-koby/frame.md), and [CONTRACT.json](CONTRACT.json) (`first_sentence_max_seconds: 5.0`, `first_motion_max_seconds: 1.0`, planning at `2.4 wps` until first Afri narration take).

### Option 1 (Recommended) — Backfired Reflex / Puzzling Behavior
- **Mechanism:** Puzzling everyday behavior (a familiar automatic reflex that fails to work as expected).
- **Spoken line (10 words, ~4.2 s @ 2.4 wps):** *"Kenapa minum air putih pas kepedasan malah nggak bikin padam?"*
- **Frame 0 & motion (<0.5 s):** Warm asymmetric dining-table stage (Koby in the left third, spicy noodle/sambal bowl + glass of water on the right two-thirds). At Frame 0, Koby is flushed red with a runny nose gulping water; by `t = 0.25 s`, water splashes trigger an orange comic starburst + damped camera shake as cartoon heat flames still flare around his mouth and his antennae flash alarm red.
- **On-screen line:** Top-right asymmetric display headline with `#FF4D38` vertical accent bar: **`AIR PUTIH NGGAK MEMPAN?`** + horizontally centered kinetic caption (`x = 540`).
- **Angle & appeal:** Immediately mirrors the exact reflex almost every Indonesian viewer experiences when eating sambal/seblak, creating an instant curiosity gap without spoiling the milk/casein payoff too early.
- **Promise fulfilled:** Explains why water can't dissolve oil-like capsaicin, unpacks the TRPV1 false-heat alarm behind the burning tongue, sweating, and runny nose, and closes by proving why milk (specifically casein protein + fat) calms it far better.

### Option 2 — Myth-Flip / Counter-Intuitive Reveal
- **Mechanism:** Direct myth-flip contradicting what the viewer feels in their own mouth.
- **Spoken line (10 words, ~4.2 s @ 2.4 wps):** *"Pas kamu kepedasan parah, lidahmu sebenarnya sama sekali nggak terbakar!"*
- **Frame 0 & motion (<0.5 s):** Warm asymmetric kitchen stage (Koby on the right two-thirds holding a chili-coated fork, mouth open with cartoon steam and sweat beads; oversized thermometer prop on the left third). By `t = 0.25 s`, the thermometer needle stays normal with a cyan comic starburst + perimeter speed-lines as Koby stares stunned while his nose drips.
- **On-screen line:** Top-left asymmetric display headline with `#2CE0C2` vertical accent bar: **`BUKAN LUKA BAKAR!`** + horizontally centered kinetic caption (`x = 540`).
- **Angle & appeal:** Leads with a punchy neurobiology plot twist (*"if it's not actually burning, why am I sweating and sniffling?"*).
- **Promise fulfilled:** Reveals how capsaicin hijacks TRPV1 heat receptors (>43°C), explains the resulting sweating and runny-nose reflexes, then moves to molecular scale to show why plain water fails and milk helps clear it.

### Option 3 — Result-First Lab Experiment
- **Mechanism:** Result shown first via an immediate head-to-head lab comparison.
- **Spoken line (11 words, ~4.6 s @ 2.4 wps):** *"Dua gelas ini diuji lawan sambal, dan air putih langsung kalah!"*
- **Frame 0 & motion (<0.5 s):** Warm asymmetric kitchen-lab stage (Koby sweating on the left holding a red chili; two tall glasses on the right—plain water with a coral X mark vs milk glowing warm amber). By `t = 0.25 s`, Koby gulps the water and gets hit by a coral shockwave + camera shake while the milk glass slides forward with a bright highlight burst.
- **On-screen line:** Top-right asymmetric display headline with `#FFB82E` vertical accent bar: **`AIR VS SUSU`** + horizontally centered kinetic caption (`x = 540`).
- **Angle & appeal:** Immediately showcases the "Lab Koby experiment" identity and hooks viewers who want to know *why* milk (even skim milk!) wins over plain water.
- **Promise fulfilled:** Unpacks the false-heat TRPV1 alarm and runny-nose reflex, then dives to molecules to show hydrophobic capsaicin rejecting water versus casein protein micelles trapping and washing it away.

- **Recommendation:** **Option 1** — strongest fit for Lab Koby's 5-beat story shape (`symptom hook -> false guess -> dark-flip mechanism -> physical counter-move -> causal payoff`). It opens with universal Indonesian everyday friction while saving both surprises (the TRPV1 fake-heat illusion and skim-milk casein protein) to escalate through the middle and payoff.
- **Selected hook:** **Option 1** — `human` selection on 2026-11-29 (`"setuju"`), also confirming `kamu`/`-mu` pronoun style.

## Script check (v1, `SCRIPT.md`, 2026-11-29)

- **Artifact:** [SCRIPT.md](SCRIPT.md) (`14 scenes`, `S01`–`S14`)
- **Spoken word count & budget:** `191 words`. `episode_qa.py --budget 191 --voice 6jwMWfN6lKRW2Q3BIOsz --production productions/pedas-dan-air-putih` reported no prior measured production for Afri (`6jwMWfN6lKRW2Q3BIOsz`); following `script-craft.md`, planned at `2.4 wps` fallback (`79.58 s` speech + ~3.4 s impact/transition breaths ≈ `83.0 s`) and cross-checked against Afri's pilot pace (`2.85–3.0 wps` → `67.0–70.5 s`). Both fit comfortably inside `55–90 s`; will re-budget after the first measured take.
- **First sentence:** `10 words` — *"Kenapa minum air putih pas kepedasan malah nggak bikin padam?"* → `4.17 s` @ `2.4 wps` (`3.33 s` @ `3.0 wps`), passing `hook.first_sentence_max_seconds <= 5.0 s`.
- **Selected hook three parts:**
  1. *Spoken line:* "Kenapa minum air putih pas kepedasan malah nggak bikin padam?" (10 words, `~4.2 s`).
  2. *Frame 0 & first motion:* Warm asymmetric dining stage with flushed Koby (left third) tipping water beside a spicy sambal-noodle bowl (right two-thirds); at `t = 0.25 s`, water splash triggers an orange comic starburst + camera shake while heat flames still roar.
  3. *On-screen line:* Top-right headline with `#FF4D38` bar `AIR PUTIH NGGAK MEMPAN?` + centered kinetic caption (`x = 540`).
- **Cold-read & continuity check:** Read full pure-narration block alone with zero headings or visual cues.
  - *Pronoun & role mapping:* Narrator = energetic lab partner addressing viewer consistently as `kamu` / `-mu` (`kamu` S02, `mulutmu` S03, `hidungmu` S08, `kamu` S13); zero drift to `lu`/`gue`/`Anda`/`kalian`.
  - *Repairs made before review:* Removed duplicate verb *"memicu"* across S07/S08; removed unverified teleological claim (*"biar iritan tersapu"*) in S08; tightened *"membuktikan"* to *"menunjukkan"* in S11 and softened S13 relief to *"pelan-pelan mereda"* to stay strictly within `SOURCES.md`; fixed S03 & S06 polarity so all 14 scenes alternate left/right composition strictly.
  - *Result:* **PASS** — every paragraph's cause-and-effect resolves cleanly from speech alone.
- **Contract judged rules (script-relevant):**
  - `[pass] hook-frame`: S01 Frame 0 opens mid-action with flushed Koby gulping water by sambal bowl, `0.25 s` starburst impact, and phone-sized top-right headline `AIR PUTIH NGGAK MEMPAN?`.
  - `[pass] pictures-alone`: 14-scene visual sequence tells the full causal story from failed water gulp -> normal thermometer -> tongue receptor -> 43°C hijack -> brain alarm -> sweat/runny nose -> water bouncing off oil tail -> water spreading burn -> skim vs whole milk -> casein wrapping -> calm milk gulp -> closing clink.
  - `[pass] event-density`: Every scene S01–S14 carries a distinct action/state change with 2 explicit internal beats (`1.5–3.5 s` cadence).
  - `[pass] motion-variety`: 13 scene transitions span all 4 families (`T01`, `T03`, `T04`, `T05`, `T06`, `T07`, `T08`, `T09`, `T11`, `T12`), zero consecutive repeats, max 2 uses per ID.
  - `[pass] subject-scale`: Real-world and dark-flip anatomical/molecular stages planned at 80–90% usable stage occupancy.
  - `[pass] ear-test`: Cold-read passed; every pronoun, actor, and causal link resolves from speech alone.
  - `[pass] koby-test-subject`: Koby appears in Frame 0 experiencing the symptom and stays physically grounded across warm and dark cutaway scenes.
  - `[pass] asymmetric-textured-stage`: All 14 scenes alternate left/right Rule-of-Thirds polarity on a single textured card (`S01..S14` strictly flipped).
  - `[pass] five-layer-topic-detail`: Inhabited dining/kitchen backdrops & cabinetry planned for warm scenes; layered cellular/anatomical/molecular cutaways (`#161229`) for S04–S10 and S12.
  - `[pass] cartoon-callout-cards`: On-screen copy uses only `C1`–`C4` cartoon callouts and asymmetric display headlines; zero dark neon boxes or scene counters.
  - `[pass] diverse-smooth-transitions`: Uses all 4 families (`A`, `B`, `C`, `D`) across 13 seams with zero back-to-back repeats and max 2 uses per ID.
  - `[pass] kinetic-impact-effects-and-centered-cc`: Starbursts, shockwaves, speed-lines, electric nerve spikes, and damped shakes mapped to S01, S04, S05, S06, S10, S12, S13 alongside centered captions (`x = 540`).
  - `[pass] actionable-closing-answer`: S13–S14 return to the warm dining stage showing the milk counter-move and answering the opening question with zero follow/like CTA.
  - `[pass] consistent-pronouns-and-sourcing`: 100% `kamu`/`-mu`; exactly 2 jargon terms (`kapsaisin`, `kasein`) immediately explained; every factual claim backed by [SOURCES.md](SOURCES.md).

- **Human script review:** Approved (`"coco"`) on 2026-11-29 covering [SCRIPT.md](SCRIPT.md) v1 (`191 words`, `14 scenes`).

## Visual storyboard (v1, 2026-11-29)

- **Artifacts:**
  - Scene plan: [video/STORYBOARD.md](video/STORYBOARD.md) (`14 frames`, `S01`–`S14`, provisional duration `82.5 s`)
  - HTML review board: [video/boards/storyboard.html](video/boards/storyboard.html)
  - Full-page composite PNG: [video/boards/storyboard.png](video/boards/storyboard.png) (`1560 × 6598 px`, `45` images loaded cleanly with zero console or missing-image errors)
  - Individual stills (`14`): `video/boards/stills/frame-00-at-2.3s.png` .. `frame-13-at-79.7s.png`
  - Change-over-time poses (`31`): `video/boards/poses/hook-0.0s.png`, `hook-0.3s.png`, `hook-3.0s.png`, plus `01-a-start.png`/`01-b-end.png` through `14-a-start.png`/`14-b-end.png`
- **Verification & quality gate:**
  - `storyboard_lint.py --production productions/pedas-dan-air-putih --strict`: **PASSED** (`14 frames`, `max_push_streak: 1`, `text_dominated_share: 0.0`, `0 errors`, `0 warnings`)
  - `npx hyperframes check --json`: **0 errors** (only expected `film_silent` warning prior to audio stage)
  - `episode_qa.py --production productions/pedas-dan-air-putih --stage storyboard`: **PASSED** ([video/verification/quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json), `disclose: []`) — `scene-count` (14), `duration` (82.5s), `shot-variety` (longest run 1 ≤ 2), `reads-cadence` (all gaps ≤ 2.5s), `poses` (all hook + 14 start/end pairs verified changing outside caption mask), `storyboard-artifacts`, and `storyboard-craft` all passing.
- **Visual inspection notes:** Opened individual contact sheets, hook progression stills (`0.0s`, `0.3s`, `3.0s`), and full `storyboard.png` directly. Caught and fixed 8 polish items before review: C2 white-on-white pill text bug in local `kit.js` (`SENSOR`/`REFLEKS`), scalloped Koby brain silhouette in S06, coiled sweat gland & pulsing red blood cells in S07, anatomical side-view nose cutaway with turbinates in S08, high-contrast amber C4 ribbon in S10, unobstructed `AMPUH!` badges behind chime bursts in S11, milk mustache placement on Koby's upper lip in S13, and hand/bowl clearance in S14.
- **Preview server lifecycle:** Ephemeral Python HTTP server used inside `build_storyboard.py` shut down in `finally`; no background HyperFrames preview server was started or left running.

- **Human storyboard review:** Approved (`"approve"`) on 2026-11-29 covering [video/boards/storyboard.png](video/boards/storyboard.png) & [video/STORYBOARD.md](video/STORYBOARD.md) v1 (`14 frames`).

## Audio, composition & verification (v1, 2026-11-29)

- **Narration synthesis (single take, cached & preserved):**
  - Transport: `elevenlabs_api` (`tier: starter`), model `eleven_v4`, board voice **Afri – Young Social Media Creator** (`voice_id`: `6jwMWfN6lKRW2Q3BIOsz`).
  - Cached raw take: `.media/audio/voice/narration-77a4f3c4dd6554faa99c.mp3` (`request_sha256: 77a4f3c4dd6554faa99c8b5385e171a705d90b03c7f7dd5d96c310e48dbe0ff8`, `74.0 s`, `191 words`).
  - Placed narration: `video/assets/audio/narration-placed.wav` (`77.700 s`, `2331 frames @ 30fps`, `0.24 s` quiet pauses across 13 integer-frame scene cuts, normalized once to `-14.3 LUFS`).
  - Measured pacing: `2.58 wps` raw / `2.46 wps` placed; first spoken sentence ends at `3.04 s` (`<= 5.0 s`).
  - Listening check (`listening: agent`): Natively listened to both the raw narration take and the rendered mixed proof (`video/verification/proof-audio.mp3`). Zero spoken delivery tags, crisp Indonesian pronunciation (`kapsaisin`, `kasein`, `43 derajat Celsius`), zero clipped syllables or cut artifacts.
- **Sound design & timing:**
  - `bgm: null` per board contract (`CONTRACT.json`); `sfx: use` via [video/sound_design.json](video/sound_design.json) (`27` event-locked cues sourced from bundled `media-use` / board SFX assets, `27/27` matched at `offset_s: 0.0`, `vocal_masking: passed`, `median_vocal_band_snr_db: 35.79 dB`).
  - Measured timing locked in [video/timing.json](video/timing.json) and static ES export [video/assets/timing-data.js](video/assets/timing-data.js); boundary contract verified in [video/audio_boundaries.json](video/audio_boundaries.json) (`13/13` quiet cuts `<-45 dBFS`).
- **Proof render & verification checks:**
  - Draft proof: [video/verification/proof.mp4](video/verification/proof.mp4) (`1080×1920 @ 30.0 fps`, `77.7 s`, `first_motion_seconds: 0.2`, `longest_static_seconds: 0.0`, `held_share: 0.0`, `caption_region_masked: true`, `integrated_lufs: -13.79 LUFS`, `true_peak_dbtp: -1.15 dBTP`).
  - `npx hyperframes check --json` ([video/verification/hyperframes-check.json](video/verification/hyperframes-check.json)): `ok: true`, `0` errors / `0` warnings (`598` craft samples).
  - `dom_lint.py` ([video/verification/dom-lint.json](video/verification/dom-lint.json)): `passed` (`scenes_checked: 14`, `g5_fails: 0`, `readcheck_fails: 0`, `composition_sha256: 84837fbfe6c98aa032d50fd3261334ff59735315ad6adf640408b80625cc1b1c`).
  - Review sheets: [review-beats-1.jpg](video/verification/review-sheets/review-beats-1.jpg), [review-beats-2.jpg](video/verification/review-sheets/review-beats-2.jpg), [review-phone-1.jpg](video/verification/review-sheets/review-phone-1.jpg), [review-phone-2.jpg](video/verification/review-sheets/review-phone-2.jpg), plus 13 seam strips `review-seam-01..13.jpg` and MP4 cross-check [proof-frame-45.367s.png](video/verification/proof-frame-45.367s.png).
- **Independent jury review (`independent_review: subagent`):**
  - Fresh-context pass 3 (`29633db3-b1b2-4317-bf02-361144d2cb23`) returned **`PASS FOR PREVIEW`** (`14/14` judged rules passing, `0` open P0 defects, mean rubric **`8.14/10`**: `style_fidelity 8.5`, `concept_wow 8.5`, `motion_craft 8.0`, `design_typography 8.0`, `finish_texture 8.0`, `sound_sync 7.5`, `technical 8.5`). Full delivery note recorded in [video/REVIEW.md](video/REVIEW.md).
  - Earlier P0 fixes resolved across passes 1–2: cross-composited zero-blank transitions (`T01`–`T12`), dark-mode Koby sticker rim & amber stalks, 80–90% dark cutaway scale, `S03` full-bleed tongue contour path closure, `S09` full-bleed bilayer membrane + hydrophobic oil sheen + 6 bouncing H₂O droplets, `S06` headline radial scrim, `S13`/`S14` strict polarity alternation & clean prop clearance.
- **Verification quality gate:**
  - `episode_qa.py --production productions/pedas-dan-air-putih --stage verification --dom-lint`: **`passed`** (`exit 0`, `disclose: []`) — receipt saved at [video/verification/quality-gate-verification.json](video/verification/quality-gate-verification.json).

## Preview server lifecycle

- **Project path:** `productions/pedas-dan-air-putih/video`
- **Owner:** Created by this run (`npx hyperframes preview --background`)
- **PID:** `43816`
- **Port / Host:** `127.0.0.1:3002`
- **Preview URL:** `http://localhost:3002/#project/video`
- **Log path:** `C:\Users\muhth\AppData\Local\hyperframes\previews\08f614cff56c1b30.log`
- **Cleanup verified (2026-11-29):** Stopped cleanly upon server restart and verified via `npx hyperframes preview --status --json` (`state: "not-running"`) plus process/port inspection confirming PID `43816` and TCP port `3002` are no longer active.

- **Human final-preview review:** Approved (`"approve"`) on 2026-11-29 covering `composition_sha256: 84837fbfe6c98aa032d50fd3261334ff59735315ad6adf640408b80625cc1b1c` and [video/verification/proof.mp4](video/verification/proof.mp4).

## Export & content package (v1, 2026-11-29)

- **Delivered master:** [exports/pedas-dan-air-putih.mp4](exports/pedas-dan-air-putih.mp4) (`1080×1920 @ 30.0 fps`, `77.70 s`, `1.0x`, H.264 CRF 16 + AAC 48 kHz stereo, `109,512,739 bytes` / `104.44 MB`, `SHA-256: e48b0e3b6daf04ecd081b60645e18ca4861172519207201eb5c3f436681ceb87`).
- **Export verification & quality gate:**
  - `audio_boundaries.py --export exports/pedas-dan-air-putih.mp4`: **`passed`** (`13/13` quiet boundaries `<-45 dBFS`).
  - `sound_design.py --export exports/pedas-dan-air-putih.mp4`: **`passed`** (`27/27` cues matched at `0.0 s` offset, `vocal_masking: passed`, `median_vocal_band_snr_db: 35.79 dB`).
  - `episode_qa.py --production productions/pedas-dan-air-putih --stage export --film productions/pedas-dan-air-putih/exports/pedas-dan-air-putih.mp4`: **`passed`** (`exit 0`, `disclose: []`, `integrated_lufs: -13.79`, `true_peak_dbtp: -1.15`, `first_motion: 0.2 s`, `longest_static: 0.0 s`, `empty_frames: 0`, `end_hold: 0.0 s`) — receipt saved at [video/verification/quality-gate-export.json](video/verification/quality-gate-export.json).
- **Content package:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) — Indonesian platform-neutral package (`publishing_targets: []` inherited from `boards/lab-koby/ACCOUNTS.json`), burned-in centered captions (`x = 540`), fresh Variant B (*Big-Face Reaction*) thumbnail [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, authored in [video/thumbnail.html](video/thumbnail.html) and exported via `boards/lab-koby/export-thumbnail.py`), claim boundaries aligned with [SCRIPT.md](SCRIPT.md) and [SOURCES.md](SOURCES.md), optional upload fields left explicitly `unset`.

## Google Drive archive

- **Status:** `ok` (`env_source: doppler`)
- **Remote path:** `lab-koby/pedas-dan-air-putih`
- **Folder ID:** `12BVRy4fXVErf0egjv53AkuZFtRByeI9z`
- **Folder URL:** https://drive.google.com/drive/folders/12BVRy4fXVErf0egjv53AkuZFtRByeI9z
- **Synced at:** `2026-11-29T16:46:49Z`
- **Synced files:**
  - `pedas-dan-air-putih.mp4` (`skipped` on re-sync; `109,512,739 bytes`, MD5 `a83740360bdde4bdca61d9bdbb91937b`)
  - `thumbnail.png` (`updated`, fresh Variant B, `2,993,002 bytes`, MD5 `fb3ce154458d2d6ece4e1278bd08795d`)
  - `CONTENT_PACKAGE.md` (`updated`, `6,091 bytes`, MD5 `0c565d1a178f716a5cb0e9aadf480529`)

## Stage status & next action

- **Current stage:** `content_package` (`complete`)
- **Next action:** Complete (`requested_endpoint: content_package`, `delivery: package`). Ready for manual upload using [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md), or connect target publishing accounts in `boards/lab-koby/ACCOUNTS.json` if future Trypost delivery is desired.
