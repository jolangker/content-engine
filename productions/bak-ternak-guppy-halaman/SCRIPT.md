# Bikin Bak Ternak Ikan Guppy di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Hatchery and stock* (backyard *Poecilia reticulata* livebearer breeding & fry-nursery rack)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara rak bak ternak ikan guppy di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **257 kata lisan** (`26 + 23 + 23 + 23 + 24 + 23 + 23 + 24 + 17 + 26 + 25`; kalimat pertama 19 kata, `"Tapi"` hanya muncul 1× di hook). Estimasi 1× **`~100,0 dtk narasi / ~103,5 dtk film`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1×; **`~82,8 dtk`** pada ekspor `1,25×` / 30 fps). Semua timestamp di bawah bersifat estimasi pra-sintesis dan akan dikunci persis terhadap `audio_meta.json` sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan hitung & estimasi panen perdana + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.
- **Catatan visualisasi:** Pertumbuhan burayak hingga siap sortir (bulan ke-2) dan panen perdana (bulan ke-3) dikompresi waktu secara ilustratif agar hubungan sebab-akibat tiap komponen rak terbaca jelas.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Bak ternak guppy** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman kosong dengan papan alas kayu dan satu bak plastik kosong bersama kantong trio guppy awal.
  - Belahan kanan (`HASIL`): rak 3 bak ternak guppy 2.5D lengkap di bawah atap paranet berbintik cahaya, keranjang jaring pemisah & rumpun rafia, filter spons bergelembung, luapan kasa halus, ember endapan samping, tutup kasa nyamuk, dan guppy ekor warna-warni sehat, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **SATU BAK KOSONG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 20 PASANG GUPPY!**
- **Price tag (Adegan 10 — Hitung Panen Perdana 20 Pasang):** Tag kertas `400 px` tergantung tali pada paku tiang rak di sebelah meja hitung kantong panen (terjangkar di *world space* via `v6WorldToScreen`):
  - Baris 1 (`38 px`): `20 pasang × Rp10.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp200.000`
  - Catatan (`28 px`, 2 baris): `estimasi pengepul hias` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi rak bak ternak jadi.

---

## Scene 1 — Bangun Awal Prematur & Burayak Dimakan Induk (`00:00.0–00:10.4`, 26 kata)

- **Shot:** `wide` sudut halaman kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang, tanah terakota); *push-in* halus ke dalam bak saat burayak lahir dan dikejar induk.
- **Sub-beats visual:**
  1. `00:00.0–00:03.4` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi dua papan alas kayu, satu bak plastik persegi kosong, dan ember air; perakit 2-bone IK langsung menata bak plastik di atas papan alas.
  2. `00:03.4–00:07.2`: Perakit menuang air jernih ke dalam bak cutaway 3-lapis lalu melepas trio guppy (1 jantan ekor kipas cerah + 2 betina perut membulat) yang mulai berenang.
  3. `00:07.2–00:10.4`: Beberapa hari berselang; burayak-burayak kecil transparan lahir di sudut bak, dan guppy dewasa langsung berbalik mengejar burayak tersebut.
