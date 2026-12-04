# Bikin Bak Pemijahan Ikan Mas Koki di Halaman

## Brief

- **Slug:** `bak-pemijahan-mas-koki`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation` with explicit pillar constraint `"pilih topik dari pilar Hatchery and stock"`). Selected Recommended Candidate #1: **Bak Pemijahan & Pendederan Ikan Mas Koki (*Carassius auratus*) di Halaman** (*Hatchery and stock* pillar — backyard round-tub spawning and nursery station with water-hyacinth root egg catcher, separate hatching tub, gentle fine-bubble aeration against egg fungus, strained live *kutu air* micro-feed, bamboo-paranet shade, fine-mesh screened rain overflow, air-driven sponge filter + overnight aged water, white-bowl size sorting into a grow-out basin, and first counted 100-fish oxygen-bag ornamental stock harvest).
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [contract](../../boards/budidaya-di-halaman/CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`) and validated with `episode_qa.py --contract`.
- **Overlap check:** Inspected all 32 existing `budidaya-di-halaman` productions across local `TRACKER.json`, local `productions/*`, `origin/main` (via `topic_inventory.py --board budidaya-di-halaman`), and open GitHub PRs (`gh pr list --state open`: 0 open PRs). Existing `Hatchery and stock` builds cover catfish spawning (`bak-pemijahan-lele`), betta mini-farm (`ternak-ikan-cupang`), styrofoam quail incubator (`inkubator-telur-puyuh-styrofoam`), and guppy livebearer nursery (`bak-ternak-guppy-halaman`). Zero episodes cover **ikan mas koki (*Carassius auratus*)**, **adhesive egg capture on floating water-hyacinth (*eceng gondok*) roots transferred into a separate hatching tub**, **egg-mold prevention via gentle root-under aeration**, **Day-4 live *kutu air* micro-feed transition**, or **white-bowl size/double-tail sorting into a grow-out basin**.
- **Audience & POV:** Indonesian-speaking general viewers curious about small-yard cultivation, addressed as `"kamu"` (sole builder/keeper at one consistent yard corner). Framed strictly as a household `~2 m × 1 m` shaded yard station with a conservative gross collector estimate (`100 ekor × Rp3.000 ≈ Rp300.000`, `estimasi pengepul hias / Des 2026`) and zero profit/payback promises.
- **Format & runtime target:** Vertical 9:16 (`1080 × 1920`, `30 fps` delivered at `1.25×` from a `24 fps` 1× master). 1× composition window `90.0–112.5 s` (`72.0–90.0 s` delivered at `1.25×`). Separate `exports/thumbnail.png` (T1 Before/After Diagonal Split) delivered for manual cover upload with no in-video thumbnail end card.
- **Audio plan (inherited from board contract):**
  - Narration: `use` — board default ElevenLabs voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from [AUDIO.json](../../boards/budidaya-di-halaman/AUDIO.json) with `eleven_v4`.
  - BGM: `none` for the entire episode per board contract.
  - SFX: `use` — event-locked organic SFX from [board SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json) plus subordinate low-gain diegetic yard/rain/bubble beds.
- **Affiliate mode:** `off` (not requested).

## Topic Discovery Shortlist (`Hatchery and stock` pillar — delegated pick)

