# Bikin Kumbung Mini Jamur Merang di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 14 — Editorial v12 / Visual v7)
- **Pillar:** *Feed and harvest* (rotates cleanly back into the freshest pillar after *Backyard ponds* `kolam-ikan-mas-venturi`, *Hatchery and stock* `bak-pemijahan-gurame-halaman`, and *Related backyard builds* `kebun-timun-dutch-bucket-halaman`)
- **Affiliate boundary:** Mode afiliasi Shopee aktif (`topic-first`, 1 item hero: *Hygrometer & Thermometer Digital LCD Panel Mini*, tracked URL `https://s.shopee.co.id/30qFtqdOVv` dicatat di `EPISODE.md` dan `CONTENT_PACKAGE.md`). Di dalam video, alat disebut murni secara fungsional (*termometer higrometer digital*) tanpa nama merek/toko, tanpa logo, tanpa harga beli alat, dan tanpa ajakan klik tautan lisan.
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kumbung mini jamur merang rangka bambu berlapis plastik-terpal `2 × 1,5 × 1,8 m` (*Volvariella volvacea*, 3 tingkat rak jerami ≈ `4,5 m²` luas bedeng efektif) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `boards/budidaya-di-halaman/AUDIO.json`) + `align_narration.py` via Colab GPU; BGM `none`; SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **245 kata lisan** (`27 + 20 + 21 + 22 + 22 + 21 + 23 + 22 + 18 + 29 + 20`). Pada laju rencana `2,35–2,40 kata/dtk` setara `102,1–104,3 dtk` narasi mentah + `~3,5 dtk` jeda antaradegan ≈ **`105,5–107,8 dtk` komposisi 1×** (tepat di tengah rentang `[90,0; 112,5]` dtk), menghasilkan **`~84,4–86,2 dtk`** pada ekspor `1,25×` / 30 fps.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal kumbung rak bambu 2 m & serbuan jamur liar + 7 ronde masalah–perbaikan satu-sebab [14 kejadian] termasuk 4 bottleneck lapangan berat + 1 uji sistem stabil + 1 adegan timbang panen siklus pertama 10 kg & estimasi nilai kotor dengan caveat + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (**Thumbnail D — X-Ray Secret Spotlight**) diserahkan terpisah.
- **Formula:** `premature-build-turn`

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Rak jerami** (putih hangat `#FFF9E8`)
  - Baris 2: **panen 14 hari!** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, Visual v7 Thumbnail D — X-Ray Secret Spotlight, tanpa *end card* di dalam video):**
  - Komposisi penuh 100% lebar diorama 2.5D kumbung mini jamur merang rangka bambu 3 tingkat jadi di bawah langit cerah (`#428CB0 → #8BC2C8 → #F9E3A6`, tanpa scrim gelap dan tanpa belahan diagonal) memperlihatkan 3 tingkat bedeng kompos jerami cokelat penuh jamur merang kancing putih-krem montok, drum uap 200 L di samping, atap bambu paranet lebar, jendela ventilasi berkasa, dan perangkap lem kuning.
  - Lingkaran sorot putus-putus kuning `#FFD44D` + panah lengkung kuning + pill miring `SENSOR INI!` (`<= 2` kata) mengarah langsung ke **panel layar LCD hitam mini termometer higrometer digital** yang tertanam rata di dinding kumbung menampilkan `88%` dan `34.2°C` dari luar.
  - Judul 2 baris ALL-CAPS `Bricolage Grotesque 800` di dalam area aman `1:1` (`y 480–700`, 5 kata total):
    - Baris 1 (`108 px`, `#FFF9E8`): **KUMBUNG JAMUR MERANG**
    - Baris 2 (`112 px`, `#FFD44D`): **ANTI BUSUK!**