- **SFX:** Letak bak di papan (`wood-stake`, `pvc-snap`), tuang air (`water-pour`), kecipak lepas ikan (`water-splash`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu tata bak plastik di halaman, kemudian kamu isi air dan trio guppy, kamu sudah punya bak guppy. Tapi begitu melahirkan, burayaknya langsung dimakan induknya.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu tata bak plastik di halaman,` / `kemudian kamu isi air dan trio guppy,` / `kamu sudah punya bak guppy.` / `Tapi begitu melahirkan, burayaknya langsung dimakan induknya.`

---

## Scene 2 — Ronde 1: Kanibalisme Burayak → Keranjang Jaring & Rumpun Tali Rafia (`00:10.4–00:19.6`, 23 kata)

- **Shot:** `macro cutaway` penampang 3-lapis penuh isi bak plastik (`75%` lebar layar) menampilkan mekanisme lolos burayak lewat celah keranjang.
- **Sub-beats visual:**
  1. `00:10.4–00:13.2`: Indukan guppy mengejar burayak mungil di air polos tanpa sekat pelindung.
  2. `00:13.2–00:16.8`: Tangan perakit 2-bone IK menurunkan **keranjang jaring berlubang** di bagian atas bak untuk membatasi indukan, serta meletakkan **rumpun tali rafia tersisir** melambai di dasar bak.
  3. `00:16.8–00:19.6`: Burayak baru lahir meluncur lolos melewati lubang jaring ke dalam rimbunan helai rafia di bawah, sementara indukan tertahan aman di dalam keranjang.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), kecipak cepat (`water-splash`), pasang keranjang jaring (`fabric-net`, `pvc-snap`), klik aman (`tag-click`).
- **Narration:**
  Guppy nggak mengenali anaknya sendiri. Kamu pasang keranjang jaring buat induknya dan rumpun tali rafia di bawah. Burayak lolos ke bawah, aman terpisah.
- **Captions (`46 px`, maks 2 baris):**
  `Guppy nggak mengenali anaknya sendiri.` / `Kamu pasang keranjang jaring buat induknya` / `dan rumpun tali rafia di bawah.` / `Burayak lolos ke bawah, aman terpisah.`

---

## Scene 3 — Ronde 2: Terik Siang Panaskan Bak Dangkal → Rangka Kayu & Atap Paranet (`00:19.6–00:28.6`, 23 kata)

- **Shot:** `medium-wide` sudut halaman di terik tengah hari (langit silau OKLCH, garis kilau panas turun langsung ke permukaan bak dangkal).
- **Sub-beats visual:**
  1. `00:19.6–00:22.6`: Matahari terik menyengat langsung ke bak plastik dangkal; warna air menghangat bergetar silau, membuat guppy dan burayak tampak stres mendekati permukaan.
  2. `00:22.6–00:25.8`: Perakit menancapkan **rangka tiang kayu** mengelilingi alas bak lalu membentangkan **atap jaring paranet** di atasnya.
  3. `00:25.8–00:28.6`: Sinar berbintik teduh (*dappled light*) menyapu bak; warna air kembali sejuk biru-toska dan ikan berenang tenang di tengah kolom air.
- **SFX:** Geser kamera (`cam-whoosh`), tancap tiang rangka (`wood-stake` ×2), bentang paranet (`fabric-net`), klik sejuk (`tag-click`).
- **Narration:**
  Pas tengah hari, bak plastik dangkal cepat panas bikin ikan stres. Kamu bangun rangka kayu dan bentangkan paranet di atasnya. Suhu air kembali sejuk.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, bak plastik dangkal cepat panas` / `bikin ikan stres.` / `Kamu bangun rangka kayu dan bentangkan paranet` / `di atasnya. Suhu air kembali sejuk.`

---

## Scene 4 — Ronde 3: Hujan Deras Meluapkan Burayak → Lubang Luapan Berkasa Halus (`00:28.6–00:37.6`, 23 kata)

- **Shot:** `medium` fokus dinding samping kanan bak saat hujan deras miring (*lateral track* mengikuti aliran keluar ke petak tanah samping; atap paranet & keranjang dalam tetap terbaca).
- **Sub-beats visual:**
  1. `00:28.6–00:31.6`: Langit bergeser gelap OKLCH dan hujan deras mengguyur halaman; air di dalam bak naik cepat meluap melewati bibir bersama beberapa burayak kecil.
  2. `00:31.6–00:34.8`: Tangan perakit memasang **lubang pipa luapan pendek berlapis kasa halus** tepat di bawah bibir kanan bak.
  3. `00:34.8–00:37.6`: Air hujan berlebih mengalir lancar keluar lewat pipa luapan ke tanah samping, sementara burayak mungil tertahan aman di depan kasa halus.
- **SFX:** Derai hujan halaman (`rain-shower`), kecipak luapan (`water-splash`), pasang lubang pipa kasa (`pvc-snap`, `fabric-net`), aliran luapan (`water-drain`).
- **Narration:**
  Begitu hujan deras turun, air naik cepat dan burayak ikut meluap keluar. Kamu bikin lubang luapan berlapis kasa halus di bibir bak. Burayak tertahan.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air naik cepat` / `dan burayak ikut meluap keluar.` / `Kamu bikin lubang luapan berlapis kasa halus` / `di bibir bak. Burayak tertahan.`

---

## Scene 5 — Ronde 4: Air Tenang Keruh Tanpa Sedot Burayak → Filter Spons Aerator (`00:37.6–00:46.8`, 24 kata)

- **Shot:** `macro cutaway` penampang 3-lapis kolom air bak (`76%` lebar layar) menampilkan gelembung lembut dan pembersihan biologis spons.
- **Sub-beats visual:**
  1. `00:37.6–00:40.8`: Seminggu jalan; air tenang mulai keruh kehijauan, dengan kilasan perbandingan arus isap kuat yang berbahaya bagi burayak mungil.
  2. `00:40.8–00:44.0`: Tangan perakit menurunkan **filter spons silinder berpori** tersambung selang aerator ke sudut kiri dasar bak.
  3. `00:44.0–00:46.8`: Tirai gelembung lembut naik di tengah tabung spons menggerakkan sirkulasi halus tanpa menyedot burayak; air kembali bening berkilau.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), pasang selang & spons (`pvc-snap`), gelembung aerator lembut (`water-bubbles`), klik segar (`tag-click`).
- **Narration:**
  Seminggu jalan, air tenang mulai keruh, sedangkan pompa biasa bisa menyedot burayak. Kamu pasang filter spons bertenaga aerator. Arusnya lembut, air bening, oksigen pun lancar.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, air tenang mulai keruh,` / `sedangkan pompa biasa bisa menyedot burayak.` / `Kamu pasang filter spons bertenaga aerator.` / `Arusnya lembut, air bening, oksigen pun lancar.`

---

## Scene 6 — Ronde 5: Endapan Sisa Pakan & Air Endapan → Sifon Selang Kecil & Ember Endapan (`00:46.8–00:55.8`, 23 kata)

- **Shot:** `medium` penampang dasar bak + **ember tandon endapan** di sebelah kiri alas (*pan* pendek mengikuti aliran sedot & tuang air endapan).
- **Sub-beats visual:**
  1. `00:46.8–00:49.8`: Lama-lama, lapisan endapan sisa pakan halus kecokelatan menumpuk di dasar bak dan beberapa burayak terlihat menguncupkan sirip ekornya.
  2. `00:49.8–00:53.0`: Tangan perakit menyedot endapan dasar secara perlahan memakai **selang kecil ujung berkasa** (menjaga burayak tidak tersedot), lalu menuang air bersih pengganti dari **ember endapan semalam** di samping bak.
  3. `00:53.0–00:55.8`: Dasar bak kembali bersih, air segar jernih, dan sirip ekor burayak mekar mengibas lincah lagi.
- **SFX:** Tabur sisa pakan (`pellet-scatter`), sedot sifon halus (`water-drain`), tuang air endapan (`water-pour`), klik segar (`tag-click`).
- **Narration:**
  Lama-lama, sisa pakan mengendap bikin sirip burayak menguncup. Kamu sedot pakai selang kecil berkasa, lalu isi air endapan semalam. Siripnya mekar lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Lama-lama, sisa pakan mengendap` / `bikin sirip burayak menguncup.` / `Kamu sedot pakai selang kecil berkasa,` / `lalu isi air endapan semalam. Siripnya mekar lagi.`

---

## Scene 7 — Ronde 6: Capung & Cicak Mengincar Permukaan → Tutup Bingkai Kasa Nyamuk (`00:55.8–01:04.8`, 23 kata)

- **Shot:** `medium-wide` sudut bak pada suasana sore menjelang magrib OKLCH (langit jingga-biru, fokus ke mulut atas bak di bawah atap paranet).
- **Sub-beats visual:**
  1. `00:55.8–00:58.8`: Sore hari; seekor capung menyambar menyentuhkan ekor ke permukaan air terbuka sementara siluet cicak merayap di bibir bak mengincar burayak.
  2. `00:58.8–01:02.0`: Perakit menurunkan **tutup bingkai kayu berkasa nyamuk rapat** menutupi seluruh permukaan atas bak (dengan celah rapi untuk selang aerator).
  3. `01:02.0–01:04.8`: Capung dan cicak kembali mendekat, terhalang rapat oleh kasa nyamuk lalu pergi menjauh; burayak di bawah berenang tenang.
- **SFX:** *Whoosh* transisi sore (`cam-whoosh`), kecipak kaget (`water-splash`), pasang bingkai kasa (`wood-stake`, `fabric-net`), klik kunci (`tag-click`).
- **Narration:**
  Suatu sore, capung bertelur di air dan cicak mengincar tepi bak. Kamu pasang tutup bingkai kasa nyamuk rapat di atasnya. Pemangsa tak bisa masuk.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu sore, capung bertelur di air` / `dan cicak mengincar tepi bak.` / `Kamu pasang tutup bingkai kasa nyamuk rapat` / `di atasnya. Pemangsa tak bisa masuk.`

---

## Scene 8 — Ronde 7: Bulan Kedua Jantan Kejar Betina → Rak Dua Bak Sortir Jantan-Betina (`01:04.8–01:14.0`, 24 kata)

- **Shot:** `wide` ekspansi rak kayu di sudut halaman (*lateral pull* memperlihatkan satu bak berkembang menjadi rak 3 bak tersusun rapi di bawah atap paranet).
- **Sub-beats visual:**
  1. `01:04.8–01:07.8`: Masuk bulan kedua; guppy remaja sudah memunculkan warna jantan cerah, dan jantan muda terus mengejar betina hingga tepi sirip ekor terlihat sedikit sobek.
  2. `01:07.8–01:11.2`: Perakit menambah **dua bak sortir** (bak jantan & bak betina lengkap dengan selang aerasi spons dan tutup kasa) pada rak kayu, lalu menyerok halus memakai seser memisahkan jantan ekor kipas cerah ke bak tengah dan betina ke bak kanan.
  3. `01:11.2–01:14.0`: Di bak terpisah yang tenang, sirip ekor guppy jantan tumbuh lebar utuh berkilau warna-warni sementara betina tumbuh sehat tanpa stres.
- **SFX:** Pasang papan rak & bak (`wood-stake`, `pvc-snap` ×2), serok pindah ikan (`water-splash`), klik mantap (`tag-click`), *whoosh* pull (`cam-whoosh`).
- **Narration:**
  Masuk bulan kedua, jantan muda mengejar betina sampai ekornya sobek. Kamu tambah dua bak sortir di rak, pisahkan jantan betina. Ekornya tumbuh lebar rapi.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, jantan muda mengejar betina` / `sampai ekornya sobek.` / `Kamu tambah dua bak sortir di rak,` / `pisahkan jantan betina. Ekornya tumbuh lebar rapi.`

---

## Scene 9 — Sistem Stabil (`01:14.0–01:21.2`, 17 kata)

- **Shot:** `wide` menyeluruh sudut halaman menampilkan seluruh rak 3 bak ternak guppy jadi dengan semua 7 perbaikan tetap terbaca utuh (atap paranet teduh, keranjang jaring & rafia di bak induk, luapan berkasa, filter spons bergelembung, ember endapan samping, tutup bingkai kasa nyamuk, dan dua bak sortir jantan-betina).
- **Sub-beats visual:**
  1. `01:14.0–01:17.6`: Hujan rintik singkat lalu cerah berbintik cahaya (*dappled light*); air berlebih keluar rapi lewat luapan berkasa, gelembung filter spons stabil, kasa atas tertutup rapat.
  2. `01:17.6–01:21.2`: Di bak induk burayak aman di rumpun rafia, sedangkan di bak sortir jantan dan betina dewasa berenang sehat dengan ekor cerah mengembang.
- **SFX:** Hujan singkat lalu reda (`rain-shower`), suasana halaman segar (`yard-ambience`), gelembung spons lembut (`water-bubbles`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, air tetap sejuk bening, hujan aman mengalir, burayak terlindung, dan guppy jantan betina tumbuh sehat rapi.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, air tetap sejuk bening,` / `hujan aman mengalir, burayak terlindung,` / `dan guppy jantan betina tumbuh sehat rapi.`

---

## Scene 10 — Panen Perdana 3 Bulan & Estimasi Harga (`01:21.2–01:33.2`, 26 kata)

- **Shot:** `medium` interaksi serok & bungkus kantong panen di meja sisi kanan rak ternak jadi (`>= 45%` lebar layar; rak 3 bak guppy jadi tetap menjadi *landmark* jelas di kiri-belakang; kamera berhenti stabil setelah *settle* agar tag harga terkunci presisi di pakunya).
- **Sub-beats visual:**
  1. `01:21.2–01:25.2`: Tiga bulan berlalu (daun pisang makin rimbun); perakit menyerok dan menghitung guppy remaja warna-warni ke dalam dua kantong plastik oksigen bening di meja hitung (**20 pasang** siap kirim ke pengepul ikan hias).
  2. `01:25.2–01:29.2`: Pada kata `"dua puluh"`, tag kertas `400 px` terjatuh berayun pada paku palang rak (`world space` terkunci via `v6WorldToScreen`, `0,2 dtk` jatuh + `0,5 dtk` ayun), memunculkan **`20 pasang`** lalu **`× Rp10.000`** tepat pada kata harganya.
  3. `01:29.2–01:33.2`: Chip kuning **`≈ Rp200.000`** muncul menonjol diikuti catatan `estimasi pengepul hias / Des 2026`, bertahan terbaca minimal `3,2 dtk` di 1×.
- **SFX:** Kecipak serok halus (`water-splash`), ikat kantong plastik (`tarp-rustle`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`).
- **Narration:**
  Tiga bulan kemudian, kamu hitung panen pertama, sekitar dua puluh pasang. Di pengepul ikan hias sekitar sepuluh ribu per pasang, jadi kurang lebih dua ratus ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Tiga bulan kemudian, kamu hitung panen pertama,` / `sekitar dua puluh pasang.` / `Di pengepul ikan hias sekitar sepuluh ribu per pasang,` / `jadi kurang lebih dua ratus ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:33.2–01:42.5`, 25 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, seluruh rak 3 bak ternak guppy, ember endapan, dan dua kantong hasil panen terlihat utuh).
- **Sub-beats visual:**
  1. `01:33.2–01:38.0`: Kamera mundur halus (*pull-out*) memperlihatkan sudut halaman senja dengan rak ternak guppy lengkap yang bekerja tenang dan dua kantong panen di meja sisi kanan.
  2. `01:38.0–01:42.5`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan (*fade in*) di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`), gelembung spons lembut (`water-bubbles`).
- **Narration:**
  Selamat, kamu sudah punya rak ternak guppy sendiri, lengkap dengan filter spons dan bak sortir. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya rak ternak guppy sendiri,` / `lengkap dengan filter spons dan bak sortir.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?`
