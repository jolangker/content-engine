# Bikin Kolam Ikan Bawal Air Tawar Anti Mati Lampu di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 14 — Editorial v12 / Visual v7)
- **Pillar:** *Backyard ponds* (rotates cleanly after *Related backyard builds* `kebun-seledri-pengabut-halaman` & `kandang-ayam-petelur-mini` and *Hatchery and stock* `kandang-koloni-lovebird-halaman`)
- **Affiliate mode:** `off` (purely editorial fallback per user instruction `"jika affiliate blocker, lanjut tanpa affiliate program"` after Shopee Custom Link modal blocked `affiliate.py shorten`). Zero brand/store names, zero spoken CTAs, zero affiliate URLs.
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kolam terpal bundar diameter `2 m × tinggi 1 m` (*Colossoma macropomum*, `100` bibit awal) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `boards/budidaya-di-halaman/AUDIO.json`) + `align_narration.py` via Colab GPU; BGM `none`; SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **245 kata lisan** (`27 + 23 + 23 + 21 + 22 + 22 + 22 + 22 + 17 + 25 + 21`). Pada laju rencana `2,35–2,40 kata/dtk` setara `102,1–104,3 dtk` narasi mentah + ~3,0 dtk jeda antaradegan ≈ **`105–107 dtk` komposisi 1×** (`fits: true` di tengah rentang `[90,0; 112,5]` dtk), menghasilkan **`~84–86 dtk`** pada ekspor `1,25×` / 30 fps.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal kolam bundar & mati lampu + 7 ronde masalah–perbaikan satu-sebab [14 kejadian] termasuk 3 bottleneck lapangan berat & 1 ronde hemat pelet pakan hijauan + 1 uji sistem stabil + 1 adegan timbang panen perdana 20 kg & estimasi nilai kotor dengan caveat + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (**Thumbnail D — X-Ray Secret Spotlight**) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Terpal bundar** (putih hangat `#FFF9E8`)
  - Baris 2: **panen 20 kg** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, Visual v7 Thumbnail D — X-Ray Secret Spotlight, tanpa *end card* di dalam video):**
  - Komposisi penuh 100% lebar diorama 2.5D kolam bawal bundar jadi di bawah langit cerah (`#428CB0 → #8BC2C8 → #F9E3A6`, tanpa scrim gelap dan tanpa belahan diagonal) menampilkan ikan bawal perut kemerahan, atap bambu paranet, ring pakan hijauan, dan pipa overflow/pembuangan tengah.
  - Lingkaran sorot putus-putus kuning `#FFD44D` + panah lengkung kuning + pill miring `ALAT INI!` (`<= 2` kata) mengarah langsung ke **pompa aerator AC/DC cadangan baterai** hitam kokoh dengan indikator baterai menyala dan selang menuju dua batu udara bergelembung deras.
  - Judul 2 baris ALL-CAPS `Bricolage Grotesque 800` di dalam area aman `1:1` (`y 480–700`, 5 kata total):
    - Baris 1 (`108 px`, `#FFF9E8`): **KOLAM BAWAL**
    - Baris 2 (`112 px`, `#FFD44D`): **ANTI MATI LAMPU!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 20 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan di samping kolam bawal jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `20 kg × Rp20.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp400.000`
  - Catatan (`28 px`, 2 baris): `estimasi pengepul` / `2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi kolam jadi.

---

## Scene 1 — Bangun Awal Kolam Bundar & Listrik Padam Malam (`00:00.0–00:11.4`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang melambai); *push-in* ke permukaan air saat malam padam ketika ikan bawal naik megap-megap.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman tanah kosong berisi gulungan kawat wiremesh, lipatan terpal biru tipis, dan ember bibit bawal; perakit 2-bone IK langsung melingkarkan rangka wiremesh diameter dua meter.
  2. `00:03.6–00:07.6`: Perakit membentangkan terpal biru, mengisi air jernih, dan menebar seratus bibit ikan bawal perak berperut kemerahan ke dalam kolam bundar.
  3. `00:07.6–00:11.4`: Langit beralih malam (OKLCH), lampu jendela rumah tiba-tiba padam total (`mati lampu`), aerator biasa di samping kolam berhenti, dan gerombolan bawal segera naik megap-megap ke permukaan.
- **SFX:** Ketuk rangka wiremesh (`wood-stake`), bentang terpal (`tarp-rustle`), tuang air & tebar bibit (`water-pour` + `water-splash`), *whoosh* kamera (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu lingkarkan wiremesh dua meter, kemudian kamu pasang terpal dan tebar bawal, kamu sudah punya kolam bawal. Tapi pas listrik padam, ikannya langsung megap-megap di atas.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu lingkarkan wiremesh dua meter,` / `kemudian kamu pasang terpal dan tebar bawal,` / `kamu sudah punya kolam bawal.` / `Tapi pas listrik padam,` / `ikannya langsung megap-megap di atas.`

