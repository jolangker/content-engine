# Bikin Kandang Puyuh Petelur Bertingkat di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Related backyard builds* (rotated after `kolam-patin-di-halaman` [*Backyard ponds*], PR #67 `bak-kultur-kutu-air-halaman` [*Feed and harvest*], and PR #68 `bak-pemijahan-mas-koki` [*Hatchery and stock*])
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kandang puyuh petelur bertingkat (*Coturnix coturnix japonica*) di satu sudut halaman rumah yang konsisten.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik terkunci ke kejadian fisik dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **256 kata lisan** (`27 + 23 + 24 + 23 + 22 + 22 + 23 + 22 + 19 + 25 + 26`). Pada laju rencana `2,4 kata/dtk` setara `106,7 dtk` narasi (`fits: true` dalam `[90,0; 112,5]` dtk), dan pada laju empiris Pribs `~2,55 kata/dtk` setara `~100,4 dtk` narasi mentah / **`~104 dtk` komposisi 1×** (**`~83,2 dtk`** pada ekspor `1,25×` / 30 fps). Waktu adegan akan direkonsiliasi persis ke hasil *take* tunggal.
- **Event map:** 17 kejadian bermakna (1 hook rakit rangka awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan panen, timbang & estimasi nilai kotor + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Kandang puyuh petelur** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan bilah kayu mentah dan gulungan kawat ram belum dirakit.
  - Belahan kanan (`HASIL`): diorama kandang puyuh baterai 3 tingkat lengkap beratap miring paranet, talang telur miring penuh telur berbintik, baki sekam bersih, talang pakan luar, pipa nipel botol, dan kawat anti-tikus, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **SUDUT SEMPIT**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 10 KG TELUR!**
- **Price tag (Adegan 10 — Timbang Panen Dua Minggu 10 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping kandang puyuh jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `10 kg × Rp28.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp280.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pengepul` / `Jul 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) di bawah caption tanpa menutupi kandang jadi.

---

## Scene 1 — Bangun Awal Rak Datar & Telur Retak Terinjak (`00:00.0–00:10.8`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* moderat ke rak tiga tingkat saat telur retak di bawah kaki puyuh.
- **Sub-beats visual:**
  1. `00:00.0–00:03.4` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi bilah kayu potongan dan gulungan kawat galvanis; perakit 2-bone IK langsung memaku rangka kayu tiga tingkat berdiri tegak.
  2. `00:03.4–00:07.5`: Perakit memasang lantai kawat datar pada ketiga tingkat, lalu memasukkan puyuh petelur cokelat-bintik ke tiap raknya.
  3. `00:07.5–00:10.8`: Puyuh mulai bertelur di lantai datar; butir telur diam di tengah rak lalu retak terinjak kaki puyuh yang mondar-mandir.
- **SFX:** Ketuk palu rangka kayu (`wood-stake` ×2), bentang kawat (`fabric-net`), klik pasang pintu (`tag-click`), retak/kecipak panik kecil (`tag-click` + kepak ringan), *whoosh* kamera (`cam-whoosh`), suasana halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu paku rangka kayu tiga tingkat, lalu kamu pasangi kawat dan masukkan puyuh petelur, kamu sudah punya kandang puyuh. Tapi pas mulai bertelur, banyak telur retak terinjak.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu paku rangka kayu tiga tingkat,` / `lalu kamu pasangi kawat dan masukkan puyuh petelur,` / `kamu sudah punya kandang puyuh.` / `Tapi pas mulai bertelur, banyak telur retak terinjak.`

---

## Scene 2 — Ronde 1: Lantai Datar Menahan Telur → Lantai Miring 15° & Talang Telur (`00:10.8–00:20.0`, 23 kata)

- **Shot:** `macro cutaway` irisan samping 3-lapis satu kompartemen rak puyuh (`housing-back -> active-mechanism -> housing-front-cutaway`).
- **Sub-beats visual:**
  1. `00:10.8–00:13.6`: Penampang dekat lantai datar menahan telur di bawah kaki puyuh hingga retak ternoda.
  2. `00:13.6–00:17.2`: Tangan perakit memiringkan lantai kawat sekitar 15 derajat ke depan dan menekuk bibir kawat menjadi **talang penampung telur** melengkung di sisi depan luar.
  3. `00:17.2–00:20.0`: Telur berbintik yang baru keluar langsung menggelinding mulus keluar celah depan dan berhenti aman berjajar di talang.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), tekuk/ketuk rangka kawat (`pvc-snap` + `wood-stake`), klik telur mulus berjajar (`tag-click`).
- **Narration:**
  Lantai datar bikin telur diam di bawah kaki puyuh. Kamu miringkan lantainya ke depan dan tekuk bibir talang. Telurnya langsung menggelinding aman keluar.
- **Captions (`46 px`, maks 2 baris):**
  `Lantai datar bikin telur diam di bawah kaki puyuh.` / `Kamu miringkan lantainya ke depan` / `dan tekuk bibir talang.` / `Telurnya langsung menggelinding aman keluar.`

---

## Scene 3 — Ronde 2: Kotoran Jatuh ke Rak Bawah & Bau Pesing → Baki Seng Bersekam (`00:20.0–00:29.4`, 24 kata)

- **Shot:** `medium cutaway` menampakkan tiga susun rak puyuh dari atas ke bawah.
- **Sub-beats visual:**
  1. `00:20.0–00:23.2`: Kotoran cair dari tingkat atas menetes menimpa puyuh di rak bawah dan memicu kabut uap amonia kekuningan berbau pesing.
  2. `00:23.2–00:26.6`: Perakit menyelipkan **baki seng geser** berisi lapisan **sekam padi kering** di kolong tiap tingkat.
  3. `00:26.6–00:29.4`: Kotoran jatuh tertampung rapi di atas sekam yang menyerap basah, kabut bau lenyap, dan puyuh di rak bawah tetap bersih.
- **SFX:** Geser kamera (`cam-whoosh`), geser baki seng (`pvc-snap`), tabur sekam kering (`pellet-scatter`), klik bersih (`tag-click`).
- **Narration:**
  Kotoran dari atas jatuh ke rak bawah dan bau pesing. Kamu selipkan baki seng berisi sekam kering di tiap kolong. Kotoran tertampung dan kering.
- **Captions (`46 px`, maks 2 baris):**
  `Kotoran dari atas jatuh ke rak bawah` / `dan bau pesing.` / `Kamu selipkan baki seng berisi sekam kering` / `di tiap kolong. Kotoran tertampung dan kering.`

---

## Scene 4 — Ronde 3: Wadah Pakan Dalam Tercakar Tumpah → Talang Pakan Luar Melengkung (`00:29.4–00:38.4`, 23 kata)

- **Shot:** `close cutaway` bagian dalam dan sisi depan salah satu rak makan.
- **Sub-beats visual:**
  1. `00:29.4–00:32.4`: Tiga hari jalan; mangkuk pakan terbuka di lantai dalam dikais-kais paruh dan cakar puyuh hingga remah pakan tumpah menghujani baki sekam di kolong.
  2. `00:32.4–00:35.6`: Tangan perakit mengangkat wadah lama dan menggantung **talang pakan bibir melengkung** di sisi luar kawat depan lengkap dengan kisi pembatas atas.
  3. `00:35.6–00:38.4`: Puyuh menjulurkan kepala lewat celah kawat depan, mematuk pakan rapi tanpa bisa mengais tumpah ke lantai.
- **SFX:** *Whoosh* masuk cutaway (`cam-whoosh`), tabur pakan bercecer (`pellet-scatter`), pasang talang pakan (`pvc-snap`), klik rapi (`tag-click`).
- **Narration:**
  Tiga hari jalan, pakan di wadah dalam habis tercakar tumpah. Kamu gantung talang pakan melengkung di luar kawat. Puyuhnya makan rapi tanpa mengais.
- **Captions (`46 px`, maks 2 baris):**
  `Tiga hari jalan, pakan di wadah dalam` / `habis tercakar tumpah.` / `Kamu gantung talang pakan melengkung di luar kawat.` / `Puyuhnya makan rapi tanpa mengais.`

---

## Scene 5 — Ronde 4: Tempat Minum Terbuka Tumpah → Pipa Nipel Otomatis (`00:38.4–00:47.2`, 22 kata)

- **Shot:** `medium-wide` sisi samping kandang menampakkan botol reservoir gravitasi dan jalur pipa ke tiap tingkat.
- **Sub-beats visual:**
  1. `00:38.4–00:41.4`: Besoknya, mangkuk minum terbuka terinjak puyuh sehingga air tumpah mengguyur baki sekam menjadi becek gelap.
  2. `00:41.4–00:44.4`: Perakit memasang **jalur pipa nipel otomatis** sepanjang belakang/samping tiap tingkat, terhubung selang ke botol penampung air di atas rak.
  3. `00:44.4–00:47.2`: Puyuh mematuk ujung pin nipel hingga tetesan air bening keluar seperlunya; baki sekam di kolong tetap kering bersih.
- **SFX:** Geser kamera (`cam-whoosh`), kecipak tumpah (`water-splash`), klik pipa nipel (`pvc-snap` ×2), tetes air (`water-pour` singkat), klik kering (`tag-click`).
- **Narration:**
  Besoknya, tempat minum terbuka terinjak tumpah membasahi sekam. Kamu pasang pipa nipel otomatis tersambung ke botol air. Sekam di kolong tetap kering.
- **Captions (`46 px`, maks 2 baris):**
  `Besoknya, tempat minum terbuka terinjak` / `tumpah membasahi sekam.` / `Kamu pasang pipa nipel otomatis` / `tersambung ke botol air. Sekam di kolong tetap kering.`

---

## Scene 6 — Ronde 5: Terik Tengah Hari Stres Panas → Atap Miring & Tirai Paranet (`00:47.2–00:56.0`, 22 kata)

- **Shot:** `wide` sudut halaman di bawah terik matahari tengah hari (langit silau keemasan OKLCH, bayangan tajam).
- **Sub-beats visual:**
  1. `00:47.2–00:50.2`: Sinar matahari siang menghantam langsung rak terbuka; puyuh melebarkan sayap dan membuka paruh megap-megap (*panting*) kepanasan.
  2. `00:50.2–00:53.2`: Perakit memasang **atap miring lebar** di puncak rangka dan menggulung **tirai paranet** di sisi yang terkena sorot matahari.
  3. `00:53.2–00:56.0`: Cahaya berbintik teduh (*dappled light*) menyelimuti rak bertingkat; aliran udara sejuk melintas dan puyuh kembali tenang.
- **SFX:** Geser kamera (`cam-whoosh`), ketuk rangka atap (`wood-stake`), tarik tirai paranet (`fabric-net`), klik teduh (`tag-click`).
- **Narration:**
  Pas tengah hari, terik matahari bikin puyuh megap-megap kepanasan. Kamu tutup atasnya dengan atap miring dan tirai paranet. Udaranya sejuk, puyuhnya tenang.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, terik matahari bikin puyuh` / `megap-megap kepanasan.` / `Kamu tutup atasnya dengan atap miring` / `dan tirai paranet. Udaranya sejuk, puyuhnya tenang.`

---

## Scene 7 — Ronde 6: Tikus Malam Mengincar Telur → Pagar Kawat Rapat & Selot Kunci (`00:56.0–01:05.2`, 23 kata)

- **Shot:** `close cutaway` bagian bawah kaki kandang dan celah pintu saat malam halaman (langit biru malam OKLCH, jendela rumah menyala hangat, kunang-kunang).
- **Sub-beats visual:**
  1. `00:56.0–00:59.2`: Malam harinya, tikus halaman merayap naik menyusuri kaki kandang dan mencoba menerobos celah bawah mengincar telur di talang.
  2. `00:59.2–01:02.4`: Tangan perakit memasang **pagar kawat ram rapat** menutup keliling kaki/sisi bawah serta memasang **selot kunci** pada pintu rak.
  3. `01:02.4–01:05.2`: Tikus menabrak dinding kawat rapat dan lari berbalik pergi; kandang tiga tingkat dan telur di talang tetap aman.
- **SFX:** *Whoosh* kamera (`cam-whoosh`), kawat/selot mengunci (`pvc-snap` + `tag-click`), langkah tikus berbalik (`tarp-rustle` halus).
- **Narration:**
  Malam harinya, tikus halaman memanjat kaki kandang mengincar telur. Kamu tutup sekelilingnya dengan kawat rapat dan selot kunci. Tikus gagal masuk.
- **Captions (`46 px`, maks 2 baris):**
  `Malam harinya, tikus halaman memanjat` / `kaki kandang mengincar telur.` / `Kamu tutup sekelilingnya dengan kawat rapat` / `dan selot kunci. Tikus gagal masuk.`

---

## Scene 8 — Ronde 7: Mendung Kurang Cahaya Menurunkan Telur → Lampu Redup Hangat (`01:05.2–01:14.2`, 22 kata)

- **Shot:** `medium cutaway` bagian atas rak puyuh di bawah cuaca mendung sore gelap (`#38465C` OKLCH).
- **Sub-beats visual:**
  1. `01:05.2–01:08.2`: Masuk musim mendung yang cepat gelap sore hari; kurangnya jam terang membuat puyuh berhenti bertelur dan talang telur tampak sepi.
  2. `01:08.2–01:11.4`: Tangan perakit menggantung **lampu redup hangat** bertudung lembut di bawah atap miring untuk menambah jam terang tanpa menyilaukan mata puyuh.
  3. `01:11.4–01:14.2`: Pendar cahaya hangat lembut menyinari ketiga tingkat dengan tenang; puyuh tetap aktif makan dan bertelur rutin ke talang depan.
- **SFX:** Geser kamera (`cam-whoosh`), pasang tudung lampu (`pvc-snap`), klik sakelar (`tag-click`), suasana tenang (`yard-ambience`).
- **Narration:**
  Masuk musim mendung, cahaya kurang bikin produksi telur turun. Kamu gantung lampu redup hangat di bawah atap. Puyuhnya bertelur rutin lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk musim mendung, cahaya kurang bikin` / `produksi telur turun.` / `Kamu gantung lampu redup hangat di bawah atap.` / `Puyuhnya bertelur rutin lagi.`

---

## Scene 9 — Sistem Stabil Berjalan (`01:14.2–01:22.0`, 19 kata)

- **Shot:** `wide` sudut halaman memperlihatkan satu rangkaian utuh siang teduh ke senja lembut.
- **Sub-beats visual:**
  1. `01:14.2–01:18.0`: Di bawah atap miring dan tirai paranet berbintik cahaya, ketiga tingkat penuh puyuh sehat, pipa nipel menetes bersih, dan baki sekam di kolong tetap kering tanpa bau.
  2. `01:18.0–01:22.0`: Telur-telur berbintik terus menggelinding utuh berjajar rapi memenuhi ketiga talang depan sementara pagar kawat rapat dan lampu hangat menjaga kandang tetap aman.
- **SFX:** Geser halus kamera (`cam-whoosh`), gelinding/klik telur utuh (`tag-click` ×2), suasana halaman (`yard-ambience`).
- **Narration:**
  Sekarang, panas atau mendung, talang telur penuh butir utuh, baki sekam kering, dan puyuhnya bertelur lancar setiap hari.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, panas atau mendung, talang telur` / `penuh butir utuh, baki sekam kering,` / `dan puyuhnya bertelur lancar setiap hari.`

---

## Scene 10 — Panen Dua Minggu & Estimasi Nilai Kotor (`01:22.0–01:33.5`, 25 kata)

- **Shot:** `medium` di samping kandang puyuh jadi sebagai *landmark* utama; interaksi memanen telur ke keranjang dan menggantungnya ke timbangan mengisi `>= 45%` lebar frame.
- **Sub-beats visual:**
  1. `01:22.0–01:25.8`: Perakit mengambil telur berbintik bersih dari ketiga talang depan ke keranjang kumpul, lalu menggantung keranjang panen dua minggu pada **timbangan gantung**.
  2. `01:25.8–01:29.4`: Jarum timbangan berayun mantap ke **10 kg**; pada kata `"sepuluh"`, **tag kertas harga `400 px`** terjangkar paku palang timbangan turun dengan ayunan pegas teredam (`0,2 dtk + 0,5 dtk`).
  3. `01:29.4–01:33.5`: Angka `10 kg × Rp28.000`, chip kuning `≈ Rp280.000`, dan catatan 2 baris `estimasi harga pengepul / Jul 2026` muncul selaras kata, lalu ditahan `>= 3,0 dtk` (1×).
- **SFX:** Keranjang/telur kumpul (`pellet-scatter` lembut), rantai timbangan berderak (`scale-chain`), klik paku tag (`tag-click`), pop angka/total (`tag-pop`).
- **Narration:**
  Dua minggu panen, telurnya terkumpul kira-kira sepuluh kilo. Di pengepul sekitar dua puluh delapan ribu per kilo, jadi kurang lebih dua ratus delapan puluh ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Dua minggu panen, telurnya terkumpul` / `kira-kira sepuluh kilo.` / `Di pengepul sekitar dua puluh delapan ribu per kilo,` / `jadi kurang lebih dua ratus delapan puluh ribu.`

---

## Scene 11 — Penutup Lebar Senja Keemasan (`01:33.5–01:44.0`, 26 kata)

- **Shot:** `wide pull-out` 5-lapis paralaks senja keemasan (langit OKLCH senja hangat, bukit, rumah tetangga bercahaya hangat, pohon pisang melambai, kunang-kunang).
- **Sub-beats visual:**
  1. `01:33.5–01:38.5`: Kamera mundur lebar memeluk kandang puyuh bertingkat yang bersih, terang lampu hangat lembut, dan penuh telur di talang depan di sudut halaman.
  2. `01:38.5–01:44.0`: Saat pertanyaan penutup terucap, tiga kata berurutan **bikin di halaman** terkunci kuning (`#FFD44D`) hingga akhir baris dan pegangan akun `@bikindihalaman.id` muncul halus di bawah caption tanpa menutupi kandang.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suara halaman senja tenang (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kandang puyuh bertingkat yang bersih dan aman di sudut halaman. Menurut kamu, habis ini apa lagi yang seru kita bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kandang puyuh bertingkat` / `yang bersih dan aman di sudut halaman.` / `Menurut kamu, habis ini apa lagi yang seru kita` / `<span class="hl">bikin di halaman</span>?` + fade-in `@bikindihalaman.id`
