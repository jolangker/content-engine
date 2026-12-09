# Bikin Kandang Koloni Lovebird Anti Berantakan di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Hatchery and stock* (rotates cleanly alongside active `kolam-ikan-betok-halaman` [*Backyard ponds*], `kandang-ayam-petelur-mini` [*Related backyard builds*], and `kolam-rak-azolla-halaman` [*Feed and harvest*])
- **Affiliate mode:** `active (topic-first)` — 1 hero item depicted strictly by functional mechanics inside the video (zero brand/store mention, zero spoken link CTA, zero purchase price in income scene): **Dispenser Pakan Burung Akrilik Pemisah Kulit Biji** (`https://s.shopee.co.id/4LLZ2W2aZ6`).
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kandang koloni lovebird (*Agapornis* spp., 3 pasang) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** Fish Audio **Liam** (`f74eaa8696fe42d8aa6fabdfe4f1a9fd`, `s3-pro-free`, `boards/budidaya-di-halaman/AUDIO.json`) + `align_narration.py` via `--auto-align`; BGM `none`; SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **245 kata lisan** (`28 + 24 + 23 + 20 + 21 + 20 + 20 + 21 + 18 + 25 + 25`). Pada laju rencana `2,4 kata/dtk` setara `102,1 dtk` narasi mentah + ~2,5 dtk jeda antaradegan ≈ **`~104,5 dtk` komposisi 1×** (`fits: true` di tengah rentang `[90,0; 112,5]` dtk), menghasilkan **`~83,6 dtk`** pada ekspor `1,25×` / 30 fps. Waktu adegan akan direkonsiliasi persis ke hasil *take* tunggal.
- **Event map:** 17 kejadian bermakna (1 hook rakit sangkar awal + 7 ronde masalah–perbaikan satu-sebab [14 kejadian] + 1 uji sistem stabil + 1 adegan panen hitung 6 anakan mandiri & estimasi nilai kotor + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Aviari mini** (putih hangat `#FFF9E8`)
  - Baris 2: **panen anakan** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan bilah kayu mentah, gulungan kawat ram, dan cepuk milet terbuka.
  - Belahan kanan (`HASIL`): diorama kandang koloni lovebird lengkap beratap miring paranet, dispenser pakan akrilik bening terisi milet utuh + laci sekam bawah, empat glodok kayu rapi, tulang sotong, mangkuk air anti-semut di tiap kaki, dan ruang sapihan samping berisi anakan lovebird cerah, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`, maks 4 kata):
    - Baris 1 (`100 px`, `#FFF9E8`): **SUDUT SEMPIT**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN LOVEBIRD!**
- **Price tag (Adegan 10 — Hitung 6 Anakan Mandiri):** Tag kertas `400 px` tergantung tali pada paku palang sangkar bawa di samping kandang koloni jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `6 ekor × Rp75.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp450.000`
  - Catatan (`28 px`, 2 baris): `estimasi pasar burung` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi kandang jadi.

---

## Scene 1 — Bangun Awal Sangkar Kawat & Cepuk Penuh Kulit Kosong (`00:00.0–00:11.6`, 28 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang melambai); *push-in* ke cepuk pakan terbuka yang terlihat penuh namun berisi sekam milet kosong.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi bilah kayu mentah dan gulungan kawat ram; perakit 2-bone IK langsung merangkai rangka sangkar kawat empat kaki berdiri tegak.
  2. `00:03.6–00:07.6`: Perakit menggantung cepuk pakan terbuka dan melepas tiga pasang lovebird hijau muka persik dan kuning lutino masuk ke tenggeran.
  3. `00:07.6–00:11.6`: Tampilan bergeser ke esok hari; permukaan cepuk tampak penuh menggunung, namun saat burung mematuk hanya kulit milet kosong yang berhamburan mengotori lantai.
- **SFX:** Ketuk rangka kayu (`wood-stake` ×2), bentang kawat (`fabric-net`), tabur biji milet (`pellet-scatter`), *whoosh* kamera (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu pasang sangkar kawat di halaman, lalu kamu lepas tiga pasang lovebird, kamu sudah punya kandang koloni. Tapi cepuk yang terlihat penuh ternyata isinya cuma kulit kosong.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu pasang sangkar kawat di halaman,` / `lalu kamu lepas tiga pasang lovebird,` / `kamu sudah punya kandang koloni.` / `Tapi cepuk yang terlihat penuh` / `ternyata isinya cuma kulit kosong.`

---

## Scene 2 — Ronde 1: Kulit Milet Menimbun Biji → Dispenser Akrilik Pemisah Kulit (`00:11.6–00:21.6`, 24 kata)

- **Shot:** `macro cutaway` irisan 3-lapis dispenser pakan akrilik gantung (`housing-back -> active-mechanism -> housing-front-cutaway`) mengisi `~72%` lebar frame dengan jaring kawat kandang sebagai *landmark*.
- **Sub-beats visual:**
  1. `00:11.6–00:14.6`: Potongan dekat cepuk lama menunjukkan lapisan tebal kulit milet pucat menimbun biji utuh di dasar sementara ceceran sekam jatuh mengotori lantai kandang.
  2. `00:14.6–00:18.2`: Tangan perakit melepas cepuk lama dan mengaitkan **dispenser pakan akrilik bening** bertutup putih, bersekat lengkung dalam, kisi tenggeran putih, dan laci penampung transparan di bawahnya.
  3. `00:18.2–00:21.6`: Lovebird kuning bertengger di bibir kisi dan mengupas biji; kulit kosong meluncur jatuh menembus celah kisi ke laci bawah, sedangkan kolom biji milet utuh otomatis turun mengisi mangkok makan dengan bersih.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), klik kait dispenser akrilik (`pvc-snap` ×2), gerisik biji turun rapi (`pellet-scatter`), klik bersih (`tag-click`).
- **Narration:**
  Biji utuh tertimbun kulit milet, sisanya tercecer kotor. Kamu pasang dispenser akrilik bersekat miring. Kulit kosong jatuh ke laci bawah, biji baru turun bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Biji utuh tertimbun kulit milet,` / `sisanya tercecer kotor.` / `Kamu pasang dispenser akrilik bersekat miring.` / `Kulit kosong jatuh ke laci bawah,` / `biji baru turun bersih.`

---

## Scene 3 — Ronde 2: Rebutan Sudut Bertelur → Empat Kotak Glodok & Daun Palem (`00:21.6–00:31.2`, 23 kata)

- **Shot:** `medium-wide` bagian atas dalam kandang koloni memperlihatkan dinding belakang dan tenggeran (dispenser akrilik tetap tampak terpasang di sisi kanan).
- **Sub-beats visual:**
  1. `00:21.6–00:24.6`: Seminggu jalan; dua pasang lovebird saling kepak dan mematuk berebut satu pojok atas kandang yang masih kosong tanpa kotak sarang.
  2. `00:24.6–00:28.0`: Perakit menggantung **empat kotak glodok kayu berlubang** berjarak rapi di bagian atas (satu glodok cadangan lebih banyak dari tiga pasang) lalu menebar helaian **daun palem kering** di lantai kandang.
  3. `00:28.0–00:31.2`: Konflik berhenti; tiap pasangan memilih glodok sendiri dan betina membawa sobekan daun palem di paruh masuk merajut sarang dengan tenang.
- **SFX:** Geser kamera (`cam-whoosh`), ketuk pasang glodok kayu (`wood-stake` ×2), gemerisik daun palem (`tarp-rustle` lembut), klik tenang (`tag-click`).
- **Narration:**
  Seminggu jalan, pasangan saling patuk berebut sudut. Kamu gantung empat kotak glodok dan tebar daun palem kering. Tiap pasang tenang merajut sarang.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, pasangan saling patuk` / `berebut sudut.` / `Kamu gantung empat kotak glodok` / `dan tebar daun palem kering.` / `Tiap pasang tenang merajut sarang.`

---

## Scene 4 — Ronde 3: Terik Tengah Hari Stres Panas → Atap Miring & Tirai Paranet (`00:31.2–00:39.6`, 20 kata)

- **Shot:** `wide` sudut halaman di bawah terik matahari tengah hari (langit silau keemasan OKLCH, gelombang panas halus).
- **Sub-beats visual:**
  1. `00:31.2–00:34.0`: Sorot matahari siang langsung memanggang bagian atas sangkar; lovebird membuka paruh megap-megap dengan sayap sedikit terentang dan keluar meninggalkan glodok panas.
  2. `00:34.0–00:37.0`: Perakit memasang **atap miring lebar berventilasi celah atas** lalu membentangkan **tirai paranet** di sisi barat yang menghadap matahari.
  3. `00:37.0–00:39.6`: Cahaya berbintik teduh (*dappled light*) menyelimuti kandang; aliran udara sejuk melintas dan induk kembali masuk glodok mengeram nyaman.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), ketuk rangka atap (`wood-stake`), bentang tirai paranet (`fabric-net`), klik adem (`tag-click`).
- **Narration:**
  Pas tengah hari, terik bikin burung megap-megap. Kamu pasang atap miring berventilasi dan tirai paranet. Kandangnya adem, induk betah mengeram.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, terik bikin burung megap-megap.` / `Kamu pasang atap miring berventilasi` / `dan tirai paranet.` / `Kandangnya adem, induk betah mengeram.`

---

## Scene 5 — Ronde 4: Cangkang Telur Tipis Mudah Pecah → Tulang Sotong Kering (`00:39.6–00:48.4`, 21 kata)

- **Shot:** `close cutaway` sisi dalam glodok terbuka 3-lapis dan dinding kawat di sampingnya.
- **Sub-beats visual:**
  1. `00:39.6–00:42.6`: Potongan melintang glodok memperlihatkan sebutir telur bercangkang tipis kusam yang penyok retak di atas sarang daun palem.
  2. `00:42.6–00:45.6`: Tangan perakit menjepitkan **tulang sotong kering putih oval** (*cuttlebone*) pada kawat di dekat tenggeran glodok.
  3. `00:45.6–00:48.4`: Induk betina mematuk tulang sotong untuk asupan kalsium; telur berikutnya di dalam glodok tampak putih mulus, bulat padat, dan utuh kuat.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), klik jepit tulang sotong (`pvc-snap`), ketukan paruh halus (`tag-click`), klik kuat (`tag-click`).
- **Narration:**
  Masalahnya, saat bertelur, muncul cangkang tipis mudah pecah. Kamu jepitkan tulang sotong di dinding kawat. Kalsium terpenuhi, cangkang telur kuat.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya, saat bertelur,` / `muncul cangkang tipis mudah pecah.` / `Kamu jepitkan tulang sotong di dinding kawat.` / `Kalsium terpenuhi, cangkang telur kuat.`

---

## Scene 6 — Ronde 5: Tampias Hujan Angin Membasahi Glodok → Tirai Plastik Gulung (`00:48.4–00:56.8`, 20 kata)

- **Shot:** `medium` sisi samping luar kandang di bawah langit mendung hujan miring (`#38465C` OKLCH, tetes hujan serong, tanah basah menggelap).
- **Sub-beats visual:**
  1. `00:48.4–00:51.2`: Hujan angin miring menembus dinding kawat samping, membuat percikan air membasahi dinding luar dan bibir kotak glodok kayu.
  2. `00:51.2–00:54.2`: Perakit menurunkan dan mengikat **tirai plastik bening gulung** di sisi datangnya angin sambil menyisakan celah ventilasi di bawah atap.
  3. `00:54.2–00:56.8`: Butiran hujan meluncur jatuh di luar tirai bening; glodok kayu dan sarang di dalamnya tetap kering hangat.
- **SFX:** Hujan deras (`rain-shower` lembut di bawah narasi), *whoosh* kamera (`cam-whoosh`), gulung tirai plastik (`tarp-rustle`), klik kait (`pvc-snap`).
- **Narration:**
  Begitu hujan angin turun, tampias membasahi glodok. Kamu pasang tirai plastik gulung di sisi angin. Sarangnya tetap kering hangat.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan angin turun,` / `tampias membasahi glodok.` / `Kamu pasang tirai plastik gulung` / `di sisi angin. Sarangnya tetap kering hangat.`

---

## Scene 7 — Ronde 6: Barisan Semut Naik Kaki Kandang → Mangkuk Air Anti-Semut (`00:56.8–01:05.2`, 20 kata)

- **Shot:** `macro cutaway` kaki kayu kandang dan alas tanah saat malam halaman (langit biru malam OKLCH, jendela rumah menyala hangat, kunang-kunang).
- **Sub-beats visual:**
  1. `00:56.8–00:59.6`: Malam harinya, barisan semut merah merayap naik menyusuri kaki kandang menuju arah glodok tempat anakan baru menetas.
  2. `00:59.6–01:02.6`: Tangan perakit mengangkat singkat kaki kandang, menempatkan **mangkuk plastik berisi air** di bawah keempat kaki penyangga, dan menuang air bening.
  3. `01:02.6–01:05.2`: Barisan semut berhenti tepat di tepi mangkuk air dan berbalik menjauh; kaki kandang dan anakan di glodok aman tanpa bahan kimia.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), letak mangkuk (`pvc-snap`), tuang air singkat (`water-pour` pendek), klik aman (`tag-click`).
- **Narration:**
  Malam harinya, semut merayap naik kaki kandang mengincar anakan. Kamu alasi tiap kaki dengan mangkuk air. Semut tertahan di bawah.
- **Captions (`46 px`, maks 2 baris):**
  `Malam harinya, semut merayap naik` / `kaki kandang mengincar anakan.` / `Kamu alasi tiap kaki dengan mangkuk air.` / `Semut tertahan di bawah.`

---

## Scene 8 — Ronde 7: Induk Mematuk Anakan Keluar Glodok → Ruang Sapihan Bersekat (`01:05.2–01:14.0`, 21 kata)

- **Shot:** `medium cutaway` sisi kanan kandang koloni saat pagi cerah masuk bulan kedua.
- **Sub-beats visual:**
  1. `01:05.2–01:08.2`: Masuk bulan kedua; enam anakan muda berbulu lengkap mulai keluar glodok, namun induk yang bersiap bertelur lagi mengejar dan mematuk mereka dari tenggeran.
  2. `01:08.2–01:11.2`: Perakit menyambungkan **ruang sapihan bersekat kawat** di samping kandang utama lengkap dengan tenggeran rendah dan dispenser pakan sendiri, lalu memindahkan anakan ke ruang aman.
  3. `01:11.2–01:14.0`: Di balik sekat kawat, enam anakan muda bertengger tenang dan mulai memecah biji milet sendiri tanpa gangguan induknya.
- **SFX:** Geser kamera (`cam-whoosh`), pasang rangka sekat (`wood-stake` + `pvc-snap`), tabur biji milet (`pellet-scatter`), klik tenang (`tag-click`).
- **Narration:**
  Masuk bulan kedua, ternyata induk malah mematuk anakan keluar glodok. Kamu tambah ruang sapihan bersekat di samping. Anakan makan mandiri aman.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, ternyata induk malah` / `mematuk anakan keluar glodok.` / `Kamu tambah ruang sapihan bersekat di samping.` / `Anakan makan mandiri aman.`

---

## Scene 9 — Sistem Stabil Berjalan (`01:14.0–01:21.5`, 18 kata)

- **Shot:** `wide` sudut halaman memperlihatkan satu kesatuan utuh kandang koloni dan ruang sapihan (peralihan cerah teduh ke sore hangat).
- **Sub-beats visual:**
  1. `01:14.0–01:17.8`: Di bawah atap miring dan tirai paranet berbintik cahaya, dispenser akrilik terus memisahkan kulit milet ke laci bawah, lantai kandang bersih, dan empat mangkuk air kaki menjaga kandang bebas semut.
  2. `01:17.8–01:21.5`: Ketiga pasang induk tenang mengeram di empat glodok kering berbekal tulang sotong, sementara di ruang sapihan samping keenam anakan mandiri bertengger lincah.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), klik stabil (`tag-click`), suasana halaman (`yard-ambience`).
