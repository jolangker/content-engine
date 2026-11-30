# Bikin Menara Hidroponik Selada Pipa 4 Inci di Halaman

- **Script version:** v2 (revisi user `2026-11-29`: hapus adegan monetisasi/harga, tambah Ronde 8 saringan jaring halus pompa celup + perpanjang sistem stabil & panen segar)
- **Board:** `budidaya-di-halaman` (Revision 11 — Editorial v10 / Visual v5, dengan `user` override pada `income-scene` di `CONTRACT.json`)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara menara hidroponik selada di satu sudut halaman rumah yang sama.
- **Affiliate boundaries:** Mode afiliasi Shopee *product-first* aktif di `EPISODE.md`; **narasi dan visual 100% editorial** (tanpa nama merek/toko, tanpa harga beli produk, dan tanpa CTA tautan di dalam video). Seluruh komponen produk digambarkan akurat sesuai bentuk fisik (`visual_notes`).
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka Visual v5 board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (estimated pre-synthesis):** **243 kata lisan**. Pada laju perencanaan `2,40 kata/dtk` (`script-craft.md`): prediksi narasi mentah `~101,3 dtk`, prediksi komposisi 1x **`~105,5 dtk`**; pada laju empiris Pribs sebelumnya (`~2,62 kata/dtk`), prediksi 1x **`~97,5–99,0 dtk`** — keduanya berada di tengah jendela kontrak `90,0–112,5 dtk` di 1x (**`~78,0–84,4 dtk`** pada ekspor 1,25x / 30 fps). Akan direkonsiliasi dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 19 kejadian utama (1 hook bangun awal + 8 ronde masalah–perbaikan [16 kejadian] + 1 uji sistem stabil & petik panen segar + 1 penutup lebar & *end card*).

---

## On-screen copy (di luar caption ucapan)

- **Cover Frame 0 (`76 px` DM Sans 900, di atas panel gelap lembut di atas aksi awal):**
  - Baris 1: **Menara selada** (`Menara` putih hangat `#FFF9E8`, **selada** kuning `#FFD44D`)
  - Baris 2: **di sudut halaman** (putih hangat `#FFF9E8`)
- **Thumbnail & End Card (`0,625 dtk` di 1x / `0,5 dtk` di 1,25x):** Panel gelap di atas tampak lebar menara hidroponik pipa putih 4 inci penuh 36 selada keriting hijau-merah di atas ember putih 8 liter (dalam area aman 1080 × 1080 tengah, `y 420–1500`) dengan judul 2 baris `104 px` DM Sans 900:
  - Baris 1: **Menara selada** (`Menara` putih hangat `#FFF9E8`, **selada** kuning `#FFD44D`)
  - Baris 2: **di sudut halaman** (putih hangat `#FFF9E8`)
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi menara selada.

---

## Scene 1 — Bangun Awal Prematur & Air Rembes dari Lubang (`00:00–00:11.5`, 29 kata)

- **Shot:** `wide` sudut halaman tanah hangat kosong dengan rumah tetangga, pagar kayu, dan pohon pisang bergoyang di latar 4-lapis 2.5D; *push-in* cepat ke dinding menara saat pompa menyala.
- **Sub-beats visual:**
  1. `00:00–00:03.5` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong berisi ember putih *food-grade* 8 liter berpompa celup 5 W, pipa PVC putih 4 inci setinggi 100 cm dengan 36 lubang tanam miring, dan baki netpot hitam bersumbu flanel berisi bibit selada keriting hijau-merah di dadu *rockwool*; tangan perakit menegakkan pipa ke atas tutup ember.
  2. `00:03.5–00:08.0`: Tangan menyelipkan netpot hitam berbibit selada ke lubang-lubang miring zig-zag di sekeliling pipa putih hingga terisi penuh.
  3. `00:08.0–00:11.5`: Kabel tipis pompa dihubungkan dan pompa celup menyala; kamera *push-in* memperlihatkan air langsung merembes menetes deras keluar dari tepi lubang tanam samping dan membasahi tanah di sekitar ember.
