# Bak Ternak Ikan Guppy di Halaman (`bak-ternak-guppy-halaman`)

## Production summary & board contract

- **Slug:** `bak-ternak-guppy-halaman`
- **Board:** `budidaya-di-halaman` (`boards/budidaya-di-halaman/`, Revision 12 — **Editorial v10 / Visual v6**, approved 2026-11-30)
- **Pillar:** *Hatchery and stock* (rotated intentionally after inspecting `TRACKER.json` and open PR #57 `rak-cacing-sutra-halaman`)
- **Board links:** [DIRECTION.md](../../boards/budidaya-di-halaman/DIRECTION.md), [EDITORIAL.md](../../boards/budidaya-di-halaman/EDITORIAL.md), [frame.md](../../boards/budidaya-di-halaman/frame.md), [CONTRACT.json](../../boards/budidaya-di-halaman/CONTRACT.json), [AUDIO.json](../../boards/budidaya-di-halaman/AUDIO.json), [ACCOUNTS.json](../../boards/budidaya-di-halaman/ACCOUNTS.json)
- **Contract snapshot:** `productions/bak-ternak-guppy-halaman/CONTRACT.json` (revision `editorial v10 / visual v6`, SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, validated via `episode_qa.py --contract`)
- **Destination accounts snapshot** (`boards/budidaya-di-halaman/ACCOUNTS.json`, SHA-256 `fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`):
  - `instagram`: `@bikindihalaman.id` (closing handle cue)
  - `youtube`: `@bikindihalaman_id`
  - `facebook`: `Bangun Di Halaman`
- **Affiliate mode:** `off` (purely editorial; no `--affiliate` requested)
- **Language & POV:** Conversational Indonesian (`"kamu"` = single backyard keeper building and developing the same yard-corner guppy breeding rack)
- **Format & timing targets:** `1080 × 1920` portrait, authored at `1×` (`24 fps`, `90.0–112.5 s`), delivered at `1.25×` (`30 fps`, `72.0–90.0 s`, pitch kept). Separate T1 Before/After Diagonal Split `exports/thumbnail.png` (no in-video thumbnail end card).
- **Audio plan:**
  - Narration: `use` — ElevenLabs `eleven_v4` via `narration.py`, board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`)
  - BGM: `none`
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley + low-gain diegetic yard/rain/bubble beds
- **Post-delivery housekeeping requested by user:** Clean up heavy untracked production artifacts after verified Google Drive upload and Git archive handoff to keep local storage free.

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

---

## Topic discovery & pillar rotation (`topic_selection: auto`)

### Pillar rotation audit (`TRACKER.json` + Open PR #57)
Inspecting the most recent `budidaya-di-halaman` productions across `TRACKER.json` and open PR #57 (`rak-cacing-sutra-halaman`):
1. `rak-cacing-sutra-halaman` (PR #57, open) → *Feed and harvest*
2. `kolam-lobster-di-halaman` → *Backyard ponds*
3. `lubang-kompos-biopori-halaman` → *Related backyard builds*
4. `boks-ternak-jangkrik-halaman` → *Feed and harvest*
5. `inkubator-telur-puyuh-styrofoam` → *Hatchery and stock*

Total historical counts across the board: *Related backyard builds* (10), *Backyard ponds* (9), *Feed and harvest* (4 including PR #57), and ***Hatchery and stock* (3 — lowest count AND longest gap of 4 consecutive episodes)**. Therefore this episode rotates squarely into ***Hatchery and stock*** while honoring the board's backyard aquaculture anchor.

### 10-topic editorial shortlist
1. **Bak Ternak & Pendederan Ikan Guppy di Halaman *(RECOMMENDED — Selected)*** — *Hatchery and stock*. Build a yard-corner plastic nursery tub for a starter guppy trio (*Poecilia reticulata*), evolving through mesh broodstock separation & combed raffia fry shelter, paranet shade, fine-mesh rain overflow, fry-safe sponge filter, micro-siphon + aged water bucket, mosquito-mesh predator lid, and tiered male–female sorting tubs to a counted 20-pair harvest. Zero species/build-form overlap; showcases livebearer biology in 3-layer Visual v6 cutaways.
2. **Kandang Brooder Anak Ayam (DOC) di Halaman** — *Hatchery and stock*. Insulated raised plywood chick brooder box with adjustable lamp hood, draft baffle, pebble drinker, wire mesh floor/tray, divider expansion, and predator lid. Strong non-aquaculture alternative, but aquaculture anchors the board.
3. **Bak Pemijahan & Corong Tetas Ikan Nila di Halaman** — *Hatchery and stock*. Framed tarp breeding hapa and bottle egg tumbler for Nile tilapia fry. Good aquaculture mechanics, but Nile tilapia already appears in `minapadi-nila-di-halaman` and `jejak-kotoran-kolam-nila`.
4. **Rak Rumah Semai Bibit Sayur Mini di Halaman** — *Hatchery and stock* (plant nursery). Waist-high bamboo/PVC seedling tray bench with UV rain arch, capillary bottom tray, ant-moat legs, and hardening rack. Great variety, though aquaculture is preferred after recent non-aquaculture runs (`lubang-kompos-biopori`, `boks-ternak-jangkrik`, `inkubator-telur-puyuh`).
5. **Bak Pemijahan & Sarang Ijuk Ikan Gurame di Halaman** — *Hatchery and stock*. Dedicated gourami floating nest-frame (`sosog`) and aerated larval hatching basin. Compelling nesting biology, though `kolam-gurame-di-halaman` already featured giant gourami.
6. **Rak Bak Udang Hias Red Cherry (*Neocaridina*) di Halaman Teduh** — *Hatchery and stock*. Shaded multi-tub dwarf shrimp colony with moss, sponge filter, remineralized aged water, and cooling shade. Distinct organism, slightly more niche/fragile outdoors in tropical heat than guppies.
7. **Bak Pemijahan & Pendederan Ikan Mas Koki di Halaman** — *Hatchery and stock*. Shallow tub with spawning brushes (`kakaban`), broodstock removal, green-water fry feed, and sorting. Shares egg-mat spawning structure closely with `bak-pemijahan-lele`.
8. **Kandang Brooder Anak Bebek (DOD) Lantai Kering di Halaman** — *Hatchery and stock*. Warm brooding pen for ducklings with splash-drain grate and dry bedding. Overlaps closely in species and splash-drain motifs with `kandang-bebek-petelur-kering`.
9. **Bak Pemijahan & Pendederan Ikan Molly / Platy di Halaman** — *Hatchery and stock*. Livebearer nursery tub system very similar to guppy, with slightly less distinctive male tail-growth sorting payoff than guppies.
10. **Rak Kultur Bibit Kutu Air (*Moina*) di Halaman** — *Feed and harvest*. Outdoor green-water live-feed tubs with plankton net harvest. Excluded to honor pillar rotation immediately following PR #57 (`rak-cacing-sutra-halaman`).

### Overlap check & rationale
- Zero existing episodes mention `guppy` / *Poecilia reticulata*.
- Distinct from `ternak-ikan-cupang` (solitary aggressive bubble-nesters in individual soliter jars with opaque dividers) and `bak-pemijahan-lele` (egg-laying catfish on palm-fiber *kakaban* mats): guppies are communal livebearers requiring perforated fry-escape baskets + raffia shelter, air-driven sponge filtration, micro-siphon cleaning with aged water, and week-6 male–female sorting tubs.

---

## Hook selection (`hook_selection: auto`, delegated under active `--automation`)

Recent hooks avoided: `pasang`/`lalu` (`rak-cacing-sutra-halaman`), `susun`/`lalu` (`kolam-lobster-di-halaman`), `gali`/`habis itu` (`lubang-kompos-biopori-halaman`).

1. **Option 1 *(Recommended — Selected)* — Livebearer fry predation mechanism:**
   - **Spoken:** `"Kalo kamu tata bak plastik di halaman, kemudian kamu isi air dan trio guppy, kamu sudah punya bak guppy. Tapi begitu melahirkan, burayaknya langsung dimakan induknya."` (26 words; Sentence 1 = 19 words; fresh verb `tata`, fresh connector `kemudian`)
   - **Frame 0:** Bare yard corner with wooden base planks, empty blue-slate plastic tub, water bucket, and starter guppy bag; within `0.25 s` the keeper's 2-bone IK arms set the tub into place.
   - **On-screen line (cover, 0–3.2 s):** `Bak ternak guppy` (`#FFF9E8`) / `di halaman sendiri` (`#FFD44D`)
   - **Promise:** Turn one simple plastic tub into a working backyard guppy breeding & sorting rack yielding a first counted 20-pair harvest.
2. **Option 2 — Midday thermal stress mechanism:**
   - **Spoken:** `"Kalo kamu siapkan boks kontainer di sudut halaman, setelah itu kamu isi air dan trio guppy, kamu sudah punya bak guppy. Tapi siang pertamanya, ikannya megap-megap di atas."`
   - **Frame 0:** Bare yard corner under bright sun; keeper sets container and fills water.
   - **On-screen line:** `Bak ternak guppy` / `di halaman sendiri`.
   - **Note:** Accurate but generic to any shallow fish tub; delays the signature livebearer mechanism.
3. **Option 3 — Chlorinated water shock mechanism:**
   - **Spoken:** `"Kalo kamu isi bak plastik pakai air keran, terus kamu lepas trio guppy, kamu sudah punya bak guppy. Tapi sore harinya, ikannya malah lemas di dasar."`
   - **Frame 0:** Bare yard corner with hose filling tub directly from tap.
   - **On-screen line:** `Bak ternak guppy` / `di halaman sendiri`.
   - **Note:** Invisible chemical cause at Frame 0 compared with Option 1's immediate visual chase cutaway.

**Selection rationale (agent choice under delegated authorization):** Option 1 immediately anchors Frame 0 on bare yard assembly, avoids recent verbs/connectors (`tata` + `kemudian`), puts *Poecilia reticulata*'s signature live-birth predation into the first 10 seconds, and unlocks a crisp 3-layer mesh-basket + raffia cutaway in Round 1.

---

## Script check (pre-synthesis)

- **Word count & budget:** **257 spoken words** (`26 + 23 + 23 + 23 + 24 + 23 + 23 + 24 + 17 + 26 + 25`). `episode_qa.py --budget 252 --voice 5g0yKK2JwTRka0IG61Hh` returned no local cached audio metadata (prior runs cleaned local media); using Pribs's established `eleven_v4` pace (`~2.55–2.60 wps` from recent episodes; fallback `2.40 wps`), `257` words predicts **`~99–107 s`** narration (`~102–109 s` 1× film, centered inside `[90.0, 112.5] s` → `~81.6–87.2 s` delivered at `1.25×`). Will reconcile exact timings after the single narration take.
- **First sentence & `"Tapi"` turn:** Sentence 1 = `19` words (`~7.4 s` predicted `<= 10.0 s`); `"Tapi"` = word 20 (`~7.7 s` predicted `<= 12.0 s`). `"Tapi"` appears **exactly once** across the entire script (hook only); Rounds 2–7 use varied natural Indonesian transitions (`Pas tengah hari`, `Begitu hujan deras turun`, `Seminggu jalan`, `Lama-lama`, `Suatu sore`, `Masuk bulan kedua`).
- **Selected hook three parts:** Spoken 4-slot line, Frame 0 bare-yard tub placement (`0.25 s` first action), and 2-line Bricolage Grotesque cover (`Bak ternak guppy / di halaman sendiri`) recorded above and in `SCRIPT.md`.
- **Cold-read check:** Passed cleanly. Read all 11 spoken paragraphs without metadata or visuals: `"kamu"` consistently refers to the single backyard builder/keeper; all pronouns (`induknya`, `anaknya`, `burayaknya`, `ikannya`, `siripnya`, `ekornya`) resolve directly to the starter guppies and their fry; every round states problem, cause, concrete action, and visible result (repaired S6 and S8 during drafting so both end with explicit visible results: `"Siripnya mekar lagi."` and `"Ekornya tumbuh lebar rapi."`).
- **Script-relevant contract judged rules:**
  - `build-first`: **pass** — exact 4-slot hook starting on bare yard planks/empty tub, fresh verb `tata` and connector `kemudian`, observable predation problem.
  - `shortfall-before-fix`: **pass** — 7 distinct problem–improvement rounds (`23–24` words / `~9 s` each at 1×), 1 cause & 1 tested fix per round, 7 distinct triggers, zero repeated `"Tapi"` after hook.
  - `same-system`: **pass** — every improvement stays mounted on the same backyard rack through S9–S11.
  - `final-job`: **pass** — S9 explicitly shows the finished rack coping with sun, rain, safe fry, and healthy sorted fish before monetization.
  - `income-scene`: **pass** — S10 counts 20 pairs beside the finished rack with gross estimate `20 pasang × Rp10.000 ≈ Rp200.000` (`estimasi pengepul hias / Des 2026`, sourced in `SOURCES.md`, zero profit promises).
  - `event-map`: **pass** — 17 events (1 hook + 7×2 round events + 1 stable check + 1 harvest/income), every component visibly installed.
  - `closing-lines`: **pass** — S11 congratulates on the built guppy rack + asks `"Habis ini, apa lagi yang mau kamu bikin di halaman?"` with zero intro or follow CTA.
  - `ear-test`: **pass** — verified via cold-read above.

---

## Storyboard, audio, verification & independent review

- **Visual storyboard (`video/STORYBOARD.md`, `video/boards/storyboard.png`):** All 11 scenes posed and captured (`1680 × 4157` combined board PNG, `47` images verified visually: hook `0s/0.5s/3s` strip + 11 scene stills + start/mid/end poses). `storyboard_lint.py --strict` passed (`0` errors, `0` warnings) and `episode_qa.py --stage storyboard` passed (`video/verification/quality-gate-storyboard.json`, `status: "passed"`, `disclose: []`).
- **Narration & sound design:**
  - **Transport & voice:** `elevenlabs_api` (`tier: starter`, single take) · `eleven_v4` · board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `boards/budidaya-di-halaman/AUDIO.json`).
  - **Raw & placed timing:** Untouched take `100.880 s`, `260` words (`request_sha256: 19fd75eed2d6e57aed84754d47c985d7492c14f834771717061837e2f9801578`). Placed on verified quiet intervals via `audio_boundaries.py` (`10/10` boundaries passed) into `106.500 s` `1×` composition (`2556` frames @ `24 fps` = `85.20 s` delivered at `1.25×` / `30 fps`). First sentence ends at `6.239 s` (`<= 10.0 s`), `"Tapi"` turn at `6.464 s` (`<= 12.0 s`), S10 total chip holds `3.456 s` at `1×` (`>= 3.0 s`).
  - **BGM & SFX:** `bgm: none` (board contract); `sfx: use` — `50` frame-locked organic CC0/Pixabay cues from `boards/budidaya-di-halaman/assets/sfx/manifest.json` (`sound_design.py --check` & `--export` passed: `50/50` matched at `offset_s ~0.000`, `median_vocal_band_snr_db: 27.62 dB`, `longest_severe_masking_s: 0.0 s`).
  - **Native listening (`listening: agent`):** Listened natively to the untouched Pribs take, the Round 2 `1×` proof mix, and the retimed `1.25×` delivered mix. Zero leaked delivery tags, clear Indonesian pronunciation, natural pacing at `1.25×`, crisp foley subordinate to speech, zero BGM.
