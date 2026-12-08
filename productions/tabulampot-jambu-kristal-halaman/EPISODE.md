# Bikin Kebun Jambu Kristal Tabulampot di Halaman

## Brief

- **Slug:** `tabulampot-jambu-kristal-halaman`
- **Topic selection:** `topic_selection: user`. On `2026-12-08`, after reviewing the 10 zero-overlap affiliate topic candidates for `budidaya-di-halaman` (each paired with 1 unexpectedly useful hero product and Shopee Indonesia search keywords), the user confirmed **Topik 1: Bikin Kebun Jambu Kristal Tabulampot di Halaman** (*Related backyard builds* pillar) and supplied the verified Shopee affiliate link, product specification, and product photo (`image_2.png`).
- **Pillar rotation & insights alignment:** Checked all 47 existing `budidaya-di-halaman` entries via `topic_inventory.py --board budidaya-di-halaman` (47 Turso DB rows, 2 unrelated local untracked fiction folders, `origin/main`, and open PRs) and loaded `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 posts; `Premature Build -> Turn` averages `3.15×` median multiple and `77.2%` 3 s hold; top outliers include `rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `menara-cabai-poros-kompos` `48.9×` IG / `22.7×` overall, `kandang-panggung-ayam-kampung` `29.8×` FB). Rotates cleanly into ***Related backyard builds*** after `kolam-ikan-sidat-halaman` (*Backyard ponds*).
- **Overlap check:** `topic_inventory.py --board budidaya-di-halaman --check "jambu"` (`0` matches) and `--check "tabulampot"` (`0` matches). Zero existing episodes cover potted crystal guava (*Psidium guajava* 'Kristal'), tabulampot formative pruning, fruit thinning to 1–2 per twig, yellow mushroom-cap methyl-eugenol fruit-fly trap bottles hung 5 m away at the yard perimeter, foam-net + bottom-perforated plastic bagging, or botanical garlic-soap mealybug/sooty-mold control.
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides) and validated via `episode_qa.py --contract`.
- **Audience & POV:** Indonesian-speaking general viewers curious about productive backyard cultivation, addressed conversationally as `"kamu"` (sole builder/keeper at one sunlit yard corner). Purely editorial inside the video: zero store/brand names, zero spoken affiliate CTA, gross local harvest estimate only (`estimasi lapak lokal / Mar 2026`, `4 kg × Rp15.000 ≈ Rp60.000`), never mixing product purchase prices into the income scene and making no profit/payback promise.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH lighting/weather, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with **no in-video thumbnail end card**.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked via `narration.py --provider fish_audio --check-api` (`status: ok`, `transport: fish_audio_api`), paired with `align_narration.py` forced alignment on Colab GPU. Subtle natural delivery tags only (no `[whispering]` or `[sigh]`).
  - BGM: `none` (`CONTRACT.json` `audio.bgm: "none"`).
  - SFX: `use` — board Visual v6 organic SFX library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) with event-locked foley and subordinate diegetic yard/rain beds.
- **Destination accounts snapshot:** Inherited full default list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):
  - `instagram`: `@bikindihalaman.id`
  - `youtube`: `@bikindihalaman_id`
  - `facebook`: `Bangun Di Halaman`

## Shopee Affiliate Snapshot

```yaml
affiliate_mode: active (topic-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e
affiliate_products:
  - id: botol-perangkap-lalat-buah-teragenol
    name: Botol Perangkap Lalat Buah Tutup Corong Kuning (Teragenol + Atraktan Petrogenol)
    shopee_url: https://s.shopee.co.id/5qALpkOR2Z
    functional_specs: Tutup perangkap lalat buah berbentuk corong payung kuning yang dipasang ke botol air mineral bening biasa, dilengkapi stick kapas di bagian dalam untuk ditetesi cairan atraktan pemikat lalat buah (Petrogenol / metil eugenol), dan digantung sekitar 5 meter dari pohon buah agar lalat buah tertarik masuk menjauh dari tanaman.
    visual_notes: Bright yellow smooth domed mushroom rain-cap top with inward entry vents tucked beneath the brim, ribbed yellow screw collar gripping the neck of an unbranded clear plastic water bottle, pale cotton wick stick hanging straight down inside the bottle neck, dark trapped fruit flies accumulating at the clear bottle bottom. Draw clean and unbranded in animation without bottle labels or promotional logos.
    role: hero
```

