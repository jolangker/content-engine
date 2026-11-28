# Content Package — Bikin Menara Cabai Rawit dari Sisa Dapur Sendiri

Shared package for board `budidaya-di-halaman` (`editorial v9 / visual v5`). Use this copy unchanged across all three inherited accounts in [`boards/budidaya-di-halaman/ACCOUNTS.json`](../../boards/budidaya-di-halaman/ACCOUNTS.json): Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`).

---

## Publishable Copy

### Recommended Title (48 chars — YouTube `meta.title` & first line of shared caption)

```text
Bikin Menara Cabai Rawit dari Sisa Dapur Sendiri
```

### Alternative Titles

1. **Compost-core mechanism angle (55 chars):**
   ```text
   Ubah Drum Bekas Jadi Menara Cabai Rawit Berporos Kompos
   ```
2. **Seven-upgrade transformation angle (57 chars):**
   ```text
   7 Upgrade Menara Cabai Rawit di Sudut Halaman Anti Rontok
   ```

### Shared Caption (976 chars — Instagram, YouTube, Facebook)

```text
Bikin Menara Cabai Rawit dari Sisa Dapur Sendiri

Mulai dari drum plastik food-grade bekas yang dilubangi bertingkat di sudut halaman, menara cabai rawit ini berkembang lewat tujuh perbaikan nyata: pipa PVC berlubang di poros tengah berisi sisa sayur dan cacing tanah agar lembap serta nutrisi merata sampai kantong bawah, tutup rapat di ujung pipa biar bebas lalat dan bau, lubang kuras di atas dudukan bata berbaki penampung air lindi, mulsa sabut kelapa penahan terik siang, tudung plastik bening melengkung pelindung bunga dari hujan deras, perangkap likat kuning pengendali kutu kebul tanpa semprot kimia, hingga gelang bambu penyangga dahan saat buah lebat memerah.

Catatan: visualisasi halaman, irisan perakaran, dan laju tumbuh adalah ilustrasi skematis; pipa kompos hanya diisi sisa sayur nabati tanpa daging atau minyak. Nilai sekitar Rp285.000 adalah estimasi kasar harga pasar kotor untuk akumulasi panen bertahap sekitar 5 kg cabai rawit merah (acuan panel harga konsumen Jawa Timur Rp57.000/kg per 28 November 2026, bukan laba bersih maupun jaminan penghasilan), untuk kebutuhan dapur sendiri dan warung sebelah.

Habis ini, apa lagi yang mau kamu bikin di halaman?

#bikindihalaman #menaracabai #cabairawit #komposcacing #budidayahalaman
```

### Hashtags (5, included at end of caption)

```text
#bikindihalaman #menaracabai #cabairawit #komposcacing #budidayahalaman
```

### Editorial Keywords (comma-separated)

```text
menara cabai rawit, menara tanam poros kompos, compost tower cabai, budidaya cabai rawit di halaman, vertikultur drum plastik, kompos cacing pipa pvc, perangkap kuning kutu kebul, tudung hujan cabai, mulsa sabut kelapa, bikin di halaman
```

---

## Thumbnail & Video Cover

- **Thumbnail image:** [`exports/thumbnail.png`](exports/thumbnail.png) (`1080 × 1920`, PNG, `587,158` bytes, SHA-256 `e7048e3ec79f2a4b87ee3ec4b625f3460c2ba386a9d050378057e0672c3b221f`).
- **On-image cover text (implemented, 5 words inside `1080 × 1080` safe area `y 420–1500`):** `Menara cabai rawit` / `dari sisa dapur` (yellow highlight `#FFD44D` on `cabai rawit`; identical artwork closes the film as the `0.500 s` delivered end card from `77.500 s` to `78.000 s`).
- **In-video cover offset (Trypost `meta.cover_offset_ms`):** `77750` ms (`78,000 ms - 250 ms`, midpoint of the delivered `0.500 s` end card inside the `78.000 s` MP4).
  - **Instagram (`instagram_reel`):** `supports_video_cover: true` → set `cover_offset_ms: 77750` on the attached video item when queuing/publishing.
  - **YouTube (`youtube_short`):** `supports_video_cover: false` → upload [`exports/thumbnail.png`](exports/thumbnail.png) manually in YouTube Studio if desired.
  - **Facebook (`facebook_reel`):** `supports_video_cover: false` → upload [`exports/thumbnail.png`](exports/thumbnail.png) manually in Meta Business Suite if desired.

