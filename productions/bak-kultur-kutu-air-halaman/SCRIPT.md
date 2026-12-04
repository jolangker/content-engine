# Bikin Bak Kultur Kutu Air di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Feed and harvest* (akuakultur pakan hidup halaman rumah)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara sistem kembar *air hijau* dan bak kultur kutu air (*Moina* / *Daphnia*) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **252 kata lisan** (`26 + 23 + 24 + 23 + 23 + 21 + 23 + 23 + 18 + 26 + 22`). Pada laju rencana `2,4 kata/dtk` setara `~105,0 dtk` narasi (dan dengan jeda napas antarsutradaraan sekitar `~4 dtk`, total komposisi 1× berada di **`~103–109 dtk`**, tepat di dalam rentang kontrak `90,0–112,5 dtk` 1× atau **`~82–87 dtk`** pada ekspor `1,25×` / 30 fps). Waktu adegan akan direkonsiliasi persis ke hasil *take* tunggal.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan panen, takar gelas & estimasi nilai kotor + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Bak kutu air** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan bilah alas kayu dan bak plastik kosong belum terisi.
  - Belahan kanan (`HASIL`): diorama sistem kembar ember *air hijau* di sisi terik dan bak kutu air beratap paranet + atap plastik bening miring, tutup rangka kasa nyamuk, aerator pelan, selang pelimpah berkasa, dan gerombolan kutu air merah muda padat di atas panen gelas takar, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **BAK BIASA**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN KUTU AIR!**
- **Price tag (Adegan 10 — Panen 4 Gelas Takar):** Tag kertas `400 px` tergantung tali pada paku palang rak takar di samping sistem jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `4 gelas × Rp20.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp80.000`
  - Catatan (`28 px`, 2 baris): `estimasi · pembudidaya lokal` / `Jun 2022`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi sistem jadi.

---

## Scene 1 — Bangun Awal Bak Plastik & Kutu Air Lemas di Dasar (`00:00.0–00:10.5`, 26 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D; *push-in* moderat ke bak plastik berisi air bening saat kutu air tenggelam lemas di dasar.
- **Sub-beats visual:**
  1. `00:00.0–00:03.2` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi bilah alas kayu dan bak plastik abu-biru kosong; tangan perakit 2-bone IK menaruh bak di atas bilah kayu.
  2. `00:03.2–00:07.3`: Perakit menuang air endapan bening ke dalam potongan 3-lapis bak lalu menebar bibit kutu air kemerahan.
  3. `00:07.3–00:10.5`: Keesokan paginya air tetap bening tanpa plankton; kutu air memucat dan tenggelam lemas di lantai dasar bak.
