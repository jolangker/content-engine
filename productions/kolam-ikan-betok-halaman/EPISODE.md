# Bikin Kolam Ikan Betok Anti-Panjat di Halaman

## Brief

- **Slug:** `kolam-ikan-betok-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --affiliate --automation`). Selected Recommended Candidate #1: **Kolam Ikan Betok / Papuyu Anti-Panjat di Halaman** (*Backyard ponds* pillar, Shopee affiliate topic-first mode anchored on 1 unexpectedly useful hero item: compact automatic 1/2-inch PVC mini float valve without electricity).
- **Pillar & insights alignment:** Checked all 55 `budidaya-di-halaman` rows in Turso (`topic_inventory.py --board budidaya-di-halaman`), 2 unrelated local untracked folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), `origin/main`, open GitHub PRs (`#99`, `#101`, `#103`, `#104`, `#105`), and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` achieves `3.15×` median multiple and `77.2%` 3 s hold; top outliers are high-curiosity iconic backyard builds with crisp mechanical cutaways like `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG).
- **Overlap check:** `0` matches for *ikan betok*, *papuyu*, *Anabas testudineus*, climbing-perch overland escape, or compact mechanical mini float valves across all 55 Turso DB board entries, local folders, `origin/main`, and open PRs.
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical backyard cultivation, addressed warmly as `"kamu"` (the sole builder/keeper at one consistent sunlit yard corner). Purely editorial inside the video: zero brand/store names, zero drawn logos, zero spoken affiliate CTA, and zero purchase prices mixed into the harvest valuation. Gross market-reference estimate only (`estimasi pasar Barabai · Apr 2025`, conservative lower bound `Rp80.000/kg` from ANTARA News Kalsel / Disdag HST `30 Apr 2025` range `Rp80.000–Rp100.000/kg`).
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH lighting/weather, 3-layer split cutaway pond housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-verified via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU. Subtle natural delivery tags only.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with frame-aligned foley and low-gain diegetic yard/rain beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
  - `instagram`: `@bikindihalaman.id`
  - `youtube`: `@bikindihalaman_id`
  - `facebook`: `Bangun Di Halaman`

## Affiliate snapshot (Shopee)

