# Content Package — Bikin Kebun Tomat Irigasi Kendi di Halaman

Shared manual upload package for all configured board destinations (`boards/budidaya-di-halaman/ACCOUNTS.json`): **Instagram** (`@bikindihalaman.id`), **YouTube Shorts** (`@bikindihalaman_id`), and **Facebook Reels** (`Bangun Di Halaman`). Use the title, shared caption, hashtags, keywords, and separate thumbnail unchanged across all three platforms.

---

## Publishable Copy (Shared Across All Destinations)

### Title (<= 100 characters)

- **Recommended (YouTube title & first line of shared caption):**
  `Tanam Kendi di Halaman: Irigasi Bawah Tanah Hemat Air sampai Panen 10 Kg Tomat` *(78 karakter)*
- **Alternative 1:**
  `Irigasi Kendi Gerabah di Halaman Sendiri: 7 Perbaikan sampai Panen 10 Kg Tomat` *(78 karakter)*
- **Alternative 2:**
  `Cara Pakai Kendi Tanah Liat untuk Siram Otomatis Tomat di Halaman Rumah` *(71 karakter)*

### Shared Caption (Instagram, YouTube, Facebook — <= 2,200 characters)

```text
Tanam Kendi di Halaman: Irigasi Bawah Tanah Hemat Air sampai Panen 10 Kg Tomat

Cukup tanam kendi gerabah di bedengan halaman, kamu bisa bikin sistem irigasi bawah tanah pasif (olla) tanpa pompa dan tanpa listrik. Pori tanah liatnya otomatis merembeskan air hanya saat tanah di sekitar akar mengering. Supaya tomatnya tumbuh subur sampai panen lebat, ada tujuh perbaikan fisik yang dipasang bertahap:

1. Ganti kendi berglasir dengan kendi gerabah polos tanpa glasir agar air bisa merembes lewat pori dindingnya.
2. Tutup mulut kendi memakai piringan gerabah yang pas untuk menekan penguapan dan mencegah jentik nyamuk.
3. Geser bibit tomat pinggir mendekat ke zona rembesan lembap (radius sejengkal dari dinding kendi) supaya akarnya memeluk gerabah.
4. Tebar mulsa jerami kering di permukaan bedengan agar tanah tetap adem saat terik siang dan sekali isi air tahan sekitar empat hari.
5. Gali parit dangkal di pinggir bedengan supaya genangan hujan deras langsung mengalir keluar dan akar tak busuk.
6. Tancapkan ajir bambu dan ikat batang tomat berbuah secara longgar agar buah menggantung bersih dari mulsa basah.
7. Saring air isi ulang memakai kain halus agar endapan lumpur tak menyumbat pori kendi dari dalam.

Catatan: Ilustrasi ini berskala pekarangan rumah (6 batang tomat di sekitar 2 kendi) dengan kompresi waktu ~3 bulan budidaya. Angka panen sekitar 10 kg × Rp9.800/kg ≈ Rp98.000 merupakan estimasi nilai kotor berdasarkan harga rata-rata Tomat Merah pasar Jawa Timur (SISKAPERBAPO DISPERINDAG Jatim, Des 2026: Rp9.830/kg), bukan jaminan keuntungan bersih.

Habis ini, apa lagi yang mau kamu bikin di halaman?

#bikindihalaman #irigasikendi #ollairrigation #tanamtomat #berkebundihalaman
```

### Hashtags (5 max, includes `#bikindihalaman`)

`#bikindihalaman #irigasikendi #ollairrigation #tanamtomat #berkebundihalaman`

### Keywords / Tags (comma-separated)

`bikin di halaman, irigasi kendi, olla irrigation, irigasi bawah tanah, kendi gerabah tanpa glasir, tanam tomat di halaman, berkebun hemat air, siram tanaman otomatis tanpa listrik, mulsa jerami tomat, budidaya tomat rumahan`

### Cover / Thumbnail Text (Implemented in `exports/thumbnail.png`)

- **Layout:** T1 Before/After Diagonal Split (`AWAL` bare soil bed with glazed pot vs `HASIL` sunlit complete tomato garden with buried porous terracotta pots + curved `#FFD44D` transformation arrow inside central `1:1` crop).
- **Headline (Bricolage Grotesque 800):**
  - Line 1 (`#FFF9E8`): `TANAM KENDI`
  - Line 2 (tilted `#FFD44D` badge): `PANEN 10 KG TOMAT!`
- Deliver `exports/thumbnail.png` separately for manual cover upload (no in-video thumbnail end card).

---

## Delivery Metadata & Verified Local Files

- **Production slug:** `irigasi-kendi-tomat-halaman`
- **Board & revision:** `budidaya-di-halaman` (Revision 12 — `editorial v10 / visual v6`)
- **Language:** Indonesian (`id`)
- **Affiliate mode:** `off`
- **Destination accounts (manual publishing):**
  - Instagram: `@bikindihalaman.id`
  - YouTube: `@bikindihalaman_id`
  - Facebook: `Bangun Di Halaman`
- **Delivered video:** [irigasi-kendi-tomat-halaman-1.25x.mp4](exports/irigasi-kendi-tomat-halaman-1.25x.mp4)
  - Format: `1080 × 1920` (9:16 portrait), `30.0 fps`, H.264 (`yuv420p`, `+faststart`) + AAC `192 kbps` `48 kHz`
  - Delivered duration: `83.58 s` at `1.25×` speed (pitch-kept `atempo=1.25` from `104.5 s` / `30 fps` 1× master)
  - Loudness: `-14.03 LUFS` integrated, `-0.93 dBTP` true peak (within `-15..-13 LUFS` & `<= -0.5 dBTP`)
  - File size: `22,496,293 bytes`
  - SHA-256: `1174fa6233c4fddb0448318faa6fe57f567ea82ef604b47a736ab5aaaac6ca46`
- **Thumbnail (separate manual cover upload):** [thumbnail.png](exports/thumbnail.png) (`1080 × 1920`, `406,517 bytes`, SHA-256 `4435d4447e1264d52ce267c794932e4e83c7ef6c94149bbad640427209c71823`)
- **Sidecar captions (`1.25×` retimed):** [irigasi-kendi-tomat-halaman-1.25x.srt](exports/irigasi-kendi-tomat-halaman-1.25x.srt) (`3,327 bytes`, SHA-256 `43271ddf82e86ad6e7d36603ab4360996fd9807849bf8121a318684e1c7c1518`)
- **Caption mode:** Both — progressive word-synced burned-in captions (`DM Sans 800`, `46 px`) + `1.25×` sidecar `.srt` file.
- **Audio provenance:** ElevenLabs `eleven_v4` voice Pribs (`5g0yKK2JwTRka0IG61Hh`), `bgm: none`, 36 frame-aligned organic SFX cues from the board library (`boards/budidaya-di-halaman/assets/sfx/`).
- **Source attribution:** Grounded in [SOURCES.md](SOURCES.md) (Bainbridge 2001, Wikipedia Olla, AJFAND 2023, Zenodo 2026, Wikipedia ID Tomat, SISKAPERBAPO DISPERINDAG Jawa Timur 3 Des 2026).
- **Optional manual upload settings (explicitly unset):** publication schedule/timezone, YouTube category/privacy, AI-content disclosure flags, monetization/sponsorship toggles — decide manually on each platform.
