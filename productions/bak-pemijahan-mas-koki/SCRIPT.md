# Bikin Bak Pemijahan Ikan Mas Koki di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Hatchery and stock* (backyard *Carassius auratus* goldfish spawning, egg hatching, fry nursery & juvenile stock grading station)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara bak pemijahan dan pendederan ikan mas koki di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **237 kata lisan** (`26 + 21 + 21 + 20 + 21 + 20 + 22 + 22 + 18 + 23 + 23`; kalimat pertama 19 kata, `"Tapi"` hanya muncul 1× di hook). Pada laju rencana `2,4 kata/dtk` setara `~98,8 dtk` narasi mentah / **`~102,8 dtk` komposisi 1×** (atau pada laju empiris Pribs `~2,33 kata/dtk` setara `~101,7 dtk` narasi / **`~105,7 dtk` komposisi 1×** — tepat di tengah jendela kontrak `90,0–112,5 dtk` di 1×; **`~82–85 dtk`** pada ekspor `1,25×` / 30 fps). Semua timestamp di bawah bersifat estimasi pra-sintesis dan akan dikunci persis terhadap `audio_meta.json` sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian bermakna (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan kemas & estimasi panen perdana + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.
- **Catatan visualisasi:** Inkubasi telur (`2–3 hari`), pakan awal (`hari ke-4`), filtrasi lembut (`minggu ke-3`), sortir ukuran (`bulan ke-2`), dan panen perdana (`bulan ke-3`) dikompresi waktu secara ilustratif agar hubungan sebab-akibat tiap komponen terbaca jelas.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Bak pemijahan koki** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan papan alas kayu dan satu bak bulat plastik kosong beserta kantong sepasang induk mas koki awal.
  - Belahan kanan (`HASIL`): diorama 2.5D stasiun bak pemijahan & pendederan mas koki lengkap di bawah rangka bambu & atap paranet berbintik cahaya, rumpun eceng gondok berakar telur, aerator gelembung halus, pipa pelimpah berkasa, filter spons + ember air endapan, serta bak pembesaran penuh anakan mas koki oranye-putih berekor mekar, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **SATU BAK KOSONG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 100 MAS KOKI!**
- **Price tag (Adegan 10 — Kemas Panen Perdana 100 Ekor):** Tag kertas `400 px` tergantung tali pada paku tiang bambu di sebelah meja kemas 2 kantong oksigen (terjangkar di *world space* via `v6WorldToScreen`):
  - Baris 1 (`38 px`): `100 ekor × Rp3.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp300.000`
  - Catatan (`28 px`, 2 baris): `estimasi pengepul hias` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi stasiun bak pemijahan jadi.

---

## Scene 1 — Bangun Awal Bak Bulat & Telur Dimakan Induk (`00:00.0–00:11.0`, 26 kata)

- **Shot:** `wide` sudut halaman kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang, tanah terakota); *push-in* halus ke bak bulat saat induk koki melahap telurnya.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi dua papan alas bata/kayu, satu bak bulat kosong, dan ember air; perakit 2-bone IK langsung meletakkan bak bulat di atas alas.
  2. `00:03.6–00:07.6`: Perakit menuang air jernih dangkal (`~25 cm`) ke dalam bak cutaway 3-lapis lalu melepas sepasang induk ikan mas koki oranye-putih gemuk yang mulai berenang.
  3. `00:07.6–00:11.0`: Keesokan paginya (cahaya pagi OKLCH); butiran telur bening tersebar di dasar bak polos, dan induk mas koki langsung menukik melahap telur-telurnya sendiri.
