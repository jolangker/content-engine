# Bak Kultur Kutu Air (*Moina* / *Daphnia*) Air Hijau di Halaman (`bak-kultur-kutu-air-halaman`)

## Brief

- **Slug:** `bak-kultur-kutu-air-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Bak Kultur Kutu Air (*Moina* / *Daphnia*) Air Hijau di Halaman** (*Feed and harvest* pillar).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [contract](../../boards/budidaya-di-halaman/CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides) and validated with `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent yard corner). Gross local farmer-level estimate only (`4 gelas × Rp20.000 ≈ Rp80.000`); zero profit or payback claims.
- **Format & runtime target:** Vertical 9:16 (`1080 × 1920`, `30 fps` delivered at `1.25×` from a `24 fps` 1× master). 1× composition window `90.0–112.5 s` (`72.0–90.0 s` delivered at `1.25×`). Separate `exports/thumbnail.png` (T1 Before/After Diagonal Split) delivered for manual cover upload with no in-video thumbnail end card.
- **Audio plan (inherited from board contract):**
  - Narration: `use` — ElevenLabs `eleven_v4` via `narration.py`, board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from [AUDIO.json](../../boards/budidaya-di-halaman/AUDIO.json).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley + low-gain diegetic beds.
- **Affiliate mode:** `off` (not requested).
- **Post-delivery housekeeping requested by user:** Clean up heavy untracked local production artifacts after verified Google Drive upload and Git archive handoff so local storage remains free.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + local heavy-artifact cleanup
```

## Destination accounts snapshot

Inherited full default manual publishing destination list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and the closing handle cue (`@bikindihalaman.id` from the first listed account):

```yaml
destination_accounts:
  source: board
  board_accounts_file: boards/budidaya-di-halaman/ACCOUNTS.json
  board_accounts_sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7
  accounts:
    - platform: instagram
      handle: bikindihalaman.id
    - platform: youtube
      handle: bikindihalaman_id
    - platform: facebook
      handle: Bangun Di Halaman
