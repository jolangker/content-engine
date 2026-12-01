# Bikin Inkubator Telur Puyuh Otomatis dari Boks Styrofoam

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 11 — Editorial v10 / Visual v5)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara inkubator telur puyuh di satu meja/sudut teras halaman rumah yang sama.
- **Affiliate boundaries:** Mode afiliasi Shopee *product-first* aktif di `EPISODE.md` (1 produk hero: `Thermostat Digital STC-1000 220V`); **narasi dan visual 100% editorial** (tanpa nama toko/merek, tanpa harga beli produk, tanpa CTA tautan di dalam video). Bentuk fisik unit termostat dan probe sensor digambarkan akurat sesuai `visual_notes`.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka Visual v5 board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **249 kata lisan** (`25 + 23 + 19 + 21 + 18 + 21 + 20 + 20 + 20 + 18 + 23 + 21`). Pada laju empiris Pribs (`2,66 kata/dtk`, `episode_qa.py --budget`): prediksi narasi mentah **`93,6 dtk`**, prediksi film 1x **`~100,0–103,5 dtk`** (tepat di tengah jendela kontrak `90,0–112,5 dtk` di 1x; **`~80,0–82,8 dtk`** pada ekspor `1,25x` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 19 kejadian utama (1 hook bangun awal + 8 ronde masalah–perbaikan [16 kejadian] + 1 uji sistem stabil hari ke-17 + 1 adegan hitung & estimasi panen DOQ + penutup lebar & *end card*).

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,0 dtk pada Adegan 1, `76 px` DM Sans 900 di atas *scrim* atas lembut):**
  - Baris 1: **Inkubator puyuh** (`Inkubator` putih hangat `#FFF9E8`, **puyuh** kuning `#FFD44D`)
  - Baris 2: **dari boks bekas** (putih hangat `#FFF9E8`)
- **Thumbnail & End Card (`0,625 dtk` di 1x / `0,5 dtk` di 1,25x):** Panel gelap (`#281D18E6`) di atas tampak lebar inkubator boks styrofoam lengkap bertermostat digital merah (`37.8°C`), kipas sirkulasi, nampan air, jendela intip, dan puluhan anakan puyuh menetas di sudut halaman (judul dan unit inkubator berada di dalam area aman `1080 × 1080` tengah, `y 420–1500`) dengan judul 2 baris `104 px` DM Sans 900:
  - Baris 1: **Inkubator puyuh** (`Inkubator` putih hangat `#FFF9E8`, **puyuh** kuning `#FFD44D`)
  - Baris 2: **dari boks bekas** (putih hangat `#FFF9E8`)
- **Price tag (Adegan 11 — Hitung Panen Perdana 40 Ekor DOQ):** Tag kertas `400 px` tergantung tali pada paku palang samping keranjang hitung anak puyuh di sebelah inkubator jadi (terjangkar di *world space* di area langit bersih):
  - Baris 1 (`38 px`): `40 ekor × Rp2.500`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp100.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga peternak` / `Nov 2026`
- **Closing signature (akhir Adegan 12):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi inkubator jadi.

---

## Scene 1 — Bangun Awal Prematur & Boks Kepanasan (`00:00–00:10.0`, 25 kata)

- **Shot:** `wide` meja kayu di sudut teras/halaman rumah berlatar 4-lapis 2.5D (rumah tetangga, pagar kayu, daun pisang bergoyang); *push-in* cepat ke boks saat suhu melonjak merah.
- **Sub-beats visual:**
  1. `00:00–00:03.2` (`Frame 0` + gerak `0,20 dtk`): Meja kayu halaman dengan boks styrofoam bekas buah kosong terbuka, kabel bohlam pijar kuning 5 W, dan baki 50 telur puyuh berbintik; tangan perakit langsung memasang fitting bohlam pijar di langit-langit boks.
  2. `00:03.2–00:07.0`: Tangan menata 50 butir telur puyuh berbintik rapi di dasar boks, lalu menutup sebagian tutup styrofoam dan menyalakan bohlam pijar kuning hangat.
  3. `00:07.0–00:10.0`: Cahaya bergeser dua jam kemudian; kamera *push-in* ke irisan boks yang membara merah oranye dengan gelombang panas (*heat shimmer*) menyengat dan termometer kaca melonjak melewati 42 °C.
- **SFX:** Klik pasang fitting lampu (`pvc-snap`), letak baki telur (`wood-stake`), *whoosh* push-in panas (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu pasang bohlam di boks styrofoam bekas, kemudian kamu tata lima puluh telur puyuh, kamu sudah punya inkubator. Tapi dua jam jalan, dalamnya kepanasan.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu pasang bohlam di boks styrofoam bekas,` / `kemudian kamu tata lima puluh telur puyuh,` / `kamu sudah punya inkubator.` / `Tapi dua jam jalan, dalamnya kepanasan.`

