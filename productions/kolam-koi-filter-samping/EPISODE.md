# Bikin Kolam Koi Filter Tiga Ruang di Halaman

## Brief

- **Slug:** `kolam-koi-filter-samping`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Kolam Ikan Koi Filter Tiga Ruang di Halaman** (*Backyard ponds* pillar rotation).
- **Pillar rotation check:** Inspected all 42 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), `origin/main` (`topic_inventory.py`), and open GitHub PRs (`gh pr list --state open`: none open):
  - `apartemen-kepiting-bakau-halaman` → *Backyard ponds*
  - `bak-udang-red-cherry-halaman` → *Hatchery and stock*
  - `rak-cacing-tanah-halaman` → *Feed and harvest*
  - `tiang-panjat-vanili-halaman` → *Related backyard builds*
  - **Rotated pillar for this run:** ***Backyard ponds*** (restarting the 4-pillar cycle back on the board's core aquaculture anchor after completing Ponds → Hatchery → Feed → Related).
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman --check "koi"` returned **0** matches across all 42 `budidaya-di-halaman` Turso DB entries, 2 local untracked folders (`hujan-di-atas-ayah`, `remote-terlalu-aman`), `origin/main`, and open PRs (none). Zero episodes cover *Cyprinus rubrofuscus* (koi), brick-and-plaster fresh-cement alkali neutralization with *batang pisang* (*gedebog pisang*), 3-chamber side gravity filtration (mechanical brushes → biological core → pump waterfall), gravity bottom drain + flush valve, or waterline surface skimmers.
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit-to-shaded yard corner). Gross ornamental fish dealer estimate only (`estimasi pedagang koi · Mei 2026`); no profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU. Subtle natural delivery tags only (no theatrical `[whispering]`/`[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain/waterfall beds.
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

## Topic discovery shortlist (10 rotated *Backyard ponds* candidates)

Evaluated internally under `--topic=auto` after checking `insights.py brief --board budidaya-di-halaman` (27 tracked episodes across 76 posts; `Premature Build -> Turn` averages `3.69x` median multiple and `77.5%` 3s hold, with top outliers led by aspirational miniature backyard builds + crisp mechanical cutaways), Turso DB (`42` board episodes), and open PRs (`0`):

1. **Kolam Ikan Koi Filter Tiga Ruang di Halaman (`kolam-koi-filter-samping`) — [RECOMMENDED & SELECTED]**
   - *Brief:* Turn a bare yard corner into a plastered brick koi pond (*Cyprinus rubrofuscus*) with an attached 3-chamber gravity side filter—solving fresh cement alkali toxicity with banana-stem soaking (*batang pisang*), cloudy ammonia with a 3-chamber mechanical-biological-pump waterfall, dead-corner sludge with a gravity bottom drain & flush valve, floating leaves/oil with a surface skimmer, green-water sun algae with paranet shade, heavy rain overflow with a screened outlet, and startled jumping with a fine framed safety net to a counted 10-fish blue-bowl harvest.
2. **Kolam Ikan Wader Pari Arus Deras di Halaman**
   - *Brief:* Build a narrow concrete-block mini-river trough (*kolam arus deras*) for native Indonesian *wader pari* (*Rasbora*), adding a circulation spray bar, river gravel bed, mesh pump guard, shade, rain overflow, and bird net.
3. **Kolam Ikan Bawal Air Tawar Lapis Ganda di Halaman**
   - *Brief:* Build a backyard freshwater pomfret (*Colossoma macropomum*) pond solving sharp teeth that puncture folded tarpaulin liners via rigid walls, hanging aeration, shade, rain overflow, and grading.
4. **Kolam Ikan Betok / Papuyu Anti-Panjat di Halaman**
   - *Brief:* Build a backyard climbing perch (*Anabas testudineus*) pond stopping rain-night overland escapes with overhanging inward perimeter baffles, floating plant shade, screened overflow, and bottom sludge drain.
5. **Kolam Ikan Sidat Arus Sirkulasi di Halaman**
   - *Brief:* Build a shaded circulating freshwater eel (*Anguilla bicolor*) grow-out pond with bundled dark PVC shelters, floating paste-feed tray (*anco*), smooth inward escape rim, biofilter, and grading.
6. **Kolam Katak Lembu (*Bullfrog*) Dua Zona di Halaman**
   - *Brief:* Build an amphibious shallow-water and dry-island bullfrog pen with inward jump walls, moving-pellet feeding tray, shade roof, screened drain, and strict size grading.
7. **Kolam Ikan Baung Sungai Berarus di Halaman**
   - *Brief:* Build a dark-sheltered backyard river catfish (*Hemibagrus nemurus*) pond solving nocturnal stress, dissolved-oxygen drops, rain overflow, and bottom waste with submerged pipe hides and aerated circulation.
8. **Kolam Udang Galah (*Macrobrachium rosenbergii*) Shelter Bertingkat di Halaman**
   - *Brief:* Build a framed yard pond for blue-clawed giant freshwater prawns with suspended vertical net shelters reducing territorial fights, aeration, mineral buffer, shade, and selective cull harvesting. (Held back to avoid crustacean repetition shortly after mud crabs and red cherry shrimp.)
9. **Kolam Ikan Sepat Siam (*Trichopodus pectoralis*) Rawa Mini di Halaman**
   - *Brief:* Build a calm sunlit backyard pond for snakeskin gourami with floating vegetation, partial shade, screened rain overflow, measured feeding, and predator netting.
10. **Kolam Keong Sawah / Tutut (*Pila ampullacea*) Dasar Lumpur di Halaman**
    - *Brief:* Build a shallow leaf-fed backyard pond for edible apple snails with inward screen rim, aquatic plant shade, screened overflow, calcium supplementation, and purge-bucket harvest.

**Why Candidate #1 wins:** Restarts the 4-pillar rotation squarely in *Backyard ponds*, has **0** overlap across all 42 board episodes, carries massive Indonesian backyard-build aspiration (*kolam koi jernih di halaman*), introduces a completely fresh raised brick-and-plaster + 3-chamber waterfall architectural silhouette, and packs two vivid visual cutaway/cultural "aha!" beats (*batang pisang* alkali neutralization and the 3-chamber gravity filter + bottom drain + surface skimmer).

## Hook options & delegated selection

Drafted 5 hook candidates internally across Editorial v10's four-slot `premature-build-turn` pattern (`"Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}."`), scored via `script_lint.py`, and rotated opening verb + temporal connector away from recent episodes (`tiang-panjat-vanili-halaman`: `tancapkan`/`setelah itu`; `rak-cacing-tanah-halaman`: `susun`/`terus`; `bak-udang-red-cherry-halaman`: `siapkan`/`begitu`; `apartemen-kepiting-bakau-halaman`: `tumpuk`/`habis itu`; `kandang-puyuh-petelur-halaman`: `paku`/`lalu`). Top 3 distinct options surfaced:

1. **Option 1 — Fresh Cement Alkali Shock (`plester` / `kemudian`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `script_lint` panel `verdict: 77 STRONG` against board contract: `ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `SPECIFICITY 66`, `CURIOSITY 66`).
   - **`fails_when` check:** Passes — Frame 0 starts on raw stacked bricks in a bare yard corner (`0.25 s` plastering action), actions are concrete, Sentence 1 ends at word 19 (`~7.92 s <= 10.0 s`), and `"Tapi"` arrives at word 20 (`~8.33 s <= 12.0 s`).
   - **Working title + cover hypothesis:** Working title: *Bikin Kolam Koi Filter Tiga Ruang di Halaman* · Cover (`<= 4` words): `AIR JERNIH` / `FILTER TIGA RUANG` (T1 thumbnail: `BAK BATA MENTAH` / `KOLAM KOI JERNIH`).
   - **Spoken opening (25 words):**
     `"Kalo kamu plester bak bata di halaman, kemudian kamu isi air dan bibit koi, kamu sudah punya kolam koi. Tapi besok paginya, ikannya megap-megap lemas."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with raw stacked terracotta bricks and mortar bucket; at `t = 0.25 s`, the 2-bone IK keeper trowels wet gray cement plaster onto the wall, fills the basin, and releases bright starter koi, then dawn reveals cloudy alkali haze and gasping koi.
   - **On-screen line:** `AIR JERNIH` / `FILTER TIGA RUANG` (`78 px` Bricolage Grotesque 800 cover with yellow promise line) + `46 px` DM Sans 800 progressive captions.
   - **Angle & promise:** Hits the #1 real-world concrete-pond shock immediately and unlocks Indonesia's iconic *rendam batang pisang* neutralization cure before building the 3-chamber gravity filter.

2. **Option 2 — Cloudy Ammonia Fouling (`susun` / `lalu`)**
   - **Formula:** `premature-build-turn` (`script_lint` tied top standalone score `65 WORKABLE`).
   - **`fails_when` check:** Passes — bare bricks at Frame 0, concrete actions, 19-word S1 (`7.92 s`).
   - **Working title + cover hypothesis:** *Bikin Kolam Koi Filter Tiga Ruang di Halaman* · Cover: `FILTER TIGA RUANG`.
   - **Spoken opening (25 words):**
     `"Kalo kamu susun bata di sudut halaman, lalu kamu tuang air dan bibit koi, kamu sudah punya kolam koi. Tapi tiga hari jalan, airnya keruh bau busuk."`
   - **Frame 0 & on-screen:** Stacking brick walls in a bare corner → cloudy brown water by Day 3. (Strong filter opening, though skips the fresh-cement alkali cure that makes a masonry build distinct from tarp ponds.)

3. **Option 3 — Startled Koi Jumping Out (`cetak` / `terus`)**
   - **Formula:** `premature-build-turn` (`script_lint` `55 WORKABLE`).
   - **`fails_when` check:** Passes — bare mortar mold at Frame 0, 19-word S1 (`7.92 s`).
   - **Working title + cover hypothesis:** *Bikin Kolam Koi Anti Loncat di Halaman* · Cover: `KOLAM ANTI LONCAT`.
   - **Spoken opening (25 words):**
     `"Kalo kamu cetak bak semen di halaman, terus kamu isi air dan bibit koi, kamu sudah punya kolam koi. Tapi besok paginya, seekor koi loncat keluar."`
   - **Frame 0 & on-screen:** Concrete basin pouring → next morning a koi leaps out onto the ground. (High visceral shock, but better positioned as Round 7 once water chemistry and filtration are established.)

- **Selection (`hook_selection: auto`):** Selected **Option 1** (`plester` / `kemudian`, `Formula: premature-build-turn`) because it starts on the truest bare-brick masonry build (`t = 0.25 s`), rotates cleanly away from every recent episode's verb/connector, scores `77 STRONG` on the contract script gate with zero warnings, and immediately unlocks the culturally resonant *batang pisang* alkali cure before the hero 3-chamber side filter cutaway.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** (`disclose: []`, `warnings: []`, `verification/quality-gate-script.json` — `verdict: 77 STRONG`, weakest property `SPECIFICITY`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **231 spoken words** across 11 scenes (`s01–s11`: `25 + 20 + 21 + 20 + 20 + 20 + 20 + 20 + 17 + 25 + 23`). `episode_qa.py --budget 231 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` cache in this clean clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `~2.27 words/s` pace in `tiang-panjat-vanili-halaman` (`240` words = `105.69 s` raw), `231` words targets `~101.8 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~105.6 s` at 1×** (**`~84.5 s` delivered at `1.25×`**), centered cleanly inside `[90.0, 112.5] s` with headroom across `2.15–2.50 words/s`. Exact timings will be reconciled after single-take synthesis + forced alignment.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **19 words** (predicted `7.92 s <= 10.0 s`); `"Tapi"` arrives at word 20 (predicted `~8.33 s <= 12.0 s`), and `"Tapi"` appears **strictly once** across the entire script.
- **Selected hook's three parts & formula:** Recorded under Option 1 above (`Formula: premature-build-turn`, 25-word 4-slot run, Frame 0 raw bricks + `0.25 s` troweling motion, `78 px` Bricolage Grotesque 800 cover `AIR JERNIH` / `FILTER TIGA RUANG` + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 231 spoken words straight through without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard builder/keeper; every pronoun (`ikannya`, `Koinya`, `Airnya`, `Dasarnya`, `Permukaan airnya`, `alganya`, `di atasnya`, `pancuran`) resolves directly from the preceding spoken clause; every number (`tiga ruang`, `Sepuluh ekor`, `dua puluh senti`, `lima puluh ribu`, `lima ratus ribu`) is spelled out in natural spoken Indonesian; zero banned phrases or profit/payback claims.
- **Contract judged rules concerning the script (all pass):**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard corner with stacked dry red bricks (`t = 0.25 s` cement plastering motion), `78 px` cover `AIR JERNIH` / `FILTER TIGA RUANG`, and `46 px` progressive captions.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` communicate raw brick plastering, all 7 single-cause upgrades (alkali soak, 3-chamber filter, bottom drain, surface skimmer, paranet shade, rain overflow, jump net), stable check, blue-bowl harvest, and golden dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate across boundaries (`wide → macro cutaway → medium-wide cutaway → close low cutaway → close waterline → medium-wide → medium → close action → wide-track → medium → wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `subject-scale`: Pond basin, 3-chamber cutaway, bottom drain, skimmer, pergola, blue measuring bowl, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passed cleanly with single `"kamu"` POV and zero unresolved pronouns or abbreviations.
  - `[pass]` `build-first`: Exact 4-slot hook (`plester` / `kemudian` / `kolam koi` / `Tapi besok paginya, ikannya megap-megap lemas.`) starting on raw bricks in a bare yard corner.
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`20–21` words / `~8.8–9.2 s` each at 1×) across 7 distinct triggers (fresh cement alkali, cloudy ammonia bioload, dead-corner bottom sludge, floating leaves/oil film, midday sun green algae, heavy rain rim overflow, startled jumping), with `"Tapi"` only in `s01` and varied natural transitions (`Semen baru`, `Seminggu jalan`, `Lama-lama`, `Masalahnya`, `Pas tengah hari`, `Begitu hujan deras turun`, `Suatu pagi`).
  - `[pass]` `same-system`: Same backyard corner and starter brick-and-plaster basin visibly accumulate the 3-chamber side filter & waterfall, bottom drain & red flush valve, waterline skimmer, bamboo-paranet shade roof, screened rain overflow, and hinged safety net through `s11`.
  - `[pass]` `final-job`: `s09` explicitly proves the completed shaded, skimmed, filtered, netted koi pond coping across midday sun and passing rain before monetization.
  - `[pass]` `income-scene`: `s10` sorts `10 ekor` ~20 cm koi into a classic blue koi measuring bowl beside the finished pond with a world-anchored paper price tag (`10 ekor × Rp50.000 ≈ Rp500.000`, `estimasi pedagang koi · Mei 2026`, sourced to Agro Koi Farm 29 May 2026 `C9`), zero profit/payback promise.
  - `[pass]` `event-map`: 17 events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every finished feature enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming `"kolam koi jernih sendiri, lengkap dengan filter tiga ruang"` + next-build question containing consecutive `"bikin di halaman"`, zero intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays yellow (`#FFD44D`) + `@bikindihalaman.id` fades in; separate T1 Before/After Diagonal Split `exports/thumbnail.png` with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-06`) — slug claimed (`kolam-koi-filter-samping`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides).
- `research`: complete (`2026-12-06`) — [SOURCES.md](SOURCES.md) verified `C1–C9`.
- `script`: complete (`2026-12-06`, `episode_qa.py --stage script` **passed**, `disclose: []`, `warnings: []`) — [SCRIPT.md](SCRIPT.md) (`231` spoken words, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`; on-screen copy notes reconciled with visual-first storyboard).
- `storyboard`: complete (`2026-12-06`, `storyboard_lint.py --strict` **passed**, `episode_qa.py --stage storyboard` **passed**, `disclose: []`) — [STORYBOARD.md](video/STORYBOARD.md) & reconciled [storyboard.png](video/boards/storyboard.png) (`1640×8210`, `36/36` frames, `0` broken) + standalone T1 Before/After [thumbnail.png](exports/thumbnail.png) (`1080×1920`, `339,382 B`, `BATA MENTAH / KOLAM KOI!`).
- `audio`: complete (`2026-12-06`) — single-take Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`) synthesized (`100.258 s` raw), forced-aligned on Colab GPU (`ctc_wav2vec2_forced`, `231` exact words), placed on `10/10` acoustic quiet cuts (`105.500 s` at 1× = `2532` exact `24 fps` frames; `s10` total chip hold `3.188 s >= 3.0 s`, `s11` `"Selamat,"` enters `0.293 s` post-cut), paired with `54` frame-aligned organic board SFX cues (`bgm: none`).
- `verification`: complete (`2026-12-06`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`) — Round 1 Independent Film Jury (`c09a9ec3-435c-40ee-b454-e562a14bff3e`) returned `HOLD FOR REVISION` with 6 P0 blockers, 7 P1 items, and `s08`/`s02`/`s03`/`s10` `wow_upgrade`; all items were implemented and re-rendered in Round 2; Pass 2 Independent Film Jury returned **`APPROVE FOR DELIVERY RENDER`** (**19/19** judged rules `[pass]`, rubric **`8.0–9.0/10`** across all 7 dimensions vs. `7.5` floor; `dom_lint` `0` G5 / `0` readcheck fails; `npx hyperframes check --json` `ok: true` `0` errors; `audio_boundaries` `10/10`; `sound_design` `54/54` at `0.000 s` offset, `34.61 dB` median vocal SNR, `0.0 s` severe masking; `proof.mp4` `-13.87 LUFS / -1.44 dBTP`). Recorded in [REVIEW.md](video/REVIEW.md) (`composition_sha256: e5d4b8504e2b42998d4bcab284bbaf66aafb130b5f4847b72a59c10232dbf9a2`).
- `export`: complete (`2026-12-06`, `episode_qa.py --stage export` **passed**, `disclose: []`) — rendered `delivery`-quality `24 fps` 1× master (`audio_boundaries` `10/10`, `sound_design` `54/54`), retimed 1:1 frame-exact to **`1.25×` / `30 fps`** (`84.385 s`, `2531` frames, `1080×1920`, H.264 `yuv420p`, `34,243,455 B`, AAC `192 kbps` 48 kHz stereo, two-pass EBU R128 **`-14.01 LUFS` / `-1.64 dBTP`**, zero BGM, `0` empty frames, `0.0 s` static holds, `0.20 s` first motion) + `40`-cue `1.25×` sidecar `.srt`. Visually inspected (`delivered-sheet.jpg`) and natively listened (`delivered-audio.mp3`).
- `content_package`: complete (`2026-12-06`, `package_lint.py` `100/100`, `episode_qa.py --stage package` **passed**, `disclose: []`) — single shared Indonesian package written in [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) (Recommended title: `Filter 3 Ruang Ikan Koi di Halaman: Air Jernih 10 Ekor`, `54 chars`, paired cleanly against `BATA MENTAH / KOLAM KOI!`, 3-Query Search Test, `5` hashtags incl. `#bikindihalaman`, affiliate mode `off`).
- `drive_upload`: complete (`2026-12-06T20:09:52Z`, `gdrive.py sync kolam-koi-filter-samping` **`status: ok`**, `4/4` uploaded via Doppler).

