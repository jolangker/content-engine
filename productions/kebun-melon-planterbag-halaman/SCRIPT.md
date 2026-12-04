# Bikin Kebun Melon Planter Bag di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Related backyard builds* (rotated cleanly after *Hatchery and stock* [PR #58], *Feed and harvest* [PR #57], and *Backyard ponds* [`kolam-lobster-di-halaman`])
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kebun melon (*Cucumis melo*) dalam 6 planter bag di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **252 kata lisan** (`28 + 23 + 22 + 22 + 23 + 22 + 22 + 23 + 18 + 26 + 23`). Estimasi 1x **`~98–104 dtk narasi / ~103–107 dtk film`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1x; **`~82–86 dtk`** pada ekspor `1,25x` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan petik, timbang & estimasi panen + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Kebun melon** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan lipatan planter bag mentah, tumpukan media tanam, dan baki bibit kecil.
  - Belahan kanan (`HASIL`): kebun melon 2.5D lengkap dengan 6 planter bag bermulsa sekam, teralis bambu vertikal, atap plastik UV bening berkilau, buah melon berjaring besar tergantung tali di dalam brongsong & botol perangkap kuning, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **6 PLANTER BAG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 10 KG MELON!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 10 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping teralis melon jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `10 kg × Rp10.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp100.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga petani` / `Mei 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi kebun melon jadi.

---

## Scene 1 — Bangun Awal Prematur & Sulur Menjalar di Tanah (`00:00.0–00:11.0`, 28 kata)

- **Shot:** `wide` sudut halaman tanah kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* lembut ke barisan planter bag saat sulur menjalar kotor di tanah.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman rumput/tanah kosong dengan 6 planter bag terlipat, gundukan media sekam-kompos, dan baki bibit melon; perakit 2-bone IK langsung menegakkan dan menata 6 planter bag rapi berjajar.
  2. `00:03.6–00:07.6`: Perakit mengisi media gembur ke dalam planter bag 3-lapis lalu menanam bibit melon hijau muda ke tiap wadah.
  3. `00:07.6–00:11.0`: Transisi cahaya dua minggu berlalu; sulur melon tumbuh panjang jatuh menjalar berantakan di tanah gelap lembap dengan cipratan lumpur pada daun bawah.
- **SFX:** Suasana pagi halaman (`yard-ambience`), buka planter bag (`tarp-rustle`), gali/tuang media gembur (`dig-soil` ×2), tanam bibit (`wood-stake`), *whoosh* push-in (`cam-whoosh`).
- **Narration:**
  Kalo kamu tata enam planter bag di halaman, setelah itu kamu tanam bibit melon, kamu sudah punya kebun melon. Tapi dua minggu jalan, sulurnya menjalar kotor di tanah.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu tata enam planter bag di halaman,` / `setelah itu kamu tanam bibit melon,` / `kamu sudah punya kebun melon.` / `Tapi dua minggu jalan, sulurnya menjalar kotor di tanah.`

---

## Scene 2 — Ronde 1: Sulur Lembap di Tanah → Teralis Bambu & Ikat Batang (`00:11.0–00:20.0`, 23 kata)

- **Shot:** `medium-wide` barisan planter bag dan ruang vertikal di atasnya (*vertical tilt-track* mengikuti sulur merambat naik).
- **Sub-beats visual:**
  1. `00:11.0–00:13.8`: Daun dan batang bawah yang menyentuh tanah basah tampak gelap mulai membusuk dan ternaungi.
  2. `00:13.8–00:17.2`: Perakit 2-bone IK menancapkan tiang **teralis bambu** berpalang silang di belakang planter bag dan mengikat batang utama melon longgar ke atas dengan tali rafia.
  3. `00:17.2–00:20.0`: Sulur melon tegak merambat rapi menaiki teralis bambu bermandikan cahaya matahari penuh.
- **SFX:** *Whoosh* reframing (`cam-whoosh`), tancap bambu (`wood-stake` ×2), ikat tali (`fabric-net`), klik rapi (`tag-click`).
- **Narration:**
  Sulur yang menempel tanah lembap gampang busuk dan kurang cahaya. Kamu bangun teralis bambu dan ikat batangnya ke atas. Sulurnya merambat rapi terkena matahari.
- **Captions (`46 px`, maks 2 baris):**
  `Sulur yang menempel tanah lembap gampang busuk` / `dan kurang cahaya.` / `Kamu bangun teralis bambu dan ikat batangnya ke atas.` / `Sulurnya merambat rapi terkena matahari.`

---