---

## Delivery Metadata & Verification

| Field | Value |
| --- | --- |
| **Production slug** | `menara-cabai-poros-kompos` |
| **Board** | `budidaya-di-halaman` (rev 10, `editorial v9 / visual v5`, contract SHA-256 `6681a52a9464efab8b2c846a0b08b731e06fde1e9a947e9772b333d54eac9626`) |
| **Language** | Bahasa Indonesia (`id-ID`, conversational second-person `"kamu"`) |
| **Intended destinations** | Inherited board set (`boards/budidaya-di-halaman/ACCOUNTS.json`, SHA-256 `098943ff65eaf188fd7ea3a1b4e769e0729f78269e896a789af8e13c624e1d94` — package-only endpoint, no external upload executed): Instagram `@bikindihalaman.id` (`instagram_reel`), YouTube `@bikindihalaman_id` (`youtube_short`), Facebook `Bangun Di Halaman` (`facebook_reel`) |
| **Delivered video** | [`exports/menara-cabai-poros-kompos.mp4`](exports/menara-cabai-poros-kompos.mp4) (`37,313,458` bytes / `35.58 MB`, SHA-256 `823b0e4229c08c802b70ceffb42d5aa6aedffc5e7e3f1b017c1bbd06b9ca6e02`) |
| **Video format** | `1080 × 1920` (9:16), H.264 High (`yuv420p`) / AAC `48 kHz` `192 kbps`, `30.0 fps` (`2,340` frames, `1.25×` restamped from `24 fps` `1×` master `97.500 s`), exact duration **`78.000 s`** |
| **Audio loudness** | Integrated **`-14.04 LUFS`**, true peak **`-2.23 dBTP`** (two-pass EBU R128 `loudnorm`, `bgm: none`, 45 word-locked organic SFX cues, `33.68 dB` median vocal-band SNR, natively listened at `1×` and `1.25×`) |
| **Captions** | **Both:** burned-in progressive `46 px` DM Sans 800 captions + `1.25×` sidecar SRT [`exports/menara-cabai-poros-kompos.srt`](exports/menara-cabai-poros-kompos.srt) (`42` cues, `2,966` bytes, SHA-256 `3c95dafaaed47fff64185d5ea4b9fdab3339a0ef91e6265622e49019abace1e7`) |
| **Quality gate** | `episode_qa.py --stage export` **passed** (`disclose: []`, [`video/verification/quality-gate-export.json`](video/verification/quality-gate-export.json)); independent jury Pass 2 **APPROVE FOR DELIVERY RENDER** (`18/18` judged rules `[pass]`, `0` open P0s, all `7/7` rubric dimensions **`8.0/10`**, [`video/REVIEW.md`](video/REVIEW.md)) |
| **Optional platform settings** | Unset / platform defaults (publication date, visibility, audience designation, sponsorship, and rights declarations left unset for user/queue selection) |

---

## Credits & Source Traceability

- **Narration:** ElevenLabs `eleven_v4` board voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `board_config`, single 240-word continuous take `91.324 s`).
- **Sound effects:** 45 word-locked organic SFX and diegetic ambience cues from the board Visual v5 CC0/Pixabay library (`boards/budidaya-di-halaman/assets/sfx/manifest.json` & [`video/assets/audio/CREDITS.md`](video/assets/audio/CREDITS.md)); BGM `none`.
- **Factual & price references:** See [`SOURCES.md`](SOURCES.md) — BBPP Lembang & e-Publikasi Kementerian Pertanian RI (*Vertikultur Solusi Bertanam di Lahan Sempit*), Pustaka BPPSDMP Kementerian Pertanian RI (*Budi Daya Cabai di Pekarangan* & *Kendalikan Hama Penyakit Tepat, Produksi Cabai Meningkat*), PPID Kementan RI (*SOP Budidaya Cabai Rawit*), Distankan Kab. Buleleng, IPB Digitani (*Kutu Kebul & Perangkap Kuning*), Garden Tower / DIY Worm Tower documentation, and **SISKAPERBAPO Disperindag Provinsi Jawa Timur** (accessed **28 Nov 2026**: `Cabe Rawit Merah / kg = Rp56.717`; rounded `Rp57.000/kg × 5 kg ≈ Rp285.000` gross market estimate).
