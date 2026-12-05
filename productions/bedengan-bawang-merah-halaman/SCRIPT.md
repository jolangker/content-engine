# Bikin Bedengan Bawang Merah di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Related backyard builds* (bedengan papan kayu bawang merah *Allium cepa* var. *aggregatum* bersungkup plastik bening tanpa lahan luas)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara bedengan papan kayu bawang merah di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (`elevenlabs_api`, board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **249 kata lisan** (`27 + 21 + 21 + 22 + 23 + 22 + 23 + 23 + 18 + 28 + 21`; kalimat pertama 18 kata, `"Tapi"` hanya muncul 1× di hook pada kata ke-19). Pada laju rencana `2,40 kata/dtk` setara `~103,8 dtk` narasi (dan pada laju empiris Pribs `~2,50–2,58 kata/dtk` setara `~96,5–99,6 dtk` narasi mentah / **`~101–106 dtk` komposisi 1×**, tepat di tengah jendela kontrak `90,0–112,5 dtk` di 1×; **`~80,8–84,8 dtk`** pada ekspor `1,25×` / 30 fps). Waktu tiap adegan akan direkonsiliasi persis ke hasil *take* tunggal sesudah sintesis.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan panen, jemur ikatan, timbang & estimasi nilai kotor + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Bedengan bawang merah** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah datar kosong dengan tumpukan papan kayu mentah, palu, dan sekantong umbi bibit bawang merah.
  - Belahan kanan (`HASIL`): diorama bedengan papan kayu rapi berparit keliling, mulsa jerami emas, rangka lengkung bambu bersungkup plastik bening tergulung samping, lampu perangkap kecil, dan rumpun umbi bawang merah merah-keunguan padat menyembul di bawah cahaya matahari, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **KOTAK PAPAN**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 5 KG BAWANG!**
- **Price tag (Adegan 10 — Cabut, Jemur Ikatan & Timbang Panen Perdana 5 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping bedengan bawang merah jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `5 kg × Rp21.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp105.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi bedengan jadi dan ikatan bawang merah.

---

## Scene 1 — Paku Kotak Papan Awal & Umbi Busuk Tergenang (`00:00.0–00:10.8`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* halus ke kotak kayu saat hujan menggenangi tanah padat.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman tanah liat datar berisi empat bilah papan kayu mentah, palu, dan keranjang umbi bibit; perakit 2-bone IK langsung memaku kotak bedengan papan persegi panjang (`~3 m × 1,5 m` visual halaman) di atas tanah kosong.
  2. `00:03.6–00:07.6`: Perakit mengisi kotak papan dengan tanah halaman dan menancapkan barisan umbi bawang merah utuh rapat hingga terisi penuh.
  3. `00:07.6–00:10.8`: Langit berubah mendung hujan OKLCH; air hujan menggenang di dalam kotak tanpa jalan keluar, membuat umbi bawang terendam kecokelatan mulai busuk.
- **SFX:** Ketuk palu paku papan (`wood-stake` ×2), tuang tanah (`dig-soil`), tancap bibit (`dig-soil`), derai hujan (`rain-shower`), *whoosh* push-in (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu paku kotak papan di halaman, kemudian kamu tanam umbi bawang merah, kamu sudah punya bedengan bawang. Tapi habis hujan pertama, air menggenang bikin umbinya busuk.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu paku kotak papan di halaman,` / `kemudian kamu tanam umbi bawang merah,` / `kamu sudah punya bedengan bawang.` / `Tapi habis hujan pertama, air menggenang bikin umbinya busuk.`

---

## Scene 2 — Ronde 1: Tanah Padat Tergenang → Parit Keliling & Campuran Sekam Gembur (`00:10.8–00:19.6`, 21 kata)

- **Shot:** `macro cutaway` irisan 3-lapis dinding depan kotak papan kayu dan lapisan tanah di bawahnya (`1,60×` zoom *caption-safe* `Camera2D`).
- **Sub-beats visual:**
  1. `00:10.8–00:13.6`: Penampang dekat memperlihatkan lapisan tanah liat padat menahan genangan air gelap tepat di dasar kotak kayu sehingga pangkal umbi basah kuyup.
  2. `00:13.6–00:17.0`: Perakit menggali **parit keliling** di sisi luar papan kayu lalu mencampur **sekam gembur** ke dalam media bedengan hingga berpori ringan.
  3. `00:17.0–00:19.6`: Guyuran air hujan langsung meresap cepat menembus media sekam gembur dan mengalir lancar keluar ke parit keliling.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), gali parit (`dig-soil` ×2), tabur aduk sekam (`pellet-scatter`), arus air tuntas (`water-drain`), klik beres (`tag-click`).
- **Narration:**
  Tanah liat padat menahan air di dasar kotak. Kamu gali parit keliling dan campur sekam gembur. Air hujan langsung tuntas meresap.
