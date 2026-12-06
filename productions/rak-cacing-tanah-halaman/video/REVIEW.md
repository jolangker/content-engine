# Review — Bikin Rak Cacing Tanah & Pemisah Kascing di Halaman (`rak-cacing-tanah-halaman`)

- **Board & contract:** `budidaya-di-halaman` Revision 12 (`editorial v10 / visual v6`, `CONTRACT.json` SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`)
- **Duration:** `107.600 s` 1× (`2,583` frames @ `24 fps`) → **`86.080 s`** delivered @ `1.25×` / `30 fps` (`setpts=PTS/1.25,fps=30`, `atempo=1.25`, two-pass loudnorm targeting `-14.0 LUFS` / `-1.5 dBTP`).
- **Automated checks (v3 composition `2817dc1213ddc3bc07faca2857ae9d19dc4d9980dcb356a4058c90b8c1fbd8a1`):**
  - `hyperframes check`: `ok: true`, `0` lint/runtime/layout/contrast/craft/audio errors (`585` craft samples, `11/11` contrast passed).
  - `dom_lint.py --production productions/rak-cacing-tanah-halaman`: `status: passed`, `scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`.
  - `episode_qa.py --stage storyboard`: `status: passed`, `disclose: []`.
  - `audio_boundaries.py --export verification/proof.mp4`: `status: passed`, `10/10` boundaries clean (`<= -45 dBFS`).
  - `sound_design.py --export verification/proof.mp4`: `status: passed`, `44/44` matched organic SFX cues at `0.0 s` offset, `35.36 dB` median vocal-band SNR (`min_vocal_band_snr_db: 0.43 dB`), `0.0 s` longest severe masking, `bgm: none`.
  - Proof loudness (`verification/proof-audio.mp3` & `verification/proof.mp4`): `-13.0 LUFS` / `-1.6 dBFS` true peak (`2.7 LU` LRA); delivery `1.25×` encode retimed and two-pass normalized safely toward `-14.0 LUFS` / `-1.5 dBTP`.
- **Listening evidence (`listening: agent`):**
  - Raw single-take ElevenLabs `eleven_v4` (`Pribs – Friendly Casual Narration`, `5g0yKK2JwTRka0IG61Hh`) narration (`103.04 s`, `261` aligned word tokens) listened to natively end-to-end: accurate Indonesian cadence and clear terminology (`kotak kayu`, `kompos`, `karung goni lembap`, `kaleng berisi air dan minyak`, `atap paranet miring`, `semprot embun air`, `lubang dasar plus talang ke jeriken`, `air lindinya`, `cangkang telur tumbuk`, `bingkai kawat ram halus`, `ayakan kawat miring`, `kascing`, `empat kilo`, `lima puluh ribu`, `dua ratus ribu`, `bikin di halaman?`), zero leaked bracket tags, zero clipped syllables.
  - Placed 1× v3 proof audio mix (`verification/proof-audio.mp3`) listened to natively by both main agent and fresh-context reviewer v3: speech sits clearly in front of wood-stake taps, soil digging, fabric drapes, PVC snaps, water pours/drains, tropical rain bed, egg-shell scatter, pellet sift, scale chains, and tag click/pop with silent scene transitions and zero BGM.

## Gate record

composition_sha256: 2817dc1213ddc3bc07faca2857ae9d19dc4d9980dcb356a4058c90b8c1fbd8a1
independent_review: subagent
listening: agent
weakest_shot: s03 (20.07-29.00s — Ronde 2: Kaleng Air & Minyak di Kaki Rak) — static zoom:1.72 hold frames the upper/middle crate tiers generously while the ant moat vs red ants sits compactly at bottom-left behind the pouring green bucket
wow_upgrade: Add a gentle macro push-in (zoom 1.72 -> 2.05) toward the front-left timber post and raise the bucket pouring angle slightly behind the moat lip so the oil-over-water sheen and recoiling ants read unmistakably at phone scale

- rubric.style_fidelity: 9.2/10 — crisp lineless 2.5D cut-paper diorama craft, reactive OKLCH weather and diurnal lighting shifts, 3-layer split cutaway tiers, and T1 Before/After diagonal thumbnail
- rubric.concept_wow: 8.8/10 — seven distinct, research-backed vermicompost rounds solving heat/light escape, ants, midday drying, rain flooding, sour overfeeding, nocturnal predators, and harvest sifting before 4 kg weigh-in and chili-pot payoff
- rubric.motion_craft: 8.5/10 — fast 0.25s build hook, zero static holds >= 0.5s across freezedetect, alternating shot sizes with zero consecutive push-ins, articulated 2-bone IK drill/shovel/sprayer/bucket actions, and delayed s08 sifter reveal
- rubric.design_typography: 8.7/10 — clean Bricolage Grotesque T1 thumbnail and cover, legible DM Sans 800 karaoke captions over calm terracotta clay, single-line world-anchored ≈ Rp200.000 tag with ~40 px right margin, and clear sky above s02 SUHU >30°C
- rubric.finish_texture: 8.9/10 — burlap drape texture, galvanized mesh enclosure, oil-on-water ant moat sheen, amber leachate drainage into closed jerrycan, crushed eggshell calcium flecks, and dappled paranet shade
- rubric.sound_sync: 8.8/10 — clear Pribs narration, zero BGM, 44 frame-locked organic foley cues cleanly subordinate to speech (35.36 dB median vocal-band SNR, 0.0s severe masking, 10/10 silent boundaries) verified on proof-audio.mp3
- rubric.technical: 8.6/10 — hyperframes check, dom_lint, storyboard_lint, audio_boundaries, and sound_design all pass cleanly with 0 errors and all 5 v2 review defects resolved; 1.25x delivery normalized toward -14.0 LUFS headroom

- [pass] hook-frame: Frame 0 / 0.25-0.5s opens on bare corner soil and raw plank stack before progressive crate build, compost fill, red worm stocking, and dawn escape by ~8.14s
- [pass] pictures-alone: proof-sheet.jpg, contact-sheet-1.jpg, contact-sheet-2.jpg, and storyboard.png communicate the build hook, all seven single-cause problem-fix rounds, storm test, 4 kg harvest, chili-pot reuse, and golden dusk close without captions
- [pass] event-density: 17 concrete physical state changes drive s01-s11 continuously across every scene with zero static holds >= 0.5s
- [pass] motion-variety: push -> pan -> hold -> pull -> push -> pan -> pull -> push -> pull -> hold -> pull across s01-s11 (max_same_shot_run = 1) with wide, macro, close, and medium alternation
- [pass] subject-scale: rack cutaways (~75-82%), keeper IK tool interactions, s08 sifter station (~52%), s10 weigh-station + ≈ Rp200.000 tag (~50% beside rack landmark), and s11 dusk wide pull-out fill frame cleanly above captions
- [pass] ear-test: all 261 aligned spoken tokens resolve every cause, upgrade, 4 kg weigh-in, and ≈ Rp200.000 collector estimate cleanly by ear alone
- [pass] build-first: s01 completes bare plank assembly -> compost fill -> worm release -> dawn crawl-out in one continuous run with Tapi turning at 6.738s (<= 12.0s)
- [pass] shortfall-before-fix: seven single-cause rounds (hot bright compost -> cool compost + burlap, ants -> water-oil moats, midday glare drying -> sloped paranet + mist, storm pooling -> drilled drain + gutter + jerrycan, thick sour scraps -> thin buried feed + eggshells, nocturnal gecko & rat -> wire-mesh enclosure, slow manual harvest -> angled 4 mm sifter) prove each flaw first
- [pass] same-system: shared yard corner, neighbor house, wooden fence, banana tree, burlap, moats, paranet, gutter/jerrycan, mesh, sifter, sacks, and chili pot persist cumulatively through s11
- [pass] final-job: s09 tests the complete rack from bright dappled sun into a passing rain shower draining calmly into the jerrycan while worms remain safe behind mesh before harvest
- [pass] income-scene: s10 weighs 4 kg worms beside the rack with compact world-anchored tag (4 kg × Rp50.000 / ≈ Rp200.000 / estimasi pengepul Des 2026) and zero profit guarantee while keeper feeds kascing to the chili pot
- [pass] event-map: 17 visible construction and consequence events within the 15-19 target bring every added part physically into frame (including s05 drill/gutter install and s08 sifter entrance after hand-picking)
- [pass] closing-lines: zero channel intro, zero follow CTA, congratulation naming rak cacing tanah sendiri lengkap dengan panen kascing di rumah, and closing question ending in consecutive bikin di halaman
- [pass] closing-signature: s11 closes on golden dusk with yellow #FFD44D bikin di halaman? and centered @bikindihalaman.id fade-in without any in-video end card; standalone T1 cover provided in exports/thumbnail.png
- [pass] diorama-cutaway: lineless 2.5D cut-paper forms, 4-value directional wood/clay shading, 3-layer cutaway crates, dappled shade, fireflies, and unclipped 2-bone IK keeper actions verified in contact-sheet-1/2 and proof-sheet
- [pass] reframing: caption-safe Camera2D keeps all rack legs, sifter, scale, and IK elbows >= 180-280 px clear above captions (y=1380) across all 11 scenes
- [pass] living-world: 5-plane parallax, drifting clouds, flying birds, reactive sun/rain/indigo moonlight/dusk OKLCH sky, fireflies, and calm terracotta earth strata operate continuously
- [pass] event-sfx: 44/44 matched organic SFX cues verified at 0.0s offset (35.36 dB median vocal-band SNR, 0.0s severe masking, 10/10 silent boundaries, bgm none) and confirmed via native listening
- [pass] vessel-scale: active cutaway bays (~75-82%) and right-side harvest/weighing stations (~50-55% beside visible rack) maintain strong portrait scale

## Review findings & resolution log

- P0 · t=0.0-107.6s · v1 (`3b49c0c6`) / Camera scale, weather consistency & prop persistence · v1 lacked true macro zoom on `s02`/`s03`, kept daytime sun during storm `s05`/`s09`, lacked crescent moon/night sky on `s07`, omitted jerrycan/sifter persistence on `s08-s11`, oversized `s10` tag (`300px` wrapped), and cropped keeper in `s06` → zoomed `s02`/`s03`/`s06`, occluded storm sun, added indigo night sky/moon/fireflies on `s07`, unified `s08-s11` landmarks, compact single-line tag, and rebuilt stills/proof · fixed
- P0 · t=96.19s · v2 (`078112e7`) / Stale contact-sheet-2 / proof-sheet desync on `s10` + right margin · Re-synced single-line `≈&nbsp;Rp200.000` inside `346 px` tag, shifted hanging scale left (`beamX: 328`) for ~40 px right clearance, regenerated all 11 stills, 25 poses, `storyboard.png`, and `proof.mp4` from identical build · fixed
- P1 · t=20.07-29.00s · v2 (`078112e7`) / Clipping left half of `s03` keeper at `x=0` · Adjusted `s03` camera (`x: 112, zoom: 1.72`) and keeper (`x: 56`) so full crouching figure sits cleanly inside left frame · fixed
- P1 · t=42.0-47.0s · v2 (`078112e7`) / Missing keeper drill/gutter install in `s05` frames · Shifted `s05` camera left (`RACK_CX + 18 -> +42, zoom: 1.24 -> 1.46`), added cordless `"drill"` tool pose (`p=0.18..0.50`) + gutter-slide hand reach (`p=0.50..0.86`) at `x=76`, verified in `poses/05-b-end.png` & `proof-sheet.jpg` #8-9 · fixed
- P1 · t=11.0-13.5s · v2 (`078112e7`) / `SUHU >30°C` touching upper rim/steam in `s02` · Raised `#s02-callout-0/1` to `top: 132px` and adjusted `s02` framing (`zoom: 1.86, focusBottomY: 432`) for wide dark-scrim sky separation (`poses/02-a-start.png`) · fixed
- P1 · t=71.8-76.9s · v2 (`078112e7`) / Early `s08` sifter reveal during hand-picking line · Delayed `sifterIn` to `p=0.44..0.52` (`73.54-74.33s`) and `s08` callout/SFX to `4.400s` (`73.60s`), verified hand-only start in `poses/08-a-start.png` and `proof-sheet.jpg` #14 · fixed
- P1 · Audio / `1.25×` delivery headroom (`proof-audio.mp3` `-13.0 LUFS` on ceiling) · Apply two-pass EBU R128 `loudnorm=I=-14.0:TP=-1.5:LRA=7` alongside `atempo=1.25` when rendering delivered `exports/rak-cacing-tanah-halaman-1.25x.mp4` · addressed in Step 5 retime
- P1 · `captions.html` 40 ms inter-group blink / `s10` total chip lookahead / `s03` macro push optional polish · Non-blocking observations recorded by v3 reviewer under `APPROVE FOR DELIVERY RENDER` · deferred (non-blocking)
