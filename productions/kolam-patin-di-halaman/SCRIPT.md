# Bikin Kolam Ikan Patin Dalam di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Backyard ponds*
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kolam terpal dalam ikan patin (*Pangasianodon hypophthalmus*) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **251 kata lisan** (`27 + 23 + 22 + 22 + 22 + 23 + 23 + 22 + 19 + 26 + 22`). Pada laju rencana `2,4 kata/dtk` setara `~104,6 dtk` narasi (dan pada laju empiris Pribs `~2,55 kata/dtk` setara `~98,4 dtk` narasi mentah / **`~102,5 dtk` komposisi 1x**, tepat di tengah rentang kontrak `90,0–112,5 dtk` 1x atau **`~82,0 dtk`** pada ekspor `1,25x` / 30 fps). Waktu adegan akan direkonsiliasi persis ke hasil *take* tunggal.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan panen, timbang & estimasi nilai kotor + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Kolam ikan patin** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan bilah rangka kayu rendah dan lipatan terpal belum berdiri.
  - Belahan kanan (`HASIL`): diorama kolam terpal tinggi 1 meter (`80 cm` air dalam berkilau biru-hijau `#46B5BC`), atap paranet berbintik cahaya, batu aerator bergelembung, pipa pelimpah berkasa, keran kuras dasar, dan gerombolan ikan patin perak sehat, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **LAHAN SEMPIT**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 20 KG PATIN!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 20 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping kolam patin jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `20 kg × Rp20.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp400.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Feb 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi kolam jadi.

---

## Scene 1 — Bangun Awal Bak Pendek & Patin Panik Menabrak Dinding (`00:00.0–00:10.8`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* moderat ke bak pendek saat patin panik menabrak dinding.
- **Sub-beats visual:**
  1. `00:00.0–00:03.4` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi potongan rangka kayu rendah (`~40 cm`) dan lipatan terpal biru-hijau gelap; perakit 2-bone IK langsung mendirikan rangka kotak pendek di tanah kosong.
  2. `00:03.4–00:07.5`: Perakit memasang terpal 3-lapis, mengucurkan air dangkal (`~35 cm`), lalu melepas gerombolan bibit ikan patin perak-kebiruan.
  3. `00:07.5–00:10.8`: Bayangan melintas di atas permukaan dangkal; bibit patin langsung terkejut melesat acak dan menabrak dinding terpal pendek hingga air berkecipak keras.
- **SFX:** Ketuk kayu rangka (`wood-stake` ×2), bentang terpal (`tarp-rustle`), kucur air (`water-pour`), kecipak panik menabrak dinding (`water-splash` ×2), *whoosh* kamera (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu dirikan bak terpal pendek, terus kamu isi air dan lepas bibit patin, kamu sudah punya kolam patin. Tapi kena bayangan sedikit, patinnya panik menabrak dinding.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu dirikan bak terpal pendek,` / `terus kamu isi air dan lepas bibit patin,` / `kamu sudah punya kolam patin.` / `Tapi kena bayangan sedikit, patinnya panik menabrak dinding.`

---

## Scene 2 — Ronde 1: Air Dangkal Sempit Menyelam → Rangka 1 Meter & Air 80 Senti (`00:10.8–00:20.0`, 23 kata)

- **Shot:** `macro cutaway` irisan melintang 3-lapis kolam memperlihatkan perbandingan tinggi kolom air.
- **Sub-beats visual:**
  1. `00:10.8–00:13.6`: Penampang dekat memperlihatkan patin di air dangkal (`35 cm`) yang tak punya ruang lari ke bawah saat kaget sehingga membentur dinding samping.
  2. `00:13.6–00:17.2`: Perakit menyambung tiang rangka kayu tegak setinggi **satu meter** (`100 cm`), menaikkan dinding terpal, lalu mengisi kolom air biru-hijau jernih hingga kedalaman **delapan puluh senti** (`80 cm`).
  3. `00:17.2–00:20.0`: Saat bayangan lewat di atas permukaan, gerombolan patin meluncur tenang menyelam ke lapisan bawah yang dalam tanpa menabrak dinding.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), sambung tiang rangka tinggi (`wood-stake` ×2), kucur air dalam (`water-pour`), klik tenang (`tag-click`).
