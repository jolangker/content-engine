# Bikin Stup Lebah Madu Klanceng Tanpa Sengat di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 10 — Editorial v9 / Visual v5)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit dan pemelihara stup lebah klanceng (*Heterotrigona itama*) di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `elevenlabs_api` (board default **Pribs – Friendly Casual Narration** `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berbasis event dari pustaka Visual v5 board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (estimated pre-synthesis):** **243 kata lisan** (`25 + 21 + 20 + 21 + 21 + 21 + 21 + 21 + 20 + 30 + 22`). Pada laju perencanaan `2,40 kata/dtk` hingga laju empiris Pribs di seri ini (`~2,62 kata/dtk`), prediksi narasi mentah `~92,7–101,2 dtk` dan prediksi komposisi 1x (termasuk jeda sunyi antar-adegan, tahan tag harga `>= 3,0 dtk`, dan *end card* `0,625 dtk`) **`~98,5–107,0 dtk`** — tepat di tengah jendela kontrak `90,0–112,5 dtk` di 1x (**`~78,8–85,6 dtk`** pada ekspor `1,25x` / 30 fps). Akan direkonsiliasi presisi dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 18 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan timbang estimasi panen + 1 penutup lebar & *end card*).

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1):** Teks judul utama 76 px DM Sans 900 di atas *scrim* atas lembut (tidak menutupi aksi tangan di bawahnya):
  - Baris 1: **Stup lebah madu** (`Stup` putih hangat `#FFF9E8`, **lebah madu** kuning `#FFD44D`)
  - Baris 2: **tanpa sengat** (putih hangat `#FFF9E8`)
- **Thumbnail & End Card (`0,625 dtk` di 1x / `0,5 dtk` di 1,25x):** Panel gelap (`#281D18E6`) di atas tampak lebar stup lebah klanceng bertingkat jadi yang dikelilingi bunga air mata pengantin mekar (seluruh panel judul & stup utama berada di dalam area aman `1080 × 1080` tengah, `y 420–1500`) dengan judul 2 baris 104 px DM Sans 900:
  - Baris 1: **Stup lebah madu** (`Stup` putih hangat `#FFF9E8`, **lebah madu** kuning `#FFD44D`)
  - Baris 2: **tanpa sengat** (putih hangat `#FFF9E8`)