| # | Candidate | Short Brief (Angle, Central Question, Takeaway) | Fit & Novelty Notes |
| --- | --- | --- | --- |
| **1** | **Bak Pemijahan & Pendederan Ikan Mas Koki (*Carassius auratus*) di Halaman** *(Recommended & Selected)* | Twin-tub backyard goldfish spawning & nursery station using floating *eceng gondok* roots, gentle egg aeration, live *kutu air* micro-feed, paranet shade, screened overflow, sponge filter + aged water, and white-bowl size sorting to a 100-fish ornamental stock harvest. Answers why goldfish eggs vanish overnight and how simple physical separation grows plump double-tail stock. | **Best fit:** Zero species overlap across 32 productions, anchors core aquaculture DNA, rich distinct cutaway mechanisms, strong verified Indonesian breeder pricing. |
| 2 | Kolam Pemijahan & Hapa Pendederan Ikan Nila (*Oreochromis niloticus*) di Halaman | Shallow framed spawning pond with floating fine-mesh *hapa* fry cages protecting mouthbrooded tilapia fry to uniform `3–5 cm` fingerlings. | Strong hatchery fit, but tilapia already appears in 2 prior episodes (`minapadi-nila-di-halaman`, `jejak-kotoran-kolam-nila`). |
| 3 | Bak Penetasan Telur & Pendederan Ikan Gurame (*Osphronemus goramy*) di Halaman | Dedicated backyard egg-nest incubation trays preventing oil-film suffocation and water mold through to *ukuran kuku* fingerling stock. | Distinct hatchery stage, though adult gourami already covered in `kolam-gurame-di-halaman`. |
| 4 | Boks Brooding (Indukan Buatan) Anak Ayam Kampung (DOC) di Halaman | Elevated plywood chick brooder box with hanging heat lamp, circular chick guard, wind curtains, fountain drinker, and wire-over-husk tray raising DOC to 30-day starter pullets. | Strong non-aquatic hatchery craft, though shares species and several coop motifs with `kandang-panggung-ayam-kampung`. |
| 5 | Bak Ternak & Pendederan Udang Hias Red Cherry (*Neocaridina davidi*) di Halaman | Shaded outdoor dwarf-shrimp breeding tub with moss shelter, ketapang leaf conditioning, sponge bio-filter, and rain roof stabilizing TDS/molting for ornamental shrimp stock. | High novelty, but tiny 1.5–2 cm shrimp silhouettes read smaller at 360 px phone scale than plump orange goldfish. |
| 6 | Bak Pemijahan & Seleksi Awal Ikan Koi (*Cyprinus rubrofuscus*) di Halaman | Outdoor lined koi spawning tub with *kakaban* mats, broodstock lift-out, live fry feed, and early pattern culling (*seleksi warna*) to `5–7 cm` juvenile stock. | Strong visual payoff, though *kakaban* spawning overlaps mechanically with `bak-pemijahan-lele`. |
| 7 | Bak Pendederan & Shelter Mini Bibit Lobster Air Tawar (*Cherax quadricarinatus*) di Halaman | Dedicated berried-female hatching tub and stacked mini-PVC nursery rack cutting early molt cannibalism to `1–2 inch` juvenile stock. | Solid hatchery focus, but species already covered in `kolam-lobster-di-halaman`. |
| 8 | Kandang Penangkaran & Glodok Burung Parkit (*Melopsittacus undulatus*) di Halaman | Small backyard wire breeding aviary with external wooden *glodok* nest boxes, rain eaves, and ant barriers rearing first weaned fledglings. | Fresh non-aquatic idea, less central to the board's aquaculture anchor. |
| 9 | Bak Pemijahan & Pendederan Ikan Komet (*Carassius auratus* var. comet) di Halaman | Outdoor long-tail comet goldfish hatchery tub with submerged spawning mops, gentle aeration, and fry sorting for hardy pond-fish stock. | Shares species with #1, but fancy double-tail *mas koki* has higher ornamental value and iconic plump silhouette. |
| 10 | Bak Penggelondongan Bibit Ikan Nila Sistem Hapa Bertingkat di Halaman | Multi-hapa backyard nursery grading pond separating fragile `2 cm` fry into uniform `7–9 cm` pond-ready fingerlings. | Useful nursery stage, though overlaps species with prior tilapia episodes and lacks the dramatic egg-to-fry opening. |

- **Selection rationale:** Candidate #1 (**Bak Pemijahan & Pendederan Ikan Mas Koki**) hits every board criterion simultaneously: unmistakably inside `Hatchery and stock`, zero species overlap across all 32 existing episodes, core backyard aquaculture identity, and uniquely iconic 2.5D cutaway visuals (bright orange-white goldfish, trailing emerald *eceng gondok* roots dotted with golden eggs, live swirling *kutu air*, white sorting bowl, and sparkling 50-fish oxygen bags).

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

## Researched story chain (`SOURCES.md` C1–C9)

Grounded in [SOURCES.md](SOURCES.md):