```text
affiliate_mode: active (topic-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e
affiliate_products:
  - id: mini-float-valve-pvc-half-inch
    name: Homeneeds Pelampung Kran Pelampung Toren Otomatis Bahan PVC 1/2 Inch SLT-328+SLT-329
    shopee_url: https://s.shopee.co.id/60Tn1RqkFf
    origin_url: https://shopee.co.id/product/395487799/27883605602
    portal_evidence: Homeneeds Official Shop (Shopee Mall), rating 4.88, 1000+ sales, 9.5% Xtra Commission (verified via authenticated affiliate.shopee.co.id CDP portal on 2026-12-08; sub_ids budidayaDiHalaman, kolamIkanBetokHalaman)
    functional_specs: Compact vertical cylindrical PVC automatic water-level float valve, 1/2-inch threaded inlet, zero-electricity buoyancy shutoff opening on low water and closing cleanly at mounted waterline
    visual_notes: Compact vertical cylindrical valve (no long metal ball arm) with fluted royal-blue lower float barrel, white domed PVC upper housing and 1/2-inch threaded inlet neck, and bright red-orange rubber sealing ring visible inside inlet (no brand logo drawn on screen)
    role: hero
```

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + cleanup heavy transient production artifacts after completion
```

## Topic discovery shortlist (10 zero-overlap affiliate candidates)

Evaluated under `--topic=auto --affiliate --automation` (each candidate paired with 1 unexpectedly useful hero product and Shopee Indonesia search keywords; presented when the initial run hit a temporary CDP timeout and resumed once CDP was restored):

1. **Kolam Ikan Betok / Papuyu Anti-Panjat di Halaman (`kolam-ikan-betok-halaman`) — [RECOMMENDED & SELECTED]** (*Backyard ponds*) — Hero: Mini Float Valve / Keran Pelampung Air Otomatis 1/2 Inch tanpa listrik (`https://s.shopee.co.id/60Tn1RqkFf`).
2. **Tabulampot Lemon California & Perbanyakan Cangkok di Halaman** (*Related backyard builds*) — Hero: Bola Cangkok Akar Transparan (*Air Layering Propagation Ball*).
3. **Kandang Penangkaran Burung Kenari Mini di Halaman** (*Hatchery and stock*) — Hero: Dispenser Pakan Burung Akrilik Anti-Tumpah (Pemisah Kulit Biji).
4. **Bak Pemijahan & Pendederan Ikan Platy / Molly di Halaman** (*Hatchery and stock*) — Hero: Breeding Box Akrilik Sekat V-Slot Pemisah Burayak Otomatis.
5. **Kolam Ikan Wader / Uceng Arus Mengalir di Halaman** (*Backyard ponds*) — Hero: Mini Wave Maker / Pompa Pembuat Arus Mini.
6. **Kebun Buah Tin (Ara / *Ficus carica*) Planterbag di Halaman** (*Related backyard builds*) — Hero: Soil Moisture & pH Meter 3-in-1 Analog Tanpa Baterai.
7. **Kumbung Mini Jamur Merang Rak Jerami di Halaman** (*Related backyard builds*) — Hero: Nozzle Mist Sprayer Kuningan 0.3mm Pengkabut Mikro.
8. **Boks Komposter Bokashi & Pupuk Cair Dapur di Halaman** (*Feed and harvest*) — Hero: Termometer Kompos Batang Panjang Stainless.
9. **Bak Kultur Spirulina Air Tawar Mini di Halaman** (*Feed and harvest*) — Hero: Pompa Aerator AC/DC Otomatis Backup Baterai.
10. **Bedengan Asparagus Hijau Multi-Panen di Halaman** (*Related backyard builds*) — Hero: Kepala Dripper Irigasi Tetes Adjustable 8-Lubang.

## Hook options & delegated selection

