# Verification Review — Kopi dan Utang Kantuk (`lab-koby`)

## Summary

- **Production:** `productions/kopi-dan-utang-kantuk` (`boards/lab-koby`, `editorial v1 / visual v1`)
- **Format & Runtime:** `1080×1920 @ 30.0 fps`, `76.300 s` (`2289 frames`), `14 scenes` (`s01`–`s14`), `1.0x` delivery speed
- **Narration & Audio Mix:** Single-take `eleven_v4` Afri narration (`181 words`, `72.56 s` raw, placed on 13 integer-frame quiet boundaries `<-54 dBFS` / `-100 dBFS` digital silence at cuts, normalized once to `-14.3 LUFS`), `bgm: null`, `40` event-locked SFX cues across 14 distinct local assets (`40/40` matched at ~`0.0 s` offset, `vocal_masking: passed`, `median_vocal_band_snr_db: 34.50 dB`, `longest_severe_masking_s: 0.025 s`), final proof mix `-13.81 LUFS` / `-1.08 dBTP`.
- **Audio & ASR Verification:** Native audio ear listening is `unavailable` in this harness and worker session (disclosed cleanly in the gate record); mitigated via `faster-whisper` (`small`, `lang: id`, `prob: 1.0`) confirming all 181 Indonesian words decoded cleanly with zero spoken delivery tags (`[excited]`, `[curious]`, `[energetic]`, `[intense]`, `[warm]`, `[upbeat]`).
- **Technical Checks:**
  - `npx hyperframes check --json` ([verification/hyperframes-check.json](verification/hyperframes-check.json)): `ok: true`, `0` errors / `0` warnings across lint (`16` files), runtime, layout, contrast, craft (`599` samples), and audio.
  - `dom_lint.py --production productions/kopi-dan-utang-kantuk` ([verification/dom-lint.json](verification/dom-lint.json)): `passed` (`scenes_checked: 14`, `g5_fails: 0`, `readcheck_fails: 0`, `composition_sha256: 2b25241e138cb8e505675420d0156fdab00c1f2e8a341a1b664099142b94ac9f`).
  - `audio_boundaries.py --export verification/proof.mp4`: `passed` (`13/13` quiet cuts).
  - `sound_design.py --export verification/proof.mp4`: `passed` (`40/40` cues matched at ~0.0s, `vocal_masking: passed`).
  - `episode_qa.py --fingerprint verification/proof.mp4 --caption-region 64,1585,952,155`: `first_motion_seconds: 0.2`, `longest_static_seconds: 0.0`, `held_share: 0.0`, `caption_region_masked: true`, `integrated_lufs: -13.81`, `true_peak_dbtp: -1.08`.
- **Independent Jury Passes (Orca fresh-context worker):**
  - *Pass 1 (`ctx_592c836982a1`):* Caught 8 blocking visual/compositing P0s (`s01` starburst occluding Koby & `"KOPI"`, broken `T01`/`T04`/`T06`/`T07`/`T10` compositing, sparse dark cutaways in `s04`/`s05`/`s06`/`s12`, `s05` dark UI bar, `s09` left-hand clip, `s11` clock-on-antennae & low-contrast `TERPANGKAS!`, `s14` poster-battery overlap & cup edge graze) plus duplicate `whoosh`/`whoosh-short` SFX — all fixed.
  - *Pass 2 (`ctx_c673d3145bcd`, current composition hash):* **`PASSED`** — `14/14` judged rules passing, `0` open visual P0s, mean rubric **`7.86/10`** (`7.0`–`8.0/10` across all 7 dimensions), verified across `review-beats-1/2.jpg`, `review-phone-1/2.jpg`, `review-seam-03/04/05/06/10/11/12/13.jpg`, `proof-frame-0.3s.png`, `proof-frame-43.5s.png`, and `sound_design.json`.

---

## Gate record

composition_sha256: 2b25241e138cb8e505675420d0156fdab00c1f2e8a341a1b664099142b94ac9f
independent_review: worker
listening: unavailable
weakest_shot: s11 (52.57-58.30s), although the clipboard, quilted bed, 01:30 clock clearance, and high-contrast TERPANGKAS! badge all pass cleanly, framing a cream paper clipboard inside a dark-flip scene reads slightly more graphic-chart than the organic cellular cutaways of s04-s09 and s12
wow_upgrade: s05-s09 & s11, vary membrane elevation and tilt angle across s05-s09 (e.g., macro vertical side-cut on s06 and steeper diagonal cascade on s09), curve T11 eyelid masks into arched cartoon lids at 64.17s, and layer T01 radial speed-lines underneath top C1/C4 callout cards