- **Narration:**
  Patin mudah kaget, sedangkan air dangkal sempit buat menyelam. Kamu tinggikan rangka semeter dan isi air delapan puluh senti. Patinnya tenang di dasar.
- **Captions (`46 px`, maks 2 baris):**
  `Patin mudah kaget, sedangkan air dangkal` / `sempit buat menyelam.` / `Kamu tinggikan rangka semeter dan isi air` / `delapan puluh senti. Patinnya tenang di dasar.`

---

## Scene 3 — Ronde 2: Terik Siang Memanaskan Air → Atap Paranet Peneduh (`00:20.0–00:28.8`, 22 kata)

- **Shot:** `medium-wide` sudut halaman di bawah terik tengah hari (langit silau keemasan OKLCH, uap panas tipis di atas kolam tinggi).
- **Sub-beats visual:**
  1. `00:20.0–00:23.0`: Sinar matahari tengah hari menembus langsung ke kolam terbuka; warna air menghangat silau dan patin berdesakan gelisah di pojok bayangan dinding.
  2. `00:23.0–00:26.0`: Perakit memasang tiang atas dan membentangkan **atap jaring paranet** menaungi kolam satu meter itu.
  3. `00:26.0–00:28.8`: Cahaya berbintik sejuk (*dappled light*) jatuh ke permukaan air; suhu kolam turun stabil dan patin berenang menyebar tenang.
- **SFX:** Geser kamera (`cam-whoosh`), tancap tiang atap (`wood-stake`), tarik paranet (`fabric-net`), klik teduh (`tag-click`).
- **Narration:**
  Pas tengah hari, terik matahari memanaskan air bikin patin gelisah di pojok. Kamu bentangkan atap paranet di atasnya. Kolamnya teduh, suhunya stabil.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, terik matahari memanaskan air` / `bikin patin gelisah di pojok.` / `Kamu bentangkan atap paranet di atasnya.` / `Kolamnya teduh, suhunya stabil.`

---

## Scene 4 — Ronde 3: Pakan Tenggelam Membusuk di Dasar → Pelet Apung Terukur (`00:28.8–00:37.6`, 22 kata)

- **Shot:** `close cutaway` penampang kolom air 80 cm dari permukaan sampai lantai dasar terpal.
- **Sub-beats visual:**
  1. `00:28.8–00:31.8`: Seminggu jalan; butiran pakan tenggelam yang tak terlihat habis menumpuk hancur di lantai dasar, membuat lapisan bawah keruh kecokelatan.
  2. `00:31.8–00:35.0`: Tangan perakit menaburkan **pelet apung** secukupnya yang mengambang rapi di permukaan air teduh.
  3. `00:35.0–00:37.6`: Gerombolan patin naik gesit menyambar habis butiran pelet apung di permukaan hingga bersih tanpa sisa jatuh ke dasar.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), tebar pelet apung (`pellet-scatter`), kecipak makan patin (`water-splash`), klik bersih (`tag-click`).
- **Narration:**
  Seminggu jalan, dasar kolam keruh berbau amis karena pakan tenggelam membusuk. Kamu ganti pakai pelet apung secukupnya. Pakannya langsung habis disambar bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, dasar kolam keruh berbau amis` / `karena pakan tenggelam membusuk.` / `Kamu ganti pakai pelet apung secukupnya.` / `Pakannya langsung habis disambar bersih.`

---

## Scene 5 — Ronde 4: Oksigen Dasar Menipis Malam Hari → Batu Aerator Dasar (`00:37.6–00:46.4`, 22 kata)