## Scene 3 — Ronde 2: Hujan Deras & Embun Bulu → Atap Plastik Bening Melengkung (`00:20.0–00:29.0`, 22 kata)

- **Shot:** `wide` sudut halaman saat hujan deras miring (langit mendung biru tua OKLCH, tanah halaman menggelap basah, rangka bambu teralis utuh).
- **Sub-beats visual:**
  1. `00:20.0–00:23.0`: Hujan deras mengguyur langsung ke daun melon di teralis terbuka; bercak kuning-kecokelatan embun bulu mulai muncul di helaian daun basah.
  2. `00:23.0–00:26.2`: Perakit melengkungkan busur bambu di puncak teralis dan membentangkan **atap plastik UV bening** melengkung di atas rangka (sisi samping tetap terbuka untuk sirkulasi udara).
  3. `00:26.2–00:29.0`: Air hujan menggelincir rapi turun dari lengkungan plastik bening; daun melon di bawahnya tetap kering, hijau segar, dan terang.
- **SFX:** Derai hujan halaman (`rain-shower`), pasang busur (`wood-stake`), bentang lembaran plastik UV (`tarp-rustle`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, daun basah cepat muncul bercak embun bulu. Kamu pasang atap plastik bening melengkung di atas rangka. Daunnya tetap kering.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, daun basah cepat` / `muncul bercak embun bulu.` / `Kamu pasang atap plastik bening melengkung` / `di atas rangka. Daunnya tetap kering.`

---

## Scene 4 — Ronde 3: Tunas Air Rimbun Menguras Nutrisi → Pangkas Tunas Samping / Wiwil (`00:29.0–00:38.0`, 22 kata)

- **Shot:** `macro cutaway` irisan dekat ruas batang utama melon di teralis bambu (`>= 70%` lebar frame, atap UV & planter bag tetap terbaca di latar).
- **Sub-beats visual:**
  1. `00:29.0–00:32.0`: Masuk minggu keempat; cabang tunas air liar bermunculan rapat di ketiak daun ruas bawah, menyedot aliran getah/nutrisi menjauh dari batang utama.
  2. `00:32.0–00:35.2`: Tangan perakit 2-bone IK dengan **gunting pangkas bersih** memotong rapi tunas air di ketiak ruas bawah satu per satu di cahaya pagi.
  3. `00:35.2–00:38.0`: Batang utama tampil bersih, menebal kokoh, dan aliran nutrisi mengalir kuat naik ke pucuk dan ruas bakal buah.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), jepret gunting pangkas (`pvc-snap` ×2, `tag-click`), semilir pagi (`yard-ambience`).
- **Narration:**
  Masuk minggu keempat, tunas air di ketiak daun terlalu rimbun menguras nutrisi. Kamu pangkas tunas sampingnya pakai gunting bersih. Batang utamanya tumbuh kuat.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk minggu keempat, tunas air di ketiak daun` / `terlalu rimbun menguras nutrisi.` / `Kamu pangkas tunas sampingnya pakai gunting bersih.` / `Batang utamanya tumbuh kuat.`

---

## Scene 5 — Ronde 4: Bakal Buah Rontok → Penyerbukan Manual Pagi Hari (`00:38.0–00:47.0`, 23 kata)

- **Shot:** `close cutaway` fokus makro dua bunga kuning melon (bunga jantan bertangkai panjang vs bunga betina dengan bakal buah bulat mungil di pangkal) di cahaya pagi keemasan OKLCH.
- **Sub-beats visual:**
  1. `00:38.0–00:41.0`: Bunga betina mekar tanpa ada lebah/serangga penyerbuk di bawah atap; satu bunga menguning layu lalu gugur ke bawah.
  2. `00:41.0–00:44.4`: Pukul 7–9 pagi; tangan perakit memetik bunga jantan, membuka kelopaknya, lalu mengoleskan **serbuk sari kuning keemasan** lembut ke kepala putik bunga betina (kilau butiran serbuk menempel).
  3. `00:44.4–00:47.0`: Bakal buah hijau muda di pangkal bunga betina langsung membesar bulat sehat dan kokoh.
- **SFX:** *Whoosh* geser fokus (`cam-whoosh`), petik halus (`fabric-net`), tabur serbuk lembut (`pellet-scatter`), pop berhasil (`tag-pop`).
- **Narration:**
  Giliran bunga mekar, bakal buahnya rontok karena kurang serangga penyerbuk. Pagi hari, kamu oleskan serbuk bunga jantan ke bunga betina. Bakal buahnya mulai membesar.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran bunga mekar, bakal buahnya rontok` / `karena kurang serangga penyerbuk.` / `Pagi hari, kamu oleskan serbuk bunga jantan` / `ke bunga betina. Bakal buahnya mulai membesar.`

---

## Scene 6 — Ronde 5: Buah Makin Berat Menarik Tangkai → Tali Gantung Buah ke Palang Atas (`00:47.0–00:56.0`, 22 kata)

- **Shot:** `medium` potongan vertikal batang teralis dan satu buah melon pilihan sebesar bola yang menggantung di ruas tengah (palang bambu atas & atap UV terlihat jelas).
- **Sub-beats visual:**
  1. `00:47.0–00:50.0`: Dua minggu kemudian; satu buah melon pilihan makin besar dan berat, menarik tangkai tipis dan batang rambat melengkung tegang hampir patah.
  2. `00:50.0–00:53.4`: Tangan perakit memasang **tali gantungan buah** yang menyangga pangkal/badan melon dan mengikatkannya kuat ke **palang bambu atas**.
  3. `00:53.4–00:56.0`: Beban berpindah ke palang bambu; tangkai melon langsung rileks tegak dan buah menggantung bulat aman tanpa tertekan.
- **SFX:** *Whoosh* reframing (`cam-whoosh`), derit batang tegang (`wood-stake`), ikat tali gantungan (`fabric-net`, `scale-chain`), klik kokoh (`tag-click`).
- **Narration:**
  Dua minggu kemudian, satu buah pilihan makin berat menarik tangkainya melengkung. Kamu gantung buahnya pakai tali ke palang atas. Tangkainya aman nggak patah.
- **Captions (`46 px`, maks 2 baris):**
  `Dua minggu kemudian, satu buah pilihan makin berat` / `menarik tangkainya melengkung.` / `Kamu gantung buahnya pakai tali ke palang atas.` / `Tangkainya aman nggak patah.`

---

## Scene 7 — Ronde 6: Lalat Buah Menyengat Kulit → Brongsong Buah & Perangkap Botol (`00:56.0–01:05.0`, 22 kata)

- **Shot:** `close` melon tergantung tali di teralis dengan ruang samping tempat botol perangkap dipasang (*lateral route track* dari melon ke botol perangkap kuning).
- **Sub-beats visual:**
  1. `00:56.0–00:59.0`: Lalat buah (*Bactrocera*) berdengung mendekat dan hinggap menyengat kulit melon muda meninggalkan titik noda bahaya.
  2. `00:59.0–01:02.4`: Tangan perakit menyelubungkan **brongsong buah berpori** (*breathable fruit wrap*) pada tiap melon tergantung dan menggantung **botol perangkap atraktan kuning** di sisi luar teralis.
  3. `01:02.4–01:05.0`: Lalat buah tertarik masuk terperangkap ke dalam botol kuning sementara kulit melon di balik brongsong tumbuh mulus bersih.
- **SFX:** *Whoosh* geser (`cam-whoosh`), bungkus brongsong kertas/jaring (`tarp-rustle`, `fabric-net`), gantung botol perangkap (`pvc-snap`), klik aman (`tag-click`).
- **Narration:**
  Lama-lama, lalat buah mulai datang menyengat kulit buah muda. Kamu bungkus tiap buah dengan brongsong dan gantung perangkap botol. Kulit melonnya mulus bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Lama-lama, lalat buah mulai datang menyengat` / `kulit buah muda.` / `Kamu bungkus tiap buah dengan brongsong` / `dan gantung perangkap botol. Kulit melonnya mulus bersih.`

---

## Scene 8 — Ronde 7: Media Kering Disiram Mendadak Bikin Pecah → Mulsa Sekam & Siram Rutin Akar (`01:05.0–01:14.0`, 23 kata)

- **Shot:** `medium-wide` irisan 3-lapis planter bag (akar + permukaan media) dan buah melon berjaring di atasnya.
- **Sub-beats visual:**
  1. `01:05.0–01:08.0`: Mendekati panen di terik siang; permukaan media dalam planter bag retak kering, lalu guyuran air mendadak memicu garis retak halus pada kulit melon yang menegang.
  2. `01:08.0–01:11.4`: Perakit menaburkan **lapisan mulsa sekam kering** merata di atas tiap planter bag, lalu menyiram air pelan terukur langsung ke zona akar dengan gembor/botol tetes (daun tetap kering).
  3. `01:11.4–01:14.0`: Kelembapan media stabil merata (penampang tanah lembap seimbang); kulit melon membentuk pola **jaring (*net*) timbul rapat utuh** tanpa retak.
- **SFX:** *Whoosh* reframing (`cam-whoosh`), tabur mulsa sekam (`pellet-scatter`, `dig-soil`), siram akar pelan (`water-pour`), klik mantap (`tag-click`).
- **Narration:**
  Pas mendekati panen, media kering lalu disiram mendadak bikin buah pecah. Kamu tabur mulsa sekam dan siram rutin secukupnya di akar. Jaring kulitnya utuh.
- **Captions (`46 px`, maks 2 baris):**
  `Pas mendekati panen, media kering lalu disiram` / `mendadak bikin buah pecah.` / `Kamu tabur mulsa sekam dan siram rutin` / `secukupnya di akar. Jaring kulitnya utuh.`

---

## Scene 9 — Sistem Stabil (`01:14.0–01:21.0`, 18 kata)

- **Shot:** `wide` menyeluruh sudut halaman menampilkan seluruh kebun melon 6 planter bag dengan ke-7 fitur tetap terbaca utuh (teralis bambu, atap plastik UV bening menangkis hujan tipis yang berganti cerah, batang terwiwil rapi, 6 melon besar berjaring tergantung tali, brongsong terbuka sebagian/perangkap botol, dan mulsa sekam di planter bag).
- **Sub-beats visual:**
  1. `01:14.0–01:17.5`: Hujan ringan lewat meluncur bersih dari atap plastik UV bening lalu langit cerah berbintik cahaya; daun di bawah atap tetap kering rimbun.
  2. `01:17.5–01:21.0`: Enam buah melon berjaring tebal menggantung kokoh di tali palang atas, bebas lalat buah dan utuh tanpa retak.
- **SFX:** Derai hujan reda (`rain-shower` lembut), suasana cerah halaman (`yard-ambience`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, hujan nggak kena daun, buahnya tergantung kokoh, bebas lalat buah, dan jaring kulitnya terbentuk merata tanpa pecah.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, hujan nggak kena daun, buahnya tergantung kokoh,` / `bebas lalat buah, dan jaring kulitnya` / `terbentuk merata tanpa pecah.`

---

## Scene 10 — Panen 70 Hari & Estimasi Harga (`01:21.0–01:33.0`, 26 kata)

- **Shot:** `medium` interaksi petik & timbangan gantung tepat di sebelah kebun melon jadi (`>= 45%` lebar frame, teralis 6 planter bag tetap menjadi *landmark* di sisi kiri-belakang).
- **Sub-beats visual:**
  1. `01:21.0–01:25.0`: Sekitar 70 hari (daun pisang halaman makin rimbun); perakit menggunting tangkai melon berbentuk huruf T, melepas brongsong, dan meletakkan keranjang berisi 6 buah melon berjaring ke pengait timbangan gantung berpalang kayu — jarum berayun mantap berhenti di **`10 kg`**.
  2. `01:25.0–01:29.0`: Pada kata `"sepuluh"`, tag kertas `400 px` terjatuh berayun di paku palang (`world space` terkunci via `v6WorldToScreen`), memunculkan **`10 kg`** lalu **`× Rp10.000`** tepat pada kata harganya.
  3. `01:29.0–01:33.0`: Chip kuning **`≈ Rp100.000`** muncul menonjol diikuti catatan `estimasi harga petani` / `Mei 2026`, bertahan terbaca minimal `3,0 dtk` di 1x.
- **SFX:** Gunting panen (`pvc-snap`), gemerincing rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`).
- **Narration:**
  Sekitar tujuh puluh hari, enam melonnya kamu petik dan timbang, kira-kira sepuluh kilo. Di tingkat petani sekitar sepuluh ribu per kilo, jadi kurang lebih seratus ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Sekitar tujuh puluh hari, enam melonnya kamu petik` / `dan timbang, kira-kira sepuluh kilo.` / `Di tingkat petani sekitar sepuluh ribu per kilo,` / `jadi kurang lebih seratus ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:33.0–01:42.5`, 23 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, kebun melon 6 planter bag beratap UV & keranjang 6 melon panen terlihat utuh).
- **Sub-beats visual:**
  1. `01:33.0–01:37.5`: Kamera mundur halus (*pull-out*) memperlihatkan seluruh sudut halaman senja dengan kebun melon lengkap (6 planter bag bermulsa sekam, teralis bambu, atap plastik UV, tali gantungan buah, perangkap botol) beserta keranjang panen melon di sisinya.
  2. `01:37.5–01:42.5`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kebun melon sendiri, lengkap dengan teralis dan atap pelindungnya. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kebun melon sendiri,` / `lengkap dengan teralis dan atap pelindungnya.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?`
