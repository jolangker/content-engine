# Bikin Kandang Panggung Kelinci Pisah Urin & Kotoran di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Related backyard builds* (elevated bamboo-slat backyard rabbit hutch with under-floor urine-and-manure separator)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kandang kelinci panggung (*Oryctolagus cuniculus*) di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (`elevenlabs_api`, board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **258 kata lisan** (`27 + 22 + 25 + 22 + 21 + 23 + 22 + 23 + 17 + 32 + 24`; kalimat pertama 20 kata, `"Tapi"` hanya muncul 1× di hook). Estimasi 1x **`~100,0 dtk narasi / ~104,5 dtk film`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1x; **`~83,6 dtk`** pada ekspor `1,25x` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan timbang panen perdana & estimasi harga + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Kandang kelinci** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong dengan batang bambu mentah dan papan kayu belum terpasang.
  - Belahan kanan (`HASIL`): kandang panggung bambu 2.5D lengkap dengan atap teduh berventilasi, lantai bilah bambu bercelah, kasa & talang miring pemisah kotoran kering dan urin ke jeriken tertutup, rak rumput dinding, botol dot besi, ubin keramik sejuk, kotak sarang kayu, serta kelinci putih-belang sehat dan anakannya di bawah sinar matahari berbintik, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **BAMBU KOSONG**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 8 KG KELINCI!**
