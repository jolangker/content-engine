# Bikin Bak Ternak Udang Hias Red Cherry di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Hatchery and stock* (backyard *Neocaridina davidi* ornamental Red Cherry shrimp breeding & nursery station)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara bak ternak udang hias di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **241 kata lisan** (`28 + 21 + 21 + 21 + 21 + 21 + 21 + 21 + 18 + 24 + 24`; kalimat pertama 20 kata, `"Tapi"` hanya muncul 1× di hook). Pada laju rencana `2,4 kata/dtk` setara `~100,4 dtk` narasi mentah + jeda bersih `~3,5 dtk` ≈ **`~103,9 dtk` komposisi 1×** (tepat di tengah jendela kontrak `90,0–112,5 dtk` di 1×; **`~83 dtk`** pada ekspor `1,25×` / 30 fps). Semua timestamp di bawah bersifat estimasi pra-sintesis dan akan dikunci persis terhadap `audio_meta.json` sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan kemas & estimasi panen perdana + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.
- **Catatan visualisasi:** Pengendapan air (`1 hari`), penetasan telur (`~3 minggu`), siklus ganti kulit (*molting*), pemecahan koloni ke bak kedua (`bulan ke-2`), dan panen perdana (`bulan ke-3`) dikompresi waktu secara ilustratif agar sebab-akibat tiap komponen terbaca jelas.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Bak udang red cherry** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan tumpukan bata alas, satu bak plastik kosong, dan ember/selang air keran.
  - Belahan kanan (`HASIL`): diorama 2.5D stasiun bak ternak udang red cherry kembar beratap bambu & paranet berbintik cahaya, tutup kasa nyamuk, filter spons gelembung halus, pipa pelimpah berkasa, pecahan karang jahe, daun ketapang, rumpun lumut jawa hijau subur, dan ratusan udang merah menyala, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **SATU BAK KOSONG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 200 UDANG MERAH!**
- **Price tag (Adegan 10 — Kemas Panen Perdana 200 Ekor):** Tag kertas `400 px` tergantung tali pada paku tiang bambu di sebelah meja kemas 2 kantong oksigen (terjangkar di *world space* via `v6WorldToScreen`):
  - Baris 1 (`38 px`): `200 ekor × Rp500`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp100.000`
  - Catatan (`28 px`, 2 baris): `estimasi pengepul hias` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi stasiun bak udang jadi.

---

## Scene 1 — Siapkan Bak Awal & Udang Lemas Pucat di Air Keran (`00:00.0–00:11.2`, 28 kata)

- **Shot:** `wide` sudut halaman kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang, tanah terakota); *push-in* halus ke bak plastik saat udang lemas pucat keesokan pagi.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi alas bata merah, bak plastik abu-slate kosong, selang air keran, dan kantong starter udang; perakit 2-bone IK langsung mengangkat dan meletakkan bak di atas bata alas.
  2. `00:03.6–00:07.8`: Perakit mengisi bak cutaway 3-lapis langsung dengan air keran dari selang lalu melepas udang *red cherry* merah cerah.
  3. `00:07.8–00:11.2`: Keesokan paginya (cahaya pagi OKLCH); udang-udang tampak memucat kemerahan pudar dan terdiam lemas di dasar bak yang polos.
- **SFX:** Letak bak di alas (`wood-stake`, `pvc-snap`), isi air keran (`water-pour`), kecipak lepas udang (`water-splash`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu siapkan bak di halaman, begitu kamu isi air keran dan udang red cherry, kamu sudah punya bak udang. Tapi besok paginya, udangnya lemas pucat di dasar.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu siapkan bak di halaman,` / `begitu kamu isi air keran dan udang red cherry,` / `kamu sudah punya bak udang.` / `Tapi besok paginya, udangnya lemas pucat di dasar.`

---

## Scene 2 — Ronde 1: Kaporit Air Keran → Air Endapan Semalam & Daun Ketapang (`00:11.2–00:20.0`, 21 kata)

