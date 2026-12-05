# Bikin Kolam Ikan Gabus di Halaman

## Brief

- **Slug:** `kolam-ikan-gabus-di-halaman`
- **Topic selection:** `topic_selection: auto` (delegated via `--topic=auto --automation` constrained to the **Backyard ponds** pillar: `"pilih topik dari pilar Backyard ponds"`). Evaluated 10 distinct *Backyard ponds* candidates below and selected Recommended Candidate #1: **Kolam Batako Terpal Ikan Gabus (*Channa striata*) di Halaman**.
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: bae725df69ef8002274d859c233185ea83e60dc466ef2e5872485418ab5b15ce`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [contract](../../boards/budidaya-di-halaman/CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json), copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`) and validated with `episode_qa.py --contract`.
- **Overlap check:** Ran `topic_inventory.py --board budidaya-di-halaman` and `--check "gabus"`, plus `gh pr list --state open` (0 open PRs). Inspected all 25 existing `budidaya-di-halaman` productions across `TRACKER.json` and `origin/main`. Prior *Backyard ponds* episodes cover catfish (`kolam-lele-di-halaman`, `akuaponik-lele-dan-kangkung`), swamp eel (`kolam-belut-dalam-drum`), giant gourami (`kolam-gurame-di-halaman`), redclaw crayfish (`kolam-lobster-air-tawar`, `kolam-lobster-di-halaman`), Pangasius (`kolam-patin-di-halaman`), Nile tilapia (`minapadi-nila-di-halaman`, `jejak-kotoran-kolam-nila`), and flood-and-drain aquaponics (`aquaponik-pasang-surut`). Zero episodes cover **ikan gabus (*Channa striata*)**, a **stacked concrete-block (*batako*) lined pond**, or the **floating *eceng gondok* → surface-breathing choke → floating PVC corral ring** causal chain.
- **Audience & POV:** Indonesian-speaking general viewers curious about backyard cultivation, addressed as `"kamu"` (the sole builder/keeper at one consistent yard corner). Framed strictly as a `~2 × 1,5 × 0,9 m` (`3 m²`) backyard setup with a gross market estimate and zero profit/payback claims.
- **Format & runtime target:** Vertical 9:16 (`1080 × 1920`, `30 fps` delivered at `1.25×` from a `24 fps` 1× master). 1× composition window `90.0–112.5 s` (`72.0–90.0 s` delivered at `1.25×`). Separate `exports/thumbnail.png` (T1 Before/After Diagonal Split) delivered for manual cover upload with no in-video thumbnail end card.
- **Audio plan (inherited from board contract):**
  - Narration: `use` — board default ElevenLabs voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`) from [AUDIO.json](../../boards/budidaya-di-halaman/AUDIO.json) with `eleven_v4`.
  - BGM: `none` for the entire episode per board contract.
  - SFX: `use` — event-locked organic SFX from [board SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json) plus low-gain diegetic yard/rain/water beds subordinate to speech.
- **Affiliate mode:** `off` (not requested).

## Topic discovery shortlist (`topic_selection: auto`, Backyard ponds pillar)

1. **Kolam Batako Terpal Ikan Gabus (*Channa striata*) di Halaman *(Recommended & Selected)*** — Build a backyard concrete-block (*batako*) lined pond for striped snakehead, evolving from bare yard blocks through jump-escape framed mesh lid, floating *eceng gondok* shade/shelter, floating PVC corral ring when hyacinth blocks surface air-breathing, high-protein floating pellets, screened freeboard rain overflow, size-grading netted divider against cannibalism, and bottom sludge drain to a first `10 kg` harvest.
2. **Kolam Ikan Mas (*Cyprinus carpio*) Berfilter Ember Berjenjang di Halaman** — Backyard lined pond for common carp pairing a bare-yard starter tank with a DIY 3-tier stacked-bucket mechanical/biofilter waterfall to counter bottom-rooting turbidity and high oxygen demand.
3. **Kolam Udang Galah (*Macrobrachium rosenbergii*) Shelter Waring Vertikal di Halaman** — Backyard giant freshwater prawn pond adding hanging vertical waring curtains for molting shelter, aeration, rain overflow, and selective harvest of dominant blue-claw males.
4. **Kolam Bioflok Bundar Mini Ikan Nila (*Oreochromis niloticus*) di Halaman** — Compact 2 m circular wiremesh bioflok pond with conical center drain, continuous bottom aeration, and probiotic-molasses floc balancing.
5. **Kolam Ikan Bawal Air Tawar (*Colossoma macropomum*) Dinding Anti-Gigit di Halaman** — Backyard pond for sharp-toothed freshwater pomfret solving liner-biting punctures with smooth double walls, shielded hoses, and omnivorous leaf-plus-pellet feeding.
6. **Kolam Ikan Sidat (*Anguilla bicolor*) Dinding Licin & Pipa Gelap di Halaman** — Backyard circulating clean-water pond for freshwater eel (*sidat*) with wet-wall climb guards, dark PVC tunnels, and nocturnal feeding.
7. **Kolam Ikan Tawes (*Barbonymus gonionotus*) Pakan Daun & Azolla di Halaman** — Backyard herbivorous silver barb pond addressing startle-jumping, leaf/azolla feeding rings, and dawn dissolved-oxygen dips.
8. **Kolam Ikan Koi Mini Berfilter 3-Chamber di Halaman** — Compact ornamental koi grow-out pond evolving a 3-chamber gravity filter, algae shade net, bottom drain, and jump mesh.
9. **Kolam Ikan Sepat Siam (*Trichopodus pectoralis*) Air Tenang di Halaman** — Low-energy backyard calm-water pond for snakeskin gourami combining plankton conditioning, submerged aquatic plants, and rain overflow control.
10. **Kolam Toren Potong Ikan Nila Merah Sistem RAS di Halaman** — Ultra-compact halved-tank recirculating pond for red tilapia adding a radial solids trap, moving-bed biofilter, and airlift return.

- **Selection rationale:** Candidate #1 (*Kolam Batako Terpal Ikan Gabus*) has zero overlap with all 30 existing episodes, features a visually distinct stacked grey *batako* masonry pond wall (breaking away from repeated timber-frame tarp ponds), leverages high Indonesian audience recognition for *ikan gabus*, and delivers a standout causal round where Round 2's floating *eceng gondok* directly causes Round 3's surface-breathing blockage, solved cleanly by a floating PVC corral ring.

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

## Researched story chain (`SOURCES.md` C1–C10)

1. **Hook — Premature open *batako* pond (`s01`):** Stack grey concrete blocks (*batako*) in a bare yard corner, line with tarpaulin, fill water near the top, release juvenile *ikan gabus* (`C1`) → next morning fish leap over the open rim onto the wet grass (`C2`).
2. **Round 1 (`s02`):** Agile jumping + high water level (`C2`) → lower waterline for `~35 cm` dry *freeboard* and fit a taut framed mesh lid (*tutup jaring berbingkai*) → leaping gabus bounces safely back inside.
3. **Round 2 (`s03`):** Midday open glare stresses shy ambush predator gabus into huddled corners (`C3`) → float *eceng gondok* (water hyacinth) on the surface → cool dappled shade & dangling roots calm the fish.
4. **Round 3 (`s04`, causal side-effect of Round 2):** Two weeks later, *eceng gondok* overgrows the entire surface, making it hard for labyrinth-breathing gabus to surface for air (`C4`) → thin excess and corral plants inside a floating white PVC ring (`~30%` cover) → open breathing zone restored.
5. **Round 4 (`s05`):** At feeding time, carnivorous gabus ignores ordinary dry pellets until they rot at the bottom (`C5`) → switch to measured high-protein floating pellets (`30–40%` protein) tossed in the open zone → gabus darts out from under roots and snaps them clean.
6. **Round 5 (`s06`):** Heavy rain rapidly lifts water toward the mesh lid, erasing jump freeboard (`C6`) → install a mesh-screened overflow pipe through the side wall → excess rainwater vents while safe freeboard holds.
7. **Round 6 (`s07`):** Month 2 uneven growth triggers cannibalism (`C7`) → scoop-sort by size and split the pond with a netted *waring* divider (*sekat waring*) → growth stays even without biting.
8. **Round 7 (`s08`):** Settled bottom waste turns calm water cloudy and foul (`C8`) → add a screened bottom drain valve to flush `~20–30%` bottom water to yard plants and top up cleanly → pond water clears.
9. **Stable system (`s09`):** Unified living-world test across sun and rain showing shaded water, 30% corralled hyacinth, open breathing zone, safe overflow, netted divider, clean bottom, and healthy mottled gabus (`C1–C8`).
10. **Harvest & gross estimate (`s10`):** Month 6 scoop and hanging weigh-in beside the finished *batako* pond: `10 kg × Rp45.000 ≈ Rp450.000`, `estimasi harga pasar / Des 2026` (conservative midpoint of TPI Meulaboh Dec 2026 normal `Rp40.000–Rp50.000/kg` & Palembang normal `Rp50.000/kg`, gross estimate only, `C9–C10`).
11. **Golden-dusk wide closing (`s11`):** 5-plane parallax pull-out over the completed dusk yard with congratulation, consecutive yellow `bikin di halaman`, and `@bikindihalaman.id` fade-in.

## Hook options (v1 — delegated selection under active `--automation`)

Rotated opening verb and connector away from recent board episodes (`kolam-patin-di-halaman` & `kandang-kelinci-pisah-urin`: `dirikan` + `terus`; `kolam-lobster-di-halaman`: `susun` + `lalu`).

1. **Option 1 — Open *batako* tarp pond → next-morning jump onto the grass (Recommended & Selected)**
   - **Mechanism:** Species-defining leaping escape behavior of *Channa striata* (`C2`) right after premature full-water stocking, visually dramatic in Frame 0–10 s and directly motivating Round 1's *freeboard* + framed mesh lid.
   - **First verb / connector:** `tumpuk` / `habis itu`
   - **Spoken opening:** `"Kalo kamu tumpuk batako di halaman, habis itu kamu pasang terpal dan lepas bibit gabus, kamu sudah punya kolam gabus. Tapi besok paginya, ikannya melompat ke rumput."` *(27 words; Sentence 1 = 20 words, predicted `8.0–8.6 s <= 10.0 s`; `"Tapi"` at word 21, predicted `8.5–9.1 s <= 12.0 s`.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare backyard corner with scattered grey concrete blocks (*batako*) and folded teal tarpaulin; at `0.25 s`, 2-bone IK keeper lifts and stacks the first *batako* course.
   - **On-screen line:** Opening `78 px` Bricolage Grotesque 800 cover (**Kolam ikan gabus** / **di halaman sendiri** in `#FFD44D`) + `46 px` DM Sans 800 progressive captions.