- **Price tag (Adegan 10 — Timbang Panen Perdana 8 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping kandang kelinci panggung jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `8 kg × Rp45.000`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp360.000`
  - Catatan (`28 px`, 2 baris): `estimasi peternak Magelang` / `Jun 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi kandang panggung dan jeriken pupuk cair.

---

## Scene 1 — Bangun Awal Prematur & Lantai Papan Becek (`00:00.0–00:10.8`, 27 kata)

- **Shot:** `wide` sudut halaman tanah kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* ke dalam ruang kandang panggung 3-lapis saat lantai papan menggenang keesokan paginya.
- **Sub-beats visual:**
  1. `00:00.0–00:03.6` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong dengan tumpukan tiang bambu tua dan papan kayu; perakit 2-bone IK langsung menegakkan dan memaku empat tiang rangka kandang panggung bambu setinggi pinggang.
  2. `00:03.6–00:07.6`: Perakit memasang alas papan kayu rapat di ruang kandang 3-lapis lalu memasukkan sepasang kelinci putih-belang sehat ke dalamnya.
  3. `00:07.6–00:10.8`: Transisi cahaya ke pagi berikutnya; genangan urin dan kotoran tertahan di atas papan rapat, membasahi dan mengotori bulu kaki serta perut bawah kelinci.
- **SFX:** Ketuk bambu rangka (`wood-stake` ×2), pasang papan (`wood-stake`), kucur becek tipis (`water-splash`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu dirikan rangka bambu di sudut halaman, terus kamu alasi papan dan masukkan kelinci, kamu sudah punya kandang kelinci. Tapi besok paginya, lantainya becek membasahi bulu.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu dirikan rangka bambu di sudut halaman,` / `terus kamu alasi papan dan masukkan kelinci,` / `kamu sudah punya kandang kelinci.` / `Tapi besok paginya, lantainya becek membasahi bulu.`

---

## Scene 2 — Ronde 1: Papan Rapat Menahan Kencing → Bilah Bambu Halus Bercelah (`00:10.8–00:19.6`, 22 kata)

- **Shot:** `macro cutaway` penampang 3-lapis lantai kandang dan telapak kaki kelinci (`1,60x` zoom dengan *caption-safe* `Camera2D`).
- **Sub-beats visual:**
  1. `00:10.8–00:13.8`: Penampang dekat memperlihatkan papan kayu rapat yang menahan genangan urin dan butir kotoran tepat di bawah telapak kaki kelinci.
  2. `00:13.8–00:17.0`: Tangan perakit melepas papan rapat lalu menyusun deretan **bilah bambu halus bercelah sempit** (`~1,5 cm`) memanjang di lantai kandang.
  3. `00:17.0–00:19.6`: Butiran kotoran bulat dan tetes urin langsung jatuh menembus celah ke bawah sementara telapak kaki kelinci menapak rata, bersih, dan kering di atas bilah bambu.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), susun bilah bambu (`wood-stake` ×2), butir jatuh (`pellet-scatter`), klik kering (`tag-click`).
- **Narration:**
  Papan rapat menahan kencing di tempat berpijak. Kamu ganti pakai bilah bambu halus bercelah sempit. Kotoran langsung jatuh, telapak kakinya tetap kering.
- **Captions (`46 px`, maks 2 baris):**
  `Papan rapat menahan kencing di tempat berpijak.` / `Kamu ganti pakai bilah bambu halus bercelah sempit.` / `Kotoran langsung jatuh, telapak kakinya tetap kering.`

---

## Scene 3 — Ronde 2: Bau Amonia di Kolong → Kasa & Talang Miring ke Jeriken (`00:19.6–00:29.2`, 25 kata)

- **Shot:** `medium` penampang kolong bawah kandang panggung (*lateral route track* mengikuti aliran talang miring menuju baki kering dan jeriken tertutup).
- **Sub-beats visual:**
  1. `00:19.6–00:23.0`: Tiga hari jalan; di tanah kolong bawah lantai bambu, tetesan urin menyiram gundukan kotoran bulat hingga becek dan memunculkan kepulan uap amonia kuning-kehijauan yang naik ke ruang kelinci.
  2. `00:23.0–00:26.4`: Perakit memasang **lembar kasa miring di atas talang penampung miring** tepat di kolong lantai: kasa atas menggelindingkan butir kotoran bulat kering ke nampan samping, sedangkan talang bawah mengalirkan urin cair lewat selang masuk ke **jeriken tertutup**.
  3. `00:26.4–00:29.2`: Kepulan bau amonia lenyap seketika; kotoran bulat tertampung kering di nampan dan urin murni menetes rapi ke dalam jeriken.
- **SFX:** *Whoosh* geser kolong (`cam-whoosh`), pasang talang & selang (`pvc-snap` ×2), butir kotoran menggelinding (`pellet-scatter`), aliran urin ke jeriken (`water-drain`), klik bersih (`tag-click`).
- **Narration:**
  Tiga hari jalan, bau amonia menyengat dari kolong karena kencing bercampur kotoran. Kamu pasang kasa dan talang miring ke jeriken tertutup. Kotoran terpisah, baunya hilang.
- **Captions (`46 px`, maks 2 baris):**
  `Tiga hari jalan, bau amonia menyengat dari kolong` / `karena kencing bercampur kotoran.` / `Kamu pasang kasa dan talang miring ke jeriken tertutup.` / `Kotoran terpisah, baunya hilang.`

---

## Scene 4 — Ronde 3: Rumput Lantai Terinjak & Kembung → Rak Rumput Layu di Dinding (`00:29.2–00:38.2`, 22 kata)

- **Shot:** `close cutaway` ruang dalam kandang panggung 3-lapis (lantai bilah bambu dan talang kolong tetap terbaca di bawah).
- **Sub-beats visual:**
  1. `00:29.2–00:32.4`: Tumpukan rumput basah di atas lantai bilah bambu terinjak kaki kelinci hingga layu kotor, sementara kelinci tampak lesu memegangi perut yang kembung.
  2. `00:32.4–00:35.6`: Tangan perakit menggantung **rak pakan berbentuk V** di dinding samping kandang lalu mengisinya dengan ikatan **rumput yang sudah dilayukan** beserta mangkuk gerabah pelet di sebelahnya.
  3. `00:35.6–00:38.2`: Kelinci berdiri sehat menarik helai rumput layu bersih dari sela rak setinggi kepala tanpa terinjak sedikit pun.
- **SFX:** *Whoosh* masuk ruang (`cam-whoosh`), gesek rumput (`tarp-rustle`), pasang rak dinding (`wood-stake`), klik rapi (`tag-click`).
- **Narration:**
  Giliran dikasih rumput di lantai, pakannya terinjak kotor dan bikin kembung. Kamu gantung rak rumput layu di dinding. Makannya bersih tanpa terinjak.
- **Captions (`46 px`, maks 2 baris):**
  `Giliran dikasih rumput di lantai, pakannya` / `terinjak kotor dan bikin kembung.` / `Kamu gantung rak rumput layu di dinding.` / `Makannya bersih tanpa terinjak.`

---

## Scene 5 — Ronde 4: Mangkuk Minum Terguling → Botol Dot Besi di Pintu Depan (`00:38.2–00:46.8`, 21 kata)

- **Shot:** `macro cutaway` sudut pintu depan kandang (`1,62x` zoom ke interaksi minum kelinci).
- **Sub-beats visual:**
  1. `00:38.2–00:41.2`: Keesokan harinya, kaki depan kelinci menyenggol mangkuk air terbuka hingga terguling tumpah dan membasahi bulu dagu serta leher bawahnya.
  2. `00:41.2–00:44.2`: Tangan perakit mengangkat mangkuk basah lalu menjepitkan **botol air luar berujung dot besi (*nipple drinker*)** menembus kisi pintu depan setinggi mulut kelinci.
  3. `00:44.2–00:46.8`: Kelinci menjilat ujung dot besi; air bersih keluar setetes demi setetes saat diminum, menjaga bulu dagu dan lantai bambu tetap kering.
- **SFX:** Tumpah air mangkuk (`water-splash`), jepit botol dot (`pvc-snap`), tetes air halus (`water-pour`), klik kering (`tag-click`).
- **Narration:**
  Besoknya, mangkuk minum terguling dan membasahi bulu dagu. Kamu pasang botol dot besi di pintu depan. Minumnya lancar, dagunya tetap kering.
- **Captions (`46 px`, maks 2 baris):**
  `Besoknya, mangkuk minum terguling` / `dan membasahi bulu dagu.` / `Kamu pasang botol dot besi di pintu depan.` / `Minumnya lancar, dagunya tetap kering.`

---

## Scene 6 — Ronde 5: Terik Siang Kepanasan → Atap Teduh Berventilasi & Ubin Keramik (`00:46.8–00:56.0`, 23 kata)

- **Shot:** `medium-wide` kandang panggung di terik tengah hari OKLCH (matahari tinggi menyengat sebelum atap lebar dipasang, lalu bayangan sejuk berbintik *dappled light*).
- **Sub-beats visual:**
  1. `00:46.8–00:50.0`: Terik tengah hari menyinari kandang berbulu tebal; kelinci rebah terengah-engah dengan telinga memerah hangat di bawah pita kilau panas.
  2. `00:50.0–00:53.4`: Perakit memasang **atap miring lebar berventilasi atas** menaungi seluruh kandang lalu meletakkan sekeping **ubin keramik sejuk** (`30 × 30 cm`) di sudut kering lantai bambu.
  3. `00:53.4–00:56.0`: Sinar berubah teduh berbintik sejuk; kelinci merebahkan perutnya dengan nyaman di atas ubin keramik berkilau *specular sweep* dan bernapas tenang.
- **SFX:** *Whoosh* mundur siang (`cam-whoosh`), pasang rangka atap (`wood-stake`), letak ubin keramik (`pvc-snap`), hembus angin halaman (`yard-ambience`), klik adem (`tag-click`).
- **Narration:**
  Pas tengah hari, kelinci terengah kepanasan karena bulunya tebal. Kamu pasang atap teduh berventilasi dan taruh ubin keramik di sudut. Badannya langsung adem.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, kelinci terengah kepanasan` / `karena bulunya tebal.` / `Kamu pasang atap teduh berventilasi dan taruh` / `ubin keramik di sudut. Badannya langsung adem.`

---

## Scene 7 — Ronde 6: Angin Malam & Tikus Mengintip → Kawat Ram Rapat & Tirai Samping (`00:56.0–01:05.0`, 22 kata)

- **Shot:** `medium` suasana malam halaman OKLCH (langit biru tua, jendela rumah tetangga menyala hangat, hembusan angin miring ke dinding samping kandang).
- **Sub-beats visual:**
  1. `00:56.0–00:59.2`: Malam hari; hembusan angin dingin menerobos celah dinding renggang sementara seekor tikus halaman merayap di tiang mengintip celah bambu membuat kelinci merapat takut.
  2. `00:59.2–01:02.4`: Perakit menutup bukaan depan dengan **kawat ram galvanis rapat** (`1 × 1 cm`) dan menurunkan **tirai terpal gulung** menutup sisi datangnya angin malam.
  3. `01:02.4–01:05.0`: Angin malam tertahan tirai dan tikus mentok di kawat ram rapat lalu lari turun menjauh; kelinci di dalam kandang istirahat hangat dan tenang.
- **SFX:** Hembus angin & gesek malam (`tarp-rustle`), pasang kawat ram (`wood-stake`), gulung turun tirai (`fabric-net`), klik aman (`tag-click`).
- **Narration:**
  Malam harinya, angin dingin masuk dan tikus mengintip celah dinding. Kamu pasang kawat ram rapat dan turunkan tirai samping. Tikus langsung terhalang.
- **Captions (`46 px`, maks 2 baris):**
  `Malam harinya, angin dingin masuk` / `dan tikus mengintip celah dinding.` / `Kamu pasang kawat ram rapat dan turunkan` / `tirai samping. Tikus langsung terhalang.`

---

## Scene 8 — Ronde 7: Induk Bunting Mengorek Lantai → Kotak Kayu Jerami Beranak (`01:05.0–01:14.5`, 23 kata)

- **Shot:** `close cutaway` petak induk betina di dalam kandang panggung 3-lapis (`1,56x` zoom ke sudut kotak sarang).
- **Sub-beats visual:**
  1. `01:05.0–01:08.2`: Masuk bulan kedua; induk kelinci bunting tampak gelisah mengorek-ngorek lantai bilah bambu dan mencabuti sedikit bulu dada mencari liang bersarang.
  2. `01:08.2–01:11.6`: Tangan perakit memasukkan **kotak sarang kayu bersih berlapis jerami kering** ke sudut petak induk.
  3. `01:11.6–01:14.5`: Di penampang kotak kayu yang hangat berlapis jerami dan bulu halus, lahir anakan kelinci mungil yang kemudian melompat keluar sehat berbulu putih-belang bersama induknya.
- **SFX:** *Whoosh* masuk petak induk (`cam-whoosh`), garuk lantai kayu (`wood-stake`), gesek jerami kering (`tarp-rustle`), letak kotak kayu (`wood-stake`), pop sehat (`tag-pop`).
- **Narration:**
  Masuk bulan kedua, induk bunting gelisah mengorek lantai mau melahirkan. Kamu masukkan kotak kayu berisi jerami kering. Anakannya lahir hangat dan tumbuh sehat.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, induk bunting gelisah` / `mengorek lantai mau melahirkan.` / `Kamu masukkan kotak kayu berisi jerami kering.` / `Anakannya lahir hangat dan tumbuh sehat.`

---

## Scene 9 — Sistem Stabil (`01:14.5–01:22.0`, 17 kata)

- **Shot:** `wide` menyeluruh sudut halaman menampilkan kandang kelinci panggung bambu 2.5D yang utuh dengan ke-7 fitur tetap terbaca jelas (atap teduh berventilasi, tirai samping tergulung rapi, kawat ram depan rapat, lantai bilah bambu, rak rumput dinding, botol dot besi, ubin keramik, kotak sarang kayu, serta kasa-talang kolong pemisah kotoran kering & jeriken urin tertutup).
- **Sub-beats visual:**
  1. `01:14.5–01:18.2`: Siang cerah berangin sepoi; cahaya berbintik jatuh di sekitar kandang kering bebas bau, kelinci dewasa dan anakan makan rumput layu dari rak dinding serta minum dari dot besi.
  2. `01:18.2–01:22.0`: Di kolong bawah, butir kotoran bulat kering terkumpul rapi di nampan samping sementara urin cair menetes bersih ke dalam jeriken tertutup di sebelahnya.
- **SFX:** Suasana halaman cerah (`yard-ambience`), butir jatuh rapi (`pellet-scatter`), tetes urin ke jeriken (`water-pour`), klik mantap (`tag-click`).
- **Narration:**
  Sekarang, kandangnya kering tanpa bau, pakannya bersih, suhunya sejuk, anakannya aman, dan urin serta kotorannya terpisah rapi.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, kandangnya kering tanpa bau,` / `pakannya bersih, suhunya sejuk, anakannya aman,` / `dan urin serta kotorannya terpisah rapi.`

---

## Scene 10 — Panen Anakan Pertama & Estimasi Nilai (`01:22.0–01:35.0`, 32 kata)

- **Shot:** `medium` interaksi timbangan gantung tepat di sebelah kandang kelinci panggung jadi (`>= 45%` lebar frame; kandang jadi, jeriken urin, dan pot tanaman subur tetap menjadi *landmark* di latar).
- **Sub-beats visual:**
  1. `01:22.0–01:26.2`: Tiga bulan kemudian (daun pisang dan pot cabai halaman makin subur); perakit menggantung keranjang bambu berventilasi berisi 4 ekor kelinci muda sehat hasil panen pertama ke pengait timbangan gantung — jarum berayun mantap berhenti di **`8 kg`**.
  2. `01:26.2–01:29.8`: Pada kata `"delapan"`, tag kertas `400 px` jatuh berayun di paku palang (`world space` terkunci via `v6WorldToScreen`), memunculkan **`8 kg`** lalu **`× Rp45.000`** tepat pada kata harganya.
  3. `01:29.8–01:35.0`: Chip kuning **`≈ Rp360.000`** muncul menonjol diikuti catatan `estimasi peternak Magelang / Jun 2026`, bertahan terbaca penuh `>= 3,2 dtk` di 1x sementara di samping bawah tampak jeriken urin yang dipakai menyuburkan deretan tanaman halaman sendiri.
- **SFX:** Gemerincing rantai timbangan (`scale-chain`), jatuh tag kertas (`tag-click`), pop angka harga (`pvc-snap`), pop chip total (`tag-pop`), siram pupuk kebun lembut (`water-pour`).
- **Narration:**
  Tiga bulan kemudian, anakan panen pertama kamu timbang sekitar delapan kilo. Di peternak empat puluh lima ribu per kilo, jadi kurang lebih tiga ratus enam puluh ribu. Urinnya buat pupuk kebun sendiri.
- **Captions (`46 px`, maks 2 baris):**
  `Tiga bulan kemudian, anakan panen pertama` / `kamu timbang sekitar delapan kilo.` / `Di peternak empat puluh lima ribu per kilo,` / `jadi kurang lebih tiga ratus enam puluh ribu.` / `Urinnya buat pupuk kebun sendiri.`

---

## Scene 11 — Penutup Lebar Senja (`01:35.0–01:44.5`, 24 kata)

- **Shot:** `wide pull-out` sudut halaman di cahaya senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang muncul perlahan, kandang kelinci panggung lengkap, jeriken urin tertutup, dan pot kebun subur terlihat utuh).
- **Sub-beats visual:**
  1. `01:35.0–01:39.6`: Kamera mundur halus (*pull-out*) memperlihatkan seluruh sudut halaman senja yang asri dengan kandang kelinci panggung bambu berpemisah urin-kotoran yang bersih beserta keranjang panen dan tanaman subur di sisinya.
  2. `01:39.6–01:44.5`: Pada pertanyaan penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` hingga akhir kalimat sementara `@bikindihalaman.id` muncul perlahan di bawah caption; daun pisang bergoyang lembut dan kunang-kunang berpendar hingga akhir klip (tanpa *in-video end card*).
- **SFX:** *Whoosh* tarik kamera (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kandang kelinci panggung sendiri, lengkap dengan pemisah urin dan kotoran. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kandang kelinci panggung` / `sendiri, lengkap dengan pemisah urin dan kotoran.` / `Habis ini, apa lagi yang mau kamu` / `bikin di halaman?`