- rubric.style_fidelity: 8/10 — Upgraded s04 branching pyramidal neuron + glial web + 3 mitochondria pods, deep overhanging presynaptic canopies in s05/s06/s12, s05 tactile cartoon speedometer replacing dark UI bar, s01 desk lamp + venetian blinds, and consistent A2 cel craft across all 14 scenes
- rubric.concept_wow: 8/10 — Clear unoccluded s01 wired jolt, matching curved key geometry for adenosine vs caffeine, expressive s05 speedometer slowdown, opaque circular T01 brain-portal dives, and concrete 15-min coffee nap + 6-8h cutoff payoff
- rubric.motion_craft: 8/10 — Smooth 30fps animation with 0.0s static holds and clean compositing across T01 circular portals (seam-03, seam-10), T04 vertical slide with delayed C2 (seam-04), T06 3-molecule curtain (seam-05), T07 zero-ghost glide (seam-06), and T10 paw push (seam-13)
- rubric.design_typography: 8/10 — Crisp Bricolage Grotesque & Plus Jakarta Sans hierarchy, zero edge clips or overlaps across s01/s09/s11/s14, shifted AD highlight dot, high-contrast white TERPANGKAS! pill, widened clock pills, and adaptive centered captions at x=540
- rubric.finish_texture: 8/10 — Cohesive warm/dark paper grain, directional halftone shading, soft radial vignette, 28px trim, quilted s11 blanket stitching, reshaped plush s10 pillow, and clean opaque transitions
- rubric.sound_sync: 7/10 — 14 distinct SFX assets (de-duplicated whoosh-short + trimmed whoosh-cinematic, click, notification), 40/40 cues matched ~0.0s, 13/13 quiet cuts (-100 dBFS), -13.81 LUFS / -1.08 dBTP, 34.50 dB vocal SNR, and faster-whisper ASR (id, 1.0) confirming 0 spoken tags; capped at 7 pending native ear listening
- rubric.technical: 8/10 — Zero lint/runtime/layout/contrast/craft/audio errors or warnings across hyperframes check (599 samples), dom_lint.py (0 fails), audio_boundaries.py (13/13), sound_design.py (40/40), and decoded MP4 frame cross-checks

- [pass] hook-frame: Frame 0 displays sleepy Koby, iced coffee, stuck 15% red battery, and phone-readable MELEK TAPI / MAKIN LEMAS? headline; at 0.3s (proof-frame-0.3s.png) the starburst fires cleanly behind Koby and the KOPI cup (first_motion_seconds: 0.2)
- [pass] pictures-alone: All 28 beat frames (review-phone-1.jpg, review-phone-2.jpg) tell the complete causal story in order without captions or audio from stuck 15% battery and GAGAL! powerbank through ATP/adenosine, receptor slowdown, caffeine plug, purple queue, 5h breakdown, avalanche crash, late-day sleep cut, cyan flush, and 15m coffee nap to 100% payoff
- [pass] event-density: Every scene s01-s14 displays distinct mid-scene state changes beyond captions (s01 wired snap + 15% pop, s02 100%?->GAGAL!, s05 needle drop SINYAL AKTIF->SINYAL MELAMBAT, s08 0->5h dissolve, s12 cyan flush, s13 15:00 wake; longest_static_seconds: 0.0)
- [pass] motion-variety: All 13 neighbouring cuts vary camera and motion mechanics cleanly across snap-zoom, whip-pan, push, shed-hold, vertical drop, foreground wipe, pullback pile, clock pan, crash zoom, dusk pull, wave clip, horizontal flush, timer push, and payoff pull
- [pass] subject-scale: Active subjects, enlarged s04 pyramidal neuron, macro s05/s06 docks, and high-contrast s11 TERPANGKAS! pill read clearly at 360px phone scale (review-phone-1.jpg, review-phone-2.jpg)
- [pass] ear-test: 181-word Indonesian narration resolves every actor, pronoun, and coffee-nap instruction cleanly from speech alone; faster-whisper ASR (lang: id, prob: 1.0) verifies all 181 words with zero spoken tags
- [pass] koby-test-subject: Koby opens Frame 0 experiencing afternoon drowsiness/caffeine jolt and maintains consistent A2 cel proportions, darkMode rim, and reactive antennae across all 14 warm and dark scenes with zero clipping or occlusion
- [pass] asymmetric-textured-stage: Every scene renders on a single grain/halftone-textured card with 28px trim, zero bento clutter, and 14/14 strictly alternating Left/Right visual polarity
- [pass] five-layer-topic-detail: Warm scenes layer desk lamp, window blinds, tiled walls, cabinetry, and plush props; dark #161229 cutaways fill 80-90% of the stage with branching s04 pyramidal neuron + 3 mitochondria pods, deep presynaptic canopies + macro docks + postsynaptic pulse cables (s05-s09, s12), s05 cartoon speedometer, and s11 neural canopy + quilted bed
- [pass] cartoon-callout-cards: All 12 top callouts use C1-C4 asymmetric cartoon-ink archetypes in Bricolage Grotesque + Plus Jakarta Sans (s01/s09 canonical headers) and s05 uses a cartoon speedometer; zero thin neon-bordered dark UI boxes, monospace labels, or scene counters (dom_lint g5_fails: 0)
- [pass] diverse-smooth-transitions: 11 distinct transition IDs across all 4 families (T05, T09, T01, T04, T06, T07, T03, T08, T12, T01, T08, T11, T10; zero consecutive repeats, max 2 uses) composite smoothly across all 13 verified seam strips with zero blank frames
- [pass] kinetic-impact-effects-and-centered-cc: Cartoon starbursts, shockwaves, electric sting spikes, speed-lines, and damped trauma shakes punctuate key beats synced to 40/40 SFX cues while centered captions (x=540, y=1610) pop active words in #FFB82E
- [pass] actionable-closing-answer: s13 demonstrates the physical 15-minute coffee nap on the desk and s14 delivers the closing causal answer ("kopi cuma menunda kantuk, bukan melunasinya!") + JEDA KOPI 6-8 JAM with zero follow/like CTA
- [pass] consistent-pronouns-and-sourcing: Narration and SCRIPT.md hold 100% kamu/-mu consistency, limit jargon to 2 immediately explained terms (adenosin s04, kafein s06), and map every scientific claim to primary peer-reviewed PubMed/PMC sources in SOURCES.md

