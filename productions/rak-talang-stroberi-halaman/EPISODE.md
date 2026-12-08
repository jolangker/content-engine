# Bikin Rak Talang Stroberi Irigasi Tetes Otomatis di Halaman

## Brief

- **Slug:** `rak-talang-stroberi-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation`). Selected Recommended Candidate #1: **Rak Talang Stroberi Irigasi Tetes Otomatis di Halaman** (*Related backyard builds* pillar, Shopee affiliate topic-first mode).
- **Pillar rotation & insights alignment:** Checked all 50 `budidaya-di-halaman` productions in Turso (`tracker_db.py productions list --board budidaya-di-halaman`), local folders, `origin/main`, open GitHub PRs (`#99 kolam-ikan-sidat-halaman`, `#101 tabulampot-jambu-kristal-halaman`), active concurrent claims (`rak-toples-kroto-halaman` Feed & harvest, `kandang-pagupon-merpati-halaman` Hatchery & stock), and `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` averages `3.15×` median multiple and `77.2%` 3 s hold; top outliers are iconic, practical backyard structures with clear mechanical twists such as `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG / `22.7×` overall, `kandang-panggung-ayam-kampung` `29.8×` FB). Rotates cleanly into a high-curiosity tiered backyard fruit-gutter structure distinct from active insect/pigeon claims and recent potted tree (`tabulampot-jambu-kristal-halaman`).
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman --check "stroberi"`, `--check "talang"`, and `--check "timer"` returned **0** overlapping episodes across all 50 Turso DB rows, 3 local untracked folders (`hujan-di-atas-ayah`, `pamali-menjahit-malam`, `remote-terlalu-aman`), `origin/main`, and open PRs. Zero episodes cover strawberries (*Fragaria × ananassa*), an A-frame 3-tier stepped PVC gutter rack, faucet-mounted digital LCD watering timer + micro-drip lines, stolon/runner pruning, morning soft-brush hand pollination, or standoff anti-bird netting.
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 87fead121fa343a93c9f272cd8c8e564352e3f7023d3eab6e24909c562873ce5`, zero overrides) and validated via `episode_qa.py --contract`.
- **Board file SHA-256 provenance:**
  - `boards/budidaya-di-halaman/CONTRACT.json`: `87fead121fa343a93c9f272cd8c8e564352e3f7023d3eab6e24909c562873ce5`
  - `boards/budidaya-di-halaman/ACCOUNTS.json`: `4fef3a780c3a44e08e7330c45fe700d1d28b89bdb06ae43da9927b5414e1bfd2`
  - `boards/budidaya-di-halaman/AUDIO.json`: `6f4e03fdc52881e8d288e1063b3a9fbccf99874050dd0534fbbecebb2018695a`
  - `boards/budidaya-di-halaman/AFFILIATE.json`: `362ea96381a7c368a61b3de8bbf093995fb8dab3f4eaea816527ef7b558fe38b`
  - `boards/budidaya-di-halaman/frame.md`: `9d2320759f51fb2f7c31f0e27296b0a1ec9024ce36ee24f58170d8f2bfbd9e10`
- **Audience & POV:** Indonesian-speaking general viewers curious about productive small-yard builds, addressed conversationally as `"kamu"` (sole builder/keeper at one consistent sunlit yard corner). Purely editorial inside the video: zero store/brand names, zero logos, zero spoken affiliate CTA, zero product purchase prices mixed into the harvest valuation. Gross local direct farm-gate estimate only (`estimasi harga kebun / Jun 2025`, conservative lower bound `Rp40.000/kg` from RRI Mataram 27 Jun 2025 `Rp40.000–Rp50.000/kg`).
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with local `align_narration.py` forced alignment (`faster-whisper` + `Wav2Vec2 CTC`). Subtle natural delivery tags only (no theatrical `[whispering]`/`[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and low-gain diegetic yard/rain beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: 4fef3a780c3a44e08e7330c45fe700d1d28b89bdb06ae43da9927b5414e1bfd2`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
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
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff
```

## Affiliate snapshot (Shopee — opt-in, 1 hero item)

```yaml
affiliate_mode: active (topic-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: 362ea96381a7c368a61b3de8bbf093995fb8dab3f4eaea816527ef7b558fe38b
affiliate_products:
  - id: timer-penyiram-otomatis-lcd-selang-30m
    name: EMBEST Timer Penyiram Tanaman Otomatis Digital LCD + Selang Irigasi 30M Set Tetes & Semprot
    shopee_url: https://s.shopee.co.id/3qPHwtYSJT
    origin_url: https://shopee.co.id/product/1816597241/40433911500
    sub_ids: [budidayaDiHalaman, rakTalangStroberiHalaman]
    portal_evidence: Embest Official Store (Shopee Mall), rating 4.9, 623 sales, 9.5% Xtra Commission (verified via authenticated affiliate.shopee.co.id CDP portal on 2026-12-08)
    functional_specs: Timer penyiram tanaman otomatis digital bertenaga baterai dengan layar LCD pengatur jadwal penyiraman, sambungan ulir keran atas-bawah dan cabang Y, serta paket selang irigasi mikro hitam hingga 30 m lengkap dengan tiang pasak, konektor T, dan kepala penetes/semprot merah yang menyalurkan air terjadwal langsung ke pangkal akar tanpa membasahi daun.
    visual_notes: Bodi timer bulat pipih hijau zamrud cerah berbingkai cincin pelindung luar putih transparan, konektor ulir berusuk hijau di atas (tersambung ke keran kuningan) dan bawah, layar LCD monokrom abu-kehijauan persegi panjang di separuh atas menampilkan jam digital (mis. 07:00) serta ikon baterai, deretan 8 tombol bulat kecil putih sejajar di bawah layar, cabang Y hijau di bawahnya, selang mikro hitam tipis membentang ke tiap talang, serta pasak hitam dan kepala penetes mikro merah di pangkal tiap rumpun stroberi. Tanpa logo atau tulisan merek di dalam ilustrasi video.
    role: hero
```

## Topic discovery shortlist (10 zero-overlap affiliate candidates)

Evaluated internally under `--topic=auto --affiliate --automation` after checking `insights.py brief --board budidaya-di-halaman`, all 50 board rows in Turso (including active claims `rak-toples-kroto-halaman` and `kandang-pagupon-merpati-halaman`), local folders, `origin/main`, and open PRs (`#99`, `#101`). Each candidate pairs 1 unexpectedly useful hero product with its visual cutaway payoff and Shopee Indonesia search keywords:

1. **Rak Talang Stroberi Irigasi Tetes Otomatis di Halaman (`rak-talang-stroberi-halaman`) — [RECOMMENDED & SELECTED]** (*Related backyard builds*)
   - *Brief:* Build a 3-tier A-frame PVC gutter strawberry rack (*Fragaria × ananassa*) in a bare yard corner—solving root waterlogging, midday shallow-media drought, stolon nutrient drain, tropical rain-splash rot, poor pollination under roof, backyard bird pecking, and second-flush potassium depletion to a weighed first harvest wave.
   - *Hero product:* **Timer Penyiram Tanaman Otomatis Digital LCD + Selang Irigasi Tetes** (verified live on Shopee Affiliate Portal: `EMBEST Timer Penyiram Tanaman Otomatis Digital LCD + Selang Irigasi 30M Set Tetes & Semprot`, `https://s.shopee.co.id/3qPHwtYSJT`).
   - *Visual "aha!" payoff:* Cutaway of the green circular digital LCD hitting `07:00`, the internal valve clicking open automatically, and micro-droplets pulsing through red-capped drippers across all three gutter tiers while foliage stays dry.
   - *Shopee keywords:* `timer siram tanaman otomatis`, `timer irigasi tetes digital lcd`, `alat siram tanaman otomatis selang drip`
2. **Kolam Ikan Betok / Papuyu Anti-Panjat di Halaman** (*Backyard ponds*)
   - *Brief:* Build a framed backyard climbing-perch (*Anabas testudineus*) pond solving rain-night overland climbing escapes, midday water heat, waste buildup, blackout oxygen drops, and size grading.
   - *Hero product:* **Aerator Pompa Udara AC/DC Otomatis Anti Mati Lampu** · *Payoff:* Storm kills house power, yet cutaway battery circuit switches green automatically keeping fine bubbles rising · *Keywords:* `aerator ac dc otomatis`, `pompa udara kolam ikan baterai otomatis`
3. **Kandang Panggung Kambing Mini Dua Ekor di Halaman** (*Related backyard builds*)
   - *Brief:* Build a compact elevated slatted-floor backyard goat pen solving dirty spilled water buckets, wet hoof rot, ammonia buildup, feed waste, and rain drafts.
   - *Hero product:* **Mangkuk Minum Kambing Otomatis Katup Tekan (*Push-Valve Drinking Bowl*)** · *Payoff:* Cutaway shows goat nudging the brass/stainless paddle with its snout to release fresh water on demand with zero spills · *Keywords:* `tempat minum kambing otomatis`, `drinking bowl kambing katup tekan`
4. **Kebun Hidroponik Dutch Bucket Timun Jepang (Kyuri) di Halaman** (*Related backyard builds*)
   - *Brief:* Build a 6-bucket recirculating Dutch Bucket system with siphon drain elbows for Japanese cucumbers, solving bitter fruit from nutrient drift, root heat, and tangled vines.
   - *Hero product:* **TDS & EC Meter Digital 3-in-1 Pengukur Nutrisi Hidroponik** · *Payoff:* Dipping probe reveals low ppm on LCD before AB Mix restores target fruiting range · *Keywords:* `tds ec meter hidroponik digital`, `alat ukur nutrisi hidroponik tds meter`
5. **Kolam Rak Azolla Microphylla Pakan Gratis di Halaman** (*Feed and harvest*)
   - *Brief:* Build shallow framed tarpaulin trays growing fast-doubling floating *Azolla microphylla* fern as high-protein poultry/fish feed, solving midday evaporation, sun scorch, rain washout, and leaf webworms.
   - *Hero product:* **Katup Pelampung Air Mini Otomatis 1/2 Inch (*Mini Float Valve*)** · *Payoff:* Cutaway shows evaporation dropping tray depth, lowering the mini float ball to crack the non-electric valve and auto-refill · *Keywords:* `pelampung air otomatis mini 1/2 inch`, `mini float valve kolam tandon`
6. **Komposter Drum Putar Sampah Dapur di Halaman** (*Feed and harvest*)
   - *Brief:* Build a horizontal hand-cranked tumbling compost drum from a 200 L barrel converting kitchen scraps into odorless garden compost in weeks, solving soggy anaerobic stink, cold stalled breakdown, and leachate drips.
   - *Hero product:* **Termometer Kompos Batang Panjang Stainless (*Long-Stem Compost Thermometer*)** · *Payoff:* Sliding long stainless probe into the drum core shows dial needle rising into the active 55–65 °C zone · *Keywords:* `termometer kompos batang panjang`, `thermometer tanah kompos stainless`
7. **Rumah Semai Bibit Sayur & Cabai Kabut Halus di Halaman** (*Related backyard builds*)
   - *Brief:* Build a compact clear-roof backyard seedling nursery bench producing sturdy tray seedlings, solving heavy-drop damping-off, leggy stems, midday wilt, and insect vectors.
   - *Hero product:* **Set Nozzle Kabut Halus Irigasi (*Micro Mist Fogger Nozzle Kit*)** · *Payoff:* Cutaway compares heavy hose drops flattening sprouts vs atomized micro-mist cloud gently cooling plugs · *Keywords:* `nozzle kabut halus penyiram tanaman`, `paket misting sprayer greenhouse mini`
8. **Rak Tauge / Kecambah Otomatis Boks Susun di Halaman** (*Related backyard builds*)
   - *Brief:* Build a shaded stacked dark-tub mung-bean sprout (*tauge*) station harvesting crisp plump sprouts in 4 days, solving root tangling, sour heat-rot from missed rinses, and green bitter light leaks.
   - *Hero product:* **Timer Stop Kontak Digital Otomatis (*Digital Plug-In Socket Timer*)** · *Payoff:* Cutaway shows plug-in timer switching the rinse pump on for 2 minutes every 4 hours flushing metabolic heat · *Keywords:* `timer stop kontak digital otomatis`, `colokan timer digital otomatis`
9. **Bedengan Asparagus Hijau Multi-Panen di Halaman** (*Related backyard builds*)
   - *Brief:* Build a deep raised trench bed for perennial green asparagus spears, solving acidic soil crown rot, shallow dry roots, wind-snapped ferns, and thin woody spears.
   - *Hero product:* **Alat Ukur pH, Kelembapan & Cahaya Tanah 3-in-1 Tanpa Baterai** · *Payoff:* Twin metal probes planted in soil show analog needle moving from acidic red to neutral green after dolomite mixing · *Keywords:* `alat ukur ph tanah 3 in 1`, `soil meter kelembapan ph tanah tanpa baterai`
10. **Kolam Selada Air (*Nasturtium officinale*) Terasering Mengalir di Halaman** (*Related backyard builds*)
    - *Brief:* Build a stepped shallow recirculating trough garden for culinary watercress, solving stagnant muddy rot, mosquito larvae, midday heat bolting, and uneven tier flow.
    - *Hero product:* **Pompa Celup DC Brushless Hemat Listrik + Kontrol Aliran** · *Payoff:* Cutaway sump shows compact flow-dial pump lifting aerated water back to top terrace creating continuous gentle stream · *Keywords:* `pompa celup aquarium hemat listrik pengatur arus`, `pompa sirkulasi hidroponik mini`

**Why Candidate #1 wins:** Zero overlap across all 50 board episodes (`stroberi: 0`), avoids duplicating active claims (`rak-toples-kroto-halaman`, `kandang-pagupon-merpati-halaman`) and recent potted tree (`tabulampot-jambu-kristal-halaman`), mirrors top-performing aspirational backyard food-crop builds (`menara-cabai-poros-kompos` `48.9×` IG), introduces a fresh A-frame 3-tier PVC gutter + ruby-red hanging berry silhouette, and pairs cleanly with a live-verified Shopee Mall Xtra Commission hero hardware item (`4.9` rating, `623` sales, `9.5%` commission) with an unforgettable automated valve-and-drip cutaway.

## Researched story chain (`SOURCES.md` C1–C10)

1. **Hook (`s01`):** Assemble wooden A-frame rack with 3 sealed white PVC gutters in a bare yard corner, fill with yard clay, and plant strawberry seedlings (`C1`) → after 3 days, crowns darken and rot nearly dying.
2. **Round 1 (`s02`):** Airtight PVC gutter + compact clay traps stagnant water around roots (`C1`) → drill bottom drainage holes and swap in loose porous burnt-husk & cocopeat media (*sekam bakar berpori*) → water drains clear, leaves stand fresh.
3. **Round 2 (`s03` — Hero Affiliate Mechanism):** Shallow gutter media dries quickly under midday sun when busy/away (`C2`) → mount green circular **digital LCD automatic watering timer** on the brass yard faucet with black **micro-drip lines & red-capped drippers** across all 3 tiers (`C2`, `C10`) → LCD hits `07:00`, valve clicks open automatically, roots stay moist while foliage stays dry.
4. **Round 3 (`s04`):** Month 1 plants shoot dense creeping runners (*sulur/stolon*) without blooming (`C3`) → snip excess stolons cleanly at the base → nutrients refocus immediately into white flower buds.
5. **Round 4 (`s05`):** Heavy tropical rain batters open blossoms and triggers gray mold on young fruit (`C4`) → stretch arched clear UV plastic rain roof with open breezy sides → rain sheds outside while sunlight and airflow reach the rack.
6. **Round 5 (`s06`):** First berries under the roof swell crooked and bumpy from uneven pollination (`C5`) → gently sweep yellow blossom centers each morning with a soft small paintbrush → berries swell plump and symmetrical.
7. **Round 6 (`s07`):** Ripening red berries draw backyard birds pecking holes in fruit (`C6`) → drape fine transparent anti-bird netting across standoff hoops along the front face → birds bounce off harmlessly, berries ripen intact.
8. **Round 7 (`s08`):** Second-flush berries shrink as shallow gutter media depletes potassium (`C7`) → pour weekly liquid high-potassium feed into root zones → follow-up berries swell large, crimson, and sweet.
9. **Stable system (`s09`):** Continuous wide yard shot across passing rain and sun showing all 7 improvements working in concert on the same A-frame strawberry rack.
10. **Monetization (`s10`):** Weigh conservative first harvest wave of `4 kg` packed in clear punnet basket beside the finished rack (`C8`, ~133–167 g/plant across 24–30 plants, well below `0.4–0.7 kg/plant/yr` benchmark) with world-anchored price tag `4 kg × Rp40.000 ≈ Rp160.000` (`estimasi harga kebun / Jun 2025`, conservative lower bound of RRI Mataram `Rp40.000–Rp50.000/kg` farm-gate range `C9`; gross estimate only).
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating opening verb and connector away from recent episodes (`para-para-anggur-halaman`: `rakit`/`terus`; `kandang-murai-batu-halaman`: `pasang`/`lalu`; `kolam-koi-filter-samping`: `plester`/`kemudian`), and linted via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Three Gutters on Timber A-Frame & 3-Day Crown Rot (`susun` / `habis itu`) [Recommended & Selected under `--automation`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`79 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 opens on bare yard soil, raw wooden A-frame slats, and three unperforated white PVC gutters (`0.25 s` frame assembly), Sentence 1 ends cleanly at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`), and the drainage cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *Rak Talang Stroberi Irigasi Otomatis di Halaman: 7 Perbaikan sampai 4 Kg* · Opening cover (`<= 4` words): `RAK STROBERI` / `PANEN 4 KG!` · T1 thumbnail: `TALANG KOSONG` / `PANEN STROBERI!`.
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu susun tiga talang di rangka kayu, habis itu kamu tanam stroberi, kamu sudah punya rak stroberi. Tapi tiga hari jalan, pangkalnya malah membusuk nyaris mati."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit backyard corner with stacked raw timber strips, three plain white PVC gutters, and starter polybag strawberry seedlings; at `t = 0.25 s`, the 2-bone IK keeper assembles the A-frame rack and mounts the 3 stepped gutters, fills soil & seedlings, then Day-3 waterlogging rots the crowns.
   - **On-screen line:** `RAK STROBERI` / `PANEN 4 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 4 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Yard-Corner Gutters & Three-Day Watering Rot (`jejerkan` / `terus`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `62 WORKABLE`).
   - **Spoken opening (28 words; S1 = 19 words):**
     `"Kalo kamu jejerkan tiga talang di sudut halaman, terus kamu isi tanah dan bibit stroberi, kamu sudah punya rak stroberi. Tapi kena siram tiga hari, pangkalnya malah busuk."`
   - **Assessment:** Solid action clarity, but repeats `terus` from `para-para-anggur-halaman` and is 1 word longer in Sentence 1.

3. **Option 3 — Hanging PVC Gutters & Rain Root Rot (`gantung` / `begitu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `55 WORKABLE`).
   - **Spoken opening (27 words; S1 = 19 words):**
     `"Kalo kamu gantung tiga talang PVC bertingkat, begitu kamu tanam bibit stroberi di tanahnya, kamu sudah punya kebun stroberi. Tapi seminggu hujan, akarnya langsung busuk semua."`
   - **Assessment:** Lower standalone `CURIOSITY`/`STAKES` because `"seminggu hujan"` prematurely reveals weather/rain rather than letting the airtight-gutter cutaway surprise viewers in Round 1.