## Google Drive delivery record

- **Remote path:** `budidaya-di-halaman/kolam-koi-filter-samping`
- **Folder ID:** `1-jIkGDed_39uy9Zgika01akDVfal3r6E`
- **Folder URL:** https://drive.google.com/drive/folders/1-jIkGDed_39uy9Zgika01akDVfal3r6E
- **Synced at:** `2026-12-06T20:09:52Z` (`uploaded: 4, updated: 0, skipped: 0`)
  - `kolam-koi-filter-samping-1.25x.mp4` (`34,243,455 B`, MD5 `fe466b84df71f0615de352aa8e924433`, ID `1MgsCMtFg9fsujWDmPNT6T9siWOZEx_xd`)
  - `kolam-koi-filter-samping-1.25x.srt` (`2,844 B`, MD5 `2037bf8080071120381ae54784298cbe`, ID `1GmNcos7FGmmxcBX1cva4GBbcmdKORc0R`)
  - `thumbnail.png` (`339,382 B`, MD5 `10ef0f96c06d0b706f20444d9c200b77`, ID `17ovlqPbvU4dEKVqUfD58UcCTZzPdnaO3`)
  - `CONTENT_PACKAGE.md` (`5,320 B`, MD5 `7ff81b9cbb9f94622737703b7a2413e7`, ID `1SbtqmacESK_KV5QMrh1eWpqUYqyhb_kp`)
