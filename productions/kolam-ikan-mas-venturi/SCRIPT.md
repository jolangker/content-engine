# Bikin Kolam Ikan Mas Arus Venturi di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 14 — Editorial v12 / Visual v7)
- **Pillar:** *Backyard ponds* (rotates cleanly back to the board's core anchor pillar after *Feed and harvest* `drum-tauge-otomatis-halaman`, *Related backyard builds* `kebun-timun-dutch-bucket-halaman`, and *Hatchery and stock* `bak-pemijahan-gurame-halaman`)
- **Affiliate boundary:** Mode afiliasi Shopee aktif (`topic-first`, 1 item hero: *Venturi Injector Kolam Koi Hidroponik Aerasi Oksigen Otomatis 1/2 3/4 1 Inch Drat PVC*, tracked URL `https://s.shopee.co.id/8KrkvBuGzl` dicatat di `EPISODE.md` dan `CONTENT_PACKAGE.md`). Di dalam video, alat disebut murni secara fungsional (*injektor venturi keran merah*) tanpa nama merek/toko, tanpa logo, tanpa harga beli alat, dan tanpa ajakan klik tautan lisan.
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kolam terpal rangka kayu kaso `2 × 1,5 × 0,9 m` (*Cyprinus carpio*, `75` bibit awal `5–8 cm`) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `boards/budidaya-di-halaman/AUDIO.json`) + `align_narration.py` via Colab GPU; BGM `none`; SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **245 kata lisan** (`27 + 21 + 23 + 20 + 22 + 22 + 22 + 22 + 17 + 28 + 21`). Pada laju rencana `2,35–2,40 kata/dtk` setara `102,1–104,3 dtk` narasi mentah + `~3,5 dtk` jeda antaradegan ≈ **`105–108 dtk` komposisi 1×** (`fits: true` di tengah rentang `[90,0; 112,5]` dtk), menghasilkan **`~84–86 dtk`** pada ekspor `1,25×` / 30 fps.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal kolam rangka kayu & ikan megap-megap + 7 ronde masalah–perbaikan satu-sebab [14 kejadian] termasuk 4 bottleneck lapangan berat & 1 ronde hemat pelet maggot BSF + azolla fermentasi + 1 uji sistem stabil + 1 adegan timbang panen perdana 15 kg & estimasi nilai kotor dengan caveat + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (**Thumbnail D — X-Ray Secret Spotlight**) diserahkan terpisah.
- **Formula:** `premature-build-turn`

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Rangka kayu** (putih hangat `#FFF9E8`)
  - Baris 2: **panen 15 kg** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, Visual v7 Thumbnail D — X-Ray Secret Spotlight, tanpa *end card* di dalam video):**
  - Komposisi penuh 100% lebar diorama 2.5D kolam ikan mas rangka kayu kaso jadi di bawah langit cerah (`#428CB0 → #8BC2C8 → #F9E3A6`, tanpa scrim gelap dan tanpa belahan diagonal) menampilkan kawanan ikan mas jingga keemasan berenang lincah, tong filter samping, atap bambu paranet, pipa overflow berkasa, dan tutup waring engsel.
  - Lingkaran sorot putus-putus kuning `#FFD44D` + panah lengkung kuning + pill miring `PIPA INI!` (`<= 2` kata) mengarah langsung ke **injektor venturi PVC hitam berbentuk T dengan pipa isap vertikal berkeran bola abu-merah** yang menyemburkan kerucut gelembung mikro putih pekat ke dalam air kolam.
  - Judul 2 baris ALL-CAPS `Bricolage Grotesque 800` di dalam area aman `1:1` (`y 480–700`, 5 kata total):
    - Baris 1 (`108 px`, `#FFF9E8`): **KOLAM IKAN MAS**
    - Baris 2 (`112 px`, `#FFD44D`): **OKSIGEN DERAS!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 15 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan di samping kolam ikan mas jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `15 kg × Rp23.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp345.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi kolam jadi.

---

## Scene 1 — Bangun Awal Kolam Rangka Kayu & Ikan Megap-Megap Pagi (`00:00.0–00:11.4`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang melambai); *push-in* lembut ke permukaan air saat pagi berikutnya ketika ikan mas naik megap-megap.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman tanah kosong berisi tumpukan kaso kayu cokelat madu, lipatan terpal biru, dan ember benih ikan mas jingga; perakit 2-bone IK langsung merakit rangka kayu persegi `2 × 1,5 m`.
  2. `00:03.6–00:07.6`: Perakit membentangkan terpal biru rapi ke dalam rangka kayu, mengisi air jernih, dan menebar tujuh puluh lima benih ikan mas jingga keemasan ke dalam kolam.
  3. `00:07.6–00:11.4`: Langit beralih ke pagi berikutnya (OKLCH); permukaan air kolam terpal tampak diam tanpa arus dan seluruh ikan mas langsung berkumpul megap-megap cemas di permukaan.
- **SFX:** Ketuk rangka kayu (`wood-stake` ×2), bentang terpal (`tarp-rustle`), tuang air & tebar benih (`water-pour` + `water-splash`), *whoosh* kamera (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu rakit kayu dua meter, begitu kamu bentang terpal dan tebar benih, kamu sudah punya kolam ikan mas. Tapi besok paginya, ikannya langsung megap-megap di atas.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu rakit kayu dua meter,` / `begitu kamu bentang terpal dan tebar benih,` / `kamu sudah punya kolam ikan mas.` / `Tapi besok paginya,` / `ikannya langsung megap-megap di atas.`