Drafted 5 Editorial v10 4-slot candidates internally (`premature-build-turn`) rotating opening verbs and connectors away from recent episodes (`para-para-anggur-halaman`: `rakit`/`terus`; `rak-talang-stroberi-halaman`: `susun`; `corong-tetas-bibit-nila`: `bentangkan`/`kemudian`), and scored with `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Bamboo Frame Stakes & Overnight Grass-Crawling Escape (`pancang` / `habis itu`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer)
   - **`fails_when` check:** Passes — Frame 0 shows bare yard terracotta clay, stacked raw bamboo stakes, and folded tarp (`0.25 s` stake driving); Sentence 1 = `18` words (`7.50 s <= 10.0 s`); `"Tapi"` hits at word `19` (`7.50 s <= 12.0 s`); climbing-anatomy cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *Bikin Kolam Ikan Betok Anti-Panjat di Halaman* · Opening cover (`<= 4` words, zero word duplication with spoken hook): `IKAN PAPUYU` / `PANEN 5 KG!` · T1 thumbnail: `POJOK KOSONG` / `KOLAM BETOK!`.
   - **Spoken opening (29 words; S1 = 18 words):**
     `"Kalo kamu pancang rangka bambu, habis itu kamu bentangkan terpal dan tebar betok, kamu sudah punya kolam betok. Tapi besok paginya, setengah ikannya malah hilang merayap di rumput."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with raw bamboo poles and folded liner; at `t = 0.25 s`, 2-bone IK keeper drives corner stakes into the soil, lays tarp, fills water, releases olive betok, then misty dawn shows half the fish gone and wet betok wiggling across backyard grass.
   - **On-screen line:** `IKAN PAPUYU` / `PANEN 5 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 5 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Erect Bamboo Frame & Dawn Grass-Stranded Betok (`tegakkan` / `lalu`)**
   - **Formula:** `premature-build-turn` (standalone `script_lint.py`: `72 STRONG`)
   - **Spoken opening (28 words; S1 = 17 words):**
     `"Kalo kamu tegakkan bingkai bambu, lalu kamu alasi terpal dan masukkan betok, kamu sudah punya kolam betok. Tapi subuh hari, belasan ikannya malah tergeletak di rumput halaman."`
   - **Assessment:** Crisp S1, but `"tergeletak"` feels static compared to the active visual hook of `"hilang merayap di rumput"` and `"lalu"` repeats recent episode connectors.

3. **Option 3 — Tie Bamboo Tarp Box & Rainy-Night Land Crawl (`ikat` / `setelah itu`)**
   - **Formula:** `premature-build-turn` (standalone `script_lint.py`: `68 WORKABLE`)
   - **Spoken opening (29 words; S1 = 18 words):**
     `"Kalo kamu ikat bambu jadi bak terpal, setelah itu kamu tebar bibit betok, kamu sudah punya kolam betok. Tapi kena gerimis malam, ikannya malah kabur berjalan di tanah basah."`
   - **Assessment:** Strong overland-crawl visual, but introduces rain prematurely in `s01` instead of letting Round 4 (`s05`) own the heavy-rain overflow surge cleanly.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`pancang` / `habis itu`, `Formula: premature-build-turn`) for its kinetic stake-driving Frame 0, high stakes (`setengah ikannya malah hilang merayap di rumput`), clean verb/connector rotation, zero rain overlap with `s05`, and direct causal launch into `s02`'s inward anti-climb rim lip and `s03`'s automatic mini float valve.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Story Loop telemetry:** `rehook_count: 2` (`s06`, `s07`), `head_fake_scenes: ["s07"]`, `max_flat_interior_run: 4`, `novelty_signals: {contrast: true, urgency_clock: true, concrete_proof: true}`. Opening loop (`s01` climbing escape) chains through 7 distinct problem–improvement rounds (`s02–s08`) with mid-script tension turns (`Masalahnya masuk bulan kedua…`, `Ternyata bulan ketiga, ukurannya malah belang…`) and explicit payoff closure (`s09–s11`).
- **Spoken word count & budget:** **238 words** counted by `episode_qa.py --stage script` across 11 scenes (`s01–s11`). `episode_qa.py --budget 233 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `~2.27–2.39 words/s` rate on this board, `238` words predicts `~99.6–104.8 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~103.4–108.6 s` at 1×** (`~82.7–86.9 s` delivered at `1.25×`, centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` lands at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** in the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 28/29-word 4-slot spoken run, Frame 0 bare yard corner + raw bamboo stakes with `0.25 s` stake driving, complementary 4-word cover `IKAN PAPUYU` / `PANEN 5 KG!`).
- **Cold-read & POV continuity check:** Read all 238 spoken words straight through without headings or visual cues. Every `"kamu"` resolves cleanly to the sole backyard builder/keeper; every pronoun (`ikannya`, `Air turun`, `Airnya`, `ukurannya`, `yang besar`, `yang kecil`, `atasnya`, `Kolamnya`, `panen pertama ini`) resolves directly from its preceding noun; all 8 build/fix opening verbs are unique (`pancang`, `lipat`, `pasang`, `rentangkan`, `sambung`, `tambahkan`, `sortir`, `tutup`); every spoken number (`setengah`, `lima`, `delapan puluh ribu`, `empat ratus ribu`) is written naturally for Indonesian TTS; zero brand/store names, zero spoken affiliate CTA, zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare backyard soil & raw bamboo stakes (`0.25 s` stake driving) under `78 px` cover `IKAN PAPUYU` / `PANEN 5 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` depict frame staking, inward anti-climb lip, blue-and-white automatic mini float valve, paranet dappled shade, screened overflow, bottom sludge drain to planter, scoop sorting + divider, hinged waring lid, stable proof, 5 kg weigh-in, and golden-dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct visible actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales and camera moves alternate across boundaries (max same-shot run `<= 2`).
  - `[pass]` `subject-scale`: Framed pond, macro inward-lip & float-valve cutaways, hanging scale, and price tag span `>= 40%` (`65–85%` in macro cutaways) clear above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact Editorial v10 4-slot hook (`pancang` / `habis itu` / `kolam betok` / `Tapi besok paginya, setengah ikannya malah hilang merayap di rumput.`).
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`s02–s08`, `19–21` words / `~8.0–9.2 s` each) with varied transitions (`Betok bisa…`, `Seminggu kemarau`, `Pas tengah hari`, `Begitu hujan deras turun`, `Masalahnya masuk bulan kedua`, `Ternyata bulan ketiga`, `Suatu pagi`) and zero repeated `"Tapi"`.
  - `[pass]` `same-system`: Same backyard corner bamboo tarp pond accumulates all 7 upgrades visibly through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete pond coping across dry sun and heavy rain before monetization.
  - `[pass]` `income-scene`: `s10` weighs conservative `5 kg` first harvest (`5 kg × Rp80.000 ≈ Rp400.000`, `estimasi pasar Barabai · Apr 2025`, zero profit promise, zero product purchase price).
  - `[pass]` `event-map`: 17 mapped events (1 hook + 7 problems + 7 fixes + 1 stable check + 1 weigh-in/monetization + closing); every component enters on screen.
  - `[pass]` `closing-lines`: Zero channel intro; `s11` congratulates the built anti-climb betok pond and asks the next-build question containing consecutive `"bikin di halaman"`, with zero follow or affiliate CTA.

## Storyboard verification (agent-verified under active automation)

- **Plan:** [video/STORYBOARD.md](video/STORYBOARD.md) — 11 frames (`102.00 s` estimated 1× before audio reconciliation), 17 mapped events, alternating shot scales (`max_same_shot_run <= 2`, `max_push_streak: 1 < 3`), `storyboard_lint.py --strict` passed (`0` errors, `0` warnings).
- **Styled stills & poses:**
  - [video/boards/stills/](video/boards/stills/) — 11 styled `1080 × 1920` Visual v6 stills captured directly from mounted compositions.
  - [video/boards/poses/](video/boards/poses/) — 25 progression poses (`hook-0.00s.png`, `hook-0.80s.png`, `hook-3.20s.png`, plus `01-a-start.png`..`11-b-end.png`).
  - [video/boards/storyboard.html](video/boards/storyboard.html) & [video/boards/storyboard.png](video/boards/storyboard.png) (`36/36` images loaded, `Bricolage Grotesque` & `DM Sans` loaded, `0` broken, `height: 4732 px`). Inspected `storyboard.png`, `stills/03.png`, `stills/10.png`, `poses/hook-0.00s.png`, and `exports/thumbnail.png` directly; caught and fixed `bkSpring` 3-argument signature restoring `s10` brass scale needle & woven harvest basket, relocated `s10` keeper to right of scale for zero tag overlap, grounded Frame 0 bamboo/tarp on lawn turf, and removed Frame 0 phantom contact shadow.
- **Gate verdict:** `episode_qa.py --stage storyboard` **passed** (`video/verification/quality-gate-storyboard.json`, `disclose: []`).

## Audio, alignment & sound design (`audio: complete`)

- **Voiceover synthesis:** Single-take Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`) via `narration.py`: `100.859 s` raw take (`237` words), natively listened end-to-end by the agent confirming zero leaked delivery tags, clean Indonesian pronunciation (`delapan puluh ribu`, `empat ratus ribu`, `bikin di halaman?`), and zero clipped edges.
- **Forced alignment & quiet scene seams:** Aligned on Colab T4 GPU (`colab_runner.py align` -> `align_narration.py`, `ctc_wav2vec2_forced`, `237` words, `similarity: 0.9442`, `tags_spoken: []`, `clipped: []`; two Whisper digit-before-`"ribu"` formatting flags on `80 ribu` / `400 ribu` verified against native listening and annotated `overridden: true`). Placed and normalized on an exact 30 fps frame clock (`109.833 s` 1× -> `87.867 s` at `1.25×`) with `10/10` acoustic scene boundaries verified `<= -45 dBFS`.
- **Sound design:** 45 word-locked organic board SFX cues across 15 assets from `boards/budidaya-di-halaman/assets/sfx/` (`BGM: none` per board contract). Following Pass 1 review, `sfx-s05-outflow` (`46.210 s`), `sfx-s10-tag` (`89.981 s`), and `sfx-s07-div` (`pvc-snap`, `64.129 s`) were refined to strict chronological sync. Verified on both Pass 2 `proof.mp4` and 1× `master-24fps.mp4`: `45/45` cues passed (`offset_s ≈ 0.0`, `median_vocal_band_snr_db: 32.61 dB`, `min_vocal_band_snr_db: 3.13 dB`, `longest_severe_masking_s: 0.0 s`, zero BGM).

