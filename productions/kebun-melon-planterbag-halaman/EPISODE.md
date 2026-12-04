# Bikin Kebun Melon Planter Bag di Halaman

## Brief

- **Slug:** `kebun-melon-planterbag-halaman`
- **Pillar (rotated):** **Related backyard builds** — rotated after auditing all 25 `budidaya-di-halaman` rows in `TRACKER.json` plus open PR #57 (`rak-cacing-sutra-halaman`, *Feed and harvest*) and open PR #58 (`bak-ternak-guppy-halaman`, *Hatchery and stock*). Across the latest 4 episodes (`lubang-kompos-biopori-halaman` [*Related backyard builds*], `kolam-lobster-di-halaman` [*Backyard ponds*], PR #57 `rak-cacing-sutra-halaman` [*Feed and harvest*], PR #58 `bak-ternak-guppy-halaman` [*Hatchery and stock*]), **Related backyard builds** has the longest gap (3 episodes ago), making it the exact next pillar in the 4-pillar cycle.
- **Topic & source material:** Backyard trellised planter-bag melon garden (*Cucumis melo* L., netted single-fruiting system) built from a bare yard corner using 6 × 35 L planter bags with loose organic media, evolving through **7 single-cause problem–improvement rounds** (vertical bamboo trellis & vine ties, arched clear UV plastic rain roof against downy mildew, morning side-shoot pruning *wiwil*, 7–9 AM manual hand-pollination, overhead fruit-sling cords against stem bending/snapping, breathable *brongsong* fruit wraps + attractant bottle trap against *Bactrocera* fruit flies, and rice-husk mulch + steady root watering against fruit cracking) to a stable working system, Day-70 weighed 10 kg gross farm-gate estimate, and golden-dusk closing.
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto` on `2026-12-01` with user guidance `"pastikan topik pilar dirotasi (cek tracker di open prs juga jika ada). cleanup artifak produksi agar storage tetap lega setelah selesai"`).
- **Affiliate mode:** `off` (not requested; purely editorial production).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [deterministic Visual v6 kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX library](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`editorial v10 / visual v6`, `sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`, zero overrides) and validated via `episode_qa.py --contract`.
- **Overlap check:** Inspected all 25 `budidaya-di-halaman` entries in `TRACKER.json`, open PR #57 (`rak-cacing-sutra-halaman`), open PR #58 (`bak-ternak-guppy-halaman`), and every folder under `productions/`. Existing plant builds cover leaf lettuce (`pot-sumbu-selada`, `menara-hidroponik-selada`), container potatoes (`kentang-dalam-pot`), a vertical chili compost barrel (`menara-cabai-poros-kompos`), oyster mushrooms (`kumbung-jamur-tiram-di-halaman`), and underground biopore compost holes (`lubang-kompos-biopori-halaman`). Zero episodes cover **melon (*Cucumis melo*)**, **planter-bag fruit vines**, **vertical bamboo trellising**, **clear UV rain canopies**, **hand-pollination**, **hanging fruit slings**, or **breathable fruit-fly wraps (*brongsong*)**.
- **Audience & POV:** Indonesian-speaking general viewers curious about practical backyard growing builds, addressed in casual second-person Indonesian as `"kamu"` (the sole builder/keeper at one consistent sunny yard corner). Gross farm-gate estimate only; never a profit or payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1x** (`24 fps` master restamped to `30 fps` at **1.25x** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — `eleven_v4` via `elevenlabs_api` (`tier: starter`, verified `2026-12-01` via `narration.py --check-api`), resolving board default **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from `boards/budidaya-di-halaman/AUDIO.json`.
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: none
automation_state: active
human_review: none
pre_render_authorization: delegated by the user's --automation instruction
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + post-completion heavy artifact cleanup
```

## Destination accounts snapshot

Inherited full default manual publishing destination list from `boards/budidaya-di-halaman/ACCOUNTS.json`:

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