---

## Scene 2 — Ronde 1: Bohlam Menyala Terus → Termostat Digital Otomatis & Probe Sensor (`00:10.0–00:19.0`, 23 kata)

- **Shot:** `close cutaway` dinding samping boks styrofoam dan ruang dalam boks tepat di samping bohlam dan barisan telur.
- **Sub-beats visual:**
  1. `00:10.0–00:13.0`: Irisan dekat memperlihatkan bohlam pijar menyala terus-menerus tanpa henti, membuat gelombang panas oranye menyengat telur-telur di bawahnya (`42.1°C`).
  2. `00:13.0–00:16.2`: Tangan perakit melubangi dinding samping boks, menyelipkan modul **termostat digital otomatis** (bodi abu-abu gelap dengan klip pengunci oranye-merah di samping, layar LED merah, 4 tombol kanan, label diagram wiring putih di atas) hingga terpasang rapi, lalu menggantung kabel hitam berujung kapsul probe logam perak tepat setinggi telur.
  3. `00:16.2–00:19.0`: Layar LED merah mencapai `38.0°C`, titik indikator `Heat` padam disertai klik relay dan bohlam langsung mati otomatis; saat turun ke `37.5°C`, titik `Heat` menyala lagi dan bohlam hidup hangat stabil.
- **SFX:** Klik pasang klip termostat (`pvc-snap`), klik relay otomatis mati-nyala (`tag-click`), *whoosh* geser kamera (`cam-whoosh`).
- **Narration:**
  Bohlam menyala terus bikin suhu tembus empat puluh derajat. Kamu pasang termostat digital otomatis di boks, sensornya setinggi telur. Lampu nyala mati sendiri.
- **Captions (`46 px`, maks 2 baris):**
  `Bohlam menyala terus bikin suhu` / `tembus empat puluh derajat.` / `Kamu pasang termostat digital otomatis di boks,` / `sensornya setinggi telur. Lampu nyala mati sendiri.`

---

## Scene 3 — Ronde 2: Panas Menumpuk di Tengah → Kipas Sirkulasi Kecil (`00:19.0–00:26.5`, 19 kata)

- **Shot:** `medium` penampang penuh ruang dalam boks styrofoam (termostat di dinding kiri tetap terbaca dengan layar `37.8°C`).
- **Sub-beats visual:**
  1. `00:19.0–00:22.0`: Gradien warna panas memperlihatkan zona tengah tepat di bawah bohlam menyala oranye terik, sedangkan telur-telur di sudut kiri dan kanan boks masih kebiruan dingin.
  2. `00:22.0–00:24.5`: Tangan perakit memasang kipas kecil hitam di sudut dalam boks dengan arah hembusan miring ke dinding atas (bukan langsung menembak telur).
  3. `00:24.5–00:26.5`: Baling-baling kipas berputar halus menggerakkan garis aliran udara melingkar lembut; warna hangat kuning-oranye merata ke seluruh sudut boks.