- **SFX:** Suara halaman pagi (`yard-ambience`), ketuk bilah kayu & taruh bak (`wood-stake`, `pvc-snap`), kucur air (`water-pour`), tebar bibit (`water-splash`), *whoosh* kamera (`cam-whoosh`).
- **Narration:**
  Kalo kamu taruh bak plastik, lalu kamu isi air dan bibit kutu air, kamu sudah punya bak kutu air. Tapi besok paginya, kutunya lemas di dasar.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu taruh bak plastik,` / `lalu kamu isi air dan bibit kutu air,` / `kamu sudah punya bak kutu air.` / `Tapi besok paginya, kutunya lemas di dasar.`

---

## Scene 2 — Ronde 1: Air Bening Tanpa Plankton → Ember Air Hijau di Tempat Terik (`00:10.5–00:20.0`, 23 kata)

- **Shot:** `macro cutaway` penampang 3-lapis memperlihatkan ember *air hijau* bersebelahan dengan bak kutu air.
- **Camera:** `pan` lateral mengikuti gayung dari ember *air hijau* ke bak kutu air.
- **Sub-beats visual:**
  1. `00:10.5–00:13.2`: Irisan makro menunjukkan air bak yang bening hampa plankton sehingga kutu air kelaparan di dasar.
  2. `00:13.2–00:17.2`: Perakit menaruh **ember air hijau** di sisi kiri yang terik dengan kantong kain berisi pupuk kotoran puyuh fermentasi hingga air memekat hijau zamrud, lalu menyiduknya ke dalam bak kutu air.
  3. `00:17.2–00:20.0`: Air bak berubah hijau muda cerah penuh mikroalga dan koloni kutu air langsung aktif berenang beranak pinak.
- **SFX:** *Whoosh* geser kamera (`cam-whoosh`), taruh ember & celup kantong pupuk (`pvc-snap`, `water-splash`), ciduk tuang air hijau (`water-pour`), klik segar (`tag-click`).
- **Narration:**
  Air bening nggak punya plankton. Kamu bikin ember air hijau di terik matahari pakai kantong pupuk, lalu tuang ke bak. Kutunya langsung beranak.
- **Captions (`46 px`, maks 2 baris):**
  `Air bening nggak punya plankton.` / `Kamu bikin ember air hijau di terik matahari` / `pakai kantong pupuk, lalu tuang ke bak.` / `Kutunya langsung beranak.`

---

## Scene 3 — Ronde 2: Bak Terbuka Kepanasan Siang → Atap Paranet Khusus Bak Kutu Air (`00:20.0–00:29.5`, 24 kata)

- **Shot:** `medium-wide` sudut halaman di bawah terik tengah hari (langit silau OKLCH, garis uap panas di atas bak dangkal).
- **Camera:** `pull` mundur memperlihatkan kontras bak kultur yang ternaungi dan ember *air hijau* yang tetap terkena terik matahari.
- **Sub-beats visual:**
  1. `00:20.0–00:23.0`: Terik matahari siang menembus bak kultur yang terbuka; suhu air menghangat kemerahan dan kutu air berkerumun lesu di dasar.
  2. `00:23.0–00:26.5`: Perakit menancapkan tiang rangka kayu di sekitar bak kutu air dan membentangkan **atap paranet** khusus menaungi bak utama (ember *air hijau* di kiri tetap dibiarkan terjemur matahari).
  3. `00:26.5–00:29.5`: Cahaya berbintik sejuk (*dappled light*) turun ke bak utama; suhu air turun sejuk dan kutu air menyebar lincah, sementara ember kiri tetap hijau pekat.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), tancap tiang rangka (`wood-stake` ×2), bentang paranet (`fabric-net`), klik adem (`tag-click`).
- **Narration:**
  Pas tengah hari, bak terbuka kepanasan bikin kutu air stres. Kamu bentangkan paranet khusus menaungi bak kutunya. Suhu bak adem, ember hijaunya tetap terik.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, bak terbuka kepanasan` / `bikin kutu air stres.` / `Kamu bentangkan paranet khusus menaungi bak kutunya.` / `Suhu bak adem, ember hijaunya tetap terik.`

---

## Scene 4 — Ronde 3: Oksigen Malam Menipis vs Gelembung Deras → Aerator Keran Pelan (`00:29.5–00:39.0`, 23 kata)

- **Shot:** `close cutaway` kolom air malam hari (langit biru malam OKLCH, jendela rumah hangat menyala, kunang-kunang halaman).
- **Camera:** `push` perlahan menuju selang aerator, keran pengatur, dan batu aerator di dasar bak.
- **Sub-beats visual:**
  1. `00:29.5–00:32.8`: Malam harinya oksigen menipis sehingga kutu air naik mengumpul ke permukaan, sementara cuplikan singkat arus gelembung deras membuat tubuh mungilnya terpelanting berputar.
  2. `00:32.8–00:36.2`: Tangan perakit memasang batu aerator di dasar bak dan memutar **keran pengatur udara pelan** pada selang hingga hanya keluar gelembung halus pelan.
  3. `00:36.2–00:39.0`: Oksigen terlarut kembali cukup tanpa arus keras; koloni kutu air berenang stabil di seluruh kolom air tenang.