---

## Scene 2 — Ronde 1: Aerator Biasa Mati Saat Padam → Pompa Aerator AC/DC Cadangan Baterai (`00:11.4–00:20.8`, 22 kata)

- **Shot:** `macro cutaway` irisan 3-lapis dinding kolam & bangku pompa samping (`housing-back -> active-mechanism -> housing-front-cutaway`) mengisi `~74%` lebar frame di malam padam listrik.
- **Sub-beats visual:**
  1. `00:11.4–00:14.2`: Di malam gelap rumah padam, aerator biasa terdiam tanpa gelembung sementara bawal berkerumun cemas di permukaan air yang tipis oksigen.
  2. `00:14.2–00:17.8`: Tangan perakit 2-bone IK mengganti unit dengan **pompa aerator AC/DC cadangan baterai** hitam kokoh bergagang atas dan layar indikator baterai, lalu menyambungkan cabang selang ke dua batu udara dasar.
  3. `00:17.8–00:20.8`: Meskipun rumah tetap gelap mati lampu, indikator baterai otomatis menyala terang dan dua kolom gelembung halus menyembur deras dari dasar kolam; bawal kembali turun berenang tenang.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), klik pasang pompa & selang (`pvc-snap` ×2), gelembung aerator deras (`water-bubbles` lembut), klik lega (`tag-click`).
- **Narration:**
  Tanpa listrik, aerator biasa mati, oksigen anjlok. Kamu ganti pompa aerator AC DC cadangan baterai dua batu udara. Listrik padam, oksigen tetap deras.
- **Captions (`46 px`, maks 2 baris):**
  `Tanpa listrik, aerator biasa mati, oksigen anjlok.` / `Kamu ganti pompa aerator AC DC` / `cadangan baterai dua batu udara.` / `Listrik padam, oksigen tetap deras.`

---

## Scene 3 — Ronde 2: Gigi Tajam Bawal Menggigit Lipatan Terpal → Karpet Talang & Terpal A20 Tegang (`00:20.8–00:30.2`, 22 kata)

- **Shot:** `close cutaway` sisi dalam lipatan dinding terpal kolam bundar dan tanah samping yang merembes basah (`~70%` lebar frame, pompa AC/DC tetap terlihat di tepi).
- **Sub-beats visual:**
  1. `00:20.8–00:23.8`: Seminggu jalan; potongan dekat memperlihatkan permukaan air menyusut dengan tanah luar menghitam basah, sementara bawal bergigi tajam menggerogoti lipatan longgar terpal tipis hingga berlubang kecil.
  2. `00:23.8–00:27.2`: Perakit melapisi bagian dalam rangka wiremesh dengan **karpet talang** mulus lalu menarik kencang **terpal tebal A20** hingga rata tegang tanpa satu pun lipatan longgar.
  3. `00:27.2–00:30.2`: Air terisi penuh kembali; bawal melintas halus menyusuri dinding licin tanpa celah gigitan dan garis air bertahan mantap.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), tetes rembesan (`water-drain` pendek), bentang karpet talang & terpal tebal (`tarp-rustle` ×2), klik rapat (`tag-click`).