- **SFX:** Klik pasang dudukan kipas (`pvc-snap`), hembusan lembut sirkulasi (`cam-whoosh`), klik uji stabil (`tag-click`).
- **Narration:**
  Masalahnya, panas menumpuk di tengah bikin sudut boks dingin. Kamu pasang kipas kecil menghadap dinding atas. Panas menyebar rata.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya, panas menumpuk di tengah` / `bikin sudut boks dingin.` / `Kamu pasang kipas kecil menghadap dinding atas.` / `Panas menyebar rata.`

---

## Scene 4 — Ronde 3: Embrio Menempel di Cangkang → Rak Geser & Putar Telur 3× Sehari (`00:26.5–00:34.5`, 21 kata)

- **Shot:** `close cutaway` tampilan dekat barisan telur puyuh di dalam boks dengan satu irisan telur skematis tipis di tengah.
- **Sub-beats visual:**
  1. `00:26.5–00:29.5`: Hari kedua; pada telur yang diam tak bergerak, irisan skematis memperlihatkan kuning telur dan bintik embrio mengapung naik mendekat menempel ke selaput dinding cangkang atas.
  2. `00:29.5–00:32.2`: Tangan perakit menempatkan rak kasa geser bertuas tarik di atas dasar boks, memberi tanda pensil tipis di sisi telur, lalu menggeser tuas sehingga semua telur bergulir berbalik rapi (simbol putaran 3× sehari).
  3. `00:32.2–00:34.5`: Irisan skematis memperlihatkan embrio kembali mengapung aman di pusat telur dengan serabut pembuluh awal yang sehat.
- **SFX:** Gesek pasang rak kasa (`wood-stake`), gulir halus rak telur (`pellet-scatter`), *whoosh* fokus (`cam-whoosh`).
- **Narration:**
  Hari kedua, embrio bisa menempel di cangkang kalau telur diam. Kamu pasang rak geser, balik telur tiga kali sehari. Embrio aman.
- **Captions (`46 px`, maks 2 baris):**
  `Hari kedua, embrio bisa menempel` / `di cangkang kalau telur diam.` / `Kamu pasang rak geser, balik telur` / `tiga kali sehari. Embrio aman.`

---

## Scene 5 — Ronde 4: Udara Hangat Terlalu Kering → Nampan Air di Dasar Boks (`00:34.5–00:42.0`, 18 kata)

- **Shot:** `medium` penampang bawah boks di bawah rak telur (termostat di dinding kiri dan kipas di kanan atas tetap terlihat).
- **Sub-beats visual:**
  1. `00:34.5–00:37.2`: Hari kelima; udara di dalam boks tampak kering berdebu hangat dan kantung udara di ujung tumpul telur membesar terlalu cepat karena penguapan berlebih (`32% RH`).
  2. `00:37.2–00:39.8`: Tangan perakit menyelipkan nampan air dangkal di lantai styrofoam tepat di bawah rak geser telur, lalu menuangkan air bersih secukupnya.
  3. `00:39.8–00:42.0`: Uap air lembut naik merata melewati celah rak bersama putaran kipas; indikator kelembapan stabil di angka nyaman (`55% RH`).
- **SFX:** Tuang air ke nampan (`water-pour`), letak nampan (`pvc-snap`), klik indikator stabil (`tag-click`).
- **Narration:**
  Hari kelima, udara kering bikin cairan telur cepat menyusut. Kamu taruh nampan air di dasar boks. Kelembapannya terjaga.
- **Captions (`46 px`, maks 2 baris):**
  `Hari kelima, udara kering bikin` / `cairan telur cepat menyusut.` / `Kamu taruh nampan air di dasar boks.` / `Kelembapannya terjaga.`

---

## Scene 6 — Ronde 5: Telur Kosong Mulai Busuk → Teropong Senter Hari ke-7 (`00:42.0–00:50.0`, 21 kata)

- **Shot:** `close cutaway` ruangan temaram malam di meja halaman (jendela rumah tetangga menyala hangat di latar, kunang-kunang halus) dengan sorot cahaya senter ke telur.
- **Sub-beats visual:**
  1. `00:42.0–00:44.8`: Masuk hari ketujuh malam; beberapa butir telur di sudut rak mulai berwarna kusam dengan kepulan bau tipis karena kosong tak terbuahi di suhu hangat.
  2. `00:44.8–00:47.8`: Tangan perakit menyorot telur satu per satu memakai senter kecil: telur sehat berpendar jingga hangat dengan bayangan embrio dan serabut halus, sedangkan telur kosong berpendar bening terang lalu langsung diangkat keluar.
  3. `00:47.8–00:50.0`: Rak telur kembali bersih hanya berisi telur-telur fertil yang sehat; kepulan bau hilang total.
- **SFX:** Klik nyala senter (`tag-click`), angkat telur kosong (`pellet-scatter`), suasana malam halaman (`yard-ambience`).
- **Narration:**
  Masuk hari ketujuh, telur kosong bisa busuk mencemari boks. Kamu teropong pakai senter di gelap, pisahkan yang bening. Sisa embrio sehat.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk hari ketujuh, telur kosong bisa busuk` / `mencemari boks.` / `Kamu teropong pakai senter di gelap,` / `pisahkan yang bening. Sisa embrio sehat.`

