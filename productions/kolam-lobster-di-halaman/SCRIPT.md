# Bikin Kolam Lobster Air Tawar di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Backyard ponds* (reproduction of `kolam-lobster-air-tawar` upgraded to Editorial v10 / Visual v6)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kolam terpal lobster air tawar (*Cherax quadricarinatus*) di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **255 kata lisan** (`27 + 23 + 22 + 23 + 23 + 23 + 22 + 22 + 16 + 29 + 25`). Estimasi 1x **`~98,2 dtk narasi / ~105,5 dtk film`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1x; **`~84,4 dtk`** pada ekspor `1,25x` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan kuras, timbang & estimasi panen + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Kolam lobster** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan rangka kayu mentah dan lipatan terpal belum terpasang.
  - Belahan kanan (`HASIL`): kolam terpal lobster 2.5D lengkap dengan atap paranet teduh, bibir penahan dalam, jaring penutup, aerator gantung bergelembung, susunan pipa paralon, keran kuras dasar, dan lobster biru kehijauan sehat di bawah sinar matahari berbintik, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **SUDUT KOSONG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 3 KG LOBSTER!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 3 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping kolam lobster jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `3 kg × Rp120.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp360.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Des 2025`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi kolam jadi.

---

## Scene 1 — Bangun Awal Prematur & Kabur Memanjat (`00:00.0–00:11.0`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* ke pojok dinding atas bak saat lobster memanjat keluar.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi potongan rangka kayu dan lipatan terpal biru-hijau gelap; perakit 2-bone IK langsung menyusun rangka kayu persegi di tanah kosong.
  2. `00:03.6–00:07.8`: Perakit membentangkan terpal ke dalam rangka 3-lapis, mengisi air dangkal hingga penuh mendekati bibir, lalu melepas beberapa bibit lobster air tawar yang turun ke dasar bak.
  3. `00:07.8–00:11.0`: Transisi cahaya ke pagi berikutnya; seekor lobster merayap naik melewati lipatan sudut terpal dan memanjat keluar bibir bak.