- **Narration:**
  Seminggu jalan, air surut karena lipatan terpal bolong digigit bawal. Kamu pasang karpet talang dan terpal A dua puluh tegang. Air bertahan.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, air surut karena lipatan terpal` / `bolong digigit bawal.` / `Kamu pasang karpet talang dan terpal` / `A dua puluh tegang. Air bertahan.`

---

## Scene 4 — Ronde 3: Terik Tengah Hari Bikin Air Panas → Atap Bambu Paranet 50% (`00:30.2–00:39.0`, 21 kata)

- **Shot:** `wide` sudut halaman di bawah terik matahari tengah hari (OKLCH langit silau keemasan, riak gelombang panas, bawal lesu di dasar).
- **Sub-beats visual:**
  1. `00:30.2–00:33.0`: Matahari tepat di atas kepala memanaskan air kolam terbuka; pelet yang mengapung dibiarkan tak tersentuh oleh bawal yang malas bergerak.
  2. `00:33.0–00:36.2`: Perakit menancapkan tiang rangka bambu di sisi kolam lalu membentangkan **atap paranet 50%** miring rapi di atas kolam bundar.
  3. `00:36.2–00:39.0`: Cahaya berbintik teduh (*dappled light*) menyelimuti permukaan air; suhu turun adem dan kawanan bawal kembali menyambar pakan dengan lincah.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), ketuk tiang bambu (`wood-stake` ×2), bentang paranet (`fabric-net`), tabur pakan (`pellet-scatter`), klik adem (`tag-click`).
- **Narration:**
  Pas tengah hari, air kepanasan bikin bawal malas makan. Kamu pasang atap bambu paranet lima puluh persen. Air adem, makan lahap.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, air kepanasan` / `bikin bawal malas makan.` / `Kamu pasang atap bambu paranet` / `lima puluh persen. Air adem, makan lahap.`

---

## Scene 5 — Ronde 4 (Hemat Pakan): Biaya Pelet Membengkak → Ring Pipa Apung Azolla, Kangkung & Daun Talas Layu (`00:39.0–00:48.4`, 22 kata)

- **Shot:** `medium cutaway` separuh atas permukaan kolam & meja persiapan samping (tumpukan karung pelet kosong di pinggir halaman sebagai bukti tekanan biaya).
- **Sub-beats visual:**
  1. `00:39.0–00:42.0`: Masuk bulan kedua; dua karung pelet pabrikan di samping kolam cepat menipis kosong sementara bawal yang membesar makan semakin rakus.
  2. `00:42.0–00:45.4`: Perakit mengapungkan **ring pipa PVC bulat** di permukaan kolam lalu menebarkan **azolla hijau**, cacahan **kangkung**, dan potongan **daun talas yang sudah dilayukan** di dalam lingkaran ring.
  3. `00:45.4–00:48.4`: Hijauan tertahan rapi di dalam ring tanpa menyebar mengotori kolam; kawanan bawal menyambar lahap daun dan azolla sehingga jatah pelet harian berkurang nyata.
- **SFX:** *Whoosh* geser kamera (`cam-whoosh`), klik ring PVC di air (`pvc-snap` + `water-splash`), tabur hijauan (`pellet-scatter`), kecipak makan (`water-splash`), klik hemat (`tag-click`).
- **Narration:**
  Masuk bulan kedua, ternyata biaya pelet makin berat. Kamu apungkan ring pipa berisi azolla, kangkung, dan daun talas layu. Pelet lebih hemat.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, ternyata biaya` / `pelet makin berat.` / `Kamu apungkan ring pipa berisi azolla,` / `kangkung, dan daun talas layu.` / `Pelet lebih hemat.`

---

## Scene 6 — Ronde 5: Hujan Deras Meluap → Pipa Overflow Berkasa 70 cm (`00:48.4–00:57.4`, 21 kata)

- **Shot:** `close cutaway` sisi kanan dinding atas kolam bundar di bawah langit hujan badai (`#38465C` OKLCH, hujan miring deras, tanah menghitam basah).
- **Sub-beats visual:**
  1. `00:48.4–00:51.2`: Hujan deras mengguyur halaman; muka air kolam naik cepat mendekati bibir terpal sehingga beberapa bawal nyaris terbawa arus tepi.
  2. `00:51.2–00:54.6`: Tangan perakit memasang **pipa overflow PVC berkasa halus** pada ketinggian `70 cm` menyisakan ruang aman di bibir atas kolam, diarahkan ke saluran samping.
  3. `00:54.6–00:57.4`: Air hujan berlebih mengalir lancar keluar lewat ujung pipa sementara saringan kasa halus menahan seluruh bawal tetap aman di dalam kolam.
