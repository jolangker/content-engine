# Content Package — Bikin Menara Hidroponik Selada Pipa 4 Inci di Halaman

Shared package for board `budidaya-di-halaman` (`editorial v10 / visual v5`). Use this copy unchanged across all three inherited accounts in [`boards/budidaya-di-halaman/ACCOUNTS.json`](../../boards/budidaya-di-halaman/ACCOUNTS.json): Instagram (`@bikindihalaman.id`), YouTube (`@bikindihalaman_id`), and Facebook (`Bangun Di Halaman`).

---

## Publishable Copy

### Recommended Title (55 chars — YouTube `meta.title` & first line of shared caption)

```text
Bikin Menara Hidroponik Selada Pipa 4 Inci di Halaman
```

### Alternative Titles

1. **Eight-upgrade vertical tower angle (57 chars):**
   ```text
   8 Upgrade Menara Hidroponik Pipa 4 Inci Sampai Panen Selada
   ```
2. **Compact 36-hole backyard lettuce angle (53 chars):**
   ```text
   36 Selada di Satu Pipa Tegak 4 Inci di Sudut Halaman
   ```

### Shared Caption (Instagram, YouTube, Facebook)

```text
Bikin Menara Hidroponik Selada Pipa 4 Inci di Halaman

Mulai dari sebatang pipa PVC empat inci di atas ember delapan liter dan pompa celup lima watt di sudut halaman, menara selada ini berkembang lewat delapan perbaikan nyata: bibir pipa penahan di tiap lubang tanam supaya air tidak rembes keluar dinding pipa, cincin semprot melingkar di puncak pipa agar semua netpot samping basah rata, larutan nutrisi AB Mix supaya daun tidak pucat, tutup pipa empat inci di puncak untuk mencegah air hujan mengencerkan nutrisi, putar pipa seperempat putaran tiap dua hari agar pertumbuhan merata ke segala sisi, paranet teduh di atas menara penahan panas tengah hari, semprotan nabati daun mimba saat sore untuk menghalau ulat daun tanpa residu kimia, hingga kantong jaring halus pembungkus pompa supaya serpihan akar tidak menyumbat aliran jelang panen 36 selada renyah.

Perlengkapan yang dipakai:
- Paket Instalasi Hidroponik Eco Tower 100 (Pipa 4 Inch): https://s.shopee.co.id/8KrSvzvMEK

Catatan: visualisasi halaman, irisan dalam pipa dan ember, serta pemadatan waktu tanam adalah ilustrasi skematis; rockwool dan benih disiapkan terpisah. Tautan perlengkapan di atas merupakan tautan afiliasi Shopee.

Habis ini, apa lagi yang mau kamu bikin di halaman?

#bikindihalaman #hidroponik #menarahidroponik #seladahidroponik #budidayahalaman
```

### Pinned Comment

```text
Buat kamu yang mau cek menara pipa hidroponik empat inci seperti di video (sudah termasuk pipa berlubang, ember delapan liter, pompa celup, netpot kain flanel, dan tutup pipa):

- Paket Instalasi Hidroponik Eco Tower 100 (Pipa 4 Inch): https://s.shopee.co.id/8KrSvzvMEK

Catatan: rockwool dan benih terpisah. Tautan di atas adalah tautan afiliasi Shopee.
```

### Hashtags (5, included at end of caption)

```text
#bikindihalaman #hidroponik #menarahidroponik #seladahidroponik #budidayahalaman
```

### Editorial Keywords (comma-separated)

```text
menara hidroponik, hidroponik pipa 4 inci, hidroponik vertikal selada, tower hidroponik halaman rumah, cara cegah rembes hidroponik menara, cincin semprot hidroponik, nutrisi ab mix selada, tutup pipa hidroponik, paranet hidroponik, saringan pompa hidroponik, bikin di halaman
```

---

## Thumbnail & Video Cover

- **Thumbnail image:** [`exports/thumbnail.png`](exports/thumbnail.png) (`1080 × 1920`, PNG, `561,832` bytes, SHA-256 `13e3d19f232cec7d30c09b28ce5190741e0d3185cf1d165c0bf76b20a5d548f5`).
- **On-image cover text (implemented, 5 words inside `1080 × 1080` safe area `y 420–1500`):** `Menara selada` / `di sudut halaman` (yellow highlight `#FFD44D` on `selada`; identical artwork closes the film as the `0.500 s` delivered end card from `79.500 s` to `80.000 s`).
- **In-video cover offset (Trypost `meta.cover_offset_ms`):** `79750` ms (`80,000 ms - 250 ms`, midpoint of the delivered `0.500 s` end card inside the `80.000 s` MP4).
  - **Instagram (`instagram_reel`):** `supports_video_cover: true` → set `cover_offset_ms: 79750` on the attached video item when queuing/publishing.
  - **YouTube (`youtube_short`):** `supports_video_cover: false` → upload [`exports/thumbnail.png`](exports/thumbnail.png) manually in YouTube Studio if desired.
  - **Facebook (`facebook_reel`):** `supports_video_cover: false` → upload [`exports/thumbnail.png`](exports/thumbnail.png) manually in Meta Business Suite if desired.