- **SFX:** Ketuk kayu rangka (`wood-stake` ×2), bentang terpal (`tarp-rustle`), isi air (`water-pour`), kecipak bibit (`water-splash`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu susun rangka kayu di sudut halaman, lalu kamu pasang terpal dan lepas bibit lobster, kamu sudah punya kolam lobster. Tapi besok paginya, lobsternya memanjat keluar.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu susun rangka kayu di sudut halaman,` / `lalu kamu pasang terpal dan lepas bibit lobster,` / `kamu sudah punya kolam lobster.` / `Tapi besok paginya, lobsternya memanjat keluar.`

---

## Scene 2 — Ronde 1: Lipatan Terpal Dipanjat → Turunkan Air & Bibir Penahan Dalam (`00:11.0–00:20.0`, 23 kata)

- **Shot:** `macro cutaway` irisan dekat sudut dinding atas kolam terpal 3-lapis.
- **Sub-beats visual:**
  1. `00:11.0–00:13.8`: Penampang dekat memperlihatkan garis air yang hampir menyentuh bibir atas dan lipatan vertikal sudut terpal yang dicengkeram kaki lobster sebagai tangga naik.
  2. `00:13.8–00:17.2`: Permukaan air diturunkan memberi jarak aman (*freeboard*), lalu tangan perakit memasang list **bibir plastik licin menekuk ke dalam** mengelilingi tepi atas kolam (kilau *specular sweep* pada bibir licin).
  3. `00:17.2–00:20.0`: Lobster memanjat dinding lagi, punggung dan capitnya mentok di tekukan bibir dalam, lalu melorot jatuh kembali ke dalam air.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), kuras sedikit (`water-drain`), pasang list bibir licin (`pvc-snap`), kecipak turun kembali (`water-splash`), klik aman (`tag-click`).
- **Narration:**
  Lipatan terpal dan air penuh jadi tangga keluar. Kamu turunkan air, lalu pasang bibir licin menekuk ke dalam. Saat memanjat, lobsternya melorot turun.
- **Captions (`46 px`, maks 2 baris):**
  `Lipatan terpal dan air penuh jadi tangga keluar.` / `Kamu turunkan air, lalu pasang bibir licin` / `menekuk ke dalam.` / `Saat memanjat, lobsternya melorot turun.`

---

## Scene 3 — Ronde 2: Terik Siang Memanaskan Air → Atap Paranet Peneduh (`00:20.0–00:29.0`, 22 kata)

- **Shot:** `medium-wide` sudut halaman di terik tengah hari (langit silau OKLCH, garis kilau panas turun langsung ke permukaan air dangkal).
- **Sub-beats visual:**
  1. `00:20.0–00:23.0`: Matahari tengah hari menyengat langsung ke kolam terbuka; warna air menghangat bergetar silau, membuat lobster bergerak gelisah menepi ke sudut dinding.
  2. `00:23.0–00:26.2`: Perakit menancapkan tiang penyangga dan membentangkan **atap jaring paranet** di atas rangka kolam.
  3. `00:26.2–00:29.0`: Bayangan teduh berbintik (*dappled light*) menyelimuti kolam; air kembali sejuk dan lobster bergerak tenang di lantai dasar.
- **SFX:** Geser kamera (`cam-whoosh`), tancap tiang (`wood-stake`), tarik kain paranet (`fabric-net`), klik kencang (`tag-click`).
- **Narration:**
  Pas tengah hari, air dangkal cepat panas bikin lobster gelisah. Kamu bentangkan atap paranet di atasnya. Air teduh, lobsternya tenang di dasar.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, air dangkal cepat panas` / `bikin lobster gelisah.` / `Kamu bentangkan atap paranet di atasnya.` / `Air teduh, lobsternya tenang di dasar.`

---

## Scene 4 — Ronde 3: Ganti Kulit Diserang di Lantai Polos → Susunan Pipa Paralon (`00:29.0–00:38.5`, 23 kata)

- **Shot:** `close cutaway` penampang lantai dasar kolam 3-lapis (bibir penahan dalam & bayangan paranet tetap terbaca di atas).
- **Sub-beats visual:**
  1. `00:29.0–00:32.2`: Seminggu jalan; di lantai terpal polos, tampak cangkang kosong hasil *molting* di samping satu lobster pucat bercangkang lunak yang didekati dan diserang capit lobster lain.
  2. `00:32.2–00:35.6`: Tangan perakit menurunkan susunan ikatan **potongan pipa paralon terbuka dua ujung** di dasar kolam (jumlah lorong lebih banyak dari jumlah lobster).
  3. `00:35.6–00:38.5`: Lobster yang baru ganti kulit mundur masuk ke lorong pipa paralon sendiri, aman terlindung dari lobster lain di luar.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), kecipak menghindar (`water-splash`), letak susunan pipa paralon (`pvc-snap` ×2), klik aman (`tag-click`).
- **Narration:**
  Seminggu jalan, lobster yang baru ganti kulit diserang temannya karena cangkangnya masih lembek. Kamu susun potongan pipa paralon di dasar. Mereka aman bersembunyi.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, lobster yang baru ganti kulit` / `diserang temannya karena cangkangnya masih lembek.` / `Kamu susun potongan pipa paralon di dasar.` / `Mereka aman bersembunyi.`

---

## Scene 5 — Ronde 4: Hujan Deras Meluapkan Air → Pipa Luapan Berkasa (`00:38.5–00:48.0`, 23 kata)

- **Shot:** `wide` sudut halaman saat hujan deras miring (langit mendung biru tua OKLCH, tanah halaman menggelap basah, air hujan mengisi kolam).
- **Sub-beats visual:**
  1. `00:38.5–00:41.8`: Hujan deras mengguyur halaman; permukaan air di dalam kolam naik cepat hampir menyentuh bibir penahan atas.
  2. `00:41.8–00:45.2`: Tangan perakit memasang **pipa luapan (*overflow*) berlapis kasa halus** menembus dinding atas tepat di bawah garis aman (*freeboard*) mengarah ke saluran taman samping.
  3. `00:45.2–00:48.0`: Air hujan berlebih mengalir lancar keluar lewat pipa berkasa sementara ketinggian air tetap stabil dan lobster tertahan aman di dalam.
- **SFX:** Derai hujan halaman (`rain-shower`), pasang pipa luapan (`pvc-snap`), kucuran air luapan (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air naik cepat mendekati bibir bak. Kamu pasang pipa luapan berkasa di dinding atas. Air berlebih keluar, lobster aman.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air naik cepat` / `mendekati bibir bak.` / `Kamu pasang pipa luapan berkasa di dinding atas.` / `Air berlebih keluar, lobster aman.`

---