- **Price tag (Adegan 10 — Timbang Panen 10 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan di samping kumbung jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `10 kg × Rp18.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp180.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi kumbung jadi.

---

## Scene 1 — Bangun Awal Kumbung Bambu 2 Meter & Serbuan Jamur Liar (`00:00.0–00:11.6`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang melambai); *push-in* halus ke dalam irisan kumbung pada hari keempat saat jamur tinta liar memenuhi jerami.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman tanah kosong berisi tumpukan bambu, gulungan plastik-terpal, ikatan jerami padi kuning mentah, dan bungkus bibit; perakit 2-bone IK langsung merakit rak bambu 3 tingkat `2 m` dan membungkusnya dengan terpal.
  2. `00:03.6–00:07.8`: Perakit menumpuk jerami basah mentah di ketiga rak lalu menabur bibit jamur merang dan menutup pintu terpal.
  3. `00:07.8–00:11.6`: Waktu bergeser ke hari keempat (OKLCH); irisan dalam kumbung menampilkan jerami membusuk kecokelatan, miselium bibit mati, dan jamur liar abu-abu bertangkai panjang (*Coprinus*) tumbuh rapat disertai kepulan bau asam.
- **SFX:** Ketuk rangka bambu (`wood-stake` ×2), bentang plastik-terpal (`tarp-rustle`), tabur jerami & bibit (`pellet-scatter`), *whoosh* kamera (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu bungkus rak bambu dua meter, lalu kamu tumpuk jerami dan bibit, kamu sudah punya kumbung jamur merang. Tapi empat hari jalan, bibitnya mati ditelan jamur liar.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu bungkus rak bambu dua meter,` / `lalu kamu tumpuk jerami dan bibit,` / `kamu sudah punya kumbung jamur merang.` / `Tapi empat hari jalan,` / `bibitnya mati ditelan jamur liar.`

---

## Scene 2 — Ronde 1: Jerami Mentah Beramonia → Pengomposan Kapur Pertanian & Bekatul 10 Hari (`00:11.6–00:20.2`, 20 kata)

- **Shot:** `close cutaway` area samping kumbung menampilkan tumpukan jerami mentah yang membusuk di atas tanah halaman, lalu proses pengomposan di bawah terpal gelap dengan irisan dalam tumpukan kompos hangat.
- **Sub-beats visual:**
  1. `00:11.6–00:14.2`: Di potongan tumpukan jerami mentah basah, asap amonia pucat naik dan spora jamur liar abu-abu tumbuh cepat.
  2. `00:14.2–00:17.4`: Perakit 2-bone IK merendam jerami, menaburkan bubuk **kapur pertanian** putih dan **bekatul** kuning kecokelatan secara berlapis, lalu menutup tumpukan rapat di bawah terpal gelap dan membaliknya di tengah proses selama sepuluh hari.
  3. `00:17.4–00:20.2`: Terpal dibuka; kompos jerami berubah cokelat tua remah hangat bebas bau amonia lalu dimasukkan rapi ke tiga tingkat rak bambu.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), siram jerami (`water-pour` pendek), tabur kapur & bekatul (`pellet-scatter`), tutup terpal (`tarp-rustle`), klik matang (`tag-click`).
- **Narration:**
  Jerami mentah masih beramonia pemicu jamur liar. Kamu komposkan jerami pakai kapur pertanian dan bekatul sepuluh hari. Media matang remah.
- **Captions (`46 px`, maks 2 baris):**
  `Jerami mentah masih beramonia` / `pemicu jamur liar.` / `Kamu komposkan jerami pakai kapur pertanian` / `dan bekatul sepuluh hari. Media matang remah.`

---

## Scene 3 — Ronde 2: Spora Jamur Hijau Tersembunyi → Pasteurisasi Uap Drum 200 L (`60 °C`) & Pendinginan (`00:20.2–00:29.4`, 21 kata)

- **Shot:** `medium-wide` sisi kiri kumbung menampilkan **drum uap besi `200 L`** di atas tungku bata + pipa besi mengalirkan uap panas ke irisan 3-lapis dalam kumbung tertutup.
- **Sub-beats visual:**
  1. `00:20.2–00:23.0`: Tampilan irisan kompos di rak memperlihatkan bercak spora jamur hijau (*Trichoderma*) tersembunyi di sela serat jerami yang siap merusak bibit.
  2. `00:23.0–00:26.6`: Perakit menyambungkan pipa besi dari **drum uap air 200 liter** ke lubang bawah kumbung tertutup rapat; uap panas putih `60–70 °C` mengepul memenuhi ketiga rak membasmi spora hijau.
  3. `00:26.6–00:29.4`: Aliran uap dihentikan dan kumbung didinginkan secara alami hingga hangat aman `34 °C`; media kompos steril bersih dan bibit baru siap ditebar.
- **SFX:** *Whoosh* geser (`cam-whoosh`), sambung pipa uap (`pvc-snap`), desis uap hangat (`water-bubbles` lembut bertemperatur), klik steril (`tag-click`).
- **Narration:**
  Spora jamur hijau masih bersembunyi di jerami. Kamu alirkan uap panas enam puluh derajat dari drum uap lalu dinginkan. Media steril.
- **Captions (`46 px`, maks 2 baris):**
  `Spora jamur hijau masih bersembunyi` / `di jerami.` / `Kamu alirkan uap panas enam puluh derajat` / `dari drum uap lalu dinginkan. Media steril.`

