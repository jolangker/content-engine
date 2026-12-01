# Bikin Boks Ternak Jangkrik di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Feed and harvest* (rotated)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara boks ternak jangkrik kalung (*Gryllus bimaculatus*) di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (`elevenlabs_api`, board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **255 kata lisan** (`27 + 23 + 22 + 23 + 23 + 24 + 24 + 23 + 20 + 24 + 22`). Estimasi 1x **`~101,0–106,0 dtk`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1x; **`~80,8–84,8 dtk`** pada ekspor `1,25x` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil hari ke-30 + 1 adegan timbang & estimasi panen + penutup lebar). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Boks ternak jangkrik** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman kosong dengan papan tripleks mentah dan tumpukan *egg tray* kosong.
  - Belahan kanan (`HASIL`): boks ternak jangkrik 2.5D lengkap beratap miring, kasa, lakban licin, gedebog pisang, lapisan *egg tray* penuh jangkrik sehat, dan karung panen di bawah cahaya matahari hangat, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **KOTAK KOSONG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 10 KG JANGKRIK!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 10 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping boks jangkrik jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `10 kg × Rp30.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp300.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Nov 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi boks jangkrik jadi.

---

## Scene 1 — Bangun Awal Prematur & Anakan Kabur Memanjat (`00:00.0–00:11.0`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* ke dinding atas kotak saat anakan kabur.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi potongan papan tripleks, empat kaki kayu, tumpukan rak telur (*egg tray*) karton, dan bungkus kain telur jangkrik; perakit 2-bone IK langsung merakit kotak tripleks dan memasukkan rak telur ke dalam rongga 3-lapis.
  2. `00:03.6–00:07.6`: Tangan perakit menebar telur jangkrik di atas koran lembap di atas rak telur; kotak ternak jangkrik berdiri utuh di halaman pagi.
  3. `00:07.6–00:11.0`: Transisi cahaya beberapa hari kemudian; telur menetas jadi puluhan anakan jangkrik (*nimfa*) kecil gelap yang langsung merayap naik melewati dinding tripleks kasar dan meloncat keluar bibir kotak.
- **SFX:** Ketuk kayu rakit boks (`wood-stake` ×2), geser rak karton (`tarp-rustle`), tabur telur halus (`pellet-scatter`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu rakit kotak tripleks berisi rak telur, habis itu kamu tebar telur jangkrik, kamu sudah punya boks jangkrik. Tapi begitu menetas, anakannya kabur memanjat dinding.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu rakit kotak tripleks berisi rak telur,` / `habis itu kamu tebar telur jangkrik,` / `kamu sudah punya boks jangkrik.` / `Tapi begitu menetas, anakannya kabur memanjat dinding.`

---

## Scene 2 — Ronde 1: Dinding Kasar Dipanjat → Lakban Bening Licin (`00:11.0–00:20.0`, 23 kata)

- **Shot:** `macro cutaway` irisan dekat dinding dalam bagian atas kotak tripleks 3-lapis.
- **Sub-beats visual:**
  1. `00:11.0–00:13.8`: Penampang dekat memperlihatkan serat kayu tripleks kasar yang mudah dicengkeram kaki anakan jangkrik merambat naik ke bibir atas.
  2. `00:13.8–00:17.2`: Tangan perakit menarik dan menempelkan pita **lakban bening licin** selebar ~12 cm melingkari seluruh dinding atas bagian dalam kotak (kilau *specular sweep* memantul di permukaan plastik licin).
  3. `00:17.2–00:20.0`: Anakan jangkrik mencoba naik, kakinya terpeleset meluncur turun tepat di batas lakban licin; tak satu pun berhasil keluar.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), gulir & tempel lakban (`tarp-rustle`, `pvc-snap`), klik uji aman (`tag-click`).
- **Narration:**
  Tripleks kasar gampang dipanjat kaki jangkrik. Kamu tempel lakban bening licin keliling dinding atas dalam. Kakinya terpeleset turun, nggak ada yang kabur.
- **Captions (`46 px`, maks 2 baris):**
  `Tripleks kasar gampang dipanjat` / `kaki jangkrik.` / `Kamu tempel lakban bening licin` / `keliling dinding atas dalam.` / `Kakinya terpeleset turun,` / `nggak ada yang kabur.`

---

## Scene 3 — Ronde 2: Semut Naik Kaki Kotak → Mangkuk Air di Empat Kaki (`00:20.0–00:29.0`, 22 kata)

