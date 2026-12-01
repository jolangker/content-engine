# Bikin Lubang Kompos Biopori di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Related backyard builds* (soil-digging backyard biopore infiltration & compost network)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pembuat sumur kompos biopori di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (`elevenlabs_api`, board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **250 kata lisan** (`25 + 22 + 21 + 21 + 23 + 23 + 24 + 25 + 20 + 26 + 20`; kalimat pertama 18 kata, `"Tapi"` hanya muncul 1× di hook). Estimasi 1x **`~100,0–105,0 dtk`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1x; **`~80,0–84,0 dtk`** pada ekspor `1,25x` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil saat hujan deras + 1 adegan timbang & estimasi panen + penutup lebar). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Lubang kompos biopori** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong becek dengan bor biopori tangan dan ember sisa dapur.
  - Belahan kanan (`HASIL`): penampang 2.5D halaman hijau cerah dengan 4 lubang biopori bercincin semen & dop berlubang, terowongan cacing subur di bawah tanah, air meresap bersih, dan keranjang kompos hitam gembur, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **GALI LUBANG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 6 KG KOMPOS!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 6 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping deretan 4 lubang biopori jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `6 kg × Rp5.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp30.000`
  - Catatan (`28 px`, 2 baris): `estimasi kios tanaman` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi deretan biopori dan pot tanaman halaman.

---

## Scene 1 — Gali Lubang Awal & Dinding Tanah Longsor (`00:00.0–00:10.8`, 26 kata)

- **Shot:** `wide` sudut halaman tanah kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang, penampang tanah terakota bertingkat); *push-in* ke mulut lubang saat hujan pertama melongsorkan dinding tanah.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman tanah kosong dengan bor tanah biopori dan ember sisa dapur; perakit 2-bone IK langsung menekan dan memutar bor ke dalam tanah terakota membentuk lubang vertikal sedalam ~1 m di penampang 3-lapis.
  2. `00:03.6–00:07.6`: Tangan perakit menuang sisa sayur dan kulit buah ke dalam lubang tanah polos; lubang kompos biopori awal tampak terisi di halaman pagi.
  3. `00:07.6–00:10.8`: Langit bergeser mendung OKLCH dan hujan turun; dinding tanah bagian atas yang polos langsung retak dan longsor menutup sebagian rongga lubang.