- **SFX:** Hujan deras (`rain-shower` lembut di bawah narasi), *whoosh* kamera (`cam-whoosh`), pasang pipa overflow (`pvc-snap`), air mengalir keluar (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air meluap ke bibir terpal. Kamu pasang pipa overflow berkasa setinggi tujuh puluh senti. Air keluar, bawal aman.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun,` / `air meluap ke bibir terpal.` / `Kamu pasang pipa overflow berkasa` / `setinggi tujuh puluh senti. Air keluar, bawal aman.`

---

## Scene 7 — Ronde 6: Sisa Daun & Kotoran Mengendap → Keran Pembuangan Dasar Tengah ke Bedengan (`00:57.4–01:06.6`, 22 kata)

- **Shot:** `macro cutaway` dasar kerucut tengah kolam bundar (`central drain`), pipa bawah tanah, keran merah samping, dan bedengan sayur di sisi kanan.
- **Sub-beats visual:**
  1. `00:57.4–01:00.4`: Potongan dasar memperlihatkan endapan gelap kotoran dan serpihan daun terkumpul di tengah dasar kolam bundar membuat air bawah mengeruh kecokelatan.
  2. `01:00.4–01:03.6`: Tangan perakit memutar buka **keran pembuangan dasar tengah** (`central drain` berkeran merah); aliran pusaran membawa lumpur gelap keluar melalui pipa menuju **bedengan sayur kangkung** di samping kolam.
  3. `01:03.6–01:06.6`: Keran ditutup rapat kembali dan air bersih ditambah; dasar kolam kembali bersih sementara bedengan sayur di samping tampak subur hijau.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), putar keran (`pvc-snap`), kuras lumpur mengalir (`water-drain`), tambah air segar (`water-pour` pendek), klik bersih (`tag-click`).
- **Narration:**
  Masalahnya, sisa daun dan kotoran mengendap di dasar. Kamu buka keran pembuangan tengah ke bedengan sayur. Dasar bersih, air jernih lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya, sisa daun dan kotoran` / `mengendap di dasar.` / `Kamu buka keran pembuangan tengah` / `ke bedengan sayur. Dasar bersih, air jernih lagi.`

---

## Scene 8 — Ronde 7: Kucing & Bawal Melompat → Tutup Waring Bingkai Bambu Engsel (`01:06.6–01:15.4`, 21 kata)

- **Shot:** `medium-wide` bibir atas kolam bundar pada pagi cerah (tampak jejak kaki kucing di tepi dan bedengan sayur + pompa AC/DC tetap terlihat utuh).
- **Sub-beats visual:**
  1. `01:06.6–01:09.4`: Suatu pagi, tampak bekas tapak kucing di tepi rangka dan seekor bawal kaget melompat tinggi hampir melewati bibir kolam.
  2. `01:09.4–01:12.6`: Perakit memasang **tutup jaring waring gelap berbingkai bambu berengsel** pas di lingkar atas kolam, lalu mendemonstrasikan separuh tutupnya mudah dibuka lipat untuk pakan dan panen.
  3. `01:12.6–01:15.4`: Seekor kucing kampung mendekat namun langsung tertahan jaring kencang dan mundur; tutup engsel kembali siap dibuka kapan saja saat panen.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), kecipak lompatan (`water-splash`), ketuk bingkai bambu (`wood-stake`), bentang jaring waring (`fabric-net`), klik kunci engsel (`pvc-snap`).
- **Narration:**
  Suatu pagi, ada jejak kucing dan bawal melompat keluar. Kamu pasang tutup waring bingkai bambu berengsel. Aman dan gampang dibuka saat panen.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu pagi, ada jejak kucing` / `dan bawal melompat keluar.` / `Kamu pasang tutup waring bingkai bambu berengsel.` / `Aman dan gampang dibuka saat panen.`

---

## Scene 9 — Sistem Stabil Berjalan (`01:15.4–01:22.8`, 17 kata)

- **Shot:** `wide` sudut halaman memperlihatkan satu kesatuan utuh kolam bawal bundar yang matang (peralihan cerah berbintik paranet ke hujan ringan & kedip listrik singkat tanpa gangguan).
- **Sub-beats visual:**
  1. `01:15.4–01:19.0`: Di bawah atap bambu paranet dan tutup waring engsel, hujan singkat turun lalu pipa overflow berkasa mengalirkan kelebihan air dengan rapi; terpal A20 tetap tegang utuh.
  2. `01:19.0–01:22.8`: Lampu rumah sempat berkedip padam sesaat namun pompa aerator AC/DC langsung menjaga dua kolom gelembung tetap deras; air jernih di atas dasar bersih dan kawanan bawal ukuran seragam berenang lincah di sekitar ring hijauan.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), hujan ringan singkat (`rain-shower` sangat pelan), gelembung aerator stabil (`water-bubbles` sangat pelan), klik stabil (`tag-click`), suasana halaman (`yard-ambience`).
- **Narration:**
  Sekarang, mau panas, hujan, atau listrik padam, air jernih, terpal utuh, oksigen deras, dan bawal tumbuh seragam.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau panas, hujan, atau listrik padam,` / `air jernih, terpal utuh, oksigen deras,` / `dan bawal tumbuh seragam.`

