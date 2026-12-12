# Bikin Kandang Entok Kering Minum Otomatis di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 14 — Editorial v12 / Visual v7)
- **Pillar:** *Related backyard builds* (rotates cleanly back into practical backyard small-livestock housing after *Feed and harvest* `kumbung-jamur-merang-halaman`, *Backyard ponds* `kolam-ikan-mas-venturi`, and *Hatchery and stock* `bak-pemijahan-gurame-halaman`)
- **Affiliate boundary:** Mode afiliasi diminta via `--affiliate` dengan fallback eksplisit pengguna (*"jika affiliate blocker, lanjut tanpa affiliate program"*). Pencarian portal CDP Shopee mengonfirmasi wujud fisik mangkuk minum unggas otomatis merah berember putih, namun pemendekan tautan `affiliate.py shorten` terblokir dialog modal tersisa di `/offer/custom_link` dan katalog `AFFILIATE.json` kosong; episode ini berjalan murni editorial (`affiliate_mode: off`) tanpa tautan afiliasi, tanpa nama toko/merek, dan tanpa ajakan tautan lisan.
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kandang entok kering pagar bambu `3 × 2 m` (*Cairina moschata*, `10` ekor entok lokal pedaging) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `boards/budidaya-di-halaman/AUDIO.json`) + `align_narration.py` via Colab GPU; BGM `none`; SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **244 kata lisan** (`26 + 22 + 22 + 21 + 22 + 21 + 22 + 22 + 17 + 28 + 21`). Pada laju rencana `2,35–2,40 kata/dtk` setara `101,7–103,8 dtk` narasi mentah + `~3,6 dtk` jeda antaradegan ≈ **`105–107 dtk` komposisi 1×** (`fits: true` di tengah rentang `[90,0; 112,5]` dtk), menghasilkan **`~84–86 dtk`** pada ekspor `1,25×` / 30 fps.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal kandang pagar bambu & baskom jadi kubangan lumpur + 7 ronde masalah–perbaikan satu-sebab [14 kejadian] termasuk 4 bottleneck lapangan berat & 1 ronde wajib hemat pakan cacahan gedebog pisang + azolla + dedak fermentasi + 1 uji sistem stabil + 1 adegan timbang panen perdana 18 kg & estimasi nilai kotor dengan caveat + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (**Thumbnail D — X-Ray Secret Spotlight**) diserahkan terpisah.
- **Formula:** `premature-build-turn`

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 ber-stroke gelap di langit pagi cerah tanpa *scrim* gelap):**
  - Baris 1: **PAGAR 3 METER** (putih hangat `#FFF9E8`)
  - Baris 2: **PANEN 18 KG!** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, Visual v7 Thumbnail D — X-Ray Secret Spotlight, tanpa *end card* di dalam video):**
  - Komposisi penuh 100% lebar diorama 2.5D kandang entok kering `3 × 2 m` jadi di bawah langit cerah (`#428CB0 → #8BC2C8 → #F9E3A6`, tanpa scrim gelap dan tanpa belahan diagonal) menampilkan entok putih-hitam berpial merah gemuk di atas alas sekam keemasan kering, atap miring berteritis lebar, palung bambu berpalang, jaring waring atas, dan ember putih tertutup di sisi luar pagar.
  - Lingkaran sorot putus-putus kuning `#FFD44D` + panah lengkung kuning + pill miring `KATUP INI!` (`<= 2` kata) mengarah langsung ke **mangkuk minum unggas otomatis merah berkatup pemberat** yang terpasang di ember putih di atas jalur kerikil.
  - Judul 2 baris ALL-CAPS `Bricolage Grotesque 800` di dalam area aman `1:1` (`y 480–700`, 4 kata total):
    - Baris 1 (`108 px`, `#FFF9E8`): **KANDANG ENTOK**
    - Baris 2 (`112 px`, `#FFD44D`): **ANTI BECEK!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 18 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan di samping kandang entok jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `18 kg × Rp35.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp630.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi kandang jadi.

---

## Scene 1 — Bangun Awal Pagar Bambu & Baskom Jadi Kubangan Lumpur (`00:00.0–00:11.0`, 26 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang melambai); *push-in* lembut menuju baskom minum yang berlumpur pada sore hari.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman tanah kosong berisi tumpukan bilah bambu pagar, baskom plastik terbuka, dan kotak anak entok; perakit 2-bone IK langsung menancapkan pagar bambu `3 × 2 m`.
  2. `00:03.6–00:07.4`: Perakit meletakkan baskom air terbuka di sudut tanah lalu melepas sepuluh ekor entok putih-hitam berpial merah ke dalam kandang.
  3. `00:07.4–00:11.0`: Langit beralih ke sore (OKLCH); kawanan entok mencipratkan air baskom ke segala arah hingga sekelilingnya berubah menjadi kubangan lumpur cokelat gelap dengan garis uap bau.
- **SFX:** Ketuk pancang bambu (`wood-stake` ×2), tuang air ke baskom (`water-pour`), kecipak lumpur (`water-splash`), *whoosh* kamera (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu tancapkan pagar bambu tiga meter, terus kamu lepas sepuluh entok, kamu sudah punya kandang entok. Tapi sorenya, wadah minumnya malah jadi kubangan lumpur bau.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu tancapkan pagar bambu tiga meter,` / `terus kamu lepas sepuluh entok,` / `kamu sudah punya kandang entok.` / `Tapi sorenya, wadah minumnya` / `malah jadi kubangan lumpur bau.`

