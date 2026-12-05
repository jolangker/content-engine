# Content Package — Bikin Bak Pemijahan Ikan Mas Koki di Halaman

Shared package for board `budidaya-di-halaman` (Revision 12, `editorial v10 / visual v6`). Use this copy unchanged across all three inherited accounts in [`boards/budidaya-di-halaman/ACCOUNTS.json`](../../boards/budidaya-di-halaman/ACCOUNTS.json): Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`). Affiliate mode: `off`.

---

## Publishable Copy

### Recommended Title (47 chars — YouTube title & first line of shared caption)

```text
Bikin Bak Pemijahan Ikan Mas Koki di Halaman
```

### Alternative Titles

1. **Seven-upgrade hatchery progression angle (56 chars):**
   ```text
   7 Upgrade Bak Mas Koki di Halaman Sampai Panen 100 Ekor
   ```
2. **Egg-to-juvenile survival hook angle (55 chars):**
   ```text
   Dari Satu Bak Kosong Jadi Bak Pemijahan Ikan Mas Koki
   ```

### Shared Caption (974 chars — Instagram, YouTube, Facebook)

```text
Bikin Bak Pemijahan Ikan Mas Koki di Halaman

Mulai dari satu bak bulat polos di sudut halaman, sistem pemijahan dan pendederan ikan mas koki (Carassius auratus) ini berkembang lewat tujuh perbaikan nyata: eceng gondok apung yang akar bertelurnya dipindah ke bak penetasan agar telur tidak dilahap induk, batu aerator halus di bawah akar supaya telur tidak berjamur putih di air diam, pakan hidup kutu air halus di hari keempat setelah kuning telur habis, atap paranet berangka bambu peneduh panas siang, pipa pelimpah berkasa halus agar air hujan keluar tanpa membawa burayak, filter spons aerator plus air endapan pengganti pompa penyedot di minggu ketiga, hingga sortir mangkuk putih ke bak pembesaran supaya ukuran dan ekor mekar seragam.

Catatan: visualisasi halaman, irisan bak, dan pemadatan waktu adalah ilustrasi skematis. Nilai sekitar Rp300.000 merupakan estimasi kasar nilai kotor untuk 100 ekor anakan mas koki ukuran 5-6 cm dalam dua kantong oksigen (acuan pengepul ikan hias Des 2026 sekitar Rp3.000 per ekor, bukan laba bersih maupun jaminan penghasilan).

Habis ini, apa lagi yang mau kamu bikin di halaman?

