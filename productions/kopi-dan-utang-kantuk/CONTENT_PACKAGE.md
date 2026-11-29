# Content Package — Kopi dan Utang Kantuk

## Copy Siap Pakai (Platform-Neutral · Bahasa Indonesia)

### Judul

- **Judul rekomendasi:** Kenapa Kopi Bikin Melek Tapi Ujungnya Makin Lemas? (Rahasia Adenosin & Trik Coffee Nap 15 Menit)
- **Alternatif 1 (Myth-flip):** Kopi Nggak Nambah Energi! Ini Yang Sebenarnya Terjadi di Otakmu
- **Alternatif 2 (Praktis):** Minum Kopi Lalu Tidur 15 Menit? Begini Cara Kerja Coffee Nap Menurut Sains

### Deskripsi / Caption

Pernah minum es kopi biar melek, tapi beberapa jam kemudian badan malah terasa jauh lebih lemas?

Ternyata segelas kopi sama sekali nggak mengisi ulang energi tubuh kayak powerbank. Sepanjang kamu beraktivitas, sel otak membakar energi dan meninggalkan **adenosin**—molekul penanda lelah yang menempel ke reseptor kantuk biar sinyal otak melambat.

Bentuk **kafein** mirip adenosin, jadi ia menyusup dan menyumbat lubang reseptor itu tanpa mengaktifkannya. Sinyal kantuk memang tertahan sementara, tapi adenosin nggak hilang—malah terus menumpuk antre di luar. Rata-rata butuh sekitar **5 jam** buat tubuh memecah separuh kafein; begitu penyumbatnya lepas, tumpukan adenosin langsung menyerbu dan rasa lelahnya terasa menghantam.

Biar nggak terjebak utang kantuk:
- **Beri jeda 6–8 jam sebelum tidur** supaya sisa kafein nggak memangkas tidur nyenyak malammu.
- **Coba trik *coffee nap*:** minum kopi lalu tidur singkat **15 menit** (sebelum kafein bekerja puncak) supaya tidur singkat membantu menyapu adenosin lebih dulu.

Ingat: kopi cuma menunda kantuk, bukan melunasinya.

*(Penjelasan mekanisme biologis harian untuk edukasi umum, bukan nasihat medis. Referensi: Porkka-Heiskanen et al., Science 1997; Fredholm et al., Pharmacol Rev 1999; Drake et al., J Clin Sleep Med 2013; Gardiner et al., Sleep Med Rev 2023; Reyner & Horne, Psychophysiology 1997.)*

### Hashtags

`#LabKoby #SainsSehariHari #FaktaKopi #Kafein #Adenosin #CoffeeNap #EdukasiSains #TidurBerkualitas #AnimasiEdukasi`

### Kata Kunci / Editorial Keywords

`kenapa kopi bikin lemas, cara kerja kafein di otak, adenosin dan kafein, caffeine crash, waktu paruh kafein, efek minum kopi sore hari, coffee nap 15 menit, kenapa ngopi tetap ngantuk, sains tubuh manusia, lab koby`

### Teks Cover / Thumbnail

- **Teks cover (Variant B — Big-Face Reaction):** `NGOPI BIKIN MELEK? / CUMA NGUTANG KANTUK!` (berpasangan dengan Koby melek wired, baterai `15%`, `Zzz`, es `KOPI`, dan stempel `0% ENERGI!`).
- **File cover fresh:** [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, digambar khusus dari [video/thumbnail.html](video/thumbnail.html) via `boards/lab-koby/export-thumbnail.py`, bukan ekstraksi frame video).
- **Fallback offset in-video (platform tanpa upload thumbnail custom):** `0.30 s` (`exports/kopi-dan-utang-kantuk.mp4`).

---

## Metadata Pengiriman Terverifikasi

- **Production slug:** `kopi-dan-utang-kantuk`
- **Board:** `lab-koby` (`approved`, `editorial v1 / visual v1`)
- **Publishing targets:** `[]` (platform-neutral package; `boards/lab-koby/ACCOUNTS.json` belum memiliki akun terhubung)
- **Language:** Indonesian (`id`, konsisten `kamu`/`-mu`)
- **Delivered version:** Final delivery render (`1.0x`, `CRF 16`, `composition_sha256: 2b25241e138cb8e505675420d0156fdab00c1f2e8a341a1b664099142b94ac9f`)
- **Deliverable files:**
  - Video MP4: [exports/kopi-dan-utang-kantuk.mp4](exports/kopi-dan-utang-kantuk.mp4) (`83,755,178 bytes` / `79.9 MB`, SHA-256 `db0a505d57b2ed155ca603ad7d613a13bc8f32d8eaafbf2ccb60386e16004528`)
  - Sidecar subtitles (SRT): [exports/kopi-dan-utang-kantuk.srt](exports/kopi-dan-utang-kantuk.srt) (`49` blocks, `181` spoken words, aligned to `video/timing.json`)
  - Cover PNG: [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, fresh Variant B from [video/thumbnail.html](video/thumbnail.html))
- **Technical & QA measurements (`quality-gate-export.json`):**
  - Duration: `76.300 s` (`2289 frames @ 30.0 fps`)
  - Dimensions / aspect ratio: `1080×1920` (`9:16` portrait)
  - Format: MP4 (`H.264` SDR + `AAC` stereo `48 kHz`)
  - Caption mode: **Both** — burned-in centered kinetic captions (`x = 540`, `y = 1610`, `#FFB82E` active-word highlight) + sidecar `.srt`
  - Loudness: `-13.81 LUFS` integrated, `-1.08 dBTP` true peak (`13/13` quiet cuts `<-45 dBFS`, `40/40` SFX matched at ~`0.0 s`, `34.50 dB` median vocal-band SNR)
  - Motion: `first_motion_seconds: 0.2 s`, `longest_static_seconds: 0.0 s`, `held_share: 0.0`
  - Quality gate: **PASSED** at `storyboard`, `verification`, and `export` (independent worker jury Pass 2: `14/14` rules pass, `0` open P0s, `7–8/10` across all 7 dimensions; disclosure: `listening: unavailable` — mitigated by `faster-whisper` ASR `lang: id, prob: 1.0`, zero spoken tags).
- **Optional publishing settings (unset pending user decision):** Publication date/time, timezone, platform visibility, audience designation, sponsorship, and rights declarations remain explicitly unset.
