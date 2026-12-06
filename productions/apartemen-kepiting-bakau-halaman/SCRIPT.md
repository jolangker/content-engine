# Bikin Apartemen Kepiting Bakau Mini di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Backyard ponds* (vertical brackish RAS mud-crab apartment)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara apartemen kepiting bakau (*Scylla serrata*) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **256 kata lisan** (`27 + 21 + 22 + 23 + 23 + 23 + 24 + 24 + 20 + 24 + 25`). Pada laju terukur Pribs `2,55 kata/dtk` (`episode_qa.py --budget`), setara `~100,4 dtk` narasi + `~6,0 dtk` jeda bersih = **`~106,4 dtk` komposisi 1×** (**`~85,1 dtk`** pada ekspor `1,25×` / 30 fps; masuk rentang `[90,0; 112,5]` dtk). Waktu adegan akan direkonsiliasi persis ke hasil *take* tunggal.
- **Event map:** 17 kejadian bermakna (1 hook susun boks awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan panen, timbang & estimasi nilai kotor + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Apartemen kepiting bakau** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan rangka kayu mentah dan tumpukan boks plastik polos belum dirakit.
  - Belahan kanan (`HASIL`): diorama apartemen kepiting bakau 4 tingkat lengkap beratap miring anti-hujan, tirai paranet, tutup boks gelap berlubang, jalur pipa tetes jernih, dan bak filter biologis berbusa oksigen di bawahnya, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **SUDUT HALAMAN**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 5 KG KEPITING!**
- **Price tag (Adegan 10 — Timbang Panen 5 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping apartemen kepiting jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `5 kg × Rp90.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp450.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Okt 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi apartemen kepiting jadi.

---

## Scene 1 — Susun Awal Boks & Kepiting Lemas di Air Tawar (`00:00.0–00:10.8`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); dorongan moderat ke rak boks saat kepiting lemas keesokan pagi.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi rangka kayu dan tumpukan boks plastik mentah; perakit 2-bone IK langsung mengangkat dan menumpuk boks bertingkat ke rak.
  2. `00:03.6–00:07.6`: Perakit mengisi air keran bening dari selang lalu melepas kepiting bakau ke dalam boks.
  3. `00:07.6–00:10.8`: Cahaya fajar bergeser (OKLCH); besok paginya kepiting bakau tampak lunglai, capit terkulai tak bergerak di dasar boks.
- **SFX:** Suasana halaman (`yard-ambience`), ketuk rangka & tumpuk boks (`wood-stake` + `pvc-snap`), kucur air keran (`water-pour`), kecipak masuk (`water-splash`), *whoosh* kamera (`cam-whoosh`).
- **Narration:**
  Kalo kamu tumpuk boks plastik, habis itu kamu isi air keran dan lepas kepiting bakau, kamu sudah punya apartemen kepiting. Tapi besok paginya, kepitingnya lemas nggak bergerak.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu tumpuk boks plastik,` / `habis itu kamu isi air keran dan lepas kepiting bakau,` / `kamu sudah punya apartemen kepiting.` / `Tapi besok paginya, kepitingnya lemas nggak bergerak.`

---

## Scene 2 — Ronde 1: Air Tawar Bikin Stres → Larutkan Garam Ikan & Cek Salinitas (`00:10.8–00:19.4`, 21 kata)

- **Shot:** `macro cutaway` irisan 3-lapis satu boks kepiting (`housing-back -> active-mechanism -> housing-front-cutaway`).
- **Sub-beats visual:**
  1. `00:10.8–00:13.6`: Penampang dekat air tawar pucat membuat kepiting bakau diam lunglai (indikator kadar garam nol).
  2. `00:13.6–00:16.8`: Tangan perakit menaburkan garam ikan ke dalam air sambil mengaduk dan mencelup alat ukur salinitas hingga warna air berubah menjadi toska payau jernih (`15–25 ppt`).
  3. `00:16.8–00:19.4`: Kepiting bakau langsung menegakkan capit dan berjalan lincah di dasar boks.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), tabur garam (`pellet-scatter`), aduk/tuang air (`water-pour`), klik salinitas pas (`tag-click`).
- **Narration:**
  Air tawar bikin kepiting bakau stres karena habitatnya payau. Kamu larutkan garam ikan dan cek kadar garamnya. Kepitingnya langsung bergerak aktif.
- **Captions (`46 px`, maks 2 baris):**
  `Air tawar bikin kepiting bakau stres` / `karena habitatnya payau.` / `Kamu larutkan garam ikan dan cek kadar garamnya.` / `Kepitingnya langsung bergerak aktif.`

---

## Scene 3 — Ronde 2: Kanibalisme Saat Ganti Kulit → Sekat Satu Boks Satu Ekor (`00:19.4–00:28.4`, 22 kata)

- **Shot:** `close cutaway` dua ruang boks berdampingan pada tingkat tengah apartemen.
- **Sub-beats visual:**
  1. `00:19.4–00:22.8`: Dua hari jalan; seekor kepiting baru ganti kulit (cangkang pucat lunak) langsung dijepit dan diserang kepiting lain yang berada dalam satu boks besar.
  2. `00:22.8–00:26.0`: Perakit menyelipkan sekat berlubang / memisahkan kamar menjadi **satu boks satu ekor** yang rapi berjajar.
  3. `00:26.0–00:28.4`: Tiap kepiting tenang di kamarnya sendiri dengan capit utuh tanpa bisa saling menjangkau.
- **SFX:** Geser kamera (`cam-whoosh`), kecipak jepit (`water-splash`), klik pasang sekat boks (`pvc-snap` ×2), klik aman (`tag-click`).
- **Narration:**
  Dua hari jalan, pas ada yang ganti kulit, kepiting seboks langsung saling jepit. Kamu pisahkan satu boks satu ekor. Semuanya aman utuh.
- **Captions (`46 px`, maks 2 baris):**
  `Dua hari jalan, pas ada yang ganti kulit,` / `kepiting seboks langsung saling jepit.` / `Kamu pisahkan satu boks satu ekor.` / `Semuanya aman utuh.`

---

## Scene 4 — Ronde 3: Kotoran & Amonia Menumpuk → Pipa Tetes & Bak Filter Biologis (`00:28.4–00:38.0`, 23 kata)

- **Shot:** `medium cutaway` potongan vertikal seluruh 4 tingkat rak boks terhubung ke bak tandon filter di lantai bawah.
- **Sub-beats visual:**
  1. `00:28.4–00:31.8`: Lama-lama kotoran mengendap di dasar boks, air menguning keruh dan memunculkan gelembung uap amonia beracun.
  2. `00:31.8–00:35.2`: Perakit memasang **jalur pipa tetes vertikal** dari pompa naik ke boks atas, menetes turun berjenjang ke **bak filter biologis** berisi media bola berpori dan batu aerator di bawah.
  3. `00:35.2–00:38.0`: Air payau mengalir jernih berputar terus-menerus dengan buih oksigen halus di bak filter.
- **SFX:** *Whoosh* tracking vertikal (`cam-whoosh`), pasang pipa PVC (`pvc-snap` ×2), aliran tetes (`water-pour`), gelembung aerator (`water-bubbles`), klik bersih (`tag-click`).
- **Narration:**
  Lama-lama, kotoran numpuk bikin air boks keruh dan beracun amonia. Kamu alirkan lewat pipa tetes ke bak filter biologis. Airnya kembali jernih berputar.
- **Captions (`46 px`, maks 2 baris):**
  `Lama-lama, kotoran numpuk bikin air boks keruh` / `dan beracun amonia.` / `Kamu alirkan lewat pipa tetes ke bak filter biologis.` / `Airnya kembali jernih berputar.`

---

## Scene 5 — Ronde 4: Sisa Pakan Menyumbat Pompa → Saringan Spons & Jaring Halus (`00:38.0–00:47.4`, 23 kata)

- **Shot:** `close cutaway` bak filter bawah (3-lapis: pipa jatuh, ruang media biologis, dan ruang pompa balik).
- **Sub-beats visual:**
  1. `00:38.0–00:41.4`: Serpihan sisa pakan ikut hanyut dari pipa pembuangan turun dan menyangkut di kisi isap pompa hingga aliran balik tersendat lemah.
  2. `00:41.4–00:44.8`: Tangan perakit menyelipkan **lapisan spons kasar dan jaring halus** pada kotak mulut bak filter tepat di bawah pipa jatuh.
  3. `00:44.8–00:47.4`: Kotoran padat tertahan rapi di atas spons; air bersih melewati media biologis dan semburan pompa kembali deras stabil.
- **SFX:** *Whoosh* masuk bak filter (`cam-whoosh`), aliran tersendat (`water-drain`), pasang spons/jaring (`fabric-net` + `pvc-snap`), air lancar (`water-pour` + `tag-click`).
- **Narration:**
  Masalahnya, potongan sisa pakan ikut turun menyumbat pompa filter. Kamu selipkan saringan spons dan jaring halus di mulut bak. Aliran air lancar lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya, potongan sisa pakan ikut turun` / `menyumbat pompa filter.` / `Kamu selipkan saringan spons dan jaring halus` / `di mulut bak. Aliran air lancar lagi.`

---

## Scene 6 — Ronde 5: Hujan Deras Mengencerkan Garam → Atap Miring Lebar (`00:47.4–00:56.8`, 23 kata)

- **Shot:** `wide` sudut halaman saat langit berubah mendung hujan deras (OKLCH badai `#38465C` + rintik hujan miring).
- **Sub-beats visual:**
  1. `00:47.4–00:50.6`: Hujan deras mengguyur rak dan bak filter terbuka; air payau memudar encer (kadar garam anjlok drastis) sehingga kepiting mulai gelisah stres.
  2. `00:50.6–00:54.0`: Perakit memasang **atap miring bertirisan lebar** di puncak rangka menutupi seluruh boks dan bak tandon bawah.
  3. `00:54.0–00:56.8`: Air hujan meluncur jatuh menjauh ke tanah samping; air payau di dalam rak dan filter tetap biru-toska stabil.
- **SFX:** Guruh/hujan deras (`rain-shower`), ketuk rangka atap (`wood-stake` ×2), pasang lembar atap (`tarp-rustle`), klik stabil (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air hujan mengencerkan kadar garam sampai kepiting stres. Kamu pasang atap miring lebar di atas rak. Kadar garamnya stabil.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air hujan mengencerkan` / `kadar garam sampai kepiting stres.` / `Kamu pasang atap miring lebar di atas rak.` / `Kadar garamnya stabil.`

---

## Scene 7 — Ronde 6: Panas & Silau Siang → Tutup Gelap Berlubang & Tirai Paranet (`00:56.8–01:06.2`, 23 kata)

- **Shot:** `medium-wide` rak apartemen di bawah terik matahari tengah hari (OKLCH langit silau keemasan + bayangan tajam).
- **Sub-beats visual:**
  1. `00:56.8–01:00.0`: Sorot matahari samping menembus dinding boks terbuka; air menghangat dan cahaya silau bikin kepiting mondar-mandir gelisah enggan ganti kulit.
  2. `01:00.0–01:03.4`: Perakit memasang **tutup gelap berlubang ventilasi** pada tiap boks serta menggulung **tirai paranet** di sisi samping rak.
  3. `01:03.4–01:06.2`: Cahaya berbintik teduh (*dappled light*) menyelimuti rangka; bagian dalam tiap kamar menjadi redup sejuk seperti liang bakau dan kepiting tenang.
- **SFX:** Geser kamera (`cam-whoosh`), klik pasang tutup boks (`pvc-snap` ×2), tarik tirai paranet (`fabric-net`), klik teduh (`tag-click`).
- **Narration:**
  Pas tengah hari, panas dan cahaya silau bikin kepiting gelisah enggan ganti kulit. Kamu beri tutup gelap berlubang dan tirai paranet. Kamarnya adem teduh.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, panas dan cahaya silau` / `bikin kepiting gelisah enggan ganti kulit.` / `Kamu beri tutup gelap berlubang dan tirai paranet.` / `Kamarnya adem teduh.`

---

## Scene 8 — Ronde 7: Pakan Siang Membusuk → Jadwal Makan Sore-Malam & Angkat Sisa (`01:06.2–01:15.6`, 23 kata)

- **Shot:** `close cutaway` satu kamar boks gelap dengan pergeseran pencahayaan siang → sore-malam (OKLCH).
- **Sub-beats visual:**
  1. `01:06.2–01:09.4`: Suatu siang, potongan ikan rucah yang ditaruh dibiarkan utuh oleh kepiting nokturnal hingga mulai berlendir keruh membusuk.
  2. `01:09.4–01:12.8`: Waktu bergeser ke sore menjelang malam; perakit menaruh potongan ikan rucah segar saat kepiting aktif, lalu sejam kemudian menyerok tulang/sisa yang tertinggal.
  3. `01:12.8–01:15.6`: Pakan dilahap cepat hampir ludes dan air kamar tetap jernih tanpa keruh amis.
- **SFX:** Geser kamera (`cam-whoosh`), jatuhkan pakan (`water-splash`), serok angkat sisa (`water-drain` singkat), klik bersih (`tag-click`).
- **Narration:**
  Suatu siang, potongan ikan rucah yang ditaruh malah utuh lalu membusuk. Kamu kasih makan sore menjelang malam, lalu angkat sisanya. Pakan habis, air bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Suatu siang, potongan ikan rucah yang ditaruh` / `malah utuh lalu membusuk.` / `Kamu kasih makan sore menjelang malam,` / `lalu angkat sisanya. Pakan habis, air bersih.`

---

## Scene 9 — Sistem Stabil Tiga Minggu (`01:15.6–01:24.0`, 20 kata)

- **Shot:** `wide` sudut halaman menampilkan apartemen kepiting jadi menghadapi transisi hujan singkat lalu cerah sore dengan semua fitur utuh.
- **Sub-beats visual:**
  1. `01:15.6–01:19.6`: Rintik hujan meluncur mulus dari atap miring tanpa masuk ke boks; tirai paranet, tutup gelap, pipa tetes jernih, dan bak filter bergelembung semuanya bekerja serentak.
  2. `01:19.6–01:24.0`: Matahari sore muncul; perakit membuka satu tutup kamar dan mengangkat kepiting bakau yang sudah padat berat berisi penuh.
- **SFX:** Hujan tipis reda (`rain-shower` lembut), gelembung filter stabil (`water-bubbles`), klik buka tutup boks (`pvc-snap`), *whoosh* halus (`cam-whoosh`).
- **Narration:**
  Tiga minggu jalan, mau hujan atau terik, air payaunya tetap jernih stabil, tiap kamar aman, dan daging kepitingnya penuh padat.
- **Captions (`46 px`, maks 2 baris):**
  `Tiga minggu jalan, mau hujan atau terik,` / `air payaunya tetap jernih stabil,` / `tiap kamar aman, dan daging kepitingnya penuh padat.`

---

## Scene 10 — Panen, Timbang & Estimasi Nilai Kotor (`01:24.0–01:34.2`, 24 kata)

- **Shot:** `medium` di samping apartemen kepiting jadi (terlihat sebagai *landmark*); timbangan gantung dan keranjang kepiting bakau terikat rapi mengisi >45% lebar frame.
- **Sub-beats visual:**
  1. `01:24.0–01:27.4`: Perakit menaruh keranjang kepiting bakau gemuk (terikat aman) ke kait timbangan gantung; jarum timbangan berayun mantap ke **5 kg**.
  2. `01:27.4–01:31.2`: Tag harga kertas `400 px` tergantung pada paku palang timbangan (*world space*) jatuh `0,2 dtk` berayun halus; angka `5 kg × Rp90.000` lalu chip kuning `≈ Rp450.000` muncul serempak pada kata ucapannya.
  3. `01:31.2–01:34.2`: Tag harga lengkap bertahan tenang (`>= 3,0 dtk` pada 1×) menampilkan catatan `estimasi harga pengepul / Okt 2026`.
- **SFX:** Rantai timbangan (`scale-chain`), klik muncul angka (`tag-click` ×2), pop chip total (`tag-pop`), suasana halaman (`yard-ambience`).
- **Narration:**
  Panen pertama ini kamu timbang, kira-kira lima kilo. Di pengepul sekitar sembilan puluh ribu per kilo, jadi kurang lebih empat ratus lima puluh ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Panen pertama ini kamu timbang, kira-kira lima kilo.` / `Di pengepul sekitar sembilan puluh ribu per kilo,` / `jadi kurang lebih empat ratus lima puluh ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:34.2–01:45.0`, 25 kata)

- **Shot:** `wide pull-out` melambat lembut ke seluruh sudut halaman pada cahaya senja keemasan (OKLCH dusk: jendela rumah menyala hangat, kunang-kunang halus, apartemen kepiting lengkap bekerja tenang).
- **Sub-beats visual:**
  1. `01:34.2–01:39.2`: Kamera mundur memperlihatkan seluruh apartemen kepiting bakau 4 tingkat berfilter air payau di sudut halaman yang asri dengan tetesan air berkilau.
  2. `01:39.2–01:45.0`: Pada pertanyaan penutup, frasa berurutan **bikin di halaman** terkunci kuning (`#FFD44D`) hingga akhir baris dan `@bikindihalaman.id` muncul halus di bawah caption.
- **SFX:** *Whoosh* mundur lembut (`cam-whoosh`), gelembung filter halus (`water-bubbles`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya apartemen kepiting bakau sendiri, lengkap dengan filter air payau yang stabil. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya apartemen kepiting bakau sendiri,` / `lengkap dengan filter air payau yang stabil.` / `Habis ini, apa lagi yang mau kamu `**`bikin di halaman`**`?`