- **Shot:** `medium` bagian bawah kotak tripleks dan keempat kaki kayunya di atas tanah halaman (*lateral route track* mengikuti barisan semut).
- **Sub-beats visual:**
  1. `00:20.0–00:23.0`: Pagi berikutnya; barisan semut merah merayap cepat dari rumput menaiki kaki kayu menuju ruang dalam boks mendekati anakan jangkrik.
  2. `00:23.0–00:26.2`: Tangan perakit mengangkat ringan sudut boks, menyelipkan empat mangkuk kecil di bawah keempat kaki kotak, lalu menuang air bersih hingga membentuk parit air berkilau.
  3. `00:26.2–00:29.0`: Barisan semut datang lagi, tertahan di tepi mangkuk air dan berbalik arah; kaki boks dan ruang dalam bersih aman.
- **SFX:** Geser kamera bawah (`cam-whoosh`), letak mangkuk (`pvc-snap`), tuang air mangkuk (`water-pour`), klik aman (`tag-click`).
- **Narration:**
  Besok paginya, barisan semut naik lewat kaki kotak menyerbu anakan. Kamu taruh mangkuk berisi air di bawah keempat kaki. Semutnya terhenti.
- **Captions (`46 px`, maks 2 baris):**
  `Besok paginya, barisan semut naik` / `lewat kaki kotak menyerbu anakan.` / `Kamu taruh mangkuk berisi air` / `di bawah keempat kaki. Semutnya terhenti.`

---

## Scene 4 — Ronde 3: Anakan Tenggelam di Mangkuk Minum → Irisan Gedebog Pisang (`00:29.0–00:38.0`, 23 kata)

- **Shot:** `close cutaway` bagian lantai dalam kotak di dekat tumpukan rak telur (lakban licin di atas tetap tampak).
- **Sub-beats visual:**
  1. `00:29.0–00:32.0`: Sebuah mangkuk minum kecil ditaruh di lantai kotak; beberapa anakan jangkrik mungil terpeleset masuk dan mengapung kewalahan di permukaan air.
  2. `00:32.0–00:35.2`: Tangan perakit mengangkat mangkuk air terbuka itu dan menggantinya dengan beberapa potongan **gedebog pisang segar** hijau-krem berpori lembap.
  3. `00:35.2–00:38.0`: Anakan jangkrik berkerumun tenang di permukaan serat gedebog pisang yang berkilau embun, menyerap cairan dengan aman tanpa ada yang tenggelam.