---

## Scene 2 — Ronde 1 (Hero Affiliate): Air Diam Minim Oksigen → Pompa Sirkulasi & Injektor Venturi Keran Merah (`00:11.4–00:20.4`, 21 kata)

- **Shot:** `macro cutaway` irisan 3-lapis dinding kolam & ujung pipa balik (`housing-back -> active-mechanism -> housing-front-cutaway`) mengisi `~74%` lebar frame agar mekanisme isap udara Venturi terbaca sangat jelas.
- **Sub-beats visual:**
  1. `00:11.4–00:14.2`: Di dalam potongan air kolam yang tenang tak bergerak, oksigen terlarut menipis dan ikan mas jingga mengapung cemas di permukaan air.
  2. `00:14.2–00:17.4`: Tangan perakit 2-bone IK menempatkan pompa sirkulasi di sudut kolam lalu memasang **injektor venturi PVC hitam berbentuk T** berujung miring dengan **pipa isap vertikal dan keran bola abu-merah** pada pipa balik, lalu memutar keran merahnya terbuka.
  3. `00:17.4–00:20.4`: Aliran air bertekanan melesat melewati tenggorokan pipa venturi, menyedot udara luar otomatis lewat pipa tegak keran merah tanpa aerator tambahan, dan menyemburkan kerucut gelembung mikro putih pekat serta arus melingkar yang membuat ikan mas turun berenang segar.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), pasang pompa & klik injektor venturi (`pvc-snap` ×2), semburan gelembung mikro deras (`water-bubbles` lembut), klik lega (`tag-click`).
- **Narration:**
  Air diam bikin oksigen cepat menipis. Kamu pasang pompa sirkulasi berujung injektor venturi keran merah. Gelembung halus menyembur deras.
- **Captions (`46 px`, maks 2 baris):**
  `Air diam bikin oksigen cepat menipis.` / `Kamu pasang pompa sirkulasi berujung` / `injektor venturi keran merah.` / `Gelembung halus menyembur deras.`

---

## Scene 3 — Ronde 2: Ikan Mengaduk Kotoran Keruh Beramonia → Tong Filter Samping Jaring Nelayan & Bioball (`00:20.4–00:29.8`, 23 kata)

- **Shot:** `close cutaway` sisi kiri kolam rangka kayu dan tong filter biru samping (irisan 3-lapis menampilkan lapisan media di dalam tong, pompa & pipa venturi tetap terlihat di tepi kanan).
- **Sub-beats visual:**
  1. `00:20.4–00:23.4`: Seminggu jalan; sifat alami ikan mas yang suka mengaduk dasar melontarkan endapan kotoran dan sisa pakan sehingga air kolam mengeruh kecokelatan dengan uap/tanda amonia.
  2. `00:23.4–00:26.8`: Perakit menempatkan **tong filter samping** di sebelah rangka kayu, menyusun lapisan **jaring nelayan** di atas dan tumpukan **bioball hitam** di bawah, lalu menghubungkan selang dari pompa ke tong filter sebelum kembali menuju pipa venturi.
  3. `00:26.8–00:29.8`: Air keruh mengalir melewati jaring penangkap kotoran dan bioball pengurai amonia, keluar bening ke injektor venturi sehingga air kolam kembali jernih biru toska.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), letakkan tong & sambung pipa (`pvc-snap` ×2), aliran air masuk filter (`water-pour` pendek), klik bersih (`tag-click`).