- **Manual upload destinations:** Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), Facebook (`Bangun Di Halaman`).

## Preview, Colab & storage hygiene

- **Preview server:** None created during this run; verified via `npx hyperframes preview --status --json` → `not-running`.
- **Colab sessions:** Verified via `colab_runner.py status` → `local_state: {}`, `live_sessions: {}`, `Active assignments: 0`, `Usage rate: 0.00/hr`.
- **Post-completion storage cleanup:** Per user instruction (`cleanup artifak produksi agar storage tetap lega setelah selesai`), all heavy untracked transient production files (`exports/*.mp4`, `exports/*.srt`, `video/verification/`, `video/.media/`, `video/.hyperframes/`, `video/assets/`, `video/compositions/`, `video/boards/stills/`, `video/boards/poses/`, `video/boards/storyboard.html`, `video/*.json`, `video/*.py`, `video/index.html`, `video/AGENTS.md`, `video/CLAUDE.md`, `video/BRIEF.md`, `video/frame.md`) are purged after verified Google Drive sync and Git/PR handoff while preserving all 9 Git-tracked durable archive records.
- **Next action:** Ready for manual social publishing from Google Drive deliverables (`kolam-koi-filter-samping-1.25x.mp4`, `.srt`, `thumbnail.png`, and `CONTENT_PACKAGE.md`).
