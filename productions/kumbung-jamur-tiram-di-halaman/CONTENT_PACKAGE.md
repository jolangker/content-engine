# Content Package — Bikin Kumbung Mini Jamur Tiram di Halaman

Shared package for board `budidaya-di-halaman` (`editorial v9 / visual v5`). Use this copy unchanged across all three inherited accounts in [`boards/budidaya-di-halaman/ACCOUNTS.json`](../../boards/budidaya-di-halaman/ACCOUNTS.json): Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`).

---

## Publishable Copy

### Recommended Title (41 chars — YouTube `meta.title` & first line of shared caption)

```text
Bikin Kumbung Mini Jamur Tiram di Halaman
```

### Alternative Titles

1. **Curiosity / problem angle (56 chars):**
   ```text
   Kenapa Baglog Jamur Tiram Gagal Mekar Kalau Rak Terbuka?
   ```
2. **Transformation angle (58 chars):**
   ```text
   Dari Rak Bambu Terbuka Jadi Kumbung Jamur Tiram di Halaman
   ```

### Shared Caption (918 chars — Instagram, YouTube, Facebook)

```text
Bikin Kumbung Mini Jamur Tiram di Halaman

Mulai dari rak bambu tiga tingkat berisi seratus baglog di sudut halaman, kumbung mini jamur tiram ini berkembang lewat tujuh perbaikan nyata: atap teduh miring dan dinding paranet penahan panas, lantai pasir lembap plus semprot kabut halus, tepi atap miring panjang penahan tampias hujan, jendela ventilasi silang berkasa agar tudung melebar penuh, perangkap plastik kuning berminyak untuk lalat jamur tanpa racun kimia, isolasi baglog berkapang hijau dan perenggangan susunan, hingga panen cabut utuh sampai pangkal agar gelombang tunas berikutnya tumbuh merata.

Catatan: visualisasi halaman, ukuran kumbung, dan pertumbuhan jamur dalam video ini adalah ilustrasi skematis. Nilai sekitar Rp230.000 adalah estimasi kasar harga pasar kotor untuk panen awal 10 kg jamur tiram segar dengan acuan Rp23.000/kg per November 2026 (bukan laba bersih maupun jaminan penghasilan).

Habis ini, apa lagi yang mau kamu bikin di halaman?

#bikindihalaman #jamurtiram #kumbungjamur #budidayajamur #budidayahalaman
```

### Hashtags (5, included at end of caption)

```text
#bikindihalaman #jamurtiram #kumbungjamur #budidayajamur #budidayahalaman
```

### Editorial Keywords (comma-separated)

```text
kumbung jamur tiram, budidaya jamur tiram di halaman, rak bambu baglog jamur, cara mengatur kelembapan kumbung, ventilasi kumbung jamur, perangkap kuning lalat jamur, bikin di halaman
```

---

## Thumbnail & Video Cover

- **Thumbnail image:** [`exports/thumbnail.png`](exports/thumbnail.png) (`1080 × 1920`, PNG, `683,180` bytes, SHA-256 `bdf8ec712b7cc41403c6a767bcef3900c882e76c3fe2268f1b6ac7d622671b74`).
- **On-image cover text (implemented):** `Bikin kumbung` / `jamur tiram` (yellow highlight `#FFD44D` on `jamur tiram`; exact-match artwork closes the video as the `0.500 s` delivered end card from `82.767 s` to `83.267 s`).
- **In-video cover offset (Trypost `meta.cover_offset_ms`):** `83017` ms (`83,267 ms - 250 ms`, midpoint of the delivered `0.500 s` end card inside the `83.267 s` MP4).
  - **Instagram (`instagram_reel`):** `supports_video_cover: true` → set `cover_offset_ms: 83017` on the attached video item.
  - **YouTube (`youtube_short`):** `supports_video_cover: false` → manually upload `exports/thumbnail.png` in YouTube Studio if desired.
  - **Facebook (`facebook_reel`):** `supports_video_cover: false` → manually upload `exports/thumbnail.png` in Meta Business Suite if desired.

---

## Delivery Metadata & Verification

