# Bikin Kolam Ikan Gabus di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Backyard ponds*
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kolam batako berlapis terpal ikan gabus (*Channa striata*) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **233 kata lisan** (`27 + 21 + 21 + 21 + 20 + 20 + 19 + 21 + 16 + 25 + 22`). Pada laju rencana `2,4 kata/dtk` setara `~97,1 dtk` narasi (dan pada laju empiris Pribs `2,33 kata/dtk` setara `~100,0 dtk` narasi mentah / **`~104,5 dtk` komposisi 1x**, tepat di tengah rentang kontrak `90,0–112,5 dtk` 1x atau **`~83,6 dtk`** pada ekspor `1,25x` / 30 fps). Waktu adegan akan direkonsiliasi persis ke hasil *take* tunggal.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan panen, timbang & estimasi nilai kotor + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Kolam ikan gabus** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan tumpukan batako abu-abu dan lipatan terpal belum terpasang.
  - Belahan kanan (`HASIL`): diorama kolam batako lapis terpal lengkap dengan tutup jaring berbingkai, eceng gondok terkurung ring pipa apung (`30%`), pipa pelimpah berkasa, sekat waring sortir, keran kuras dasar, dan ikan gabus loreng sehat di air toska berkilau, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **LAHAN SEMPIT**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 10 KG GABUS!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 10 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping kolam batako ikan gabus jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `10 kg × Rp45.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp450.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pasar` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi kolam jadi.

---

## Scene 1 — Bangun Awal Kolam Batako & Gabus Melompat ke Rumput (`00:00.0–00:11.5`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* moderat ke tepi kolam saat gabus melompat keluar.
- **Sub-beats visual:**
  1. `00:00.0–00:03.8` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi tumpukan batako abu-abu dan lipatan terpal biru-hijau gelap; perakit 2-bone IK langsung menyusun dinding kolam dari tumpukan batako persegi.
  2. `00:03.8–00:08.0`: Perakit membentangkan terpal ke dalam bak batako 3-lapis, mengisi air hampir penuh ke bibir, lalu melepas gerombolan bibit ikan gabus loreng gelap.
  3. `00:08.0–00:11.5`: Cahaya OKLCH berganti pagi berikutnya; dua ekor gabus melesat melompati bibir kolam terbuka dan menggelepar jatuh di rumput basah.