- **Narration:**
  Seminggu jalan, ikan mengaduk kotoran sampai air keruh beramonia. Kamu sambungkan tong filter jaring nelayan dan bioball ke jalur pompa. Air kembali jernih.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, ikan mengaduk kotoran` / `sampai air keruh beramonia.` / `Kamu sambungkan tong filter jaring nelayan` / `dan bioball ke jalur pompa.` / `Air kembali jernih.`

---

## Scene 4 — Ronde 3: Terik Tengah Hari Bikin Air Panas → Atap Bambu Paranet 50% (`00:29.8–00:38.4`, 20 kata)

- **Shot:** `wide` sudut halaman di bawah terik matahari tengah hari (OKLCH langit silau keemasan, pita gelombang panas, ikan mas melambat di dasar).
- **Sub-beats visual:**
  1. `00:29.8–00:32.6`: Matahari terik tepat di atas kepala memanaskan kolam terbuka; pelet terapung dibiarkan mengambang sementara ikan mas lesu di dasar air hangat.
  2. `00:32.6–00:35.6`: Perakit menancapkan empat tiang bambu di sisi rangka kayu lalu membentangkan **atap paranet lima puluh persen** miring rapi menaungi kolam dan tong filter.
  3. `00:35.6–00:38.4`: Cahaya berbintik teduh (*dappled light*) menyelimuti permukaan air; suhu turun sejuk dan ikan mas jingga kembali menyambar pakan dengan lahap.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), ketuk tiang bambu (`wood-stake` ×2), bentang paranet (`fabric-net`), tabur pakan (`pellet-scatter`), klik adem (`tag-click`).
- **Narration:**
  Pas tengah hari, air kepanasan bikin ikan malas makan. Kamu pasang atap bambu paranet lima puluh persen. Air adem, makan lahap.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, air kepanasan` / `bikin ikan malas makan.` / `Kamu pasang atap bambu paranet` / `lima puluh persen. Air adem, makan lahap.`

---

## Scene 5 — Ronde 4 (Hemat Pakan): Biaya Pelet Makin Berat → Selingan Maggot BSF Segar & Azolla Fermentasi (`00:38.4–00:47.6`, 22 kata)

- **Shot:** `medium cutaway` sisi depan kolam rangka kayu & meja pakan samping (dua karung pelet kosong di tanah sebagai bukti tekanan biaya pakan).
- **Sub-beats visual:**
  1. `00:38.4–00:41.4`: Masuk bulan kedua; karung pelet pabrikan di tepi kolam cepat kempis kosong karena kawanan ikan mas yang membesar makin rakus.
  2. `00:41.4–00:44.6`: Perakit membawa wadah nampan **maggot BSF segar** berwarna krem dan ember **azolla fermentasi** hijau lembut, lalu menebarkannya secara terjadwal menyelingi porsi pelet harian.
  3. `00:44.6–00:47.6`: Ikan mas menyambar lahap maggot BSF dan azolla fermentasi di arus permukaan; karung pelet di samping bertahan jauh lebih awet.
- **SFX:** *Whoosh* geser kamera (`cam-whoosh`), tabur maggot & azolla (`pellet-scatter` ×2), kecipak ikan makan (`water-splash`), klik hemat (`tag-click`).
- **Narration:**
  Masuk bulan kedua, ternyata biaya pelet pabrikan makin berat. Kamu selingi maggot BSF segar dan azolla fermentasi di jadwal makan. Pelet lebih hemat.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, ternyata biaya` / `pelet pabrikan makin berat.` / `Kamu selingi maggot BSF segar` / `dan azolla fermentasi di jadwal makan.` / `Pelet lebih hemat.`

---

## Scene 6 — Ronde 5: Hujan Deras Meluap → Pipa Overflow Berkasa 70 cm (`00:47.6–00:56.8`, 22 kata)

- **Shot:** `close cutaway` sisi kanan dinding rangka kayu di bawah langit hujan badai (`#38465C` OKLCH, hujan miring deras, tanah luar menghitam basah).
- **Sub-beats visual:**
  1. `00:47.6–00:50.4`: Hujan deras mengguyur halaman; muka air kolam naik cepat mendekati bibir kayu hingga beberapa ikan mas nyaris terbawa luberan tepi.
  2. `00:50.4–00:53.8`: Tangan perakit memasang **pipa overflow PVC berkasa halus** pada ketinggian `70 cm` menyisakan jarak aman `20 cm` dari bibir rangka kayu, diarahkan ke parit kebun samping.
  3. `00:53.8–00:56.8`: Air hujan berlebih mengalir lancar keluar lewat pipa sementara saringan kasa halus menahan seluruh ikan mas tetap aman di dalam kolam.