---

## Scene 7 — Ronde 6: Boks Tertutup Rapat Cepat Pengap → Lubang Ventilasi Bawah & Atas (`00:50.0–00:58.0`, 20 kata)

- **Shot:** `medium-wide` tampak samping luar-dalam boks styrofoam lengkap (termostat merah `37.8°C`, kipas, rak telur, nampan air semuanya terbaca).
- **Sub-beats visual:**
  1. `00:50.0–00:52.8`: Masuk minggu kedua; embrio di dalam telur makin besar dan kabut udara pengap keabu-abuan (`CO₂`) mengumpul di dalam boks styrofoam yang tertutup rapat tanpa celah udara.
  2. `00:52.8–00:55.5`: Tangan perakit menusuk beberapa lubang ventilasi kecil rapi berjarak di sisi dinding bawah (jalur masuk udara segar) dan di sudut tutup atas (jalur keluar udara pengap).
  3. `00:55.5–00:58.0`: Panah halus aliran udara segar masuk dari bawah, membawa oksigen ke rak telur, dan membuang udara pengap lewat lubang atas sambil layar termostat tetap tenang di `37.8°C`.
- **SFX:** Tusuk lubang styrofoam (`wood-stake`), embusan aliran udara segar (`cam-whoosh`), klik termostat stabil (`tag-click`).
- **Narration:**
  Masuk minggu kedua, embrio membesar bikin boks tertutup cepat pengap. Kamu buat lubang ventilasi bawah dan atas. Oksigen mengalir lancar.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk minggu kedua, embrio membesar bikin` / `boks tertutup cepat pengap.` / `Kamu buat lubang ventilasi bawah dan atas.` / `Oksigen mengalir lancar.`

---

## Scene 8 — Ronde 7: Cangkang Kering di Hari ke-15 → Hentikan Pembalikan & Spons Basah (`00:58.0–01:06.0`, 20 kata)

- **Shot:** `close cutaway` bagian nampan air dasar dan deretan telur yang mulai bergetar tipis di rak.
- **Sub-beats visual:**
  1. `00:58.0–01:00.8`: Hari kelima belas (tiga hari jelang menetas); selaput dalam telur tampak kering mengetat sementara paruh kecil di dalam telur mulai mengetuk cangkang yang keras.
  2. `01:00.8–01:03.5`: Tangan perakit melepaskan tuas pembalik agar telur diam tenang pada fase *lockdown*, lalu menaruh spons basah di dalam nampan air dasar untuk memperluas permukaan penguapan.
  3. `01:03.5–01:06.0`: Kabut kelembapan lembut naik merata (`70% RH`), melunakkan permukaan cangkang sehingga retakan kecil pertama mulai muncul bersih.
- **SFX:** Lepas tuas rak (`pvc-snap`), letak spons basah (`water-splash`), aliran uap halus (`water-pour`).
- **Narration:**
  Hari kelima belas, cangkang kering bikin anakan susah keluar. Kamu hentikan pembalikan dan tambah spons basah. Kelembapan naik, cangkang melunak.
- **Captions (`46 px`, maks 2 baris):**
  `Hari kelima belas, cangkang kering bikin` / `anakan susah keluar.` / `Kamu hentikan pembalikan dan tambah` / `spons basah. Kelembapan naik, cangkang melunak.`

---

## Scene 9 — Ronde 8: Alas Licin Bikin Kaki Mengangkang → Kasa Bertekstur Rapat (`01:06.0–01:14.0`, 20 kata)

- **Shot:** `close cutaway` permukaan rak tetas tepat di ketinggian telur yang mulai retak dan anak puyuh pertama yang baru keluar.
- **Sub-beats visual:**
  1. `01:06.0–01:08.8`: Giliran telur pertama retak menetas, cakar kecil anak puyuh yang baru berdiri langsung terpeleset ke samping di permukaan rak licin (*splay leg*).
  2. `01:08.8–01:11.5`: Tangan perakit segera menghamparkan alas kasa jaring halus bertekstur rapat di seluruh permukaan rak tetas sebelum menutup kembali boks.
  3. `01:11.5–01:14.0`: Cakar anak puyuh langsung mencengkeram tekstur kasa dengan mantap dan berdiri tegak kokoh melangkah lincah.
- **SFX:** Hamparkan alas kasa (`fabric-net`), ketuk halus posisi rak (`pvc-snap`), *whoosh* fokus (`cam-whoosh`).
- **Narration:**
  Giliran telur retak, alas licin bikin kaki anakan mengangkang. Kamu lapisi rak tetas dengan kasa bertekstur rapat. Kakinya berdiri kokoh.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran telur retak, alas licin bikin` / `kaki anakan mengangkang.` / `Kamu lapisi rak tetas dengan kasa` / `bertekstur rapat. Kakinya berdiri kokoh.`