- **SFX:** *Whoosh* masuk (`cam-whoosh`), pasang batu & putar keran (`pvc-snap`), gelembung lembut (`water-bubbles`), klik stabil (`tag-click`).
- **Narration:**
  Malam harinya, oksigen menipis, padahal gelembung deras bikin kutunya kelelahan. Kamu pasang batu aerator dengan keran pengatur pelan. Oksigen cukup, air tetap tenang.
- **Captions (`46 px`, maks 2 baris):**
  `Malam harinya, oksigen menipis,` / `padahal gelembung deras bikin kutunya kelelahan.` / `Kamu pasang batu aerator dengan keran pengatur pelan.` / `Oksigen cukup, air tetap tenang.`

---

## Scene 5 — Ronde 4: Hujan Deras Mengencerkan & Meluapkan Bak → Atap Bening Miring & Pelimpah Berkasa (`00:39.0–00:48.5`, 23 kata)

- **Shot:** `wide` sudut halaman diguyur hujan deras miring (langit badai OKLCH `#38465C`, tanah halaman basah gelap).
- **Camera:** `hold` stabil dengan guncangan benturan ringan saat pemasangan atap dan pelimpah.
- **Sub-beats visual:**
  1. `00:39.0–00:42.2`: Hujan deras memukul permukaan bak, mengencerkan warna air hijau dan membuat air meluap membawa kutu air melewati bibir bak.
  2. `00:42.2–00:45.8`: Perakit memasang **atap plastik bening miring** di atas rangka paranet serta menyelipkan **pipa pelimpah berkasa halus** di bibir bak.
  3. `00:45.8–00:48.5`: Tetes hujan tergelincir dari atap miring dan sisa luapan tersaring rapi lewat pipa berkasa; kutu air tertahan aman di dalam bak.
- **SFX:** Derai hujan (`rain-shower`), pasang rangka/atap (`wood-stake`, `tarp-rustle`), klik pipa pelimpah (`pvc-snap`), kucur buang aman (`water-drain`).
- **Narration:**
  Begitu hujan deras turun, air tawar mengencerkan pakan dan kutunya meluap. Kamu pasang atap bening miring dan pipa pelimpah berkasa. Kutunya aman tertahan.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air tawar` / `mengencerkan pakan dan kutunya meluap.` / `Kamu pasang atap bening miring dan pipa pelimpah berkasa.` / `Kutunya aman tertahan.`

---

## Scene 6 — Ronde 5: Jentik Nyamuk Menyaingi Kultur → Tutup Rangka Kasa Nyamuk (`00:48.5–00:57.0`, 21 kata)

- **Shot:** `macro cutaway` permukaan dan kolom atas bak plastik memperlihatkan serangga/larva pengganggu di permukaan air terbuka.
- **Camera:** `pan` turun dari bibir atas saat bingkai kasa nyamuk terpasang hingga ke koloni murni di bawahnya.
- **Sub-beats visual:**
  1. `00:48.5–00:51.5`: Seminggu jalan, nyamuk bertelur di permukaan bak yang terbuka sehingga jentik-jentik menggeliat memenuhi kolom atas bersama kutu air.
  2. `00:51.5–00:54.5`: Perakit menjepitkan **tutup rangka kasa nyamuk** yang pas menutupi bibir bak kutu air tanpa menghalangi udara.
  3. `00:54.5–00:57.0`: Nyamuk di luar tak bisa masuk bertelur; koloni kutu air merah muda di bawah kasa kembali bersih murni.
- **SFX:** *Whoosh* makro (`cam-whoosh`), bentang & jepit kasa (`fabric-net`, `pvc-snap`), klik bersih (`tag-click`).
- **Narration:**
  Seminggu jalan, nyamuk bertelur dan jentiknya menguras ruang kutu air. Kamu tutup bibir bak pakai rangka kasa nyamuk. Koloninya kembali murni.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, nyamuk bertelur` / `dan jentiknya menguras ruang kutu air.` / `Kamu tutup bibir bak pakai rangka kasa nyamuk.` / `Koloninya kembali murni.`

---