- **Shot:** `macro cutaway` penampang 3-lapis bak pertama (`76%` lebar layar) fokus ke dasar bak dan pergantian air endapan + helai daun ketapang.
- **Sub-beats visual:**
  1. `00:11.2–00:14.0`: Penampang dekat menampilkan udang pucat lemas di dasar bak polos dengan partikel uap kaporit tipis memudar.
  2. `00:14.0–00:17.2`: Tangan perakit 2-bone IK menyedot keluar air keran, menuang jernih **air endapan semalam** dari ember tandon samping, dan memasukkan dua helai **daun ketapang kering** kecokelatan yang melepaskan warna amber tipis lembut.
  3. `00:17.2–00:20.0`: Udang langsung aktif merumput di atas daun ketapang, warnanya pulih merah menyala, dan induk betina tampak membawa gumpalan telur kuning di perutnya (*berried*).
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), kuras air (`water-drain`), tuang air endapan (`water-pour`), celup daun ketapang (`tarp-rustle`, `water-splash`), klik pulih (`tag-click`).
- **Narration:**
  Kaporit air keran meracuni udang. Kamu kuras, isi air endapan semalam dan daun ketapang. Warnanya kembali merah cerah lalu mulai bertelur.
- **Captions (`46 px`, maks 2 baris):**
  `Kaporit air keran meracuni udang.` / `Kamu kuras, isi air endapan semalam` / `dan daun ketapang.` / `Warnanya kembali merah cerah lalu mulai bertelur.`

---

## Scene 3 — Ronde 2: Anakan Tersedot Filter Mesin → Filter Spons Bertenaga Udara (`00:20.0–00:28.8`, 21 kata)

- **Shot:** `close cutaway` sisi dalam bak pertama (`74%` lebar layar) menampilkan kisi hisap filter mesin vs filter spons bergelembung halus.
- **Sub-beats visual:**
  1. `00:20.0–00:23.0`: Tiga minggu berselang; anakan udang mungil (`~2–3 mm`) menetas di dekat daun ketapang lalu terseret pusaran deras ke kisi hisap filter mesin biasa di sudut bak.
  2. `00:23.0–00:26.0`: Tangan perakit mencabut filter mesin biasa dan memasang **filter spons silinder bertenaga udara** (selang udara tipis terhubung ke aerator kecil di tepi).
  3. `00:26.0–00:28.8`: Gelembung udara lembut naik di pipa spons tanpa hisapan keras; anakan udang mungil berdatangan merumput aman di permukaan busa berpori.
- **SFX:** *Whoosh* masuk close cutaway (`cam-whoosh`), cabut-pasang filter (`pvc-snap`), gelembung spons lembut (`water-bubbles`), klik aman (`tag-click`).
- **Narration:**
  Tiga minggu jalan, anakan udang menetas lalu tersedot filter mesin biasa. Kamu ganti pakai filter spons bertenaga udara. Anakan aman merumput.
- **Captions (`46 px`, maks 2 baris):**
  `Tiga minggu jalan, anakan udang menetas` / `lalu tersedot filter mesin biasa.` / `Kamu ganti pakai filter spons bertenaga udara.` / `Anakan aman merumput.`

---

## Scene 4 — Ronde 3: Terik Siang Memanaskan Bak → Rangka Bambu & Atap Paranet (`00:28.8–00:37.6`, 21 kata)