```

## Topic discovery & pillar rotation (`topic_selection: auto`)

### Pillar rotation audit (`TRACKER.json` + `origin/main` + open PRs)
Ran `topic_inventory.py --board budidaya-di-halaman` and `gh pr list --state open` (`[]`, 0 open PRs; local `HEAD` matches `origin/main` at `a6c7d601`). Inspecting the most recent `budidaya-di-halaman` runs chronologically:
1. `kolam-patin-di-halaman` (most recent) → *Backyard ponds*
2. `kandang-kelinci-pisah-urin` → *Related backyard builds*
3. `karung-lipat-jahe-merah` → *Related backyard builds*
4. `irigasi-kendi-tomat-halaman` → *Related backyard builds*
5. `kebun-melon-planterbag-halaman` → *Related backyard builds*
6. `bak-ternak-guppy-halaman` → *Hatchery and stock*
7. `rak-cacing-sutra-halaman` (6 episodes ago) → *Feed and harvest*

Historical pillar distribution across all 32 `budidaya-di-halaman` entries in `TRACKER.json`: *Related backyard builds* (14), *Backyard ponds* (10), *Hatchery and stock* (4), and ***Feed and harvest* (4 — tied for lowest count AND longest gap of 6 consecutive episodes since `rak-cacing-sutra-halaman`)**. Therefore this production rotates directly into ***Feed and harvest*** while returning to the board's core backyard aquaculture anchor.

### 10-topic editorial shortlist
1. **Bak Kultur Kutu Air (*Moina* / *Daphnia*) Air Hijau di Halaman *(RECOMMENDED — Selected)*** — *Feed and harvest*. Build a twin-tub backyard *kutu air* live-feed setup from a bare yard corner (sunlit green-water algae bucket + shaded culture tub), evolving through fermented quail-manure green-water seeding, paranet cooling shade, slow-valve micro-bubble aeration, sloped clear rain canopy + fine-mesh overflow, mosquito-mesh lid frame, corner sludge siphon, and flashlight-concentrated plankton-net harvest into 4 counted plastic cups. Zero overlap; strong visual contrast between emerald green-water reactor and crimson *Moina* swarm.
2. **Kolam Terpal Azolla (*Azolla microphylla*) Berkerangka di Halaman** — *Feed and harvest*. Shallow `15 cm` floating aquatic-fern bed with topsoil-manure layer, paranet shade, screened overflow weir, floating bamboo thinning grid, and draining harvest basket. Strong candidate, though `kolam-patin-di-halaman` just used a framed tarpaulin pond silhouette.
3. **Rak Boks Ulat Hongkong (*Tenebrio molitor*) Bertingkat di Halaman** — *Feed and harvest*. Multi-tier drawer setup separating darkling beetles via mesh-bottom egg-drop tray, elevated carrot moisture pads over dry bran, smooth escape tape, ant moats, and sifting sieve harvest. Strong non-aquaculture alternative, though aquaculture live-feed anchors the board better right after rabbit hutch and patin pond.
4. **Boks Vermikompos & Cacing Tanah (*Lumbricus rubellus*) di Halaman** — *Feed and harvest*. Shaded ventilated wooden bedding box turning kitchen scraps and aged manure into live worms and sieved *kascing*. Overlaps partially in composting motif with `lubang-kompos-biopori-halaman` and `menara-cabai-poros-kompos`.
5. **Bak Kultur *Chlorella* Air Hijau Botol & Ember di Halaman** — *Feed and harvest*. Concentrating microalgae starter culture; microscopic harvest reads less dramatically on camera than visible *kutu air* swarms.
6. **Bak Pemijahan & Corong Tetas Ikan Nila di Halaman** — *Hatchery and stock*. Framed hapa net and inverted-bottle egg tumbler for Nile tilapia fry; Nile tilapia already appears in `minapadi-nila-di-halaman` and `jejak-kotoran-kolam-nila`.
7. **Kandang Brooder Anak Ayam Kampung (DOC) di Halaman** — *Hatchery and stock*. Raised insulated plywood brooder box with adjustable lamp hood and pebble drinker; `kandang-panggung-ayam-kampung` already featured kampung chickens.
8. **Bak Pemijahan & Sarang Ijuk Ikan Gurame di Halaman** — *Hatchery and stock*. Dedicated *sosog* spawning nest and aerated larval basin; overlaps species with `kolam-gurame-di-halaman`.
9. **Kolam Terpal Ikan Nila Sistem Bioflok Mini di Halaman** — *Backyard ponds*. Molasses/probiotic floc tank with settling cone; excluded to rotate away from *Backyard ponds* immediately after `kolam-patin-di-halaman`.
10. **Rak Talang Stroberi Vertikal di Halaman** — *Related backyard builds*. Rain-sheltered PVC gutter strawberry rack; excluded to rotate away from *Related backyard builds*.

### Overlap check
- Inspected all 32 `budidaya-di-halaman` rows in `TRACKER.json`, `origin/main` (`a6c7d601`), and `gh pr list --state open` (`0` open PRs).
- Zero existing episodes cover *kutu air* (*Moina* / *Daphnia*), twin-tub *air hijau* microalgae culture, slow-valve Cladocera aeration, or phototaxis flashlight + plankton-net harvesting. Existing *Feed and harvest* episodes cover BSF maggot ramp (`maggot-jalan-ke-wadah`), field/collared crickets (`boks-ternak-jangkrik-halaman`, `kandang-jangkrik-kalung-halaman`), and *Tubifex* worm trays (`rak-cacing-sutra-halaman`).

## Researched story chain (`SOURCES.md` C1–C9)

1. **Hook — Premature bare starter tub (`s01`):** Bare yard corner → set plastic tub on wooden slats, pour settled water and starter *kutu air* (`C1`) → next morning water stays crystal clear and *kutu air* sink weak to the bottom (starving without plankton food).
2. **Round 1 (`s02`):** Plain clear water lacks microalgae → place a sunlit **ember air hijau** beside the tub with a tied cloth bag of fermented quail manure (`C2`) and ladle green water into the culture tub → jade-green plankton blooms and *kutu air* multiply rapidly.
3. **Round 2 (`s03`):** Midday sun overheats the shallow culture tub past `30 °C` (`C3`) → stretch overhead **atap paranet** solely over the culture tub while leaving the green-water bucket in full sun → dappled shade cools the culture tub while green water stays rich.
4. **Round 3 (`s04`):** Nighttime respiration depletes dissolved oxygen, while violent bubbling tumbles delicate *kutu air* (`C4`) → fit a bottom **batu aerator** throttled with a **keran pengatur udara pelan** (gentle trickle bubbles) → oxygen circulates calmly without harming *kutu air*.
5. **Round 4 (`s05`):** Heavy rain dilutes green water and overflows *kutu air* over the rim (`C5`) → mount a **atap plastik bening miring** over the culture frame plus a **pipa pelimpah berkasa halus** at the waterline → rain sheds off and excess drains safely with zero washout.
6. **Round 5 (`s06`):** Open standing water invites mosquitoes to lay eggs (`C6`), crowding the tub with *jentik nyamuk* → clip a fitted **tutup kasa nyamuk** frame onto the tub rim → adult mosquitoes stay out and *kutu air* remain pure.
7. **Round 6 (`s07`):** Over weeks, dead algae/organic debris accumulates as sour black bottom sludge (`C7`) → siphon bottom sediment gently via a **selang sifon berujung kasa** and top up clean aged green water → floor clears and colony surges.
8. **Round 7 (`s08`):** Ordinary coarse kitchen strainer lets tiny `0.9–1.8 mm` *kutu air* slip through (`C8`) → shine a **senter** at dusk to draw light-seeking *kutu air* (`fototaksis positif`) into one dense crimson cloud and scoop cleanly with a **serokan jaring plankton halus**, rinsing and leaving seed stock behind.
9. **Stable system (`s09`):** Continuous twin-tub yard check showing the sunlit green-water bucket feeding the shaded, roofed, mesh-lidded, slow-aerated, overflow-screened culture tub with dense crimson *kutu air*.
10. **Harvest & gross estimate (`s10`):** Pour rinsed *kutu air* into `4` standard plastic cups (`gelas takar`) beside the finished rack; world-anchored hanging paper tag reads `4 gelas × Rp20.000` / `≈ Rp80.000` / `estimasi · pembudidaya lokal · Jun 2022` (`C9`, conservative lower end of `Rp20.000–Rp50.000/cup`, gross estimate only).
11. **Golden-dusk wide closing (`s11`):** 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and `@bikindihalaman.id` fade-in beneath the caption.

## Hook options (v1 — delegated selection under active `--automation`)

Rotated opening verb and connector away from recent episodes (`kolam-patin-di-halaman`: `dirikan`/`terus`; `kandang-kelinci-pisah-urin`: `rakit`/`lalu`; `karung-lipat-jahe-merah`: `siapkan`/`begitu`; `rak-cacing-sutra-halaman`: `pasang`/`lalu`).

1. **Option 1 — Plain-water starter starvation *(Recommended & Selected — agent choice)*:**
   - **Mechanism:** Immediate bare-yard assembly disrupted by filter-feeder starvation in clear plain water (`C1`), directly motivating Round 1's sunlit *air hijau* reactor bucket.
   - **First verb / connector:** `taruh` / `lalu`
   - **Spoken opening (27 words; Sentence 1 = 19 words):**
     `"Kalo kamu taruh bak plastik, lalu kamu isi air dan bibit kutu air, kamu sudah punya bak kutu air. Tapi besok paginya, kutunya lemas di dasar."`
   - **Frame 0 & `< 1.0 s` motion:** Bare yard corner with timber base slats and empty slate plastic tub; within `0.25 s`, the keeper's 2-bone IK arms set the tub onto the slats and pour water.
   - **On-screen line:** Top cover `Bak kutu air` (`#FFF9E8`) / `di halaman sendiri` (`#FFD44D`) (`78 px` Bricolage Grotesque 800) + `46 px` DM Sans 800 progressive captions.