---

## Scene 2 — Ronde 1 (Mekanisme Hero): Baskom Terbuka Becek → Ember Tertutup & Mangkuk Minum Otomatis Merah di Atas Kerikil (`00:11.0–00:20.4`, 22 kata)

- **Shot:** `macro cutaway` irisan 3-lapis dinding ember putih tertutup, sambungan mur hitam + karet putih, dan mangkuk minum otomatis merah di atas saluran kerikil mengisi `~76%` lebar frame.
- **Sub-beats visual:**
  1. `00:11.0–00:13.8`: Dalam potongan dekat, seekor entok mencelupkan paruh dan menginjak tepi baskom terbuka hingga cipratan membasahi tanah di sekitarnya.
  2. `00:13.8–00:17.2`: Tangan perakit 2-bone IK menyingkirkan baskom lalu memasang **ember putih tertutup** berderet **mangkuk minum otomatis merah berkatup pemberat** tepat di atas jalur kerikil drainase.
  3. `00:17.2–00:20.4`: Irisan X-Ray katup merah menampilkan air mengalir mengisi mangkuk hingga bobot air menurunkan mangkuk dan menutup katup karet otomatis; entok minum bersih tanpa tumpah dan tanah di samping tetap kering.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), kecipak baskom (`water-splash`), klik pasang mangkuk katup (`pvc-snap` ×2), air mengalir pendek (`water-pour`), klik lega (`tag-click`).
- **Narration:**
  Entok hobi mencipratkan air baskom terbuka. Kamu pasang ember bermangkuk minum otomatis merah di atas kerikil. Katupnya menutup saat penuh, lantai kering.
- **Captions (`46 px`, maks 2 baris):**
  `Entok hobi mencipratkan air baskom terbuka.` / `Kamu pasang ember bermangkuk minum` / `otomatis merah di atas kerikil.` / `Katupnya menutup saat penuh, lantai kering.`

---

## Scene 3 — Ronde 2 (Anti Bau & Amonia): Kotoran Tanah Bau & Lalat → Alas Sekam 10 cm, Kapur Dolomit & Probiotik EM4 (`00:20.4–00:29.8`, 22 kata)

- **Shot:** `close cutaway` irisan 3-lapis lantai tanah kandang (memperlihatkan penampang lapisan sekam padi 10 cm di atas tanah dan ember minum merah di tepi kanan).
- **Sub-beats visual:**
  1. `00:20.4–00:23.2`: Seminggu jalan; tumpukan kotoran basah di tanah telanjang mengeluarkan asap tipis bau amonia yang langsung dikerubungi lalat hitam.
  2. `00:23.2–00:26.8`: Perakit menaburkan **kapur dolomit putih**, menghamparkan **sekam padi kering keemasan setebal `10 cm`**, lalu menyemprotkan kabut halus **probiotik `EM4`** merata di atas sekam.
  3. `00:26.8–00:29.8`: Penampang memperlihatkan sekam menyerap lembap, uap bau amonia dan lalat lenyap, dan kaki entok melangkah bersih di atas alas sekam kering.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), tebar sekam & kapur (`pellet-scatter` ×2), semprot lembut (`tarp-rustle` pelan / kabut), klik bersih (`tag-click`).