- **Shot:** `medium-wide` sudut halaman di bawah terik tengah hari (langit silau keemasan OKLCH, garis kilau panas menyengat bak dangkal terbuka).
- **Sub-beats visual:**
  1. `00:28.8–00:31.8`: Matahari tengah hari menyengat langsung permukaan bak; air menghangat silau dan udang-udang bersembunyi diam lesu di balik daun ketapang tanpa bertelur lagi.
  2. `00:31.8–00:35.0`: Perakit menancapkan **rangka empat tiang bambu** mengelilingi alas bak lalu membentangkan **atap jaring paranet** di atasnya.
  3. `00:35.0–00:37.6`: Cahaya berbintik teduh (*dappled light*) menyapu permukaan air; warna air kembali sejuk biru-toska dan koloni udang merah kembali aktif berenang.
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), tancap tiang bambu (`wood-stake` ×2), bentang paranet (`fabric-net`), klik teduh (`tag-click`).
- **Narration:**
  Pas tengah hari, terik matahari memanaskan air bak bikin udang berhenti berbiak. Kamu pasang rangka bambu beratap paranet. Airnya kembali sejuk.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, terik matahari memanaskan` / `air bak bikin udang berhenti berbiak.` / `Kamu pasang rangka bambu beratap paranet.` / `Airnya kembali sejuk.`

---

## Scene 5 — Ronde 4: Hujan Deras Nyaris Meluapkan Anakan → Pipa Pelimpah Berkasa Halus (`00:37.6–00:46.4`, 21 kata)

- **Shot:** `medium` dinding samping kanan bak saat hujan deras miring (*lateral track* mengikuti aliran keluar ke petak tanah samping; rangka bambu-paranet tetap terbaca).
- **Sub-beats visual:**
  1. `00:37.6–00:40.6`: Langit bergeser gelap badai OKLCH dan hujan deras mengguyur halaman; air di dalam bak naik cepat sampai bibir membuat anakan udang mungil nyaris hanyut keluar.
  2. `00:40.6–00:43.8`: Tangan perakit memasang **pipa pelimpah pendek berlapis kasa halus** sedikit di bawah bibir bak mengarah ke saluran kerikil/tanah samping.
  3. `00:43.8–00:46.4`: Air hujan berlebih mengalir lancar keluar lewat pipa pelimpah, sementara anakan udang merah tertahan aman di depan kasa halus.
- **SFX:** Derai hujan deras (`rain-shower`), kecipak bibir bak (`water-splash`), pasang pipa berkasa (`pvc-snap`, `fabric-net`), aliran buang (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air naik cepat nyaris menghanyutkan anakan udang. Kamu pasang pipa pelimpah berkasa halus. Udang tetap di dalam.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air naik cepat` / `nyaris menghanyutkan anakan udang.` / `Kamu pasang pipa pelimpah berkasa halus.` / `Udang tetap di dalam.`

---

## Scene 6 — Ronde 5: Air Hujan Terlalu Lunak Gagal Molting → Pecahan Karang Jahe (`00:46.4–00:55.2`, 21 kata)

- **Shot:** `close cutaway` penampang dasar bak (`76%` lebar layar) memperlihatkan seekor udang bercincin putih gagal molting vs pecahan karang jahe kalsium.
- **Sub-beats visual:**
  1. `00:46.4–00:49.4`: Akibat air hujan yang terlalu lunak, seekor udang tampak tersangkut di cangkang lamanya dengan garis cincin putih pucat di tengah punggung (*gagal ganti kulit*).
  2. `00:49.4–00:52.4`: Tangan perakit menaruh segenggam **pecahan karang jahe bersih** (*crushed coral*) di sudut dasar dekat aliran gelembung filter spons.
  3. `00:52.4–00:55.2`: Ion mineral terlarut lembut dari karang jahe; udang melepaskan cangkang lama yang bening utuh dan muncul dengan cangkang baru merah mengilap keras.
- **SFX:** *Whoosh* masuk close cutaway (`cam-whoosh`), letak karang jahe (`pellet-scatter`, `water-splash`), gelembung spons (`water-bubbles`), klik mengeras (`tag-click`).
- **Narration:**
  Cuma gara-gara air hujan terlalu lunak, udang gagal ganti kulit. Kamu taruh pecahan karang jahe penambah kalsium. Cangkang barunya mengeras rapi.
- **Captions (`46 px`, maks 2 baris):**
  `Cuma gara-gara air hujan terlalu lunak,` / `udang gagal ganti kulit.` / `Kamu taruh pecahan karang jahe penambah kalsium.` / `Cangkang barunya mengeras rapi.`

---

## Scene 7 — Ronde 6: Larva Capung Masuk Malam Hari → Tutup Rangka Kasa Nyamuk (`00:55.2–01:04.2`, 21 kata)

- **Shot:** `medium-wide` suasana malam halaman OKLCH (langit biru gelap berbintang samar, jendela rumah tetangga menyala hangat, sorot pada bak terbuka lalu penutup rangka kasa nyamuk).
- **Sub-beats visual:**
  1. `00:55.2–00:58.2`: Suatu malam, seekor **larva capung** menyelinap di dasar dekat daun ketapang dan menyambar udang yang baru selesai ganti kulit lunak.
  2. `00:58.2–01:01.4`: Perakit menyingkirkan larva lalu menutup rapat bibir atas bak memakai **tutup berbingkai kasa nyamuk** yang pas hingga tak ada celah bagi capung maupun katak/cicak.
  3. `01:01.4–01:04.2`: Di balik kasa nyamuk rapat yang tetap menembus udara dan cahaya berbintik, koloni udang merah bergerak tenang dan aman.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), kecipak sambaran (`water-splash`), tutup rangka kasa (`wood-stake`, `fabric-net`), klik aman (`tag-click`), suasana malam halaman (`yard-ambience`).