| Field | Value |
| --- | --- |
| **Production slug** | `kumbung-jamur-tiram-di-halaman` |
| **Board** | `budidaya-di-halaman` (rev 10, `editorial v9 / visual v5`, contract SHA-256 `6681a52a9464efab8b2c846a0b08b731e06fde1e9a947e9772b333d54eac9626`) |
| **Language** | Indonesian (`id-ID`, conversational second-person `"kamu"`) |
| **Intended destinations** | Inherited board set (`boards/budidaya-di-halaman/ACCOUNTS.json`, SHA-256 `098943ff65eaf188fd7ea3a1b4e769e0729f78269e896a789af8e13c624e1d94`): Instagram `@bikindihalaman.id` (`instagram_reel`), YouTube `@bikindihalaman_id` (`youtube_short`), Facebook `Bangun Di Halaman` (`facebook_reel`) |
| **Delivered video** | [`exports/kumbung-jamur-tiram-di-halaman.mp4`](exports/kumbung-jamur-tiram-di-halaman.mp4) (`35,732,230` bytes / `34.08 MB`, SHA-256 `e329a74eaf24446f8000210fa502e3c93c9c00ab0f912ec54e3363d265368b4a`) |
| **Video format** | `1080 × 1920` (9:16), H.264 (`yuv420p`) / AAC (`192 kbps`, `48 kHz`), `30.0 fps` (`2,498` frames restamped 1.25× from `24 fps` `104.083 s` 1× master), exact duration **`83.267 s`** |
| **Audio loudness** | Integrated **`-14.04 LUFS`**, true peak **`-3.00 dBTP`** (pitch-preserved `atempo=1.25` + two-pass loudnorm, `bgm: none`, 44 word-anchored organic SFX cues, natively listened at 1× and 1.25×) |
| **Captions** | **Both:** burned-in centered 46 px DM Sans 800 active-word captions + sidecar SRT [`exports/kumbung-jamur-tiram-di-halaman.srt`](exports/kumbung-jamur-tiram-di-halaman.srt) (`46` cues, 1.25× scaled, SHA-256 `efcb4e0e62261fbfecd5225dbda53c5af082fa9da38fcbe7346cd6689590a6a4`) |
| **Quality gate** | `episode_qa.py --stage export` **passed** (`disclose: []`, [`video/verification/quality-gate-export.json`](video/verification/quality-gate-export.json)); independent jury Pass 3 **APPROVE FOR DELIVERY RENDER** (`18/18` judged rules pass, `0` open P0s, 6/7 rubric dimensions `8.0/10` and `technical 9.0/10`, [`video/REVIEW.md`](video/REVIEW.md)) |
| **Optional platform settings** | Unset / platform defaults (no paid sponsorship, no audience override, no scheduled publication date) |

---

## Credits & Source Traceability

- **Narration:** ElevenLabs `eleven_v4` board default voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `board_config`, single 237-word continuous take).
- **Sound effects:** 44 frame-locked organic SFX cues from the board Visual v5 CC0/Pixabay library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`); BGM `none`.
- **Factual & price references:** See [`SOURCES.md`](SOURCES.md) — BBPP Lembang Kementan RI (bamboo kumbung shade, 80–90% RH fruiting, 4:1 soil-sand floor & misting), Distankan & Prokomsetda Kab. Buleleng (whole-cluster root harvesting & sanitation), Pustaka BPPSDMP Kementan RI (15 Jun 2026: chemical-free yellow oil-coated plastic *Lycoriella* traps, *Trichoderma* green mold isolation & spacing), *Journal of Fungi* (`PMC9321156`, 2022: high-CO₂ spindly stems & small caps fixed by cross-ventilation), Kemendikdasmen Bahan Ajar / INSTIPER Yogyakarta (Mar 2025) / UWKS Surabaya (Sep–Nov 2025) yield benchmarks, and dated **November 2026** Indonesian fresh market price survey (`Rp23.000–Rp30.000/kg`, conservative lower end `Rp23.000/kg × 10 kg ≈ Rp230.000` gross estimate).
