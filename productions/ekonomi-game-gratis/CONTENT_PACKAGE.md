# Content Package — `ekonomi-game-gratis`

## Ready-to-Paste Publishing Copy (YouTube Long-Form 16:9)

### Recommended Title

```text
Kenapa Game Gratis Lebih Untung dari Game Rp1 Juta?
```

### Alternative Titles

- Alternative 1 (Specificity & Data, 51 chars): `Cara Game Rp0 Mencetak $113 Miliar Tanpa Harga Jual`
- Alternative 2 (Specificity & Data, 47 chars): `Kenapa Game Rp0 Bisa Cetak $113 Miliar Setahun?`

### Cover Text

- **Implemented in [exports/thumbnail.png](exports/thumbnail.png) (`1920×1080`, `16:9`):** `CUMA 2% BAYAR!` (3-word left stack on `#09090B` paired with B&W smartphone photo, `Rp0` pill, and single `$113,3 MILIAR USD / TAHUN` hero proof badge on `#A3E635` diagonal right; bottom-right YouTube duration corner kept clear).

### YouTube Description

```text
Ekonomi game gratis (free-to-play) mampu mencetak $113,3 miliar di mobile meski lebih dari 95% pemainnya tidak pernah membayar sepeser pun. Bagaimana cara kerja whales, gacha, mata uang virtual, dan battle pass membuat game Rp0 jauh lebih untung dari game beli putus Rp1 juta?

Dalam episode ini, kita membedah arsitektur ekonomi dan psikologi di balik industri game gratis — mulai dari pergeseran sejarah koin ding-dong dan plafon harga game konsol $200 juta+, matematika ekstrem piramida whales, tiga mesin psikologis di balik tombol top-up, hingga biaya balik berupa perang waktu, kuburan game live-service, dan regulasi global.

Bab Pembahasan:
00:00 Paradoks Harga Nol Rupiah
01:08 Sejarah Koin Ding-Dong ke Tembok Harga Tetap
03:45 Piramida Paus & Pemain Gratis sebagai Produk
06:38 Tiga Mesin Psikologis di Balik Tombol Top-Up
10:35 Jebakan Sistem, Kuburan Live-Service & Regulasi
13:51 Rumus Ekonomi Game Gratis & Pertanyaan Terbuka

Menurut kalian, model game gratis ini membuat hiburan jadi lebih merata atau justru diam-diam makin mahal? Dan dari tiga mesin tadi — sisa permata virtual, tarikan gacha, atau tenggat battle pass — mana yang paling sering kalian rasakan? Tulis pengalaman kalian di kolom komentar.

Sumber & Referensi Utama:
- Newzoo (Juni 2026), Global Games Market 2025 ($201,6M global; $113,3M mobile; CPI +30%; 64% PC playtime)
- Dokumen sidang Epic Games v. Apple (Fortnite $9,1M 2018–2019) & Microsoft v. FTC (anggaran AAA Sony $212M–$220M)
- Sensor Tower (2022), Genshin Impact mobile $3,7M (2 tahun pertama)
- Swrve Monetization Report (2014–2015), kohort 10 juta pemain (2,2% pembayar; 0,22% → 46% omzet)
- Game Developer / Gamasutra (2008), wawancara Min Kim (Nexon QuizQuiz & MapleStory)
- Prelec & Loewenstein (1998), "Pain of Paying", Marketing Science
- Ferster & Skinner (1957), Schedules of Reinforcement (Variable-Ratio Reinforcement)
- Kahneman & Tversky (1979), Prospect Theory & Loss Aversion
- Regulasi loot box: Jepang (2012), Tiongkok (2017), Belgia (2018), Australia (2024)

Kredit Foto Editorial (Wikimedia Commons):
- Playing with smartphone.jpg & Playing slot machine.jpg — Santeri Viinamäki (CC BY-SA 4.0)
- American Classic Arcade Museum Interior.jpg — Funspotarcade (CC BY-SA 4.0)
- The International 2014.jpg — Jakob Wells (CC BY 2.0)
- Gashapon Machines.jpg — Ominae (CC BY-SA 4.0)
- PSX-Console-wController.jpg & Nintendo-Famicom-Controller-I-FL.jpg — Evan-Amos (Public Domain)

#EkonomiGameGratis #FreeToPlay #BedahSistem #Gacha #BisnisGame
```

### Tags

```text
ekonomi game gratis, cara kerja gacha, free to play, whales game gratis, kenapa game gratis untung, bisnis game mobile, battle pass psikologi, pain of paying, loss aversion game, live service game, industri game 2025, bedah sistem
```

### Target Search Queries

```text
- ekonomi game gratis
- kenapa game gratis lebih untung
- cara kerja gacha dan whales
```