---

## Delivery Metadata & Verification

| Field | Value |
| --- | --- |
| **Production slug** | `menara-hidroponik-selada` |
| **Board** | `budidaya-di-halaman` (rev 11, `editorial v10 / visual v5`, contract SHA-256 `1724b79571c8c0a7e6e7b828dbb582457e1240da066cbbe0e3a20bd722e04f7a`, with explicit `authority: user` override on `income-scene`) |
| **Language** | Bahasa Indonesia (`id-ID`, conversational second-person `"kamu"`) |
| **Affiliate mode** | Active (`product-first`, `ad_hoc`): 1 verified hero Shopee product (`eco-tower-100-pipa-4-inch` — `https://s.shopee.co.id/8KrSvzvMEK`), editorial inside video with zero spoken CTA/store name/price, verified in package via `affiliate.py check-package` |
| **Intended destinations** | Inherited board set (`boards/budidaya-di-halaman/ACCOUNTS.json`, SHA-256 `1a909556b9081ab0a43a037baba6888e03306d539bd13e8b891a32ea336b7f30` — package-only endpoint, no external upload executed): Instagram `@bikindihalaman.id` (`instagram_reel`), YouTube `@bikindihalaman_id` (`youtube_short`), Facebook `Bangun Di Halaman` (`facebook_reel`) |
| **Delivered video** | [`exports/menara-hidroponik-selada.mp4`](exports/menara-hidroponik-selada.mp4) (`42,105,032` bytes / `40.15 MB`, SHA-256 `cff5bf4b74112612a71dc2952de08f9727980159fb8437e90de4b4074f06112d`) |
| **Video format** | `1080 × 1920` (9:16), H.264 High (`yuv420p`) / AAC `48 kHz` `~190 kbps`, `30.0 fps` (`2,400` frames, `1.25×` restamped from `24 fps` `1×` master `100.000 s`), exact duration **`80.000 s`** |
| **Audio loudness** | Integrated **`-14.03 LUFS`**, true peak **`-2.78 dBTP`** (`LRA 2.30 LU`, two-pass EBU R128 `loudnorm`, `bgm: none`, 40 word-locked organic SFX cues verified `<= 0.02 ms` on `master-24fps.mp4`, `34.26 dB` median vocal-band SNR, `0.0 s` severe masking, `10/10` quiet boundaries, `listening: agent`) |
| **Captions** | **Both:** burned-in progressive `46 px` DM Sans 800 captions + `1.25×` sidecar SRT [`exports/menara-hidroponik-selada.srt`](exports/menara-hidroponik-selada.srt) (`51` cues, `3,508` bytes, SHA-256 `5abdf90d7d0645d69ce29e7db4c6b2ee8763bc3445a806298e3e4d5d8a8dc083`) |
| **Quality gate** | `episode_qa.py --stage export` **passed** (`disclose: []`, [`video/verification/quality-gate-export.json`](video/verification/quality-gate-export.json)); independent jury Pass 2 **APPROVE** (`18/18` judged rules `[pass]`, `0` open P0s/P1s, all `7/7` rubric dimensions `7.8–8.4/10`, [`video/REVIEW.md`](video/REVIEW.md)) |
| **Optional platform settings** | Unset / platform defaults (publication date, visibility, audience designation, sponsorship, and rights declarations left unset for user/queue selection) |

---

## Credits & Source Traceability

- **Narration:** ElevenLabs `eleven_v4` board voice **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `board_config`, single 242-token continuous take `96.24 s`, placed at `100.000 s` `1×` → `80.000 s` at `1.25×`).
- **Sound effects:** 40 word-locked organic SFX and diegetic ambience cues from the board Visual v5 library (`boards/budidaya-di-halaman/assets/sfx/manifest.json`); BGM `none`.
- **Factual references:** See [`SOURCES.md`](SOURCES.md) — Politeknik Negeri Jember (2025), Universitas Mataram, Universitas Gadjah Mada (ETD), Farmee.id, Penguin Indonesia, Hidroponikpedia, Neliti, Universitas Brawijaya (`PROTAN`), UIKA Bogor (`JUTEKS`), Dinas Pertanian Kab. Buleleng, DGW Fertilizer, Kementerian Pertanian (`epublikasi.pertanian.go.id`), Nusantara Hasana Journal, and Universitas Udayana (`BETA`), plus user-supplied functional specifications and product photos for the 4-inch vertical hydroponic tower.