- **SFX:** Hujan deras (`rain-shower` lembut di bawah narasi), *whoosh* kamera (`cam-whoosh`), pasang pipa overflow (`pvc-snap`), air mengalir keluar (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air meluap ke bibir kayu. Kamu pasang pipa overflow berkasa setinggi tujuh puluh senti. Air keluar, ikan aman.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun,` / `air meluap ke bibir kayu.` / `Kamu pasang pipa overflow berkasa` / `setinggi tujuh puluh senti.` / `Air keluar, ikan aman.`

---

## Scene 7 — Ronde 6: Air Hujan Asam Bikin pH Anjlok → Larutan Kapur Dolomit (`00:56.8–01:06.0`, 22 kata)

- **Shot:** `macro cutaway` permukaan dan kolom air bagian dalam kolam rangka kayu pascahujan (langit kelabu cerah usai hujan, tong filter & injektor venturi tetap terlihat).
- **Sub-beats visual:**
  1. `00:56.8–00:59.6`: Begitu hujan deras reda, campuran air hujan asam menggeser warna air kolam agak pucat-asam sehingga ikan mas berenang gelisah dan menyentak-nyentak tidak tenang.
  2. `00:59.6–01:03.0`: Perakit mengaduk **kapur dolomit putih** ke dalam gayung air hingga larut merata, lalu menebarkan larutan kapur dolomit tipis melingkar mengikuti arus venturi.
  3. `01:03.0–01:06.0`: Kabut halus larutan dolomit cepat teraduk merata oleh arus venturi; air kembali bening seimbang dan kawanan ikan mas berenang tenang beriringan.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), tuang larutan kapur (`water-pour` pendek), kecipak halus (`water-splash`), gelembung venturi (`water-bubbles` sangat lembut), klik stabil (`tag-click`).
- **Narration:**
  Masalahnya usai hujan, air asam bikin pH anjlok dan ikan gelisah. Kamu tebar larutan kapur dolomit secukupnya. Air stabil, ikan tenang lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya usai hujan, air asam` / `bikin pH anjlok dan ikan gelisah.` / `Kamu tebar larutan kapur dolomit secukupnya.` / `Air stabil, ikan tenang lagi.`

---

## Scene 8 — Ronde 7: Ikan Melompat & Jejak Kucing → Tutup Waring Bingkai Bambu Engsel (`01:06.0–01:15.2`, 22 kata)

- **Shot:** `medium-wide` bibir atas kolam rangka kayu pada pagi cerah (tong filter, pipa overflow, dan semburan venturi tetap terlihat utuh).
- **Sub-beats visual:**
  1. `01:06.0–01:08.8`: Suatu pagi, seekor ikan mas jingga melompat tinggi mengejar arus venturi hingga hampir melewati bibir kayu, dan tampak jejak kaki kucing di tepi papan.
  2. `01:08.8–01:12.2`: Perakit memasang **tutup jaring waring gelap berbingkai bambu berengsel** pas di atas rangka kayu, lalu mengangkat separuh daun tutupnya sebagai demonstrasi akses makan dan panen yang praktis.
  3. `01:12.2–01:15.2`: Seekor kucing kampung mendekat namun tertahan jaring kencang dan mundur; tutup engsel kembali menutup rapi dan mudah dibuka saat panen.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), kecipak lompatan (`water-splash`), ketuk bingkai bambu (`wood-stake`), bentang jaring waring (`fabric-net`), klik engsel (`pvc-snap`).
