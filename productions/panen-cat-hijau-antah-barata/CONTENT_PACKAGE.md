# Content Package — Panen Raya Cat Hijau Antah Barata (`panen-cat-hijau-antah-barata`)

Shared manual-publishing package for **Instagram Reels**, **YouTube Shorts**, **TikTok**, and **Facebook Reels** (`packaging.shared: true`, bound to `boards/sejarah-nyeleneh` `editorial v2 / visual v2` — *Kronik Antah Barata*). All copy matches the delivered master ([exports/panen-cat-hijau-antah-barata.mp4](exports/panen-cat-hijau-antah-barata.mp4), `74.93 s`) and verified satirical-fiction & conceptual boundaries in [SOURCES.md](SOURCES.md).

---

## Copy-Ready Publishing Assets

### Recommended Title

```text
100 Liter Cat Hijau di Sawah Kering Antah Barata
```

### Alternative Titles

- Alternative 1 (`specificity-data`): **100 Liter Cat Habis, Benih Cuma 1 Karung**
- Alternative 2 (`direct-question`): **Kenapa Desa Antah Barata Mengecat Rumput Kering?**

### Cover Text

- Cover text: **PANEN PALSU LUNTUR TOTAL!**
- Implemented in [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, `Bricolage Grotesque Bold`, Canonical Thumbnail Spec Opsi #1, 4 words, `0%` overlap with recommended title).

### Shared Caption

```text
Di Antah Barata, 100 liter cat hijau dan 200 pisang kayu luntur seketika saat raja datang.

Kronik Antah Barata kali ini mengisahkan satir birokrasi panen palsu dan animasi satir asal pimpinan senang di desa kemarau: rumput kering dicat hijau, pisang kayu dipaku rapi, hingga lumbung kardus disangga bambu.

Saat hujan deras melunturkan seluruh panggung panen menjadi sungai cat hijau, arsip istana tetap mencatat kunjungan sukses — dan solusinya? Meresmikan Jawatan Cat Tahan Hujan. Untungnya itu cuma di Antah Barata.

Catatan: Kisah fiksi satir murni semesta Antah Barata (terinspirasi konsep Potemkin village, Goodhart's Law & Campbell's Law); tidak merujuk tokoh, partai, atau lembaga nyata mana pun.

#AntahBarata #KronikAntahBarata #SejarahNyeleneh #SatirBirokrasi #AnimasiIndonesia #KomediSatir
```

### Hashtags

```text
#AntahBarata #KronikAntahBarata #SejarahNyeleneh #SatirBirokrasi #AnimasiIndonesia #KomediSatir
```

### Editorial Keywords

```text
kronik antah barata, sejarah nyeleneh, satir birokrasi indonesia, panen palsu cat hijau, asal pimpinan senang, animasi satir indonesia, pisang kayu antah barata, lumbung kardus, jawatan cat tahan hujan, potemkin village, animasi 3d nusantara, komedi sosial indonesia
```

### Target Search Queries

```text
kronik antah barata cat hijau sawah kering
satir birokrasi panen palsu pisang kayu
animasi satir asal pimpinan senang
```

---

## Editorial Notes (Do Not Paste)

- **Title candidate selection:** Drafted and linted 10 Bahasa Indonesia title candidates across varied mechanisms via `package_lint.py` paired with cover text `PANEN PALSU LUNTUR TOTAL!` across `instagram`, `youtube_shorts`, `tiktok`, and `facebook`. Retained top 3 distinct formulas (`specificity-data` recommended `48 chars` / `100/100`, `specificity-data` contrast alt 1 `40 chars` / `100/100`, `direct-question` alt 2 `48 chars` / `100/100`), all with `0%` word overlap against the 4-word cover text.
- **Feed-fold & 3-Query Search Test:** Opening caption line is `90 chars` (`<= 100 chars` TikTok fold, `<= 125 chars` IG/FB fold) and carries the full payoff above `...more`; Title + top 2 caption lines cover all core tokens for the 3 target search queries naturally.
- **Voice & satirical-fiction guardrails:** Preserves deadpan conversational Indonesian (`Di Antah Barata`, `arsip istana`, `Untungnya itu cuma`), zero `banned_phrases`, zero `wont_claim` violations, zero hard CTA, and explicit fictional-satire disclosure grounded in conceptual sources in [SOURCES.md](SOURCES.md).
- **YouTube chapters:** Not applicable (`packaging.require_chapters: false`, vertical `9:16` short-form `74.93 s`).

---

## Delivery Metadata

| Field | Value |
| --- | --- |
| Production slug | `panen-cat-hijau-antah-barata` |
| Board & revision | `sejarah-nyeleneh` (`editorial v2 / visual v2` — *Kronik Antah Barata*, commit `eaac7bd`) |
| Destination accounts snapshot | `boards/sejarah-nyeleneh/ACCOUNTS.json` (`accounts: []`; handles unassigned) |
| Intended destinations | `instagram`, `youtube_shorts`, `tiktok`, `facebook` (`shared: true`) |
| Language | Bahasa Indonesia (`id`) |
| Delivered master video | [exports/panen-cat-hijau-antah-barata.mp4](exports/panen-cat-hijau-antah-barata.mp4) (`139 MB`, SHA-256 `2500479a2153f8e3bcfe5a3ec8fd20ed00bd6701e89afa10cb8fb32e5b402dac`) |
| Sidecar subtitles | [exports/panen-cat-hijau-antah-barata.srt](exports/panen-cat-hijau-antah-barata.srt) (`33` cues, Bahasa Indonesia, synced to measured CTC word timestamps, SHA-256 `9a5a156f337815986243db8b062bd3cda8caf3580fc11ca110b8c0ca3e831597`) |
| Cover / thumbnail artwork | [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, `607 KB`, Canonical Thumbnail Spec Opsi #1, cover text `PANEN PALSU LUNTUR TOTAL!`, SHA-256 `bf5907b08db8d9df5ff018fe7f273f2cdcdd527f274886c23a59a2a9caa562f4`) |
| Verified duration & speed | `74.933 s` (`2248` frames, `1.0×` delivery speed) |
| Dimensions, aspect & format | `1080 × 1920` (`9:16`), `30.0 fps`, MP4 (`H.264` `yuv420p` / `AAC` `48 kHz` stereo) |
| Caption mode | Sidecar (`.srt`), `0%` burned-in video text (clean cinema master) |
| Verified loudness & SFX sync | `-14.04 LUFS` integrated, `-1.00 dBTP` true peak (within `-15.5..-13.0 LUFS`, `<= -0.5 dBTP`); `23/23` SFX cues verified (`median_vocal_band_snr_db: 23.41 dB`) |
| Conceptual references | Britannica (*Potemkin village*), Wikipedia (*Goodhart's law*), U.S. Dept. of Education IES REL Mid-Atlantic (*Campbell's Law*) — full reference map in [SOURCES.md](SOURCES.md) |
| Unset manual upload settings | Publication date/time, timezone, visibility, audience designation, sponsorship/paid promotion, and licensing/rights declarations remain unset for manual operator choice at upload. |