## Topic discovery shortlist & delegated selection (`--topic=auto`, pillar rotated)

Evaluated 10 distinct, non-overlapping backyard cultivation candidates across all 4 board pillars on `2026-12-01`, rotating cleanly to **Related backyard builds** (longest gap = 3 episodes after `lubang-kompos-biopori-halaman`, `kolam-lobster-di-halaman`, PR #57 `rak-cacing-sutra-halaman`, and PR #58 `bak-ternak-guppy-halaman`):

1. **Kebun Melon Planter Bag Bertrellis & Atap UV di Halaman (*Cucumis melo*) [Recommended & Selected]** — *Related backyard builds*. Menata barisan 6 *planter bag* bermedia gembur dengan teralis bambu vertikal dan atap plastik UV di sudut halaman dari bibit melon hingga panen buah berjaring (*netted*) yang digantung tali tanpa busuk daun, gagal serbuk, patah tangkai, atau sengatan lalat buah.
2. **Bedengan Raised Bed Bawang Merah (*Allium cepa* var. *aggregatum*) Bersungkup** — *Related backyard builds*. Membangun bedengan papan kayu dengan sungkup plastik hujan dan parit drainase dari umbi potong ujung hingga panen bawang merah kering angin.
3. **Kandang Kelinci Panggung Talang Pemisah Urin** — *Related backyard builds*. Merakit kandang kelinci panggung berlantai bilah bambu dengan talang miring pemisah urin (POC) dan nampan kotoran kering serta keramik pendingin kaki.
4. **Barisan Karung Lipat Jahe Merah (*Zingiber officinale var. rubrum*) Bumbun Bertahap** — *Related backyard builds*. Menanam rimpang jahe merah dalam barisan karung lipat di atas ganjalan bata berdrainase dengan naungan paranet dan pembumbunan bertahap hingga bongkar rimpang merah padat.
5. **Rak Talang Gantung Stroberi (*Fragaria × ananassa*) Bertingkat** — *Related backyard builds*. Menyusun rak segitiga talang air berlubang drainase dengan mulsa sekam, pemangkasan sulur (*runner*), dan jaring anti-burung dari bibit anakan hingga keranjang panen stroberi merah.
6. **Para-Para Anggur Impor (*Vitis vinifera*) Planter Bag Beratap UV** — *Related backyard builds*. Menanam bibit anggur dalam planter bag besar di bawah para-para bambu beratap plastik bening dengan pembentukan cabang tersier dan *brongsong* dompolan.
7. **Kolam Terpal Mini Ikan Patin (*Pangasius*) Teduh & Sifon Dasar** — *Backyard ponds*. Membangun kolam terpal rangka berkolom air cukup dalam untuk ikan patin skala halaman dengan peneduh paranet, kocor udara, dan kuras endapan dasar.
8. **Kolam Terpal Bundar Ikan Nila Merah (*Oreochromis niloticus*) Biofilter Ember** — *Backyard ponds*. Membangun kolam bundar halaman dengan filter ember tiga sekat dan aerasi untuk pembesaran nila merah bersih tanpa bau lumpur.
9. **Bak Kultur Kutu Air *Daphnia magna* & Air Hijau** — *Feed and harvest*. Membangun dua bak terpal mini (kultur *Chlorella* air hijau dan pembesaran *Daphnia*) dengan aerasi halus dan serok kain untuk panen pakan burayak harian.
10. **Bak Pemijahan Ikan Nila Corong Tetas Botol Galon** — *Hatchery and stock*. Merakit bak induk nila beserta corong tetas botol galon berarus lembut untuk menetaskan ribuan telur seragam tanpa termakan induk.

**Selection rationale:** Candidate #1 (**Kebun Melon Planter Bag Bertrellis & Atap UV di Halaman**) restores exact 4-pillar rotation to **Related backyard builds**, introduces a completely fresh visual silhouette (6 planter bags + tall vertical bamboo trellis + translucent arched UV roof + hanging netted melons in slings & wraps), carries high everyday Indonesian viewer curiosity, and resolves 7 genuinely distinct physical/biological cultivation bottlenecks grounded in Kementan RI, Trubus, IPB Digitani, detikJateng, and May 2026 RMOL Jatim farm-gate pricing ([SOURCES.md](SOURCES.md)).

## Verified event chain (`SOURCES.md` C1–C10)

1. **Premature first system (Hook, C1):** Bare sunny yard corner → arrange 6 × 35 L planter bags filled with loose soil-compost-husk media and plant melon seedlings → after two weeks, vines sprawl across damp muddy ground.
2. **Round 1 — Ground sprawl & rot → Vertical bamboo trellis & raffia ties (C2):** Vines lying on damp earth rot and miss sunlight → erect bamboo trellis posts/crossbars behind the bags and tie stems upward loosely → vines climb neatly into full sun.
3. **Round 2 — Rain wets leaves → Downy mildew spots → Arched clear UV plastic canopy (C3):** Heavy tropical rain splashes leaves, triggering yellow-brown downy mildew (*embun bulu*) spots → arch bamboo hoops over the trellis and stretch a clear UV plastic roof → rain runs off cleanly while foliage stays dry and sunlit.
4. **Round 3 — Crowded side shoots drain nutrients → Morning side-shoot pruning *wiwil* (C4):** By Week 4, dense lateral shoots (*tunas air*) in lower leaf axils crowd the vine and steal nutrients → snip lower side shoots cleanly with shears → main stem thickens and focuses nutrition upward.
5. **Round 4 — Flowers abort without pollinators → 7–9 AM manual hand-pollination (C5):** When blossoms open under the canopy, few bees visit so female flowers drop → in morning light, peel a male flower and brush fresh pollen onto the female flower's stigma → baby melon swells green.
6. **Round 5 — Heavy single fruit bends stem → Hanging fruit slings to top rail (C6):** Two weeks later, the one selected melon per plant grows heavy (~1.5+ kg), bending the slender stem downward → cradle each fruit in a hanging cord sling tied to the upper trellis crossbar → stem weight is relieved and fruit hangs safely.
7. **Round 6 — Fruit flies sting young skin → Breathable *brongsong* wraps & attractant bottle trap (C7):** Fruit flies (*Bactrocera* sp.) arrive and puncture young melon skin → wrap each hanging melon in a breathable *brongsong* sleeve and hang a yellow attractant bottle trap beside the frame → flies get trapped and rind stays clean.
8. **Round 7 — Sudden dry-to-wet watering cracks ripening rind → Rice-husk mulch & steady root watering (C8):** Approaching harvest, planter bags dry out at midday and sudden heavy drenching splits the skin → top each bag with dry rice-husk mulch and water steadily at the roots → crisp rind netting develops intact without cracking.
9. **Stable system (C1–C8):** Passing tropical rain slides off the clear UV canopy while all 6 trellised vines stay dry, lush, fruit-fly-free, and heavy netted melons hang steadily in their slings.
10. **Harvest & gross estimate (C9–C10):** Around Day 70 HST, cut and weigh all 6 netted melons (`~10 kg`) on a hanging scale beside the finished trellis; world-anchored paper price tag displays **`10 kg × Rp10.000`** → **`≈ Rp100.000`** (`estimasi harga petani / Mei 2026`, conservative lower end of May 2026 Bondowoso farm-gate price `Rp10.000–Rp12.000/kg`, gross estimate only).
11. **Golden-dusk wide closing:** Pull-out across the glowing backyard melon trellis and harvest crate; congratulation naming the built result + next-build question with consecutive **`bikin di halaman`** staying `#FFD44D` yellow + `@bikindihalaman.id` fade-in (no in-video end card; separate T1 Before/After `exports/thumbnail.png`).

## Hook selection (delegated under active `--automation`)

Rotated opening verb and connector away from recent board episodes (`kolam-lobster-di-halaman`: `susun`/`lalu`; `lubang-kompos-biopori-halaman`: `gali`/`habis itu`; `boks-ternak-jangkrik-halaman`: `rakit`/`habis itu`):

1. **Option 1 (Recommended & Selected — agent choice under `--automation`) — Bare planter bags → sprawling muddy vines (`tata` / `setelah itu`):**
   - **Mechanism:** Starts from the truly barest premature setup (just 6 planter bags + seedlings, no trellis yet) so viewers immediately see why upright bamboo trellising is earned in Round 1 and anchors every later upgrade.
   - **Spoken opening (28 words; Sentence 1 = 19 words ≈ `7.4–7.9 s <= 10.0 s`; `"Tapi"` at word 20 ≈ `8.0 s <= 12.0 s`):**
     > “Kalo kamu tata enam planter bag di halaman, setelah itu kamu tanam bibit melon, kamu sudah punya kebun melon. Tapi dua minggu jalan, sulurnya menjalar kotor di tanah.”
   - **Frame 0 & `<1.0 s` motion:** Bare sunny yard corner with folded dark charcoal planter bags, loose husk-soil heap, and melon seedling tray; at `0.25 s`, the 2-bone IK keeper sets down the planter bags in a tidy row, scoops loose organic media in, plants green seedlings, and elapsed time sends vines sprawling across damp soil.
   - **On-screen line:** Opening `78 px` Bricolage Grotesque 800 cover (**Kebun melon** / **di halaman sendiri** in `#FFD44D`) over soft top scrim + `46 px` DM Sans 800 progressive captions.
2. **Option 2 — Rain mildew hit on young leaves (`isi` / `kemudian`):**
   - **Mechanism:** Weather-disease shock — first rain spots open young leaves with downy mildew before a canopy arrives.
   - **Spoken opening:** “Kalo kamu isi enam planter bag dengan tanah gembur, kemudian kamu tancap bibit melon, kamu sudah punya kebun melon. Tapi habis hujan pertama, daunnya langsung bercak kuning.”
   - **Frame 0:** Bare yard corner with empty planter bags and loose media; keeper fills bags within `0.3 s`.
   - **On-screen line:** Cover **Kebun melon** / **di halaman sendiri** + progressive captions.
3. **Option 3 — Unpollinated yellow flower drop (`bariskan` / `begitu`):**
   - **Mechanism:** Biological surprise — melon blossoms open and drop without setting fruit, motivating hand-pollination immediately.
   - **Spoken opening:** “Kalo kamu bariskan planter bag di sudut halaman, begitu kamu tanam bibit melon dan pasang ajir, kamu sudah punya kebun melon. Tapi bunganya rontok terus nggak jadi buah.”
   - **Frame 0:** Bare corner with lined bags and stakes; keeper plants seedlings within `0.3 s`.
   - **On-screen line:** Cover **Kebun melon** / **di halaman sendiri** + progressive captions.

**Selection rationale:** Option 1 keeps the opening truly premature (omitting the trellis up front per Editorial v10 §Story shape #1), gives an immediately legible visual problem (vines sprawling into dark damp mud), builds the iconic vertical bamboo trellis right in Round 1 so every subsequent upgrade mounts onto it naturally, and rotates fresh verb/connector (`tata` / `setelah itu`).

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Word count & budget:** **252 spoken words** across 11 scenes (`s01–s11`: `28 + 23 + 22 + 22 + 23 + 22 + 22 + 23 + 18 + 26 + 23`). `episode_qa.py --budget 254 --voice 5g0yKK2JwTRka0IG61Hh` reported no local `.media` baseline in this clean worktree (`budget again after its first take`); at Pribs's planning/empirical pace (`2.40–2.58 wps`), predicted narration is `~97.7–105.0 s` + quiet scene boundaries/holds ≈ **`~102–107 s` at 1x** (**`~81.6–85.6 s` delivered at `1.25×`**), cleanly centered in `[90.0, 112.5]`. Will reconcile exact measured timings immediately after single-take synthesis.
- **First sentence & hook turn:** Sentence 1 (`"Kalo kamu tata enam planter bag di halaman, setelah itu kamu tanam bibit melon, kamu sudah punya kebun melon."`) = **19 words** (predicted `~7.4–7.9 s <= 10.0 s`); `"Tapi"` arrives at word 20 (predicted `~8.0 s <= 12.0 s`), and `"Tapi"` appears **strictly once** in the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (spoken 28-word 4-slot run, Frame 0 bare yard corner + `0.25 s` planter-bag placement, `78 px` Bricolage Grotesque 800 cover + `46 px` DM Sans 800 progressive captions).
- **Cold-read & POV continuity check:** Read all 252 spoken words continuously without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard grower across all 11 scenes; every pronoun (`sulurnya`, `batangnya`, `daunnya`, `tunas sampingnya`, `bakal buahnya`, `tangkainya`, `kulit melonnya`, `jaring kulitnya`, `enam melonnya`) resolves from the immediately preceding spoken noun; numbers and units are written as spoken Indonesian (`enam`, `dua minggu`, `minggu keempat`, `tujuh puluh hari`, `sepuluh kilo`, `sepuluh ribu`, `seratus ribu`). Tightened `s11` congratulation to omit duplicate `"di halaman"` so `"bikin di halaman"` appears uniquely in the closing signature question.
- **Contract judged rules concerning the script:**
  - `[pass] hook-frame`: Frame 0 shows bare yard corner with folded planter bags, soil mound & seedling tray, `< 1 s` keeper motion, `78 px` cover, and `46 px` captions.
  - `[pass] pictures-alone`: Ordered visual sub-beats across `s01–s11` tell the entire build, 7 problems/fixes, harvest, weighing, and dusk closing without needing captions.
  - `[pass] event-density`: All 11 scenes depict concrete physical actions/state changes with 2–3 sub-beats per scene.
  - `[pass] motion-variety`: Shot scale plan alternates across every neighboring scene (`wide -> medium-wide -> wide -> macro cutaway -> macro cutaway [different subject/kind: static macro tool snip vs orbital bloom focus] -> wait: let's alternate s04 macro cutaway -> s05 close cutaway -> s06 medium -> s07 close -> s08 medium-wide -> s09 wide -> s10 medium -> s11 wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass] subject-scale`: Decisive planter bags, trellis nodes, blooms, hanging melons, and harvest scale occupy `>= 40%` (`65–85%` in macro cutaways) of frame width.
  - `[pass] ear-test`: Cold read passed cleanly with single `"kamu"` POV and zero unresolved pronouns.
  - `[pass] build-first`: Four-slot hook starts on bare ground (`Kalo kamu tata..., setelah itu kamu tanam..., kamu sudah punya kebun melon. Tapi dua minggu jalan...`).
  - `[pass] shortfall-before-fix`: 7 single-cause rounds (`s02–s08`, 22–23 words / ~8.5–9.2 s each) with 7 distinct triggers (ground sprawl, heavy rain mildew, vegetative side shoots, missing pollinators, heavy fruit weight, fruit-fly stings, dry-wet watering crack) and varied natural transitions (`Begitu hujan deras turun`, `Masuk minggu keempat`, `Giliran bunga mekar`, `Dua minggu kemudian`, `Lama-lama`, `Pas mendekati panen`).
  - `[pass] same-system`: All 7 upgrades remain legible on the same 6-bag bamboo trellis in one yard corner through `s11`.
  - `[pass] final-job`: `s09` shows passing rain running cleanly off the clear UV roof while dry foliage and sling-supported netted melons hold steady before monetization.
  - `[pass] income-scene`: `s10` weighs 6 harvested melons (`~10 kg`) beside the finished trellis with world-anchored paper price tag (`10 kg × Rp10.000 ≈ Rp100.000`, `estimasi harga petani / Mei 2026`, sourced RMOL Jatim May 2026), zero profit promise.
  - `[pass] event-map`: 17 mapped events (1 hook build + 14 problem/fix events across 7 rounds + 1 stable check + 1 weigh-in/monetization + closing); every component enters visibly on screen.
  - `[pass] closing-lines`: Zero opening intro; `s11` congratulates the viewer on the backyard melon garden and asks the next-build question containing consecutive `"bikin di halaman"`, with zero follow CTA.
  - `[pass] closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in beneath caption; separate T1 `exports/thumbnail.png`, zero in-video thumbnail end card.

## Storyboard verification (2026-12-01)

Agent-verified and accepted under active `--automation`:

- HyperFrames `0.10.6` initialized once in the initially empty `video/` folder with `--skip-skills`. Inherited [frame.md](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`).
- Plan: [video/STORYBOARD.md](video/STORYBOARD.md), 11 scenes (`s01–s11`), passed `storyboard_lint.py --strict` (`0` errors, `0` warnings, `max_push_streak: 1`, `text_dominated_share: 0.0`), reconciled to measured `108.333 s` 1× timings (`status: animated`).
- Board: `video/boards/storyboard.html` and [video/boards/storyboard.png](video/boards/storyboard.png) (`36/36` images loaded, `Bricolage Grotesque` & `DM Sans` loaded, `pageErrors: []`, `overflowX: false` at `1760 px` and `390 px`, `scrollHeight: 4259`).
- Gate: `episode_qa.py --stage storyboard` **passed** (`disclose: []`).

## Audio, animation, independent review & export verification (2026-12-01)

- **Transport & narration (`listening: agent`):** Single-take ElevenLabs `eleven_v4` via `elevenlabs_api` (Starter tier, board default **Pribs – Friendly Casual Narration** `5g0yKK2JwTRka0IG61Hh` from `boards/budidaya-di-halaman/AUDIO.json`), `103.840 s` raw voice, `259` words, `request_sha256: 8065828a70e83e8252f38887c45a779ecfeba7dc1d7cf0a4a1ec9916012c7285`. Placed on 10 verified quiet acoustic boundaries (`-200 dBFS` cuts) into `108.333 s` 1× (`86.70 s` @ `1.25×`), Sentence 1 ends `6.39 s <= 10.0 s`, `"Tapi"` turn `6.63 s <= 12.0 s`, S10 `≈ Rp100.000` hold `3.29 s >= 3.0 s`, crisp `323 ms` entry into S11.
- **Sound design:** `narration: use`, `bgm: none` (board contract), `sfx: use` — **50/50** frame-aligned organic CC0/Pixabay cues from `boards/budidaya-di-halaman/assets/sfx/` (`offset_s: 0.0`, `median_vocal_band_snr_db: 45.42 dB`, `longest_severe_masking_s: 0.025 s`). Natively listened end-to-end on raw take, 1× proof mixes, and final `1.25×` delivered audio stream.
- **Static checks & DOM lint:** `hyperframes lint --json` (`0` errors, `0` warnings), `hyperframes check --json` (`0` errors, `14/14` contrast passed, `581` craft samples clean, `audio.ok: true`), `dom_lint.py` (`passed`, `11/11` scenes, `0` G5 anti-slop, `0` readcheck fails).
- **Independent 7-dimension jury review (`subagent`, fresh context):**
  - **Pass 1:** `FAIL` — flagged 7 P0 defects (`s01` uncontained roots outside Bag #3; `s03`/`s09` rain crossing underground clay & captions; `s06` floating IK arm + flat macro arm craft; `s07`–`s11` missing rice-husk mulch & UV roof; `s10 → s11` 4.345s blackout / 2.173s dead air entering `s11`; off-center left-floating captions; `exports/thumbnail.png` `HASIL` collision, obscured UV arch, and duplicate sun) plus 4 P1 notes.
  - **Pass 2 (after rebuilding all 7 P0s + 4 P1s):** **PASS — cleared for delivery render** recorded in [video/REVIEW.md](video/REVIEW.md) (`composition_sha256: 9eb2988932c93fbabaa00888d7ffb7bfc75ac70f4350ae9b0f067faa44974ff3`, **`0` open P0**, **`19/19` judged rules `[pass]`**, **`7/7` rubric dimensions above `7.5` floor**, mean **`8.44 / 10`**: `style_fidelity: 8.5`, `concept_wow: 8.4`, `motion_craft: 8.2`, `design_typography: 8.5`, `finish_texture: 8.3`, `sound_sync: 8.6`, `technical: 8.6`; `weakest_shot: s10`).
- **Verification gate:** `episode_qa.py --stage verification --dom-lint`: **passed** (`disclose: []`).
- **Delivered export (`v2`):**
  - 1× master (`24 fps`, `standard`, `108.333 s`) passed `audio_boundaries.py --export` (`10/10`) and `sound_design.py --export` (`50/50`, `45.42 dB` SNR).
  - Final `1.25×` MP4 (`exports/kebun-melon-planterbag-halaman.mp4`): `1080 × 1920`, `30.0 fps`, `86.70 s`, `29,884,649 bytes`, `-14.34 LUFS`, `-1.4 dBTP`, `hook-motion: 0.2 s`, `longest_static_seconds: 0.0` across all 11 scenes, `empty-frames: 0`, `end-hold: 0.0 s`, SHA-256 `b65b70304faa27de1a967e5d192b843825448dec9dd751f677c0d078089fe519` (12 decoded frames inspected & `1.25×` audio mix listened natively).
  - Companion deliverables: `exports/kebun-melon-planterbag-halaman.srt` (`49` cues, `3,377 bytes`), standalone T1 cover [exports/thumbnail.png](exports/thumbnail.png) (`1080 × 1920`, `520,148 bytes`), and shared [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md).
  - **Export gate:** `episode_qa.py --stage export`: **passed** (`disclose: []`).
  - Note on compute offload: Colab `ce-gpu` provisioning timed out (0.00 CU GPU quota); rendered cleanly locally per `colab-offload.md` 2D CPU fallback and verified `colab_runner.py down` cleared orphan assignments.

## Google Drive upload (2026-12-01)

- **Status:** `ok` (`gdrive.py sync kebun-melon-planterbag-halaman`, `env_source: doppler`)
- **Remote path:** `budidaya-di-halaman/kebun-melon-planterbag-halaman`
- **Folder ID:** `11zcMKz1MLkUTY_-II1q9Mlx6hWzOYJSI`
- **Folder URL:** https://drive.google.com/drive/folders/11zcMKz1MLkUTY_-II1q9Mlx6hWzOYJSI
- **Synced at:** `2026-12-01T21:41:32Z`
- **Synced files (`4` uploaded, `0` updated, `0` skipped):**
  - `kebun-melon-planterbag-halaman.mp4` (`29,884,649 bytes`, MD5 `b21526178ba600666ec405b8873d3c81`, `uploaded`)
  - `kebun-melon-planterbag-halaman.srt` (`3,377 bytes`, MD5 `6f15b65c9d55a544359f542da0f87835`, `uploaded`)
  - `thumbnail.png` (`520,148 bytes`, MD5 `a1ee4b476afe21928634892ddba43c90`, `uploaded`)
  - `CONTENT_PACKAGE.md` (`4,841 bytes`, MD5 `07860e01e8dbb2004d0af11fd03babca`, `uploaded`)

## Current state

- `stage: drive_upload`
- `status: complete`
- `next_action: none — deliverables uploaded to Google Drive for manual publishing across Instagram (@bikindihalaman.id), YouTube (@bikindihalaman_id), and Facebook (Bangun Di Halaman); Git commit/PR handoff and post-completion heavy artifact cleanup applied.`
