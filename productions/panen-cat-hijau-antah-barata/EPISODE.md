# Episode — Panen Raya Cat Hijau Antah Barata (`panen-cat-hijau-antah-barata`)

## Production Metadata
- **Slug:** `panen-cat-hijau-antah-barata`
- **Board:** `sejarah-nyeleneh` (`boards/sejarah-nyeleneh`)
- **Board revision:** `editorial v2 / visual v2` (commit `eaac7bd` — *Kronik Antah Barata*, approved 2026-12-07)
- **Contract snapshot:** `productions/panen-cat-hijau-antah-barata/CONTRACT.json` (SHA-256: `d02609312c78158ab41bcaf07e66362dc914d98cb52e7d731b600150acbc354a`)
- **Destination accounts snapshot:** `boards/sejarah-nyeleneh/ACCOUNTS.json` (SHA-256: `93ebe582d2a61bbe548323dab113bbe3b20e972d9d23352683373d3a0319d2a7`, `accounts: []`; packaging platforms inherited from `CONTRACT.json`: `instagram`, `youtube_shorts`, `tiktok`, `facebook`, `shared: true`)
- **Requested endpoint:** `drive_upload` (full automated run, no `--until` cap; includes Git commit & PR handoff to `main` after all quality gates, independent review, and Google Drive upload pass)
- **Execution policy:**
  ```text
  execution_policy: automation
  automation_after: none
  automation_state: active
  human_review: none
  pre_render_authorization: delegated by the user's --automation instruction
  ```
- **Topic selection:** `auto` (delegated via `--topic=auto`)
- **Historical insights check:** `insights.py brief --board sejarah-nyeleneh` returned no synced platform analytics yet for this board.
- **Overlap inventory check:** Checked via `topic_inventory.py --board sejarah-nyeleneh`, full DB check, local `productions/`, `origin/main`, and `gh pr list --state open` (0 open PRs) — **0 overlaps**. Existing board episode `perang-babi-1859` belongs to archived v1 literal history; this is the inaugural v2 *Kronik Antah Barata* episode and is completely distinct from `EDITORIAL.md`'s 4 illustrative examples and `motion-preview.mp4`.

---