- **Shot:** `macro cutaway` kolom air malam hari (langit biru malam OKLCH, jendela rumah hangat menyala, kunang-kunang halaman).
- **Sub-beats visual:**
  1. `00:37.6–00:40.6`: Malam harinya, sirkulasi air dalam yang diam kehilangan oksigen; gerombolan patin naik mengumpul megap-megap di permukaan.
  2. `00:40.6–00:43.8`: Tangan perakit menurunkan selang dan **batu aerator** tepat ke tengah dasar kolam sedalam 80 cm.
  3. `00:43.8–00:46.4`: Tirai gelembung halus memancar naik memutar oksigen ke seluruh kolom air; patin kembali aktif menyelam ke tengah dan dasar.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), pasang selang aerator (`pvc-snap`), deru lembut gelembung (`water-bubbles`), klik segar (`tag-click`).
- **Narration:**
  Malam harinya, patin mengumpul megap-megap di atas karena oksigen dasar menipis. Kamu turunkan batu aerator ke dasar. Oksigen berputar, patin kembali menyelam.
- **Captions (`46 px`, maks 2 baris):**
  `Malam harinya, patin mengumpul megap-megap` / `di atas karena oksigen dasar menipis.` / `Kamu turunkan batu aerator ke dasar.` / `Oksigen berputar, patin kembali menyelam.`

---

## Scene 6 — Ronde 5: Hujan Deras Menaikkan Air ke Bibir → Pipa Pelimpah Berkasa 80 Senti (`00:46.4–00:55.6`, 23 kata)

- **Shot:** `wide` sudut halaman diguyur hujan deras miring (langit badai biru-abu `#38465C`, tanah halaman basah gelap).
- **Sub-beats visual:**
  1. `00:46.4–00:49.6`: Hujan lebat mengguyur kolam; garis air naik cepat dari 80 cm mendekati bibir atas rangka semeter.
  2. `00:49.6–00:52.8`: Perakit memasang **pipa pelimpah berlapis kasa halus** menembus dinding pada batas tinggi **delapan puluh senti** mengarah ke parit taman.
  3. `00:52.8–00:55.6`: Air hujan berlebih mengucur keluar lewat pipa berkasa, garis air tertahan aman di 80 cm, dan patin tetap terlindung di dalam.
- **SFX:** Derai hujan deras (`rain-shower`), pasang pipa pelimpah (`pvc-snap`), kucuran air buang (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air naik cepat mendekati bibir terpal. Kamu pasang pipa pelimpah berkasa di batas delapan puluh senti. Tinggi airnya aman.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air naik cepat` / `mendekati bibir terpal.` / `Kamu pasang pipa pelimpah berkasa` / `di batas delapan puluh senti. Tinggi airnya aman.`

---

## Scene 7 — Ronde 6: Air Hujan Asam Bikin Mogok Makan → Larutan Kapur Dolomit (`00:55.6–01:04.8`, 23 kata)

- **Shot:** `medium cutaway` kolam pagi sehabis hujan (awan terang kembali, tanah lembap, tampak patin di kolom tengah).
- **Sub-beats visual:**
  1. `00:55.6–00:58.8`: Pagi sehabis hujan, butiran pelet apung mengambang tak disentuh sementara patin diam lemas di bawah akibat air kolam berubah asam oleh guyuran hujan.
  2. `00:58.8–01:02.0`: Perakit mengaduk gayung berisi **larutan putih kapur dolomit** lalu menyiramkannya tipis merata ke permukaan kolam bergelembung aerator.
  3. `01:02.0–01:04.8`: Kabut mineral halus larut merata menetralkan air; patin kembali gesit naik menyambar pelet dengan lahap.
- **SFX:** Geser kamera (`cam-whoosh`), siram larutan dolomit (`water-pour`), kecipak patin makan (`water-splash`), klik pulih (`tag-click`).
- **Narration:**
  Sehabis hujan itu, patin mogok makan karena air kolam berubah asam. Kamu siramkan larutan kapur dolomit tipis merata. Airnya netral, patin lahap lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Sehabis hujan itu, patin mogok makan` / `karena air kolam berubah asam.` / `Kamu siramkan larutan kapur dolomit tipis merata.` / `Airnya netral, patin lahap lagi.`

---

## Scene 8 — Ronde 7: Endapan Kotoran Bulan Ketiga → Keran Kuras Dasar Mingguan (`01:04.8–01:13.8`, 22 kata)

- **Shot:** `macro cutaway` sudut bawah dinding kolam terpal 1 meter (memperlihatkan dasar kolam dan jalur kuras luar).
- **Sub-beats visual:**
  1. `01:04.8–01:07.8`: Masuk bulan ketiga, tubuh patin makin besar namun lapisan lumpur kotoran gelap mengendap di dasar kolam dan memicu gelembung amonia keruh.
  2. `01:07.8–01:11.0`: Perakit memasang **pipa dan keran kuras dasar bersaring** di sudut terbawah, lalu memutar kerannya membuka aliran ke tanaman pinggir halaman.
  3. `01:11.0–01:13.8`: Endapan lumpur gelap tersedot keluar lewat keran sementara air bersih mengisi dari atas; lantai dasar kolam kembali jernih.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), pasang keran pipa (`pvc-snap`), semburan kuras lumpur (`water-drain`), kucur air tambah (`water-pour`), klik bersih (`tag-click`).