---

## Scene 4 — Ronde 3 (Hero Affiliate): Buka Pintu Bikin Panas Kabur → Panel Termometer Higrometer Digital di Dinding Kumbung (`00:29.4–00:39.0`, 22 kata)

- **Shot:** `macro cutaway` irisan 3-lapis dinding plastik-terpal kumbung & kusen pintu mengisi `~74%` lebar frame agar cara kerja panel sensor digital yang menghadap ke dalam & layar menghadap ke luar terbaca jelas.
- **Sub-beats visual:**
  1. `00:29.4–00:32.4`: Setiap kali perakit membuka pintu terpal untuk mengecek suhu dengan tangan, kepulan uap hangat `34 °C` langsung keluar ke udara luar dan miselium putih di rak melambat.
  2. `00:32.4–00:35.8`: Tangan perakit 2-bone IK menjepitkan **panel persegi hitam termometer higrometer digital** pas pada lubang dinding plastik-terpal (celah sensor belakang menghadap ruang hangat di dalam, layar LCD menghadap ke luar).
  3. `00:35.8–00:39.0`: Pintu kumbung tetap tertutup rapat; layar LCD menyala terbaca jelas dari luar menampilkan kelembapan `88%` di kiri dan suhu `34.2°C` di kanan atas sementara miselium putih tumbuh lebat.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), buka terpal (`tarp-rustle`), jepit panel sensor (`pvc-snap` ×2), klik terbaca (`tag-click`).
- **Narration:**
  Masalahnya, tiap pintu dibuka buat mengecek, hawa hangat langsung kabur. Kamu tanam termometer higrometer digital di dinding kumbung. Suhu terpantau dari luar.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya, tiap pintu dibuka buat mengecek,` / `hawa hangat langsung kabur.` / `Kamu tanam termometer higrometer digital` / `di dinding kumbung. Suhu terpantau dari luar.`

---

## Scene 5 — Ronde 4: Hari Ketujuh Pengap CO₂ Tanpa Bakal Jamur → Jendela Ventilasi Berkasa Pagi (`00:39.0–00:48.4`, 22 kata)

- **Shot:** `close cutaway` sisi atas dan bawah dinding kumbung pada pagi hari ke-7 (layar LCD tetap terlihat di sisi pintu; irisan rak menampilkan miselium putih tebal yang masih polos tanpa pentul).
- **Sub-beats visual:**
  1. `00:39.0–00:42.0`: Hari ketujuh; jaring serat putih miselium sudah menyelimuti ketiga rak kompos, namun asap tipis CO₂ terperangkap di ruang gelap pengap tanpa satu pun bakal jamur muncul.
  2. `00:42.0–00:45.4`: Perakit membuka penutup **jendela ventilasi atas dan bawah yang dilapisi kasa halus** setiap pagi; udara segar beroksigen masuk dan seberkas cahaya pagi temaram menyentuh rak.
  3. `00:45.4–00:48.4`: Udara pengap terbuang keluar dan ratusan bintik putih mungil (*primordia* / pentul jamur merang) mulai bermunculan serempak di permukaan kompos cokelat.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), buka penutup ventilasi (`fabric-net`), klik pengait (`pvc-snap`), klik muncul primordia (`tag-click`).
- **Narration:**
  Hari ketujuh, serat putih memenuhi rak, namun bakal jamur tak muncul karena pengap. Kamu buka jendela ventilasi berkasa tiap pagi. Bintik jamur bermunculan.
- **Captions (`46 px`, maks 2 baris):**
  `Hari ketujuh, serat putih memenuhi rak,` / `namun bakal jamur tak muncul karena pengap.` / `Kamu buka jendela ventilasi berkasa tiap pagi.` / `Bintik jamur bermunculan.`

---

## Scene 6 — Ronde 5: Udara Bikin Jerami Kering & Bintik Mengkerut → Semprotan Kabut Halus ke Dinding & Lantai (`00:48.4–00:57.4`, 21 kata)

- **Shot:** `macro cutaway` rak tengah dan dinding/lantai bagian dalam kumbung (panel LCD di dinding kanan turun dari `88%` ke `68%` lalu naik lagi ke `88%` secara reaktif).
- **Sub-beats visual:**
  1. `00:48.4–00:51.2`: Angin ventilasi mengeringkan permukaan jerami; angka kelembapan di LCD turun ke `68%` dan bintik-bintik bakal jamur di rak mulai kempis mengkerut.
  2. `00:51.2–00:54.6`: Perakit menggunakan **botol semprotan kabut halus** menyemprot lembut khusus ke arah **dinding plastik dan lantai tanah kumbung** (menghindari siraman langsung yang bisa membusukkan pentul).
  3. `00:54.6–00:57.4`: Embun halus menguap lembut mengisi ruangan; angka LCD naik kembali ke `88%` dan bintik jamur mengembang menjadi kancing putih-krem montok.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), semprotan kabut halus (`water-pour` pendek lembut ×2), klik kelembapan naik (`tag-click`).
- **Narration:**
  Begitu udara masuk, jerami mengering bikin bintik jamur mengkerut. Kamu semprotkan kabut halus ke dinding dan lantai kumbung. Kelembapan kembali naik.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu udara masuk, jerami mengering` / `bikin bintik jamur mengkerut.` / `Kamu semprotkan kabut halus ke dinding` / `dan lantai kumbung. Kelembapan kembali naik.`