#bikindihalaman #ikankoki #budidayamaskoki #ikanhias #budidayahalaman
```

### Hashtags (5, included at end of caption)

```text
#bikindihalaman #ikankoki #budidayamaskoki #ikanhias #budidayahalaman
```

### Editorial Keywords (comma-separated)

```text
bak pemijahan ikan mas koki, budidaya mas koki di halaman, cara pijahkan ikan koki, eceng gondok substrat telur koki, kutu air pakan burayak koki, filter spons untuk burayak, pipa pelimpah berkasa halus, sortir anakan mas koki, ikan hias air tawar, bikin di halaman
```

---

## Thumbnail & Video Cover

- **Separate T1 thumbnail image (manual cover upload on all platforms — no in-video thumbnail end card):** [`exports/thumbnail.png`](exports/thumbnail.png) (`1080 × 1920`, PNG, `407,901` bytes, SHA-256 `7c27b187a68b3213e96215aabf93f2705c183a96d44aecad12f3bde40e6d04be`).
- **On-image cover text (implemented inside `1080 × 1080` center safe crop `y 420–1500`):** Diagonal Before/After split (`AWAL` bare empty tub vs `HASIL` sunlit shaded goldfish hatchery cutaway with curved yellow arrow) + 2-line Bricolage Grotesque 800 headline `SATU BAK KOSONG` and tilted yellow promise badge `PANEN 100 MAS KOKI!`.

---

## Delivery Metadata & Verification

| Field | Value |
| --- | --- |
| **Production slug** | `bak-pemijahan-mas-koki` |
| **Board** | `budidaya-di-halaman` (rev 12, `editorial v10 / visual v6`, contract SHA-256 `c6412f7fe9068021c16f39cb8cdb5a3140aa8c59432ada0d48bb566441e019e9`) |
| **Language** | Bahasa Indonesia (`id-ID`, conversational second-person `"kamu"`) |
| **Intended destinations** | Inherited board set ([`boards/budidaya-di-halaman/ACCOUNTS.json`](../../boards/budidaya-di-halaman/ACCOUNTS.json), SHA-256 `fcc83b138e9079d0145f41feea746d9df77426b94d9aaa4228c7fac70e1765a7`): Instagram `@bikindihalaman.id`, YouTube `@bikindihalaman_id`, Facebook `Bangun Di Halaman` (manual publishing from Google Drive deliverables) |
| **Affiliate mode** | `off` (no product links or affiliate disclosure) |
| **Delivered video** | [`exports/bak-pemijahan-mas-koki-1.25x.mp4`](exports/bak-pemijahan-mas-koki-1.25x.mp4) (`31,458,778` bytes / `30.00 MB`, SHA-256 `3662c5d9457b2436978e19ed23e3c5d222a38c9ee66064dd638fcdc7e06af363`) |
| **Video format** | `1080 × 1920` (9:16), H.264 High (`yuv420p`, CRF 17, `+faststart`) / AAC `48 kHz` stereo `192 kbps`, `30.0 fps` (`2,400` exact frames, `1.25×` restamped 1:1 from `24 fps` `1×` master `100.000 s`), exact duration **`80.000 s`** |
| **Audio loudness & sync** | Integrated **`-14.03 LUFS`**, true peak **`-2.78 dBTP`** (two-pass EBU R128 `loudnorm` + pitch-preserved `atempo=1.25`, `bgm: none`, `10/10` silent scene boundaries, `51/51` beat-locked organic SFX matched, `32.33 dB` median vocal-band SNR, `0.0 s` severe masking; `listening: agent` verified on raw take, 1× proof mix, and delivered `1.25×` mix) |
| **Captions** | **Both:** burned-in progressive `46 px` DM Sans 800 captions (with closing `"bikin di halaman?"` yellow signature + `@bikindihalaman.id`) + `1.25×` sidecar SRT [`exports/bak-pemijahan-mas-koki-1.25x.srt`](exports/bak-pemijahan-mas-koki-1.25x.srt) (`43` cues, `2,971` bytes, SHA-256 `db7ece85500f553d487208d1aa8dbf44cb016688cb003b420daf58d8309a8d5d`) |
| **Quality gates & jury** | `episode_qa.py` **passed** on `storyboard`, `verification --dom-lint`, and `export` (`disclose: []`, `0` open P0s); `hyperframes check --json` `0` errors / `0` warnings; `dom_lint.py` `0` G5 fails / `0` readcheck fails; independent fresh-context subagent jury Pass 2 **APPROVED** (`19/19` judged rules `[pass]`, canonical 7-dimension rubric mean **`8.84/10`**, range `8.3–9.4/10`, [`video/REVIEW.md`](video/REVIEW.md)) |
| **Optional platform settings** | Unset / platform defaults (publication date, timezone, visibility, audience designation, sponsorship, and rights declarations left unset for manual upload selection) |

---

## Credits & Source Traceability

- **Narration:** ElevenLabs `eleven_v4` (`elevenlabs_api`) board voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `board_config`, single 236-word continuous take `91.25 s`, placed via `audio_boundaries.py` onto `100.000 s` 1× master).
- **Sound effects:** 51 frame-locked organic SFX and diegetic ambience cues from the board CC0/Pixabay library (`boards/budidaya-di-halaman/assets/sfx/manifest.json` & [`video/assets/audio/CREDITS.md`](video/assets/audio/CREDITS.md)); BGM `none`.
- **Factual & price references:** See [`SOURCES.md`](SOURCES.md) — Politeknik Negeri Sambas (*Jurnal Nekton*, Oct 2024: *Carassius auratus* spawning with *Eichhornia crassipes* roots, 36–72 h hatch, 50-fish oxygen-bag packing standard), Universitas Asahan (*Jurnal Pionir*, May 2020: substrate attachment & egg cannibalism prevention), Universitas Samudra (*JISA*: aeration against egg fungus), Universitas Brawijaya / BBI Jepun Tulungagung (Day-4 yolk-sac absorption & live *Moina*/*Daphnia* *kutu air* first feed), Politeknik KP Sorong & BBI Ciganjur (paranet shade, sponge filter, aged water, white-bowl grading), and dated Indonesian ornamental wholesale references (`Apr–Dec 2026`: Molly Jaya `Rp3.500–Rp5.000`, JatimNow Tulungagung, Shopee Dec 2026; conservative lower-end collector estimate `100 ekor × Rp3.000 ≈ Rp300.000`).