- **SFX:** Tumpuk batako (`wood-stake` ×2), bentang terpal (`tarp-rustle`), kucur air (`water-pour`), kecipak lompat ke rumput (`water-splash` ×2), *whoosh* kamera (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu tumpuk batako di halaman, habis itu kamu pasang terpal dan lepas bibit gabus, kamu sudah punya kolam gabus. Tapi besok paginya, ikannya melompat ke rumput.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu tumpuk batako di halaman,` / `habis itu kamu pasang terpal dan lepas bibit gabus,` / `kamu sudah punya kolam gabus.` / `Tapi besok paginya, ikannya melompat ke rumput.`

---

## Scene 2 — Ronde 1: Air Terlalu Penuh → Turunkan Air & Tutup Jaring Berbingkai (`00:11.5–00:20.5`, 21 kata)

- **Shot:** `macro cutaway` irisan melintang 3-lapis tepi atas dinding batako & permukaan air kolam.
- **Sub-beats visual:**
  1. `00:11.5–00:14.2`: Penampang dekat memperlihatkan garis air yang mepet bibir batako sehingga gabus lincah dengan mudah melenting melewati dinding.
  2. `00:14.2–00:17.6`: Perakit menurunkan tinggi air menyisakan ruang bebas kering (`~35 cm`) lalu menutup bagian atas kolam dengan **tutup jaring berbingkai kayu** yang kencang.
  3. `00:17.6–00:20.5`: Seekor gabus kembali melompat tinggi, membentur jaring berbingkai yang lentur, lalu memantul jatuh aman kembali ke dalam air.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), kuras sebagian air (`water-drain`), pasang bingkai & jaring (`wood-stake`, `fabric-net`), kecipak pantul aman (`water-splash`), klik mantap (`tag-click`).
- **Narration:**
  Gabus lincah melompat saat air terlalu penuh. Kamu turunkan air dan pasang tutup jaring berbingkai. Pas melompat, gabusnya memantul masuk lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Gabus lincah melompat saat air terlalu penuh.` / `Kamu turunkan air dan pasang tutup jaring berbingkai.` / `Pas melompat, gabusnya memantul masuk lagi.`

---

## Scene 3 — Ronde 2: Terik Siang Kolam Terbuka → Tebar Eceng Gondok (`00:20.5–00:29.5`, 21 kata)

- **Shot:** `medium-wide` sudut halaman di terik tengah hari (langit silau hangat OKLCH, sinar menyengat menembus jaring ke permukaan kolam terbuka).
- **Sub-beats visual:**
  1. `00:20.5–00:23.5`: Matahari terik menyorot langsung kolam terbuka; air menghangat silau dan gerombolan gabus stres berdesakan di pojok dinding bayangan.
  2. `00:23.5–00:26.5`: Perakit membuka sisi tutup jaring dan menebarkan rumpun **eceng gondok** hijau segar ke permukaan air.
  3. `00:26.5–00:29.5`: Daun eceng gondok memayungi permukaan dengan bayangan berbintik (*dappled light*) dan akar menjuntai ke air; gabus keluar tenang berlindung di bawah akarnya.
- **SFX:** Geser kamera (`cam-whoosh`), buka jaring (`fabric-net`), celup eceng gondok (`water-splash`), klik teduh (`tag-click`).
- **Narration:**
  Pas tengah hari, kolam terbuka bikin gabus stres di pojok. Kamu tebar eceng gondok di permukaan. Airnya teduh, ikannya tenang berlindung.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, kolam terbuka bikin gabus stres` / `di pojok. Kamu tebar eceng gondok di permukaan.` / `Airnya teduh, ikannya tenang berlindung.`

---

## Scene 4 — Ronde 3: Eceng Gondok Menutup Penuh → Ring Pipa Apung 30% (`00:29.5–00:38.5`, 21 kata)

- **Shot:** `close cutaway` penampang permukaan air & akar eceng gondok 3-lapis (efek samping langsung dari Ronde 2).
- **Sub-beats visual:**
  1. `00:29.5–00:32.5`: Dua minggu jalan; rumpun eceng gondok berkembang biak menutupi 100% permukaan hingga ikan gabus kesulitan menyembulkan moncong mengambil napas ke udara.
  2. `00:32.5–00:35.8`: Perakit memangkas sebagian rumpun lalu merangkai **ring pipa PVC apung** mengurung eceng gondok rapi di satu sisi (`~30%` luas kolam).
  3. `00:35.8–00:38.5`: Zona air terbuka kini lega berkilau; gabus naik lancar mengambil napas di permukaan lalu menyelam tenang di antara akar.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), rakit ring pipa PVC (`pvc-snap` ×2), kecipak taruh ring & gabus bernapas (`water-splash`), klik lega (`tag-click`).
- **Narration:**
  Dua minggu jalan, eceng gondok menutup penuh sampai gabus susah ambil napas. Kamu batasi pakai ring pipa apung. Permukaan terbuka lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Dua minggu jalan, eceng gondok menutup penuh` / `sampai gabus susah ambil napas.` / `Kamu batasi pakai ring pipa apung.` / `Permukaan terbuka lagi.`

---

## Scene 5 — Ronde 4: Pelet Biasa Diabaikan → Pelet Apung Berprotein Tinggi (`00:38.5–00:47.0`, 20 kata)

- **Shot:** `medium cutaway` penampang kolom air dari zona permukaan terbuka sampai dasar kolam (ring pipa apung & eceng gondok tetap terbaca di sisi kiri).
- **Sub-beats visual:**
  1. `00:38.5–00:41.5`: Pas jam makan; butiran pelet biasa yang tenggelam diabaikan gabus predator dan menumpuk membusuk keruh di dasar terpal.
  2. `00:41.5–00:44.5`: Tangan perakit menaburkan **pelet apung berprotein tinggi** secukupnya ke zona permukaan terbuka di luar ring eceng gondok.
  3. `00:44.5–00:47.0`: Gerombolan gabus melesat gesit dari bawah akar menyambar habis butiran pelet apung hingga bersih tanpa sisa jatuh ke dasar.
- **SFX:** Geser kamera (`cam-whoosh`), tabur pelet apung (`pellet-scatter`), kecipak menyambar makan (`water-splash` ×2), klik bersih (`tag-click`).
- **Narration:**
  Pas jam makan, gabus mengabaikan pelet biasa sampai membusuk. Kamu ganti pelet apung berprotein tinggi secukupnya. Pakannya langsung disambar bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Pas jam makan, gabus mengabaikan pelet biasa` / `sampai membusuk. Kamu ganti pelet apung` / `berprotein tinggi secukupnya.` / `Pakannya langsung disambar bersih.`

---

## Scene 6 — Ronde 5: Hujan Deras Menaikkan Air ke Jaring → Pipa Pelimpah Berkasa (`00:47.0–00:55.5`, 20 kata)

- **Shot:** `wide` sudut halaman diguyur hujan deras miring (langit badai OKLCH `#38465C`, tanah halaman basah gelap).
- **Sub-beats visual:**
  1. `00:47.0–00:50.0`: Hujan lebat mengguyur halaman; permukaan air naik cepat memangkas ruang bebas hingga hampir menyentuh tutup jaring berbingkai.
  2. `00:50.0–00:53.0`: Perakit memasang **pipa pelimpah berlapis kasa halus** menembus dinding samping batako pada batas tinggi aman mengarah ke saluran taman.
  3. `00:53.0–00:55.5`: Air hujan berlebih mengucur lancar keluar lewat pipa berkasa; tinggi air bertahan stabil jauh di bawah jaring dan gabus tetap aman di dalam.
- **SFX:** Derai hujan deras (`rain-shower`), pasang pipa pelimpah (`pvc-snap`), kucuran air buang (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air naik cepat mendekati jaring. Kamu pasang pipa pelimpah berkasa di dinding. Tinggi airnya tetap aman.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air naik cepat` / `mendekati jaring. Kamu pasang pipa pelimpah` / `berkasa di dinding. Tinggi airnya tetap aman.`

---

## Scene 7 — Ronde 6: Kanibalisme Bulan Kedua → Sortir & Sekat Waring (`00:55.5–01:04.0`, 19 kata)

- **Shot:** `close cutaway` tampilan dalam bak batako (memperlihatkan perbedaan ukuran tubuh gabus dan pemasangan sekat tengah).
- **Sub-beats visual:**
  1. `00:55.5–00:58.5`: Masuk bulan kedua; ukuran gabus mulai belang, beberapa gabus besar mengejar dan menyergap gabus yang lebih kecil.
  2. `00:58.5–01:01.5`: Perakit menyerok dan menyortir ukuran ikan lalu memasang **sekat waring berbingkai** membelah kolam menjadi sisi gabus besar dan sisi gabus kecil.
  3. `01:01.5–01:04.0`: Di kedua sisi sekat, ikan gabus berenang tenang bersama ukuran sebayanya tanpa saling memangsa sehingga pertumbuhannya merata.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), kecipak kejaran & serok sortir (`water-splash`), pasang bingkai sekat waring (`wood-stake`, `fabric-net`), klik rapi (`tag-click`).
- **Narration:**
  Masuk bulan kedua, gabus besar mulai memangsa yang kecil. Kamu sortir lalu pisahkan pakai sekat waring. Pertumbuhannya jadi seragam.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, gabus besar mulai memangsa` / `yang kecil. Kamu sortir lalu pisahkan` / `pakai sekat waring. Pertumbuhannya jadi seragam.`

---

## Scene 8 — Ronde 7: Kotoran Mengendap Keruh → Keran Kuras Dasar ke Tanaman (`01:04.0–01:13.0`, 21 kata)

- **Shot:** `macro cutaway` sudut bawah dinding batako & saluran kuras menuju bed tanaman pinggir halaman (*lateral route track*).
- **Sub-beats visual:**
  1. `01:04.0–01:07.0`: Lama-lama, lapisan kotoran gelap mengendap di dasar terpal membuat kolom air tenang berubah keruh kehijauan dan mengeluarkan garis bau.
  2. `01:07.0–01:10.5`: Perakit memasang **keran kuras dasar bersaring** di pojok terendah dinding, lalu memutar keran mengalirkan sebagian (`~25%`) air kotor ke tanaman pinggir sambil menambah air bersih dari atas.
  3. `01:10.5–01:13.0`: Lumpur dasar tersedot pergi, tanaman pinggir ikut segar, dan air kolam kembali jernih biru-toska.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), pasang keran PVC (`pvc-snap`), kucur kuras dasar (`water-drain`), tambah air bersih (`water-pour`), klik jernih (`tag-click`).
- **Narration:**
  Lama-lama, kotoran mengendap membuat air keruh dan bau. Kamu pasang keran kuras dasar buat buang sebagian air ke tanaman. Kolamnya jernih.
- **Captions (`46 px`, maks 2 baris):**
  `Lama-lama, kotoran mengendap membuat air keruh` / `dan bau. Kamu pasang keran kuras dasar` / `buat buang sebagian air ke tanaman. Kolamnya jernih.`

---

## Scene 9 — Sistem Stabil (`01:13.0–01:20.0`, 16 kata)

- **Shot:** `wide` ke `medium-wide` *lateral track* memperlihatkan seluruh kolam batako ikan gabus bekerja utuh di halaman yang rimbun.
- **Sub-beats visual:**
  1. `01:13.0–01:16.5`: Transisi matahari siang ke hujan ringan membuktikan semua 7 fitur aktif serempak: dinding batako kokoh dengan tutup jaring berbingkai, eceng gondok terkurung rapi di ring pipa apung (`30%`), pipa pelimpah membuang luapan hujan, sekat waring menjaga ukuran seragam, dan keran kuras dasar rapi.
  2. `01:16.5–01:20.0`: Gerombolan ikan gabus loreng gemuk berukuran konsumsi berenang tenang di air jernih teduh dan naik lancar mengambil napas di zona terbuka.
- **SFX:** Geser kamera halus (`cam-whoosh`), hujan singkat & kucur pelimpah (`rain-shower`, `water-drain`), suasana halaman hidup (`yard-ambience`).
- **Narration:**
  Sekarang, mau panas atau hujan, airnya teduh, permukaan lega, ukuran gabus seragam, dan aman di dalam.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau panas atau hujan, airnya teduh,` / `permukaan lega, ukuran gabus seragam,` / `dan aman di dalam.`

---

## Scene 10 — Panen Bulan Keenam & Estimasi Nilai Kotor (`01:20.0–01:32.0`, 25 kata)

- **Shot:** `medium` di samping kolam batako ikan gabus jadi (kolam tetap tampak sebagai *landmark* latar samping; timbangan gantung berpalang kayu & keranjang panen mengisi `>45%` lebar layar).
- **Sub-beats visual:**
  1. `01:20.0–01:23.2`: Bulan keenam; perakit membuka tutup jaring, menyerok ikan gabus loreng gemuk ke keranjang panen lalu menggantungkannya di timbangan pegas — jarum berayun mantap berhenti di **`10 kg`**.
  2. `01:23.2–01:26.0`: Pada kata `"sepuluh"`, **price tag kertas `400 px`** jatuh (`0,2 dtk`, ayun `0,5 dtk`) dari paku `(600, 594)` di palang timbangan, memunculkan `10 kg` lalu `× Rp45.000` tepat pada kata harganya.
  3. `01:26.0–01:32.0`: Chip kuning `#FFD44D` **`≈ Rp450.000`** muncul menonjol diikuti catatan `estimasi harga pasar / Des 2026` yang bertahan penuh `> 3,0 dtk` di 1x.
- **SFX:** Kecipak serok panen (`water-splash`), gemerincing rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop angka ×3 (`tag-pop`).
- **Narration:**
  Bulan keenam, gabusnya ditimbang, kira-kira sepuluh kilo. Di pasar sekitar empat puluh lima ribu per kilo, jadi kurang lebih empat ratus lima puluh ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Bulan keenam, gabusnya ditimbang,` / `kira-kira sepuluh kilo.` / `Di pasar sekitar empat puluh lima ribu per kilo,` / `jadi kurang lebih empat ratus lima puluh ribu.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:32.0–01:41.5`, 22 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang beterbangan, 5-plane parallax).
- **Sub-beats visual:**
  1. `01:32.0–01:36.5`: Kamera menarik mundur halus memperlihatkan sudut halaman senja yang asri, kolam batako ikan gabus lengkap (tutup jaring berbingkai, ring pipa eceng gondok, pipa pelimpah, sekat waring, keran kuras) bersama keranjang panen di samping perakit yang tersenyum puas.
  2. `01:36.5–01:41.5`: Saat pertanyaan penutup terucap, frasa berurutan **`bikin di halaman`** mengunci warna kuning `#FFD44D` hingga akhir video, sementara handle `@bikindihalaman.id` muncul lembut (*fade in*) di bawah caption tanpa *end card* tambahan.
- **SFX:** Tarik kamera lebar (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kolam ikan gabus sendiri, lengkap dengan kuras dasarnya. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kolam ikan gabus sendiri,` / `lengkap dengan kuras dasarnya.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?` *(tiga kata `bikin di halaman` tetap kuning `#FFD44D` sampai akhir)*

---

## Plain Narration Cold-Read Text (233 words)

Kalo kamu tumpuk batako di halaman, habis itu kamu pasang terpal dan lepas bibit gabus, kamu sudah punya kolam gabus. Tapi besok paginya, ikannya melompat ke rumput.

Gabus lincah melompat saat air terlalu penuh. Kamu turunkan air dan pasang tutup jaring berbingkai. Pas melompat, gabusnya memantul masuk lagi.

Pas tengah hari, kolam terbuka bikin gabus stres di pojok. Kamu tebar eceng gondok di permukaan. Airnya teduh, ikannya tenang berlindung.

Dua minggu jalan, eceng gondok menutup penuh sampai gabus susah ambil napas. Kamu batasi pakai ring pipa apung. Permukaan terbuka lagi.

Pas jam makan, gabus mengabaikan pelet biasa sampai membusuk. Kamu ganti pelet apung berprotein tinggi secukupnya. Pakannya langsung disambar bersih.

Begitu hujan deras turun, air naik cepat mendekati jaring. Kamu pasang pipa pelimpah berkasa di dinding. Tinggi airnya tetap aman.

Masuk bulan kedua, gabus besar mulai memangsa yang kecil. Kamu sortir lalu pisahkan pakai sekat waring. Pertumbuhannya jadi seragam.

Lama-lama, kotoran mengendap membuat air keruh dan bau. Kamu pasang keran kuras dasar buat buang sebagian air ke tanaman. Kolamnya jernih.

Sekarang, mau panas atau hujan, airnya teduh, permukaan lega, ukuran gabus seragam, dan aman di dalam.

Bulan keenam, gabusnya ditimbang, kira-kira sepuluh kilo. Di pasar sekitar empat puluh lima ribu per kilo, jadi kurang lebih empat ratus lima puluh ribu.

Selamat, kamu sudah punya kolam ikan gabus sendiri, lengkap dengan kuras dasarnya. Habis ini, apa lagi yang mau kamu bikin di halaman?
