# Bikin Kandang Koloni Lovebird Anti Berantakan di Halaman

## Brief

- **Slug:** `kandang-koloni-lovebird-halaman`
- **Topic & angle:** Backyard mini Lovebird colony breeding aviary (*kandang koloni lovebird*, *Agapornis* spp., 3 pairs, Pillar: *Hatchery and stock*, opt-in Shopee affiliate hero: **Dispenser Pakan Burung Akrilik Pemisah Kulit Biji**): building a timber-and-wire backyard aviary from bare materials in one yard corner, solving the illusion of an open seed bowl packed with empty hulls by installing a transparent gravity acrylic husk-separating seed dispenser, hanging 4 spaced wooden *glodok* nest boxes (1 spare box > 3 pairs) with dried palm-leaf nesting strips, adding a wide-eave vented shade roof and side *paranet* against midday heat stress, clipping dried cuttlebone (*tulang sotong*) for strong eggshells, fitting a roll-down clear wind-rain plastic curtain, setting water ant-moat bowls beneath all 4 legs, and attaching a wire-partitioned side weaning cage for 2-month fledglings, through to counting 6 healthy weaned juveniles (`≈ Rp450.000` conservative local bird-market gross estimate, `Des 2026`).
- **Topic selection provenance:** `topic_selection: auto` (delegated via `--topic=auto --affiliate`). Evaluated a 10-topic affiliate discovery shortlist (each paired with 1 unexpectedly useful hero product and Shopee Indonesia search keywords); originally favored Candidate #1 (*Kandang Ayam Petelur Rumahan*), then pivoted cleanly before creating any files after `tracker_db.py` showed concurrent `auto-budidaya-di-halaman-run-22` simultaneously claiming `kandang-ayam-petelur-mini` and `antigravity-betok-20261208` claiming `kolam-ikan-betok-halaman`. Selected **Candidate #7 — Kandang Koloni Lovebird + Dispenser Pakan Akrilik Pemisah Kulit Biji** (*Hatchery and stock* pillar rotation) with zero overlap across all 58 Turso productions and open PRs.
- **Insights alignment & pillar rotation:** Reviewed `insights.py brief --board budidaya-di-halaman` (31 tracked episodes across 88 platform posts): `Premature Build -> Turn` achieves `3.15×` median multiple and `77.2%` 3 s hold, and structured backyard bird/animal housing builds with unmistakable mechanical solutions are top board outliers (`rumah-walet-mini-halaman` `145.5×` FB, `kandang-kelinci-pisah-urin` `55.9×` FB, `kandang-panggung-ayam-kampung` `29.8×` FB). Rotates cleanly into *Hatchery and stock* alongside concurrent *Backyard ponds* (`kolam-ikan-betok-halaman`) and *Related backyard builds* (`kandang-ayam-petelur-mini`).
- **Overlap check:** Inspected all 58 Turso DB rows (`topic_inventory.py --board budidaya-di-halaman`), 10 open GitHub PRs (`#99–#109`), and active concurrent claims. Existing bird episodes cover a mini swiftlet brick tower (`rumah-walet-mini-halaman`), Murai Batu solo/pair aviary (`kandang-murai-batu-halaman`), and stilted pigeon loft (`kandang-pagupon-merpati-halaman`); zero episodes cover Lovebirds (*Agapornis*), seed-eating colony aviaries, acrylic gravity husk-separating seed dispensers, cuttlebone calcium clips, or side weaning partitions.
- **Board:** `budidaya-di-halaman`, Revision 12 (`editorial v10 / visual v6`, status `approved`), explicitly selected via `--board=budidaya-di-halaman`. Inherit [direction](../../boards/budidaya-di-halaman/DIRECTION.md), [editorial framework v10](../../boards/budidaya-di-halaman/EDITORIAL.md), [visual specification v6](../../boards/budidaya-di-halaman/frame.md) (`sha256: b7ed9904aa939899954f76ef6ea436673e551723432e7e6898ad906e125dfd6a`), [Visual v6 procedural kit](../../boards/budidaya-di-halaman/assets/world-v6.js), [organic SFX manifest](../../boards/budidaya-di-halaman/assets/sfx/manifest.json), and [production contract](CONTRACT.json).
- **Contract snapshot:** [CONTRACT.json](CONTRACT.json) copied verbatim from `boards/budidaya-di-halaman/CONTRACT.json` (`sha256: 988d27ef16264d30587ba2fbbf79aa071b0cdbf2657c386e8f71f6c1a8e75246`, zero overrides), validated via `episode_qa.py --contract productions/kandang-koloni-lovebird-halaman`.
- **Audience & POV:** Indonesian-speaking general viewers interested in practical backyard builds, addressed conversationally as `"kamu"` (sole builder/keeper in one consistent yard corner). Strictly editorial inside the video: zero store/brand names, zero spoken affiliate CTA, zero product purchase prices in the harvest scene.
- **Format & duration target (inherited from board):** Vertical 9:16 (`1080 × 1920`), Visual v6 lineless 2.5D cut-paper diorama (5-plane parallax, OKLCH weather/time lighting, 3-layer split cutaway housings, 2-bone IK keeper, caption-safe `Camera2D`), authored at **90.0–112.5 s at 1×** (`24 fps` master restamped to `30 fps` at **1.25×** = **72.0–90.0 s delivered**, pitch kept). Separate **T1 Before/After Diagonal Split** `exports/thumbnail.png` delivered for manual cover upload with no in-video thumbnail end card.
- **Audio plan:**
  - Narration: `use` — Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `provider: "fish_audio"`, `tts_model: "s3-pro-free"`, `AUDIO.json` `sha256: 5cd1a9de9793d747f48356bc339759251f5bef0613ede4f08646b9f1dd1e8597`), preflight-checked (`status: ok`, `tts_transport: fish_audio_api`), aligned with `align_narration.py` (`--auto-align` / Colab GPU). Subtle natural delivery tags only.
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
delivery: drive_upload (exports/* + CONTENT_PACKAGE.md) + Git commit & PR handoff + cleanup heavy gitignored production artifacts after completion
```

## Destination accounts snapshot

Inherited full default account list from `boards/budidaya-di-halaman/ACCOUNTS.json` (`sha256: fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`) for `CONTENT_PACKAGE.md` and closing handle cue (`@bikindihalaman.id` first):

- `instagram`: `@bikindihalaman.id`
- `youtube`: `@bikindihalaman_id`
- `facebook`: `Bangun Di Halaman`

## Affiliate snapshot (Shopee — opt-in, 1 hero item)

Resolved via authenticated Shopee Affiliate portal browser (`affiliate.shopee.co.id`, Chrome CDP `http://127.0.0.1:9222`, `affiliate.py search` + `affiliate.py shorten`, zero public scraping) from listing `shop_id: 239410704`, `item_id: 26963764456` (`Tokoplus ID`, Star+, rating `4.77`, `1,000` sold, XTRA commission `6.5%`), with downloaded product photo inspected visually for accurate `visual_notes`:

```yaml
affiliate_mode: active (topic-first)
affiliate_source: ad_hoc
board_affiliate_file: boards/budidaya-di-halaman/AFFILIATE.json
board_affiliate_sha256: ae517b56505c8193a2279fdfbbb2d22e6b927e82c1712c339f6be6524e7cdb0e
affiliate_products:
  - id: dispenser-pakan-burung-akrilik-pemisah-kulit
    name: Dispenser Pakan Burung Akrilik Anti Tumpah Pemisah Kulit Biji (250/400g)
    shopee_url: https://s.shopee.co.id/4LLZ2W2aZ6
    functional_specs: Dispenser pakan biji gantung berbahan akrilik transparan kapasitas 250/400g dengan sekat lengkung dalam dan kisi tenggeran berlubang yang menyalurkan biji utuh turun secara gravitasi sekaligus menjatuhkan kulit sekam kosong ke laci penampung bawah tanpa mengotori lantai kandang.
    visual_notes: Kotak dispenser persegi panjang bening transparan bertutup atas plastik putih datar, sekat miring melengkung bening di ruang belakang yang menahan kolom biji milet, kisi alas tenggeran putih berlubang sempit di bagian tengah-depan, dan laci bening bawah penampung sekam yang bisa dilepas-tarik, tanpa logo atau teks toko.
    role: hero
```

## Topic discovery shortlist (10 candidates — `topic_selection: auto`, bare `--affiliate`)

1. Kandang Ayam Petelur Rumahan + Mangkok Minum Pelampung Otomatis *(pivoted away at intake due to concurrent `run-22` claiming `kandang-ayam-petelur-mini`)*.
2. Kolam Ikan Bawal Air Tawar + Nozel Injektor Venturi Oksigen Pipa PVC.
3. Kumbung Jamur Merang Mini + Mist Maker Ultrasonik 1 Mata.
4. Bak Ternak Ikan Molly / Platy + Breeding Box Akrilik Sekat V-Slot.
5. Kebun Terong Ungu Polybag + Soil Moisture Meter 3-in-1 Analog Tanpa Baterai.
6. Kolam Ikan Nilem + Surface Skimmer Permukaan Apung Pipa PVC.
7. **Kandang Koloni Lovebird di Halaman + Dispenser Pakan Burung Akrilik Pemisah Kulit Biji (SELECTED — *Hatchery and stock* rotation, zero overlap, product photo depicts Lovebird directly using the clear acrylic husk-separating dispenser).**
8. Rak Microgreens Bertingkat di Teras + Lampu Grow Light LED Full Spectrum Strip.
9. Kandang Marmut Rumahan + Botol Minum Gantung Ujung Bola Baja Ganda.
10. Tabulampot Jeruk Nipis / Lemon + Terracotta Self-Watering Spike Botol.

## Research & hook selection (agent-selected under active `--automation`)

Verified all 8 claims (`C1–C8`) in [SOURCES.md](SOURCES.md) against authenticated Shopee Affiliate product inspection, *PakTaniDigital*, *JagadTani*, *KicauKicau.id*, Wikipedia (*Agapornis* incubation/fledging/weaning biology), and *Jawa Pos Radar Tulungagung* (2026 Lovebird price report).

Drafted 5 hook candidates following Editorial v10's 4-slot pattern (`Kalo kamu {aksi pertama}, {konjungsi temporal} kamu {aksi kedua}, kamu sudah punya {sistem}. Tapi {masalah}.`), linted via `script_lint.py`, and surfaced the top 3 distinct options:

1. **Option 1 (Recommended & Selected — `pasang` / `lalu`, `Formula: premature-build-turn` + *Illusion of Novelty*):**
   - *Spoken line (28 words; S1 = 18 words ≈ `7.5 s <= 10.0 s`; `"Tapi"` at word 19 ≈ `7.9 s <= 12.0 s`):*
     > “Kalo kamu pasang sangkar kawat di halaman, lalu kamu lepas tiga pasang lovebird, kamu sudah punya kandang koloni. Tapi cepuk yang terlihat penuh ternyata isinya cuma kulit kosong.”
   - *Frame 0 & `<1.0 s` motion:* Bare clay yard corner with raw timber battens, wire mesh roll, and open seed bowl; at `0.25 s` keeper mounts the wire aviary frame and releases 3 Lovebird pairs, then next morning the "full" bowl turns out to be empty millet husks.
   - *On-screen line:* `78 px` Bricolage Grotesque 800 complementary cover (**Aviari mini** / **panen anakan**, 4 words, zero word echo with spoken hook) + `46 px` DM Sans 800 progressive captions; T1 thumbnail **SUDUT SEMPIT / PANEN LOVEBIRD!** paired with working title **Bikin Kandang Koloni Lovebird Anti Berantakan di Halaman**.
   - *`fails_when` check:* Pass — Frame 0 starts on bare yard/raw materials, both actions are concrete visible builds, `"Tapi"` arrives at `~7.9 s <= 12.0 s`, and Round 1 immediately pays off the open-bowl illusion with the hero acrylic dispenser cutaway.
2. **Option 2 (`dirikan` / `begitu`, `Formula: premature-build-turn` — Buried seeds):**
   - *Spoken line (28 words):* “Kalo kamu dirikan rangka berkawat di halaman, begitu kamu taruh tiga pasang lovebird, kamu sudah punya kandang koloni. Tapi dua hari jalan, biji miletnya hilang tertimbun sekam kosong.”
   - *Working title / cover:* `7 Perbaikan Kandang Koloni Lovebird di Sudut Halaman` / `SUDUT SEMPIT / PANEN LOVEBIRD!`
3. **Option 3 (`tegangkan` / `setelah itu`, `Formula: premature-build-turn` — Midday heat stress):**
   - *Spoken line (26 words):* “Kalo kamu tegangkan kawat ram di halaman, setelah itu kamu isi tiga pasang lovebird, kamu sudah punya kandang koloni. Tapi pas tengah hari, burungnya megap-megap kepanasan.”
   - *Working title / cover:* `Cara Bikin Kandang Koloni Lovebird Adem di Halaman` / `SUDUT SEMPIT / PANEN LOVEBIRD!`

- `hook_selection: auto` (delegated under active `--automation`). Selected **Option 1** (`Formula: premature-build-turn`) because `"cepuk yang terlihat penuh ternyata isinya cuma kulit kosong"` delivers the highest curiosity contrast (`CURIOSITY: 100`, `ADDRESS: 100`), reframes a familiar bird-care blind spot (*Illusion of Novelty*), and launches straight into the hero acrylic seed-husk dispenser cutaway in Round 1.

## Script check (`SCRIPT.md` v1 — agent-verified under active `--automation`)

- **Gate verdict (`verification/quality-gate-script.json`):** `passed` (`disclose: []`, `warnings: []`, `79 / STRONG`, `Formula: premature-build-turn`, `rehook_count: 2` in `s5`/`s8`, `head_fake_scenes: ["s1", "s8"]`, `novelty_signals: {contrast: true, concrete_proof: true}`).
- **Spoken word count & budget:** **245 spoken words** (`242` tokens counted by `script_lint`; `28 + 24 + 23 + 20 + 21 + 20 + 20 + 21 + 18 + 25 + 25`). `episode_qa.py --budget 245 --voice f74eaa8696fe42d8aa6fabdfe4f1a9fd` reported no local `.media` baseline in this clone; at the `2.4 wps` planning pace `245` words predicts `102.1 s` narration (`~103.5 s` 1× film, dead center inside `90.0–112.5 s`, delivering `~82.8 s` at `1.25×`). Will reconcile exact timings after Fish Audio Liam single-take synthesis.
- **First sentence & `"Tapi"` turn:** Sentence 1 = **18 words** (`~7.5 s <= 10.0 s`); `"Tapi"` at word 19 (`~7.9 s <= 12.0 s`); total `"Tapi"` count across entire script = **1** (hook only).
- **Cold-read & POV continuity check:** Read all 245 spoken words standalone without headings or visual cues. `"kamu"` refers consistently to the single backyard builder/keeper; every pronoun and noun phrase (`cepuk`, `biji utuh`, `kulit kosong`, `pasangan`, `kandangnya`, `cangkang tipis`, `sarangnya`, `tiap kaki`, `induk`, `anakan`) resolves unambiguously from prior speech; numbers (`tiga pasang`, `empat kotak glodok`, `enam ekor`, `tujuh puluh lima ribu`, `empat ratus lima puluh ribu`) are spelled out for clean Indonesian TTS delivery.
- **Contract judged rules (script scope):**
  - `[pass]` `hook-frame`: Frame 0 starts on bare yard corner with raw timber battens/wire roll and `0.25 s` assembly motion under cover & captions.
  - `[pass]` `pictures-alone`: Every scene `s01–s11` specifies sequential observable physical actions and outcomes.
  - `[pass]` `event-density`: 11 scenes / 17 distinct physical events beyond captions.
  - `[pass]` `motion-variety`: Shot scales alternate every scene (`wide -> macro cutaway -> medium-wide -> wide -> close cutaway -> medium -> macro cutaway -> medium cutaway -> wide -> medium -> wide pull-out`, max consecutive same shot = `1 <= 2`).
  - `[pass]` `subject-scale` & `vessel-scale`: Aviary, macro acrylic dispenser (`~72%` width), glodok boxes, ant moats, and harvest carrier cage fill `>= 40%` usable frame width above `y=1380`.
  - `[pass]` `ear-test`: Standalone cold read passed cleanly with single `"kamu"` POV.
  - `[pass]` `build-first`: 4-slot Editorial v10 hook (`pasang` / `lalu` / `kandang koloni` / `Tapi cepuk yang terlihat penuh ternyata isinya cuma kulit kosong.`).
  - `[pass]` `shortfall-before-fix`: 7 single-cause rounds (`20–24` words / `~8.3–10.0 s` each) across 7 distinct triggers (buried seeds/husks, nesting territory fights, midday heat stress, soft thin eggshells, wind-driven rain, nocturnal ants, parental weaning aggression), varied transitions (`Seminggu jalan`, `Pas tengah hari`, `Masalahnya`, `Begitu hujan angin turun`, `Malam harinya`, `Masuk bulan kedua`), `"Tapi"` only in hook.
  - `[pass]` `same-system`: Same backyard colony aviary accumulates every installed part visibly through Scene 11.
  - `[pass]` `final-job`: Scene 9 shows the completed aviary handling sun/rain with clean dispenser, dry ant-free glodok boxes, and calm pairs/fledglings.
  - `[pass]` `income-scene`: Scene 10 counts 6 weaned juveniles beside the finished aviary with world-anchored hanging price tag `6 ekor × Rp75.000 ≈ Rp450.000` (`estimasi pasar burung / Des 2026`), rounded speech, `>= 3 s` 1× hold, zero profit/payback claims, zero affiliate purchase price mixed in.
  - `[pass]` `event-map`: 17 events; every component visibly enters on screen.
  - `[pass]` `closing-lines` & `closing-signature`: Congratulation + next-build question ending with consecutive yellow `bikin di halaman` + `@bikindihalaman.id` fade-in; separate T1 `exports/thumbnail.png` with no in-video end card.

## Visual storyboard check (`video/STORYBOARD.md` — agent-verified under active `--automation`)

- **Artifacts:** [video/STORYBOARD.md](video/STORYBOARD.md), `video/boards/stills/` (`11` stills), `video/boards/poses/` (`3` hook poses `0.0s / 0.8s / 3.0s` + `22` start/end poses across `s01–s11`), [video/boards/storyboard.html](video/boards/storyboard.html), and [video/boards/storyboard.png](video/boards/storyboard.png) (`1440 × 4809`, `36/36` images verified loaded).
- **Visual inspection & polish applied before gate pass:** Inspected all 11 stills and full `storyboard.png`; upgraded `s07` to a true 3-layer split cutaway aqua bowl wrapping in front of the wooden leg with wire-cage & sleeping birds above, pulled `s08` camera slightly left so the keeper is 100% uncropped beside the side weaning bay, and lifted the `s10` price-tag beam cleanly into open sky so all 6 counted weaned Lovebirds are 100% unobstructed inside the carrier cage.
- **Gate verdicts:** `storyboard_lint.py --strict` `passed` (`11` frames, `max_push_streak: 1`, `text_dominated_share: 0.0`, `0` errors / `0` warnings); `episode_qa.py --stage storyboard` (`video/verification/quality-gate-storyboard.json`) `passed` (`disclose: []`).

## Audio, production & independent verification (Pass 2 approved)

- **Narration synthesis & alignment:** Synthesized single-take Indonesian narration via Fish Audio `s3-pro-free` (`Liam`, `f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `narration-4d53c39fd190d6d9c9f5.mp3`, `102.35 s`) and aligned all `242` spoken words via Google Colab GPU (`faster-whisper:medium` `96%` verified transcript + `indonesian-nlp/wav2vec2-large-xlsr-indonesian` Wav2Vec2 CTC forced alignment). Listened natively end-to-end before assembly (clean Indonesian pronunciation, zero leaked delivery tags, zero clipped syllables).
- **Scene reconciliation & organic SFX:** Reconciled all 11 scenes onto the shared `24/30 fps` clock (`108.000 s` at `1×` → `86.400 s` at `1.25×` / `30 fps`, hook Sentence 1 ends `6.21 s <= 10.0 s`, `"Tapi"` starts `6.93 s <= 12.0 s`, `s10` total chip `≈ Rp450.000` held `3.31 s >= 3.0 s` at `1×`). Placed `46` organic board SFX cues (`bgm: none`, `10/10` silent scene boundaries verified by `audio_boundaries.py`, `46/46` cues verified at `0.0 s` offset by `sound_design.py` with `32.62 dB` median vocal-band SNR, `+0.65 dB` min SNR, `0.0 s` severe masking).
- **Independent adversarial jury review (2 passes, fresh-context subagent):**
  - Pass 1 flagged 3 P0 blockers (`s07` single-pillar geometry + phantom water pour + early SFX timing; `s05` severed IK shoulder cap mid-viewport; `s03->s04` & `s08->s09` duplicate wide framing / keeper teleport) and 6 P1 polish notes.
  - Pass 2 fixed all 3 P0 blockers, implemented the required `wow_upgrade` (transforming `s08` into a dynamic `1.4×` right-anchored medium cutaway lateral pan tracking parent-chase tension arcs into the bolted side weaning bay), and fixed all 6 P1 items (`s06`/`s09` horizon-clipped rain, `s01` zoomed husk-pecking bowl + grounded hammer, `s04` heat shimmer/panting cues, `s10` centered progressive price tag + keeper settle, `s09` soft drizzle SFX, brightened sunlit `HASIL` sky on `exports/thumbnail.png`).
  - Pass 2 verdict ([video/REVIEW.md](video/REVIEW.md), `composition_sha256: 2570f5342745fd9b43deef79f116e1ec0e9e8011b547c3d3c03a3c74e2bf4e5b`): **PASS — APPROVED FOR DELIVERY RENDER** (`0` open P0s, `19/19` judged rules `[pass]`, all `7/7` rubric dimensions `8.2–8.5/10` above `7.5/10` floor, `listening: agent` + independent `subagent` native listen).
- **Automated quality gates:**
  - `hyperframes check --json --no-cache`: `ok: true` (`0/0/0` lint/runtime/layout/contrast/craft/audio; `18/18` contrast passed, `570` craft samples).
  - `dom_lint.py`: `passed` (`11` scenes, `0` G5 fails/warnings, `0` readcheck fails).
  - `episode_qa.py --stage verification --dom-lint`: **`passed`** (`disclose: []`).
  - `episode_qa.py --stage export --film exports/kandang-koloni-lovebird-halaman-1.25x.mp4`: **`passed`** (`disclose: []`; `1080×1920`, `30.0 fps`, `86.400 s`, `-14.01 LUFS`, `-2.76 dBTP`, `2.60 LU`; `1.25×` delivery audio verified by native listening).
  - `affiliate.py check-package CONTENT_PACKAGE.md --expected-url "https://s.shopee.co.id/4LLZ2W2aZ6"`: **`ok`** (`1,534` caption chars, `5` hashtags, `0` errors / `0` warnings).
  - `episode_qa.py --stage package`: **`passed`** (`disclose: []`).
- **Storyboard archive refresh:** Refreshed [video/boards/storyboard.png](video/boards/storyboard.png) (`1440 × 4809`, `36/36` images) from Pass 2 visuals with unchanged `composition_sha256`.

## Google Drive upload (`drive_upload` — complete)

- **Status:** `ok` (4 uploaded, 0 updated, 0 skipped; `colab_runner.py down` terminated warm GPU session cleanly with 0 orphans)
- **Remote path:** `budidaya-di-halaman/kandang-koloni-lovebird-halaman`
- **Folder ID:** `1tfrzFjFph-PvsiJZjrHzxxxBHJgxctf3`
- **Folder URL:** https://drive.google.com/drive/folders/1tfrzFjFph-PvsiJZjrHzxxxBHJgxctf3
- **Synced at:** `2026-12-09T00:40:40Z`
- **Uploaded deliverables:**
  - `kandang-koloni-lovebird-halaman-1.25x.mp4` (`29,558,513` B, MD5 `c26c1dc298322513c9aa16897ea2d9bb`, file ID `1uLr1aQa4bmmcINxDXouodfI8j6pkznXF`)
  - `kandang-koloni-lovebird-halaman-1.25x.srt` (`2,733` B, MD5 `5138e99b5c4cb63b9bc7c03c312c2199`, file ID `1AKYWSOM3yDj-4bwIEDagU2-FIPOWOUpU`)
  - `thumbnail.png` (`445,593` B, MD5 `ff572386e19d85dc918c6d637f5f0741`, file ID `1ItcDDHPIfjI7_Pt-c6b7FcPCv5-kfm5L`)
  - `CONTENT_PACKAGE.md` (`9,225` B, MD5 `0c31daa3fca79b8495c350aabe55ebca`, file ID `1YYARTMv8M__wmIrrTuXu_He6DlNWzGWD`)

## Next action

Complete — deliverables synced to Google Drive for manual publishing across `@bikindihalaman.id`, `@bikindihalaman_id`, and `Bangun Di Halaman`, archived via Git commit & PR to `main`, and heavy local build/media artifacts cleaned up to preserve storage.

## Revision 14 Packaging & Thumbnail Refresh (`2026-12-09`)

- **Scope:** Updated standalone thumbnail (`exports/thumbnail.png`), `CONTENT_PACKAGE.md`, and packaging/thumbnail rules in `CONTRACT.json` to board `budidaya-di-halaman` Revision 14 (`editorial v12 / visual v7`); existing delivered `v1` video `.mp4` and `.srt` remain untouched.
- **Thumbnail D (Visual v7 — X-Ray Secret Spotlight):** Full-width bright sunlit 2.5D Lovebird colony aviary cutaway inside `1:1` safe crop, headline **`KANDANG LOVEBIRD` / `ANTI KOTOR!`** (`#FFF9E8` / `#FFD44D`), dashed yellow spotlight ring + curved arrow + `WADAH INI!` pill locking onto the clear acrylic husk-separating seed dispenser with a perched green Lovebird (`1080 × 1920`, `848,274` B, MD5 `2f0375dfc11874e97f77252e4907e9b4`, SHA-256 `56dc967988514625e3ae51d20732760ae4cad87f308016f42b2decd014516b6f`).
- **Content package (T-1 CAPSLOCK + D-3 Relatable Pain):** Recommended title `KULIT MILET NUMPUK DI CEPUK? GANTI DISPENSER AKRILIK INI!` (`57` chars, `100/100`, `0%` cover overlap, `3/3` Search Test queries passed), D-3 caption with verified Shopee affiliate link (`https://s.shopee.co.id/4LLZ2W2aZ6`), and quick-spec + affiliate `Pinned Comment`.
- **Verification:** `episode_qa.py --stage package` **`passed`** (`disclose: []`, `warnings: []`) and `affiliate.py check-package` **`ok`** (`0` errors, `0` warnings).
- **Google Drive in-place re-sync (`2026-12-09T02:32:36Z`, `status: ok`, `updated: 2`):**
  - Folder: https://drive.google.com/drive/folders/1tfrzFjFph-PvsiJZjrHzxxxBHJgxctf3 (`remote_path: budidaya-di-halaman/kandang-koloni-lovebird-halaman`)
  - `thumbnail.png` (`848,274` B, MD5 `2f0375dfc11874e97f77252e4907e9b4`, `file_id: 1ItcDDHPIfjI7_Pt-c6b7FcPCv5-kfm5L`, `updated`)
  - `CONTENT_PACKAGE.md` (`9,346` B, MD5 `adfa3783ac04fc18951ad1dc3933fb27`, `file_id: 1YYARTMv8M__wmIrrTuXu_He6DlNWzGWD`, `updated`)