## Verification & independent film review (`verification: complete`)

- **Pass 1 -> Pass 2 overhaul & `wow_upgrade`:** Independent fresh-context jury reviewer (`research` subagent, `conversation://1c248a78-1c47-41b5-9eb8-990a8a3c5ca4`) rejected Pass 1 (`4.5–6.2/10`, 10 P0 + 6 P1 findings). Pass 2 executed a complete craft overhaul: lifted the pond and terracotta chili planter pot onto a grounded 2.5D backyard terrace plinth (`seam = 548`, eliminating the empty lower dirt void), added procedural cut-paper grain and multi-blade grass, implemented exact `v6ApplyPlane` macro framing (`bkCamX` / `bkEvalCamera`, `2.0–2.4×` true 3-layer split cutaways with `120+ px` clearance above `y = 1380` captions), restored articulated 2-bone IK keeper/arm installation choreography across `s01–s08` and `s10`, delivered the two-part `wow_upgrade` (`s03` hero mini float valve mechanical refill/shutoff cutaway + `s08` muddy rim paw prints, hinged dark cross-hatched waring lid, and startled cat spring-flex bounce), synced live storm clouds/rain/overflow discharge in `s09`, kept the blooming chili pot intact in `s10` + 5 kg harvest basket in `s11`, aligned opening cover copy to 4-word `KOLAM BETOK / PANEN 5 KG!`, refreshed `exports/thumbnail.png` so the hero float valve shines on `HASIL`, and eliminated all trailing 1-word caption orphans, `s10 -> s11` caption bleed, and the closing `"bikin di halaman?"` split.
- **Pass 2 independent verdict ([video/REVIEW.md](video/REVIEW.md)):** **PASS — CLEARED FOR DELIVERY RENDER** (`19/19` judged rules `[pass]`, `0` open P0, `7/7` jury rubric dimensions above `7.5/10` floor: `style_fidelity 8.2`, `concept_wow 8.4`, `motion_craft 8.0`, `design_typography 8.1`, `finish_texture 7.8`, `sound_sync 8.3`, `technical 8.4`, mean `8.17/10`; `weakest_shot`: `s04`).
- **Automated checks & gate:**
  - `episode_qa.py --stage storyboard` (re-verified post-Pass 2 on `109.83 s` reconciled plan): **`passed`** (`disclose: []`, `36/36` storyboard images loaded).
  - `dom_lint.py` (`step 0.25 s`, `composition_sha256: 37968ee9bed58661bb026b56f862e302f926d347911bdcb6bb5134d6bd6cf38b`): **`passed`** (`0` G5 fails, `0` G5 warnings, `0` readcheck fails).
  - `episode_qa.py --stage verification`: **`passed`** (`video/verification/quality-gate-verification.json`, `disclose: []`).
  - Native listening verified on Pass 2 `proof-mix.mp3` (`listening: agent`).