### Pinned Comment

```text
Dari tiga mesin yang kita bedah tadi — paket permata yang sengaja tidak pas, sistem pity di gacha, atau tenggat battle pass — mana yang paling sering kalian rasakan sendiri saat main game gratis? Tulis cerita kalian di bawah!
```

---

## Editorial Notes & Title Lint Summary

- **Title selection (10 candidates linted via `package_lint.py --cover "CUMA 2% BAYAR!" --platforms youtube_long --lang id`):**
  1. `Kenapa Game Gratis Lebih Untung dari Game Rp1 Juta?` — **Score `100/100`**, `51 chars` (`<= 60` desktop cut), formula `direct-question`, concrete anchor `Rp1`, `0` issues, `0%` overlap with `CUMA 2% BAYAR!`. *(Selected)*
  2. `Cara Game Rp0 Mencetak $113 Miliar Tanpa Harga Jual` — **Score `100/100`**, `51 chars`, formula `specificity-data`, concrete anchors `Rp0`/`$113`, `0` issues, `0%` overlap. *(Alternative 1)*
  3. `Kenapa Game Rp0 Bisa Cetak $113 Miliar Setahun?` — **Score `100/100`**, `47 chars`, formula `specificity-data`, concrete anchors `Rp0`/`$113`, `0` issues, `0%` overlap. *(Alternative 2)*
- **Chapters check:** Generated directly from measured `video/timing.json` (`package_lint.py --chapters-from`): `6` chapters starting at `00:00`, shortest chapter `100 s` (`>= 10 s`).
- **Claim boundaries:** Every numeric statistic in title, thumbnail, and description matches `SOURCES.md` and `SCRIPT.md`; illustrative bundle-mismatch mechanics (`800` vs `650`/`1.200` gems) are clearly framed as structural illustrations inside the episode.

## Delivery Metadata

- **Production slug:** `ekonomi-game-gratis`
- **Board:** `bedah-sistem` (`editorial v1 / visual v1`)
- **Destination accounts:** `boards/bedah-sistem/ACCOUNTS.json` (`accounts: []` — target YouTube channel handle pending manual registration; package tailored for `youtube_long` per `CONTRACT.json`)
- **Language:** Indonesian (`id`)
- **Delivered version:** Composition SHA-256 `0fc4ca496eccec65b12b4ff4ac0fd8f147ee3c8d963240a8046ed70a55a31b06` (Pass 2 verified & approved by independent subagent reviewer)
- **Format & Technical Verification (`quality-gate-export.json` — `status: passed`, `disclose: []`):**
  - **Video:** `1920 × 1080` (`16:9`), `30.0 fps`, `H.264` (`yuv420p`, `2.56 Mbps`), `27,935` frames, `931.19 s` (`15:31`)
  - **Audio:** `AAC` `192 kbps`, `48 kHz` stereo, measured `-14.03 LUFS`, `-3.16 dBTP`
  - **Caption mode:** Clean global visual master (`captions.region: null`, zero burned-in captions); sidecar subtitles included (`416` cues)
  - **Motion verification:** All `108` scenes passed (`max_static = 0.80 s <= 4.5 s`, `min_active_area = 8.13% >= 1.5%`, `hook_motion = 0.20 s <= 0.8 s`, `empty_frames = 0`)
- **Deliverable files (`exports/`):**
  - Video: [exports/ekonomi-game-gratis.mp4](exports/ekonomi-game-gratis.mp4) (`297,550,596 bytes` / `284 MB`, SHA-256 `baa4e297923161d71aded144eb27c9d46b3252d142bfa418faa4ad412bf54547`)
  - Thumbnail: [exports/thumbnail.png](exports/thumbnail.png) (`298,041 bytes` / `292 KB`, SHA-256 `014c8fd53667f1eba8763ee50cb082e205695ff77b92cf09a084a8d959384a81`)
  - Sidecar Subtitles (SRT): [exports/ekonomi-game-gratis.srt](exports/ekonomi-game-gratis.srt) (`28 KB`, SHA-256 `1e8113507b498056ae1ce0f2d9687303f24da68b30f96473624e123a3699c400`)
  - Sidecar Subtitles (VTT): [exports/ekonomi-game-gratis.vtt](exports/ekonomi-game-gratis.vtt) (`28 KB`, SHA-256 `472e70250f18557edb6fd307f4e764312ee7a838040c44181d9060ce7cf27a73`)
- **Optional manual upload settings (explicitly unset):** Publication date/timezone, visibility (`Public` / `Unlisted` / `Scheduled`), Made-for-Kids audience designation, paid promotion disclosure (none — `affiliate_mode: off`, non-sponsored), and YouTube license/category remain for manual confirmation at upload time.