## Scene 7 — Ronde 6: Endapan Lumpur Dasar Masam → Sifon Selang Kecil Berkasa & Tambah Air Hijau (`00:57.0–01:06.5`, 23 kata)

- **Shot:** `medium cutaway` potongan penuh bak utama dan ember air hijau di sisi kiri.
- **Camera:** `pull` perlahan saat selang menyedot lumpur dasar dan air hijau segar ditambahkan kembali.
- **Sub-beats visual:**
  1. `00:57.0–01:00.2`: Lama-lama, sisa alga mati dan kotoran organik menumpuk gelap di dasar bak, mengeruhkan lapisan bawah dan membuat air mulai masam.
  2. `01:00.2–01:03.8`: Tangan perakit menyapu sudut dasar memakai **selang sifon kecil berujung kasa** membuang endapan hitam ke ember buang tanpa menyedot kutu air, lalu menyiduk air hijau segar dari ember sebelah.
  3. `01:03.8–01:06.5`: Lantai dasar bak kembali bersih dan koloni kutu air berenang padat di air hijau cerah.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), sedot sifon (`water-drain`), tuang air hijau segar (`water-pour`), klik bersih (`tag-click`).
- **Narration:**
  Lama-lama, endapan kotoran menumpuk di dasar dan bikin air masam. Kamu sedot pakai selang kecil berkasa, lalu tambah air hijau segar. Dasarnya bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Lama-lama, endapan kotoran menumpuk di dasar` / `dan bikin air masam.` / `Kamu sedot pakai selang kecil berkasa,` / `lalu tambah air hijau segar. Dasarnya bersih.`

---

## Scene 8 — Ronde 7: Kutu Air Lolos Saringan Dapur → Senter Fototaksis & Jaring Plankton Halus (`01:06.5–01:16.0`, 23 kata)

- **Shot:** `macro cutaway` sudut bak saat senja menjelang panen perdana.
- **Camera:** `snap-zoom` fokus ke kerucut cahaya senter yang memancing kerumunan padat kutu air dan serokan jaring plankton halus.
- **Sub-beats visual:**
  1. `01:06.5–01:09.5`: Giliran panen, serokan saringan dapur berlubang besar diangkat dan butiran kutu air mungil malah lolos kembali ke air.
  2. `01:09.5–01:13.2`: Perakit menyalakan **senter** ke satu sudut bak; ribuan kutu air merah muda berbondong memusat ke arah sinar (*fototaksis positif*), lalu diserok lembut pakai **jaring plankton halus** berkerapatan mikro.
  3. `01:13.2–01:16.0`: Serokan terangkat penuh gumpalan padat kutu air segar sementara sebagian bibit tetap tersisa di dalam bak.
- **SFX:** *Whoosh* fokus (`cam-whoosh`), klik senter (`tag-click`), serok air halus (`water-splash`), gemerisik jaring plankton (`fabric-net`).
- **Narration:**
  Giliran panen, serokan dapur biasa malah meloloskan kutu air mungil. Kamu kumpulkan pakai cahaya senter, lalu serok dengan jaring plankton halus. Hasilnya padat.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran panen, serokan dapur biasa` / `malah meloloskan kutu air mungil.` / `Kamu kumpulkan pakai cahaya senter,` / `lalu serok dengan jaring plankton halus. Hasilnya padat.`

---

## Scene 9 — Sistem Stabil Berjalan Terpadu (`01:16.0–01:23.0`, 18 kata)

- **Shot:** `wide` keseluruhan sudut halaman dengan sistem kembar terpadu beroperasi mulus di bawah cahaya sore hangat.
- **Camera:** `pan` menyamping perlahan melintasi ember air hijau yang subur menuju bak kultur kutu air yang lengkap.
- **Sub-beats visual:**
  1. `01:16.0–01:19.5`: Kamera bergerak menyamping dari ember air hijau terik menuju bak kultur bertiang paranet, beratap bening miring, dan bertutup kasa nyamuk.
  2. `01:19.5–01:23.0`: Tampak lewat potongan depan gelembung aerator pelan, selang pelimpah berkasa siaga, dasar bersih, dan awan kutu air padat stabil.
