# Bikin Rak Ulat Hongkong di Halaman (`rak-ulat-hongkong-halaman`)

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Feed and harvest*
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara rak ulat hongkong (*Tenebrio molitor*) di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **249 kata lisan** (`25 + 22 + 22 + 22 + 23 + 23 + 24 + 22 + 19 + 25 + 22`). Estimasi 1× **`~101,0–104,0 dtk`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1×; **`~80,8–83,2 dtk`** pada ekspor `1,25×` / `30 fps`). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 bukti sistem stabil + 1 adegan timbang & estimasi panen + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.
- **Affiliate mode:** `off`

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Rak ulat hongkong** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman kosong dengan bilah kayu mentah, nampan kosong, dan karung dedak gandum.
  - Belahan kanan (`HASIL`): rak 3 tingkat ulat hongkong 2.5D jadi beratap miring teduh, pintu kawat ram, boks kumbang beralas kasa di atas, mangkuk air anti-semut di keempat kaki, dan ayakan panen penuh ulat emas bersih, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **RAK KOSONG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 3 KG ULAT!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 3 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping rak ulat hongkong jadi (terjangkar di *world space* via `v6WorldToScreen`):
  - Baris 1 (`38 px`): `3 kg × Rp70.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp210.000`
  - Catatan (`28 px`, 2 baris): `estimasi · pasar lokal` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi rak ulat hongkong jadi.

---

## Scene 1 — Bangun Awal Prematur & Dedak Berjamur (`00:00.0–00:10.8`, 25 kata)

- **Shot:** `wide` sudut halaman tanah kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* lembut ke nampan dedak saat jamur muncul.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi rangka kayu 3 tingkat mentah, tumpukan nampan dangkal, dan karung dedak gandum; perakit 2-bone IK langsung menyusun nampan berisi dedak ke rak.
  2. `00:03.6–00:07.6`: Perakit menebar bibit ulat hongkong keemasan ke dedak lalu memercikkan air dari botol semprot langsung ke permukaan dedak; rak ulat hongkong awal berdiri di halaman pagi.
  3. `00:07.6–00:10.8`: Transisi cahaya OKLCH keesokan pagi; dedak basah menggumpal gelap ditumbuhi bercak jamur putih-kehijauan, asap bau tipis naik, ulat tampak lemas.