- **Captions (`46 px`, maks 2 baris):**
  `Tanah liat padat menahan air di dasar kotak.` / `Kamu gali parit keliling dan campur sekam gembur.` / `Air hujan langsung tuntas meresap.`

---

## Scene 3 — Ronde 2: Bibit Utuh Tumbuh Belang-Belang → Potong Sepertiga Ujung Umbi (`00:19.6–00:28.4`, 21 kata)

- **Shot:** `close cutaway` barisan umbi bawang merah di lapisan permukaan media gembur (`1,52×` zoom, sudut miring dari atas-depan).
- **Sub-beats visual:**
  1. `00:19.6–00:22.4`: Seminggu berlalu; dari deretan umbi yang ditanam utuh, hanya satu-dua yang bertunas sementara lainnya masih diam tertinggal belang-belang.
  2. `00:22.4–00:25.8`: Tangan perakit memotong **sepertiga ujung atas umbi bibit** dengan pisau bersih, lalu menancapkan dua pertiga badan umbi dan menyisakan pucuk potongannya menyembul di permukaan tanah.
  3. `00:25.8–00:28.4`: Selang beberapa hari, tunas-tunas pipa hijau muda serempak menyembul rata sepanjang barisan bedengan.
- **SFX:** *Whoosh* geser dekat (`cam-whoosh`), potong ujung umbi (`pvc-snap` ×2), tancap umbi ke tanah gembur (`dig-soil`), klik serempak (`tag-click`).
- **Narration:**
  Seminggu jalan, bibit utuh tumbuh belang-belang telat bertunas. Kamu potong sepertiga ujung umbi, lalu tancap sisakan pucuknya. Tunas hijau serempak menyembul.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, bibit utuh tumbuh` / `belang-belang telat bertunas.` / `Kamu potong sepertiga ujung umbi, lalu tancap` / `sisakan pucuknya. Tunas hijau serempak menyembul.`

---

## Scene 4 — Ronde 3: Tanah Asam Bikin Ujung Daun Kuning → Tabur Kapur Dolomit (`00:28.4–00:37.6`, 22 kata)

- **Shot:** `medium` penampang samping barisan tunas bawang di dalam kotak papan kayu (*lateral pan* lembut sepanjang baris).
- **Sub-beats visual:**
  1. `00:28.4–00:31.4`: Masuk minggu kedua; ujung daun-daun pipa muda tampak menguning kerdil karena tanah halaman bekas hujan terlalu asam (pH rendah).
  2. `00:31.4–00:35.0`: Perakit menaburkan **kapur dolomit** putih tipis merata di larikan sela barisan tanaman lalu menggemburkannya ringan ke permukaan tanah.
  3. `00:35.0–00:37.6`: Warna tanah berangsur seimbang; rumpun daun pipa bawang kembali menghijau pekat dan berdiri tegak segar.
- **SFX:** *Whoosh* geser medium (`cam-whoosh`), tabur serbuk dolomit (`pellet-scatter` ×2), aduk tipis tanah (`dig-soil`), klik segar (`tag-click`).
- **Narration:**
  Masuk minggu kedua, ujung daun menguning kerdil karena tanahnya terlalu asam. Kamu tabur kapur dolomit tipis di sela baris. Rumpunnya menghijau tegak.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk minggu kedua, ujung daun menguning kerdil` / `karena tanahnya terlalu asam.` / `Kamu tabur kapur dolomit tipis di sela baris.` / `Rumpunnya menghijau tegak.`

---

## Scene 5 — Ronde 4: Hujan Deras Bikin Jamur Moler → Rangka Bambu & Sungkup Plastik Bening (`00:37.6–00:47.2`, 23 kata)

- **Shot:** `wide` sudut halaman saat langit berubah badai mendung OKLCH dan hujan deras mengguyur bedengan.
- **Sub-beats visual:**
  1. `00:37.6–00:40.6`: Hujan deras jatuh langsung menghantam tanah bedengan; percikan lumpur menempel di daun pipa memicu bercak pucat-ungu dan daun mulai melintir layu (*jamur moler*).
  2. `00:40.6–00:44.4`: Perakit menancapkan bilah-bilah **rangka lengkung bambu** di tepi kotak papan lalu membentangkan lembaran **sungkup plastik bening** melengkung di atas bedengan.
  3. `00:44.4–00:47.2`: Air hujan langsung meluncur licin dari atap plastik masuk ke parit keliling; daun di dalam tetap kering, dan begitu awan membuka, sinar matahari tembus penuh.