- **Verification & independent 7-dimension jury review (`video/REVIEW.md`):**
  - **HyperFrames & DOM lint:** `hyperframes check --json` passed (`ok: true`, `0` errors across all 6 categories). `dom_lint.py` passed (`scenes_checked: 11`, `g5_fails: 0`, `readcheck_fails: 0`, `composition_sha256: 5ee05e0f634bf27cfb70280e0eb95870d3c885a7dabc89627520ad3afdfa8308`).
  - **Independent review (`independent_review: subagent`):** Fresh-context `research` subagent (`0e860c64-f79d-45ad-a63b-289d4f89e72d`) ran Round 1 audit (`7.26 / 10`, flagging 3 P0 blockers: `s11` closing caption splitting `"bikin di halaman?"`, `s05` macro zoom clipping overflow & `< 60 px` caption clearance, and `s10` keeper-vs-bag scale distortion, plus 7 P1 items). After full Round 2 overhaul (unified closing caption group keeping `"bikin di halaman?"` yellow, `~74%` `s05` macro framing with `~155 px` clearance + rim-routed continuous airline to mini pump, foreground medium `s10` harvest table with articulated 2-bone IK hand-tying and downward-growing cantilever price tag, stripped floating `✓` stickers, sculpted 2-bone IK foreground arms, closer `s07` predators, closer `1.33×` lateral tracking sweep in `s09` with rain clipped above turf, single consistent raffia clump, and unobstructed `thumbnail.png` diagonal split), Round 2 re-audit **PASSED** with **mean `8.06 / 10`** (`style_fidelity: 7.9`, `concept_wow: 7.8`, `motion_craft: 8.1`, `design_typography: 8.1`, `finish_texture: 7.8`, `sound_sync: 8.4`, `technical: 8.3`), **`19/19`** judged rules passed, and **`0` open P0s** (3 minor P1 notes left documented as `open` in `video/REVIEW.md`).
  - **Quality gates:** `storyboard: passed`, `verification --dom-lint: passed` (`video/verification/quality-gate-verification.json`, `disclose: []`), `export: passed` (`video/verification/quality-gate-export.json`, `disclose: []`).
  - **Preview & render authorization:** Agent-verified under delegated authorization (`--automation`, immediate activation); heavy HyperFrames 24fps renders offloaded to Google Colab `ce-cpu` and warm session terminated immediately after delivery (`colab_runner.py down`).