## Execution, review & delivery policy

```text
execution_policy: automation
automation_after: topic
automation_state: active
activating_decision: user confirmed Topik 1 (Kebun Jambu Kristal Tabulampot di Halaman) and supplied verified Shopee affiliate URL (https://s.shopee.co.id/5qALpkOR2Z), product specs, and product screenshot (image_2.png) on 2026-12-08
human_review: none for subsequent work
pre_render_authorization: delegated by the user's --automation=after-topic instruction after topic acceptance
endpoint: drive_upload
until: none
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff
```

## Researched story chain

Grounded in [SOURCES.md](SOURCES.md) (`C1–C9`):

1. **Hook (`s01`):** Fill a large backyard pot with dense yard clay and plant a grafted crystal guava sapling (`C1`) → after three days of tropical rain, leaves droop nearly dying.
2. **Round 1 (`s02`):** Compact yard clay traps rainwater around guava roots (`C1`) → line pot bottom with broken red brick shards and loose burnt rice husk (*sekam bakar*) → water drains cleanly, leaves perk up.
3. **Round 2 (`s03`):** Month 3 stem shoots tall and leggy without fruiting branches (`C2`) → prune main leader tip so three balanced sunlit primary branches fan outward → flower buds emerge.
4. **Round 3 (`s04`):** Blossoms open, but young fruitlets drop from insufficient nutrition (`C3`) → drench potassium-rich generative fertilizer routinely around the root zone → young fruitlets hold firm.
5. **Round 4 (`s05`):** Month later, four crowded fruitlets cram onto one twig staying small (`C4`) → snip excess fruitlets leaving two best per branch → remaining fruits swell large and uniform.
6. **Round 5 — Hero Device (`s06`):** Fragrant developing fruits draw fruit flies stinging skins into maggot rot (`C5`) → fit the bright-yellow domed mushroom funnel trap cap holding an attractant-soaked cotton stick onto a clear bottle and hang it ~5 m away at the yard perimeter → fruit flies pull away from the tree into the bottle.
7. **Round 6 (`s07`):** Midday glare scorches fruit skin dull and backyard birds peck exposed guavas (`C6`) → wrap each fruit in white foam mesh (*jaring busa*) and bottom-perforated clear plastic (*brongsong*) → skins ripen spotless bright lime-green.
8. **Round 7 (`s08`):** Approaching harvest, white mealybugs (*kutu putih*) under leaves trigger black sooty mold (*embun jelaga*) (`C7`) → spray diluted garlic infusion with a drop of liquid soap → leaves rinse bright and glossy.
9. **Stable system (`s09`):** Continuous lateral wide track from the perimeter yellow-cap trap bottle across the thriving drained 3-branch crystal guava tabulampot coping through passing rain and sun.
10. **Monetization (`s10`):** Unwrap and weigh conservative `4 kg` first harvest (`C8`, midpoint of `3–5 kg/tree`) beside the finished pot with world-anchored price tag `4 kg × Rp15.000 ≈ Rp60.000` (`estimasi lapak lokal / Mar 2026`, `C9`, gross estimate only, zero product purchase prices mixed in).
11. **Closing (`s11`):** Golden-dusk 5-plane parallax pull-out with congratulation naming the tabulampot and trap, consecutive yellow `bikin di halaman`, and subtle `@bikindihalaman.id` (separate T1 Before/After `exports/thumbnail.png`, no in-video end card).

## Hook options & delegated selection

Drafted 5 hook candidates internally inside Editorial v10's 4-slot pattern (`premature-build-turn`), rotating the opening verb and connector away from preceding `para-para-anggur-halaman` (`rakit`/`terus`), and scored via `script_lint.py`. Top 3 distinct options surfaced:

