# Bikin Corong Tetas Bibit Ikan Nila di Halaman

## Brief

- **Slug:** `corong-tetas-bibit-nila`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Corong Tetas Bibit Ikan Nila (*Oreochromis niloticus*) di Halaman** (*Hatchery and stock* pillar rotation).
- **Pillar rotation check:** Inspected all 43 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), `origin/main` (`topic_inventory.py`), and open GitHub PRs (`gh pr list --state open`: none open):
  - `#75` `apartemen-kepiting-bakau-halaman` → *Backyard ponds*
  - `#76` `bak-udang-red-cherry-halaman` → *Hatchery and stock*
  - `#77` `rak-cacing-tanah-halaman` → *Feed and harvest*
  - `#78` `tiang-panjat-vanili-halaman` → *Related backyard builds*
  - Active claim (`run-16`) `kolam-koi-filter-samping` → *Backyard ponds*
  - **Rotated pillar for this run:** ***Hatchery and stock*** (continuing the 4-pillar cycle right after `Backyard ponds`, while breaking a 3-episode ornamental streak in *Hatchery and stock* — `bak-ternak-guppy-halaman`, `bak-pemijahan-mas-koki`, `bak-udang-red-cherry-halaman` — with a high-curiosity practical food-fish DIY hatchery contraption).