## Brief
- **Purpose:** Inaugural v2 *Kronik Antah Barata* flagship short-form satirical chronicle (Pillar 3: *Drama Istana, Koalisi & Politik Pencitraan*) dramatizing *Potemkin optics* / *"Asal Bapak Senang"* performative staging when officials paint dry village fields green ahead of a royal harvest inspection.
- **Target audience:** Urban Indonesian short-form viewers (20–38 y.o. on Instagram Reels, YouTube Shorts, TikTok, Facebook Reels) who enjoy sharp deadpan socio-political satire and love spotting systemic bureaucratic patterns without preaching or defamation.
- **Format & aspect:** `1080 × 1920` (`9:16`), `30 fps`, clean cinema master (`captions.region: null`, `0%` burned-in captions/titles/watermarks; sidecar `.srt` in `exports/`).
- **Duration target:** `55–75 seconds` at `1.0×` delivery speed (`140–225` spoken words, `14–38` scenes).
- **Language:** Conversational deadpan Bahasa Indonesia (`lang: "id"`).
- **Visual direction:** Inherited verbatim from `boards/sejarah-nyeleneh/frame.md` v2 — Tier B+ Painted-Texture Nusantara 2.5D-in-3D Toon Diorama (`THREE.NoToneMapping`, `#130016` ink outlines, procedural painted `CanvasTexture` surfaces, tinted violet/indigo cast shadows, deterministic 12-tap Poisson Z-buffer DoF, upgraded volumetric caricature officials + expressive chibi/storybook citizens via `puppet-kit-v2.js` and `toon-stage-v2.js`, snap camera grammar, hybrid 3D particle + 0%-text 2D comic impact FX, and Canonical Thumbnail Spec Opsi #1 for `exports/thumbnail.png`).
- **Audio needs:** Narration (`use`, workspace default `fish_audio` `s3-pro-free` via `FISH_AUDIO_VOICE_ID` `f74eaa8696fe42d8aa6fabdfe4f1a9fd`), playful comedic pizzicato/marimba/brass orchestral BGM (`use`, `~122 BPM`), frame-synced cartoon/diegetic SFX (`use`, `media-use` library first + procedural fills). Mix target: `-15.5` to `-13.0 LUFS`, true peak `<= -0.5 dBTP`.

---

## Topic Discovery Shortlist (`--topic=auto`)

Evaluated 10 original fictional *Kronik Antah Barata* candidates spanning all 5 `EDITORIAL.md` v2 pillars (2 per pillar), excluding any overlap with `perang-babi-1859` (v1) and `EDITORIAL.md`'s 4 illustrative examples / `motion-preview.mp4`:

1. **Proyek Tanpa Kertas Wajib Fotokopi Tiga Rangkap** *(Pillar 1 — Birokrasi & Stempel)*: Istana meluncurkan sistem izin "nol kertas", namun warga tetap diwajibkan mencetak formulir dan mengantre stempel basah di tiga loket. Pertanyaan: kenapa digitalisasi setengah hati justru menambah tumpukan kertas?
2. **Aturan Map Tujuh Warna Antah Barata** *(Pillar 1 — Birokrasi & Stempel)*: Permohonan dagang warga selalu ditolak bukan karena syarat kurang, melainkan warna map berubah tiap Selasa dan hanya dijual di kios sebelah menara. Pertanyaan: bagaimana aturan administratif berubah jadi jebakan formalitas?
3. **Dermaga Emas di Sungai Semata Kaki** *(Pillar 2 — Proyek Mercusuar & Anggaran)*: Istana membangun dermaga batu bertiang emas lengkap dengan mercusuar raksasa di sungai yang mengering saat kemarau hingga kapal kebesaran langsung kandas. Pertanyaan: kenapa proyek megah kerap dibangun tanpa mengecek kebutuhan dasar?
4. **Menara Lonceng Lalu Lintas di Gang Satu Gerobak** *(Pillar 2 — Proyek Mercusuar & Anggaran)*: Istana memasang menara pengatur lalu lintas berhias emas di jalan desa sempit yang bahkan belum muat dua gerobak berpapasan. Pertanyaan: apa jadinya bila teknologi megah dipasang di atas infrastruktur dasar yang macet?
5. **[RECOMMENDED & SELECTED] Panen Raya Cat Hijau Sebelum Raja Datang** *(Pillar 3 — Drama Istana & Politik Pencitraan)*: Demi mengesankan Raja saat kunjungan ke desa kemarau, Patih mengerahkan aparat mengecat rumput kering dengan 100 liter cat hijau, memaku 200 pisang kayu, dan menegakkan lumbung kardus — hingga hujan deras melunturkan seluruh panggung palsu. Pertanyaan: apa jadinya bila birokrasi lebih sibuk mempercantik tampilan kunjungan daripada memperbaiki kenyataan?
6. **Rapat Darurat Tujuh Hari Berakhir Jadwal Rapat Lanjutan** *(Pillar 3 — Drama Istana & Politik Pencitraan)*: Menanggapi krisis air desa, istana menggelar rapat darurat tujuh hari dengan dua belas gerobak jamuan yang berakhir dengan keputusan menjadwalkan rapat lanjutan. Pertanyaan: bagaimana teater rapat menghabiskan anggaran tanpa menyelesaikan masalah?
7. **Pajak Jendela & Kota Gelap Antah Barata** *(Pillar 4 — Pajak & Ekonomi Rakyat)*: Istana memungut pajak berdasarkan jumlah jendela rumah sehingga warga memaku papan kayu menutup semua jendela dan kota berubah gelap gulita. Pertanyaan: bagaimana pajak serampangan memicu perilaku menghindar yang merugikan semua pihak?
8. **Subsidi Gerobak Wajib Bengkel Istana** *(Pillar 4 — Pajak & Ekonomi Rakyat)*: Koin subsidi gerobak untuk petani justru membuat harga gerobak melonjak dua kali lipat karena wajib memakai stempel bengkel khusus istana. Pertanyaan: ke mana sebenarnya larinya subsidi saat saluran pengadaannya dikunci?
9. **Razia Garis Kapur di Depan Kereta Kencana Parkir Melintang** *(Pillar 5 — Hukum Tebang Pilih)*: Aparat menindak tegas gerobak sayur yang melewati garis kapur sejengkal tepat di depan kereta kencana yang parkir menutup seluruh alun-alun. Pertanyaan: bagaimana aturan terasa super ketat di bawah namun tumpul di atas?
10. **Denda Telat Upeti vs Diskon Besar Utang Bangsawan** *(Pillar 5 — Hukum Tebang Pilih)*: Warga kecil langsung disita cangkulnya saat telat sehari membayar upeti, sementara utang lumbung bangsawan justru diberi keringanan seremonial. Pertanyaan: apa efeknya ketika aturan penegakan berlaku asimetris berdasarkan pangkat?

**Delegated selection rationale:** Pick #5 (*Panen Raya Cat Hijau Antah Barata*) is the strongest inaugural v2 episode because: (a) it delivers instant physical color/visual contrast on the Nusantara 2.5D-in-3D stage (dry ochre fields vs. bright emerald paint puddles, snapped yellow wooden bananas, bamboo-propped cardboard granary domino-collapse, tropical downpour, and apricot sunset puddles), (b) it hits all 4 litmus tests cleanly with zero real-world defamation or tragedy mockery, (c) it pairs effortlessly with verifiable systemic governance concepts (*Potemkin village*, *Goodhart's Law*, *Campbell's Law*) and a hilarious modern living-room carpet analogy, and (d) it naturally showcases every v2 signature craft device (3 snap camera moves, `InstancedMesh` flag crowd, hybrid 3D particles + 2D comic starbursts, and Thumbnail Opsi #1).

---

## Hook Selection (Delegated under `--automation`)

Drafted 5 distinct hook candidates across `hook-formulas.json` and linted via `script_lint.py --lang id --format short --address-mode narrative --wps 2.2` (calibrated to measured Fish Audio `s3-pro-free` pace `~2.15–2.25 wps`). Top 3 distinct options retained:

1. **[RECOMMENDED & SELECTED — Agent choice under `--automation`]**
   - **Formula:** `specificity-data` (`script_lint` verdict: `81 / STRONG`, `SPECIFICITY=90, ADDRESS=100, STAKES=100, CURIOSITY=66, BREVITY=100`, 0 warnings)
   - **Spoken line:** *"Di Antah Barata, 100 liter cat ternyata gagal menyulap sawah kering."* (`11` spoken words, est. `5.00 s` @ `2.2 wps`, `4.58 s` @ `2.4 wps` — cleanly `<= 5.5 s`)
   - **Frame 0:** Daylight dry village meadow in Antah Barata; two frantic guards already sloshing bright emerald paint from wooden buckets across cracked ochre grass at `0.0–0.2 s` while golden royal banners approach the village gate.
   - **Cover / thumbnail text (external `exports/thumbnail.png` only, 0% in video master):** `PANEN PALSU` / `LUNTUR TOTAL!` (`4` words, complementary, `0%` overlap).
   - **Working title:** `100 Liter Cat Hijau di Sawah Kering Antah Barata`
   - **`fails_when` check:** Passes — `100 liter cat` is explicitly established as fictional satirical count within the Antah Barata universe (never claiming real-world history) and paid off physically in s04, s11, and s16.
2. **Option 2 — `curiosity-gap` (`script_lint` verdict: `79 / STRONG`, 0 warnings)**
   - **Spoken line:** *"Di Antah Barata, 1 malam pengecatan ternyata gagal menipu sang raja."* (`11` words, est. `5.00 s`)
   - **Frame 0:** Guards frantically painting wooden bananas and grass under torchlight before dawn.
   - **Cover text:** `PANEN PALSU LUNTUR TOTAL!` | **Working title:** `Siasat Semalam Patih Antah Barata Gagal Menipu Raja`
3. **Option 3 — `direct-question` (`script_lint` verdict: `74 / STRONG`, 0 warnings)**
   - **Spoken line:** *"Kenapa 100 liter cat di Antah Barata gagal menyelamatkan kunjungan raja?"* (`11` words, est. `5.00 s`)
   - **Frame 0:** Wide-eyed Raja standing in green paint puddles while cardboard granary tilts behind him.
   - **Cover text:** `PANEN PALSU LUNTUR TOTAL!` | **Working title:** `Kenapa 100 Liter Cat Gagal Menyelamatkan Kunjungan Raja?`

**Selection provenance:** Agent choice under delegated authorization (`--automation`, not human approval). Option 1 scored highest (`81 STRONG`, `STAKES=100`, `ADDRESS=100`, `BREVITY=100`, `0` warnings), lands `Di Antah Barata` in words 1–3, paints an absurd immediate concrete image (`100 liter cat` vs `sawah kering`), and keeps the rain/cardboard collapse as an open retention loop.

---

## Script Check & Verification Log
- **Pre-TTS Gate (`episode_qa.py --stage script`):** **`passed`** (exit `0`, `disclose: []`, `warnings: []`, saved at `productions/panen-cat-hijau-antah-barata/verification/quality-gate-script.json`).
- **Spoken word count & budget:** `151` written words (`152` spoken words counting `200 -> dua ratus`) across `18` scenes (max `13` words/scene `<= 28` limit). Voice `f74eaa8696fe42d8aa6fabdfe4f1a9fd` (`fish_audio` `s3-pro-free`) has no local audio archive for automated `--budget` lookup (falls back to `2.4 wps` -> est. `~63.3 s` narration / `~65.3 s` film; calibrated against archived `perang-babi-1859` measured pace `~2.15–2.25 wps` -> est. `~67.5–70.7 s` narration / `~69.5–72.5 s` film, centered inside `55–75 s`; will re-measure immediately after TTS take).
- **First sentence:** `11` spoken words (`"Di Antah Barata, 100 liter cat ternyata gagal menyulap sawah kering."`), estimated `4.58 s` @ `2.4 wps` and `5.00 s` @ `2.2 wps` (`<= 5.5 s` contract cap).
- **Hook panel (`script_lint.py`):** `81 / STRONG` (`SPECIFICITY=90, ADDRESS=100, STAKES=100, CURIOSITY=66, BREVITY=100`), weakest `CURIOSITY=66`, `formula_id: specificity-data`, working title `100 Liter Cat Hijau di Sawah Kering Antah Barata`, cover text `PANEN PALSU` / `LUNTUR TOTAL!` (`4` words, `0%` overlap).
- **Voice guardrails:** `clean` (`0` banned phrases, `0` `wont_claim` violations; naturally weaves `Di Antah Barata`, `menurut arsip istana`, `Ujung-ujungnya`, `Untungnya itu cuma`).
- **Cold-read check:** Passed cleanly — every actor (`raja`, `Patih`, `warga`, `istana`) and every pronoun/reference (`tangkainya`, `mahkotanya`, `itu`) resolves unambiguously from speech alone; repaired early draft by placing Patih calming Raja before the rain hits (s10) and adding concrete verb `habis` to the physical ratio line (s16).
- **Script-relevant contract judged rules:**
  - `[pass] cold-open-antah-barata-hook`: Opens directly on kinetic paint-sloshing action at frame 0 with 11-word Antah Barata reversal (`<= 5.5 s`), zero greeting/intro/title card.
  - `[pass] systemic-allegory-no-defamation`: 100% fictional Antah Barata allegory anchored on verified *Potemkin village* / *Goodhart's Law* / *Campbell's Law* concepts in `SOURCES.md`, naming zero real officials, parties, or agencies and mocking zero tragedy victims.
  - `[pass] clause-to-action-visual-translation`: All 18 scenes pair 1-to-1 concrete physical actions (`3–13` words/scene) with zero abstract narration filler.
  - `[pass] rapid-visual-inventory`: s04–s07 execute 4 crisp 1-to-1 rapid inventory cuts (`3–4` words each, `~1.3–1.9 s` estimated).
  - `[pass] escalating-systemic-failures`: s09 (snapped wooden banana bonk + flying crown) and s10–s11 (tropical downpour washing paint into green rivers + bamboo-propped cardboard granary collapse) deliver 2 escalating comical physical backfires.
  - `[pass] sunset-pivot-and-deadpan-sight-gag`: s12–s13 cross-dissolve into warm apricot sunset + indigo cast shadows with lone floating wooden banana sight gag + deadpan official archive report.
  - `[pass] modern-analogy-and-physical-stat`: s15 delivers the everyday living-room rug-sweeping cutaway analogy; s16 physicalizes 100 liters of paint + 200 wooden bananas towering over 1 tiny burlap seed sack.
  - `[pass] clean-frame-and-ironic-button`: `0%` burned-in on-screen text across all 18 scenes; s17–s18 close on the absurd *Jawatan Cat Tahan Hujan* resolution and a deadpan present-day ironic button with zero CTA.
- **Authorization:** Agent-verified under delegated authorization (`--automation`, not human approval).

## Storyboard Check & Verification Log
- **Storyboard Gate (`episode_qa.py --stage storyboard`):** **`passed`** (exit `0`, `disclose: []`, saved at `video/verification/quality-gate-storyboard.json`).
- **Storyboard Craft Lint (`storyboard_lint.py --strict`):** **`passed`** (`18` frames, `max_push_streak: 1`, `text_dominated_share: 0.0`, `0` errors, `0` warnings).
- **Artifacts:**
  - Canonical plan: `video/STORYBOARD.md` (`18` scenes across 7 beats, `68.5 s` estimated, `status: built`)
  - Styled 3D stills: `video/boards/stills/` (`18` live-rendered Three.js v2 Nusantara PNGs)
  - Change-over-time poses: `video/boards/poses/` (`39` PNGs: `hook-0.0s.png`, `hook-0.4s.png`, `hook-3.0s.png` + `01-a-start.png..18-b-end.png`)
  - HTML review board: `video/boards/storyboard.html` (`57` images, `0` broken)
  - Composite board PNG: `video/boards/storyboard.png` (`1920 × 6738 px`, visually inspected end-to-end across all 3 slices)
- **Visual inspection & craft fixes applied prior to gate pass:**
  1. Batched static Nusantara village and Alun-Alun backdrop structures via `optimizeStaticGroup()` (`178 → 146` max draw calls `<= 150`, `44,902` max tris `<= 500k`).
  2. Replaced multi-material `BoxGeometry` faces on `createCardboardGranary` and `createOpticsBackdropBoard` with dedicated single-material `PlaneGeometry` faces so both the corrugated duct-tape cardboard back (`s06`/`s11`) and the sunny painted harvest canvas (`s14`) render razor-sharp.
  3. Switched `fxCanvas` to CPU-backed `{ willReadFrequently: true }` context, added full transform resets in `hideAllDynamic()`, and moved `s09` camera matrix update before `projectToScreen()` to eliminate double-buffer starburst ghosting and lock bit-identical seek identity (`max_pixel_diff: 0`).
  4. Pulled `s01` gate back and hid pre-build granary for `~32%` open blue sky clearance; widened `s04` roller, `s09` unobstructed Raja/crown impact, `s12` glowing sunset horizon puddle sight gag, `s15` full sweeper + doorway guest carpet cutaway, `s16` 3-column physical stat ratio, and `s17` erupting decree stacks.
- **Authorization:** Agent-verified under delegated authorization (`--automation`, not human approval).

## Audio Stage Check & Verification Log
- **Narration synthesis (`narration.py`):**
  - Provider / Model / Voice: `fish_audio` / `s3-pro-free` / `f74eaa8696fe42d8aa6fabdfe4f1a9fd` (resolved from `FISH_AUDIO_VOICE_ID` via Doppler)
  - File: `video/.media/audio/voice/narration-544c149365ea32d880b4.mp3` (SHA-256: `81c39f494b0bb9b70f89892031068c3bb3fc4eb31f38a0c6471256ed93cbff00`, `74.840813 s`, `-15.30 LUFS`, `-0.69 dBTP`)
  - Alignment: `ctc_wav2vec2_forced` (`indonesian-nlp/wav2vec2-large-xlsr-indonesian`, `155` word tokens, first sentence ends at `4.763 s <= 5.5 s`, last word `"kenyataan."` ends at `74.501 s`, leaving `0.432 s` clean musical cadence inside `74.933 s` total duration)
  - ASR verification & native listening (`listening: agent`): Natively listened end-to-end — crystal-clear deadpan Indonesian delivery, `0` spoken delivery tags, `0` clipped words, `similarity = 0.9477`. Sole `number_mismatch` (`melewati gapura` heard by Whisper `small` as `melewat tiga pura`) verified verbatim by native agent listening and explicitly overridden in `timings-verified.json`.
- **Acoustic scene boundary verification:** All 17 inter-scene transitions snapped to integer 30 fps frame boundaries inside measured silence valleys (`-56.5 dBFS` to `-97.7 dBFS` across `±20 ms`, `0` mid-word cuts), synced identically across `video/timing.json`, `video/assets/timing-data.js`, `video/index.html` (`data-duration="74.933333"`, `2248` frames `<= 75.0 s`), and `video/STORYBOARD.md` (`status: animated`, `storyboard_lint.py --strict`: `passed`, `0` errors / `0` warnings).
- **BGM & SFX assembly (`sound_design.py`):**
  - BGM: `video/audio/bgm-panen-pizzicato.wav` (`74.933333 s`, 48 kHz stereo PCM, `122 BPM` F-major comedic pizzicato/marimba/brass with sunset harmonic pivot `40.6–55.0 s` and F6/9 cadence button `74.15–74.88 s`, SHA-256: `0e787536fd1cebc1e1128f39b5aa2c3f231164ff891ca6fe8ff5ce8151d14a26`, placed at calibrated `data-volume="0.22"` under narration `data-volume="0.80"`). Natively listened (`listening: agent`).
  - SFX: `23` frame-synced cues across `media-use` bundled library (`pop`, `whoosh`, `whoosh-short`, `click`, `impact-bass-1`, `impact-bass-2`) + 6 bespoke 48 kHz procedural WAVs (`paint-splash`, `wood-knock`, `cardboard-crash`, `paper-flutter`, `rain-patter`, `broom-sweep`), with intentional SFX silence on `s12` quiet sunset sight gag and `s18` closing crane pull-back.
  - Validation: `sound_design.py --apply` & `--check` **`passed`** (`23` cues, plan SHA-256 `f5c5c226782d5011d5a0f52cf5dda876364bf03fd0667ca88adad56f9a48af1c`); `npx hyperframes lint` **`0 errors, 0 warnings`**.
- **Authorization:** Agent-verified under delegated authorization (`--automation`, not human approval).

## Verification Stage Check & Independent Review Log
- **Verification Gate (`episode_qa.py --stage verification --dom-lint`):** **`passed`** (exit `0`, `disclose: []`, saved at `video/verification/quality-gate-verification.json`).
- **Composition Digest:** `composition_sha256: 6a68b4b9139972d96e8a7054262d8abdcc97072746822a817886d26b6829d99e`
- **DOM & Technical Checks:** `dom_lint.py` **`passed`** (`g5_fails: 0`, `readcheck_fails: 0`), `npx hyperframes lint` **`0 errors, 0 warnings`**, WebGL budget `max_calls: 141 <= 150`, seek identity `max_pixel_diff: 0`.
- **Proof Film & Audio Verification:** `video/verification/proof.mp4` (`1080×1920`, `30 fps`, `74.933333 s`, `-14.04 LUFS`, `-1.00 dBTP`); `sound_design.py --export` **`passed`** (`23/23` cues matched within `0.02 ms`, `median_vocal_band_snr_db: 23.41 dB`, `longest_severe_masking_s: 0.025 s`); natively listened end-to-end (`listening: agent`).
- **Independent Subagent Review (`independent_review: subagent`, saved in `video/REVIEW.md`):**
  - Round 1 held delivery (`mean 5.57/10`, 7 P0 + 5 P1 findings + `wow_upgrade` unified painted-soil & 3D outlined emerald paint ground system).
  - All 7 P0 blockers, 5 P1 polish items, and the `wow_upgrade` were implemented, verified locally, re-rendered on Colab T4 GPU, and re-evaluated cold by the independent reviewer (`PASS — READY FOR DELIVERY`, `16/16` judged rules `[pass]`, `mean 7.71/10`: `style_fidelity 8`, `concept_wow 8`, `motion_craft 7`, `design_typography 8`, `finish_texture 7`, `sound_sync 8`, `technical 8`).
  - **`weakest_shot`:** `s08` (`21.30–25.93 s`, unobstructed crimson-gold Kereta Kencana reads cleanly but has a slightly boxy cabin compared to `s06`/`s14`/`s16`/`s17`).
- **Authorization:** Agent-verified and pre-render authorized under delegated authorization (`--automation`, not human approval).

## Export Stage Check & Verification Log
- **Export Gate (`episode_qa.py --stage export`):** **`passed`** (exit `0`, `disclose: []`, saved at `video/verification/quality-gate-export.json`).
- **Export Sound Verification (`sound_design.py --export`):** **`passed`** (`23/23` cues matched within `0.02 ms`, `median_vocal_band_snr_db: 23.41 dB`, `longest_severe_masking_s: 0.025 s`, saved at `video/verification/sound-design-export.json`).
- **Delivered Local Artifacts (`exports/`):**
  - Master video: `exports/panen-cat-hijau-antah-barata.mp4` (`139 MB` / `145,620,704 bytes`, `1080×1920 @ 30 fps`, `H.264 yuv420p / AAC 48 kHz stereo`, `74.933 s`, `-14.04 LUFS`, `-1.00 dBTP`, SHA-256 `2500479a2153f8e3bcfe5a3ec8fd20ed00bd6701e89afa10cb8fb32e5b402dac`). Rendered cleanly on Colab T4 GPU and warm `ce-gpu` session terminated immediately after export (`colab_runner.py down --session ce-gpu`).
  - Sidecar subtitles: `exports/panen-cat-hijau-antah-barata.srt` (`2,184 bytes`, `33` Bahasa Indonesia cues synced to measured CTC word timestamps, SHA-256 `9a5a156f337815986243db8b062bd3cda8caf3580fc11ca110b8c0ca3e831597`).
  - Cover / thumbnail: `exports/thumbnail.png` (`621,215 bytes`, `1080×1920`, Canonical Thumbnail Spec Opsi #1, cover text `PANEN PALSU` / `LUNTUR TOTAL!`, SHA-256 `bf5907b08db8d9df5ff018fe7f273f2cdcdd527f274886c23a59a2a9caa562f4`).

## Content Package Check & Verification Log
- **Package Gate (`episode_qa.py --stage package`):** **`passed`** (exit `0`, `disclose: []`, saved at `video/verification/quality-gate-package.json`).
- **Package file:** `CONTENT_PACKAGE.md` (shared package across `instagram`, `youtube_shorts`, `tiktok`, `facebook`, inherited from `CONTRACT.json` / `boards/sejarah-nyeleneh/ACCOUNTS.json`).
- **Title selection (`package_lint.py`, 10 candidates linted, top 3 retained):**
  - Recommended: `100 Liter Cat Hijau di Sawah Kering Antah Barata` (`48 chars`, `100/100`, `0%` overlap with `PANEN PALSU LUNTUR TOTAL!`)
  - Alternative 1: `100 Liter Cat Habis, Benih Cuma 1 Karung` (`40 chars`, `100/100`)
  - Alternative 2: `Kenapa Desa Antah Barata Mengecat Rumput Kering?` (`48 chars`, `100/100`)

## Google Drive Deliverables Upload (`drive_upload`)
- **Status:** `ok` (`synced_at: 2026-12-07T11:20:14Z`, `env_source: doppler`)
- **Remote path:** `sejarah-nyeleneh/panen-cat-hijau-antah-barata`
- **Folder ID:** `1RHK4E1nW2KRsrcHVVwUteRBNIvRHY2eH`
- **Folder URL:** https://drive.google.com/drive/folders/1RHK4E1nW2KRsrcHVVwUteRBNIvRHY2eH
- **Synced files (`4 uploaded, 0 updated, 0 skipped`):**
  - `panen-cat-hijau-antah-barata.mp4` (`145,620,704 bytes`, MD5 `9c708964e7f7803a706a45f8d543f6be`, ID `1x01n48ErfKj_2g8fNFufggYFmEU7KXwb`)
  - `panen-cat-hijau-antah-barata.srt` (`2,184 bytes`, MD5 `b804b35c01ac60767a0e1e9b49f60b88`, ID `1P7dyjCeYBPAkmY68aYguGsy4ozkhyIRo`)
  - `thumbnail.png` (`621,215 bytes`, MD5 `c56bc402c578047f333a52d753684d56`, ID `1hxXeipbDpjaJr3j0SDv01TMK_0rMdHiB`)
  - `CONTENT_PACKAGE.md` (`5,869 bytes`, MD5 `623db07fdf3b449c696636a79bdd887d`, ID `1lCAjM-dBCjktkbBqd2wY241nndmjhvHZ`)

## Stage Status & Next Action
- **Current stage:** `drive_upload` (`complete`)
- **Next action:** Ready for manual social-platform upload from the synced Google Drive folder (`panen-cat-hijau-antah-barata.mp4` + `panen-cat-hijau-antah-barata.srt` + `thumbnail.png` + `CONTENT_PACKAGE.md`) and Git PR review/merge into `main`.