1. **Hook — Premature bare tub (`s01`):** Place shallow round tub on bare yard corner, fill `~25 cm` water and release goldfish broodstock (`C1`) → next morning, eggs scattered on the bare floor are immediately eaten by the parents (`C1`).
2. **Round 1 (`s02`):** Adhesive eggs on bare floor get eaten → float dense water hyacinth (*eceng gondok*) so eggs cling to its roots, then lift the egg-laden roots into a separate hatching tub (`bak penetasan`) → eggs stay safely attached (`C2`).
3. **Round 2 (`s03`):** Day 2 still water lets white fungal fuzz (*jamur putih*) grow across crowded eggs → place a fine-bubble air stone (*batu aerator*) beneath the roots → oxygenated eggs stay clean and hatch cleanly (`C3`).
4. **Round 3 (`s04`):** Day 4 yolk sac runs out and crushed dry pellets just sink and rot because larval mouths are tiny → strain and feed live *kutu air halus* (*Moina/Daphnia*) → fry dart eagerly and fill their bellies (`C4`).
5. **Round 4 (`s05`):** Midday direct sun heats the shallow outdoor tubs and stresses fry → erect a bamboo frame with overhead paranet shade → dappled shade cools water steadily (`C5`).
6. **Round 5 (`s06`):** Heavy rain lifts water rapidly, nearly sweeping tiny fry over the rim → fit a fine-mesh screened overflow pipe (*pipa pelimpah berkasa halus*) below the rim → excess rain exits cleanly while fry remain safe (`C6`).
7. **Round 6 (`s07`):** Week 3 juvenile waste accumulates while strong powerhead pumps risk sucking in small fry → install an air-driven sponge filter (*filter spons*) and top up gently with overnight aged water (*air endapan*) from a side bucket → water clears safely (`C7`).
8. **Round 7 (`s08`):** Month 2 growth turns uneven and larger juveniles monopolize feed → sort with a smooth white sorting bowl (*mangkuk putih*) into a spacious right-side grow-out tub (`bak pembesaran`) → double tails flare uniformly (`C8`).
9. **Stable system (`s09`):** Continuous view under light rain and dappled sun proving steady cool temperature, active overflow/aeration/sponge filter, and plump uniform orange-white juveniles across the shaded station (`C1–C8`).
10. **Harvest & gross estimate (`s10`):** Month 3 packing of `100 ekor` juvenile goldfish (`~5–6 cm`) into **2 oxygen-inflated plastic bags** (`50 ekor/kantong`, Poltesa 2024 standard) on a side bench beside the finished station; world-anchored paper price tag (`100 ekor × Rp3.000 ≈ Rp300.000`, `estimasi pengepul hias / Des 2026`, conservative benchmark vs Molly Jaya Apr 2026 `Rp3.500–Rp5.000` & Tulungagung farmgate, `C9`).
11. **Golden-dusk wide closing (`s11`):** 5-plane parallax pull-out with congratulation, consecutive yellow `bikin di halaman`, and `@bikindihalaman.id` fade-in.

## Hook options (v1 — delegated selection under active `--automation`)

Rotated opening verb and connector away from recent board episodes (`kolam-patin-di-halaman`: `dirikan` + `terus`; `bak-ternak-guppy-halaman`: `tata` + `kemudian`; `boks-ternak-jangkrik-halaman`: `rakit` + `habis itu`).