---

## Scene 7 — Ronde 6: Terik Tengah Hari Bikin Kumbung Overheat → Atap Bambu Paranet Lebar & Parit Hujan (`00:57.4–01:07.2`, 23 kata)

- **Shot:** `wide` halaman tengah hari terik (langit OKLCH silau panas keemasan, pita gelombang panas menyengat terpal gelap; angka LCD di dinding melonjak `41.5°C` lalu turun tenang ke `34.0°C`).
- **Sub-beats visual:**
  1. `00:57.4–01:00.4`: Matahari terik tengah hari memanggang kumbung terpal terbuka; suhu di layar LCD dinding melonjak melewati `41°C` membuat kancing jamur di rak atas layu kecokelatan.
  2. `01:00.4–01:04.0`: Perakit mendirikan rangka **atap bambu paranet 65% berteritis lebar** menaungi seluruh kumbung lalu menggali **parit hujan dangkal** mengelilingi dasar dinding.
  3. `01:04.0–01:07.2`: Cahaya teduh berbintik (*dappled light*) menyelimuti atap kumbung; LCD turun stabil di `34.0°C` dan air hujan ringan yang lewat mengalir rapi ke parit tepi.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), ketuk tiang bambu (`wood-stake` ×2), bentang paranet (`fabric-net`), gali parit (`dig-soil`), klik stabil (`tag-click`).
- **Narration:**
  Pas tengah hari terik, suhu kumbung melonjak kepanasan. Kamu pasang atap bambu paranet lebar dengan parit hujan. Suhu stabil tiga puluh empat derajat.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari terik,` / `suhu kumbung melonjak kepanasan.` / `Kamu pasang atap bambu paranet lebar` / `dengan parit hujan. Suhu stabil 34 derajat.`

---

## Scene 8 — Ronde 7: Lalat Jamur Perusak Panen → Perangkap Lem Kuning Dekat Ventilasi (`01:07.2–01:16.4`, 22 kata)

- **Shot:** `close cutaway` sisi ventilasi berkasa dan rak jamur merang bagian dalam (panel LCD & atap paranet tetap terlihat sebagai *landmark*).
- **Sub-beats visual:**
  1. `01:07.2–01:10.0`: Aroma hangat kompos dan jamur memikat gerombolan **lalat jamur kecil (*sciarid*)** beterbangan di sekitar ventilasi dan hinggap melubangi batang jamur muda.
  2. `01:10.0–01:13.4`: Tangan perakit menggantung lembaran **perangkap lem kuning cerah** di dekat jendela ventilasi kumbung tanpa semprotan insektisida kimia.
  3. `01:13.4–01:16.4`: Lalat jamur tertarik menempel di permukaan lem kuning menjauhi rak; jamur merang stadia kancing berbentuk bulat telur krem tumbuh padat mulus bersih di tiga tingkat rak.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), gantung kartu lem (`pvc-snap`), klik bersih (`tag-click`), suasana halaman (`yard-ambience` sangat pelan).
- **Narration:**
  Ternyata aroma hangat mengundang lalat jamur perusak panen. Kamu gantung perangkap lem kuning di dekat ventilasi. Jamur kancing tumbuh mulus bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Ternyata aroma hangat mengundang` / `lalat jamur perusak panen.` / `Kamu gantung perangkap lem kuning` / `di dekat ventilasi. Jamur kancing tumbuh mulus.`

---

## Scene 9 — Sistem Stabil Berjalan (`01:16.4–01:24.0`, 18 kata)