- **SFX:** Suara halaman lembut (`yard-ambience`), gelembung halus (`water-bubbles`), geser kamera halus (`cam-whoosh`).
- **Narration:**
  Sekarang, ember air hijau terus memasok pakan, bak utamanya teduh, beroksigen lembut, bebas jentik, dan kutunya berkembang stabil.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, ember air hijau terus memasok pakan,` / `bak utamanya teduh, beroksigen lembut,` / `bebas jentik, dan kutunya berkembang stabil.`

---

## Scene 10 — Panen Bersih Empat Gelas Takar & Estimasi Nilai Kotor (`01:23.0–01:34.5`, 26 kata)

- **Shot:** `medium` meja rak panen di samping sistem kembar yang tetap menjadi latar utama; `hold` stabil agar tag harga berayun dan terbaca jelas.
- **Camera:** `hold` (gerakan ditopang aksi tangan menuang ke 4 gelas takar, bilasan bersih, dan ayunan *price tag* terjangkar paku palang).
- **Sub-beats visual:**
  1. `01:23.0–01:26.5`: Perakit membilas hasil panen jaring plankton lalu menyendok kutu air merah muda segar memenuhi **empat gelas takar** plastik bening di meja samping bak, sementara sebagian bibit dibiarkan di dalam bak.
  2. `01:26.5–01:30.8`: Tag kertas `400 px` jatuh ke paku palang kayu di samping rak dengan ayunan teredam, lalu angka `4 gelas` dan `× Rp20.000` muncul sesuai kata lisan.
  3. `01:30.8–01:34.5`: Chip kuning total `≈ Rp80.000` bersama catatan `estimasi · pembudidaya lokal / Jun 2022` bertahan tenang minimal `3,0 dtk` di `1×`.
- **SFX:** Tuang bilas bersih (`water-pour`), denting rak/gelas (`scale-chain`), tag jatuh (`tag-click`), muncul harga (`pvc-snap`), chip total (`tag-pop`).
- **Narration:**
  Panen bersih pertama masuk empat gelas takar. Di pembudidaya lokal sekitar dua puluh ribu per gelas, jadi kurang lebih delapan puluh ribu, bibitnya tetap dibiarkan berbiak.
- **Captions (`46 px`, maks 2 baris):**
  `Panen bersih pertama masuk empat gelas takar.` / `Di pembudidaya lokal sekitar dua puluh ribu per gelas,` / `jadi kurang lebih delapan puluh ribu,` / `bibitnya tetap dibiarkan berbiak.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:34.5–01:43.5`, 22 kata)

- **Shot:** `wide pull-out` keseluruhan sudut halaman bermandi cahaya senja keemasan OKLCH dengan paralaks 5 lapis (rumah tetangga berlampu jendela hangat, kunang-kunang senja, pohon pisang berayun, bilah rumput depan).
- **Camera:** `pull` lebar perlahan memperlihatkan sistem kultur kutu air kembar utuh yang bersinar hangat di halaman.
- **Sub-beats visual:**
  1. `01:34.5–01:39.0`: Kamera menarik mundur lebar ke seluruh sudut halaman senja; sistem kembar ember air hijau dan bak kultur beratap paranet-kasa berdiri lengkap, rapi, dan hidup.
  2. `01:39.0–01:43.5`: Pada pertanyaan penutup, frasa berurutan **bikin di halaman** menyala kuning `#FFD44D` hingga akhir kalimat, disertai kemunculan halus `@bikindihalaman.id` di bawah caption tanpa menutupi bak.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana halaman senja lembut (`yard-ambience`), gelembung pelan (`water-bubbles`).
- **Narration:**
  Selamat, kamu sudah punya bak kultur kutu air sendiri di sudut halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya bak kultur kutu air` / `sendiri di sudut halaman.` / `Habis ini, apa lagi yang mau kamu <span class="sig">bikin di halaman?</span>`