## Export, content package & Google Drive upload

- **Delivered files (verified before upload):**
  - `exports/bak-ternak-guppy-halaman.mp4` — `85.20 s`, `1080 × 1920`, `30.0 fps`, `27,042,355` bytes, `-14.02 LUFS`, `-2.22 dBTP`, `first_motion: 0.2 s`, `longest_static: 0.0 s`, SHA-256 `e7ddce8a4be9461d8465234da537c09d7b95097bbb631bd4243543cf85cd0fa2`.
  - `exports/bak-ternak-guppy-halaman.srt` — `40` cues @ `1.25×`, SHA-256 `17f7f2016e13d8a94dbde1de970492b3130315015682f5124ea30cfd4690c870`.
  - `exports/thumbnail.png` — `1080 × 1920` T1 Before/After Diagonal Split cover (separate manual cover upload, no in-video end card), SHA-256 `99242e95860c1867a67120beb7dcdabda4ea71b1624d8fb0d739f763f41af01e`.
  - `CONTENT_PACKAGE.md` — single shared Indonesian copy for Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, and Facebook `Bangun Di Halaman` (affiliate mode `off`).
- **Google Drive upload (`gdrive.py sync bak-ternak-guppy-halaman`):**
  - **Status:** `ok` (`synced_at: 2026-12-01T19:14:08Z`)
  - **Folder URL:** https://drive.google.com/drive/folders/14nfblvLPgTMALOC-obiZykRsyLHG0S92
  - **Folder ID:** `14nfblvLPgTMALOC-obiZykRsyLHG0S92`
  - **Remote path:** `budidaya-di-halaman/bak-ternak-guppy-halaman`
  - **Synced files (`4` uploaded):**
    - `bak-ternak-guppy-halaman.mp4` (`uploaded`, `27,042,355` bytes, MD5 `5f68af30accce0811c3e0abc22a15f96`)
    - `bak-ternak-guppy-halaman.srt` (`uploaded`, `3,030` bytes, MD5 `48a727e8075e2b0e0482ec2cf4711a43`)
    - `thumbnail.png` (`uploaded`, `350,218` bytes, MD5 `b396e2dbad2cee68025b64572c600331`)
    - `CONTENT_PACKAGE.md` (`uploaded`, `4,423` bytes, MD5 `f7c817475ffb026f5874efcdb5212475`)

## Stage log & next actions

- **Current stage:** `drive_upload` (`status: complete`).
- **Housekeeping:** Heavy untracked local production artifacts (`exports/*.mp4`, `exports/*.srt`, `video/.media/`, `video/.hyperframes/`, `video/verification/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, etc.) cleaned up after verified Google Drive upload and Git archive handoff per user instruction; all canonical Git archive records remain preserved.
- **Next action:** Manual upload to Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`) from the Google Drive folder above, and merge the delivery PR into `main`.