- **Narration:**
  Seminggu jalan, kotoran di tanah bau amonia mengundang lalat. Kamu tebar sekam sepuluh senti, kapur dolomit, lalu semprot probiotik EM4. Bau hilang.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, kotoran di tanah` / `bau amonia mengundang lalat.` / `Kamu tebar sekam sepuluh senti,` / `kapur dolomit, lalu semprot probiotik EM4.` / `Bau hilang.`

---

## Scene 4 — Ronde 3 (Cuaca Hujan): Hujan Deras Membasahi Sekam → Atap Miring Berteritis Lebar di Area Tidur (`00:29.8–00:38.8`, 21 kata)

- **Shot:** `wide` sudut halaman di bawah langit mendung hujan deras (`#38465C` OKLCH, hujan miring, tanah luar menghitam basah).
- **Sub-beats visual:**
  1. `00:29.8–00:32.6`: Hujan deras mengguyur kandang terbuka tanpa atap; titik air menghantam hamparan sekam padi hingga menghitam basah dan entok meringkuk kedinginan.
  2. `00:32.6–00:35.8`: Perakit memasang empat tiang kayu dan merakit **atap miring berteritis lebar** menaungi area tidur kandang serta saluran air hujan keluar pagar.
  3. `00:35.8–00:38.8`: Air hujan meluncur rapi jatuh di luar teritis; alas sekam di bawah naungan tetap kering keemasan dan kawanan entok berteduh nyaman.
- **SFX:** Hujan deras (`rain-shower` lembut di bawah narasi), *whoosh* tarik lebar (`cam-whoosh`), ketuk rangka kayu (`wood-stake` ×2), air mengalir dari teritis (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air mengguyur membasahi alas sekam. Kamu bangun atap miring berteritis lebar di area tidur. Sekam tetap kering.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun,` / `air mengguyur membasahi alas sekam.` / `Kamu bangun atap miring berteritis lebar` / `di area tidur. Sekam tetap kering.`

---

## Scene 5 — Ronde 4 (Wajib Hemat Pakan Unggas): Biaya Pur Pabrikan Bikin Tekor → Cacahan Gedebog Pisang, Azolla & Dedak Fermentasi (`00:38.8–00:48.2`, 22 kata)

- **Shot:** `medium cutaway` meja racik pakan di sisi depan kandang entok (dua karung pur pabrikan cepat kempis di samping ember racikan lokal).
- **Sub-beats visual:**
  1. `00:38.8–00:41.6`: Masuk bulan kedua; kawanan entok yang tumbuh besar makan makin rakus hingga karung pur pabrikan di samping pagar cepat kempis kosong.
  2. `00:41.6–00:45.2`: Perakit mencampur potongan **cacahan gedebog pisang** segar, hamparan hijau **azolla**, dan **dedak fermentasi** dari ember tutup rapat ke dalam baskom aduk.
  3. `00:45.2–00:48.2`: Adonan pakan alternatif disajikan ke kandang; entok langsung menyerbu makan lahap sementara stok karung pur di samping bertahan jauh lebih awet.
- **SFX:** *Whoosh* geser kamera (`cam-whoosh`), tuang cacahan & dedak (`pellet-scatter` ×2), klik tutup ember (`pvc-snap`), klik hemat (`tag-click`).
- **Narration:**
  Masuk bulan kedua, ternyata biaya pur pabrikan bikin tekor. Kamu campur cacahan gedebog pisang, azolla, dan dedak fermentasi. Pakan jauh lebih hemat.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, ternyata biaya` / `pur pabrikan bikin tekor.` / `Kamu campur cacahan gedebog pisang,` / `azolla, dan dedak fermentasi.` / `Pakan jauh lebih hemat.`

---

## Scene 6 — Ronde 5 (Sanitasi Pakan): Entok Menginjak Wadah Pakan → Palung Bambu Tinggi Berpalang Atas (`00:48.2–00:57.2`, 21 kata)

- **Shot:** `close cutaway` sisi dalam area makan kandang menampilkan wadah rendah yang diinjak lalu diganti palung bambu belah berkaki tinggi dengan palang bambu di atasnya.
- **Sub-beats visual:**
  1. `00:48.2–00:51.0`: Entok berbadan besar naik menginjak baki pakan rendah di lantai sehingga adonan fermentasi berhamburan kotor tercampur sekam.
  2. `00:51.0–00:54.2`: Perakit mengangkat baki lalu memasang **palung bambu belah berkaki setinggi dada entok** dilengkapi **palang bambu pembatas di atasnya** agar kaki tidak bisa masuk.
  3. `00:54.2–00:57.2`: Kawanan entok menjulurkan kepala rapi di bawah palang atas, mematuk pakan sampai tandas bersih tanpa setetes pun terinjak tumpah.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), ketuk rakit palung bambu (`wood-stake` ×2), tuang pakan (`pellet-scatter`), klik bersih (`tag-click`).