- **SFX:** Ciprat kecil (`water-splash`), angkat wadah & letak irisan gedebog pisang (`wood-stake`, `tag-click`).
- **Narration:**
  Giliran diberi mangkuk minum, anakan kecil malah tenggelam di air. Kamu ganti pakai irisan gedebog pisang segar. Jangkrik minum aman dari seratnya.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran diberi mangkuk minum,` / `anakan kecil malah tenggelam di air.` / `Kamu ganti pakai irisan` / `gedebog pisang segar.` / `Jangkrik minum aman dari seratnya.`

---

## Scene 5 — Ronde 4: Cicak Menyusup Malam Hari → Tutup Rangka Kasa Halus (`00:38.0–00:47.0`, 23 kata)

- **Shot:** `medium-wide` sudut halaman suasana malam (langit biru tua OKLCH, jendela rumah tetangga menyala hangat, kunang-kunang lembut) fokus ke mulut atas boks.
- **Sub-beats visual:**
  1. `00:38.0–00:41.0`: Malam hari; siluet cicak merayap turun melewati bibir atas boks yang masih terbuka dan mengincar jangkrik di rak telur.
  2. `00:41.0–00:44.2`: Tangan perakit memasang **tutup berbingkai kayu dengan jaring kasa halus** menutup rapat mulut atas boks sambil memperlihatkan panah tipis aliran udara tetap tembus lancar.
  3. `00:44.2–00:47.0`: Cicak kembali merayap di atas kasa namun tak bisa menembus jaring halus, lalu menyingkir; jangkrik di dalam tenang dengan sirkulasi sejuk.
- **SFX:** *Whoosh* transisi malam (`cam-whoosh`), pasang rangka tutup kasa (`wood-stake`, `fabric-net`), klik kunci tutup (`pvc-snap`).
- **Narration:**
  Malam harinya, cicak menyusup lewat atas memangsa jangkrik. Kamu pasang tutup rangka kasa halus yang tetap tembus udara. Pemangsa terhalang, sirkulasi lancar.
- **Captions (`46 px`, maks 2 baris):**
  `Malam harinya, cicak menyusup` / `lewat atas memangsa jangkrik.` / `Kamu pasang tutup rangka kasa halus` / `yang tetap tembus udara.` / `Pemangsa terhalang, sirkulasi lancar.`

---

## Scene 6 — Ronde 5: Hujan Tampias Membasahi Rak Telur → Atap Miring Tritisan Lebar (`00:47.0–00:56.5`, 24 kata)

- **Shot:** `wide` sudut halaman saat hujan deras turun miring (langit mendung OKLCH, butiran hujan diagonal, tanah basah menggelap).
- **Sub-beats visual:**
  1. `00:47.0–00:50.2`: Hujan deras turun; tampias air menembus tutup kasa masuk membasahi tumpukan rak telur karton hingga menghitam lembek dan melengkung.
  2. `00:50.2–00:53.6`: Perakit menancapkan empat tiang penyangga dan memasang **atap miring bertritisan lebar** (lembaran seng/spandek terakota miring ke belakang) menaungi keseluruhan boks.
  3. `00:53.6–00:56.5`: Hujan deras meluncur bersih menjauhi tritisan atap sementara cahaya teduh di bawah atap menjaga rak telur karton tetap kering utuh.
- **SFX:** Derai hujan halaman (`rain-shower`), ketuk tiang penyangga (`wood-stake`), pasang lembaran atap (`tarp-rustle`, `pvc-snap`).
- **Narration:**
  Begitu hujan deras turun, tampias membasahi rak telur sampai lembek. Kamu pasang atap miring dengan tritisan lebar di atas boks. Dalamnya teduh dan kering.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, tampias` / `membasahi rak telur sampai lembek.` / `Kamu pasang atap miring dengan` / `tritisan lebar di atas boks.` / `Dalamnya teduh dan kering.`

---

## Scene 7 — Ronde 6: Minggu Ketiga Sesak Kanibal → Tambah Rak Telur Vertikal & Nampan Pur (`00:56.5–01:06.0`, 24 kata)

- **Shot:** `close cutaway` penampang penuh rongga 3-lapis boks tripleks saat minggu ketiga (jangkrik tumbuh besar kecokelatan gelap).
- **Sub-beats visual:**
  1. `00:56.5–00:59.6`: Minggu ketiga; populasi jangkrik membesar dan berdesakan di sedikit rak telur, beberapa mulai saling dorong dan menggigit berebut satu titik pakan.
  2. `00:59.6–01:03.2`: Tangan perakit menyusun tambahan deretan **rak telur karton secara vertikal** membentuk lorong gelap berjajar, lalu menaruh beberapa nampan dangkal berisi taburan **pur halus** secara merata di atasnya.
  3. `01:03.2–01:06.0`: Jangkrik langsung menyebar rapi masuk ke celah-celah rak vertikal dan makan tenang tanpa saling berebut.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), susun rak karton (`tarp-rustle`), tabur pur halus (`pellet-scatter`), klik rapi (`tag-click`).
