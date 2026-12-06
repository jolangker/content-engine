# Content Package — Perang Babi 1859 (`perang-babi-1859`)

Shared manual-publishing package for **Instagram Reels**, **YouTube Shorts**, **TikTok**, and **Facebook Reels** (`packaging.shared: true`, bound to `boards/sejarah-nyeleneh` `editorial v1 / visual v1`). All copy matches the delivered master (`exports/perang-babi-1859.mp4`, `71.0 s`) and verified claim boundaries in [SOURCES.md](SOURCES.md).

---

## Copy-Ready Publishing Assets

### Recommended Title

```text
461 Tentara vs 5 Kapal Perang Cuma Gara-Gara Babi
```

### Alternative Titles

- Alternative 1 (`specificity-data`): **Perang Paling Absurd: Korban Cuma 1 Ekor Babi**
- Alternative 2 (`direct-question`): **Bagaimana 1 Babi Menyeret Dua Negara ke Ambang Perang**

### Cover Text

- Cover text: **TRAGEDI KEBUN KENTANG 1859**
- Implemented in [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, `Bricolage Grotesque Bold`, 4 words, zero overlap with recommended title).

### Shared Caption

```text
Perang Babi 1859 di Pulau San Juan: Amerika vs Inggris tanpa satu pun korban jiwa manusia.

Cuma gara-gara 1 ekor babi yang memakan kebun kentang petani Amerika Lyman Cutlar, 461 tentara AS dan 5 kapal perang Inggris berhadapan berbulan-bulan akibat celah kalimat perjanjian perbatasan 1846.

Menurut catatan sejarah, meski gubernur Inggris sempat memerintahkan serangan, Laksamana Robert Baynes menolak menyeret dua negara besar ke perang soal babi. Keduanya akhirnya menjaga pulau bersama selama 12 tahun hingga arbitrase Kaiser Wilhelm I pada 1872 menetapkan Pulau San Juan milik AS—sementara bendera Inggris masih berkibar damai di bekas markasnya di taman nasional sana.

Sumber: U.S. National Park Service (San Juan Island NHP), Legion Magazine, Historic UK.

#SejarahNyeleneh #PerangBabi #SejarahDunia #PulauSanJuan #KisahNyata
```

### Hashtags

```text
#SejarahNyeleneh #PerangBabi #SejarahDunia #PulauSanJuan #KisahNyata
```

### Editorial Keywords

```text
perang babi 1859, pig war san juan island, sejarah perang tanpa korban jiwa, perang amerika vs inggris, lyman cutlar, kapten george pickett, laksamana robert baynes, arbitrase kaiser wilhelm 1872, perjanjian oregon 1846, fakta sejarah unik, sejarah nyeleneh, kisah nyata sejarah dunia
```

### Target Search Queries

```text
perang babi 1859 pulau san juan
perang amerika inggris gara gara babi
perang tanpa korban jiwa manusia
```

---

## Editorial Notes (Do Not Paste)

- **Title candidate selection:** Drafted and linted 10 candidates across varied formulas via `package_lint.py` paired with cover text `TRAGEDI KEBUN KENTANG 1859` across `instagram`, `youtube_shorts`, `tiktok`, and `facebook`. Retained top 3 distinct formulas (`the-comparison` recommended `49 chars` / `100/100`, `specificity-data` alt 1 `45 chars` / `100/100`, `direct-question` alt 2 `53 chars` / `100/100`), all with `0%` word duplication against the 4-word cover text.
- **Feed-fold & search check:** Opening caption line is `90 chars` (`<= 100 chars` TikTok fold, `<= 125 chars` IG/FB fold) and carries the full payoff + core tokens for all 3 target search queries above `...more`.
- **Voice & claim guardrails:** Preserves deadpan conversational Indonesian (`cuma gara-gara`, `menurut catatan`), zero banned greetings or hard engagement CTAs, zero unsupported claims, and avoids apocryphal banter flagged in [SOURCES.md](SOURCES.md).
- **YouTube chapters:** Not applicable (`packaging.require_chapters: false`, vertical 9:16 short-form `71.0 s`).

---

## Delivery Metadata

| Field | Value |
| --- | --- |
| Production slug | `perang-babi-1859` |
| Board & revision | `sejarah-nyeleneh` (`editorial v1 / visual v1`) |
| Destination accounts snapshot | `boards/sejarah-nyeleneh/ACCOUNTS.json` (`accounts: []`; handles unassigned) |
| Intended destinations | `instagram`, `youtube_shorts`, `tiktok`, `facebook` (`shared: true`) |
| Language | Bahasa Indonesia (`id`) |
| Delivered master video | [exports/perang-babi-1859.mp4](exports/perang-babi-1859.mp4) (`103 MB`, SHA-256 `070e0a6ab0426974b3d6508595871baed22503a9b231e7fffb61ae18030e1266`) |
| Sidecar subtitles | [exports/perang-babi-1859.srt](exports/perang-babi-1859.srt) (`39` cues, Bahasa Indonesia, synced to measured narration timestamps) |
| Cover / thumbnail artwork | [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, `931 KB`, cover text `TRAGEDI KEBUN KENTANG 1859`) |
| Verified duration & speed | `71.0 s` (`1.0×` delivery speed) |
| Dimensions, aspect & format | `1080 × 1920` (`9:16`), `30.0 fps`, MP4 (`H.264` / `AAC`) |
| Caption mode | Sidecar (`.srt`), `0%` burned-in video text (clean cinema master) |
| Verified loudness | `-13.87 LUFS` integrated, `-1.31 dBTP` true peak (within `-15.5..-13.0 LUFS`, `<= -0.5 dBTP`) |
| Source attribution | U.S. National Park Service (San Juan Island NHP), Legion Magazine (Tim Cook, 2023), Historic UK (2015) — full claim map in [SOURCES.md](SOURCES.md) |
| Unset manual upload settings | Publication date/time, timezone, visibility, audience designation, sponsorship/paid promotion, and licensing/rights declarations remain unset for manual operator choice at upload. |