1. **Option 1 — Backyard Clay Pot & Three-Day Rain Wilting (`isi` / `lalu`) [Recommended & Selected under active `--automation=after-topic`]**
   - **Formula:** `premature-build-turn` (`Premature Build -> Turn`, `retention` layer; `episode_qa.py --stage script` **`79 / STRONG`**: `ADDRESS 100`, `BREVITY 100`, `STAKES 86`, `CURIOSITY 84`, `SPECIFICITY 66`, `warnings: []`, `issues: []`).
   - **`fails_when` check:** Passes — Frame 0 starts on bare yard corner, empty planter pot, clay pile, and polybag sapling (`0.25 s` first soil scoop), Sentence 1 ends at 18 words (`7.50 s <= 10.0 s`), `"Tapi"` lands at word 19 (`7.50 s <= 12.0 s`), and the drainage cause waits for `s02`.
   - **Working title + cover hypothesis:** Working title: *Bikin Kebun Jambu Kristal Tabulampot di Halaman* · Opening cover (`<= 4` words): `JAMBU KRISTAL` / `PANEN 4 KG!` · T1 thumbnail: `POT KOSONG` / `PANEN JAMBU!`.
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu isi pot pakai tanah kebun, lalu kamu tanam bibit jambu kristal, kamu sudah punya kebun jambu. Tapi tiga hari hujan, daunnya malah layu nyaris mati."`
   - **Frame 0 & `< 1.0 s` motion:** Bare sunlit yard corner with empty large pot, yard clay mound, and polybag guava sapling; at `t = 0.25 s`, 2-bone IK keeper shovels clay into the pot, plants the sapling, then 3-day storm waterlogging turns leaves limp.
   - **On-screen line:** `JAMBU KRISTAL` / `PANEN 4 KG!` (`78 px` Bricolage Grotesque 800 on soft top scrim, `"PANEN 4 KG!"` in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Planter Bag & Week-Long Leaf Drop (`isi` / `habis itu`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `70 WORKABLE`).
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu isi planter bag tanah halaman, habis itu kamu tanam bibit jambu, kamu sudah punya kebun jambu. Tapi seminggu hujan, daunnya malah rontok nyaris mati."`
   - **Assessment:** Equally crisp structure, but drops `"kristal"` from the opening spoken line and uses English loanword `"planter bag"` where pure Indonesian `"pot"` reads cleaner for TTS.

3. **Option 3 — Terrace Pot & Fruit-Fly Maggot Turn (`letakkan` / `kemudian`)**
   - **Formula:** `premature-build-turn` (`script_lint.py` standalone `69 WORKABLE`).
   - **Spoken opening (27 words; S1 = 18 words):**
     `"Kalo kamu letakkan pot besar di teras, kemudian kamu tanam bibit jambu kristal, kamu sudah punya kebun jambu. Tapi pas buah muncul, isinya malah busuk berbelatung."`
   - **Assessment:** Jumps straight to fruiting-stage pest attack, skipping the realistic chronological buildup (drainage, formative pruning, flower hold, fruit thinning) that makes the hero trap reveal land even harder in Round 5.

- **Selection (`hook_selection: auto`, agent choice under active `--automation=after-topic`):** Selected **Option 1** (`isi` / `lalu`, `Formula: premature-build-turn`) for its crisp 18-word Sentence 1 (`7.5 s`), pure Indonesian TTS clarity (`pot`, `bibit jambu kristal`), clean verb/connector rotation, `79 / STRONG` script-gate verdict (`warnings: []`), and chronological arc building cleanly from root drainage to the hero yellow-cap fruit-fly trap cutaway in `s06`.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Pre-TTS script gate (`episode_qa.py --stage script`):** **`passed`** ([quality-gate-script.json](verification/quality-gate-script.json), `verdict: 79 / STRONG`, `ADDRESS: 100`, `BREVITY: 100`, `STAKES: 86`, `CURIOSITY: 84`, `SPECIFICITY: 66`, weakest: `SPECIFICITY`, `warnings: []`, `disclose: []`, `throat-clearing: 0`, `voice-guardrails: clean`).
- **Spoken word count & budget:** **237 words** counted by `episode_qa.py --stage script` across 11 scenes (`s01–s11`: `27 + 20 + 20 + 20 + 21 + 22 + 20 + 20 + 17 + 22 + 22` plus split tokens). `episode_qa.py --budget 235 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this fresh clone (`budget again after its first take`); calibrated against Fish Audio Liam's observed `2.27–2.39 words/s` pace across `para-para-anggur-halaman` and `kandang-murai-batu-halaman`, `235–237` words predicts `~98.3–104.4 s` raw speech + `~3.8 s` inter-scene pauses = **`~102.1–108.2 s` at 1×** (`~81.7–86.6 s` delivered at `1.25×` — safely inside `[90.0, 112.5] s`).
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`7.50 s <= 10.0 s` at `2.4 wps`); `"Tapi"` lands at word 19 (`7.50 s <= 12.0 s`) and appears **strictly once** across the script.
- **Story loop summary:** Opening loop (`s01` rain wilting), cascading single-cause problem–improvement re-hooks across `s02–s08` (`s04` flower drop & `s07` sunscald/birds flagged explicitly as rehooks; `s06` hero fruit-fly trap cutaway), stable proof (`s09`), gross local harvest estimate (`s10`), and closing congratulation (`s11`).
- **Cold-read & POV continuity check:** Read all spoken lines sequentially without visual cues. `"kamu"` resolves cleanly to the sole backyard builder/keeper; every pronoun (`daunnya`, `batangnya`, `buahnya`, `kulit`, `perangkap lalatnya`) resolves from its preceding noun; all 8 build/fix verbs rotate cleanly (`isi`, `alasi`, `pangkas`, `kocor`, `gunting`, `pasang`, `bungkus`, `semprot`); every spoken number (`tiga`, `ketiga`, `empat`, `dua`, `empat`, `lima belas ribu`, `enam puluh ribu`) is spelled naturally for Indonesian TTS; zero brand/store mentions, zero spoken affiliate CTAs, zero banned phrases, zero profit promises.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 opens on empty pot, yard clay, and sapling (`0.25 s` first shovel action) under `78 px` cover `JAMBU KRISTAL` / `PANEN 4 KG!`.
  - `[pass]` `pictures-alone`: Visual beats across `s01–s11` show clay fill, broken-brick/burnt-husk drain cutaway, canopy pruning, potassium drench, macro fruit thinning, yellow-cap funnel trap bottle cutaway, foam-net + plastic bagging, garlic-soap mealybug rinse, stable yard proof, 4 kg harvest weighing, and golden-dusk closing.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical actions/state transitions.
  - `[pass]` `motion-variety`: Shot scales alternate cleanly across boundaries (`max_same_shot_run <= 2`).
  - `[pass]` `subject-scale`: Planter pot cutaway, pruned canopy, macro fruit branch, hero trap bottle cutaway, bagged guavas, hanging scale, and price tag span `>= 40%` (`65–85%` in macro cutaways) above `y = 1380`.
  - `[pass]` `ear-test`: Cold-read passes cleanly from spoken audio alone.
  - `[pass]` `build-first`: Exact 4-slot hook (`isi` / `lalu` / `kebun jambu` / `Tapi tiga hari hujan, daunnya malah layu nyaris mati.`) starting on visibly empty pot & raw yard clay.
  - `[pass]` `shortfall-before-fix`: 7 distinct single-cause rounds (`20–22` words / `~8.6–9.5 s` each at 1×) across 7 distinct triggers, `"Tapi"` strictly once (`s01`), varied transitions (`Tanah padat`, `Masuk bulan ketiga`, `Giliran bunga mekar`, `Sebulan jalan`, `Pas buah harum`, `Masalahnya`, `Menjelang panen`).
  - `[pass]` `same-system`: Same backyard corner accumulates all 7 visible upgrades through `s11`.
  - `[pass]` `final-job`: `s09` shows the complete tabulampot and distant yellow-cap trap coping across rain and sun before monetization.
  - `[pass]` `income-scene`: `s10` weighs `4 kg` beside the finished tabulampot with world-anchored price tag `4 kg × Rp15.000 ≈ Rp60.000` (`estimasi lapak lokal / Mar 2026`), zero profit/payback promise and zero affiliate price mixed in.
  - `[pass]` `event-map`: 17 visible events mapped (`hook` + 14 round problems/improvements + `stable check` + `income`).
  - `[pass]` `closing-lines`: Congratulation naming the tabulampot & trap + next-build question with consecutive `"bikin di halaman"`, zero channel intro or follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` stays `#FFD44D` yellow + `@bikindihalaman.id` fades in; separate T1 Before/After `exports/thumbnail.png` with no in-video end card.

## Stage log

- `brief`: complete (`2026-12-08`) — slug claimed (`tabulampot-jambu-kristal-halaman`), contract snapshotted & validated (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides), ad-hoc Shopee affiliate hero product snapshotted (`https://s.shopee.co.id/5qALpkOR2Z`).
- `research`: complete (`2026-12-08`) — [SOURCES.md](SOURCES.md) verified `C1–C9`.
- `script`: complete (`2026-12-08`, `episode_qa.py --stage script` **passed**, `verdict: 79 / STRONG`, `warnings: []`, `disclose: []`) — [SCRIPT.md](SCRIPT.md).
- `storyboard`: complete (`2026-12-08`, `storyboard_lint.py --strict` **passed**, `npx hyperframes check` `ok: true` / `0` lint / `0` runtime / `0` layout / `19/19` contrast, `episode_qa.py --stage storyboard` **passed**, `disclose: []`, [quality-gate-storyboard.json](video/verification/quality-gate-storyboard.json)) — [STORYBOARD.md](video/STORYBOARD.md), [storyboard.png](video/boards/storyboard.png), [thumbnail.png](exports/thumbnail.png).
- `audio`: complete (`2026-12-08`, `tts_provider: fish_audio`, `tts_transport: fish_audio_api`, `tts_model: s3-pro-free`, Fish Audio **Liam** `f74eaa8696fe42d8aa6fabdfe4f1a9fd`, raw `97.567 s` / `237` words, `listening: agent` native playback verified zero leaked tags & clean pronunciation; GPU forced alignment on Colab `T4` `ctc_wav2vec2_forced`; `audio_boundaries.py` **passed** across 10 shared 24fps/30fps quiet cuts with `>= 241.7 ms` incoming / `>= 308.3 ms` outgoing quiet; total 1× `104.333 s` -> `83.467 s` at `1.25×`; Hook S1 end `5.895 s`, `"Tapi"` turn `6.520 s`, `s10` tag hold `3.134 s`; `bgm: none`, `sfx: use` with `44` organic cues across `15` board assets including `sfx-s10-ambience`, `sound_design.py --check` **passed**) — [STORYBOARD.md](video/STORYBOARD.md).
- `production`: complete (`2026-12-08`, all 11 Visual v6 scenes + 33-group 2-line progressive captions + narration + 44 SFX clips synced to measured `video/timing.json`).
- `verification`: complete (`2026-12-08`, `composition_sha256: c749010e0e6ed8b20951607244a10a8c29febe17a02d31265a0dfdcbab92e7c1`, `hyperframes check` `ok: true` `0/0`, `dom_lint.py` **passed** `0` fails/warnings/readcheck fails, headless Chrome `0/33` 2-line caption overflow, `audio_boundaries.py --export` `10/10` **passed**, `sound_design.py --export` `44/44` cues `<= 0.02 ms` / `34.38 dB` median vocal SNR / `0.0 s` severe masking, `listening: agent` native playback verified; Independent Film Jury Pass 1 `REVISE` -> Pass 2 `REVISE` -> Pass 3 **`PASS FOR DELIVERY`** with all 7 dimensions `8.2–8.6 / 10` and `19/19` judged rules `[pass]`; `episode_qa.py --stage verification --dom-lint` **passed**, `disclose: []`, [quality-gate-verification.json](video/verification/quality-gate-verification.json)) — [REVIEW.md](video/REVIEW.md).
- `export`: complete (`2026-12-08`, 1× `delivery` 24 fps master rendered on Colab `ce-cpu` via `beginframe capture` & immediately torn down [`Active assignments: 0`], `audio_boundaries.py --export` `10/10` **passed** & `sound_design.py --export` `44/44` **passed** on 1× master; locally retimed 1:1 frame-exact to `1.25×` / `30 fps` [`2,504` frames, `83.467 s`, BT.709 H.264 High CRF 17, `28,611,632 B`, MD5 `fe6f594cbe04d08ca3db8c1d92655f70`], pitch-kept `atempo=1.25` + two-pass linear EBU R128 **`-14.00 LUFS` / `-2.89 dBTP`**, `33`-cue UTF-8 `.srt` [`2,639 B`, MD5 `b455374c9e176331d8ff4cdaa007e78f`], standalone T1 `thumbnail.png` [`359,064 B`, MD5 `afff10e937b53d4cb1c519f1379bd4df`]; `episode_qa.py --stage export` **passed**, `disclose: []`, [quality-gate-export.json](video/verification/quality-gate-export.json)).
- `content_package`: complete (`2026-12-08`, shared package for IG `@bikindihalaman.id`, YT `@bikindihalaman_id`, FB `Bangun Di Halaman`, recommended title `Jambu Kristal di Halaman: 7 Perbaikan Akar sampai 4 Kg` [`54 chars`, `100/100`], caption `1,734 chars`, `5` hashtags, no-price Shopee affiliate hero product block + `Catatan:` disclosure + copy-ready `### Pinned Comment`; `episode_qa.py --stage package` **passed** `disclose: []`, `affiliate.py check-package` **ok** `errors: []`, `warnings: []`, [quality-gate-package.json](video/verification/quality-gate-package.json)) — [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md).
- `drive_upload`: complete (`2026-12-08T10:54:08Z`, `gdrive.py sync tabulampot-jambu-kristal-halaman`, `4` uploaded / `0` updated / `0` skipped, verified via Doppler credentials).

## Google Drive Deliverables

- **Drive Folder:** [budidaya-di-halaman/tabulampot-jambu-kristal-halaman](https://drive.google.com/drive/folders/1V71opmDSgGaf857TnmxRt-4D6a3iSSYa)
- **Folder ID:** `1V71opmDSgGaf857TnmxRt-4D6a3iSSYa`
- **Remote Path:** `budidaya-di-halaman/tabulampot-jambu-kristal-halaman`
- **Synced At:** `2026-12-08T10:54:08Z`

| File | Action | Drive File ID | Size | MD5 |
| --- | --- | --- | --- | --- |
| `tabulampot-jambu-kristal-halaman-1.25x.mp4` | `uploaded` | `1iypV2KmVN5N2zpOxo7ElT-gatCtdJrTM` | `28,611,632 B` | `fe6f594cbe04d08ca3db8c1d92655f70` |
| `tabulampot-jambu-kristal-halaman-1.25x.srt` | `uploaded` | `1r77ZTQAxVfrXTqPd6G-Xq8Neo3UmuOop` | `2,639 B` | `b455374c9e176331d8ff4cdaa007e78f` |
| `thumbnail.png` | `uploaded` | `1I8r0nEzy0MbA7AWAYI3krSpBeGOE9JQ0` | `359,064 B` | `afff10e937b53d4cb1c519f1379bd4df` |
| `CONTENT_PACKAGE.md` | `uploaded` | `1FDYP9z75skk4J_Q40-vO8J77SP3MMjHw` | `6,254 B` | `def299f7123fd3a203eb660d22717be1` |

## Next action

- Complete — deliverables uploaded to Google Drive for manual upload across Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`); Git-archive records committed and PR opened to `main`.