- **Selection (`hook_selection: auto`, agent choice under active `--automation`):** Selected **Option 1** (`susun` / `habis itu`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.5 s`), clean verb/connector rotation, `79 STRONG` contract gate score (`warnings: []`), and tight causal funnel directly into Round 1's 3-layer gutter cutaway and Round 2's automated digital timer cutaway.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **241 words** counted by `episode_qa.py --stage script` (`236` space-separated tokens) across 11 scenes (`s01–s11`: `27 + 21 + 23 + 20 + 21 + 21 + 21 + 21 + 16 + 23 + 22`). `episode_qa.py --budget 236 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.27–2.39 words/s` pace, `236` words predicts `~98.7–104.0 s` raw speech + `~3.8 s` clean inter-scene pauses = **`~102.5–107.8 s` at 1×** (`~82.0–86.2 s` delivered at `1.25×` — safely centered inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` arrives at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the entire script.
- **Selected hook's three parts:** Option 1 (`Formula: premature-build-turn`, 27-word 4-slot run, Frame 0 bare yard + raw timber slats & 3 PVC gutters with `0.25 s` assembly motion, complementary 4-word cover `RAK STROBERI` / `PANEN 4 KG!`).
- **Story loop summary:** Opening build-turn hook (`s01`) → 7 escalating single-cause problem–improvement re-hooks (`s02–s08`, including mid-script head-fake `s06` where adding the rain roof solves rot yet introduces incomplete pollination) → integrated stability proof (`s09`) → harvest valuation payoff (`s10`) → golden-dusk closing signature (`s11`).
- **Cold-read & POV continuity check:** Read all 236 spoken words straight through without headings or visual cues. `"kamu"` resolves cleanly to the sole backyard builder; every pronoun (`pangkalnya`, `Airnya`, `Akar`, `pangkalnya`, `bentuknya`, `Buahnya`, `buahnya`, `Buahnya`, `otomatisnya`) resolves immediately from its preceding noun; all 8 build/upgrade opening verbs rotate cleanly (`susun`, `bor`, `pasang`, `gunting`, `rentangkan`, `sapu`, `tutup`, `kocorkan`); every spoken number (`tiga`, `empat`, `empat puluh ribu`, `seratus enam puluh ribu`) is spelled out naturally for Indonesian TTS; zero brand/store names, zero spoken affiliate CTAs, zero banned phrases or profit/payback claims.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on bare yard soil, raw timber slats, and 3 PVC gutters (`0.25 s` assembly) under `78 px` cover `RAK STROBERI` / `PANEN 4 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` show A-frame & gutter build, bottom drain & burnt-husk cutaway, green LCD timer & micro-drip route, stolon snipping, arched UV rain roof, soft-brush hand pollination, standoff bird net, liquid potassium feeding, stable system check, 4 kg scale weighing, and dusk closing without text dependence.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Planned shot scales alternate across boundaries (max same-shot run `<= 2`).
  - `[pass]` `subject-scale`: A-frame gutter rack, 3-layer gutter cutaway, green LCD timer, flower macro, hanging scale, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`susun` / `habis itu` / `rak stroberi` / `Tapi tiga hari jalan, pangkalnya malah membusuk nyaris mati.`) starting on raw timber/gutters and bare soil.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`20–23` words / `~8.4–9.8 s` each at 1×) across 7 distinct triggers (airtight waterlogging, shallow-media midday drought, stolon nutrient drain, tropical rain mold, sheltered uneven pollination, yard bird pecking, second-flush potassium depletion), with `"Tapi"` only in `s01` and smooth varied transitions (`Talang rapat`, `Seminggu jalan`, `Masuk bulan pertama`, `Begitu hujan deras turun`, `Giliran buah muncul`, `Pas stroberi mulai memerah`, `Lama-lama`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete rack coping across passing rain and timed drip irrigation before monetization.
  - `[pass]` `income-scene`: `s10` weighs `4 kg` beside the finished rack with world-anchored price tag `4 kg × Rp40.000 ≈ Rp160.000` (`estimasi harga kebun / Jun 2025`, conservative lower bound of `C9`), zero profit/payback promise or product price mixing.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`); every component enters visibly on screen.
  - `[pass]` `closing-lines`: Congratulation naming the finished strawberry rack + next-build question with consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-08`) — slug claimed (`rak-talang-stroberi-halaman`), hero affiliate product verified & tracked URL generated (`https://s.shopee.co.id/3qPHwtYSJT`), contract snapshotted & validated (`sha256: 87fead121fa343a93c9f272cd8c8e564352e3f7023d3eab6e24909c562873ce5`, zero overrides).