2. **Option 2 — Midday sun thermal collapse:**
   - **Mechanism:** Shallow open tub overheating under noon sun (`C3`).
   - **First verb / connector:** `letakkan` / `habis itu`
   - **Spoken opening:** `"Kalo kamu letakkan bak di sudut halaman, habis itu kamu tuang air hijau dan bibit kutu air, kamu sudah punya bak kutu air. Tapi pas tengah hari, kutunya mati kepanasan."`
   - **Frame 0:** Empty yard corner; keeper sets tub and green water.
   - **On-screen line:** Same cover + progressive captions.
   - **Why not selected:** Pre-solves *air hijau* inside the hook instead of showing viewers why green water is essential in Round 1.
3. **Option 3 — Rain overflow washout:**
   - **Mechanism:** Unscreened rainwater flushing tiny *kutu air* over the rim (`C5`).
   - **First verb / connector:** `susun` / `begitu`
   - **Spoken opening:** `"Kalo kamu susun bak plastik di tanah kosong, begitu kamu tuang air hijau dan bibit kutu air, kamu sudah punya bak kutu air. Tapi sorenya hujan turun, kutunya hanyut semua."`
   - **Frame 0:** Bare yard corner under overcast light; keeper places tub and pours green water.
   - **On-screen line:** Same cover + progressive captions.
   - **Why not selected:** Also skips the foundational *air hijau* biology beat.