## Scene 6 — Ronde 5: Oksigen Dasar Menipis → Aerator Gantung dari Palang Atas (`00:48.0–00:57.5`, 23 kata)

- **Shot:** `macro cutaway` potongan penuh kolom air hingga lantai pipa (memperlihatkan lapisan dasar dan palang kayu atas).
- **Sub-beats visual:**
  1. `00:48.0–00:51.2`: Lama-lama, air tenang tanpa sirkulasi kehilangan oksigen di lapisan bawah; beberapa lobster keluar dari pipa dan menepi lemas ke dinding.
  2. `00:51.2–00:54.6`: Tangan perakit menggantungkan **selang dan batu aerator tegak lurus dari palang tengah atas** (terpisah jauh dari dinding agar selang tidak bisa dipanjat).
  3. `00:54.6–00:57.5`: Tirai gelembung halus naik memutar sirkulasi oksigen dari dasar ke permukaan; lobster kembali aktif segar di dasar kolam.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), pasang klip palang atas (`wood-stake`, `pvc-snap`), gelembung aerator (`water-bubbles`), klik segar (`tag-click`).
- **Narration:**
  Lama-lama, oksigen dasar menipis bikin lobster menepi lemas. Kamu gantung batu aerator dari palang atas biar selangnya nggak dipanjat. Oksigen dasar segar lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Lama-lama, oksigen dasar menipis` / `bikin lobster menepi lemas.` / `Kamu gantung batu aerator dari palang atas` / `biar selangnya nggak dipanjat. Oksigen dasar segar lagi.`

---

## Scene 7 — Ronde 6: Sisa Pelet Mengendap → Keran Kuras Dasar Berjaring (`00:57.5–01:06.5`, 22 kata)

- **Shot:** `medium` potongan pojok bawah kolam dan bed tanaman di sebelah (*lateral route track* mengikuti aliran endapan keluar).
- **Sub-beats visual:**
  1. `00:57.5–01:00.5`: Masuk bulan kedua; butiran sisa pelet tenggelam dan kotoran menggelap menumpuk di lantai terpal di sela-sela susunan pipa paralon.
  2. `01:00.5–01:03.8`: Tangan perakit memasang **keran kuras dasar berjaring halus** di pojok terendah bak, lalu memutar keran membuang lapisan endapan keruh ke tanah tanaman sebelah dan mengisi air bersih dari atas.
  3. `01:03.8–01:06.5`: Lantai bak dan celah pipa kembali bersih, warna air berubah biru-toska jernih berkilau.
- **SFX:** Tabur pelet jatuh (`pellet-scatter`), pasang keran PVC (`pvc-snap`), kuras endapan bawah (`water-drain`), kucur isi air bersih (`water-pour`).
- **Narration:**
  Masuk bulan kedua, sisa pelet mengendap di sela pipa. Kamu pasang keran kuras berjaring di pojok bawah. Endapan terbuang, air jernih kembali.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, sisa pelet mengendap` / `di sela pipa.` / `Kamu pasang keran kuras berjaring di pojok bawah.` / `Endapan terbuang, air jernih kembali.`

---

## Scene 8 — Ronde 7: Pemangsa Malam di Tepi Bak → Jaring Penutup Berbingkai (`01:06.5–01:15.5`, 22 kata)

- **Shot:** `medium-wide` suasana malam hari OKLCH (langit biru tua, jendela rumah tetangga menyala hangat, kunang-kunang lembut) fokus ke mulut atas kolam.
- **Sub-beats visual:**
  1. `01:06.5–01:09.5`: Malam hari; siluet kucing halaman bertengger di tepi rangka kayu menjulurkan cakar ke air kolam sementara jejak kaki tertinggal di bingkai dan jumlah lobster terlihat berkurang.
  2. `01:09.5–01:12.8`: Perakit menurunkan **tutup jaring penutup berbingkai kayu** mengunci seluruh bukaan atas kolam di bawah paranet, sambil tetap memberi celah udara dan jalur aerator.
  3. `01:12.8–01:15.5`: Kucing kembali mendekat, tertahan jaring kencang lalu melompat pergi; lobster di dalam kolam tenang aman.