- **Narration:**
  Suatu malam, larva capung masuk memangsa udang yang baru ganti kulit. Kamu tutup atas bak dengan rangka kasa nyamuk. Koloninya selamat.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu malam, larva capung masuk` / `memangsa udang yang baru ganti kulit.` / `Kamu tutup atas bak dengan rangka kasa nyamuk.` / `Koloninya selamat.`

---

## Scene 8 — Ronde 7: Bulan Kedua Bak Penuh Sesak → Bak Pembesaran Berlumut Jawa (`01:04.2–01:13.6`, 21 kata)

- **Shot:** `wide` ekspansi stasiun bak di sudut halaman (*lateral pull* menampilkan **bak pembesaran** baru di sisi kanan bawah rangka bambu-paranet lengkap dengan rumpun lumut jawa dan filter spons).
- **Sub-beats visual:**
  1. `01:04.2–01:07.2`: Masuk bulan kedua; bak pertama penuh sesak ratusan udang sehingga anakan kecil terdesak di tepi saat induk berebut pakan di daun ketapang.
  2. `01:07.2–01:10.6`: Perakit menaruh **bak pembesaran kedua** di kanan alas di bawah atap paranet, mengisinya air endapan, karang jahe, filter spons, dan **rumpun lumut jawa** (*Java moss*) hijau rimbun, lalu menyerok separuh koloni anakan ke dalamnya dan menutupnya dengan rangka kasa.
  3. `01:10.6–01:13.6`: Di dua bak yang lega dan teduh di antara helai lumut jawa, anakan udang tumbuh merata dengan warna merah pekat menyala.
- **SFX:** Letak bak pembesaran (`wood-stake`, `pvc-snap`), tuang air & celup lumut (`water-pour`), serok pindah udang (`water-splash`), tutup kasa (`fabric-net`), klik pekat (`tag-click`).
- **Narration:**
  Masuk bulan kedua, bak sesak bikin anakan kalah berebut pakan. Kamu tambah bak pembesaran berlumut jawa, lalu pisahkan separuh. Warnanya pekat.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, bak sesak bikin` / `anakan kalah berebut pakan.` / `Kamu tambah bak pembesaran berlumut jawa,` / `lalu pisahkan separuh. Warnanya pekat.`

---

## Scene 9 — Sistem Stabil (`01:13.6–01:21.2`, 18 kata)

- **Shot:** `wide-track` geser lateral lembut melintasi keseluruhan stasiun bak kembar jadi di bawah rangka bambu & paranet (bak indukan berketapang + bak pembesaran berlumut jawa, masing-masing berfilter spons, karang jahe, pipa pelimpah berkasa, dan tutup kasa nyamuk).
- **Sub-beats visual:**
  1. `01:13.6–01:17.4`: Hujan rintik singkat lalu cerah berbintik cahaya (*dappled light*); atap paranet meneduhkan, pipa pelimpah berkasa mengalirkan air hujan rapi, karang jahe dan gelembung spons bekerja stabil di balik tutup kasa rapat.
  2. `01:17.4–01:21.2`: Ratusan udang red cherry merah menyala berenang dan merumput subur di antara lumut jawa dan daun ketapang.
