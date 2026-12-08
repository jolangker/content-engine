# Bikin Rak Talang Stroberi Irigasi Tetes Otomatis di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Related backyard builds* (3-tier A-frame PVC gutter strawberry rack with automated digital LCD drip irrigation)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara rak talang stroberi (*Fragaria × ananassa*) di satu sudut halaman rumah yang sama.
- **Affiliate boundary:** Mode afiliasi Shopee aktif (`topic-first`, 1 item hero: *timer siram otomatis digital LCD + selang irigasi tetes*, URL terverifikasi di `EPISODE.md` & `CONTENT_PACKAGE.md`). Di dalam video, alat disebut murni secara fungsional (`timer siram otomatis`, `selang tetes mikro`) tanpa nama merek/toko, tanpa logo, tanpa harga beli alat, dan tanpa ajakan klik tautan lisan.
- **Voice & Audio:** Fish Audio `s3-pro-free` via `narration.py` (`fish_audio_api`, board default **Liam**, `f74eaa8696fe42d8aa6fabdfe4f1a9fd` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **236 kata lisan** (`27 + 21 + 23 + 20 + 21 + 21 + 21 + 21 + 16 + 23 + 22`; kalimat pertama 18 kata, `"Tapi"` hanya muncul 1× di hook). Estimasi 1× **`~98,3–101,7 dtk narasi / ~102,5–105,8 dtk film`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1×; **`~82,0–84,6 dtk`** pada ekspor `1,25×` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis dan di-align.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan timbang panen perdana & estimasi harga + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **RAK STROBERI** (putih hangat `#FFF9E8`)
  - Baris 2: **PANEN 4 KG!** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan tumpukan kayu rangka mentah, tiga talang PVC polos, dan bibit stroberi polybag.
  - Belahan kanan (`HASIL`): rak kayu bentuk-A 3 tingkat bertalang PVC putih lengkap dengan atap plastik bening melengkung, timer siram otomatis hijau berlayar LCD di keran samping dengan selang tetes hitam & penetes merah, jaring halus anti-burung, serta rimbun daun hijau dan puluhan buah stroberi merah ranum menggantung di bawah cahaya berbintik, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **TALANG KOSONG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN STROBERI!**
- **Price tag (Adegan 10 — Timbang Panen Gelombang Pertama 4 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping rak talang stroberi jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `4 kg × Rp40.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp160.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga kebun` / `Jun 2025`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi rak talang stroberi, timer hijau, dan keranjang panen.

---

## Scene 1 — Bangun Awal Prematur & Pangkal Membusuk (`00:00.0–00:11.4`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang, keran dinding di kiri); *push-in* ke talang tengah 3-lapis saat pangkal stroberi membusuk tiga hari kemudian.
- **Sub-beats visual:**
  1. `00:00.0–00:03.8` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong dengan tumpukan kayu kaso mentah dan tiga talang PVC putih polos; perakit 2-bone IK langsung menegakkan rangka bentuk-A dan menyusun tiga tingkat talang bertangga.
  2. `00:03.8–00:07.6`: Perakit mengisi talang rapat dengan tanah halaman padat lalu menanam deretan bibit stroberi hijau di ketiga tingkat talang.
  3. `00:07.6–00:11.4`: Transisi cahaya ke hari ketiga; permukaan tanah dalam talang becek menggenang, daun stroberi layu terkulai, dan pangkal mahkota batang menghitam membusuk.
- **SFX:** Ketuk rangka kayu (`wood-stake` ×2), jepit talang PVC (`pvc-snap`), sekop tanah (`dig-soil`), siram becek (`water-splash`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu susun tiga talang di rangka kayu, habis itu kamu tanam stroberi, kamu sudah punya rak stroberi. Tapi tiga hari jalan, pangkalnya malah membusuk nyaris mati.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu susun tiga talang di rangka kayu,` / `habis itu kamu tanam stroberi, kamu sudah punya rak stroberi.` / `Tapi tiga hari jalan, pangkalnya malah membusuk nyaris mati.`

---

## Scene 2 — Ronde 1: Talang Rapat Menahan Air → Lubang Drainase & Media Sekam Bakar Berpori (`00:11.4–00:20.2`, 21 kata)

- **Shot:** `macro cutaway` penampang 3-lapis salah satu talang PVC dan zona akar stroberi (`1,65×` zoom dengan *caption-safe* `Camera2D`).
- **Sub-beats visual:**
  1. `00:11.4–00:14.2`: Penampang 3-lapis memperlihatkan dasar talang PVC tanpa lubang dengan air coklat menggenang merendam akar dan pangkal batang stroberi.
  2. `00:14.2–00:17.4`: Tangan perakit mengebor deretan lubang drainase di dasar talang, menabur kerikil tipis, lalu mengganti tanah padat dengan media gembur **sekam bakar hitam dan serat sabut kelapa berpori** sambil menaruh mahkota tepat di permukaan.
  3. `00:17.4–00:20.2`: Air berlebih langsung menetes jernih keluar dari lubang bawah talang; zona akar berongga udara dan daun stroberi tegak segar kembali.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), bor/lubangi PVC (`pvc-snap` ×2), tuang media berpori (`dig-soil`), tetes drainase (`water-drain`), klik segar (`tag-click`).
- **Narration:**
  Talang rapat bikin air menggenang merendam akar. Kamu bor lubang dasar, ganti media sekam bakar berpori. Airnya lancar, daun segar lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Talang rapat bikin air menggenang merendam akar.` / `Kamu bor lubang dasar, ganti media sekam bakar berpori.` / `Airnya lancar, daun segar lagi.`

---

## Scene 3 — Ronde 2: Media Dangkal Cepat Kering → Timer Siram Otomatis Digital & Selang Tetes Mikro (`00:20.2–00:30.2`, 23 kata)

- **Shot:** `medium` jalur keran halaman kiri menuju tiga tingkat talang rak stroberi (*lateral route track* mengikuti selang tetes hitam dari bodi timer hijau digital ke pangkal akar).
- **Sub-beats visual:**
  1. `00:20.2–00:23.4`: Seminggu jalan di terik siang OKLCH; media berpori dalam talang dangkal berubah pucat kering retak saat tak sempat disiram, membuat daun stroberi mulai layu.
  2. `00:23.4–00:27.0`: Tangan perakit memasang **timer siram otomatis bulat hijau berbingkai putih transparan dengan layar LCD monokrom dan deretan tombol putih** langsung pada keran kuningan, lalu membentangkan **selang irigasi hitam tipis dengan penetes mikro berkepala merah** ke tiap pangkal tanaman di ketiga tingkat talang.
  3. `00:27.0–00:30.2`: Layar LCD berganti ke `07:00`, katup internal membuka dengan klik halus, dan tetesan air jernih keluar serentak tepat di akar media sementara daun di atasnya tetap kering segar.
- **SFX:** *Whoosh* geser ke keran (`cam-whoosh`), ulir & klik timer ke keran (`pvc-snap` ×2), bentang selang (`tarp-rustle`), klik katup digital (`tag-click`), tetes irigasi mikro (`water-pour`), pop lembap (`tag-pop`).
- **Narration:**
  Seminggu jalan, media dangkal cepat kering pas ditinggal sibuk. Kamu pasang timer siram otomatis dengan selang tetes mikro. Akar lembap, daun tetap kering.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, media dangkal cepat kering pas ditinggal sibuk.` / `Kamu pasang timer siram otomatis dengan selang tetes mikro.` / `Akar lembap, daun tetap kering.`

---

## Scene 4 — Ronde 3: Sulur Panjang Menyedot Energi → Pangkas Sulur di Pangkal (`00:30.2–00:38.8`, 20 kata)

- **Shot:** `close cutaway` dua tingkat talang bagian depan (selang tetes hitam & penetes merah tetap terbaca rapi di pangkal tanaman).
- **Sub-beats visual:**
  1. `00:30.2–00:33.0`: Masuk bulan pertama; sulur hijau panjang (*stolon*) menjuntai ramai ke bawah dari tiap rumpun sementara kuncup bunga tak kunjung keluar.
  2. `00:33.0–00:36.0`: Tangan perakit dengan gunting taman memotong pangkal sulur berlebih satu per satu dengan rapi.
  3. `00:36.0–00:38.8`: Aliran nutrisi yang kembali ke rumpun utama memunculkan deretan kuncup dan kelopak bunga putih bermata kuning cerah di sepanjang talang.
- **SFX:** *Whoosh* masuk rapat (`cam-whoosh`), gunting pangkas (`pvc-snap` ×2), gesek daun (`fabric-net`), pop kuncup (`tag-pop`).
- **Narration:**
  Masuk bulan pertama, sulur panjang tumbuh lebat tanpa bunga. Kamu gunting sulur di pangkalnya. Nutrisi langsung fokus memunculkan kuncup putih.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan pertama, sulur panjang tumbuh lebat tanpa bunga.` / `Kamu gunting sulur di pangkalnya.` / `Nutrisi langsung fokus memunculkan kuncup putih.`

---

## Scene 5 — Ronde 4: Hujan Deras Memar & Jamur Buah → Atap Plastik Bening Melengkung (`00:38.8–00:47.8`, 21 kata)

- **Shot:** `medium-wide` keseluruhan rak bentuk-A di hujan deras OKLCH (langit badai biru gelap, timer hijau dan selang hitam tetap tampak di sisi kiri).
- **Sub-beats visual:**
  1. `00:38.8–00:41.8`: Hujan deras tropis mengguyur langsung ke rak terbuka; kelopak bunga putih rontok dan bakal buah muda basah memunculkan bercak jamur kelabu.
  2. `00:41.8–00:45.0`: Perakit memasang lengkungan pipa/bambu di atas puncak rangka kayu lalu merentangkan **atap plastik bening melengkung** dengan sisi kiri-kanan tetap terbuka lapang.
  3. `00:45.0–00:47.8`: Air hujan meluncur deras di luar lengkungan plastik bening sementara bunga dan bakal buah di bawahnya tetap kering terkena cahaya matahari cerah berangin.
- **SFX:** Hujan deras (`rain-shower`), bentang plastik bening (`tarp-rustle`), jepit lengkung atap (`wood-stake`), kilau cerah (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, bunga rontok dan bakal buah berjamur. Kamu rentangkan atap plastik bening bersisi terbuka. Hujan terhalang, matahari tetap masuk.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, bunga rontok dan bakal buah berjamur.` / `Kamu rentangkan atap plastik bening bersisi terbuka.` / `Hujan terhalang, matahari tetap masuk.`

---

## Scene 6 — Ronde 5: Buah Bengkok Kurang Serbuk Sari → Penyerbukan Manual Kuas Lembut (`00:47.8–00:56.8`, 21 kata)

- **Shot:** `macro cutaway` kelopak bunga putih stroberi dan bakal buah di tepi talang (`1,70×` zoom dengan *caption-safe* `Camera2D`).
- **Sub-beats visual:**
  1. `00:47.8–00:50.8`: Di bawah atap hujan, bakal buah muda yang muncul tampak bengkok kecil tidak simetris karena butir serbuk sari hanya menempel sebagian.
  2. `00:50.8–00:54.0`: Di cahaya pagi hangat, ujung **kuas lembut kecil** menyapu perlahan memutar di pusat kuning bunga putih, menyebarkan butir serbuk emas merata ke seluruh bakal biji.
  3. `00:54.0–00:56.8`: Bakal buah berkembang membesar bulat simetris dan menggantung mulus di tepi talang putih.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), sapuan kuas lembut (`fabric-net`), pop buah bulat (`tag-pop`), suasana pagi (`yard-ambience`).
- **Narration:**
  Giliran buah muncul, bentuknya bengkok karena serbuk sari kurang rata. Tiap pagi kamu sapu tengah bunga pakai kuas lembut. Buahnya bulat besar.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran buah muncul, bentuknya bengkok` / `karena serbuk sari kurang rata.` / `Tiap pagi kamu sapu tengah bunga pakai kuas lembut. Buahnya bulat besar.`

---

## Scene 7 — Ronde 6: Burung Mematuki Buah Matang → Jaring Halus Berjarak (`00:56.8–01:05.8`, 21 kata)

- **Shot:** `medium` sisi depan rak stroberi bertingkat (atap plastik bening melengkung di atas dan timer hijau di samping kiri tetap jelas sebagai *landmark*).
- **Sub-beats visual:**
  1. `00:56.8–00:59.8`: Buah stroberi mulai memerah cerah menggantung di tiga tingkat talang; dua burung halaman menukik turun hinggap di tepi talang dan mematuk buah matang hingga berlubang.
  2. `00:59.8–01:03.0`: Perakit memasang bingkai penyangga renggang lalu merentangkan **jaring halus transparan berjarak** menutup bagian depan rak tanpa menempel langsung pada buah.
  3. `01:03.0–01:05.8`: Burung yang mendekat mentok memantul di jaring halus lalu terbang pergi, sementara gugusan stroberi merah matang utuh berkilau di balik jaring.
- **SFX:** Kepak & gesek (`fabric-net` ×2), klik bingkai jaring (`wood-stake`), jepit pinggir jaring (`pvc-snap`), klik aman (`tag-click`).
- **Narration:**
  Pas stroberi mulai memerah, burung halaman datang mematuki buahnya. Kamu tutup depan rak pakai jaring halus berjarak. Burung tertahan, buah matang utuh.
- **Captions (`46 px`, maks 2 baris):**
  `Pas stroberi mulai memerah, burung halaman datang mematuki buahnya.` / `Kamu tutup depan rak pakai jaring halus berjarak.` / `Burung tertahan, buah matang utuh.`

---

## Scene 8 — Ronde 7: Buah Susulan Mengecil → Pupuk Cair Kalium ke Pangkal Akar (`01:05.8–01:14.8`, 21 kata)

- **Shot:** `close cutaway` penampang 3-lapis talang tengah memperlihatkan media berpori, pangkal akar, penetes mikro, dan gugusan buah gelombang kedua.
- **Sub-beats visual:**
  1. `01:05.8–01:08.8`: Setelah petikan awal, buah stroberi susulan yang muncul di talang dangkal tampak lebih kecil dan pucat karena unsur kalium di media menipis.
  2. `01:08.8–01:12.0`: Perakit menakar dan mengocorkan **pupuk cair kaya kalium** pelan ke pangkal akar di setiap lubang talang.
  3. `01:12.0–01:14.8`: Serapan nutrisi di penampang akar membuat buah gelombang berikutnya kembali menggantung besar, merah pekat berkilau (*specular sweep*), dan segar.
- **SFX:** *Whoosh* masuk penampang (`cam-whoosh`), kocor pupuk cair (`water-pour`), resap halus (`water-drain`), pop buah besar (`tag-pop`).
- **Narration:**
  Lama-lama, buah susulan mengecil karena media dangkal kehabisan kalium. Kamu kocorkan pupuk cair kalium ke pangkal akar. Buahnya kembali besar dan manis.
- **Captions (`46 px`, maks 2 baris):**
  `Lama-lama, buah susulan mengecil karena media dangkal kehabisan kalium.` / `Kamu kocorkan pupuk cair kalium ke pangkal akar.` / `Buahnya kembali besar dan manis.`

---

## Scene 9 — Sistem Stabil (`01:14.8–01:21.6`, 16 kata)

- **Shot:** `wide` menyeluruh sudut halaman menampilkan rak talang stroberi bentuk-A 2.5D yang utuh dengan ketujuh perbaikan tetap terbaca (lubang drainase & sekam bakar, timer hijau digital LCD + selang tetes mikro aktif, tanaman bebas sulur berlebih, atap plastik bening melengkung, buah bulat mulus, jaring halus terlipat/terpasang rapi, dan buah merah lebat).
- **Sub-beats visual:**
  1. `01:14.8–01:18.2`: Hujan tipis lewat meluncur rapi di atas atap plastik bening lalu berganti cerah berbintik; timer digital hijau di keran kiri mengaktifkan tetesan mikro serentak ke ketiga tingkat talang.
  2. `01:18.2–01:21.6`: Gugusan stroberi merah cerah menggantung lebat dan mulus di balik jaring halus berjarak, membuktikan sistem berjalan stabil.
- **SFX:** Rintik hujan sebentar (`rain-shower`), klik timer (`tag-click`), tetes mikro (`water-pour`), suasana halaman cerah (`yard-ambience`).
- **Narration:**
  Sekarang, hujan terhalang atap bening, siraman otomatis terjadwal rapi, burung tertahan jaring, dan buah merah menggantung lebat.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, hujan terhalang atap bening, siraman otomatis` / `terjadwal rapi, burung tertahan jaring, dan buah merah menggantung lebat.`

---

## Scene 10 — Panen Gelombang Pertama & Estimasi Nilai (`01:21.6–01:33.6`, 23 kata)

- **Shot:** `medium` interaksi timbangan gantung tepat di sebelah rak talang stroberi jadi (`>= 45%` lebar frame; rak talang bertingkat, atap bening, dan timer hijau di keran tetap menjadi *landmark* di latar).
- **Sub-beats visual:**
  1. `01:21.6–01:25.4`: Bulan ketiga (pohon pisang dan semak halaman makin rimbun); perakit menggantung keranjang panen berisi deretan kemasan mika penuh stroberi merah segar ke pengait timbangan gantung — jarum berayun mantap berhenti di **`4 kg`**.
  2. `01:25.4–01:28.8`: Pada kata `"empat"`, tag kertas `400 px` jatuh berayun di paku palang (`world space` terkunci via `v6WorldToScreen`), memunculkan **`4 kg`** lalu **`× Rp40.000`** tepat pada kata harganya.
  3. `01:28.8–01:33.6`: Chip kuning **`≈ Rp160.000`** muncul menonjol diikuti catatan `estimasi harga kebun / Jun 2025`, bertahan terbaca penuh `>= 3,2 dtk` di 1× tanpa mencampur biaya bahan atau janji untung.
- **SFX:** Gemerincing rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`), suasana cerah (`yard-ambience`).
- **Narration:**
  Bulan ketiga, panen gelombang pertama kamu timbang sekitar empat kilo. Di kebun empat puluh ribu per kilo, kurang lebih seratus enam puluh ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Bulan ketiga, panen gelombang pertama kamu timbang sekitar empat kilo.` / `Di kebun empat puluh ribu per kilo,` / `kurang lebih seratus enam puluh ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:33.6–01:43.4`, 22 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, rak talang stroberi bentuk-A lengkap dengan atap bening, timer hijau + selang tetes, jaring halus, dan keranjang stroberi merah terlihat utuh).
- **Sub-beats visual:**
  1. `01:33.6–01:38.2`: Kamera mundur halus (*pull-out*) memperlihatkan seluruh sudut halaman senja yang asri dengan rak talang stroberi tiga tingkat beririgasi otomatis yang telah jadi dan keranjang hasil panen di sampingnya.
  2. `01:38.2–01:43.4`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya rak talang stroberi sendiri, lengkap dengan penyiraman otomatisnya. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya rak talang stroberi sendiri,` / `lengkap dengan penyiraman otomatisnya.` / `Habis ini, apa lagi yang mau kamu bikin di halaman?`