---

## Scene 10 — Panen Perdana 20 kg & Estimasi Nilai Kotor (`01:22.8–01:34.0`, 25 kata)

- **Shot:** `medium` di samping kolam bawal bundar jadi sebagai *landmark* utama; timbangan gantung berkeranjang berisi panen ikan bawal perak-merah mengisi `>= 45%` lebar frame.
- **Sub-beats visual:**
  1. `01:22.8–01:26.0`: Tutup waring engsel terbuka separuh; perakit menyerok bawal ukuran konsumsi sehat dari kolam dan memindahkannya ke keranjang timbangan gantung sampai jarum berayun menunjuk angka panen.
  2. `01:26.0–01:29.4`: Pada kata `"dua puluh kilo"`, **tag kertas harga `400 px`** tergantung tali pada paku palang timbangan turun dengan ayunan pegas teredam (`0,2 dtk + 0,5 dtk`) menampilkan `20 kg`, lalu `× Rp20.000` pada `"dua puluh ribu"`.
  3. `01:29.4–01:34.0`: Chip kuning `≈ Rp400.000` menyala pop pada `"empat ratus ribu"` bersama catatan 2 baris `estimasi pengepul / 2026`, lalu ditahan `>= 3,0 dtk` (1×) sementara narasi menyampaikan caveat kotor belum potong pakan dan beda tiap daerah.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), kecipak serok panen (`water-splash`), denting rantai timbangan (`scale-chain`), klik paku tag (`tag-click`), klik harga (`pvc-snap`), pop total estimasi (`tag-pop`).
- **Narration:**
  Bulan kelima, panennya sekitar dua puluh kilo. Di pengepul dua puluh ribu per kilo, kotornya empat ratus ribu, belum potong pakan dan beda tiap daerah.
- **Captions (`46 px`, maks 2 baris):**
  `Bulan kelima, panennya sekitar dua puluh kilo.` / `Di pengepul dua puluh ribu per kilo,` / `kotornya empat ratus ribu,` / `belum potong pakan dan beda tiap daerah.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:34.0–01:43.0`, 21 kata)

- **Shot:** `wide` (`pull-out`) 5-lapis paralaks senja keemasan (langit OKLCH senja hangat, bukit, rumah tetangga bercahaya hangat, pohon pisang melambai, kunang-kunang, dan bedengan sayur subur).
- **Sub-beats visual:**
  1. `01:34.0–01:38.4`: Kamera mundur lebar memeluk kolam bawal bundar lengkap (rangka wiremesh 2 m, terpal A20 tegang, pompa aerator AC/DC menyala dengan gelembung deras, atap paranet 50%, ring hijauan, pipa overflow berkasa, keran pembuangan tengah ke bedengan, dan tutup waring engsel) di sudut halaman senja.
  2. `01:38.4–01:43.0`: Saat pertanyaan penutup terucap, tiga kata berurutan **bikin di halaman** terkunci kuning (`#FFD44D`) hingga akhir baris dan pegangan akun `@bikindihalaman.id` muncul halus di bawah caption tanpa menutupi kolam jadi.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana halaman senja tenang (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kolam bawal tahan mati lampu di halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kolam bawal` / `tahan mati lampu di halaman.` / `Habis ini, apa lagi yang mau kamu` / `<span class="hl">bikin di halaman</span>?` + fade-in `@bikindihalaman.id`