- **Narration:**
  Masuk minggu ketiga, jangkrik membesar mulai saling gigit berebut tempat. Kamu tambah lapisan rak telur vertikal dan sebar nampan pur halus. Mereka menyebar tenang.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk minggu ketiga, jangkrik membesar` / `mulai saling gigit berebut tempat.` / `Kamu tambah lapisan rak telur vertikal` / `dan sebar nampan pur halus.` / `Mereka menyebar tenang.`

---

## Scene 8 — Ronde 7: Panen Tangan Berhamburan → Ketok Rak Telur ke Corong Licin (`01:06.0–01:15.5`, 23 kata)

- **Shot:** `medium` di sebelah boks jangkrik pada pagi cerah hari ke-30 (*lateral track* dari boks ke corong panen).
- **Sub-beats visual:**
  1. `01:06.0–01:09.0`: Hari ketiga puluh; tangan perakit mencoba menangkap jangkrik dewasa satu per satu di dalam boks, membuat jangkrik serentak melompat berhamburan keluar ke segala arah.
  2. `01:09.0–01:12.6`: Perakit memasang **corong plastik licin** di mulut karung kasa panen, mengangkat satu per satu rak telur penuh jangkrik, lalu mengetoknya pelan tepat di atas corong.
  3. `01:12.6–01:15.5`: Jangkrik rontok mulus meluncur di dinding corong licin masuk rapi ke karung kasa tanpa patah kaki atau kabur.
- **SFX:** *Whoosh* geser ke area panen (`cam-whoosh`), pasang corong (`pvc-snap`), ketok rak telur (`wood-stake`), luncuran jangkrik masuk karung (`pellet-scatter`).
- **Narration:**
  Hari ketiga puluh, menangkap pakai tangan bikin jangkrik lompat berhamburan. Kamu ketok rak telur di atas corong licin ke karung. Semuanya terkumpul utuh.
- **Captions (`46 px`, maks 2 baris):**
  `Hari ketiga puluh, menangkap pakai tangan` / `bikin jangkrik lompat berhamburan.` / `Kamu ketok rak telur di atas` / `corong licin ke karung. Semuanya terkumpul utuh.`

---

## Scene 9 — Sistem Stabil (`01:15.5–01:23.0`, 20 kata)

- **Shot:** `wide` menyeluruh sudut halaman menampilkan seluruh boks ternak jangkrik jadi dengan seluruh 7 fitur tetap terbaca jelas (atap miring bertritisan, tutup kasa, lakban bening licin, rak telur vertikal, gedebog pisang, mangkuk air di keempat kaki, dan corong panen di samping).
- **Sub-beats visual:**
  1. `01:15.5–01:19.2`: Cahaya matahari pagi berbintik (*dappled light*) menyapu boks yang teduh dan kering; semut tertahan di mangkuk air, cicak terhalang kasa, jangkrik dewasa sehat padat di celah rak vertikal.
  2. `01:19.2–01:23.0`: Satu gerakan halus perakit mengetok rak terakhir ke corong panen mengisi karung kasa hingga penuh rapi.
- **SFX:** Suasana pagi halaman (`yard-ambience`), ketok lembut rak (`wood-stake`), luncuran halus (`pellet-scatter`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, boksnya teduh dan kering, bebas semut dan cicak, lapisan raknya penuh jangkrik sehat, dan panen tinggal ketok ke corong.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, boksnya teduh dan kering,` / `bebas semut dan cicak,` / `lapisan raknya penuh jangkrik sehat,` / `dan panen tinggal ketok ke corong.`

---

## Scene 10 — Timbang Panen & Estimasi Harga (`01:23.0–01:33.0`, 24 kata)

- **Shot:** `medium` interaksi timbangan gantung tepat di sebelah boks ternak jangkrik jadi (`>= 45%` lebar frame, boks jadi tetap sebagai *landmark* di sisi kiri-belakang).
- **Sub-beats visual:**
  1. `01:23.0–01:26.2`: Perakit menggantungkan karung kasa penuh jangkrik segar ke pengait timbangan gantung berpalang kayu; jarum timbangan berayun mantap berhenti di `10 kg`.
  2. `01:26.2–01:29.5`: Pada kata `"sepuluh"`, tag kertas `400 px` terjatuh berayun di paku palang (`world space` terkunci), memunculkan **`10 kg`** lalu **`× Rp30.000`** tepat pada kata harganya.
  3. `01:29.5–01:33.0`: Chip kuning **`≈ Rp300.000`** muncul menonjol diikuti catatan `estimasi harga pengepul / Nov 2026`, bertahan terbaca minimal `3,0 dtk` di 1x.
- **SFX:** Gemerincing rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`).
- **Narration:**
  Panen pertama dari satu ons telur ini kira-kira sepuluh kilo. Di pengepul sekitar tiga puluh ribu per kilo, jadi kurang lebih tiga ratus ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Panen pertama dari satu ons telur` / `ini kira-kira sepuluh kilo.` / `Di pengepul sekitar tiga puluh ribu per kilo,` / `jadi kurang lebih tiga ratus ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:33.0–01:41.5`, 22 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, boks jangkrik jadi dan karung panen berdiri utuh).
- **Sub-beats visual:**
  1. `01:33.0–01:37.2`: Kamera mundur halus (*pull-out*) memperlihatkan keseluruhan boks ternak jangkrik jadi yang teduh rapi beserta karung panen dan corongnya di sudut halaman senja.
  2. `01:37.2–01:41.5`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *end card* tambahan).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya boks ternak jangkrik sendiri, lengkap dengan corong panennya. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya boks ternak jangkrik` / `sendiri, lengkap dengan corong panennya.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?`