- **SFX:** *Whoosh* transisi malam (`cam-whoosh`), kecipak kaget (`water-splash`), pasang rangka jaring (`wood-stake`, `fabric-net`), klik kunci (`tag-click`).
- **Narration:**
  Suatu malam, jejak kucing muncul di tepi bak dan lobster berkurang. Kamu pasang jaring penutup berbingkai di atas kolam. Pemangsa terhalang rapat.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu malam, jejak kucing muncul di tepi bak` / `dan lobster berkurang.` / `Kamu pasang jaring penutup berbingkai` / `di atas kolam. Pemangsa terhalang rapat.`

---

## Scene 9 — Sistem Stabil (`01:15.5–01:22.5`, 16 kata)

- **Shot:** `wide` menyeluruh sudut halaman menampilkan seluruh kolam terpal lobster jadi dengan ke-7 fitur tetap terbaca utuh (atap paranet teduh, jaring penutup berbingkai, bibir penahan dalam, pipa luapan berkasa, aerator gantung bergelembung, susunan pipa paralon, dan keran kuras bawah).
- **Sub-beats visual:**
  1. `01:15.5–01:19.0`: Cahaya matahari berbintik (*dappled light*) menyapu kolam jernih yang teduh; aliran luapan hujan tertahan rapi, gelembung aerator mengalir mulus, jaring atas terkunci aman.
  2. `01:19.0–01:22.5`: Lobster dewasa bercangkang biru kehijauan dengan garis merah di capit tampak aktif sehat keluar-masuk lorong pipa paralon di lantai bersih.
- **SFX:** Suasana pagi halaman (`yard-ambience`), gelembung aerator lembut (`water-bubbles`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, kolamnya teduh, air hujan aman terbuang, pipa persembunyiannya rapat, oksigen dasar lancar, dan pemangsa terhalang.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, kolamnya teduh, air hujan aman terbuang,` / `pipa persembunyiannya rapat,` / `oksigen dasar lancar, dan pemangsa terhalang.`

---

## Scene 10 — Panen 6 Bulan & Estimasi Harga (`01:22.5–01:34.5`, 29 kata)

- **Shot:** `medium` interaksi kuras & timbangan gantung tepat di sebelah kolam lobster jadi (`>= 45%` lebar frame, kolam jadi tetap menjadi *landmark* di sisi kiri-belakang).
- **Sub-beats visual:**
  1. `01:22.5–01:26.5`: Enam bulan berlalu (daun pisang makin rimbun); perakit membuka keran kuras dasar hingga air turun rendah, mengangkat susunan pipa paralon dan menaruh keranjang lobster biru-kehijauan ke pengait timbangan gantung berpalang kayu — jarum berayun mantap berhenti di **`3 kg`**.
  2. `01:26.5–01:30.5`: Pada kata `"tiga"`, tag kertas `400 px` terjatuh berayun di paku palang (`world space` terkunci via `v6WorldToScreen`), memunculkan **`3 kg`** lalu **`× Rp120.000`** tepat pada kata harganya.
  3. `01:30.5–01:34.5`: Chip kuning **`≈ Rp360.000`** muncul menonjol diikuti catatan `estimasi harga pengepul / Des 2025`, bertahan terbaca minimal `3,0 dtk` di 1x.
- **SFX:** Kucuran kuras panen (`water-drain`), gemerincing rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`).
- **Narration:**
  Enam bulan kemudian, kamu kuras air dan timbang panen pertama, sekitar tiga kilo. Di pengepul seratus dua puluh ribu per kilo, jadi kurang lebih tiga ratus enam puluh ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Enam bulan kemudian, kamu kuras air` / `dan timbang panen pertama, sekitar tiga kilo.` / `Di pengepul seratus dua puluh ribu per kilo,` / `jadi kurang lebih tiga ratus enam puluh ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:34.5–01:44.0`, 25 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, kolam lobster lengkap & keranjang panen terlihat utuh).
- **Sub-beats visual:**
  1. `01:34.5–01:39.2`: Kamera mundur halus (*pull-out*) memperlihatkan seluruh sudut halaman senja dengan kolam terpal lobster yang sudah lengkap (atap paranet, jaring atas, bibir penahan, aerator gantung, rumah pipa, keran kuras) beserta wadah hasil panen di sisinya.
  2. `01:39.2–01:44.0`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`), gelembung halus (`water-bubbles`).
- **Narration:**
  Selamat, kamu sudah punya kolam lobster air tawar sendiri, lengkap dengan rumah pipa dan kuras dasar. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kolam lobster air tawar` / `sendiri, lengkap dengan rumah pipa dan kuras dasar.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?`