- **Narration:**
  Masuk bulan ketiga, kotoran menumpuk di dasar dan memicu amonia. Kamu pasang keran kuras dasar buat membuang lumpur tiap minggu. Dasarnya bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan ketiga, kotoran menumpuk di dasar` / `dan memicu amonia.` / `Kamu pasang keran kuras dasar` / `buat membuang lumpur tiap minggu. Dasarnya bersih.`

---

## Scene 9 — Sistem Stabil (`01:13.8–01:21.4`, 19 kata)

- **Shot:** `wide` ke `medium-wide` *lateral track* memperlihatkan seluruh kolam terpal dalam bekerja utuh di halaman yang rimbun.
- **Sub-beats visual:**
  1. `01:13.8–01:17.6`: Satu tampilan utuh memperlihatkan ketujuh peningkatan bekerja serempak: rangka kokoh semeter berair 80 cm, teduh paranet berbintik cahaya, pipa pelimpah 80 cm menahan hujan, gelembung aerator dasar merata, dan keran kuras bawah tertutup rapi.
  2. `01:17.6–01:21.4`: Gerombolan ikan patin perak padat berukuran konsumsi (`~450–500 g`) berenang tenang dan serempak di kolom air dalam yang jernih.
- **SFX:** Geser kamera halus (`cam-whoosh`), gelembung lembut (`water-bubbles`), suasana halaman hidup (`yard-ambience`).
- **Narration:**
  Sekarang, mau panas atau hujan deras, tinggi airnya terjaga, oksigennya merata, dasarnya bersih, dan patin tumbuh besar dengan tenang.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau panas atau hujan deras,` / `tinggi airnya terjaga, oksigennya merata,` / `dasarnya bersih, dan patin tumbuh besar` / `dengan tenang.`

---

## Scene 10 — Panen Jaring Halus & Estimasi Nilai Kotor (`01:21.4–01:33.4`, 26 kata)

- **Shot:** `medium` di samping kolam patin jadi (kolam tetap tampak sebagai penanda lokasi di latar samping, timbangan gantung berpalang kayu & keranjang panen mengisi `>45%` lebar layar).
- **Sub-beats visual:**
  1. `01:21.4–01:24.4`: Bulan kelima; air kolam disurutkan separuh lewat keran dasar, lalu perakit menyerok ikan patin perak besar memakai **jaring waring halus** (aman bagi terpal dari patil) ke keranjang panen dan menggantungnya di timbangan pegas.
  2. `01:24.4–01:26.8`: Jarum timbangan berayun mantap berhenti di `20 kg`; **price tag kertas `400 px`** jatuh (`0,2 dtk`, ayun `0,5 dtk`) dari paku `(600, 594)` di palang timbangan, memunculkan `20 kg` saat kata `"dua puluh kilo"`.
  3. `01:26.8–01:33.4`: Angka `× Rp20.000` muncul saat `"dua puluh ribu"`, disusul chip kuning `#FFD44D` **`≈ Rp400.000`** + catatan `estimasi harga pengepul / Feb 2026` yang bertahan penuh `> 3,0 dtk` di 1x.