- **SFX:** Letak bak di alas (`wood-stake`, `pvc-snap`), tuang air (`water-pour`), kecipak lepas ikan (`water-splash`), *whoosh* push-in (`cam-whoosh`), kecipak makan telur (`water-splash`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu taruh bak di halaman, lalu kamu isi air dan induk koki, kamu sudah punya bak mas koki. Tapi besok paginya, telurnya habis dimakan induknya.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu taruh bak di halaman,` / `lalu kamu isi air dan induk koki,` / `kamu sudah punya bak mas koki.` / `Tapi besok paginya, telurnya habis dimakan induknya.`

---

## Scene 2 — Ronde 1: Telur Dimakan Induk → Rumpun Eceng Gondok & Bak Penetasan (`00:11.0–00:20.0`, 21 kata)

- **Shot:** `macro cutaway` penampang 3-lapis fokus ke permukaan & akar eceng gondok lalu geser lateral ke bak penetasan baru di sebelah (`75%` lebar layar).
- **Sub-beats visual:**
  1. `00:11.0–00:13.8`: Penampang dekat menampilkan telur-telur lengket di lantai polos langsung disambar mulut induk koki.
  2. `00:13.8–00:17.2`: Tangan perakit 2-bone IK mengapungkan **rumpun eceng gondok** berakar rimbun ke bak induk sehingga butiran telur bening menempel rapat di serabut akar, lalu mengangkat rumpun akar bertelur itu ke **bak penetasan** terpisah di sebelah kanan.
  3. `00:17.2–00:20.0`: Di bak penetasan yang tenang tanpa induk, ratusan butiran telur amber-bening berkilau aman menempel pada akar eceng gondok.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), celup eceng gondok (`water-splash`), letak bak penetasan (`pvc-snap`), angkat-pindah akar (`water-pour`), klik aman (`tag-click`).
- **Narration:**
  Telur di dasar polos langsung dilahap induk. Kamu apungkan eceng gondok, lalu pindahkan akar bertelurnya ke bak penetasan. Telurnya aman menempel.
- **Captions (`46 px`, maks 2 baris):**
  `Telur di dasar polos langsung dilahap induk.` / `Kamu apungkan eceng gondok, lalu pindahkan` / `akar bertelurnya ke bak penetasan.` / `Telurnya aman menempel.`

---

## Scene 3 — Ronde 2: Telur Berjamur Putih di Air Diam → Batu Aerator Halus (`00:20.0–00:29.0`, 21 kata)

- **Shot:** `close cutaway` penampang kolom air bak penetasan (`78%` lebar layar) menampilkan rumpun akar bertelur dan munculnya tirai gelembung halus.
- **Sub-beats visual:**
  1. `00:20.0–00:23.0`: Dua hari berselang; air bak penetasan yang diam tak bergerak membuat beberapa gumpalan telur di akar diselimuti serabut jamur putih pucat.
  2. `00:23.0–00:26.2`: Tangan perakit menurunkan selang tipis dengan **batu aerator bergelembung halus** tepat di bawah rumpun akar eceng gondok.
  3. `00:26.2–00:29.0`: Tirai gelembung lembut naik memutar oksigen merata di sela akar; telur bening tetap bersih lalu menetas jadi larva halus menempel di akar dan dinding bak.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), pasang selang & batu aerator (`pvc-snap`), deru lembut gelembung (`water-bubbles`), klik tetas (`tag-click`).
- **Narration:**
  Dua hari berselang, di air diam telurnya mulai berjamur putih. Kamu pasang batu aerator di bawah akar. Telurnya bersih lalu menetas.
- **Captions (`46 px`, maks 2 baris):**
  `Dua hari berselang, di air diam` / `telurnya mulai berjamur putih.` / `Kamu pasang batu aerator di bawah akar.` / `Telurnya bersih lalu menetas.`

---

## Scene 4 — Ronde 3: Kuning Telur Habis & Pelet Remah Membusuk → Kutu Air Halus (`00:29.0–00:37.6`, 20 kata)

- **Shot:** `macro cutaway` kolom air bak penetasan (`80%` lebar layar) memperlihatkan mulut kecil burayak terhadap remah pelet vs kutu air hidup bergerak.
- **Sub-beats visual:**
  1. `00:29.0–00:32.0`: Hari keempat; kantong kuning telur burayak habis dan mereka mulai berenang bebas, sementara remah pelet kering terlalu besar, tenggelam, dan membusuk keruh di dasar bak.
  2. `00:32.0–00:35.0`: Tangan perakit menyendok dan menebar **kutu air halus hidup** (*Moina/Daphnia* kemerahan mungil) memakai serokan saring halus ke permukaan air.
  3. `00:35.0–00:37.6`: Kutu air berenang tersentak-sentak di kolom air; burayak mungil langsung gesit mengejar dan menyambar mangsa hingga perutnya tampak membulat cerah.
- **SFX:** Tabur pelet jatuh (`pellet-scatter`), celup saringan kutu air (`water-splash`), tuang halus (`water-pour`), klik segar (`tag-click`).
- **Narration:**
  Hari keempat, kuning telur habis dan pelet remah cuma membusuk. Kamu tebar kutu air halus. Burayak langsung lahap mengejar.
- **Captions (`46 px`, maks 2 baris):**
  `Hari keempat, kuning telur habis` / `dan pelet remah cuma membusuk.` / `Kamu tebar kutu air halus.` / `Burayak langsung lahap mengejar.`

---

## Scene 5 — Ronde 4: Terik Siang Panaskan Bak Dangkal → Rangka Bambu & Atap Paranet (`00:37.6–00:46.8`, 21 kata)

- **Shot:** `medium-wide` sudut halaman di bawah terik tengah hari (langit silau keemasan OKLCH, garis kilau panas menyengat dua bak dangkal).
- **Sub-beats visual:**
  1. `00:37.6–00:40.6`: Matahari tengah hari menyengat langsung ke kedua bak dangkal terbuka; warna air menghangat silau bikin burayak gelisah naik ke permukaan.
  2. `00:40.6–00:44.0`: Perakit menancapkan **rangka tiang bambu** mengelilingi kedua bak lalu membentangkan **atap jaring paranet** di atasnya.
  3. `00:44.0–00:46.8`: Cahaya berbintik teduh (*dappled light*) menyapu permukaan air; warna air kembali sejuk biru-toska dan burayak kembali berenang tenang di tengah kolom air.
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), tancap tiang bambu (`wood-stake` ×2), bentang paranet (`fabric-net`), klik teduh (`tag-click`).
- **Narration:**
  Pas tengah hari, terik matahari memanaskan bak dangkal bikin burayak stres. Kamu pasang atap paranet berangka bambu. Suhu air kembali sejuk.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, terik matahari memanaskan` / `bak dangkal bikin burayak stres.` / `Kamu pasang atap paranet berangka bambu.` / `Suhu air kembali sejuk.`

---

## Scene 6 — Ronde 5: Hujan Deras Nyaris Meluapkan Burayak → Pipa Pelimpah Berkasa Halus (`00:46.8–00:55.6`, 20 kata)

- **Shot:** `medium` dinding samping kanan bak penetasan saat hujan deras miring (*lateral track* mengikuti aliran keluar ke petak tanah samping; atap paranet & bak induk tetap terbaca).
- **Sub-beats visual:**
  1. `00:46.8–00:49.8`: Langit bergeser gelap badai OKLCH dan hujan deras mengguyur halaman; air di dalam bak naik cepat sampai bibir membuat burayak mungil nyaris tersapu keluar.
  2. `00:49.8–00:52.8`: Tangan perakit memasang **pipa pelimpah pendek berlapis kasa halus** tepat sedikit di bawah bibir bak mengarah ke saluran tanah samping.
  3. `00:52.8–00:55.6`: Air hujan berlebih mengalir lancar keluar lewat pipa, sementara burayak mungil tertahan aman di depan kasa halus.
- **SFX:** Derai hujan deras (`rain-shower`), kecipak bibir bak (`water-splash`), pasang pipa berkasa (`pvc-snap`, `fabric-net`), aliran buang (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air naik bikin burayak nyaris meluap. Kamu pasang pipa pelimpah berkasa halus. Air keluar, burayak aman.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air naik` / `bikin burayak nyaris meluap.` / `Kamu pasang pipa pelimpah berkasa halus.` / `Air keluar, burayak aman.`

---

## Scene 7 — Ronde 6: Minggu Ketiga Kotoran Menumpuk → Filter Spons & Air Endapan (`00:55.6–01:05.0`, 22 kata)

- **Shot:** `close cutaway` penampang dasar bak penetasan + **ember air endapan** di sisi kiri alas (*pan* lembut dari filter spons ke tuangan air endapan).
- **Sub-beats visual:**
  1. `00:55.6–00:58.8`: Masuk minggu ketiga; kotoran anakan koki menumpuk keruh di dasar bak, sementara ilustrasi selang pompa biasa terlalu kuat dan bisa menyedot anakan kecil.
  2. `00:58.8–01:02.2`: Tangan perakit menurunkan **filter spons aerator** berpori halus ke sudut bak lalu menuang pelan **air endapan semalam** dari ember tandon samping.
  3. `01:02.2–01:05.0`: Arus lembut filter spons menjernihkan kolom air tanpa menyedot anakan; air kembali bening berkilau dan sirip anakan koki berkembang segar.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), pasang filter spons (`pvc-snap`), gelembung spons lembut (`water-bubbles`), tuang air endapan (`water-pour`), klik bening (`tag-click`).
- **Narration:**
  Masuk minggu ketiga, kotoran menumpuk, sedangkan pompa biasa bisa menyedot anakan. Kamu pasang filter spons dan tambah air endapan. Airnya bening lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk minggu ketiga, kotoran menumpuk,` / `sedangkan pompa biasa bisa menyedot anakan.` / `Kamu pasang filter spons dan tambah air endapan.` / `Airnya bening lagi.`

---

## Scene 8 — Ronde 7: Bulan Kedua Ukuran Belang → Mangkuk Sortir Putih & Bak Pembesaran (`01:05.0–01:14.4`, 22 kata)

- **Shot:** `wide` ekspansi stasiun bak di sudut halaman (*lateral pull* menampilkan bak pembesaran baru di sisi kanan bawah rangka bambu-paranet dengan sorotan mangkuk sortir putih).
- **Sub-beats visual:**
  1. `01:05.0–01:08.0`: Masuk bulan kedua; ukuran anakan mas koki mulai belang — beberapa ekor besar terus menyambar pakan duluan sementara anakan kecil terdesak di tepi.
  2. `01:08.0–01:11.6`: Perakit menaruh **bak pembesaran** lega berair jernih & filter spons di kanan rangka, lalu menyerok dan memeriksa siluet ekor anakan di dalam **mangkuk sortir putih** sebelum memisahkan ukuran seragam ke bak pembesaran.
  3. `01:11.6–01:14.4`: Di bak yang longgar dan seragam ukurannya, seluruh anakan mas koki oranye-putih kebagian pakan rata hingga badan membulat dan ekor ganda mekar rapi.
- **SFX:** Letak bak pembesaran (`wood-stake`, `pvc-snap`), serok air ke mangkuk (`water-splash`), lepas anakan (`water-pour`), klik rapi (`tag-click`), *whoosh* pull (`cam-whoosh`).
- **Narration:**
  Masuk bulan kedua, ukuran anakan belang dan yang besar merebut pakan. Kamu sortir pakai mangkuk putih ke bak pembesaran. Ekornya mekar seragam.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, ukuran anakan belang` / `dan yang besar merebut pakan.` / `Kamu sortir pakai mangkuk putih ke bak pembesaran.` / `Ekornya mekar seragam.`

---

## Scene 9 — Sistem Stabil (`01:14.4–01:22.0`, 18 kata)

- **Shot:** `wide` ke `medium-wide` *lateral track* memperlihatkan keseluruhan stasiun 3 bak mas koki jadi di bawah rangka bambu & atap paranet (bak induk dengan eceng gondok, bak penetasan berpelimpah kasa + ember air endapan, bak pembesaran berfilter spons).
- **Sub-beats visual:**
  1. `01:14.4–01:18.2`: Hujan rintik singkat lalu cerah berbintik cahaya (*dappled light*); atap paranet meneduhkan, pipa pelimpah berkasa mengalirkan air hujan rapi, dan gelembung aerator & filter spons berputar stabil.
  2. `01:18.2–01:22.0`: Gerombolan anakan mas koki oranye-putih montok berekor ganda lebar berenang lincah seragam di kolom air yang bening berkilau.
- **SFX:** Rintik hujan reda (`rain-shower`), suasana halaman hidup (`yard-ambience`), gelembung spons (`water-bubbles`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, mau panas atau hujan, suhu tetap sejuk, air bening bergelembung, dan anakan mas koki tumbuh bulat rapi.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau panas atau hujan,` / `suhu tetap sejuk, air bening bergelembung,` / `dan anakan mas koki tumbuh bulat rapi.`

---

## Scene 10 — Panen Perdana Bulan Ketiga & Estimasi Harga (`01:22.0–01:33.2`, 23 kata)

- **Shot:** `medium` interaksi kemas 2 kantong oksigen di meja kayu sisi kanan stasiun bak jadi (`>= 45%` lebar layar; stasiun bak berparanet tetap menjadi *landmark* jelas di kiri-belakang; kamera berhenti stabil setelah *settle* agar tag harga terkunci presisi di pakunya).
- **Sub-beats visual:**
  1. `01:22.0–01:25.6`: Bulan ketiga (daun pisang halaman makin rimbun); perakit menyerok dan mengemas **seratus ekor** anakan mas koki `~5–6 cm` warna cerah ke dalam **dua kantong plastik oksigen bening** (`50 ekor/kantong`) di meja kemas kayu.
  2. `01:25.6–01:29.2`: Pada kata `"seratus"`, tag kertas `400 px` terjatuh berayun dari paku tiang bambu (`world space` terkunci via `v6WorldToScreen`, `0,2 dtk` jatuh + `0,5 dtk` ayun), memunculkan **`100 ekor`** lalu **`× Rp3.000`** tepat pada kata `"tiga ribu"`.
  3. `01:29.2–01:33.2`: Chip kuning **`≈ Rp300.000`** muncul menonjol diikuti catatan `estimasi pengepul hias / Des 2026`, bertahan terbaca minimal `3,2 dtk` di 1×.
- **SFX:** Kecipak serok halus (`water-splash`), ikat kantong oksigen (`tarp-rustle`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`).
- **Narration:**
  Bulan ketiga, seratus ekor anakan kamu kemas dua kantong oksigen. Di pengepul sekitar tiga ribu per ekor, jadi kurang lebih tiga ratus ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Bulan ketiga, seratus ekor anakan` / `kamu kemas dua kantong oksigen.` / `Di pengepul sekitar tiga ribu per ekor,` / `jadi kurang lebih tiga ratus ribu.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:33.2–01:42.8`, 23 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, seluruh stasiun bak pemijahan & pendederan mas koki, ember endapan, dan 2 kantong panen terlihat utuh).
- **Sub-beats visual:**
  1. `01:33.2–01:38.0`: Kamera menarik mundur halus (*pull-out*) memperlihatkan sudut halaman senja dengan stasiun bak mas koki lengkap yang bekerja tenang serta dua kantong oksigen hasil panen di meja sisi kanan.
  2. `01:38.0–01:42.8`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan (*fade in*) di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`), gelembung spons lembut (`water-bubbles`).
- **Narration:**
  Selamat, kamu sudah punya bak pemijahan mas koki sendiri, lengkap dengan filter sponsnya. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya bak pemijahan mas koki` / `sendiri, lengkap dengan filter sponsnya.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?` *(tiga kata `bikin di halaman` tetap kuning `#FFD44D` sampai akhir)*

---

## Plain Narration Cold-Read Text (237 words)

Kalo kamu taruh bak di halaman, lalu kamu isi air dan induk koki, kamu sudah punya bak mas koki. Tapi besok paginya, telurnya habis dimakan induknya.

Telur di dasar polos langsung dilahap induk. Kamu apungkan eceng gondok, lalu pindahkan akar bertelurnya ke bak penetasan. Telurnya aman menempel.

Dua hari berselang, di air diam telurnya mulai berjamur putih. Kamu pasang batu aerator di bawah akar. Telurnya bersih lalu menetas.

Hari keempat, kuning telur habis dan pelet remah cuma membusuk. Kamu tebar kutu air halus. Burayak langsung lahap mengejar.

Pas tengah hari, terik matahari memanaskan bak dangkal bikin burayak stres. Kamu pasang atap paranet berangka bambu. Suhu air kembali sejuk.

Begitu hujan deras turun, air naik bikin burayak nyaris meluap. Kamu pasang pipa pelimpah berkasa halus. Air keluar, burayak aman.

Masuk minggu ketiga, kotoran menumpuk, sedangkan pompa biasa bisa menyedot anakan. Kamu pasang filter spons dan tambah air endapan. Airnya bening lagi.

Masuk bulan kedua, ukuran anakan belang dan yang besar merebut pakan. Kamu sortir pakai mangkuk putih ke bak pembesaran. Ekornya mekar seragam.

Sekarang, mau panas atau hujan, suhu tetap sejuk, air bening bergelembung, dan anakan mas koki tumbuh bulat rapi.

Bulan ketiga, seratus ekor anakan kamu kemas dua kantong oksigen. Di pengepul sekitar tiga ribu per ekor, jadi kurang lebih tiga ratus ribu.

Selamat, kamu sudah punya bak pemijahan mas koki sendiri, lengkap dengan filter sponsnya. Habis ini, apa lagi yang mau kamu bikin di halaman?
