# Bikin Menara Cabai Rawit Poros Kompos di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 10 — Editorial v9 / Visual v5)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara menara cabai rawit di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `elevenlabs_api` (board default **Pribs** `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`, atau fallback seri **Roger** `CwhRBWXzGAHq8TQ4Fs17` bila API menolak suara profesional), BGM `none`, SFX organik berdasar event dari pustaka Visual v5 board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (estimated pre-synthesis):** **240 kata lisan**. Pada laju perencanaan `2,40–2,45 kata/dtk`: prediksi narasi mentah `~98,0 dtk`, prediksi komposisi 1x (termasuk jeda sunyi antar-adegan + tahan tag harga `≥3,0 dtk` + `0,625 dtk` *end card*) **`~103–105 dtk`** — tepat di tengah jendela kontrak `90,0–112,5 dtk` di 1x (**`~82–84 dtk`** pada ekspor 1,25x / 30 fps). Akan direkonsiliasi dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 18 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan timbang estimasi panen + 1 penutup lebar & *end card*).

---

## On-screen copy (di luar caption ucapan)

- **Thumbnail & End Card (`0,625 dtk` di 1x / `0,5 dtk` di 1,25x):** Panel gelap di atas tampak lebar menara cabai rawit berporos kompos yang rimbun berbuah merah (dalam area aman 1080 × 1080 tengah, `y 420–1500`) dengan judul 2 baris 104 px DM Sans 900:
  - Baris 1: **Menara cabai rawit** (`Menara` putih hangat `#FFF9E8`, **cabai rawit** kuning `#FFD44D`)
  - Baris 2: **dari sisa dapur** (putih hangat `#FFF9E8`)