- **Selection:** Option 1 (`hook_selection: agent`, delegated under active `--automation`).

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **252 spoken words** (`26 + 23 + 24 + 23 + 23 + 21 + 23 + 23 + 18 + 26 + 22`). `episode_qa.py --budget 252 --voice 5g0yKK2JwTRka0IG61Hh` returned no local cached audio metadata (prior runs cleaned local media); at the `2.4 words/s` planning baseline, `252` words predicts `105.0 s` raw speech (`fits: true` inside `[90.0, 112.5] s`), and at Pribs's empirical `~2.33–2.55 words/s` pace across archived board runs (`kolam-patin-di-halaman`, `rak-cacing-sutra-halaman`) predicts `~99–108 s` narration (`~103–111 s` 1× master = `~82–89 s` delivered at `1.25×`). Will re-run `--budget` and reconcile exact timings after the single narration take.
- **First sentence & hook turn:** Sentence 1 = **19 words** (predicted `~7.4–8.1 s <= 10.0 s`); `"Tapi"` arrives at word 20 (predicted `~7.8–8.5 s <= 12.0 s`), and `"Tapi"` appears **only once** in the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (26-word 4-slot spoken line, Frame 0 bare yard corner + `0.25 s` plastic tub placement, `78 px` Bricolage Grotesque 800 cover `Bak kutu air / di halaman sendiri` + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 252 spoken words continuously without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard builder/keeper throughout; every pronoun (`kutunya`, `airnya`, `ember hijaunya`, `koloninya`, `dasarnya`, `hasilnya`, `bibitnya`) resolves directly from the preceding spoken noun; `"sisanya"` in `s10` was clarified to `"bibitnya tetap dibiarkan berbiak"` so the final clause is 100% clear from audio alone.
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard timber slats and empty plastic tub with `0.25 s` placement, `78 px` cover, and `46 px` progressive captions.
  - `[pass]` `pictures-alone`: Ordered visual sub-beats across `s01–s11` depict the starter tub, all 7 shortfalls/fixes, flashlight + plankton-net harvest, 4-cup counting, and golden-dusk wide view.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical sub-beats and state changes.
  - `[pass]` `motion-variety`: Shot scales alternate on every cut (`wide -> macro cutaway -> medium-wide -> close cutaway -> wide -> macro cutaway -> medium cutaway -> macro cutaway -> wide -> medium -> wide pull-out`, max same-shot run = `1 <= 2`; max `push` streak = `1`).
  - `[pass]` `ear-test`: Cold read passed with zero unresolved pronouns, speaker shifts, or raw abbreviations.
  - `[pass]` `build-first`: 4-slot hook starts on bare materials (`taruh bak plastik` / `lalu` / `isi air dan bibit kutu air` / `bak kutu air` / `Tapi besok paginya, kutunya lemas di dasar.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause problem–improvement rounds (`21–24` words / `~8.5–9.5 s` each at 1×) across 7 distinct triggers, with `"Tapi"` strictly in the hook and 6 varied transitions (`Pas tengah hari`, `Malam harinya`, `Begitu hujan deras turun`, `Seminggu jalan`, `Lama-lama`, `Giliran panen`).
  - `[pass]` `same-system`: Every upgrade accumulates visibly on the same twin-tub yard corner through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete twin-tub setup operating steadily before monetization.
  - `[pass]` `income-scene`: `s10` counts `4 gelas takar` beside the finished rack with world-anchored hanging price tag (`4 gelas × Rp20.000 ≈ Rp80.000`, `estimasi · pembudidaya lokal · Jun 2022`, conservative farmer floor, gross estimate only).
  - `[pass]` `event-map`: 17 events carry the `~105 s` 1× runtime; every component is installed on screen by `"kamu"`.
  - `[pass]` `closing-lines`: Congratulation naming the built result + next-build question containing consecutive `"bikin di halaman"`, zero channel intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` locked in `#FFD44D` + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png` with no in-video end card.

## Storyboard verification (`video/STORYBOARD.md`, `video/boards/storyboard.png`, `exports/thumbnail.png` — agent-verified under active automation)

- **HyperFrames project:** Initialized `video/` (`hyperframes init --skip-skills`) inheriting Visual v6 (`mark-making.js`, `motion-kit.js`, `world-v6.js`), shared `kutu-air-world.js` & `scene-runtime.js`, Bricolage Grotesque 800 & DM Sans 800 fonts, and all 11 sub-compositions (`compositions/s01.html`–`s11.html`) + `compositions/captions.html`.
- **Lint & quality gate:** `storyboard_lint.py --strict` passed (`0` errors, `0` warnings, `max_push_streak: 1`, `text_dominated_share: 0.0`); `dom_lint.py` passed (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`); `episode_qa.py --stage storyboard` passed (`video/verification/quality-gate-storyboard.json`, `status: "passed"`, `disclose: []`).
- **Artifacts inspected:** Inspected `boards/stills/contact-sheet-1.jpg`, `contact-sheet-2.jpg`, `frame-09-at-92s.png`, `frame-10-at-102s.png`, `boards/storyboard.png` (`36` images: `3` hook poses + `11` scene stills + `22` start/end poses, `0` broken images, `0` overflow), and `exports/thumbnail.png` (`1080 × 1920` T1 Before/After Diagonal Split `BAK BIASA / PANEN KUTU AIR!`). Fixed duplicate canvas ID collision and refined `s10`/`s11` framing and `thumbnail.html` badge/seam clearance during board inspection.

## Audio verification (`narration.wav`, `audio_boundaries.py`, `sound_design.py`)

- **Single-take narration synthesis:** Generated one take via `narration.py` (`elevenlabs_api`, `eleven_v4`, board default voice **Pribs** `5g0yKK2JwTRka0IG61Hh`, `request_sha256: bb99ec6fad27492434d57d490e99d865d30b71c27848e6728266f5cbf067242a`, `104.16 s`, `252` words; `listening: agent` confirmed crisp Indonesian aquaculture terms and zero leaked delivery tags).
- **Acoustic boundary placement (`audio_boundaries.py`):** Placed `10` quiet `<= -55 dBFS` inter-scene breath cuts (`0.42 s` pause + `0.05 s` pre-roll) into `video/assets/audio/narration.wav` (`108.410 s`, `-14.2 LUFS` / `-2.0 dBTP`) over a `109.033 s` 1× master timeline (`timing.json`, `audio_boundaries.json`). Passed `audio_boundaries.py` on both video timeline and `master-24fps.mp4` (`10/10` boundaries).
- **Organic SFX & silence (`sound_design.py`):** Configured `bgm: none` and placed `42` frame-aligned organic CC0/Pixabay board SFX cues (`sound_design.json`, `video/assets/audio/CREDITS.md`). Passed `sound_design.py --apply`, `--check`, and `--export` on both `verification/proof.mp4` and `verification/master-24fps.mp4` (`42/42` cues matched at `0.0 s` offset, `median_vocal_band_snr_db: 36.71 dB`, `longest_severe_masking_s: 0.025 s`).

## Independent review, delivery render & export gates (`passed`)

- **Composition digest:** `26e81e005f0582bd01343ce6a00f1c309f863e08d1d4fd1e24b9bd9e15f5f762` ([REVIEW.md](video/REVIEW.md))
- **Technical checks:** `hyperframes check --json` (`verification_check_r3.json`) returned `0` errors and `0` warnings across all 7 passes (`lint`, `runtime`, `layout`, `motion`, `contrast`, `craft`, `audio`, `592` craft samples, `10/10` contrast); `dom_lint.py` returned `passed` (`11` scenes, `0` G5 anti-slop fails, `0` readcheck fails).
- **Independent film jury history (`independent_review: subagent`):**
  - *Round 1 (`39f0f9da-c5e2-4af1-bfc8-464cc52ecf85`):* Flagged `s10` keeper/eyelet/overflow layout, `s05`/`s11` sunlight beams, `s07`–`s08` floating lid, missing foreground IK interaction arms, and caption bleeds.
  - *Round 2 (`2f67fc9c-31f2-404a-adbb-5ab4b886c3fe`):* Confirmed caption bleeds, `s10`, and closing signature fixed; flagged P0 `meshLidTilt` downward rotation (`-18/-22`) in `s07`–`s08`, mid-viewport IK shoulders, `s07` waste pail overlap, `s05`–`s11` rain roof riser strut, `s05` elbow arm, and `index.html` narration duration.
  - *Round 3 (`df630673-2303-45e2-a933-dd81225748b5`):* Verified upward lid hinge, off-frame IK shoulders, `s07` pail clearance, and `0`-warning `hyperframes check`, identifying missing right rain-roof riser strut across `s05`–`s11` + `thumbnail.png` and foreground IK arm draw order in `s04`/`s05`.
  - *Round 4 (`8e5fbed6-0903-4b4b-8892-e9d62c6fd61b`):* Verified symmetrical dual rain-roof struts (`kutu-air-world.js`), foreground IK arm z-order in front of vessels (`s01, s02, s04, s05`), `19°` upward-hinged mesh lid gap below the paranet bar (`s07`/`s08`), `s07` waste pail clearance, and refreshed `exports/thumbnail.png` — passing **`19/19` judged rules with `0` P0/P1 defects and mean `8.47 / 10` across all 7 independent jury dimensions** (`craft_visual_fidelity: 8.4`, `board_identity_alignment: 8.8`, `motion_and_pacing: 8.1`, `caption_legibility_safe_zones: 8.7`, `narrative_hook_and_payoff: 8.5`, `scientific_technical_accuracy: 8.6`, `audio_visual_sync_and_density: 8.2`; `weakest_shot: s03`).
- **Gate receipts (`status: passed`, `disclose: []`):** `episode_qa.py --stage storyboard`, `--stage verification --dom-lint`, and `--stage export --film exports/bak-kultur-kutu-air-halaman-1.25x.mp4`.
- **Delivered `1.25×` files (agent-verified visually, by decoded frames `export_frames/*.png`, and by native listening on `proof_audio.mp3` & `export_audio.mp3`):**
  - `bak-kultur-kutu-air-halaman-1.25x.mp4`: `1080 × 1920 @ 30.0 fps` (`2,617` frames losslessly retimed from `24 fps` `109.042 s` delivery master), `87.233 s`, pitch-kept audio at `-14.2 LUFS` integrated / `-3.3 dBFS` true peak, `30,993,108 bytes`, SHA-256 `853eaa41c8b885356c5a3edeb307214b6fb9033f5cee0118013fa592e0968f17` *(removed locally after verified Drive upload per cleanup request; live in Google Drive)*.
  - [thumbnail.png](exports/thumbnail.png): `1080 × 1920` T1 Before/After Diagonal Split (`BAK BIASA` / `PANEN KUTU AIR!`), `324,701 bytes`, SHA-256 `125d6c84dc8d176b19f911765bc8487a5a5b9a0377da3eafeb1ec437fd0a8e42`.
  - `bak-kultur-kutu-air-halaman-1.25x.srt`: `34` non-overlapping `1.25×` cues, `2,798 bytes`, SHA-256 `242fbb9f5c62d2c224658566b9b14074508c032072a06ec4b8cd3f8b156facad` *(removed locally after verified Drive upload; live in Google Drive)*.
  - [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md): shared manual upload package for Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`), `5,702 bytes`.

## Google Drive upload (`drive_upload: complete`)

- **Status:** `ok` (verified via `gdrive.py sync bak-kultur-kutu-air-halaman`, `env_source: doppler`)
- **Folder URL:** https://drive.google.com/drive/folders/1xtuS20KbvuzJZJbLwVte1PSDWtLBvXmM
- **Folder ID:** `1xtuS20KbvuzJZJbLwVte1PSDWtLBvXmM`
- **Remote path:** `budidaya-di-halaman/bak-kultur-kutu-air-halaman`
- **Synced timestamp:** `2026-12-04T19:22:04Z`
- **Synced deliverables (4 uploaded):**
  - `bak-kultur-kutu-air-halaman-1.25x.mp4` — `uploaded` (`30,993,108 bytes`, MD5 `5c41b7732c4ba7a83a540ca9c3d9b21d`, ID `1pRd8RCCNIiZX0uXPmlJdeH5c3zuGA-pB`)
  - `bak-kultur-kutu-air-halaman-1.25x.srt` — `uploaded` (`2,798 bytes`, MD5 `eda28869e3d19fb7680d70c8172d8345`, ID `13vtkGst_mNv1NX3VJ2GEVIRjwa7cFHTY`)
  - `thumbnail.png` — `uploaded` (`324,701 bytes`, MD5 `2e8e3b7c5b5c7bae5c946d43f8a7a75f`, ID `1_St7LW-Cg_t0jvitbO6ousdZQMhJppck`)
  - `CONTENT_PACKAGE.md` — `uploaded` (`5,702 bytes`, MD5 `0f9d2721c3a6b32812a1ad9255bc64aa`, ID `1fapcK-yOcXsbJydcvxXVYWebnyRePzH7`)

## Post-upload local storage cleanup & Git archive

- Heavy transient production/render artifacts (`exports/*.mp4`, `exports/*.srt`, `video/.media/`, `video/.hyperframes/`, `video/verification/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, `video/boards/thumbnail.html`, `video/boards/storyboard.html`, `video/index.html`, `video/timing.json`, `video/sound_design.json`, `video/audio_boundaries.json`, `video/verification_check*.json`, `video/package.json`) removed after verified Google Drive upload per user instruction, keeping durable repository archive files intact (`CONTRACT.json`, `SOURCES.md`, `SCRIPT.md`, `EPISODE.md`, `CONTENT_PACKAGE.md`, `exports/thumbnail.png`, `video/STORYBOARD.md`, `video/REVIEW.md`, `video/boards/storyboard.png`, and root `TRACKER.json`).

`stage: drive_upload`, `status: complete`, `next_action: manual publishing to Instagram (@bikindihalaman.id), YouTube (@bikindihalaman_id), and Facebook (Bangun Di Halaman) from the Google Drive deliverables`.