- **SFX:** Ketuk kayu rak (`wood-stake` ×2), tabur dedak (`pellet-scatter`), semprot air (`water-splash`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu tata rak nampan dedak, kemudian kamu tebar ulat dan percikkan air, kamu sudah punya rak ulat hongkong. Tapi besoknya, dedaknya menggumpal berjamur.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu tata rak nampan dedak,` / `kemudian kamu tebar ulat dan percikkan air,` / `kamu sudah punya rak ulat hongkong.` / `Tapi besoknya, dedaknya menggumpal berjamur.`

---

## Scene 2 — Ronde 1: Dedak Basah Berjamur → Dedak Kering & Irisan Labu Siam (`00:10.8–00:19.8`, 22 kata)

- **Shot:** `macro cutaway` irisan dekat 3-lapis salah satu nampan dedak (memperlihatkan gumpalan jamur vs dedak kering gembur).
- **Sub-beats visual:**
  1. `00:10.8–00:13.4`: Penampang dekat nampan memperlihatkan gumpalan dedak basah berjamur yang membuat ulat menjauh lemas (`C2`).
  2. `00:13.4–00:16.8`: Tangan perakit menuang dedak gandum kering gembur baru lalu meletakkan beberapa **irisan tipis labu siam segar** berwarna hijau-krem berkilau embun di atasnya.
  3. `00:16.8–00:19.8`: Dedak di sekeliling tetap kering remah sementara ulat hongkong keemasan berkerumun aktif menyerap cairan dari irisan labu siam.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), tuang dedak kering (`pellet-scatter`), letak irisan labu siam (`wood-stake`, `tag-click`).
- **Narration:**
  Air langsung bikin dedak gandum cepat berjamur. Kamu ganti dedak kering lalu taruh irisan labu siam. Dedaknya tetap kering, ulat minum aman.
- **Captions (`46 px`, maks 2 baris):**
  `Air langsung bikin dedak gandum cepat berjamur.` / `Kamu ganti dedak kering lalu taruh irisan labu siam.` / `Dedaknya tetap kering, ulat minum aman.`

---

## Scene 3 — Ronde 2: Terik Siang Kepanasan & Silau → Atap Teduh Miring Bertritisan Lebar (`00:19.8–00:28.8`, 22 kata)

- **Shot:** `wide` sudut halaman pada siang terik OKLCH (cahaya menyengat, garis kilau panas di atas rak terbuka).
- **Sub-beats visual:**
  1. `00:19.8–00:22.8`: Matahari siang menyorot tajam langsung ke nampan terbuka; pita panas bergelombang dan ulat gelisah berdesakan mencari bayangan (`C3`).
  2. `00:22.8–00:26.0`: Perakit memasang empat penyangga atas dan **atap teduh miring bertritisan lebar** (lembaran atap peredam panas terakota miring ke belakang) menaungi penuh seluruh rak.
  3. `00:26.0–00:28.8`: Bayangan teduh dan cahaya berbintik lembut turun menyelimuti rak; suhu dingin terasa dan ulat kembali aktif makan di dedak.
- **SFX:** *Whoosh* pull-out siang (`cam-whoosh`), ketuk penyangga atap (`wood-stake` ×2), pasang lembaran atap (`tarp-rustle`, `pvc-snap`).
- **Narration:**
  Pas tengah hari, terik bikin nampan kepanasan dan silau. Kamu pasang atap teduh miring bertritisan lebar. Suhu turun teduh, ulat aktif makan.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, terik bikin nampan` / `kepanasan dan silau.` / `Kamu pasang atap teduh miring bertritisan lebar.` / `Suhu turun teduh, ulat aktif makan.`

---

## Scene 4 — Ronde 3: Semut Naik Kaki Rak → Mangkuk Air di Empat Kaki (`00:28.8–00:37.8`, 22 kata)

- **Shot:** `medium` bagian bawah rak kayu dan keempat kakinya di atas tanah halaman (*lateral route track* mengikuti barisan semut merah).
- **Sub-beats visual:**
  1. `00:28.8–00:31.8`: Pagi berikutnya; barisan semut merah merayap cepat dari rumput menaiki kaki kayu rak menuju nampan bawah (`C4`).
  2. `00:31.8–00:35.0`: Tangan perakit menyelipkan empat **mangkuk kecil** di bawah keempat kaki rak lalu menuang air bersih hingga membentuk parit air berkilau.
  3. `00:35.0–00:37.8`: Barisan semut datang lagi, tertahan tepat di bibir mangkuk air dan berbalik arah; kaki rak dan seluruh nampan aman.
- **SFX:** Geser kamera bawah (`cam-whoosh`), letak mangkuk (`pvc-snap`), tuang air mangkuk (`water-pour`), klik aman (`tag-click`).
- **Narration:**
  Besok paginya, barisan semut merah merayap naik kaki rak menyerbu nampan. Kamu taruh mangkuk berisi air di bawah keempat kaki. Semutnya terhenti.
- **Captions (`46 px`, maks 2 baris):**
  `Besok paginya, barisan semut merah merayap` / `naik kaki rak menyerbu nampan.` / `Kamu taruh mangkuk berisi air di bawah` / `keempat kaki. Semutnya terhenti.`

---

## Scene 5 — Ronde 4: Cicak & Tikus Malam Hari → Pintu Kawat Ram Keliling (`00:37.8–00:47.0`, 23 kata)

- **Shot:** `medium-wide` sudut halaman suasana malam (langit biru tua OKLCH, jendela rumah tetangga menyala hangat, kunang-kunang lembut) fokus ke sisi depan rak.
- **Sub-beats visual:**
  1. `00:37.8–00:40.8`: Malam hari; siluet cicak merayap turun dari tiang atap dan tikus kecil mengintip ke nampan terbuka untuk memangsa ulat (`C5`).
  2. `00:40.8–00:44.2`: Perakit memasang **pintu dan dinding berbingkai kawat ram halus** menutup rapi sekeliling rak sambil memperlihatkan panah halus sirkulasi udara tetap mengalir bebas.
  3. `00:44.2–00:47.0`: Cicak merayap di luar kawat ram lalu mundur gagal masuk; rak di dalam tenang dengan udara tetap segar.
- **SFX:** *Whoosh* transisi malam (`cam-whoosh`), pasang bingkai pintu kawat (`wood-stake`, `fabric-net`), klik grendel pintu (`pvc-snap`).
- **Narration:**
  Malam harinya, cicak dan tikus menyusup ke rak terbuka memangsa ulat. Kamu tutup sekeliling rak pakai pintu kawat ram. Pemangsa terhalang, udara lancar.
- **Captions (`46 px`, maks 2 baris):**
  `Malam harinya, cicak dan tikus menyusup` / `ke rak terbuka memangsa ulat.` / `Kamu tutup sekeliling rak pakai pintu` / `kawat ram. Pemangsa terhalang, udara lancar.`

---

## Scene 6 — Ronde 5: Kumbang Memakan Telur Sendiri → Boks Kumbang Beralas Kasa (`00:47.0–00:56.4`, 23 kata)

- **Shot:** `macro cutaway` penampang 3-lapis tingkat paling atas rak (mekanisme kunci *substrate isolation* pemisah kumbang dan telur).
- **Sub-beats visual:**
  1. `00:47.0–00:50.0`: Beberapa minggu kemudian; ulat dewasa telah berubah menjadi kumbang hitam (*Tenebrio molitor*) yang langsung mematuk dan memakan butiran telur putih mungil di dedak (`C6`).
  2. `00:50.0–00:53.6`: Perakit mengangkat kumbang ke **boks induk khusus beralas kawat kasa halus** lalu menumpuknya tepat di atas nampan penampung dedak kering di rak atas.
  3. `00:53.6–00:56.4`: Kumbang hitam tetap di atas jaring kasa sementara butiran telur putih lolos jatuh aman melewati lubang kasa ke lapisan dedak bawah tanpa bisa dijangkau kumbang.
- **SFX:** *Whoosh* masuk cutaway makro (`cam-whoosh`), pasang boks kasa (`pvc-snap`, `fabric-net`), rintik telur jatuh halus (`pellet-scatter`), klik mekanisme (`tag-click`).
- **Narration:**
  Beberapa minggu kemudian, kumbang induk malah memakan telurnya sendiri. Kamu pindah kumbang ke boks beralas kasa di atas nampan. Telur jatuh aman.
- **Captions (`46 px`, maks 2 baris):**
  `Beberapa minggu kemudian, kumbang induk` / `malah memakan telurnya sendiri.` / `Kamu pindah kumbang ke boks beralas kasa` / `di atas nampan. Telur jatuh aman.`

---

## Scene 7 — Ronde 6: Nampan Padat Pertumbuhan Lambat → Bagi Rata ke 6 Nampan & Dedak Segar (`00:56.4–01:06.0`, 24 kata)

- **Shot:** `close cutaway` tampilan penampang 2 tingkat tengah & bawah rak (memperlihatkan kepadatan satu nampan vs sebaran lega 6 nampan).
- **Sub-beats visual:**
  1. `00:56.4–00:59.4`: Bulan kedua; ribuan anakan ulat menetas berdesakan penuh sesak dalam satu nampan, ukurannya kurus kecil dan pertumbuhannya melambat (`C7`).
  2. `00:59.4–01:03.0`: Tangan perakit menyendok dan membagi rata koloni ulat ke **enam nampan pembesaran** di tingkat tengah dan bawah lalu menabur lapisan **dedak gandum segar** beserta irisan labu siam.
  3. `01:03.0–01:06.0`: Ulat menyebar lega di keenam nampan dan membesar gemuk keemasan seragam.
- **SFX:** *Whoosh* geser tingkat rak (`cam-whoosh`), geser nampan (`wood-stake`), tabur dedak segar (`pellet-scatter`), klik rapi (`tag-click`).
- **Narration:**
  Masuk bulan kedua, ulat menetas terlalu padat sampai tumbuhnya lambat. Kamu bagi rata ke enam nampan lalu tambah dedak segar. Ulat tumbuh gemuk seragam.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, ulat menetas terlalu` / `padat sampai tumbuhnya lambat.` / `Kamu bagi rata ke enam nampan lalu tambah` / `dedak segar. Ulat tumbuh gemuk seragam.`

---

## Scene 8 — Ronde 7: Serok Tercampur Debu Kotoran → Ayakan Saringan Kasa Panen (`01:06.0–01:15.2`, 22 kata)

- **Shot:** `medium` area panen di sebelah rak pada pagi cerah (*lateral route track* dari nampan rak ke meja ayakan kasa dan ember pupuk).
- **Sub-beats visual:**
  1. `01:06.0–01:08.8`: Giliran panen; tangan perakit menyerok langsung dari nampan dan mengangkat gumpalan ulat yang masih tercampur tebal oleh debu kotoran (*frass*) cokelat halus (`C8`).
  2. `01:08.8–01:12.4`: Perakit menuang isi nampan ke atas **ayakan berbingkai kayu dengan saringan kasa** di atas ember kebun lalu menggoyangnya mantap kiri-kanan.
  3. `01:12.4–01:15.2`: Hujan debu kotoran cokelat jatuh bersih ke ember (siap jadi pupuk pot tanaman di sebelah) sementara ulat hongkong keemasan bersih berkilau tertahan rapi di atas kasa.
- **SFX:** *Whoosh* geser area panen (`cam-whoosh`), pasang ayakan (`wood-stake`), goyang ayakan (`tarp-rustle`, `pellet-scatter`), klik bersih (`tag-click`).
- **Narration:**
  Giliran panen, menyerok langsung bikin ulat tercampur debu kotoran. Kamu ayak di saringan kasa. Kotorannya jatuh jadi pupuk tanaman, ulat terkumpul bersih.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran panen, menyerok langsung bikin` / `ulat tercampur debu kotoran.` / `Kamu ayak di saringan kasa. Kotorannya jatuh` / `jadi pupuk tanaman, ulat terkumpul bersih.`

---

## Scene 9 — Sistem Stabil (`01:15.2–01:22.4`, 19 kata)

- **Shot:** `wide` menyeluruh sudut halaman menampilkan seluruh rak ulat hongkong 3 tingkat jadi dengan semua 7 peningkatan tetap terbaca jelas (atap teduh miring bertritisan lebar, pintu kawat ram terbuka sebagian, boks kumbang beralas kasa di atas, 6 nampan pembesaran penuh ulat gemuk + labu siam, mangkuk air anti-semut di keempat kaki, dan ayakan kasa + ember pupuk di samping).
- **Sub-beats visual:**
  1. `01:15.2–01:18.8`: Cahaya matahari berbintik (*dappled light*) menyapu rak yang teduh kering; semut tertahan di mangkuk air, kumbang bertelur aman di boks kasa atas.
  2. `01:18.8–01:22.4`: Keenam nampan bawah berkilau penuh ulat hongkong keemasan sehat siap panen berkala.
- **SFX:** Suasana pagi halaman (`yard-ambience`), desis dedak halus (`pellet-scatter`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang raknya teduh dan kering, bebas semut dan cicak, kumbang terus bertelur terpisah, dan enam nampan penuh ulat sehat.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang raknya teduh dan kering,` / `bebas semut dan cicak,` / `kumbang terus bertelur terpisah,` / `dan enam nampan penuh ulat sehat.`

---

## Scene 10 — Timbang Panen & Estimasi Harga (`01:22.4–01:32.8`, 25 kata)

- **Shot:** `medium` interaksi timbangan gantung tepat di sebelah rak ulat hongkong jadi (`>= 45%` lebar frame, rak jadi tetap sebagai *landmark* di sisi kiri-belakang).
- **Sub-beats visual:**
  1. `01:22.4–01:25.6`: Perakit menggantungkan kantong jaring berventilasi berisi ulat hongkong keemasan bersih ke pengait timbangan gantung; jarum berayun mantap berhenti di `3 kg` (`C9`).
  2. `01:25.6–01:29.0`: Pada kata `"tiga"`, tag kertas `400 px` terjatuh berayun di paku palang (`v6WorldToScreen`), memunculkan **`3 kg`** lalu **`× Rp70.000`** tepat pada kata harganya (`C10`).
  3. `01:29.0–01:32.8`: Chip kuning **`≈ Rp210.000`** muncul menonjol diikuti catatan `estimasi · pasar lokal / Des 2026`, bertahan terbaca minimal `3,0 dtk` di 1×.
- **SFX:** Gemerincing rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`).
- **Narration:**
  Panen pertama dari enam nampan ini kira-kira tiga kilo bersih. Di pasar pakan burung sekitar tujuh puluh ribu per kilo, estimasinya dua ratus sepuluh ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Panen pertama dari enam nampan ini` / `kira-kira tiga kilo bersih.` / `Di pasar pakan burung sekitar tujuh puluh` / `ribu per kilo, estimasinya dua ratus sepuluh ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:32.8–01:41.8`, 22 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, rak ulat hongkong jadi beserta ayakan dan ember pupuk berdiri utuh).
- **Sub-beats visual:**
  1. `01:32.8–01:37.2`: Kamera mundur halus (*pull-out*) memperlihatkan keseluruhan rak ulat hongkong jadi yang teduh rapi beserta ayakan kasa dan keranjang panen di sudut halaman senja.
  2. `01:37.2–01:41.8`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *end card* tambahan).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya rak ulat hongkong sendiri, lengkap dengan ayakan panennya. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya rak ulat hongkong` / `sendiri, lengkap dengan ayakan panennya.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?`

---

## Pure spoken narration (for `narration.py` / cold read)

> Kalo kamu tata rak nampan dedak, kemudian kamu tebar ulat dan percikkan air, kamu sudah punya rak ulat hongkong. Tapi besoknya, dedaknya menggumpal berjamur. Air langsung bikin dedak gandum cepat berjamur. Kamu ganti dedak kering lalu taruh irisan labu siam. Dedaknya tetap kering, ulat minum aman. Pas tengah hari, terik bikin nampan kepanasan dan silau. Kamu pasang atap teduh miring bertritisan lebar. Suhu turun teduh, ulat aktif makan. Besok paginya, barisan semut merah merayap naik kaki rak menyerbu nampan. Kamu taruh mangkuk berisi air di bawah keempat kaki. Semutnya terhenti. Malam harinya, cicak dan tikus menyusup ke rak terbuka memangsa ulat. Kamu tutup sekeliling rak pakai pintu kawat ram. Pemangsa terhalang, udara lancar. Beberapa minggu kemudian, kumbang induk malah memakan telurnya sendiri. Kamu pindah kumbang ke boks beralas kasa di atas nampan. Telur jatuh aman. Masuk bulan kedua, ulat menetas terlalu padat sampai tumbuhnya lambat. Kamu bagi rata ke enam nampan lalu tambah dedak segar. Ulat tumbuh gemuk seragam. Giliran panen, menyerok langsung bikin ulat tercampur debu kotoran. Kamu ayak di saringan kasa. Kotorannya jatuh jadi pupuk tanaman, ulat terkumpul bersih. Sekarang raknya teduh dan kering, bebas semut dan cicak, kumbang terus bertelur terpisah, dan enam nampan penuh ulat sehat. Panen pertama dari enam nampan ini kira-kira tiga kilo bersih. Di pasar pakan burung sekitar tujuh puluh ribu per kilo, estimasinya dua ratus sepuluh ribu. Selamat, kamu sudah punya rak ulat hongkong sendiri, lengkap dengan ayakan panennya. Habis ini, apa lagi yang mau kamu bikin di halaman?