- **Price tag (Adegan 10 — Timbang Panen Cabai Rawit):** Tag kertas 400 px tergantung di paku tiang timbangan gantung di samping menara cabai jadi (terjangkar di *world space* di area langit bersih):
  - Baris 1 (38 px): `5 kg × Rp57.000`
  - Chip total (54 px, latar kuning `#FFD44D`): `≈ Rp285.000`
  - Catatan (28 px, 2 baris): `estimasi harga pasar` / `Nov 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi menara cabai.

---

## Scene 1 — Bangun Awal Prematur & Bibit Bawah Layu (`00:00–00:10.5`, 25 kata)

- **Shot:** `wide` sudut halaman tanah hangat kosong dengan rumah tetangga, pagar kayu, dan pohon pisang bergoyang di latar 4-lapis 2.5D; *push-in* ke menara drum saat penyiraman.
- **Sub-beats visual:**
  1. `00:00–00:03` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong dengan satu drum plastik biru-toska bersih (*food-grade*), karung tanah gembur, dan baki bibit cabai rawit; tangan perakit melubangi kantong-kantong tanam bertingkat mengelilingi dinding drum.
  2. `00:03–00:07`: Tanah gembur dituang penuh ke dalam drum dan bibit cabai rawit hijau diselipkan ke tiap kantong samping hingga puncak.
  3. `00:07–00:10.5`: Air disiram dari atas namun langsung meluber keluar dari kantong atas; kamera *push-in* memperlihatkan tanah bagian bawah tetap kering pucat dan bibit cabai tingkat bawah terkulai layu.
- **SFX:** Klik/potong kantong drum (`pvc-snap`), sekop isi tanah (`dig-soil`), kucuran siram air (`water-pour`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu lubangi drum bekas di halaman, terus kamu isi tanah dan tanam cabai, kamu sudah punya menara cabai. Tapi disiram atasnya, bawahnya tetap layu.
- **Captions (46 px, maks 2 baris):**
  `Kalo kamu lubangi drum bekas di halaman,` / `terus kamu isi tanah dan tanam cabai,` / `kamu sudah punya menara cabai.` / `Tapi disiram atasnya, bawahnya tetap layu.`

---

## Scene 2 — Ronde 1: Air Tak Tembus ke Bawah → Pipa Poros Kompos & Cacing (`00:10.5–00:19.5`, 22 kata)

- **Shot:** `close cutaway` irisan memanjang menara drum memperlihatkan jalur air di media tanah dan poros tengah.
- **Sub-beats visual:**
  1. `00:10.5–00:13.5`: Irisan dekat memperlihatkan air siraman atas tertahan padat di lapisan atas dan lari ke tepi sebelum mencapai akar kantong bawah.
  2. `00:13.5–00:16.5`: Tangan perakit menancapkan pipa PVC putih berlubang-lubang tepat di poros tengah drum sampai dasar, lalu memasukkan potongan sisa sayur dapur dan cacing tanah merah ke dalamnya.
  3. `00:16.5–00:19.5`: Saat disiram, air dan sari kompos cacing merembes keluar merata lewat lubang-lubang pipa ke seluruh tingkat akar; bibit cabai bawah bangkit tegak segar.
- **SFX:** Pasang pipa PVC tengah (`pvc-snap`), tuang sisa sayur & kompos (`dig-soil`), aliran resap air (`water-pour`), *whoosh* tarik kamera (`cam-whoosh`).
- **Narration:**
  Air cuma lari di atas sebelum tembus ke bawah. Kamu tancapkan pipa berlubang di tengah, isi sisa sayur dan cacing. Lembapnya rata.
- **Captions (46 px, maks 2 baris):**
  `Air cuma lari di atas sebelum tembus ke bawah.` / `Kamu tancapkan pipa berlubang di tengah,` / `isi sisa sayur dan cacing. Lembapnya rata.`

---

## Scene 3 — Ronde 2: Lalat di Mulut Pipa Kompos → Tutup Rapat Pipa (`00:19.5–00:28.5`, 21 kata)

- **Shot:** `medium` bagian puncak menara cabai dengan mulut pipa PVC poros tengah menonjol di antara bibit puncak.
- **Sub-beats visual:**
  1. `00:19.5–00:22.5`: Tiga hari berjalan; kawanan lalat kecil berputar mengerubungi sisa sayur di mulut pipa kompos tengah yang masih menganga terbuka.
  2. `00:22.5–00:25.5`: Tangan perakit memasang tutup terakota/PVC rapat menutup mulut atas pipa poros kompos.
  3. `00:25.5–00:28.5`: Lalat langsung terbang menjauh tak bisa masuk, puncak menara tampak rapi bersih tanpa kepulan bau, sementara cacing di dalam pipa tetap aktif mengurai kompos.
- **SFX:** *Whoosh* fokus ke puncak (`cam-whoosh`), klik tutup pipa rapat (`pvc-snap`), hembus angin halaman (`yard-ambience`).
- **Narration:**
  Tiga hari jalan, lalat mengerubungi mulut pipa kompos yang terbuka. Kamu pasang tutup rapat di ujung pipa. Lalat hilang, bebas bau.
- **Captions (46 px, maks 2 baris):**
  `Tiga hari jalan, lalat mengerubungi` / `mulut pipa kompos yang terbuka.` / `Kamu pasang tutup rapat di ujung pipa.` / `Lalat hilang, bebas bau.`

---

## Scene 4 — Ronde 3: Genangan Dasar Bikin Akar Pengap → Dudukan Bata & Baki Lindi (`00:28.5–00:37.5`, 22 kata)

- **Shot:** `close cutaway` bagian dasar drum menara cabai dan permukaan tanah halaman di bawahnya.
- **Sub-beats visual:**
  1. `00:28.5–00:31.5`: Seminggu kemudian; irisan bawah memperlihatkan air lebihan menggenang terjebak di dasar drum yang rapat sehingga ujung akar bawah menguning pengap.
  2. `00:31.5–00:34.5`: Tangan perakit memberi lubang-lubang kuras di dasar drum, menaikkan menara ke atas dudukan bata merah kokoh, dan menyelipkan baki penampung di kolongnya.
  3. `00:34.5–00:37.5`: Kelebihan air sari kompos (*air lindi*) menetes bersih ke baki kolong tanpa menggenangi akar; akar bawah kembali putih sehat bernapas.
- **SFX:** Ketuk susun dudukan bata (`wood-stake`), klik lubang/baki (`pvc-snap`), tetes kuras air lindi (`water-drain`).
- **Narration:**
  Seminggu kemudian, air lebihan menggenang di dasar bikin akar pengap. Kamu beri lubang kuras di atas dudukan bata berbaki penampung. Akarnya sehat.
- **Captions (46 px, maks 2 baris):**
  `Seminggu kemudian, air lebihan menggenang` / `di dasar bikin akar pengap.` / `Kamu beri lubang kuras di atas` / `dudukan bata berbaki penampung. Akarnya sehat.`

---

## Scene 5 — Ronde 4: Panas Siang Mengeringkan Mulut Kantong → Mulsa Sabut Kelapa (`00:37.5–00:46.5`, 21 kata)

- **Shot:** `medium-wide` tampak samping menara cabai di atas dudukan bata saat matahari tengah hari bersinar terik.
- **Sub-beats visual:**
  1. `00:37.5–00:40.5`: Matahari siang memancarkan kilau panas (*heat shimmer*); tanah terbuka di mulut kantong-kantong samping tampak cepat mengering pucat dan daun agak merunduk.
  2. `00:40.5–00:43.5`: Tangan perakit menyelipkan cincin mulsa serat sabut kelapa keemasan menutupi tanah di setiap mulut kantong tanam dan puncak drum.
  3. `00:43.5–00:46.5`: Kelembapan di balik sabut kelapa terjaga teduh kecokelatan; daun-daun cabai kembali segar menghijau di tengah terik siang.
- **SFX:** Gesek pasang serat sabut kelapa (`fabric-net`), *whoosh* geser kamera (`cam-whoosh`).
- **Narration:**
  Pas tengah hari, terik matahari bikin tanah di mulut kantong kering. Kamu selipkan mulsa sabut kelapa di tiap kantong. Tanahnya adem.
- **Captions (46 px, maks 2 baris):**
  `Pas tengah hari, terik matahari bikin` / `tanah di mulut kantong kering.` / `Kamu selipkan mulsa sabut kelapa` / `di tiap kantong. Tanahnya adem.`

---

## Scene 6 — Ronde 5: Hujan Deras Merontokkan Bunga → Tudung Plastik Bening Lengkung (`00:46.5–00:55.0`, 20 kata)

- **Shot:** `medium` bagian atas-tengah menara cabai yang mulai berbunga putih saat awan mendung menurunkan hujan deras.
- **Sub-beats visual:**
  1. `00:46.5–00:49.5`: Hujan deras mengguyur miring; butiran air menghantam ranting berbunga hingga beberapa kuntum bunga putih cabai gugur jatuh.
  2. `00:49.5–00:52.5`: Tangan perakit menancapkan dua tiang bambu ramping di sisi menara dan memasang tudung plastik bening melengkung di atas puncak menara.
  3. `00:52.5–00:55.0`: Air hujan terbelokkan ke samping di luar kanopi menara sementara cahaya tetap menembus tudung bening; bunga-bunga putih bertahan utuh mulai menjadi bakal buah.
- **SFX:** Derai hujan halaman (`rain-shower`), ketuk tiang bambu (`wood-stake`), bentang tudung plastik (`tarp-rustle`).
- **Narration:**
  Begitu hujan deras turun, hantaman air bikin bunga cabai rontok. Kamu pasang tudung plastik bening melengkung di atasnya. Bunganya aman.
- **Captions (46 px, maks 2 baris):**
  `Begitu hujan deras turun, hantaman air` / `bikin bunga cabai rontok.` / `Kamu pasang tudung plastik bening` / `melengkung di atasnya. Bunganya aman.`

---

## Scene 7 — Ronde 6: Kutu Kebul & Daun Keriting → Papan Perangkap Kuning (`00:55.0–01:03.5`, 20 kata)

- **Shot:** `close cutaway` pucuk daun cabai dan tiang bambu samping menara pada bulan kedua.
- **Sub-beats visual:**
  1. `00:55.0–00:58.0`: Masuk bulan kedua; bintik-bintik kutu kebul putih beterbangan halus di bawah daun dan beberapa pucuk muda mulai mengeriting.
  2. `00:58.0–01:01.0`: Tangan perakit menggantung papan perangkap likat berwarna kuning oker pada tiang bambu di sisi kanopi menara.
  3. `01:01.0–01:03.5`: Kutu kebul putih tertarik dan menempel tertangkap di papan perangkap; tunas-tunas pucuk baru tumbuh lebar mulus hijau segar.
- **SFX:** *Whoosh* dekat ke pucuk (`cam-whoosh`), klik gantung papan perangkap (`tag-click`), angin halaman (`yard-ambience`).
- **Narration:**
  Masuk bulan kedua, kutu kebul putih datang bikin pucuk daun keriting. Kamu gantung perangkap kuning di tiang samping. Pucuknya mulus.
- **Captions (46 px, maks 2 baris):**
  `Masuk bulan kedua, kutu kebul putih datang` / `bikin pucuk daun keriting.` / `Kamu gantung perangkap kuning` / `di tiang samping. Pucuknya mulus.`

---

## Scene 8 — Ronde 7: Cabang Berbuah Lebat Merunduk → Gelang Bambu Penyangga (`01:03.5–01:11.5`, 18 kata)

- **Shot:** `medium` lingkar tengah menara cabai yang kini dipenuhi dompolan cabai rawit hijau-oranye-merah.
- **Sub-beats visual:**
  1. `01:03.5–01:06.0`: Buah cabai rawit tumbuh lebat memerah di kantong-kantong samping hingga dahan melengkung berat ke bawah hampir patah.
  2. `01:06.0–01:09.0`: Tangan perakit memasang gelang bilah bambu melingkar yang diikat ke tiang samping mengelilingi menara untuk menopang dahan-dahan luar.
  3. `01:09.0–01:11.5`: Seluruh cabang penuh cabai merah berdiri tertopang rapi menghadap keluar sehingga sangat mudah dijangkau dan dipetik.
- **SFX:** Ketuk ikat gelang bambu (`wood-stake`), gesek ikatan tali/daun (`fabric-net`), *whoosh* tarik kamera (`cam-whoosh`).
- **Narration:**
  Giliran buahnya lebat memerah, cabang samping merunduk hampir patah. Kamu lingkarkan gelang bambu penyangga mengelilingi menara. Cabangnya kokoh.
- **Captions (46 px, maks 2 baris):**
  `Giliran buahnya lebat memerah,` / `cabang samping merunduk hampir patah.` / `Kamu lingkarkan gelang bambu penyangga` / `mengelilingi menara. Cabangnya kokoh.`

---

## Scene 9 — Sistem Stabil (`01:11.5–01:20.0`, 20 kata)

- **Shot:** `wide` pojok halaman menampilkan menara cabai rawit lengkap dengan ke-7 perbaikannya yang berjalan selaras dari hujan singkat ke cerah hangat.
- **Sub-beats visual:**
  1. `01:11.5–01:15.5`: Hujan ringan menetes dari tudung plastik bening tanpa menjatuhkan bunga; dudukan bata dan baki kolong menjaga akar bebas genangan.
  2. `01:15.5–01:20.0`: Matahari bersinar cerah; irisan semi-transparan sekilas memperlihatkan cacing mengurai kompos di pipa tengah berpenutup rapat, mulsa sabut menjaga kantong, perangkap kuning bersih, gelang bambu menopang ratusan cabai rawit merah menyala.
- **SFX:** Rintik hujan singkat (`rain-shower`), tetes baki lindi (`water-drain`), suasana halaman cerah (`yard-ambience`).
- **Narration:**
  Sekarang, terik atau hujan, sisa dapur jadi kompos cacing, tanah lembap sampai bawah, dan cabai merah rimbun di seluruh menara.
- **Captions (46 px, maks 2 baris):**
  `Sekarang, terik atau hujan, sisa dapur` / `jadi kompos cacing, tanah lembap sampai bawah,` / `dan cabai merah rimbun di seluruh menara.`

---

## Scene 10 — Monetisasi: Timbang Panen Cabai Rawit (`01:20.0–01:33.5`, 30 kata + tahan tag ≥3 dtk)

- **Shot:** `medium` di sisi depan menara cabai rawit jadi (menara lengkap tetap jelas di sisi kiri-belakang sebagai landmark); bakul bambu penuh cabai rawit merah segar dan timbangan gantung mengisi ≥40% lebar frame, dengan tiang gantung di langit bersih.
- **Sub-beats visual:**
  1. `01:20.0–01:24.5`: Tiga bulan berjalan; tangan perakit menuang hasil petik cabai rawit merah segar ke bakul timbangan gantung di samping menara hingga jarum menunjuk mantap ke `5 kg`.
  2. `01:24.5–01:28.5`: Pada *"lima kilo"*, tag harga kertas 400 px jatuh dari paku palang atas di langit bersih (*drop* `0,2 s`, ayun redam `0,5 s`) menampilkan `5 kg × Rp57.000` saat *"lima puluh tujuh ribu sekilo"* diucapkan.
  3. `01:28.5–01:33.5`: Pada *"dua ratus delapan puluh lima ribu"*, chip kuning `≈ Rp285.000` mekar (`0,15 s`) bersama `estimasi harga pasar / Nov 2026`, lalu ditahan utuh `≥3,0 s` di 1x selagi mangkuk dapur dan kantong warung di meja samping disorot hangat saat *"Masuk dapur dan warung sebelah."*
- **SFX:** Tuang butiran cabai ke bakul (`pellet-scatter`), rantai timbangan gantung (`scale-chain`), klik jatuh tag (`tag-click`), pop total kuning (`tag-pop`).
- **Narration:**
  Tiga bulan jalan, panen menara ini terkumpul sekitar lima kilo. Di pasar lima puluh tujuh ribu sekilo, jadi sekitar dua ratus delapan puluh lima ribu. Masuk dapur dan warung sebelah.
- **Captions (46 px, maks 2 baris):**
  `Tiga bulan jalan, panen menara ini` / `terkumpul sekitar lima kilo.` / `Di pasar lima puluh tujuh ribu sekilo,` / `jadi sekitar dua ratus delapan puluh lima ribu.` / `Masuk dapur dan warung sebelah.`

---

## Scene 11 — Penutup Lebar & End Card (`01:33.5–01:44.0`, 21 kata + `0,625 dtk` *end card*)

- **Shot:** `wide` tarik mundur sore keemasan (*golden dusk*) menampilkan sudut halaman hidup dengan menara cabai rawit lengkap berbuah merah, bakul panen, kunang-kunang sore, dan lampu jendela rumah hangat; ditutup *hard cut* ke *end card* identik thumbnail.
- **Sub-beats visual:**
  1. `01:33.5–01:39.0`: Kamera *pull-out* lembut memperlihatkan siluet utuh menara cabai berporos kompos dengan seluruh 7 komponen perbaikan berdiri subur di sudut halaman sore.
  2. `01:39.0–01:43.4`: Pada kalimat tanya penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` sampai akhir kalimat sementara handle `@bikindihalaman.id` *fade in* kecil di bawah caption.
  3. `01:43.4–01:44.0` (`0,625 s` di 1x / `0,5 s` di 1,25x): *Hard cut* ke *end card* identik dengan thumbnail PNG (caption bersih, panel gelap atas di area aman 1080 × 1080 dengan judul **Menara cabai rawit** / **dari sisa dapur**).
- **SFX:** Suasana sore halaman lembut (`yard-ambience`), *whoosh* tarik kamera (`cam-whoosh`), hening bersih pada *end card*.
- **Narration:**
  Selamat, kamu sudah punya menara cabai rawit sendiri dari sisa dapur. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (46 px, maks 2 baris):**
  `Selamat, kamu sudah punya menara cabai rawit` / `sendiri dari sisa dapur.` / `Habis ini, apa lagi yang mau kamu bikin di halaman?`