## Preview lifecycle & delivery export (`export: complete`)

- **Preview server:** Started managed HyperFrames background preview (`pid: 1077956`, `port: 3002`, `serverUrl: http://127.0.0.1:3002`, `created-by-run: true`) across final delivery render and export verification, then stopped and verified `"state": "not-running"` via `npx -y hyperframes preview --status --json`.
- **Delivery render & retime:** Rendered 1× `24 fps` CRF 16 production master (`59.6 MB`, `2,636` frames) on Google Colab T4 GPU (`ce-gpu`), verified `audio_boundaries.py` (`10/10` passed) and `sound_design.py` (`45/45` passed) on the 1× master, retimed locally via `retime_export.py` (`setpts=PTS/1.25,fps=30` + pitch-kept `atempo=1.25` two-pass `-14.0 LUFS` loudnorm), and terminated the warm Colab session (`colab_runner.py down`, `unassigned_orphans: []`).
- **Delivered files:**
  - Video: `exports/kolam-ikan-betok-halaman.mp4` (`87.867 s`, `1080×1920 @ 30 fps`, H.264 + AAC 48 kHz stereo, `32,992,989 bytes`, `sha256: 6202b12af411ec0ab9c95341cad04fc55148845aee2c205df8200f1e044b2746`).
  - Sidecar subtitles: `exports/kolam-ikan-betok-halaman.srt` (`51` cues scaled `1/1.25`).
  - Cover thumbnail: [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, `558,839 bytes`, T1 Before/After diagonal split).