- **SFX:** Gali/bor tanah (`dig-soil` ×2), tuang sisa dapur (`pellet-scatter`), gerimis awal (`rain-shower`), longsor tanah (`dig-soil`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  > Kalo kamu gali lubang di sudut halaman, habis itu kamu isi sisa dapur, kamu sudah punya lubang biopori. Tapi hujan pertama, dinding tanahnya langsung longsor.

---

## Scene 2 — Ronde 1: Selongsong Pipa Paralon Berlubang (`00:10.8–00:19.8`, 24 kata)

- **Shot:** `close cutaway` penampang 3-lapis mulut lubang vertikal (`1,58x` zoom dengan *caption-safe* `Camera2D`); `pan` pendek mengikuti pipa turun ke mulut lubang.
- **Sub-beats visual:**
  1. `00:10.8–00:13.8`: Makro dinding tanah atas yang lunak menggembung dan runtuh ke dalam lubang.
  2. `00:13.8–00:19.8`: Tangan perakit menyelipkan potongan pipa PVC 4 inci berlubang keliling (`~35 cm`) ke bagian atas lubang sementara tanah bawah dibiarkan terbuka; dinding pipa menahan tanah kokoh dan dua cacing tanah merayap keluar-masuk lewat pori-pori samping pipa.
- **SFX:** Suara tanah runtuh (`dig-soil`), masukkan pipa PVC (`pvc-snap`), klik mantap (`tag-click`), *whoosh* (`cam-whoosh`).
- **Narration:**
  > Tanah atasnya lunak tanpa penahan. Kamu pasang potongan pipa paralon berlubang di mulutnya. Dindingnya sekarang kokoh, cacing tanah tetap bebas keluar masuk.

---

## Scene 3 — Ronde 2: Dop Berlubang Rata Tanah (`00:19.8–00:28.4`, 23 kata)

- **Shot:** `medium` miring ke permukaan rumput dan mulut pipa di halaman pagi; `pull` ringan memperlihatkan langkah kaki melintas aman.
- **Sub-beats visual:**
  1. `00:19.8–00:23.6`: Pagi cerah; potongan plastik tertiup angin masuk ke mulut pipa yang menganga, sementara ujung sepatu perakit hampir tersandung tepi lubang terbuka.
  2. `00:23.6–00:28.4`: Perakit memasang dop PVC berlubang kisi rata permukaan tanah; tetesan air siraman tetap masuk mulus dan sepatu menginjak rata di atas tutup dengan aman.
- **SFX:** Angin plastik (`tarp-rustle`), pasang tutup PVC (`pvc-snap`), siram ringan (`water-pour`), *whoosh* (`cam-whoosh`).
- **Narration:**
  > Besok paginya, lubang terbuka bikin rawan kesandung dan kemasukan plastik. Kamu pasang dop berlubang rata tanah. Air tetap masuk, aman diinjak.

---

## Scene 4 — Ronde 3: Lapisan Daun Kering Penetral Bau (`00:28.4–00:36.8`, 21 kata)

- **Shot:** `close cutaway` penampang isi pipa bagian atas-tengah (`1,65x` zoom); `push` masuk memperlihatkan lapisan basah vs daun cokelat kering.
- **Sub-beats visual:**
  1. `00:28.4–00:32.4`: Seminggu berjalan; isi lubang penuh sisa dapur basah menggenang kehijauan, gelombang bau tipis naik dan tiga lalat berdengung di atas dop.
  2. `00:32.4–00:36.8`: Perakit membuka dop dan menaburkan lapisan daun kering kecokelatan berselang-seling di atas sisa dapur; cairan berlebih terserap, rongga udara terbuka, lalat pergi, dan gelombang bau lenyap.
- **SFX:** Buka tutup (`pvc-snap`), tabur daun kering (`tarp-rustle`, `pellet-scatter`), tutup kembali (`tag-click`).
- **Narration:**
  > Seminggu jalan, lubangnya bau busuk dan dikerubungi lalat. Sampah dapurnya terlalu basah. Kamu selingi tiap lapisan daun kering. Baunya langsung hilang.

---

## Scene 5 — Ronde 4: Cincin Semen Tipis Anti-Gerus Hujan (`00:36.8–00:45.6`, 22 kata)

- **Shot:** `medium` sudut rendah permukaan rumput saat hujan deras; `pan` mengikuti aliran limpasan hujan menuju mulut biopori.
- **Sub-beats visual:**
  1. `00:36.8–00:40.8`: Langit gelap OKLCH hujan deras turun; aliran air halaman menggerus tanah di sekeliling bibir pipa dan membawa lumpur keruh ke dalam lubang.
  2. `00:40.8–00:45.6`: Reda sejenak, perakit meratakan cincin adukan semen tipis (`2–3 cm`) melingkari bibir pipa pakai cetok; saat hujan turun lagi, tepian kuat dan aliran air jernih meresap mulus lewat kisi dop.
- **SFX:** Hujan deras (`rain-shower`), aliran air (`water-pour`), ratakan semen (`dig-soil`), resapan bersih (`water-drain`), *whoosh* (`cam-whoosh`).
- **Narration:**
  > Begitu hujan deras turun, aliran air menggerus pinggir pipa dan bawa lumpur. Kamu perkuat mulutnya pakai cincin semen tipis. Air hujan meresap bersih.

---

## Scene 6 — Ronde 5: Siram Lembap Saat Kemarau (`00:45.6–00:53.8`, 21 kata)

- **Shot:** `close cutaway` penampang tengah-bawah lubang biopori di bawah cahaya terik tengah hari (`1,52x` zoom); `pull` ringan saat kelembapan menyebar ke dinding tanah.
- **Sub-beats visual:**
  1. `00:45.6–00:49.4`: Cahaya matahari terik OKLCH; tumpukan sampah di dalam lubang tampak pucat, kering retak mengeras, dan cacing tanah menjauh dari rongga.
  2. `00:49.4–00:53.8`: Gembor menyiram sedikit air lewat dop berlubang; warna isi lubang menggelap lembap merata, cacing tanah kembali merayap aktif membentuk pori-pori kecil di tanah sekitar.
- **SFX:** Tuang air gembor (`water-pour`), resap lembut (`water-splash`), *whoosh* (`cam-whoosh`).
- **Narration:**
  > Masuk minggu panas, sampah di dalam mengering keras dan berhenti lapuk. Kamu siram sedikit air sampai lembap. Cacing tanah langsung aktif mengurai lagi.

---

## Scene 7 — Ronde 6: Empat Lubang Bergilir Berjarak Setengah Meter (`00:53.8–01:02.8`, 23 kata)

- **Shot:** `wide` penampang halaman memanjang memperlihatkan deretan lubang; `pan` lateral kanan mengikuti pengeboran lubang ke-2, ke-3, dan ke-4.
- **Sub-beats visual:**
  1. `00:53.8–00:57.6`: Belum sebulan, lubang pertama penuh sampai bibir pipa sementara lapisan bawahnya baru setengah terurai (butuh 2 bulan matang).
  2. `00:57.6–01:02.8`: Perakit mengebor tiga lubang tambahan berjarak `~50 cm`, menyelipkan pipa PVC berlubang, cincin semen, dan dop berlubang; tanda panah aliran menunjukkan sisa dapur bergeser mengisi lubang ke-2 sementara lubang ke-1 dibiarkan matang tenang.
- **SFX:** Bor tanah 3x ritmis (`dig-soil` ×2), pasang pipa (`pvc-snap` ×2), *whoosh* lateral pan (`cam-whoosh`).
- **Narration:**
  > Belum sebulan, satu lubang sudah penuh padahal komposnya butuh dua bulan matang. Kamu gali tiga lubang lagi berjarak setengah meter. Sampah dapur masuk bergilir.

---

## Scene 8 — Ronde 7: Angkat Pakai Bor Biopori & Ayak Ranting (`01:02.8–01:12.4`, 25 kata)

- **Shot:** `close cutaway` lubang pertama di bulan ketiga (`1,60x` zoom) beralih `pull` ke bingkai ayakan kawat di atas keranjang panen.
- **Sub-beats visual:**
  1. `01:02.8–01:06.6`: Bulan ketiga; kompos di dasar lubang ke-1 sudah berubah gelap hitam gembur di kedalaman ~1 m, jauh di bawah jangkauan tangan perakit dari mulut pipa.
  2. `01:06.6–01:12.4`: Perakit menurunkan bor biopori bertangkai panjang, memutar dan mengangkat tumpukan kompos hitam ke atas ayakan kawat; ranting kasar tertahan di kawat (dikembalikan ke lubang ke-2) sementara kompos hitam gembur jatuh rapi ke keranjang.
- **SFX:** Buka dop (`pvc-snap`), korek/angkat bor tanah (`dig-soil`), ayak kompos (`pellet-scatter`, `tarp-rustle`), kilau hasil (`tag-pop`).
- **Narration:**
  > Masuk bulan ketiga, kompos di dasar lubang terlalu dalam buat diambil tangan. Kamu korek naik pakai bor biopori lalu ayak rantingnya. Keluarlah kompos hitam gembur.

---

## Scene 9 — Sistem Stabil: Empat Lubang Resap Hujan & Kompos Tanpa Bau (`01:12.4–01:20.2`, 20 kata)

- **Shot:** `wide` penampang utuh halaman rumah (5-lapis 2.5D dengan hujan deras lalu cerah sebentar); `pull` halus memperlihatkan seluruh 4 lubang dan jaringan terowongan cacing.
- **Sub-beats visual:**
  1. `01:12.4–01:16.4`: Hujan deras mengguyur halaman; air langsung tersedot masuk lewat 4 dop bercincin semen tanpa meninggalkan genangan sedikit pun di rumput.
  2. `01:16.4–01:20.2`: Di penampang tanah, jaringan pori cacing aktif di keempat lubang—lubang 1 baru diisi ulang, lubang 2–4 bekerja bergilir, dan keranjang kompos hitam siap di sisi rumput.
- **SFX:** Hujan deras singkat (`rain-shower`), aliran resap lancar (`water-drain`), suasana halaman segar (`yard-ambience`).
- **Narration:**
  > Sekarang, hujan deras cepat meresap tanpa genangan, sisa dapur tertampung bergilir, dan empat lubangmu terus menghasilkan kompos matang tanpa bau.

---

## Scene 10 — Timbang Panen & Estimasi Nilai (`01:20.2–01:32.2`, 28 kata)

- **Shot:** `medium` fokus timbangan gantung di samping deretan 4 lubang biopori jadi (timbangan + karung kompos mengisi `>= 42%` lebar layar); kamera stabil setelah *settle* agar tag harga terkunci di pakunya.
- **Sub-beats visual:**
  1. `01:20.2–01:24.8`: Perakit menggantung karung kompos hitam hasil panen 4 lubang ke timbangan gantung; jarum bergerak naik dari `0` ke **`6 kg`** dengan goyang pegas halus.
  2. `01:24.8–01:32.2`: Tag harga kertas `400 px` jatuh pada paku palang (`0,2 dtk`, ayunan `0,5 dtk`) memunculkan **`6 kg × Rp5.000`**, lalu chip kuning **`≈ Rp30.000`** (`estimasi kios tanaman / Des 2026`, tahan `>= 3,2 dtk` di 1x); di sisi kanan terlihat 2 pot tanaman cabai/herba subur siap pakai di halaman sendiri.
- **SFX:** Rantai timbangan (`scale-chain`), klik tag harga (`tag-click`), pop angka total (`tag-pop`), tuang/tepuk karung (`tarp-rustle`).
- **Narration:**
  > Panen pertama dari empat lubang dapat kira-kira enam kilo. Di kios tanaman sekitar lima ribu per kilo, jadi kurang lebih tiga puluh ribu, atau pakai sendiri.

---

## Scene 11 — Penutup Senja Halaman (`01:32.2–01:41.5`, 21 kata)

- **Shot:** `wide` *pull-out* perlahan di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat `#FFD24C`, kunang-kunang halus, 4 lubang biopori bercincin semen rapi di rumput hijau, dan deretan pot tanaman subur).
- **Sub-beats visual:**
  1. `01:32.2–01:36.8`: Kamera mundur memperlihatkan seluruh halaman yang rapi, hijau, bebas becek, dengan 4 lubang kompos biopori menyatu di rumput dan pot-pot subur di pinggir pagar.
  2. `01:36.8–01:41.5`: Pada kalimat tanya penutup, tiga kata berurutan **`bikin di halaman`** terkunci kuning `#FFD44D` sampai akhir video, dan `@bikindihalaman.id` muncul halus di bawah caption. Tanpa *end card* di dalam video (`exports/thumbnail.png` diserahkan terpisah).
- **SFX:** Suasana sore/senja halaman (`yard-ambience`), *whoosh* pull-out lembut (`cam-whoosh`).
- **Narration:**
  > Selamat, kamu sudah punya sumur kompos biopori sendiri di halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?