2. **Option 2 — Open sunlit *batako* pond → midday glare stress**
   - **Mechanism:** Shy ambush-predator stress in bare sunlit water (`C3`).
   - **First verb / connector:** `tata` / `setelah itu`
   - **Spoken opening:** `"Kalo kamu tata batako di sudut halaman, setelah itu kamu lapisi terpal dan isi bibit gabus, kamu sudah punya kolam gabus. Tapi pas tengah hari, ikannya stres di pojok."` *(29 words; Sentence 1 = 21 words.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare yard corner with concrete blocks; keeper aligns block perimeter within `0.3 s`.
   - **On-screen line:** Cover **Kolam ikan gabus / di halaman sendiri** + progressive captions.

3. **Option 3 — Starter *batako* pond → dry pellet refusal & foul bottom**
   - **Mechanism:** Carnivorous feed rejection causing water spoilage (`C5`).
   - **First verb / connector:** `susun` / `begitu`
   - **Spoken opening:** `"Kalo kamu susun batako jadi bak, begitu kamu isi air dan tebar pelet buat gabus, kamu sudah punya kolam gabus. Tapi pakannya malah utuh membusuk di dasar."` *(28 words; Sentence 1 = 20 words.)*
   - **Frame 0 & `< 1.0 s` motion:** Bare yard blocks and liner; keeper sets wall blocks and pours water within `0.3 s`.
   - **On-screen line:** Cover **Kolam ikan gabus / di halaman sendiri** + progressive captions.

- **Hook selection:** `hook_selection: auto` (agent choice under delegated `--automation`, not human approval). Selected **Option 1** because *ikan gabus* jumping out onto the grass is instantly legible even muted, uses a completely fresh verb/connector pair (`tumpuk` / `habis itu`), and launches the visual chain cleanly while Options 2 and 3 become Rounds 2 and 4.

## Script check (`SCRIPT.md` v1 — agent-verified under active automation)

- **Spoken word count & budget:** **233 spoken words** (`27 + 21 + 21 + 21 + 20 + 20 + 19 + 21 + 16 + 25 + 22`). `episode_qa.py --budget 250 --voice 5g0yKK2JwTRka0IG61Hh` reported no local `.media` cache yet (`budget again after its first take`); at the `2.4 words/s` planning default, `233` words predicts `97.1 s` raw speech (`~101.6 s` 1× with breath seams and price-tag hold, dead center in `[90.0, 112.5] s`), and at Pribs's empirical `2.33 words/s` pace from `kolam-patin-di-halaman` predicts `100.0 s` raw speech (`~104.5 s` 1× / `~83.6 s` delivered at `1.25×`). Will re-run `--budget` after single-take synthesis.
- **First sentence & hook turn:** Sentence 1 = **20 words** (predicted `8.0–8.6 s <= 10.0 s`); `"Tapi"` arrives at word 21 (predicted `8.5–9.1 s <= 12.0 s`), and `"Tapi"` appears **only once** in the entire script.
- **Selected hook's three parts:** Recorded under Option 1 above (27-word 4-slot spoken line, Frame 0 bare yard corner with *batako* + `0.25 s` stacking action, `78 px` Bricolage Grotesque 800 cover + `46 px` progressive captions).
- **Cold-read & POV continuity check:** Read all 233 spoken words continuously without headings or visual cues. `"kamu"` resolves unambiguously to the single backyard gabus builder throughout; every pronoun (`ikannya`, `gabusnya`, `airnya`, `pakannya`, `yang kecil`, `pertumbuhannya`, `kolamnya`, `dasarnya`) resolves cleanly from the preceding spoken noun; zero raw units or abbreviations appear in speech.
- **Contract judged rules concerning the script:**
  - `[pass]` `hook-frame`: Frame 0 shows bare yard corner with grey *batako* blocks and folded tarp, `0.25 s` stacking motion, `78 px` cover, and `46 px` captions.
  - `[pass]` `pictures-alone`: Ordered visual sub-beats across `s01–s11` show the starter *batako* build, all 7 shortfalls/fixes, harvest scoop/weigh-in, and golden-dusk wide view without relying on narration.
  - `[pass]` `event-density`: All 11 scenes carry 2–3 distinct physical sub-beats and observable state changes.
  - `[pass]` `motion-variety`: Shot scales alternate cleanly across cuts (`wide -> macro cutaway -> medium-wide -> close cutaway -> medium cutaway -> wide -> close cutaway -> macro cutaway -> wide -> medium -> wide pull-out`, max same-shot run = `1 <= 2`).
  - `[pass]` `ear-test`: Cold read passed with zero unresolved pronouns, speaker shifts, or abbreviations.
  - `[pass]` `build-first`: 4-slot hook starts on bare materials (`tumpuk batako di halaman` / `habis itu` / `pasang terpal dan lepas bibit gabus` / `kolam gabus` / `Tapi besok paginya, ikannya melompat ke rumput.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause problem–improvement rounds (`19–21` words / `~8–9 s` each) across 7 distinct triggers including a causal side-effect round (Round 3 from Round 2's *eceng gondok*), with `"Tapi"` strictly in the hook and 6 varied transitions (`Pas tengah hari`, `Dua minggu jalan`, `Pas jam makan`, `Begitu hujan deras turun`, `Masuk bulan kedua`, `Lama-lama`).
  - `[pass]` `same-system`: All 7 upgrades accumulate visibly on the same grey *batako* lined pond in one backyard corner through `s11`.
  - `[pass]` `final-job`: `s09` proves the completed pond coping steadily with sun and rain before monetization.
  - `[pass]` `income-scene`: `s10` weighs `10 kg` beside the finished pond with world-anchored paper price tag (`10 kg × Rp45.000 ≈ Rp450.000`, `estimasi harga pasar / Des 2026`, gross estimate only).
  - `[pass]` `event-map`: 17 events carry the `~104 s` 1× runtime; every component is installed on screen by `"kamu"`.
  - `[pass]` `closing-lines`: Congratulation naming the built result + next-build question containing consecutive `"bikin di halaman"`, zero channel intro, zero follow CTA.
  - `[pass]` `closing-signature`: Consecutive `"bikin di halaman"` locked in `#FFD44D` + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png` with no in-video end card.

## Storyboard, Audio & Visual Verification

- **Visual storyboard (`stage: storyboard`):** Built deterministic Visual v6 diorama engine (`video/assets/js/gabus-world.js`), `video/STORYBOARD.md`, `video/boards/storyboard.png` (`47/47` panels loaded, `1760×5311`, `0` overflow), and separate T1 Before/After diagonal split `exports/thumbnail.png`. Passed `storyboard_lint.py --strict` (`0` errors, `0` warnings, `max_push_streak: 1`) and `episode_qa.py --stage storyboard` (`status: passed`, `disclose: []`, receipt: `video/verification/quality-gate-storyboard.json`).
- **Audio synthesis & mix:** Single-take ElevenLabs `eleven_v4` narration in board default voice **Pribs** (`5g0yKK2JwTRka0IG61Hh`, `request_sha256: 2237aee2ae2df87998e9733bb5c136817a0ccb3c475738e1950634e23a174816`, `232` measured spoken words, `97.228 s` native = `2.39 words/s`; `episode_qa.py --budget 232`: `fits: true`). Placed on `10` exact integer 30fps quiet inter-scene boundaries (`total_duration_1x: 105.166667 s`, `3,155` frames @ 30fps; `delivered_1.25x: 84.142 s`), normalized once after placement (`-14.2 LUFS` / `-2.0 dBTP`) to lossless `video/assets/audio/narration-placed.wav`, and paired with `55` frame-aligned organic board SFX cues (`bgm: none`). Verified `audio_boundaries.py` (`10/10` boundaries `< -65 dBFS`, 0 bleed) and `sound_design.py` (`55/55` waveform-matched cues, `median_vocal_band_snr_db: 33.49 dB`, `longest_severe_masking_s: 0.025 s`). Native listening (`listening: agent`) verified on raw take, 1× proof mix, and delivered `1.25×` track.
- **Pre-delivery review & verification gate (`stage: verification`):**
  - Independent fresh-context subagent reviewer (`independent_review: subagent`) audited the initial draft proof (`verification/proof.mp4`), flagged 3 P0 blockers (`s07` disembodied scoop net & timing, `s08` missing garden plants & clipped drain valve, `s10` price tag safe-zone crowding & premature footer), 5 P1 items, and prescribed the `s08` stepped kangkung/chili planter + lateral `Camera2D` tracking `wow_upgrade`.
  - Author executed all P0/P1 fixes and the `wow_upgrade` (`composition_sha256: 320e68600fcafbd57aa2b681e4e8692a7b11e3f51ca8691efa853f03282891e8`), re-rendered `verification/proof.mp4`, refreshed `exports/thumbnail.png`, and obtained independent subagent sign-off: **`APPROVE FOR DELIVERY RENDER`**, **19/19 judged rules `[pass]`**, all 7 jury dimensions **`8.2–8.9/10`** (mean `8.49/10`, floor `>= 7.5`), 3/3 P0 and 5/5 P1 `fixed`.
  - Recorded in [video/REVIEW.md](video/REVIEW.md). `dom_lint.py` passed (`11` scenes, `0` G5 fails, `0` readcheck fails), `npx hyperframes check --json` passed (`ok: true`, `0` errors & `0` warnings across `lint`, `runtime`, `layout`, `craft` [585 samples], and `audio`), and `episode_qa.py --stage verification --dom-lint` passed (`status: passed`, `disclose: []`, receipt: `video/verification/quality-gate-verification.json`).

## Delivery Export & Content Package

- **1× Delivery Master:** `video/verification/master-24fps.mp4` (`24 fps`, high quality, `2,524` frames, `50.2 MB`; `audio_boundaries.py` & `sound_design.py` passed).
- **Delivered `1.25×` Video:** `exports/kolam-ikan-gabus-di-halaman-1.25x.mp4` (`1080 × 1920`, `30.0 fps`, `2,524` lossless restamped frames, `84.142 s` video / `84.122 s` audio, H.264 + AAC `191 kbps` `48 kHz` pitch-kept `atempo=1.25`, **`-14.03 LUFS`**, **`-2.98 dBTP`**, `52,197,538 bytes`, SHA-256 `54586e2f9c60618ee9d955ef13329c26ae698ff68827abbab483a147fdd48d0a`). *(Remuxed without `-shortest` on raw Annex-B H.264 so full `s11` closing narration plays through `83 s` and matches video duration cleanly.)*
- **Delivered `1.25×` Sidecar Captions:** `exports/kolam-ikan-gabus-di-halaman-1.25x.srt` (`44` non-overlapping cues, `3,015 bytes`, SHA-256 `8b0b45aa2fcc5091ef4034691907c63efbff1b5c997a8c0b3e5f2e55c0496081`).
- **Separate Thumbnail:** `exports/thumbnail.png` (`1080 × 1920`, T1 Before/After diagonal split, `334,553 bytes`, SHA-256 `3d5d7c31f3dfa1e12716d224b05436b71c0a7c2345ff1b689f1a6dd76d8d1681`).
- **Export gate:** `episode_qa.py --stage export` **PASSED** (`status: passed`, `disclose: []`, receipt: `video/verification/quality-gate-export.json`). Decoded `1.25×` spot-check frames and full `1.25×` closing audio (`t = 68–84.14 s`) verified directly. Colab cleanup verified (`colab_runner.py down`: zero active sessions).
- **Content package (`stage: content_package`):** [CONTENT_PACKAGE.md](CONTENT_PACKAGE.md) — single shared Indonesian manual upload package unchanged across Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`), affiliate mode `off`. Recommended title: `Bikin Kolam Ikan Gabus Batako Terpal di Halaman: 7 Perbaikan sampai Panen 10 Kg`.

## Google Drive Upload (`stage: drive_upload`)

- **Status:** `ok` (synced in-place via `gdrive.py sync kolam-ikan-gabus-di-halaman`, credential source: `doppler`)
- **Folder URL:** https://drive.google.com/drive/folders/186f0h6DD8Cfqbyh68suxCm23R2JsCKIT
- **Folder ID:** `186f0h6DD8Cfqbyh68suxCm23R2JsCKIT`
- **Remote path:** `budidaya-di-halaman/kolam-ikan-gabus-di-halaman`
- **Synced at:** `2026-12-05T08:35:27Z`
- **Synced files (2 updated in-place, 2 unchanged skipped):**
  - `kolam-ikan-gabus-di-halaman-1.25x.mp4` (`updated`, `52,197,538 bytes`, MD5 `baed07f15c37edc2441cf08eff0f9588`)
  - `kolam-ikan-gabus-di-halaman-1.25x.srt` (`skipped`, `3,015 bytes`, MD5 `2e6081c06ef2a60ee5cbe9732931c54b`)
  - `thumbnail.png` (`skipped`, `334,553 bytes`, MD5 `0728a6dcb51d6975ce160a210ac585b9`)
  - `CONTENT_PACKAGE.md` (`updated`, `6,261 bytes`, MD5 `8546aa371438fd16cff97a0ba9e73b16`)

`stage: drive_upload`, `status: complete`, `next_action: PR #69 ready for merge into main`.