- **Narration:**
  Suatu pagi, ikan melompat keluar dan tampak jejak kucing. Kamu pasang tutup waring bingkai bambu berengsel. Aman dan gampang dibuka saat panen.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu pagi, ikan melompat keluar` / `dan tampak jejak kucing.` / `Kamu pasang tutup waring bingkai bambu berengsel.` / `Aman dan gampang dibuka saat panen.`

---

## Scene 9 — Sistem Stabil Berjalan (`01:15.2–01:22.6`, 17 kata)

- **Shot:** `wide` sudut halaman memperlihatkan satu kesatuan utuh kolam ikan mas rangka kayu yang matang (peralihan cerah berbintik paranet ke gerimis singkat tanpa gangguan).
- **Sub-beats visual:**
  1. `01:15.2–01:19.0`: Di bawah atap bambu paranet 50% dan tutup waring engsel, gerimis singkat turun lalu pipa overflow berkasa mengalirkan kelebihan air dengan rapi sementara tong filter samping berputar tenang.
  2. `01:19.0–01:22.6`: Matahari kembali menembus paranet (*dappled light*); injektor venturi keran merah menyemburkan kerucut gelembung mikro deras, air jernih ber-pH stabil, dan kawanan ikan mas jingga gemuk berenang seragam.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), gerimis singkat (`rain-shower` sangat pelan), gelembung venturi stabil (`water-bubbles` sangat pelan), klik stabil (`tag-click`), suasana halaman (`yard-ambience`).
- **Narration:**
  Sekarang, mau panas atau hujan, arus venturi deras, air jernih, pH stabil, dan ikan mas tumbuh seragam.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau panas atau hujan,` / `arus venturi deras, air jernih,` / `pH stabil, dan ikan mas tumbuh seragam.`

---

## Scene 10 — Panen Perdana 15 kg & Estimasi Nilai Kotor (`01:22.6–01:34.6`, 28 kata)

- **Shot:** `medium` di samping kolam ikan mas rangka kayu jadi sebagai *landmark* utama; timbangan gantung berkeranjang berisi panen ikan mas jingga keemasan mengisi `>= 45%` lebar frame.
- **Sub-beats visual:**
  1. `01:22.6–01:26.0`: Tutup waring engsel terbuka separuh; perakit menyerok ikan mas konsumsi gemuk (`4 ekor/kg`) dari kolam dan memasukkannya ke keranjang timbangan gantung sampai jarum berayun menunjuk `15 kg`.
  2. `01:26.0–01:29.8`: Pada kata `"lima belas kilo"`, **tag kertas harga `400 px`** tergantung tali pada paku palang timbangan turun dengan ayunan pegas teredam (`0,2 dtk + 0,5 dtk`) menampilkan `15 kg`, lalu `× Rp23.000` pada `"dua puluh tiga ribu"`.
  3. `01:29.8–01:34.6`: Chip kuning `≈ Rp345.000` menyala pop pada `"tiga ratus empat puluh lima ribu"` bersama catatan 2 baris `estimasi harga pengepul / Des 2026`, lalu ditahan `>= 3,2 dtk` (1×) sementara narasi menyampaikan caveat kotor belum potong pakan dan beda tiap daerah.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), kecipak serok panen (`water-splash`), denting rantai timbangan (`scale-chain`), klik paku tag (`tag-click`), klik harga (`pvc-snap`), pop total estimasi (`tag-pop`).
- **Narration:**
  Bulan keempat, panennya sekitar lima belas kilo. Di pengepul dua puluh tiga ribu per kilo, kotornya tiga ratus empat puluh lima ribu, belum potong pakan dan beda tiap daerah.
- **Captions (`46 px`, maks 2 baris):**
  `Bulan keempat, panennya sekitar lima belas kilo.` / `Di pengepul dua puluh tiga ribu per kilo,` / `kotornya tiga ratus empat puluh lima ribu,` / `belum potong pakan dan beda tiap daerah.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:34.6–01:44.0`, 21 kata)

- **Shot:** `wide` (`pull-out`) 5-lapis paralaks senja keemasan (langit OKLCH senja hangat, bukit, rumah tetangga bercahaya hangat, pohon pisang melambai, dan kunang-kunang senja).
- **Sub-beats visual:**
  1. `01:34.6–01:39.2`: Kamera mundur lebar memeluk kolam ikan mas rangka kayu lengkap (rangka `2 × 1,5 m`, injektor venturi keran merah menyemburkan gelembung deras, tong filter samping, atap paranet 50%, pipa overflow berkasa 70 cm, dan tutup waring engsel) di sudut halaman senja.
  2. `01:39.2–01:44.0`: Saat pertanyaan penutup terucap, tiga kata berurutan **bikin di halaman** terkunci kuning (`#FFD44D`) hingga akhir baris dan pegangan akun `@bikindihalaman.id` muncul halus di bawah caption tanpa menutupi kolam jadi.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana halaman senja tenang (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kolam ikan mas arus venturi di halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kolam ikan mas` / `arus venturi di halaman.` / `Habis ini, apa lagi yang mau kamu` / `<span class="hl">bikin di halaman</span>?` + fade-in `@bikindihalaman.id`