- **Overlap check:** `topic_inventory.py --check "nila"` returned 2 completely unrelated episodes (`jejak-kotoran-kolam-nila`: waste settling chamber in a grow-out tank, stuck at `script:awaiting_review`; `minapadi-nila-di-halaman`: rice-fish grow-out paddy). `topic_inventory.py --check "corong"` and `--check "tetas"` returned **0** matches. Zero episodes cover Nile tilapia mouthbrooding egg harvest, DIY recirculating inverted-bottle egg-tumbler cones (*corong tetas*), flow-throttled egg suspension, or larval catch-tray overflow into a backyard fingerling nursery.
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent yard corner). Gross local collector/farmer estimate only (`estimasi pengepul · Des 2026`); no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment. Natural subtle delivery tags only (no theatrical `[whispering]`/`[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/water/rain beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
  - `instagram`: `@bikindihalaman.id`
  - `youtube`: `@bikindihalaman_id`
  - `facebook`: `Bangun Di Halaman`

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + cleanup heavy transient artifacts after completion
```

## Topic discovery shortlist (10 rotated *Hatchery and stock* candidates)

Evaluated internally under `--topic=auto` after checking `insights.py brief --board budidaya-di-halaman` (27 tracked episodes across 76 posts; top performers reward ingenious tangible backyard contraptions and practical livestock/food-fish setups over generic ornamental tubs: *Rumah Walet Mini* 898k, *Menara Cabai Poros Kompos* 194k, *Kandang Ayam Kampung* 191k, *Kandang Kelinci Pisah Urin* 86k, *Stup Lebah Klanceng* 46k, *Kolam Belut dalam Drum* 3.08× YT, whereas ornamental *Ternak Ikan Cupang* scored 0.94×), Turso DB (`43` board episodes + active `kolam-koi-filter-samping` claim), and open PRs (`0`):

1. **Corong Tetas Bibit Ikan Nila (*Oreochromis niloticus*) di Halaman (`corong-tetas-bibit-nila`) — [RECOMMENDED & SELECTED]**
   - *Brief:* Turn a bare yard corner into a compact Nile tilapia broodstock pen paired with a clear inverted-bottle recirculating egg-tumbler rack (*corong tetas*) and larval nursery tray — solving adult fry predation & slow mouthbrooding, destructive pump jet force, midday sun overheating/fungus, escaping newly hatched yolk-sac larvae, rain overflow, post-yolk micro-feeding/water fouling, and nocturnal predators + uneven fingerling sizing to a counted 1,000-fingerling oxygen-bag harvest.
2. **Stasiun Pemijahan Ikan Manfish (*Pterophyllum scalare*) & Corong Artemia di Halaman**
   - *Brief:* Build a shaded glass breeding stand with slanted white PVC spawning pipes and a hanging DIY *Artemia* brine-shrimp hatchery cone to solve parent egg-eating, egg fungus, and live micro-feed starvation. (Strong runner-up, though ornamental fish repeats 3 recent *Hatchery and stock* ornamental episodes.)
3. **Kolam Pemijahan Ikan Gurame Sarang Ijuk (*Sosog*) di Halaman**
   - *Brief:* Build a sheltered broodstock corner with woven bamboo *sosog* nest frames and palm fiber (*ijuk*), harvesting oily floating egg nests into a separate warm hatching basin. (Great Indonesian aquaculture craft, though `kolam-gurame-di-halaman` already covered giant gourami.)
4. **Sungkup Pembibitan Sambung Pucuk Anggur Impor (*Vitis vinifera*) di Halaman**
   - *Brief:* Build a shaded bamboo grafting bench and clear humidity dome for rootstock-to-scion grape saplings. (Closer to *Related backyard builds* / plant nursery than aquatic hatchery.)
5. **Kolam Pemijahan Ikan Tawes / Nilem (*Osteochilus vittatus*) Sistem Kakaban di Halaman**
   - *Brief:* Set up an oxygenated spawning tub with palm-fiber egg mats and broodstock removal for native Indonesian food-fish fry. (Mechanically too close to `bak-pemijahan-lele`.)
6. **Kandang Penetasan & Brooder Anak Entok (*Cairina moschata*) di Halaman**
   - *Brief:* Build a sheltered natural-brooding duck nest stall paired with a warm wire-floor chick brooder box and anti-splash drinker. (Overlaps visually and structurally with `kandang-bebek-petelur-kering` and `inkubator-telur-puyuh-styrofoam`.)
7. **Bak Pemijahan Ikan Molly Balon (*Poecilia sphenops*) Sistem Keranjang Pemisah**
   - *Brief:* Rear livebearer Molly fry in a screened broodstock basket with floating plants and sponge filter. (Too close mechanically to `bak-ternak-guppy-halaman`.)
8. **Kandang Penangkaran Burung Kenari (*Serinus canaria*) Berbilik di Halaman**
   - *Brief:* Build a shaded yard breeding aviary with external nest cups, ant moats, rain curtains, and egg-food feeders for fledgling stock. (Ornamental songbird niche; smaller mainstream agricultural appeal than tilapia seed.)
9. **Rumah Semai Bibit Cabai Sistem Tray Anti-Rebah Semai di Halaman**
   - *Brief:* Build an elevated insect-screened seed-tray nursery bench with clear UV rain roof and bottom capillary watering trays. (Overlaps with vegetable/chili space of `menara-cabai-poros-kompos` and fits *Related backyard builds* more than core aquatic hatchery.)
10. **Bak Pemijahan Ikan Koi Sistem Kakaban di Halaman**
    - *Brief:* Spawn ornamental koi on brush/kakaban mats with parent removal and aerated nursery. (Rejected immediately due to active concurrent `run-16` claim on `kolam-koi-filter-samping`.)

**Why Candidate #1 wins:** Exact 4-pillar rotation into *Hatchery and stock*, breaks the 3-episode ornamental streak (`guppy`, `mas koki`, `red cherry`) with a massively relatable Indonesian food-fish build, introduces a totally fresh mechanical silhouette (**3 glowing clear inverted-bottle egg-tumbler cones cascading into a larval catch tray** beside a framed broodstock pen — zero tub/rack fatigue), and delivers an extraordinary biological + engineering "aha!" moment (replicating a mouthbrooding tilapia mother's mouth inside clear tumbling water bottles).

## Research needs (to resolve in `SOURCES.md`)

1. Nile tilapia (*Oreochromis niloticus*) mouthbrooding biology: spawning ratio, egg count per clutch, egg harvest timing from female's mouth, incubation temperature (`27–30 °C`), hatching duration (`3–5 days`), yolk-sac absorption (`~5–7 days`), and adult fry predation risk.
2. Inverted-bottle / conical egg tumbler (*corong penetasan telur nila* / MacDonald jar / DIY aqua-gallon tumbler) mechanics: upward water recirculation, gentle tumbling flow control (`keran pengatur debit` + sponge diffuser) preventing physical yolk rupture vs static clumping/fungus (*Saprolegnia*), larval overflow swim-up into catch tray (`bak tampung larva`).
3. Early fry nursing & grading: fine powdered starter feed (`pakan tepung / PF-0`, ~35–40% protein), air-driven sponge filter vs pump suction, shading (`paranet`) & rain protection, aquatic predators (dragonfly nymphs / frogs), and sizing sieve grading (`ember sortir`) to uniform `3–5 cm` fingerlings (`~30–40 days`).
4. Dated Indonesian local pricing (2025/2026) for Nile tilapia fingerlings (*benih ikan nila ukuran 3–5 cm*) per fish (`ekor`) from Indonesian fisheries offices (*Balai Benih Ikan / KKP / Dinas Perikanan*) or market surveys, plus standard oxygen-bag packing density for `1.000 ekor`.

All 4 research needs are resolved and mapped to primary/authoritative sources (`C1–C9`) in [SOURCES.md](SOURCES.md).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's locked 4-slot pattern (`"Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}."`), rotating opening verbs and temporal connectors away from recent episodes (`tiang-panjat-vanili-halaman`: `tancapkan`/`setelah itu`; `rak-cacing-tanah-halaman`: `susun`/`terus`; `bak-udang-red-cherry-halaman`: `siapkan`/`begitu`; `apartemen-kepiting-bakau-halaman`: `tumpuk`/`habis itu`; `kandang-puyuh-petelur-halaman`: `paku`/`lalu`), and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Bare Tarp Broodstock Frame & Vanishing Fry (`bentangkan` / `kemudian`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn` [retention]; paired with stakes + curiosity gap via unseen cause in Sentence 2)
   - **`fails_when` check:** Passes — Frame 0 shows bare yard corner & unassembled wooden frame + tarp (`t = 0.25 s` stretching action), Sentence 1 ends at `7.5 s <= 10.0 s`, `"Tapi"` lands at `7.5 s <= 12.0 s`, and cause (`induk mengeram di mulut / dimangsa induk lain`) waits for `s02`.
   - **Working title + cover hypothesis:** Title `"Bikin Corong Tetas Bibit Nila di Halaman"` | Cover `"CORONG TETAS NILA"` / `"DI HALAMAN SENDIRI"` (zero word duplication against the spoken hook).
   - **Spoken opening (26 words; S1 = 18 words ≈ `7.5 s`; `"Tapi"` at word 19):**
     `"Kalo kamu bentangkan terpal di rangka kayu, kemudian kamu lepas induk nila, kamu sudah punya bak bibit nila. Tapi dua minggu jalan, burayaknya hilang tanpa jejak."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit terracotta yard corner; at `t = 0.25 s`, the 2-bone IK keeper stretches marine-teal tarp liner over the raw wooden frame, fills water and stocks adult Nile tilapia; two weeks later newly emerged fry vanish leaving an empty broodstock pen.
   - **On-screen line:** `CORONG TETAS NILA` / `DI HALAMAN SENDIRI` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"DI HALAMAN SENDIRI"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.
   - **Linter panel (`quality-gate-script.json`):** Verdict **`79 (STRONG)`** (`ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`, `SPECIFICITY 66`; weakest: `SPECIFICITY`, 0 issues, 0 warnings).

2. **Option 2 — Brick-Base Pen & Disappearing Hatchlings (`tata` / `habis itu`)**
   - **Formula:** `premature-build-turn`
   - **Working title + cover hypothesis:** `"Bikin Corong Tetas Bibit Nila di Halaman"` | `"CORONG TETAS NILA"` / `"DI HALAMAN SENDIRI"`
   - **Spoken opening (29 words; S1 = 21 words ≈ `8.75 s`):**
     `"Kalo kamu tata bata di halaman kosong, habis itu kamu pasang terpal dan induk nila, kamu sudah punya bak bibit nila. Tapi pas menetas, anaknya hilang tanpa jejak."`
   - **Assessment:** High curiosity/stakes (`86 / 84`), but longer 21-word Sentence 1 weakens brevity and repeats `"habis itu"` used recently in `apartemen-kepiting-bakau-halaman`.

3. **Option 3 — Direct Bottle-Tumbler Opening (`gantung` / `kemudian`)**
   - **Formula:** `premature-build-turn`
   - **Working title + cover hypothesis:** `"Bikin Corong Tetas Bibit Nila di Halaman"` | `"CORONG TETAS NILA"` / `"DI HALAMAN SENDIRI"`
   - **Spoken opening (24 words; S1 = 18 words ≈ `7.5 s`):**
     `"Kalo kamu gantung botol terbalik di rak kayu, kemudian kamu tuang telur nila, kamu sudah punya corong tetas. Tapi besoknya, telurnya hancur semua."`
   - **Assessment:** Jumps directly into the inverted bottles without first motivating *why* eggs are harvested from the mouthbrooding mother (`C1`), and duplicates 3 cover words (`corong`, `tetas`, `nila`).

**Selection (`hook_selection: auto`, agent choice under delegated `--automation`):** Selected **Option 1** (`bentangkan` / `kemudian`, `Formula: premature-build-turn`) for its clean 18-word opening (`7.5 s`), strong linter score (`79 / STRONG`, `0` warnings), vivid mystery (`burayaknya hilang tanpa jejak`), and natural causal bridge into harvesting eggs from the mouthbrooding tilapia into inverted-bottle egg tumblers in `s02`.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **230 spoken words** counted by `episode_qa.py --stage script` across 11 scenes (`s01–s11`: `26 + 23 + 20 + 20 + 20 + 20 + 20 + 19 + 16 + 24 + 23`, minor hyphen/count alignment = `230`). `episode_qa.py --budget 230 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local baseline for Fish Audio Liam (`budget again after its first take`); at the `2.40 words/s` planning pace, `230` words predicts `95.8 s` raw + `~4.0 s` pauses = **`~99.8 s` at 1×** (and at Liam's observed `~2.27 words/s` pace from `tiang-panjat-vanili-halaman`, `~101.3 s` raw + `~4.0 s` pauses = **`~105.3 s` at 1×**, `~84.2 s` delivered at `1.25×` — safely centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` lands at word 19 (`7.50 s <= 12.0 s`), and `"Tapi"` appears **strictly once** across the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (`premature-build-turn`, 26-word spoken opening, bare-yard `0.25 s` tarp-stretching Frame 0, complementary 2-line `CORONG TETAS NILA` / `DI HALAMAN SENDIRI` cover).
- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** (`verification/quality-gate-script.json`, `verdict: 79 / STRONG`, `weakest: SPECIFICITY`, `warnings: []`, `disclose: []`, `voice-guardrails: clean`, `throat-clearing: 0`).
- **Cold-read & POV continuity check:** Read all 230 spoken words straight through without headings or visual cues. `"kamu"` resolves unambiguously to the sole backyard builder/keeper across all 11 scenes; every pronoun (`burayaknya`, `telurnya`, `Putarannya`, `Airnya`, `larvanya`, `Burayaknya`, `Ukurannya`) traces cleanly to the immediately preceding noun; action verbs rotate cleanly (`bentangkan`, `panen`, `pasang`, `bangun`, `taruh`, `tambah`, `masukkan`, `sortir`, `kemas`); all numbers (`dua minggu`, `Hari keempat`, `Hari ketujuh`, `minggu ketiga`, `seribu ekor`, `dua kantong`, `dua ratus per ekor`, `dua ratus ribu`) are spelled out for natural Indonesian TTS.
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 opens on bare yard corner with wooden frame & tarp stretching at `t = 0.25 s`, `78 px` Bricolage Grotesque cover, and `46 px` progressive captions.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` show the bare tarp frame, mouthbrooding egg harvest, 3 inverted-bottle egg tumblers, valve + sponge diffuser, bamboo-paranet shade, screened white larval tray, sloped clear rain roof + overflow, bubbling sponge filter, grading sieve + paired tub, stable sun/rain check, 2 oxygen bags + world price tag, and golden-dusk closing clearly without text.
  - `[pass]` `event-density`: Every scene carries 2–3 distinct visible physical state changes.
  - `[pass]` `motion-variety`: Planned shot scales alternate on every cut (`wide → macro cutaway → close cutaway → medium-wide → lateral route-track → medium → close cutaway → medium-wide → wide-track → medium → wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `subject-scale`: Active vessels/cutaways span `>= 40%` (`65–85%` in macro cutaways) clear of `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passed with zero ambiguous pronouns or unexplained abbreviations.
  - `[pass]` `build-first`: Exact 4-slot hook (`bentangkan` / `kemudian` / `bak bibit nila` / `Tapi dua minggu jalan, burayaknya hilang tanpa jejak.`) opening on bare yard materials.
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`19–23` words / `~8.4–10.0 s` each at 1×) across 7 distinct triggers (mouthbrooding predation, excessive pump jet, midday sun heat & fungus, Day-4 larval overflow washout, heavy rain overflow, Day-7 powdered-feed water clouding, Week-3 uneven growth & chasing), with `"Tapi"` strictly once in `s01` and varied natural transitions (`Induk nila mengeram di mulut`, `Masalahnya`, `Pas siang terik`, `Hari keempat`, `Begitu hujan deras turun`, `Hari ketujuh`, `Masuk minggu ketiga`).
  - `[pass]` `same-system`: Same backyard corner visibly accumulates the tarp broodstock pen, 3-cone wooden tumbler rack with ball valves & sponge diffusers, bamboo-paranet canopy, screened white larval tray, sloped clear rain sheet + screened overflow pipe, bubbling sponge filter, and paired graded nursery tub through `s11`.
  - `[pass]` `final-job`: `s09` shows the finished hatchery holding steady through midday sun and a rain shower before monetization.
  - `[pass]` `income-scene`: `s10` packs `1.000 ekor` counted `3–5 cm` fingerlings into 2 clear oxygen bags beside the finished hatchery with world-anchored paper price tag (`1.000 ekor × Rp200 ≈ Rp200.000`, `estimasi pengepul · Des 2026`, sourced in `SOURCES.md` C9), zero profit/payback claims.
  - `[pass]` `event-map`: 17 meaningful events (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming `"corong tetas bibit nila sendiri, lengkap dengan bak pembesarannya"` + next-build question with exact consecutive `"bikin di halaman"`, zero intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After Diagonal Split `exports/thumbnail.png` with zero in-video end card.


## Storyboard, audio, verification & delivery record

### Visual storyboard (`video/STORYBOARD.md` & `video/boards/storyboard.png`)

- **Art engine & modular composition:** Built deterministic Visual v6 Canvas 2D diorama engine (`video/assets/episode-art.js`) with modular sub-compositions `compositions/s01.html`–`s11.html` + `captions.html`, `video/index.html`, and standalone T1 Before/After `video/thumbnail.html` → `exports/thumbnail.png` (`BOTOL BEKAS` / `TETASKAN NILA!`, 4 words, inside 1:1 crop).
- **Storyboard artifacts:** Captured 11 hero stills, 36 change-over-time poses, `video/boards/storyboard.html`, and `video/boards/storyboard.png` (`1640 × 5977`, 47/47 images intact, 0 broken).
- **Storyboard lint & gate:** `storyboard_lint.py --strict` passed (`0` errors/warnings, `max_push_streak: 1`); `episode_qa.py --stage storyboard` **`passed`** (`disclose: []`, `video/verification/quality-gate-storyboard.json`).

### Narration, alignment & sound design

- **Narration take:** Single continuous take synthesized via Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `narration-0d0c8d6fefdeba056205.mp3`, `97.515 s`), verified natively by ear (`listening: agent`: crisp Indonesian pronunciation, zero leaked tags, zero clipped syllables).
- **Forced alignment:** Aligned on Google Colab T4 GPU (`colab_runner.py align`, `ctc_wav2vec2_forced`, 230/230 exact words; `asr_verification.overridden = true` documented because faster-whisper dropped chunk 0–41 and normalized `200 ribu`, while Wav2Vec2 CTC + native listening verified all 230 spoken words).
- **Acoustic placement:** Placed via `audio_boundaries.place()` (`pre_roll: 0.10 s`, interior pauses `[0.20, 0.25, 0.20, 0.25, 0.20, 0.25, 0.20, 0.25, 0.20, 2.30]`, normalized once post-splice to `-14.2 LUFS / -2.0 dBTP` in `narration-placed.wav`). Exact 1× duration = **`103.042 s`** (`2,473` frames @ `24 fps`) → **`82.433 s`** delivered at `1.25×` (`30 fps`), with `s10` total chip hold **`3.08 s >= 3.0 s`**.
- **Sound design (`bgm: none`):** 46 frame-aligned organic SFX cues from the board CC0/Pixabay kit + locally sculpted bird-free `dusk-air.mp3`, verified on both `proof.mp4` and the 1× `master-24fps.mp4` (`audio_boundaries.py`: `10/10` boundaries `-200.0 dBFS`; `sound_design.py`: `46/46` cues matched within `0.02 ms`, `median_vocal_band_snr_db: 32.43 dB`, `0.0 s` severe masking).

### Independent film jury & quality gates

- **Independent Film Jury (4 fresh-context rounds):**
  - Round 1 (`c7dc7c9c-9ef6-408b-9cd3-d27bf885d90c`): `HOLD FOR REVISION` — fixed all 6 P0 & 6 P1 items.
  - Round 2 (`7a6327f6-48f1-4e2c-9bdc-752a30c8fbc6`): `HOLD FOR REVISION` — fixed all 8 P0 & 4 P1 items (`s11` `focusBottomY` & grounded keeper, valid `dom-lint.json`, strict per-scene caption end clearing, `s02` bowl layering & 0.28s match-wipe, `s03` manifold T-collars & valve IK, `s04`/`s06` roof rain exclusion, `s07` rack legs & canopy).
  - Round 3 (`17bd62e7-38b7-465d-ba4a-d662f608aef1`): `HOLD FOR REVISION` — fixed all 3 P0 & 5 P1 visual items (`timing.json` scene `end` keys, `s10` knee-brace iron-bolted onto bamboo canopy post + hand resting on bench before Bag #2 arrives, `s10→s11` warm dusk-air bridge eliminating vacuum, `s04` facing-left guide pole, `s06` smooth walk, `s07` detailed PET bottle cones, evenly spaced front-center bottle overflow spouts).
  - **Round 4 (`cdc58758-72c2-4293-a5e8-ff8fad85ec8a`):** **`PASS FOR DELIVERY`** — `19/19` judged rules passed, `0` P0 blockers, all 7 harsh rubric dimensions `8.0–8.5/10` (`style_fidelity: 8.5`, `concept_wow: 8.5`, `motion_craft: 8.0`, `design_typography: 8.5`, `finish_texture: 8.0`, `sound_sync: 8.5`, `technical: 8.5`; floor `>= 7.5`), native listening verified (`video/REVIEW.md`).
- **Quality gate receipts (all `passed`, `disclose: []`):**
  - `script`: `passed` (`verification/quality-gate-script.json`)
  - `storyboard`: `passed` (`video/verification/quality-gate-storyboard.json`)
  - `verification` (with `--dom-lint`, `composition_sha256: 8db7cb2d6584902c5242d56e815abde0789c671d443b941157bd4d415b1a9853`): `passed` (`video/verification/quality-gate-verification.json`, `dom-lint.json` `0` G5 fails / `0` readcheck fails)
  - `export` (`exports/corong-tetas-bibit-nila.mp4`, `1080×1920 @ 30 fps`, `2,473` frames, `82.433 s`, `-14.04 LUFS / -2.97 dBTP`): `passed` (`video/verification/quality-gate-export.json`)
  - `package` (`CONTENT_PACKAGE.md`, recommended title `100/100`, 3/3 Search Queries `100%`, 4-word cover non-duplicate): `passed` (`video/verification/quality-gate-package.json`)
- **Colab compute hygiene:** `colab_runner.py down` verified `0` active assignments (`Usage rate: 0.00/hr`) immediately after the 1× `--quality delivery` render.

### Google Drive upload (`drive_upload`)

- **Status:** `complete` (`status: ok`, synced via `gdrive.py sync corong-tetas-bibit-nila`, Doppler auth)
- **Folder URL:** https://drive.google.com/drive/folders/1u7MSxDxbAZ8_WfML6XeVo7fyv-2Ku2fT
- **Folder ID:** `1u7MSxDxbAZ8_WfML6XeVo7fyv-2Ku2fT`
- **Remote path:** `budidaya-di-halaman/corong-tetas-bibit-nila`
- **Synced at:** `2026-12-06T22:29:51Z`
- **Synced files (4/4 uploaded, MD5 verified):**
  - `corong-tetas-bibit-nila.mp4` (`43,592,599 bytes`, MD5 `25f3a83ce7cfe9ceb464a635a4a3e3db`, `uploaded`)
  - `corong-tetas-bibit-nila.srt` (`2,788 bytes`, MD5 `b4765c865594b2136bfbe222f456300f`, `uploaded`)
  - `thumbnail.png` (`405,253 bytes`, MD5 `14c7598802f7266ca13780fbe1cbb99d`, `uploaded`)
  - `CONTENT_PACKAGE.md` (`6,385 bytes`, MD5 `ea0b43380ae1cb3c53e1fdacf6f90c03`, `uploaded`)
- **Tracker DB:** `corong-tetas-bibit-nila` updated to `stage: drive_upload`, `status: complete` (claim auto-released).
- **Post-completion actions:** Git commit of the 9 narrow archive files + push + PR to `main`, followed by user-requested local cleanup of heavy gitignored transient production artifacts (`exports/*.mp4`, `exports/*.srt`, transient `video/` build/render/media/verification assets) while keeping all 9 Git-tracked archive files intact and `git status` clean.