- **Shot:** `wide` sudut halaman memperlihatkan kumbung mini jamur merang lengkap utuh (transisi panas berbintik paranet ke gerimis singkat mengalir tenang ke parit tepi).
- **Sub-beats visual:**
  1. `01:16.4–01:20.2`: Di bawah atap bambu paranet lebar, gerimis singkat turun mengalir rapi ke parit tepi sementara drum uap beristirahat di sisi kiri dan jendela ventilasi berkasa + perangkap kuning terjaga bersih.
  2. `01:20.2–01:24.0`: Matahari kembali menyinari halaman; layar termometer higrometer digital di dinding kumbung menunjukkan `88%` dan `34.2°C` stabil sementara irisan tiga tingkat rak penuh jamur merang kancing bulat krem seragam.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), gerimis singkat (`rain-shower` sangat pelan), klik stabil (`tag-click`), suasana halaman (`yard-ambience`).
- **Narration:**
  Sekarang, panas atau hujan, suhu terjaga tiga puluh empat derajat, kelembapan pas, bebas lalat, dan jamur kancing padat seragam.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, panas atau hujan,` / `suhu terjaga tiga puluh empat derajat,` / `kelembapan pas, bebas lalat,` / `dan jamur kancing padat seragam.`

---

## Scene 10 — Panen Hari Ke-14 (`10 kg`) & Estimasi Nilai Kotor (`01:24.0–01:36.2`, 29 kata)

- **Shot:** `medium` di depan lorong akses kumbung mini jamur merang jadi sebagai *landmark*; keranjang bambu penuh jamur merang kancing putih-krem ditimbang pada timbangan gantung mengisi `>= 45%` lebar frame.
- **Sub-beats visual:**
  1. `01:24.0–01:27.6`: Pintu kumbung terbuka memperlihatkan lorong depan; perakit memetik putar jamur merang stadia kancing bulat mulus dari tiga tingkat rak dan menuangnya ke keranjang timbangan gantung sampai jarum berayun menunjuk `10 kg`.
  2. `01:27.6–01:31.4`: Pada kata `"sepuluh kilo"`, **tag kertas harga `400 px`** tergantung tali pada paku palang timbangan turun dengan ayunan pegas teredam (`0,2 dtk + 0,5 dtk`) menampilkan `10 kg`, lalu `× Rp18.000` pada `"delapan belas ribu"`.
  3. `01:31.4–01:36.2`: Chip kuning `≈ Rp180.000` menyala pop pada `"seratus delapan puluh ribu"` bersama catatan 2 baris `estimasi harga pengepul / Des 2026`, lalu ditahan `>= 3,2 dtk` (1×) sementara narasi menyampaikan caveat kotor belum potong bibit dan beda tiap daerah.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), petik & tuang keranjang (`pellet-scatter`), denting rantai timbangan (`scale-chain`), klik paku tag (`tag-click`), klik harga (`pvc-snap`), pop total estimasi (`tag-pop`).
- **Narration:**
  Mulai hari keempat belas, lewat lorong depan kamu petik sepuluh kilo. Di pengepul delapan belas ribu per kilo, kotornya seratus delapan puluh ribu, belum potong bibit dan beda tiap daerah.
- **Captions (`46 px`, maks 2 baris):**
  `Mulai hari keempat belas, lewat lorong depan` / `kamu petik sepuluh kilo.` / `Di pengepul delapan belas ribu per kilo,` / `kotornya seratus delapan puluh ribu,` / `belum potong bibit dan beda tiap daerah.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:36.2–01:45.6`, 20 kata)

- **Shot:** `wide` (`pull-out`) 5-lapis paralaks senja keemasan (langit OKLCH senja hangat, bukit, rumah tetangga bercahaya hangat, pohon pisang melambai, dan kunang-kunang senja).
- **Sub-beats visual:**
  1. `01:36.2–01:40.8`: Kamera mundur lebar memeluk kumbung mini jamur merang lengkap (rangka bambu `2 m` berlapis terpal, drum uap 200 L, layar termometer higrometer digital menyala tenang `88% / 34.2°C`, jendela ventilasi berkasa, atap bambu paranet lebar berparit hujan, dan keranjang panen jamur kancing) di sudut halaman senja.
  2. `01:40.8–01:45.6`: Saat pertanyaan penutup terucap, tiga kata berurutan **bikin di halaman** terkunci kuning (`#FFD44D`) hingga akhir baris dan pegangan akun `@bikindihalaman.id` muncul halus di bawah caption tanpa menutupi kumbung jadi.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana halaman senja tenang (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kumbung mini jamur merang di halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kumbung mini` / `jamur merang di halaman.` / `Habis ini, apa lagi yang mau kamu` / `<span class="hl">bikin di halaman</span>?` + fade-in `@bikindihalaman.id`
