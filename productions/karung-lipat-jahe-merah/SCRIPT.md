# Bikin Kebun Karung Lipat Jahe Merah di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Related backyard builds* (kebun rimpang jahe merah *bag culture* karung lipat bumbun bertahap tanpa gali tanah)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kebun karung jahe merah (*Zingiber officinale* var. *rubrum*) di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (`elevenlabs_api`, board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **250 kata lisan** (`25 + 22 + 20 + 25 + 24 + 20 + 22 + 21 + 19 + 31 + 21`; kalimat pertama 19 kata, `"Tapi"` hanya muncul 1× di hook). Estimasi 1× **`~98,0–105,0 dtk`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1×; **`~78,4–84,0 dtk`** pada ekspor `1,25×` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan belah karung, timbang & estimasi panen + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Kebun jahe merah** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman sempit bersemen dengan karung bekas kosong dan potongan bibit jahe merah bertunas.
  - Belahan kanan (`HASIL`): barisan karung lipat berdiri penuh di atas batu bata, beratap paranet teduh, berpagar bilah bambu, dengan satu karung dibelah memperlihatkan susunan rimpang jahe merah merah-cerah padat bertingkat di bawah sinar matahari berbintik, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **5 KARUNG BEKAS**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 15 KG JAHE!**
- **Price tag (Adegan 10 — Belah Karung & Timbang Panen Perdana 15 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping barisan karung jahe merah (terjangkar di *world space*):
  - Baris 1 (`38 px`): `15 kg × Rp20.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp300.000`
  - Catatan (`28 px`, 2 baris): `estimasi pasar lokal` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi barisan karung dan keranjang panen.

---

## Scene 1 — Lipat Karung Awal & Tunas Lonyot Tergenang (`00:00.0–00:10.6`, 25 kata)

- **Shot:** `wide` sudut halaman sempit berlantai semen/tanah padat berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* ke karung depan saat air hujan menggenang di pangkal tunas.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi karung bekas putih 50 kg, ember tanah, dan nampan tunas jahe merah; perakit 2-bone IK langsung melipat gulungan bibir lima karung menjadi pendek sepertiga tinggi.
  2. `00:03.6–00:07.6`: Perakit mengisi tanah ke dalam karung 3-lapis dan menancapkan potongan rimpang jahe merah bertunas menghadap ke atas hingga berdaun awal.
  3. `00:07.6–00:10.6`: Langit mendung hujan OKLCH; air hujan tertahan menggenang di dasar karung yang rapat di lantai, membuat pangkal tunas kecokelatan lonyot.
- **SFX:** Lipat kain karung (`tarp-rustle`), tuang tanah (`dig-soil`), tancap bibit (`dig-soil`), derai hujan (`rain-shower`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu lipat lima karung tanah di halaman, terus kamu tanam tunas jahe merah, kamu sudah punya kebun jahe. Tapi habis kehujanan, tunasnya lonyot tergenang.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu lipat lima karung tanah di halaman,` / `terus kamu tanam tunas jahe merah,` / `kamu sudah punya kebun jahe.` / `Tapi habis kehujanan, tunasnya lonyot tergenang.`

---

## Scene 2 — Ronde 1: Lubang Drainase, Sekam Gembur & Alas Bata (`00:10.6–00:19.6`, 22 kata)

- **Shot:** `macro cutaway` penampang 3-lapis bagian bawah karung depan (`1,60×` zoom dengan *caption-safe* `Camera2D`).
- **Sub-beats visual:**
  1. `00:10.6–00:13.4`: Penampang dekat memperlihatkan air hujan terperangkap di dasar karung tanpa lubang yang menempel rapat ke lantai basah.
  2. `00:13.4–00:17.0`: Tangan perakit melubangi sisi bawah karung dengan paku/besi pelubang, mengaduk sekam berpori ke tanah, lalu mengangkat karung ke atas pasangan ganjal **batu bata merah**.
  3. `00:17.0–00:19.6`: Air berlebih langsung menetes lancar lewat lubang bawah di celah batu bata; media tanah kembali gembur dan tunas berdiri segar.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), tusuk lubang karung (`pvc-snap`), aduk sekam (`pellet-scatter`), letak batu bata (`wood-stake`), tetes air kuras (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Karung rapat di lantai menahan air di dasar. Kamu lubangi bawahnya, campur sekam gembur, dan ganjal batu bata. Air hujan langsung menetes.
- **Captions (`46 px`, maks 2 baris):**
  `Karung rapat di lantai menahan air di dasar.` / `Kamu lubangi bawahnya, campur sekam gembur,` / `dan ganjal batu bata.` / `Air hujan langsung menetes.`

---

## Scene 3 — Ronde 2: Terik Siang Membakar Daun Muda → Atap Paranet (`00:19.6–00:28.2`, 20 kata)

- **Shot:** `medium-wide` barisan 5 karung lipat di atas batu bata saat terik tengah hari OKLCH (langit silau keemasan, berkas panas turun ke tunas muda).
- **Sub-beats visual:**
  1. `00:19.6–00:22.6`: Matahari tengah hari menyengat langsung; ujung daun-daun muda jahe merah menggulung dan menguning kepanasan.
  2. `00:22.6–00:25.8`: Perakit menancapkan tiang sudut dan membentangkan **atap jaring paranet** setinggi 1,5 meter menaungi barisan lima karung.
  3. `00:25.8–00:28.2`: Bayangan sejuk berbintik cahaya (*dappled light*) menyapu barisan karung; daun muda kembali mekar hijau segar.
- **SFX:** Geser kamera (`cam-whoosh`), tancap tiang (`wood-stake`), tarik bentang paranet (`fabric-net`), klik segar (`tag-click`).
- **Narration:**
  Pas tengah hari, daun mudanya menggulung kuning kepanasan. Kamu bentangkan atap paranet di atasnya. Cahayanya teduh, daunnya kembali mekar hijau.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, daun mudanya` / `menggulung kuning kepanasan.` / `Kamu bentangkan atap paranet di atasnya.` / `Cahayanya teduh, daunnya kembali mekar hijau.`

---

## Scene 4 — Ronde 3: Rimpang Menyembul → Buka Lipatan Karung & Bumbun Bertahap (`00:28.2–00:38.0`, 25 kata)

- **Shot:** `close cutaway` penampang 3-lapis badan karung memperlihatkan gulungan lipatan bibir karung dan rimpang di dalam tanah (`1,58×` zoom).
- **Sub-beats visual:**
  1. `00:28.2–00:31.4`: Masuk bulan kedua (anakan batang bertambah 4–5 helai); tonjolan rimpang muda menyembul keluar dari tanah dangkal dan pucuk kulitnya berubah kehijauan terkena cahaya.
  2. `00:31.4–00:35.2`: Tangan perakit **menggulung naik satu lipatan bibir karung** meninggikan dinding wadah, lalu menimbunkan lapisan tanah-kompos gembur setebal `10 cm` (*bumbun*).
  3. `00:35.2–00:38.0`: Rimpang tertutup gelap kembali, warnanya pulih merah-jingga bernas, dan tunas rimpang tingkat kedua tumbuh naik ke lapisan media baru.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), buka lipatan karung (`tarp-rustle`), tuang bumbun tanah kompos (`dig-soil`), klik tumbuh (`tag-click`).
- **Narration:**
  Masuk bulan kedua, rimpang barunya menyembul keluar dan menghijau. Kamu buka satu lipatan karung, lalu bumbun tanah kompos sepuluh senti. Rimpangnya tertutup dan bertumpuk naik.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, rimpang barunya` / `menyembul keluar dan menghijau.` / `Kamu buka satu lipatan karung, lalu bumbun` / `tanah kompos sepuluh senti. Rimpangnya tertutup dan bertumpuk naik.`

---

## Scene 5 — Ronde 4: Musim Hujan Lembap → Pangkas Daun Sakit, Abu Sekam & Trikoderma (`00:38.0–00:47.6`, 24 kata)

- **Shot:** `macro cutaway` pangkal batang dan perakaran di dalam karung saat cuaca mendung lembap (`1,64×` zoom).
- **Sub-beats visual:**
  1. `00:38.0–00:41.2`: Hujan lembap terus turun; sehelai daun bawah tampak menguning layu sementara bercak jamur gelap mulai mendekati zona akar lembap.
  2. `00:41.2–00:45.0`: Tangan perakit memangkas bersih daun sakit, menaburkan **abu sekam** hitam-kelabu di pangkal rumpun, lalu mengocorkan larutan hayati **trikoderma** dari gayung ke perakaran.
  3. `00:45.0–00:47.6`: Pendar pelindung hijau-terang menyelimuti serabut akar yang tetap putih krem bersih dan kencang.
- **SFX:** Gerimis lembap (`rain-shower`), gunting/pangkas daun (`pvc-snap`), tabur abu sekam (`pellet-scatter`), kocor larutan (`water-pour`), klik sehat (`tag-click`).
- **Narration:**
  Begitu musim hujan lembap, daun bawah menguning rawan jamur akar. Kamu pangkas daun sakit, tabur abu sekam, dan kocor trikoderma. Akarnya tetap putih sehat.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu musim hujan lembap, daun bawah` / `menguning rawan jamur akar.` / `Kamu pangkas daun sakit, tabur abu sekam,` / `dan kocor trikoderma. Akarnya tetap putih sehat.`

---

## Scene 6 — Ronde 5: Ulat Daun → Semprot Pestisida Nabati Bawang Putih (`00:47.6–00:55.8`, 20 kata)

- **Shot:** `medium` tajuk daun rimbun karung di pagi cerah (*lateral pan* ringan menyusuri tajuk daun).
- **Sub-beats visual:**
  1. `00:47.6–00:50.6`: Pagi hari; dua ekor ulat hijau tampak menggigit tepi daun atas jahe merah hingga berlubang-lubang.
  2. `00:50.6–00:53.6`: Perakit menyemprotkan kabut halus **air ekstrak bawang putih** menggunakan botol semprot tangan ke permukaan atas dan bawah daun.
  3. `00:53.6–00:55.8`: Ulat melepaskan diri turun menjauh; pucuk daun baru tumbuh mulus hijau mengilap tanpa residu kimia.
- **SFX:** *Whoosh* geser ke tajuk (`cam-whoosh`), semprot kabut halus 2× (`water-splash`), gesek daun segar (`tarp-rustle`), klik aman (`tag-click`).
- **Narration:**
  Suatu pagi, daun atasnya berlubang dimakan ulat. Kamu semprotkan air bawang putih ke tajuknya. Ulatnya menyingkir, rimpangmu tetap bebas kimia.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu pagi, daun atasnya berlubang dimakan ulat.` / `Kamu semprotkan air bawang putih ke tajuknya.` / `Ulatnya menyingkir, rimpangmu tetap bebas kimia.`

---

## Scene 7 — Ronde 6: Karung Tinggi Miring Ditiup Angin → Pagar Apit Bilah Bambu (`00:55.8–01:04.8`, 22 kata)

- **Shot:** `wide` barisan 5 karung yang kini sudah terbuka penuh lipatannya dengan rumpun batang semu tinggi (`~65 cm`) diterpa angin kencang.
- **Sub-beats visual:**
  1. `00:55.8–00:58.8`: Setelah beberapa kali bumbun, kelima karung berdiri tinggi penuh dan batang semunya menjulang; hembusan angin kencang menggoyangkan karung hingga miring dan batang semunya rebah.
  2. `00:58.8–01:02.4`: Perakit menancapkan patok bambu di ujung barisan dan mengikat sepasang **palang apit bilah bambu** memanjang di kiri-kanan karung serta batang.
  3. `01:02.4–01:04.8`: Angin kembali berhembus, namun kelima karung tinggi dan rumpun batang semunya tetap berdiri tegak rapi.
- **SFX:** Desir angin & goyang karung (`tarp-rustle`), ketuk patok bambu (`wood-stake` ×2), ikat kencang (`pvc-snap`), klik kokoh (`tag-click`).
- **Narration:**
  Lama-lama, lipatan karung terbuka penuh dan batang tingginya miring ditiup angin. Kamu pasang pagar apit bilah bambu. Karung dan batangnya berdiri tegak.
- **Captions (`46 px`, maks 2 baris):**
  `Lama-lama, lipatan karung terbuka penuh` / `dan batang tingginya miring ditiup angin.` / `Kamu pasang pagar apit bilah bambu.` / `Karung dan batangnya berdiri tegak.`

---

## Scene 8 — Ronde 7: Kemarau Kering di Karung Tinggi → Mulsa Daun Kering (`01:04.8–01:13.4`, 21 kata)

- **Shot:** `close cutaway` mulut atas dan lapisan tanah atas karung tinggi di minggu kemarau cerah (`1,54×` zoom).
- **Sub-beats visual:**
  1. `01:04.8–01:07.8`: Minggu kemarau terik; karena dinding karung berdiri di atas lantai, lapisan tanah atas cepat menguap pucat dan retak kering.
  2. `01:07.8–01:11.0`: Tangan perakit menghamparkan selimut **mulsa daun kering** kecokelatan menutupi permukaan tanah di sela pangkal batang lalu menyiram tipis.
  3. `01:11.0–01:13.4`: Uap panas tertahan; tanah di bawah mulsa tetap cokelat gelap lembap menyelimuti susunan rimpang merah yang kian padat.
- **SFX:** *Whoosh* masuk mulut karung (`cam-whoosh`), tabur hamparan daun kering (`tarp-rustle`, `pellet-scatter`), kucur air ringan (`water-pour`), klik lembap (`tag-click`).
- **Narration:**
  Giliran minggu kemarau, tanah di karung tinggi cepat kering mengeras. Kamu tutup permukaannya pakai mulsa daun kering. Lembap tanahnya awet terjaga.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran minggu kemarau, tanah di karung tinggi` / `cepat kering mengeras.` / `Kamu tutup permukaannya pakai mulsa daun kering.` / `Lembap tanahnya awet terjaga.`

---

## Scene 9 — Sistem Stabil (`01:13.4–01:21.2`, 19 kata)

- **Shot:** `wide` penampang utuh barisan 5 karung lipat penuh di sudut halaman dengan seluruh 7 fitur terbaca jelas (ganjal batu bata, lubang drainase menetes bersih, atap paranet berbintik cahaya, karung terbuka penuh 3 tingkat bumbun, abu sekam/akar sehat, pagar apit bambu, dan mulsa daun kering).
- **Sub-beats visual:**
  1. `01:13.4–01:17.2`: Guyuran hujan singkat langsung menetes tuntas lewat celah bata sementara pagar bambu dan atap paranet menjaga kelima karung tetap tegak tenang.
  2. `01:17.2–01:21.2`: Langit cerah kembali; di dalam penampang 3-lapis kelima karung tampak susunan tiga tingkat rimpang jahe merah merah-menyala memenuhi ruang dari bawah sampai atas.
- **SFX:** Hujan singkat & tetes drainase (`rain-shower`, `water-drain`), suasana halaman cerah (`yard-ambience`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, mau hujan deras atau panas terik, lima karungmu tetap kokoh, bebas becek, dan rimpang merahnya terus padat bertingkat.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau hujan deras atau panas terik,` / `lima karungmu tetap kokoh, bebas becek,` / `dan rimpang merahnya terus padat bertingkat.`

---

## Scene 10 — Belah Karung Bulan ke-10 & Estimasi Nilai (`01:21.2–01:33.6`, 31 kata)

- **Shot:** `medium` interaksi belah karung & timbangan gantung tepat di samping barisan kebun karung jahe merah (`>= 45%` lebar frame, barisan karung berpagar bambu & paranet tetap terlihat utuh sebagai *landmark*).
- **Sub-beats visual:**
  1. `01:21.2–01:25.4`: Masuk bulan kesepuluh (daun mulai menguning tua tanda siap panen); perakit membelah sisi karung depan dan menggoyang pangkal batang hingga tanah gembur luruh memperlihatkan rumpun rimpang jahe merah utuh berlapis, lalu menggantung keranjang panen 5 karung ke timbangan gantung — jarum berhenti di **`15 kg`**.
  2. `01:25.4–01:29.4`: Pada kata `"lima belas"`, tag kertas `400 px` jatuh berayun di paku palang (`world space` terkunci via `v6WorldToScreen`), memunculkan **`15 kg`** lalu **`× Rp20.000`** tepat pada kata harganya.
  3. `01:29.4–01:33.6`: Chip kuning **`≈ Rp300.000`** muncul menonjol diikuti catatan `estimasi pasar lokal / Des 2026` (bertahan `>= 3,2 dtk` di 1×), ditemani cangkir wedang jahe merah hangat di meja kecil samping.
- **SFX:** Sobek/belah karung (`tarp-rustle`), luruh tanah gembur (`dig-soil`), rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop chip total (`tag-pop`).
- **Narration:**
  Masuk bulan kesepuluh, kamu belah karung dan timbang panen pertama, sekitar lima belas kilo. Di pasar lokal dua puluh ribu per kilo, jadi kurang lebih tiga ratus ribu, sisanya buat wedang.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kesepuluh, kamu belah karung` / `dan timbang panen pertama, sekitar lima belas kilo.` / `Di pasar lokal dua puluh ribu per kilo, jadi` / `kurang lebih tiga ratus ribu, sisanya buat wedang.`

---

## Scene 11 — Penutup Lebar Senja (`01:33.6–01:42.8`, 21 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat `#FFD24C`, kunang-kunang muncul lembut, barisan karung jahe merah berpagar bambu & beratap paranet berdiri rapi bersama keranjang rimpang merah penuh di sebelahnya).
- **Sub-beats visual:**
  1. `01:33.6–01:38.2`: Kamera mundur halus (*pull-out*) memperlihatkan seluruh sudut halaman senja dengan kebun karung jahe merah yang rapi, bersih di atas batu bata, dan keranjang panen merah cerah di sisinya.
  2. `01:38.2–01:42.8`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan di bawah caption; daun pisang dan tajuk jahe bergoyang lembut hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kebun karung jahe merah sendiri di halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kebun karung` / `jahe merah sendiri di halaman.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?`