- **SFX:** Derai hujan deras (`rain-shower`), tancap lengkung bambu (`wood-stake` ×2), tarik bentang plastik bening (`tarp-rustle`), air mengalir ke parit (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, percikan tanah bikin daun kena jamur moler. Kamu pasang rangka bambu beratap sungkup plastik bening. Daunnya kering, matahari tembus.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, percikan tanah` / `bikin daun kena jamur moler.` / `Kamu pasang rangka bambu beratap sungkup` / `plastik bening. Daunnya kering, matahari tembus.`

---

## Scene 6 — Ronde 5: Terik Siang Keringkan Akar Dangkal → Mulsa Jerami Tipis (`00:47.2–00:56.4`, 22 kata)

- **Shot:** `macro cutaway` penampang 3-lapis zona perakaran dangkal bawang merah di bawah langit terik tengah hari OKLCH (`1,62×` zoom).
- **Sub-beats visual:**
  1. `00:47.2–00:50.2`: Matahari tengah hari menyengat; lapisan tanah teratas cepat mengering pucat retak sehingga **akar serabut dangkal** bawang kehilangan air dan daun mulai lunglai.
  2. `00:50.2–00:53.8`: Tangan perakit menghamparkan **mulsa jerami keemasan tipis** di sela-sela rumpun bawang (tetap memberi ruang terbuka di leher umbi) lalu menyiram halus.
  3. `00:53.8–00:56.4`: Uap panas tertahan selimut jerami; zona akar dangkal tetap cokelat gelap lembap sejuk dan daun pipa tegak kembali.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), hampar jerami kering (`tarp-rustle`, `pellet-scatter`), kucur siram lembut (`water-pour`), klik lembap (`tag-click`).
- **Narration:**
  Pas tengah hari, akar bawang yang dangkal cepat layu kepanasan. Kamu hamparkan mulsa jerami tipis di sela rumpun. Tanah atas tetap lembap.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, akar bawang yang dangkal` / `cepat layu kepanasan.` / `Kamu hamparkan mulsa jerami tipis` / `di sela rumpun. Tanah atas tetap lembap.`

---

## Scene 7 — Ronde 6: Ngengat Malam & Ulat Bawang → Lampu Perangkap di Atas Baskom Air Sabun (`00:56.4–01:06.0`, 23 kata)

- **Shot:** `medium-wide` bedengan bersungkup saat langit malam OKLCH (jendela rumah tetangga menyala hangat `#FFD24C`, pendar cahaya lampu perangkap lembut).
- **Sub-beats visual:**
  1. `00:56.4–00:59.6`: Malam hari, beberapa ngengat kecil berputar hinggap di daun pipa bawang; pagi singkat tampak bekas lubang putih menerawang dimakan ulat bawang (*Spodoptera exigua*).
  2. `00:59.6–01:03.4`: Perakit menggantung **lampu perangkap kecil** hangat di tiang ujung bedengan tepat di atas **baskom berisi air sabun**.
  3. `01:03.4–01:06.0`: Cahaya lampu menarik ngengat-ngengat malam berputar lalu jatuh terjebak ke permukaan air sabun; rumpun daun bawang di bedengan tetap hijau utuh.
- **SFX:** *Whoosh* pindah malam (`cam-whoosh`), gantung tiang lampu (`pvc-snap`), letak baskom air (`water-splash`), suasana malam tenang (`yard-ambience`), klik aman (`tag-click`).
- **Narration:**
  Suatu malam, ngengat bertelur bikin ulat melubangi daun sampai menerawang. Kamu gantung lampu perangkap di atas baskom air sabun. Ngengatnya terjebak, daunnya utuh.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu malam, ngengat bertelur bikin ulat` / `melubangi daun sampai menerawang.` / `Kamu gantung lampu perangkap di atas baskom` / `air sabun. Ngengatnya terjebak, daunnya utuh.`

---

## Scene 8 — Ronde 7: Hawa Lembap Terperangkap Sungkup → Gulung Sisi Sungkup Saat Cerah (`01:06.0–01:15.4`, 23 kata)

- **Shot:** `close cutaway` sisi samping sungkup plastik dan pangkal rumpun umbi yang sedang membesar (`1,54×` zoom).
- **Sub-beats visual:**
  1. `01:06.0–01:09.2`: Memasuki fase pembesaran umbi, dinding plastik sungkup yang tertutup rapat ke bawah memerangkap embun uap panas di dalam sehingga batang daun pipa tampak lemas lunglai.
  2. `01:09.2–01:12.8`: Tangan perakit **menggulung tinggi kedua sisi bawah sungkup plastik** ke atas rangka lengkung bambu dan mengikatnya saat cuaca siang cerah (atap atas tetap terpasang).
  3. `01:12.8–01:15.4`: Hembusan angin segar dan berkas sinar matahari langsung masuk menyapu bedengan; di permukaan mulsa, klaster **umbi bawang merah keunguan** membesar padat saling berhimpit.
- **SFX:** *Whoosh* masuk dekat (`cam-whoosh`), gulung plastik sungkup (`tarp-rustle` ×2), ikat tali ke bambu (`pvc-snap`), klik padat (`tag-click`).
- **Narration:**
  Cuma gara-gara sungkup tertutup rapat, hawa siang jadi lembap bikin daun lemas. Kamu gulung sisi sungkupnya saat cerah. Angin masuk, umbi membesar padat.
- **Captions (`46 px`, maks 2 baris):**
  `Cuma gara-gara sungkup tertutup rapat,` / `hawa siang jadi lembap bikin daun lemas.` / `Kamu gulung sisi sungkupnya saat cerah.` / `Angin masuk, umbi membesar padat.`

---

## Scene 9 — Sistem Stabil (`01:15.4–01:23.0`, 18 kata)

- **Shot:** `wide` penampang utuh bedengan papan kayu bawang merah jadi di sudut halaman dengan seluruh 7 fitur tetap terbaca jelas (parit keliling tuntas, media sekam gembur, rumpun serempak tegak, sungkup lengkung bambu dengan sisi tergulung, mulsa jerami emas, lampu perangkap di ujung bedengan, dan klaster umbi merah padat menyembul di permukaan).
- **Sub-beats visual:**
  1. `01:15.4–01:19.2`: Hujan singkat turun lalu meluncur bersih dari atap plastik masuk ke parit keliling tanpa menggenang, sementara udara tetap mengalir lewat sisi terbuka.
  2. `01:19.2–01:23.0`: Awan membuka cerah; sinar matahari menyapu seluruh bedengan memperlihatkan puluhan rumpun umbi bawang merah padat merah-cerah siap panen.
- **SFX:** Hujan singkat & alir parit (`rain-shower`, `water-drain`), suasana halaman cerah (`yard-ambience`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, mau hujan deras atau terik, bedenganmu tetap tuntas, bebas hama, dan rumpun umbi merahnya menyembul padat merata.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau hujan deras atau terik,` / `bedenganmu tetap tuntas, bebas hama,` / `dan rumpun umbi merahnya menyembul padat merata.`

---

## Scene 10 — Panen Hari ke-65, Jemur Ikatan & Estimasi Nilai (`01:23.0–01:35.2`, 28 kata)

- **Shot:** `medium` interaksi cabut rumpun, ikatan jemur, dan timbangan gantung di samping bedengan bawang merah jadi (`>= 45%` lebar frame, bedengan papan kayu bersungkup tetap terlihat utuh sebagai *landmark*).
- **Sub-beats visual:**
  1. `01:23.0–01:27.0`: Memasuki umur 65 hari (leher daun mulai rebah menguning); perakit mencabut rumpun bawang merah padat, mengikatnya jadi beberapa untingan rapi yang dijemur kering kulit merah-tembaga mengilap di palang bambu samping, lalu menggantung keranjang panen kering ke timbangan gantung — jarum berhenti di **`5 kg`**.
  2. `01:27.0–01:31.0`: Pada kata `"lima"`, tag kertas `400 px` jatuh berayun di paku palang (`world space` terkunci via `v6WorldToScreen`), memunculkan **`5 kg`** lalu **`× Rp21.000`** tepat pada kata harganya.
  3. `01:31.0–01:35.2`: Chip kuning **`≈ Rp105.000`** muncul menonjol diikuti catatan `estimasi harga pengepul / Des 2026` (bertahan `>= 3,2 dtk` di 1×), dengan beberapa untingan bawang merah kering tersusun rapi di keranjang anyaman.
- **SFX:** Cabut rumpun dari tanah gembur (`dig-soil`), ikat daun kering (`tarp-rustle`), rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop chip total (`tag-pop`).
- **Narration:**
  Umur enam puluh lima hari, kamu cabut, jemur ikatannya kering, lalu timbang lima kilo. Di pengepul dua puluh satu ribu per kilo, kurang lebih seratus lima ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Umur enam puluh lima hari, kamu cabut,` / `jemur ikatannya kering, lalu timbang lima kilo.` / `Di pengepul dua puluh satu ribu per kilo,` / `kurang lebih seratus lima ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:35.2–01:44.0`, 21 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat `#FFD24C`, kunang-kunang muncul lembut, bedengan papan kayu bersungkup rapi berdiri kokoh bersama untingan bawang merah kering di palang bambu dan keranjang panen).
- **Sub-beats visual:**
  1. `01:35.2–01:39.6`: Kamera mundur halus (*pull-out*) memperlihatkan seluruh sudut halaman senja dengan bedengan papan kayu bawang merah yang rapi, parit bersih, dan keranjang panen merah mengilap di sisinya.
  2. `01:39.6–01:44.0`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan di bawah caption; daun pisang dan tajuk bawang bergoyang lembut hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya bedengan bawang merah sendiri yang panen rutin. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya bedengan` / `bawang merah sendiri yang panen rutin.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?`