- **SFX:** Klik dudukan pipa ke ember (`pvc-snap`), klik selip netpot (`tag-click`), kucuran pompa menyala & tetes rembes (`water-pour`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu tegakkan pipa empat inci di atas ember, setelah itu kamu isi netpot bibit selada, kamu sudah punya menara hidroponik. Tapi begitu pompa nyala, airnya rembes keluar lubang.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu tegakkan pipa empat inci di atas ember,` / `setelah itu kamu isi netpot bibit selada,` / `kamu sudah punya menara hidroponik.` / `Tapi begitu pompa nyala, airnya rembes keluar lubang.`

---

## Scene 2 — Ronde 1: Air Bocor di Tepi Lubang → Bibir Pipa Penahan Anti-Rembes (`00:11.5–00:20.0`, 21 kata)

- **Shot:** `close cutaway` irisan memanjang dinding pipa PVC putih 4 inci di salah satu kantong lubang tanam miring.
- **Sub-beats visual:**
  1. `00:11.5–00:14.5`: Irisan dekat memperlihatkan air yang mengalir menempel di dinding dalam pipa langsung meluber keluar melewati tepi lubang tanam yang rata.
  2. `00:14.5–00:17.5`: Tangan perakit memasang cincin bibir penahan pendek (potongan pipa putih 1,5 inci setinggi 2 cm miring ke dalam) di mulut tiap lubang tanam sebelum netpot hitam dipasang kembali.
  3. `00:17.5–00:20.0`: Pompa diuji lagi; aliran air tertahan bibir dalam dan jatuh bersih kembali ke ember 8 liter di bawah, sementara dinding luar pipa tampak kering total.
- **SFX:** Tetes bocor (`water-drain`), klik pasang bibir pipa penahan (`pvc-snap`), aliran balik bersih (`water-pour`), *whoosh* tarik kamera (`cam-whoosh`).
- **Narration:**
  Air turun di dinding pipa lalu bocor lewat tepi lubang. Kamu pasang bibir pipa penahan di tiap lubang. Luar pipa kering.
- **Captions (`46 px`, maks 2 baris):**
  `Air turun di dinding pipa lalu bocor` / `lewat tepi lubang.` / `Kamu pasang bibir pipa penahan di tiap lubang.` / `Luar pipa kering.`

---

## Scene 3 — Ronde 2: Pancuran Lurus di Tengah → Cincin Semprot Radial Puncak Pipa (`00:20.0–00:28.5`, 21 kata)

- **Shot:** `medium` potongan irisan bagian puncak dan tengah pipa 4 inci (menampakkan selang naik pompa dan deretan sumbu kain flanel di kedua sisi).
- **Sub-beats visual:**
  1. `00:20.0–00:23.0`: Irisan memperlihatkan air dari pompa 5 W menyembur naik lalu jatuh lurus dalam satu kolom sempit di pusat pipa, melewati sumbu flanel netpot samping yang masih kering pucat.
  2. `00:23.0–00:26.0`: Tangan perakit memasang cincin semprot berlubang-lubang melingkar tepat di bibir dalam puncak pipa 4 inci.
  3. `00:26.0–00:28.5`: Pancuran air menyebar radial ke arah tengah seperti payung tirai air, membasahi seluruh sumbu kain flanel dan netpot dari tingkat atas sampai bawah secara merata.
- **SFX:** *Whoosh* fokus ke puncak (`cam-whoosh`), klik pasang cincin semprot (`pvc-snap`), gemericik semprotan merata (`water-splash`).
- **Narration:**
  Masalahnya, aliran pompa jatuh di tengah bikin netpot samping kering. Kamu pasang cincin semprot di puncak pipa. Semua netpot basah rata.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya, aliran pompa jatuh di tengah` / `bikin netpot samping kering.` / `Kamu pasang cincin semprot di puncak pipa.` / `Semua netpot basah rata.`

---

## Scene 4 — Ronde 3: Daun Pucat Air Biasa → Larutan Nutrisi AB Mix (`00:28.5–00:37.0`, 20 kata)

- **Shot:** `close cutaway` bagian dasar ember putih *food-grade* 8 liter dan tingkat bawah daun selada pada minggu pertama.
- **Sub-beats visual:**
  1. `00:28.5–00:31.5`: Seminggu berjalan; daun-daun selada muda tampak pucat kekuningan dan kerdil sementara air di dalam ember 8 liter bening kosong tanpa unsur hara.
  2. `00:31.5–00:34.5`: Tangan perakit membuka sisi tutup ember, menuangkan takaran stok A dan stok B nutrisi AB Mix sayur daun lalu mengaduk serta mengecek kepekatan dengan TDS meter (`~700 ppm`).
  3. `00:34.5–00:37.0`: Aliran air bernutrisi naik membasahi akar di sumbu flanel; daun selada hijau dan merah langsung tumbuh segar menghijau cerah.
- **SFX:** Tuang pekatan nutrisi & aduk air ember (`water-pour`), klik cek TDS (`tag-click`), gelembung sirkulasi lembut (`water-bubbles`).
- **Narration:**
  Seminggu jalan, daun selada pucat karena cuma dapat air biasa. Kamu larutkan nutrisi AB Mix ke ember. Daunnya kembali hijau.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, daun selada pucat` / `karena cuma dapat air biasa.` / `Kamu larutkan nutrisi AB Mix ke ember.` / `Daunnya kembali hijau.`

---

## Scene 5 — Ronde 4: Hujan Masuk Ujung Pipa Encerkan Nutrisi → Tutup Pipa 4 Inci (`00:37.0–00:45.5`, 21 kata)

- **Shot:** `medium-wide` bagian puncak menara pipa 4 inci saat awan mendung gelap menurunkan hujan deras di halaman.
- **Sub-beats visual:**
  1. `00:37.0–00:40.0`: Hujan deras mengguyur; air hujan masuk bebas ke mulut puncak pipa yang masih menganga terbuka, meluberkan dan mengencerkan larutan nutrisi di ember (indikator pekatan nutrisi turun pucat).
  2. `00:40.0–00:43.0`: Tangan perakit memasang rapat tutup pipa PVC 4 inci berwarna abu-abu di puncak menara (sekaligus menutup cahaya agar lumut tak tumbuh).
  3. `00:43.0–00:45.5`: Butiran hujan deras memantul jatuh di luar tutup pipa abu-abu sementara larutan nutrisi di dalam ember 8 liter tetap pekat bersih.
- **SFX:** Derai hujan halaman (`rain-shower`), klik mantap tutup pipa 4 inci (`pvc-snap`), *whoosh* geser kamera (`cam-whoosh`).
- **Narration:**
  Begitu hujan deras turun, air masuk dari atas bikin nutrisi encer. Kamu pasang tutup pipa empat inci di puncaknya. Nutrisinya aman.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air masuk` / `dari atas bikin nutrisi encer.` / `Kamu pasang tutup pipa empat inci` / `di puncaknya. Nutrisinya aman.`

---

## Scene 6 — Ronde 5: Sisi Belakang Kurus Kurang Matahari → Putar Pipa Berkala (`00:45.5–00:54.0`, 21 kata)

- **Shot:** `medium` tampak samping penuh menara pipa 4 inci dengan sinar matahari pagi miring dari satu sisi halaman.
- **Sub-beats visual:**
  1. `00:45.5–00:48.5`: Masuk minggu kedua; sisi menara yang menghadap matahari tumbuh bulat rimbun, sedangkan sisi belakang yang selalu teduh tumbuh kurus memanjang pucat (*etiolasi*).
  2. `00:48.5–00:51.5`: Kedua tangan perakit memegang batang pipa 4 inci dan memutarnya seperempat putaran (`90°`) secara halus di atas dudukan tutup ember (panah rotasi skematis tipis menandai putaran tiap dua hari).
  3. `00:51.5–00:54.0`: *Time-lapse* singkat menunjukkan seluruh sisi menara menerima sinar matahari bergantian hingga selada keriting hijau dan merah tumbuh padat merata mengelilingi pipa.
- **SFX:** Gesek halus putaran pipa (`pvc-snap`), *whoosh* rotasi & *time-lapse* (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Masuk minggu kedua, sisi belakang kurus memanjang karena kurang matahari. Kamu putar pipanya seperempat putaran tiap dua hari. Semua sisi rimbun.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk minggu kedua, sisi belakang` / `kurus memanjang karena kurang matahari.` / `Kamu putar pipanya seperempat putaran` / `tiap dua hari. Semua sisi rimbun.`

---

## Scene 7 — Ronde 6: Ember 8 Liter Hangat Saat Siang Terik → Naungan Paranet (`00:54.0–01:02.0`, 20 kata)

- **Shot:** `wide` sudut halaman saat matahari tengah hari terik (*heat shimmer* lembut di langit dan uap hangat halus di ember putih 8 liter).
- **Sub-beats visual:**
  1. `00:54.0–00:57.0`: Matahari siang menyengat tepat di atas menara; dinding ember putih 8 liter menghangat (gelombang panas halus di air nutrisi) dan pucuk-pucuk daun selada mulai terkulai layu.
  2. `00:57.0–01:00.0`: Tangan perakit memasang rangka tiang sederhana dan membentangkan jaring paranet 50% di atas menara hidroponik.
  3. `01:00.0–01:02.0`: Bayangan teduh belang lembut turun menyelimuti menara dan ember 8 liter; air nutrisi kembali sejuk dan daun-daun selada keriting bangkit segar mengembang.
- **SFX:** Ketuk tiang penyangga (`wood-stake`), bentang jaring paranet (`fabric-net`), *whoosh* tarik kamera (`cam-whoosh`).
- **Narration:**
  Pas tengah hari, air ember delapan liter menghangat bikin daun layu. Kamu bentangkan paranet di atas menara. Daunnya segar lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, air ember delapan liter` / `menghangat bikin daun layu.` / `Kamu bentangkan paranet di atas menara.` / `Daunnya segar lagi.`

---

## Scene 8 — Ronde 7: Ulat Daun di Helaian Selada → Bersihkan & Semprot Larutan Daun Mimba (`01:02.0–01:10.0`, 20 kata)

- **Shot:** `close cutaway` hamparan dekat beberapa netpot selada keriting hijau dan merah pada sore hari minggu keempat.
- **Sub-beats visual:**
  1. `01:02.0–01:05.0`: Minggu keempat; beberapa ulat daun hijau kecil tampak menggerogoti pinggiran helaian selada keriting hingga berlubang.
  2. `01:05.0–01:08.0`: Tangan perakit memungut ulat secara manual lalu menyemprotkan kabut halus larutan pestisida nabati ekstrak daun mimba ke bawah helai daun saat cahaya sore mulai hangat.
  3. `01:08.0–01:10.0`: Ulat tak kembali; seluruh keriting daun selada hijau dan merah tumbuh mekar bersih utuh tanpa residu kimia keras.
- **SFX:** *Whoosh* zoom ke daun (`cam-whoosh`), semprotan kabut halus (`water-splash`), suasana sore tenang (`yard-ambience`).
- **Narration:**
  Minggu keempat, ulat daun mulai menggerogoti helaian selada. Kamu bersihkan lalu semprot larutan daun mimba pas sore. Seladanya mulus utuh.
- **Captions (`46 px`, maks 2 baris):**
  `Minggu keempat, ulat daun mulai` / `menggerogoti helaian selada.` / `Kamu bersihkan lalu semprot larutan` / `daun mimba pas sore. Seladanya mulus utuh.`

---

## Scene 9 — Ronde 8: Serpihan Akar Sumbat Pompa → Kantong Jaring Halus Pompa (`01:10.0–01:18.5`, 20 kata)

- **Shot:** `medium` irisan ember putih 8 liter dan batang menara hidroponik menjelang masa panen.
- **Sub-beats visual:**
  1. `01:10.0–01:12.8`: Menjelang panen; serpihan akar putih dan remahan *rockwool* yang terbawa ke dasar ember 8 liter tersedot menempel di kisi isap pompa celup 5 W sehingga pancuran cincin semprot di puncak pipa melemah menetes pelan.
  2. `01:12.8–01:15.6`: Tangan perakit mengangkat pompa dari ember, membungkusnya rapat dengan kantong jaring kasa halus yang diikat rapi di leher selang naik, lalu meletakkannya kembali ke dasar ember.
  3. `01:15.6–01:18.5`: Kamera *pan* naik halus; serpihan akar tertahan di luar jaring sementara pancuran radial di puncak pipa kembali menyembur deras membasahi seluruh 36 netpot.
- **SFX:** Gelembung tersendat (`water-bubbles`), gesek bungkus jaring halus (`fabric-net`), klik duduk pompa (`pvc-snap`), semburan deras kembali (`water-splash`), *whoosh* pan naik (`cam-whoosh`).
- **Narration:**
  Jelang panen, serpihan akar tersedot pompa bikin aliran atas melemah. Kamu bungkus pompanya dengan kantong jaring halus. Semprotan kembali deras.
- **Captions (`46 px`, maks 2 baris):**
  `Jelang panen, serpihan akar tersedot pompa` / `bikin aliran atas melemah.` / `Kamu bungkus pompanya dengan kantong jaring halus.` / `Semprotan kembali deras.`

---

## Scene 10 — Sistem Stabil & Petik Panen Selada Segar (`01:18.5–01:31.5`, 29 kata)

- **Shot:** `medium-wide` sudut halaman menampilkan menara hidroponik pipa 4 inci lengkap dengan ke-8 perbaikannya dari hujan singkat ke cerah hangat, dilanjutkan panen petik segar ke keranjang dan mangkuk dapur (tanpa *price tag* / monetisasi).
- **Sub-beats visual:**
  1. `01:18.5–01:21.8`: Hujan ringan memantul dari tutup pipa abu-abu 4 inci di bawah paranet teduh; bibir penahan di 36 lubang menjaga dinding pipa dan tanah sekitar tetap kering.
  2. `01:21.8–01:25.2`: Awan cerah membuka; irisan semi-transparan singkat menampilkan pompa berbungkus jaring halus di ember 8 liter memompa larutan AB Mix ke cincin semprot radial atas sementara 36 selada hijau-merah rimbun mengelilingi menara.
  3. `01:25.2–01:28.5`: Lima minggu berjalan (`35 HST`); kamera *push-in* lembut saat kedua tangan memetik rumpun selada keriting hijau dan merah renyah dari netpot ke keranjang panen anyaman di samping menara.
  4. `01:28.5–01:31.5`: Keranjang anyaman penuh selada segar dan mangkuk salad keramik di bangku kayu samping tersorot hangat — siap langsung masuk dapur.
- **SFX:** Rintik hujan singkat (`rain-shower`), aliran sirkulasi lembut (`water-bubbles`), petik daun selada renyah (`fabric-net`), suasana halaman cerah (`yard-ambience`).
- **Narration:**
  Sekarang, panas atau hujan, air berputar tanpa rembes, nutrisi tertutup rapat, dan semua selada rimbun mengelilingi menara. Lima minggu jalan, tiga puluh enam selada renyah siap dipetik segar.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, panas atau hujan, air berputar` / `tanpa rembes, nutrisi tertutup rapat,` / `dan semua selada rimbun mengelilingi menara.` / `Lima minggu jalan, tiga puluh enam` / `selada renyah siap dipetik segar.`

---

## Scene 11 — Penutup Lebar & End Card (`01:31.5–01:41.5`, 21 kata + `0,625 dtk` *end card*)

- **Shot:** `wide` tarik mundur sore keemasan (*golden dusk*) menampilkan sudut halaman hidup dengan menara hidroponik pipa putih 4 inci penuh 36 selada hijau-merah, ember putih 8 liter, tutup abu-abu, naungan paranet, keranjang panen, kunang-kunang sore, dan lampu jendela rumah hangat; ditutup *hard cut* ke *end card* identik thumbnail.
- **Sub-beats visual:**
  1. `01:31.5–01:36.5`: Kamera *pull-out* lembut memperlihatkan siluet utuh menara hidroponik selada bersama seluruh komponen perbaikannya di sudut halaman sore.
  2. `01:36.5–01:40.9`: Pada kalimat tanya penutup, tiga kata berurutan **`bikin di halaman`** tetap menyala kuning `#FFD44D` sampai akhir kalimat sementara handle `@bikindihalaman.id` *fade in* kecil di bawah caption.
  3. `01:40.9–01:41.5` (`0,625 s` di 1x / `0,5 s` di 1,25x): *Hard cut* ke *end card* identik dengan thumbnail PNG (caption bersih, panel gelap atas di area aman 1080 × 1080 dengan judul **Menara selada** / **di sudut halaman**).
- **SFX:** Suasana sore halaman lembut (`yard-ambience`), *whoosh* tarik kamera (`cam-whoosh`), hening bersih pada *end card*.
- **Narration:**
  Selamat, kamu sudah punya menara selada hidroponik sendiri di sudut halaman. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya menara selada` / `hidroponik sendiri di sudut halaman.` / `Habis ini, apa lagi yang mau kamu bikin di halaman?`