- **Narration:**
  Masalahnya, entok sering naik menginjak wadah sampai pakan kotor terbuang. Kamu pasang palung bambu tinggi berpalang atas. Pakan bersih habis dilahap.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya, entok sering naik menginjak wadah` / `sampai pakan kotor terbuang.` / `Kamu pasang palung bambu tinggi` / `berpalang atas. Pakan bersih habis dilahap.`

---

## Scene 7 — Ronde 6 (Twist Khas Entok): Entok Terbang Melewati Pagar → Jaring Waring Hitam Atas & Pintu Samping (`00:57.2–01:06.6`, 22 kata)

- **Shot:** `medium-wide` bagian atas pagar bambu `3 × 2 m` dan atap rumah tetangga pada pagi cerah.
- **Sub-beats visual:**
  1. `00:57.2–01:00.2`: Suatu pagi, dua ekor entok remaja mengepakkan sayap kuat lalu terbang melompati pagar bambu rendah ke arah pekarangan tetangga.
  2. `01:00.2–01:03.6`: Perakit meninggikan tiang sudut lalu membentangkan **jaring waring hitam rapat menutup seluruh bagian atas kandang** serta memasang **pintu akses samping** berbingkai kayu.
  3. `01:03.6–01:06.6`: Seekor entok mencoba mengepak naik namun tertahan lembut oleh jaring waring dan turun kembali; perakit membuka-tutup pintu samping dengan mudah.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), kepak/bentang jaring (`fabric-net` ×2), ketuk tiang (`wood-stake`), klik pintu (`pvc-snap`).
- **Narration:**
  Suatu pagi, entok remaja malah terbang melewati pagar ke tetangga. Kamu bentangkan jaring waring hitam di atasnya plus pintu samping. Semua aman.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu pagi, entok remaja malah terbang` / `melewati pagar ke tetangga.` / `Kamu bentangkan jaring waring hitam` / `di atasnya plus pintu samping. Semua aman.`

---

## Scene 8 — Ronde 7 (Predator Malam): Tikus Menggali Kolong Pagar → Kawat Ram Tanam 25 cm & Gerendel Pintu (`01:06.6–01:15.8`, 22 kata)

- **Shot:** `close cutaway` potongan tanah batas bawah pagar bambu & pintu samping pada malam hari (langit OKLCH malam lembut, jendela rumah menyala hangat).
- **Sub-beats visual:**
  1. `01:06.6–01:09.4`: Malam hari tiba; seekor tikus besar terlihat menggali lubang tepat di bawah celah pagar bambu sambil mengintip ke arah kawanan entok yang tidur.
  2. `01:09.4–01:12.8`: Perakit menggali parit tipis keliling pagar, menanam **kawat ram galvanis sedalam `25 cm`** hingga terkunci rapat di tanah, lalu **mengunci gerendel pintu samping**.
  3. `01:12.8–01:15.8`: Tikus mencoba mencakar bawah pagar namun membentur kawat ram tertanam lalu berbalik kabur; di dalam kandang kawanan entok tidur tenang.