- **Export gate & inspection:** `episode_qa.py --stage export` **`passed`** (`disclose: []`, integrated loudness `-14.03 LUFS`, true peak `-2.76 dBTP`, hook motion `0.2 s`, `0.0 s` longest static across all 11 scenes, `0` empty frames, `0.0 s` end-hold). Agent inspected `delivered-sheet.png` and listened natively end-to-end to `delivered-mix.mp3`.

## Content packaging (`content_package: complete`)

- **Package:** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) — shared copy unchanged across Instagram (`@bikindihalaman.id`), YouTube Shorts (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`). Recommended title (`57 chars`): `7 Perbaikan Kolam Papuyu Anti-Panjat + Pelampung Otomatis`, paired with `POJOK KOSONG / KOLAM BETOK!` cover, 1,598-char shared caption, 5 hashtags (`#bikindihalaman` included, zero affiliate hashtags), verified Shopee hero product link (`https://s.shopee.co.id/60Tn1RqkFf`, zero rupiah prices), plain Shopee affiliate disclosure, copy-ready Pinned Comment, 14 keywords, and 3 Target Search Queries.
- **Validation:** `affiliate.py check-package` **`ok`** (`0` errors, `0` warnings); `episode_qa.py --stage package` **`passed`** (`disclose: []`).

## Google Drive deliverables upload (`drive_upload: complete`)

- **Command:** `python3 .agents/skills/shortform-production/scripts/gdrive.py sync kolam-ikan-betok-halaman` (blocking, `env_source: doppler`)
- **Remote path:** `budidaya-di-halaman/kolam-ikan-betok-halaman`
- **Folder ID:** `1UVu6w3tYGirhhRELx8erEbjBQd0MOuMs`
- **Folder URL:** `https://drive.google.com/drive/folders/1UVu6w3tYGirhhRELx8erEbjBQd0MOuMs`
- **Synced at:** `2026-12-09T00:30:26Z` (`uploaded: 4`, `updated: 0`, `skipped: 0`)
- **Synced deliverables:**
  - `kolam-ikan-betok-halaman.mp4` (`32,992,989 bytes`, MD5 `d92d4fb7a852f447f7c8826d54c58371`, file ID `1hFfJTscHwNH5znyvLJ2D85RdTKyyW46k`)
  - `kolam-ikan-betok-halaman.srt` (`3,292 bytes`, MD5 `324d49312dc76439ce62a7d58c0222cc`, file ID `1QTsQCB3jS_tLoZIIOG0peO8FvCw64QZg`)
  - `thumbnail.png` (`558,839 bytes`, MD5 `7aca9743770e72578c2da5ca5f6d155f`, file ID `1k8HSp19TnIvW22wF5lCyZZZwTv-0u6yx`)
  - `CONTENT_PACKAGE.md` (`5,425 bytes`, MD5 `7650ecc12f96fc88e970110e711008a3`, file ID `1MLIk0MaGUOnkyJ12BH0yWZQeR92gG15C`)

## Post-completion handoff & storage cleanup

- **Next action:** Complete Turso final status (`drive_upload: complete`), commit the 9 Git-archive records on branch `jolangker/auto-budidaya-di-halaman-run-20-20261208T1800`, push and open a PR to `main`, then remove heavy local gitignored/transient build artifacts (`exports/*.mp4`, `exports/*.srt`, `video/.media/`, `video/verification/`, `video/boards/stills/`, `video/boards/poses/`, `video/assets/`, `video/compositions/`, temporary scripts & `/tmp` thumbnails) while preserving all 9 Git-tracked archive files intact.

## Revision 14 Packaging & Thumbnail Refresh (`2026-12-09`)

- **Scope:** Updated standalone thumbnail (`exports/thumbnail.png`), `CONTENT_PACKAGE.md`, and packaging/thumbnail rules in `CONTRACT.json` to board `budidaya-di-halaman` Revision 14 (`editorial v12 / visual v7`); existing delivered `v1` video `.mp4` and `.srt` remain untouched.
- **Thumbnail D (Visual v7 — X-Ray Secret Spotlight):** Full-width bright sunlit 2.5D anti-climb betok pond cutaway inside `1:1` safe crop, headline **`KOLAM BETOK` / `TANPA LISTRIK!`** (`#FFF9E8` / `#FFD44D`), dashed yellow spotlight ring + curved arrow + `KATUP INI!` pill locking onto the compact white-and-royal-blue 1/2-inch automatic mini float valve at the safe waterline (`1080 × 1920`, `755,279` B, MD5 `a62403a07c605309b6bb16d9f523ee93`, SHA-256 `e2a7490e4e7a7be2254c10c5b499f96bf1734abbce9f5c6e1fb40a97a2da801a`).
- **Content package (T-1 CAPSLOCK + D-3 Relatable Pain):** Recommended title `IKAN PAPUYU MERAYAP KABUR? CEGAH PAKAI BIBIR & PELAMPUNG!` (`57` chars, `100/100`, `0%` cover overlap, `3/3` Search Test queries passed), D-3 caption with verified Shopee affiliate link (`https://s.shopee.co.id/60Tn1RqkFf`), and quick-spec + affiliate `Pinned Comment`.
- **Verification:** `episode_qa.py --stage package` **`passed`** (`disclose: []`, `warnings: []`) and `affiliate.py check-package` **`ok`** (`0` errors, `0` warnings).
- **Google Drive in-place re-sync (`2026-12-09T02:32:43Z`, `status: ok`, `updated: 2`):**
  - Folder: https://drive.google.com/drive/folders/1UVu6w3tYGirhhRELx8erEbjBQd0MOuMs (`remote_path: budidaya-di-halaman/kolam-ikan-betok-halaman`)
  - `thumbnail.png` (`755,279` B, MD5 `a62403a07c605309b6bb16d9f523ee93`, `file_id: 1k8HSp19TnIvW22wF5lCyZZZwTv-0u6yx`, `updated`)
  - `CONTENT_PACKAGE.md` (`7,455` B, MD5 `ea647a7ab85f1ee40678de6375e31b33`, `file_id: 1MLIk0MaGUOnkyJ12BH0yWZQeR92gG15C`, `updated`)