- **Price tag (Adegan 10 — Timbang Panen Perdana 2 Botol / 500 g):** Tag kertas 400 px tergantung tali pada paku palang timbangan gantung di samping stup klanceng jadi (terjangkar di *world space* di area langit bersih):
  - Baris 1 (38 px): `2 botol × Rp75.000`
  - Chip total (54 px, latar kuning `#FFD44D`): `≈ Rp150.000`
  - Catatan (28 px, 2 baris): `estimasi harga pasar` / `Jul–Sep 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi stup klanceng.

---

## Scene 1 — Bangun Awal Prematur & Serbuan Semut Pagi (`00:00–00:10.5`, 25 kata)

- **Shot:** `wide` sudut halaman tanah hangat kosong dengan rumah tetangga, pagar kayu, dan pohon pisang bergoyang di latar 4-lapis 2.5D; *push-in* ke tiang dan lubang masuk kotak saat semut menyerbu.
- **Sub-beats visual:**
  1. `00:00–00:03.2` (`Frame 0` + gerak `0,20 dtk`): Sudut halaman kosong dengan satu tiang kayu, palu kayu, dan kotak kayu bibit koloni klanceng yang siap dipasang; tangan perakit langsung menancapkan tiang kayu kokoh ke tanah halaman.
  2. `00:03.2–00:07.0`: Tangan menaruh kotak kayu koloni klanceng di puncak tiang dan mencabut sumbat lubang depannya; lebah-lebah klanceng kecil tak bersengat langsung terbang keluar-masuk dengan aktif.
  3. `00:07.0–00:10.5`: Cahaya bergeser ke pagi berikutnya; kamera *push-in* memperlihatkan barisan semut merah merayap padat naik di batang tiang dan menyerbu masuk ke lubang pintu stup hingga lebah kocar-kacir.
- **SFX:** Tancap tiang kayu (`wood-stake`), letak kotak kayu (`pvc-snap`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu tancapkan tiang kayu di halaman, lalu kamu taruh kotak koloni klanceng, kamu sudah punya stup lebah madu. Tapi besok paginya, semut menyerbu masuk.
- **Captions (46 px, maks 2 baris):**
  `Kalo kamu tancapkan tiang kayu di halaman,` / `lalu kamu taruh kotak koloni klanceng,` / `kamu sudah punya stup lebah madu.` / `Tapi besok paginya, semut menyerbu masuk.`

---

## Scene 2 — Ronde 1: Semut Memanjat Tiang → Mangkuk Oli Penyangga (`00:10.5–00:19.5`, 21 kata)

- **Shot:** `close cutaway` batang tiang penyangga dan irisan bawah kotak stup yang memperlihatkan sel telur dan pot madu awal.
- **Sub-beats visual:**
  1. `00:10.5–00:13.5`: Irisan dekat memperlihatkan jalur semut memanjat lurus lewat serat tiang kayu menuju celah bawah kotak untuk mengincar kantong madu dan sel telur (*brood cell*).
  2. `00:13.5–00:16.5`: Tangan perakit memasang mangkuk pelindung melingkar di tengah batang tiang lalu menuangkan oli kental gelap ke dalam cekungan mangkuk.
  3. `00:16.5–00:19.5`: Barisan semut yang mencoba memanjat langsung terhenti berbalik di bawah mangkuk oli; di atas tiang, koloni klanceng kembali tenang menjaga pintu.
- **SFX:** Klik pasang mangkuk tiang (`pvc-snap`), tuang oli kental (`water-pour`), *whoosh* geser kamera (`cam-whoosh`).
- **Narration:**
  Semut memanjat lurus lewat tiang mengincar madu dan telur. Kamu pasang mangkuk oli di tengah tiang penyangga. Semutnya tertahan di bawah.
- **Captions (46 px, maks 2 baris):**
  `Semut memanjat lurus lewat tiang` / `mengincar madu dan telur.` / `Kamu pasang mangkuk oli di tengah` / `tiang penyangga. Semutnya tertahan di bawah.`

---

## Scene 3 — Ronde 2: Terik Siang Memanggang Kotak → Atap Teduh Miring (`00:19.5–00:28.0`, 20 kata)

- **Shot:** `medium` tampak samping stup kayu di atas tiang bermangkuk oli saat matahari tengah hari bersinar terik.
- **Sub-beats visual:**
  1. `00:19.5–00:22.5`: Matahari siang memancarkan gelombang panas (*heat shimmer*) memanggang tutup papan stup; irisan kecil memperlihatkan getah propolis penyangga sarang melunak dan lebah berkerumun mengipas sayap di pintu.
  2. `00:22.5–00:25.5`: Tangan perakit memasang rangka penyangga pendek dan atap teduh miring lebar menaungi bagian atas kotak stup dengan celah udara sejuk.
  3. `00:25.5–00:28.0`: Bayangan sejuk langsung menyelimuti seluruh kotak stup; getah propolis kembali kokoh dan lebah terbang keluar-masuk dengan lincah.
- **SFX:** Ketuk pasang atap miring (`wood-stake`), gesek peneduh (`tarp-rustle`), *whoosh* tarik kamera (`cam-whoosh`).
- **Narration:**
  Pas tengah hari, terik matahari memanggang kotak sampai getah sarang melunak. Kamu pasang atap teduh miring di atasnya. Kotaknya adem.
- **Captions (46 px, maks 2 baris):**
  `Pas tengah hari, terik matahari memanggang` / `kotak sampai getah sarang melunak.` / `Kamu pasang atap teduh miring di atasnya.` / `Kotaknya adem.`

---

## Scene 4 — Ronde 3: Tampias Hujan Masuk Lubang Pintu → Kanopi Miring Pintu (`00:28.0–00:36.5`, 21 kata)

- **Shot:** `close cutaway` bagian depan stup dan lubang pintu masuk di bawah guyuran hujan deras miring (atap teduh dan mangkuk oli tetap terlihat).
- **Sub-beats visual:**
  1. `00:28.0–00:31.0`: Langit mendung gelap dan hujan deras turun miring; percikan air tampias menerobos lubang pintu depan dan menggenang tipis melembapkan lantai dalam stup.
  2. `00:31.0–00:34.0`: Tangan perakit memasang lidah kanopi miring kecil tepat di atas lubang pintu masuk stup.
  3. `00:34.0–00:36.5`: Curahan hujan miring langsung tertepis jatuh di luar bibir kanopi sementara lantai ruang dalam stup tetap kering dan bersih.
- **SFX:** Derai hujan halaman (`rain-shower`), ketuk pasang kanopi pintu (`wood-stake`), tetes air jatuh di luar (`water-drain`).
- **Narration:**
  Begitu hujan deras turun, tampias air masuk lubang pintu bikin dasar stup lembap. Kamu pasang kanopi miring di pintu. Dalamnya kering.
- **Captions (46 px, maks 2 baris):**
  `Begitu hujan deras turun, tampias air masuk` / `lubang pintu bikin dasar stup lembap.` / `Kamu pasang kanopi miring di pintu.` / `Dalamnya kering.`

---

## Scene 5 — Ronde 4: Cicak Malam Mengintai Pintu → Bingkai Seng Licin & Corong Pendek (`00:36.5–00:45.0`, 21 kata)

- **Shot:** `medium` bidang depan kotak stup pada malam hari dengan jendela rumah tetangga menyala hangat di latar.
- **Sub-beats visual:**
  1. `00:36.5–00:39.5`: Suasana malam berbintang dengan kunang-kunang halaman; seekor cicak merayap di papan depan mendekati bawah kanopi pintu untuk mengintai lebah penjaga di mulut lubang.
  2. `00:39.5–00:42.5`: Tangan perakit memasang pelat bingkai seng keperakan licin mengelilingi area pintu serta menyelipkan pipa corong pendek yang ujung dalamnya dilapisi cincin propolis sempit.
  3. `00:42.5–00:45.0`: Saat cicak mencoba merayap mendekati corong pintu, kakinya langsung kehilangan pijakan di pelat seng licin lalu terpeleset turun menjauh.
- **SFX:** Gesek pelat seng (`tarp-rustle`), klik pasang pipa corong (`pvc-snap`), suasana malam halaman (`yard-ambience`).
- **Narration:**
  Suatu malam, cicak merayap ke lubang pintu mengintai lebah penjaga. Kamu pasang bingkai seng licin dan corong pendek. Cicak terpeleset turun.
- **Captions (46 px, maks 2 baris):**
  `Suatu malam, cicak merayap ke lubang pintu` / `mengintai lebah penjaga.` / `Kamu pasang bingkai seng licin dan corong pendek.` / `Cicak terpeleset turun.`

---

## Scene 6 — Ronde 5: Halaman Minim Bunga → Tanam Rambatan Bunga Air Mata Pengantin (`00:45.0–00:54.0`, 21 kata)

- **Shot:** `medium-wide` sudut halaman memperlihatkan stup lengkap di sisi kiri-tengah dan pagar kayu kosong di sebelahnya.
- **Sub-beats visual:**
  1. `00:45.0–00:48.0`: Masuk bulan kedua; irisan dalam stup memperlihatkan kantong-kantong pot madu masih sedikit dan kempis karena lebah harus terbang jauh dari halaman yang minim bunga.
  2. `00:48.0–00:51.0`: Tangan perakit menggali tanah di kaki pagar samping stup, menanam bibit rambatan **bunga air mata pengantin** (*Antigonon leptopus*), dan menyiramnya hingga merambat mekar penuh untaian bunga merah muda cerah.
  3. `00:51.0–00:54.0`: Puluhan lebah klanceng langsung terbang bolak-balik jarak dekat dari untaian bunga merah muda ke corong stup membawa nektar penuh.
- **SFX:** Gali tanah tanam bibit (`dig-soil`), siram akar bunga (`water-pour`), *whoosh* lintasan lebah (`cam-whoosh`).
- **Narration:**
  Masuk bulan kedua, kantong madunya kempis karena halaman minim bunga. Kamu tanam rambatan bunga air mata pengantin dekat stup. Nektarnya melimpah.
- **Captions (46 px, maks 2 baris):**
  `Masuk bulan kedua, kantong madunya kempis` / `karena halaman minim bunga.` / `Kamu tanam rambatan bunga air mata pengantin` / `dekat stup. Nektarnya melimpah.`

---

## Scene 7 — Ronde 6: Buka Tutup Kayu Merobek Sarang → Plastik Mika Bening (`00:54.0–01:02.5`, 21 kata)

- **Shot:** `close cutaway` bagian atas kotak stup dan papan tutup kayunya saat atap teduh diangkat sedikit untuk pengecekan.
- **Sub-beats visual:**
  1. `00:54.0–00:57.0`: Tangan perakit mengangkat papan tutup kayu atas untuk mengecek isi stup, namun getah dan kantong sarang yang menempel di bawah papan ikut tertarik robek meneteskan madu.
  2. `00:57.0–01:00.0`: Tangan merapikan tepi kotak lalu membentangkan selembar plastik mika bening rata menutup permukaan atas kotak sebelum menaruh kembali tutup kayunya.
  3. `01:00.0–01:02.5`: Saat tutup kayu diangkat kembali untuk dicek, isi sarang terlihat jernih menembus mika bening tanpa ada satu pun kantong yang tercabik.
- **SFX:** Angkat papan kayu (`wood-stake`), bentang lembar mika bening (`tarp-rustle`), klik tutup rapi (`tag-click`).
- **Narration:**
  Giliran tutup kayu dibuka buat dicek, sarang yang menempel ikut robek. Kamu selipkan plastik mika bening di bawah tutupnya. Sarangnya aman.
- **Captions (46 px, maks 2 baris):**
  `Giliran tutup kayu dibuka buat dicek,` / `sarang yang menempel ikut robek.` / `Kamu selipkan plastik mika bening` / `di bawah tutupnya. Sarangnya aman.`

---

## Scene 8 — Ronde 7: Panen Kotak Bawah Rawan Rusak Telur → Kotak Topping & Sedot Madu (`01:02.5–01:11.5`, 21 kata)

- **Shot:** `medium` irisan bertingkat stup memperlihatkan ruang telur di kotak bawah dan pemasangan kotak *topping* madu di atasnya.
- **Sub-beats visual:**
  1. `01:02.5–01:05.5`: Potongan dalam kotak bawah memperlihatkan kantong madu bercampur dekat tumpukan sel telur anakan coklat muda sehingga sendok panen berisiko merusak telur.
  2. `01:05.5–01:08.5`: Tangan perakit menumpuk kotak *topping* tipis berlubang penghubung tengah di atas kotak koloni (berlapis mika bening & atap teduh); lebah naik memenuhi *topping* dengan puluhan kantong pot madu propolis bulat penuh.
  3. `01:08.5–01:11.5`: Tangan membuka mika sedikit lalu menyedot cairan madu keemasan dari dalam pot propolis memakai selang pipa sedot kecil ke tabung bersih, sementara dinding kantong propolis tetap utuh.
- **SFX:** Pasang kotak *topping* kayu (`wood-stake`), sedot cairan madu halus (`water-drain`), klik tutup mika (`pvc-snap`).
- **Narration:**
  Masalahnya, panen di kotak bawah rawan merusak telur anakan. Kamu tumpuk kotak atas berlubang penghubung, lalu sedot kantong madunya. Kantongnya utuh.
- **Captions (46 px, maks 2 baris):**
  `Masalahnya, panen di kotak bawah` / `rawan merusak telur anakan.` / `Kamu tumpuk kotak atas berlubang penghubung,` / `lalu sedot kantong madunya. Kantongnya utuh.`

---

## Scene 9 — Sistem Stabil (`01:11.5–01:20.0`, 20 kata)

- **Shot:** `wide` sudut halaman menampilkan stup klanceng bertingkat lengkap dengan ke-7 perbaikannya dan pagar bunga air mata pengantin yang rimbun.
- **Sub-beats visual:**
  1. `01:11.5–01:15.5`: Hujan singkat tertepis atap miring dan kanopi pintu sementara mangkuk oli dan bingkai seng menjaga tiang serta corong tetap aman.
  2. `01:15.5–01:20.0`: Cuaca beralih cerah hangat; lebah klanceng hilir-mudik tenang dari bunga air mata pengantin ke corong stup, dan irisan *topping* di balik mika bening memperlihatkan hamparan pot madu propolis penuh berkilau.
- **SFX:** Rintik hujan singkat (`rain-shower`), suasana halaman cerah (`yard-ambience`), *whoosh* sapuan kamera lembut (`cam-whoosh`).
- **Narration:**
  Sekarang, terik atau hujan, stup bebas semut dan cicak, bunga pakan dekat, dan kantong madu di kotak atas penuh terisi.
- **Captions (46 px, maks 2 baris):**
  `Sekarang, terik atau hujan, stup bebas` / `semut dan cicak, bunga pakan dekat,` / `dan kantong madu di kotak atas penuh terisi.`

---

## Scene 10 — Monetisasi: Timbang Panen Perdana Dua Botol Setengah Kilo (`01:20.0–01:33.5`, 30 kata + tahan tag >= 3 dtk)

- **Shot:** `medium` di sisi depan stup lebah klanceng jadi (stup bertingkat lengkap dan bunga air mata pengantin tetap jelas di sisi kiri-belakang sebagai landmark); timbangan gantung berkeranjang dua botol kaca madu klanceng keemasan mengisi >= 40% lebar frame, dengan palang gantung di langit bersih.
- **Sub-beats visual:**
  1. `01:20.0–01:24.5`: Tiga bulan berjalan; tangan perakit menaruh dua botol kaca bersih berisi penuh madu klanceng kuning-keemasan hasil sedotan (`2 × 250 g`) ke keranjang timbangan gantung hingga jarum menunjuk mantap di `0,5 kg` (`500 g`).
  2. `01:24.5–01:28.5`: Tepat pada *"dua botol"*, tag kertas harga 400 px turun (`0,2 s`, ayunan reda `0,5 s`) dari paku palang timbangan di langit bersih, lalu menampilkan `2 botol × Rp75.000` saat *"tujuh puluh lima ribu sebotol"* diucapkan.
  3. `01:28.5–01:33.5`: Pada *"seratus lima puluh ribu"*, chip kuning `≈ Rp150.000` mekar (`0,15 s`) bersama catatan `estimasi harga pasar / Jul–Sep 2026`, lalu ditahan penuh `>= 3,0 s` di 1x selagi nampan botol stok dapur dan bingkisan tetangga di meja samping tersorot hangat.
- **SFX:** Gemerincing rantai timbangan (`scale-chain`), klik jatuh tag (`tag-click`), pop chip total kuning (`tag-pop`), kucur halus madu (`water-pour` lembut).
- **Narration:**
  Tiga bulan jalan, sedotan panen pertama dapat dua botol, pas setengah kilo. Di pasaran mulai tujuh puluh lima ribu sebotol, jadi sekitar seratus lima puluh ribu. Buat rumah atau tetangga.
- **Captions (46 px, maks 2 baris):**
  `Tiga bulan jalan, sedotan panen pertama` / `dapat dua botol, pas setengah kilo.` / `Di pasaran mulai tujuh puluh lima ribu sebotol,` / `jadi sekitar seratus lima puluh ribu.` / `Buat rumah atau tetangga.`

---

## Scene 11 — Penutup Lebar & End Card (`01:33.5–01:44.0`, 22 kata + `0,625 dtk` *end card*)

- **Shot:** `wide` tarik mundur sore keemasan (*golden dusk*) menampilkan sudut halaman hidup dengan stup lebah klanceng bertingkat lengkap, rambatan bunga air mata pengantin, botol madu panen, kunang-kunang sore, dan lampu jendela rumah hangat; ditutup *hard cut* ke *end card* identik thumbnail.
- **Sub-beats visual:**
  1. `01:33.5–01:39.0`: Kamera *pull-out* lembut memperlihatkan keseluruhan sudut halaman sore dengan stup klanceng bertingkat 7-fitur berdiri kokoh di samping pagar bunga merah muda yang mekar.
  2. `01:39.0–01:43.4`: Pada kalimat tanya penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` sampai akhir kalimat sementara handle `@bikindihalaman.id` *fade in* kecil di bawah caption.
  3. `01:43.4–01:44.0` (`0,625 s` di 1x / `0,5 s` di 1,25x): *Hard cut* bersih (caption padam) ke *end card* identik dengan `exports/thumbnail.png` (panel gelap atas di area aman `1080 × 1080` dengan judul **Stup lebah madu** / **tanpa sengat**).
- **SFX:** Suasana sore halaman lembut (`yard-ambience`), *whoosh* tarik kamera (`cam-whoosh`), hening bersih pada *end card*.
- **Narration:**
  Selamat, kamu sudah punya stup lebah madu tanpa sengat sendiri di rumah. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (46 px, maks 2 baris):**
  `Selamat, kamu sudah punya stup lebah madu` / `tanpa sengat sendiri di rumah.` / `Habis ini, apa lagi yang mau kamu bikin di halaman?`