- `research`: complete (`2026-12-08`) — [SOURCES.md](SOURCES.md) verified `C1–C10`.
- `script`: complete (`2026-12-08`, `episode_qa.py --stage script` **passed**, `verdict: 79 / STRONG`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md) (`236` words / `241` QA tokens, 11 scenes, 17 events, 7 single-cause rounds, `"Tapi"` count = `1`).
- `storyboard`: complete (`2026-12-08`, `storyboard_lint.py --strict` **0 errors / 0 warnings**, `episode_qa.py --stage storyboard` **passed**, `disclose: []`, [quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json)) — [STORYBOARD.md](video/STORYBOARD.md), [storyboard.png](video/boards/storyboard.png) (`1680×6768`, 47/47 intact images), and standalone T1 Before/After [thumbnail.png](exports/thumbnail.png) (`1080×1920`).
- `audio`: complete (`2026-12-08`) — single-take Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `104.751 s`, `241` words), natively listened (`listening: agent`), forced-aligned (`ctc_wav2vec2_forced`, `indonesian-nlp/wav2vec2-large-xlsr-indonesian`, `similarity: 0.9013`, `tags_spoken: []`), placed with `10/10` acoustic quiet boundaries (`audio_boundaries.py` passed, `110.166667 s` 1× / `2,644` frames @ `24 fps`), and paired with `52/52` frame-aligned organic backyard SFX cues (`sound_design.py` passed, `0.0 ms` offset, `33.26 dB` median vocal-band SNR, `0.0 s` masking, BGM strictly `none`).
- `verification`: complete (`2026-12-08`, `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`, [quality-gate-verification.json](video/verification/quality-gate-verification.json)) — [REVIEW.md](video/REVIEW.md) (`composition_sha256: 5291e410e97ffe8139b447d169006c3495f5252e023fba92e3b05a28697f7a98`, `independent_review: subagent`, `listening: agent`). Pass 1 independent jury flagged 6 P0s and 7 P1s (`HOLD FOR REVISION`); all 6 P0s, all 7 P1s, and both `wow_upgrade` recommendations were implemented and verified in Pass 2 (`PASS FOR DELIVERY`: 7/7 rubric dimensions `8.1–8.8 / 10`, avg `8.36 / 10`; 19/19 judged rules `[pass]`; 0 open P0s; `dom_lint.py` 0 G5 fails/warnings & 0 readcheck fails; `hyperframes check --json` `ok: true` / 0 errors).
- `export`: complete (`2026-12-08`, `episode_qa.py --stage export` **passed**, `disclose: []`, [quality-gate-export.json](video/verification/quality-gate-export.json)) — rendered delivery-quality 1× `24 fps` master (`video/verification/master-24fps.mp4`, `audio_boundaries.py` 10/10 & `sound_design.py` 52/52 passed), then retimed frame-exact `1.25×` to [rak-talang-stroberi-halaman-1.25x.mp4](exports/rak-talang-stroberi-halaman-1.25x.mp4) (`1080×1920`, `30 fps`, `2,644` frames, `88.133 s`, `43.43 MB`, H.264 High `yuv420p` BT.709, AAC `48 kHz` `189 kbps`, `-14.03 LUFS`, `-2.32 dBTP` via two-pass linear EBU R128 `loudnorm`) + sidecar [rak-talang-stroberi-halaman-1.25x.srt](exports/rak-talang-stroberi-halaman-1.25x.srt) (`34` timed cues). Visually verified via `delivery-sheet.png` and natively listened at `1.25×` (`delivery-audio-1.25x.mp3`).
- `content_package`: complete (`2026-12-08`, `affiliate.py check-package` **status: ok** `0 errors / 0 warnings`, `episode_qa.py --stage package` **passed**, `disclose: []`, [quality-gate-package.json](video/verification/quality-gate-package.json)) — shared package [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) across IG `@bikindihalaman.id`, YT `@bikindihalaman_id`, and FB `Bangun Di Halaman`, recommended title `7 Perbaikan Rak Stroberi Irigasi Otomatis di Sudut Rumah`, verified Shopee tracked link `https://s.shopee.co.id/3qPHwtYSJT` in Shared Caption + Pinned Comment with plain disclosure and zero rupiah price on affiliate line.
- `drive_upload`: complete (`2026-12-08T17:09:27Z`, `gdrive.py sync rak-talang-stroberi-halaman` **status: ok**, `uploaded: 4, updated: 0, skipped: 0`, `env_source: doppler+dotenv`)
  - **Folder URL:** https://drive.google.com/drive/folders/1ZbyKPIP8t29d-ZlEGB0cWpUtoavhXsfh
  - **Folder ID:** `1ZbyKPIP8t29d-ZlEGB0cWpUtoavhXsfh`
  - **Remote path:** `budidaya-di-halaman/rak-talang-stroberi-halaman`
  - **Uploaded deliverables:**
    - `rak-talang-stroberi-halaman-1.25x.mp4` (`45,543,744` bytes, MD5 `da793106b63f966c73ab6cfbb9fb80ae`, ID `1ijLYpcg_tcaRne6oLsEUDpXeqOeJW8I7`)
    - `rak-talang-stroberi-halaman-1.25x.srt` (`2,945` bytes, MD5 `698f50514042f1b468e2b3a1db518ea8`, ID `1FvRYe52UGaWUZmR9kRmPrzgsni_IrMn7`)
    - `thumbnail.png` (`542,237` bytes, MD5 `d6271c8c42256ecff6ccf3a16a80c5e0`, ID `1TemoWcP20LTCUFs4HImNP2NhQhyo1NPV`)
    - `CONTENT_PACKAGE.md` (`4,937` bytes, MD5 `3984c5ca19cb154adbe4c55bbc445f42`, ID `1eMSIW69BD1-oN2APcPJFNVWIbXpax0b3`)

## Next action

- Manual publishing by the user from the Google Drive deliverables folder (`https://drive.google.com/drive/folders/1ZbyKPIP8t29d-ZlEGB0cWpUtoavhXsfh`) to Instagram `@bikindihalaman.id`, YouTube Shorts `@bikindihalaman_id`, and Facebook `Bangun Di Halaman`, uploading `thumbnail.png` separately as cover and pinning the copy-ready affiliate Pinned Comment from `CONTENT_PACKAGE.md`.