---

## Scene 10 — Sistem Stabil: Hari ke-17 Puluhan Telur Serentak Menetas (`01:14.0–01:21.5`, 18 kata)

- **Shot:** `medium` penampang penuh inkubator boks styrofoam jadi — seluruh fitur terlihat bekerja serempak (termostat `37.8°C` di dinding kiri dengan probe di dalam, kipas berputar, lubang ventilasi, nampan + spons basah, alas kasa anti-selip).
- **Sub-beats visual:**
  1. `01:14.0–01:17.2`: Hari ketujuh belas pagi cerah; layar LED merah termostat tenang stabil di `37.8°C`, uap lembap lembut dan aliran oksigen ventilasi bekerja seimbang tanpa perlu dibuka-buka.
  2. `01:17.2–01:21.5`: Puluhan cangkang telur puyuh serentak retak terbuka dan anak-anak puyuh berbulu cokelat-kuning belang mungil bermunculan berdiri lincah di atas kasa bertekstur.
- **SFX:** Klik halus termostat stabil (`tag-click`), gemericik retak halus & gerak lincah (`pellet-scatter`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Hari ketujuh belas, termostat tenang di tiga puluh tujuh koma delapan derajat, dan puluhan telur serentak menetas lincah.
- **Captions (`46 px`, maks 2 baris):**
  `Hari ketujuh belas, termostat tenang di` / `tiga puluh tujuh koma delapan derajat,` / `dan puluhan telur serentak menetas lincah.`

---

## Scene 11 — Monetisasi: Hitung 40 Ekor DOQ & Price Tag Estimasi (`01:21.5–01:33.5`, 23 kata)

- **Shot:** `medium-wide` meja halaman dengan inkubator boks styrofoam lengkap di sisi kiri sebagai *landmark*, dan keranjang hitung berventilasi hangat berisi puluhan anakan puyuh lincah mengisi >45% lebar frame di kanan-tengah, plus paku palang kayu di area langit bersih untuk *price tag*.
- **Sub-beats visual:**
  1. `01:21.5–01:25.2`: Tangan perakit memindahkan dan menghitung kelompok anakan puyuh berbulu kering lincah ke dalam keranjang hitung hangat di samping inkubator; tag kertas `400 px` jatuh tergantung tali di paku palang (`0,2 s` jatuh + `0,5 s` ayunan redam) saat kata *"empat puluh"*, menampilkan `40 ekor`.
  2. `01:25.2–01:29.5`: Pada kata *"dua ribu lima ratus"*, angka `× Rp2.500` muncul (*pop* `0,15 s`); pada kata *"seratus ribu"*, chip total kuning `#FFD44D` `≈ Rp100.000` dan catatan 2 baris `estimasi harga peternak` / `Nov 2026` mendarat rapi.
  3. `01:29.5–01:33.5`: Tag lengkap bertahan tenang minimal `3,2 dtk` di 1x (`>= 3,0 dtk` kontrak) sementara anak-anak puyuh mematuk lincah di keranjang di samping inkubator yang masih menyala hangat.
- **SFX:** Ketuk kayu keranjang (`wood-stake`), rantai/gantung tag (`scale-chain`), klik tag jatuh (`tag-click`), *pop* chip total kuning (`tag-pop`).
- **Narration:**
  Tetas perdana ini sekitar empat puluh ekor anakan puyuh. Di peternak lokal dua ribu lima ratus per ekor, jadi kurang lebih seratus ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Tetas perdana ini sekitar empat puluh` / `ekor anakan puyuh.` / `Di peternak lokal dua ribu lima ratus` / `per ekor, jadi kurang lebih seratus ribu.`

---

## Scene 12 — Penutup Lebar & End Card (`01:33.5–01:43.0`, 21 kata + `0,625 s` end card)

- **Shot:** `wide` tarik mundur ke cahaya sore keemasan (*golden dusk*) halaman: inkubator boks styrofoam otomatis lengkap dengan layar merah `37.8°C`, kipas, ventilasi, nampan air, dan keranjang 40 anakan puyuh hangat di atas meja kayu halaman, rumah tetangga mulai menyala lampu jendela, daun pisang bergoyang tenang → *hard cut* ke *end card* persis sama dengan thumbnail (`0,625 s` di 1x / `0,5 s` di 1,25x).
- **Sub-beats visual:**
  1. `01:33.5–01:38.2`: Tarik lebar halus (*pull-out*) memperlihatkan seluruh sudut halaman lengkap dengan inkubator styrofoam otomatis yang bekerja stabil dan keranjang anakan puyuh sehat.
  2. `01:38.2–01:42.4`: Pada pertanyaan penutup, kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) hingga akhir kalimat, sementara `@bikindihalaman.id` muncul halus kecil di bawah caption.
  3. `01:42.4–01:43.0` (`0,625 s` di 1x / `0,5 s` di 1,25x): *Hard cut* ke *end card* tanpa caption yang identik 100% dengan `exports/thumbnail.png` (**Inkubator puyuh / dari boks bekas**).
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana sore halaman tenang (`yard-ambience`), klik penutup halus (`tag-click`).
- **Narration:**
  Selamat, kamu sudah punya inkubator telur puyuh otomatis dari boks styrofoam. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya inkubator` / `telur puyuh otomatis dari boks styrofoam.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?` *(tiga kata terakhir tetap kuning `#FFD44D` + `@bikindihalaman.id` fade-in)*