- **SFX:** *Whoosh* masuk (`cam-whoosh`), gali tanah (`dig-soil`), pasang kawat ram (`fabric-net`), klik gerendel pintu (`pvc-snap`), klik aman (`tag-click`).
- **Narration:**
  Giliran malam tiba, tikus menggali kolong pagar. Kamu tanam kawat ram dua puluh lima senti keliling, lalu kunci gerendel pintunya. Malam tenang.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran malam tiba, tikus menggali kolong pagar.` / `Kamu tanam kawat ram dua puluh lima senti` / `keliling, lalu kunci gerendel pintunya.` / `Malam tenang.`

---

## Scene 9 — Sistem Stabil Berjalan (`01:15.8–01:23.0`, 17 kata)

- **Shot:** `wide` gerak geser (*lateral pan*) menyeluruh memeluk kandang entok kering `3 × 2 m` yang matang melewati gerimis singkat kembali ke cahaya matahari cerah.
- **Sub-beats visual:**
  1. `01:15.8–01:19.4`: Gerimis singkat meluncur bersih dari atap miring berteritis lebar sementara alas sekam keemasan tetap kering, jaring waring atas rapat, dan kawat ram bawah kokoh.
  2. `01:19.4–01:23.0`: Matahari pagi kembali menyinari halaman; entok putih-hitam gemuk minum tenang di mangkuk otomatis merah dan mematuk bersih di palung bambu berpalang.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), gerimis singkat (`rain-shower` sangat pelan), klik stabil (`tag-click`), suasana halaman (`yard-ambience`).
- **Narration:**
  Sekarang, mau panas atau hujan, kandang kering tanpa bau, minum otomatis bersih, dan entok tumbuh gemuk tenang.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau panas atau hujan,` / `kandang kering tanpa bau, minum otomatis bersih,` / `dan entok tumbuh gemuk tenang.`

---

## Scene 10 — Panen Perdana 18 kg & Estimasi Nilai Kotor (`01:23.0–01:35.0`, 28 kata)

- **Shot:** `medium` di samping kandang entok kering jadi sebagai *landmark* utama; timbangan gantung berkeranjang bambu berisi entok panen mengisi `>= 45%` lebar frame.
- **Sub-beats visual:**
  1. `01:23.0–01:26.4`: Pintu samping terbuka; perakit memasukkan entok gemuk siap potong ke keranjang timbangan gantung sampai jarum berayun menunjuk `18 kg` (panen 10 ekor usia 4 bulan).
  2. `01:26.4–01:30.0`: Pada kata `"delapan belas kilo"`, **tag kertas harga `400 px`** tergantung tali pada paku palang timbangan turun dengan ayunan pegas teredam (`0,2 dtk + 0,5 dtk`) menampilkan `18 kg`, lalu `× Rp35.000` pada `"tiga puluh lima ribu"`.
  3. `01:30.0–01:35.0`: Chip kuning `≈ Rp630.000` menyala pop pada `"enam ratus tiga puluh ribu"` bersama catatan 2 baris `estimasi harga pengepul` / `Des 2026`, ditahan `>= 3,2 dtk` (1×) sementara narasi menyampaikan caveat kotor belum potong pakan dan beda tiap daerah.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), denting rantai timbangan (`scale-chain`), klik paku tag (`tag-click`), klik harga (`pvc-snap`), pop total estimasi (`tag-pop`).
- **Narration:**
  Bulan keempat, panennya sekitar delapan belas kilo. Di pengepul tiga puluh lima ribu per kilo, kotornya enam ratus tiga puluh ribu, belum potong pakan dan beda tiap daerah.
- **Captions (`46 px`, maks 2 baris):**
  `Bulan keempat, panennya sekitar delapan belas kilo.` / `Di pengepul tiga puluh lima ribu per kilo,` / `kotornya enam ratus tiga puluh ribu,` / `belum potong pakan dan beda tiap daerah.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:35.0–01:44.4`, 21 kata)

- **Shot:** `wide` (`pull-out`) 5-lapis paralaks senja keemasan (langit OKLCH senja hangat, bukit, rumah tetangga bercahaya hangat, pohon pisang melambai, dan kunang-kunang senja).
- **Sub-beats visual:**
  1. `01:35.0–01:39.6`: Kamera mundur lebar memeluk kandang entok kering `3 × 2 m` lengkap (pagar bambu & kawat ram tanam, ember putih bermangkuk minum merah otomatis, alas sekam kering, atap miring berteritis lebar, palung bambu berpalang, dan jaring waring atas berpintu samping).
  2. `01:39.6–01:44.4`: Saat pertanyaan penutup terucap, tiga kata berurutan **bikin di halaman** terkunci kuning (`#FFD44D`) hingga akhir baris dan pegangan akun `@bikindihalaman.id` muncul halus di bawah caption tanpa menutupi kandang jadi.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana halaman senja tenang (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kandang entok kering minum otomatis di halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kandang entok kering` / `minum otomatis di halaman.` / `Habis ini, apa lagi yang mau kamu` / `<span class="hl">bikin di halaman</span>?` + fade-in `@bikindihalaman.id`