- **SFX:** Kuras pelan (`water-drain`), kecipak angkat jaring (`water-splash`), rantai timbangan (`scale-chain`), tag jatuh (`tag-click`), *pop* angka ×3 (`tag-pop`).
- **Narration:**
  Bulan kelima, patinnya diserok jaring halus lalu ditimbang. Kira-kira dua puluh kilo. Di pengepul sekitar dua puluh ribu per kilo, jadi kurang lebih empat ratus ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Bulan kelima, patinnya diserok jaring halus` / `lalu ditimbang. Kira-kira dua puluh kilo.` / `Di pengepul sekitar dua puluh ribu per kilo,` / `jadi kurang lebih empat ratus ribu.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:33.4–01:42.4`, 22 kata)

- **Shot:** `wide pull-out` senja keemasan (OKLCH *golden dusk*, lampu jendela rumah hangat menyala, kunang-kunang beterbangan, 5-plane parallax).
- **Sub-beats visual:**
  1. `01:33.4–01:37.6`: Kamera menarik mundur halus memperlihatkan halaman senja yang asri, kolam terpal patin setinggi satu meter bergelembung tenang di bawah paranet, dan keranjang hasil panen di samping perakit yang tersenyum puas.
  2. `01:37.6–01:42.4`: Saat pertanyaan penutup terucap, frasa berurutan **`bikin di halaman`** mengunci warna kuning `#FFD44D` hingga akhir video, sementara handle `@bikindihalaman.id` muncul lembut (*fade in*) di bawah caption tanpa *end card* tambahan.
- **SFX:** Tarik kamera lebar (`cam-whoosh`), suasana senja halaman & gelembung halus (`yard-ambience`, `water-bubbles`).
- **Narration:**
  Selamat, kamu sudah punya kolam patin dalam sendiri, lengkap dengan kuras dasarnya. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kolam patin dalam` / `sendiri, lengkap dengan kuras dasarnya.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?` *(tiga kata `bikin di halaman` tetap kuning `#FFD44D` sampai akhir)*

---

## Plain Narration Cold-Read Text (251 words)

Kalo kamu dirikan bak terpal pendek, terus kamu isi air dan lepas bibit patin, kamu sudah punya kolam patin. Tapi kena bayangan sedikit, patinnya panik menabrak dinding.

Patin mudah kaget, sedangkan air dangkal sempit buat menyelam. Kamu tinggikan rangka semeter dan isi air delapan puluh senti. Patinnya tenang di dasar.

Pas tengah hari, terik matahari memanaskan air bikin patin gelisah di pojok. Kamu bentangkan atap paranet di atasnya. Kolamnya teduh, suhunya stabil.

Seminggu jalan, dasar kolam keruh berbau amis karena pakan tenggelam membusuk. Kamu ganti pakai pelet apung secukupnya. Pakannya langsung habis disambar bersih.

Malam harinya, patin mengumpul megap-megap di atas karena oksigen dasar menipis. Kamu turunkan batu aerator ke dasar. Oksigen berputar, patin kembali menyelam.

Begitu hujan deras turun, air naik cepat mendekati bibir terpal. Kamu pasang pipa pelimpah berkasa di batas delapan puluh senti. Tinggi airnya aman.

Sehabis hujan itu, patin mogok makan karena air kolam berubah asam. Kamu siramkan larutan kapur dolomit tipis merata. Airnya netral, patin lahap lagi.

Masuk bulan ketiga, kotoran menumpuk di dasar dan memicu amonia. Kamu pasang keran kuras dasar buat membuang lumpur tiap minggu. Dasarnya bersih.

Sekarang, mau panas atau hujan deras, tinggi airnya terjaga, oksigennya merata, dasarnya bersih, dan patin tumbuh besar dengan tenang.

Bulan kelima, patinnya diserok jaring halus lalu ditimbang. Kira-kira dua puluh kilo. Di pengepul sekitar dua puluh ribu per kilo, jadi kurang lebih empat ratus ribu.

Selamat, kamu sudah punya kolam patin dalam sendiri, lengkap dengan kuras dasarnya. Habis ini, apa lagi yang mau kamu bikin di halaman?