1. **Option 1 — Bare round tub → egg cannibalism by broodstock (Recommended & Selected)**
   - **Mechanism:** Immediate visual betrayal — the very parents stocked to breed eat their own eggs overnight (`C1`), directly setting up the iconic *eceng gondok* root-transfer cutaway in Round 1.
   - **First verb / connector:** `taruh` / `lalu`
   - **Spoken opening:** `"Kalo kamu taruh bak di halaman, lalu kamu isi air dan induk koki, kamu sudah punya bak mas koki. Tapi besok paginya, telurnya habis dimakan induknya."` *(26 words; Sentence 1 = 19 words, predicted `7.5–8.2 s <= 10.0 s`; `"Tapi"` at word 20, predicted `7.8–8.6 s <= 12.0 s`.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare backyard corner with timber/brick runners, empty round tub, and water bucket; at `0.25 s`, 2-bone IK keeper places the round tub onto the runners.
   - **On-screen line:** Opening `78 px` Bricolage Grotesque 800 cover (**Bak pemijahan koki** / **di halaman sendiri** in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Still outdoor tub → stagnant white egg fungus**
   - **Mechanism:** Silent overnight fungal spoilage of eggs in stagnant water (`C3`).
   - **First verb / connector:** `siapkan` / `begitu`
   - **Spoken opening:** `"Kalo kamu siapkan bak di halaman, begitu kamu isi air dan induk koki, kamu sudah punya bak mas koki. Tapi dua hari kemudian, telurnya malah berjamur putih."` *(27 words; Sentence 1 = 19 words.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare yard corner with empty tub and bucket; keeper sets tub and pours water within `0.3 s`.
   - **On-screen line:** Cover **Bak pemijahan koki / di halaman sendiri** + progressive captions.

3. **Option 3 — Exposed outdoor tub → midday heat stress**
   - **Mechanism:** Shallow-water thermal shock under tropical midday sun (`C5`).
   - **First verb / connector:** `gelar` / `setelah itu`
   - **Spoken opening:** `"Kalo kamu gelar alas bak di halaman, setelah itu kamu isi air dan induk koki, kamu sudah punya bak mas koki. Tapi pas tengah hari, airnya cepat memanas."` *(28 words; Sentence 1 = 21 words.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare yard ground with wooden slats; keeper lays down the base slats within `0.3 s`.
   - **On-screen line:** Cover **Bak pemijahan koki / di halaman sendiri** + progressive captions.

- **Hook selection:** `hook_selection: auto` (agent choice under delegated `--automation`, not human approval). Selected **Option 1** because immediate egg-eating by the broodstock is uniquely dramatic, authentically *Hatchery and stock*, and motivates the signature floating *eceng gondok* root transfer in Round 1 while Options 2 and 3 become Rounds 2 and 4.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **237 spoken words** (`26 + 21 + 21 + 20 + 21 + 20 + 22 + 22 + 18 + 23 + 23`). `episode_qa.py --budget 252 --voice 5g0yKK2JwTRka0IG61Hh` reported no local `.media` cache yet (`budget again after its first take`); at the `2.4 words/s` planning default, `237` words predicts `98.8 s` raw speech / `~102.8 s` 1× master, and at Pribs's empirical `~2.33 words/s` pace (`kolam-patin-di-halaman`) predicts `101.7 s` raw / `~105.7 s` 1× master — comfortably centered inside `[90.0, 112.5] s` (`~82–85 s` delivered at `1.25×`). Will re-run `--budget` and reconcile exact timings after single-take synthesis.
- **First sentence & hook turn:** Sentence 1 = **19 words** (predicted `7.5–8.2 s <= 10.0 s`); `"Tapi"` arrives at word 20 (predicted `7.8–8.6 s <= 12.0 s`), and `"Tapi"` appears **only once** in the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (26-word 4-slot spoken line, Frame 0 bare yard corner + `0.25 s` tub placement, `78 px` Bricolage Grotesque 800 cover + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 237 spoken words continuously without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard goldfish hatchery builder throughout; every pronoun (`telurnya`, `induknya`, `akar bertelurnya`, `airnya`, `ekornya`, `filter sponsnya`) resolves cleanly from the preceding spoken noun; zero abbreviations or awkward technical symbols in spoken copy.
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard corner & empty tub/materials with `0.25 s` placement, `78 px` cover, and `46 px` captions.
  - `[pass]` `pictures-alone`: Ordered visual sub-beats across `s01–s11` depict the starter tub, all 7 shortfalls/fixes, oxygen-bag packing, and golden-dusk wide view without relying on text.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical sub-beats and state changes.
  - `[pass]` `motion-variety`: Planned shot scales alternate across cuts (`wide -> macro cutaway -> close cutaway -> macro cutaway -> medium-wide -> medium -> close cutaway -> wide -> wide-track -> medium -> wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `ear-test`: Cold read passed with zero unresolved pronouns, speaker shifts, or abbreviations.
  - `[pass]` `build-first`: 4-slot hook starts on bare materials (`taruh bak di halaman` / `lalu` / `isi air dan induk koki` / `bak mas koki` / `Tapi besok paginya, telurnya habis dimakan induknya.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause problem–improvement rounds (`20–22` words / `~8.4–9.4 s` each) across 7 distinct triggers, with `"Tapi"` strictly in the hook and 6 varied transitions (`Dua hari berselang`, `Hari keempat`, `Pas tengah hari`, `Begitu hujan deras turun`, `Masuk minggu ketiga`, `Masuk bulan kedua`).
  - `[pass]` `same-system`: All 7 upgrades accumulate visibly in the same shaded backyard hatchery station through `s11`.
  - `[pass]` `final-job`: `s09` proves the completed shaded 3-tub station coping steadily with sun and rain before monetization.
  - `[pass]` `income-scene`: `s10` packs `100 ekor` into 2 oxygen bags beside the finished station with world-anchored paper price tag (`100 ekor × Rp3.000 ≈ Rp300.000`, `estimasi pengepul hias / Des 2026`, gross estimate only).
  - `[pass]` `event-map`: 17 events carry the `~103–106 s` 1× runtime; every component is installed on screen by `"kamu"`.
  - `[pass]` `closing-lines`: Congratulation naming the built result + next-build question containing consecutive `"bikin di halaman"`, zero channel intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` locked in `#FFD44D` + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png` with no in-video end card.

## Visual storyboard (`video/STORYBOARD.md` & `video/boards/storyboard.png`)

- **Storyboard & craft lint:** `storyboard_lint.py --strict` passed (`0` errors, `0` warnings, `frame_count: 11`, `max_push_streak: 1`, `text_dominated_share: 0.0`); `episode_qa.py --stage storyboard` passed (`disclose: []`) before and after audio reconciliation and visual polish.
- **Separate T1 thumbnail:** `exports/thumbnail.png` (`1080 × 1920`, SHA-256 `7c27b187a68b3213e96215aabf93f2705c183a96d44aecad12f3bde40e6d04be`) — diagonal Before/After split (`AWAL` bare empty tub vs `HASIL` sunlit shaded goldfish hatchery cutaway + curved yellow arrow + `SATU BAK KOSONG` / `PANEN 100 MAS KOKI!` inside 1:1 crop); no in-video thumbnail end card appended.

## Audio synthesis, boundary placement & sound design

- **Narration provider & transport:** `tts_provider: elevenlabs`, `tts_transport: elevenlabs_api`, `tts_model: eleven_v4`, board voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `board_config`), single continuous take (`91.25 s`, `236` spoken words, `request_sha256: a2b44a0f9eb641d6c0bcff85327b5415c76f18bdde2148a4a3c0e3726c3f699a`).
- **Acoustic placement (`audio_boundaries.py`):** Placed untouched recording across 10 verified quiet inter-scene boundaries onto exact integer `30 fps` video frames (`100.000 s` 1× master = `2,400` frames @ `24 fps` = `80.000 s` delivered @ `1.25×` / `30 fps`), then normalized once (`-14.2 LUFS / -1.8 dBTP`) to `assets/audio/narration-placed.wav`. Verified `10/10` boundaries passed preflight, proof, and 24 fps master (`<= -45 dBFS` at every cut).
- **Sound design (`sound_design.py`):** `narration: use`, `bgm: none`, `sfx: use` — 51 frame-locked organic SFX cues from 14 CC0/Pixabay board assets, all strictly clear of `±0.22 s` around every scene cut. Verified `51/51` cues matched on rendered mixes with `32.33 dB` median vocal-band SNR and `0.0 s` severe masking.
- **Native listening (`listening: agent`):** Listened natively via `view_file` to the raw ElevenLabs take (`narration-a2b44a0f9eb641d6c0bc.mp3`), the 1× rendered proof mix (`proof-audio.mp3`), and the delivered `1.25×` mix (`delivered-1.25x-audio.mp3`) — clean Indonesian pronunciation, zero leaked delivery tags, clean inter-scene breaths, crisp pitch-preserved `1.25×` pacing, and zero vocal masking.

## Verification & independent subagent review (`video/REVIEW.md`)

- **Technical checks:** `npx hyperframes check --json` passed (`0` errors, `0` warnings, `contrast: 24/24`, `craft: 591 samples`); `dom_lint.py` passed (`11` scenes, `g5_fails: 0`, `readcheck_fails: 0`).
- **Independent jury (`independent_review: subagent`, fresh-context `research` subagent `a7d74c8519862c3bdf9cac6cd142ce7d`):**
  - **Pass 1 critique:** Passed `19/19` judged rules with `0` P0s, flagged `weakest_shot` (`s02_a` same-scale jump cut) and 6 P1 items (`hook_scroll_stop: 7.2`, `motion_choreography: 7.1`), and proposed `wow_upgrade` (animated underwater caustic light shafts + floor caustics + glass sheen + depth-split rear bay-gap bamboo posts + unified Tub 2 open-water continuity + `1.96×` macro punch on `s02_a`).
  - **Pass 2 re-review (after implementing `wow_upgrade` and all 6 P1 fixes, `composition_sha256: de384c7bb31d3b2869cc7588647829aa68cd2534e8ed783e60e9cd974dd00a1b`):** **APPROVED** for delivery render — **`19/19` judged rules `[pass]`**, **`0` open P0s**, **`wow_upgrade` confirmed on rendered pixels**, canonical 7-dimension jury scores: `style_fidelity 9.0`, `concept_wow 8.6`, `motion_craft 8.3`, `design_typography 9.1`, `finish_texture 8.9`, `sound_sync 8.6`, `technical 9.4` (mean **`8.84/10`**, min **`8.3/10 >= 7.5/10`**).
- **Verification gate:** `episode_qa.py --stage verification --dom-lint` **passed** (`disclose: []`).

## Final export & content package

- **Render fallback note:** Colab runtime-proxy returned HTTP 403 (`Forbidden`), so the pure 2D Canvas renders ran locally via `npx hyperframes render`; `colab_runner.py down` confirmed `0` active/orphaned Colab sessions.
- **Delivered video:** [`exports/bak-pemijahan-mas-koki-1.25x.mp4`](exports/bak-pemijahan-mas-koki-1.25x.mp4) — `1080 × 1920`, `30.0 fps` (`2,400` frames restamped 1:1 from `24 fps` 1× master `100.000 s`), exact **`80.000 s`**, H.264 High (`yuv420p`, CRF 17, `+faststart`) / AAC `48 kHz` `192 kbps`, `31,458,778` bytes (`30.00 MB`), SHA-256 `3662c5d9457b2436978e19ed23e3c5d222a38c9ee66064dd638fcdc7e06af363`, measured **`-14.03 LUFS`** / **`-2.78 dBTP`**.
- **Sidecar captions:** [`exports/bak-pemijahan-mas-koki-1.25x.srt`](exports/bak-pemijahan-mas-koki-1.25x.srt) — `43` cues at `1.25×`, `2,971` bytes, SHA-256 `db7ece85500f553d487208d1aa8dbf44cb016688cb003b420daf58d8309a8d5d`.
- **Export gate:** `episode_qa.py --stage export` **passed** (`disclose: []`, `empty-frames: 0`, `end-hold: 0.0 s`).
- **Content package:** [`CONTENT_PACKAGE.md`](CONTENT_PACKAGE.md) — shared Indonesian copy for Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, and Facebook `Bangun Di Halaman` (`affiliate: off`); recommended title `"Bikin Bak Pemijahan Ikan Mas Koki di Halaman"`.

## Google Drive upload (`drive_upload`)

- **Status:** `ok` (`env_source: doppler`, `4` uploaded / `0` updated / `0` skipped)
- **Synced at:** `2026-12-04T19:53:33Z`
- **Remote path:** `budidaya-di-halaman/bak-pemijahan-mas-koki`
- **Folder ID:** `1BbMoIZ2pgsN11nZOlajXgzfVOkxyp_Qg`
- **Folder URL:** https://drive.google.com/drive/folders/1BbMoIZ2pgsN11nZOlajXgzfVOkxyp_Qg
- **Synced files:**
  - `bak-pemijahan-mas-koki-1.25x.mp4` (`31,458,778` bytes, MD5 `918f2678af8feb585e0daad81e135f10`, `uploaded`)
  - `bak-pemijahan-mas-koki-1.25x.srt` (`2,971` bytes, MD5 `0a20d3d2b6b5f03055363111c25c8dc3`, `uploaded`)
  - `thumbnail.png` (`407,901` bytes, MD5 `a8defed3a69b7252543ff4e7616cbef3`, `uploaded`)
  - `CONTENT_PACKAGE.md` (`7,354` bytes, MD5 `745f12d53a20e5c3278c521cc4b92a41`, `uploaded`)

`stage: drive_upload`, `status: complete`, `next_action: manual publishing from Google Drive deliverables and review/merge of the GitHub PR to main`.