- P0 · t=0.25-0.50s · s01 / impact starburst · Starburst occluded Koby face and KOPI cup sleeve at t=0.3s → Moved starburst behind Koby and cup, added desk lamp and window blinds (proof-frame-0.3s.png) · fixed
- P0 · t=13.33-13.53s & 52.67-52.87s · T01 transitions (seam-03, seam-10) · Rectangular box scaling showed card-in-card edges → Replaced with opaque logarithmic circular portal expanding from Koby crown/head · fixed
- P0 · t=19.43-19.53s · T04 transition (seam-04) · Incoming C2 callout crossed caption band during vertical pan → Implemented full vertical slide and delayed C2 pop until 0.30s · fixed
- P0 · t=24.83-25.03s · T06 transition (seam-05) · Single caffeine prop left exposed vertical wipe edge → Upgraded to full-height 3-molecule amber caffeine curtain covering y=0..1920 · fixed
- P0 · t=30.77-30.87s · T07 transition (seam-06) · Global-alpha dissolve caused twin-Koby ghosting → Replaced with crisp opaque horizontal match-cut glide with amber divider · fixed
- P0 · t=13.23-64.07s · s04/s05/s06/s12 dark cutaways & s05 status bar · Sparse mid-stage dark grid and dark rounded UI status bar → Built full-stage branching s04 neuron + mitochondria pods, deep presynaptic canopies + macro docks + intracellular pulse cables, and s05 cartoon analog speedometer · fixed
- P0 · t=43.5-47.4s & 52.57-58.30s · s09 Koby hand clip & s11 clock/TERPANGKAS! · s09 left hand clipped near x=0; s11 01:30 clock collided with antennae and red TERPANGKAS! had low contrast → Shifted s09 Koby right (proof-frame-43.5s.png), lifted s11 clock >115px above antennae, put TERPANGKAS! on white pill, and added cutaway brain halo + quilt stitching · fixed
- P0 · t=68.73-76.30s · s14 poster/battery/cup spacing & T10 arm · Poster overlapped 100% battery and right cup grazed card trim → Re-spaced poster, battery (>30px gap), Koby, and raised cup inside safe inset and refined T10 paw push · fixed
- P1 · t=13.53s & 52.87s · T01 speed-lines · White radial speed-lines briefly cross C1/C4 top callouts at 0.30s during portal settle → Render speed-lines behind top callout layer in future board polish · open
- P1 · t=64.17s · T11 eyelid blink (seam-12) · Uses straight horizontal bars with amber trim instead of arched cartoon eyelids → Curve upper/lower blink edges subtly in future template revision · open
- P1 · t=13.23-19.33s · s04 neuron core label · Displays unspoken "ATP" abbreviation inside the golden neuron core → Replace with plain energy-bolt icon if strictly minimizing unspoken acronyms · open