- **Narration:**
  Sekarang, panas atau hujan, dispenser pakan bersih tanpa ceceran, glodok kering bebas semut, dan tiga pasangan berkembang lancar.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, panas atau hujan, dispenser pakan` / `bersih tanpa ceceran, glodok kering bebas semut,` / `dan tiga pasangan berkembang lancar.`

---

## Scene 10 — Panen Perdana 6 Anakan Mandiri & Estimasi Nilai Kotor (`01:21.5–01:32.8`, 25 kata)

- **Shot:** `medium` di samping kandang koloni jadi sebagai *landmark* utama; sangkar bawa kayu-kawat berisi enam anakan mandiri mengisi `>= 45%` lebar frame.
- **Sub-beats visual:**
  1. `01:21.5–01:25.2`: Perakit memindahkan enam ekor anakan lovebird mandiri (hijau muka persik & kuning cerah) satu per satu dari ruang sapihan ke sangkar bawa bersih di meja samping kandang.
  2. `01:25.2–01:28.6`: Pada kata `"enam"`, **tag kertas harga `400 px`** tergantung tali pada paku tiang sangkar turun dengan ayunan pegas teredam (`0,2 dtk + 0,5 dtk`) menampilkan `6 ekor`, lalu `× Rp75.000` pada `"tujuh puluh lima ribu"`.
  3. `01:28.6–01:32.8`: Chip kuning `≈ Rp450.000` menyala pop pada `"empat ratus lima puluh ribu"` bersama catatan 2 baris `estimasi pasar burung / Des 2026`, lalu ditahan `>= 3,0 dtk` (1×).
- **SFX:** *Whoosh* kamera (`cam-whoosh`), kait pintu sangkar bawa (`scale-chain`), klik paku tag (`tag-click`), klik harga (`pvc-snap`), pop total estimasi (`tag-pop`).
- **Narration:**
  Panen pertama terkumpul enam ekor anakan mandiri. Di pasar burung sekitar tujuh puluh lima ribu per ekor, jadi kurang lebih empat ratus lima puluh ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Panen pertama terkumpul enam ekor anakan mandiri.` / `Di pasar burung sekitar tujuh puluh lima ribu per ekor,` / `jadi kurang lebih empat ratus lima puluh ribu.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:32.8–01:43.5`, 25 kata)

- **Shot:** `wide pull-out` 5-lapis paralaks senja keemasan (langit OKLCH senja hangat, bukit, rumah tetangga bercahaya hangat, pohon pisang melambai, kunang-kunang).
- **Sub-beats visual:**
  1. `01:32.8–01:38.0`: Kamera mundur lebar memeluk kandang koloni lovebird lengkap (atap miring paranet, dispenser pakan akrilik bersih, 4 glodok kayu, tulang sotong, tirai gulung, 4 mangkuk anti-semut, dan ruang sapihan samping) di sudut halaman senja.
  2. `01:38.0–01:43.5`: Saat pertanyaan penutup terucap, tiga kata berurutan **bikin di halaman** terkunci kuning (`#FFD44D`) hingga akhir baris dan pegangan akun `@bikindihalaman.id` muncul halus di bawah caption tanpa menutupi kandang.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana halaman senja tenang (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kandang koloni lovebird yang bersih dan rapi di halaman. Menurut kamu, habis ini apa lagi yang seru kita bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kandang koloni lovebird` / `yang bersih dan rapi di halaman.` / `Menurut kamu, habis ini apa lagi yang seru kita` / `<span class="hl">bikin di halaman</span>?` + fade-in `@bikindihalaman.id`