- **SFX:** Rintik hujan reda (`rain-shower`), suasana halaman hidup (`yard-ambience`), gelembung spons (`water-bubbles`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, mau panas atau hujan, air tetap sejuk, mineral terjaga, bebas predator, dan ratusan udang merah berbiak ramai.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau panas atau hujan,` / `air tetap sejuk, mineral terjaga, bebas predator,` / `dan ratusan udang merah berbiak ramai.`

---

## Scene 10 — Panen Perdana Bulan Ketiga & Estimasi Harga (`01:21.2–01:32.2`, 24 kata)

- **Shot:** `medium` interaksi kemas **2 kantong oksigen** di meja kayu sisi kanan stasiun bak kembar jadi (`>= 45%` lebar layar; stasiun bak berparanet tetap menjadi *landmark* jelas di kiri-belakang; kamera berhenti stabil setelah *settle* agar tag harga terkunci presisi di pakunya).
- **Sub-beats visual:**
  1. `01:21.2–01:24.8`: Bulan ketiga (daun pisang halaman makin rimbun); perakit menyerok dan menghitung **dua ratus ekor** udang red cherry pilihan masuk ke **dua kantong plastik oksigen bening** (`100 ekor/kantong` dengan secuil lumut jawa pegangan) di meja kayu.
  2. `01:24.8–01:28.4`: Pada kata `"dua ratus"`, tag kertas `400 px` terjatuh berayun dari paku tiang bambu (`world space` terkunci via `v6WorldToScreen`, `0,2 dtk` jatuh + `0,5 dtk` ayun), memunculkan **`200 ekor`** lalu **`× Rp500`** tepat pada kata `"lima ratus"`.
  3. `01:28.4–01:32.2`: Chip kuning **`≈ Rp100.000`** muncul menonjol diikuti catatan `estimasi pengepul hias / Des 2026`, bertahan terbaca minimal `3,2 dtk` di 1×.
- **SFX:** Kecipak serok halus (`water-splash`), ikat kantong oksigen (`tarp-rustle`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`).
- **Narration:**
  Bulan ketiga, dua ratus ekor udang kamu kemas dua kantong oksigen. Di pengepul sekitar lima ratus per ekor, jadi kurang lebih seratus ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Bulan ketiga, dua ratus ekor udang` / `kamu kemas dua kantong oksigen.` / `Di pengepul sekitar lima ratus per ekor,` / `jadi kurang lebih seratus ribu.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:32.2–01:41.8`, 24 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, seluruh stasiun bak kembar udang red cherry + 2 kantong panen terlihat utuh).
- **Sub-beats visual:**
  1. `01:32.2–01:37.0`: Kamera menarik mundur halus (*pull-out*) memperlihatkan sudut halaman senja dengan stasiun bak ternak & bak pembesaran udang red cherry yang bekerja tenang serta dua kantong oksigen hasil panen di meja sisi kanan.
  2. `01:37.0–01:41.8`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan (*fade in*) di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`), gelembung spons lembut (`water-bubbles`).
- **Narration:**
  Selamat, kamu sudah punya bak ternak udang red cherry sendiri, lengkap dengan bak pembesarannya. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya bak ternak udang red cherry` / `sendiri, lengkap dengan bak pembesarannya.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?` *(tiga kata `bikin di halaman` tetap kuning `#FFD44D` sampai akhir)*

---

## Plain Narration Cold-Read Text (241 words)

Kalo kamu siapkan bak di halaman, begitu kamu isi air keran dan udang red cherry, kamu sudah punya bak udang. Tapi besok paginya, udangnya lemas pucat di dasar.

Kaporit air keran meracuni udang. Kamu kuras, isi air endapan semalam dan daun ketapang. Warnanya kembali merah cerah lalu mulai bertelur.

Tiga minggu jalan, anakan udang menetas lalu tersedot filter mesin biasa. Kamu ganti pakai filter spons bertenaga udara. Anakan aman merumput.

Pas tengah hari, terik matahari memanaskan air bak bikin udang berhenti berbiak. Kamu pasang rangka bambu beratap paranet. Airnya kembali sejuk.

Begitu hujan deras turun, air naik cepat nyaris menghanyutkan anakan udang. Kamu pasang pipa pelimpah berkasa halus. Udang tetap di dalam.

Cuma gara-gara air hujan terlalu lunak, udang gagal ganti kulit. Kamu taruh pecahan karang jahe penambah kalsium. Cangkang barunya mengeras rapi.

Suatu malam, larva capung masuk memangsa udang yang baru ganti kulit. Kamu tutup atas bak dengan rangka kasa nyamuk. Koloninya selamat.

Masuk bulan kedua, bak sesak bikin anakan kalah berebut pakan. Kamu tambah bak pembesaran berlumut jawa, lalu pisahkan separuh. Warnanya pekat.

Sekarang, mau panas atau hujan, air tetap sejuk, mineral terjaga, bebas predator, dan ratusan udang merah berbiak ramai.

Bulan ketiga, dua ratus ekor udang kamu kemas dua kantong oksigen. Di pengepul sekitar lima ratus per ekor, jadi kurang lebih seratus ribu.

Selamat, kamu sudah punya bak ternak udang red cherry sendiri, lengkap dengan bak pembesarannya. Habis ini, apa lagi yang mau kamu bikin di halaman?
