# Bikin Kumbung Mini Jamur Tiram di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 10 — Editorial v9 / Visual v5)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara kumbung mini di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs **Pribs – Friendly Casual Narration** (`5g0yKK2JwTRka0IG61Hh`, `eleven_v4`, board default from `boards/budidaya-di-halaman/AUDIO.json` via `elevenlabs_api`), BGM `none`, SFX organik berbasis event dari pustaka Visual v5 board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`) + tambahan efek kabut/semprotan bebas royalti jika diperlukan.
- **Duration & word budget (estimated pre-synthesis):** **239 kata lisan**. Direncanakan pada `2,40 kata/dtk` (default belum terukur per produksi; acuan *motion preview* Pribs `~2,57 kata/dtk`): prediksi narasi mentah `~93,0–99,6 dtk`, prediksi komposisi 1x (termasuk jeda antar-adegan, tahan tag harga ≥3 dtk, dan *end card* `0,625 dtk`) **`~100–106 dtk`** — nyaman di dalam jendela kontrak `90,0–112,5 dtk` di 1x (**`~80–85 dtk`** pada ekspor 1,25x / 30 fps). Akan direkonsiliasi penuh setelah *take* tunggal disintesis.
- **Event map:** 18 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji kumbung stabil + 1 adegan timbang estimasi panen + 1 penutup lebar & *end card*).

---

## On-screen copy (di luar caption ucapan)

- **Thumbnail & End Card (`0,625 dtk` di 1x / `0,5 dtk` di 1,25x):** Panel gelap di atas tampak lebar kumbung mini jamur tiram jadi dengan rak bambu 3 tingkat penuh rumpun jamur tiram putih mekar (seluruh headline & kumbung utama berada di dalam area aman `1080 × 1080` tengah, `y 420–1500`) dengan judul 2 baris 104 px DM Sans 900:
  - Baris 1: **Bikin kumbung** (putih hangat `#FFF9E8`)
  - Baris 2: **jamur tiram** (kuning `#FFD44D`)
- **Price tag (Adegan 10 — Timbang Panen Awal Jamur Tiram):** Tag kertas 400 px tergantung tali di paku tiang timbangan gantung di samping kumbung jadi (terjangkar di *world space*):
  - Baris 1 (38 px): `10 kg × Rp23.000`
  - Chip total (54 px, latar kuning `#FFD44D`): `≈ Rp230.000`
  - Catatan (28 px, 2 baris): `estimasi harga pasar` / `Nov 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi kumbung.

---

## Scene 1 — Bangun Awal Prematur & Bakal Jamur Mengkerut Kering (`00:00–00:11`, 26 kata)

- **Shot:** `wide` sudut halaman tanah hangat kosong dengan rumah tetangga, pagar kayu, dan pohon pisang bergoyang di latar 4-lapis 2.5D; *punch-in* ke mulut baglog yang kering.
- **Sub-beats visual:**
  1. `00:00–00:03` (`Frame 0` + gerak `0,25 dtk`): Sudut halaman kosong dengan tumpukan bilah bambu dan karung baglog putih siap pakai; tangan perakit langsung merakit rangka rak bambu 3 susun di sudut halaman.
  2. `00:03–00:07`: Deretan seratus baglog putih disusun horizontal di tiga tingkat rak bambu dan cincin mulutnya dibuka tanpa dinding maupun atap.
  3. `00:07–00:11`: Cahaya bergeser ke tiga hari kemudian; hembusan angin panas berdebu dan terik matahari menyapu rak terbuka, kamera *push-in* memperlihatkan tunas bakal jamur (*pinhead*) mengkerut kecokelatan dan kering.
- **SFX:** Ketuk rakit bambu (`wood-stake`), geser plastik baglog (`tarp-rustle`), hembusan/push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu susun rak bambu di halaman, habis itu kamu isi seratus baglog, kamu sudah punya kumbung jamur. Tapi tiga hari kemudian, bakal jamurnya mengkerut kering.
- **Captions (46 px, maks 2 baris):**
  `Kalo kamu susun rak bambu di halaman,` / `habis itu kamu isi seratus baglog,` / `kamu sudah punya kumbung jamur.` / `Tapi tiga hari kemudian, bakal jamurnya mengkerut kering.`

---

## Scene 2 — Ronde 1: Angin Panas & Terik Langsung → Atap Teduh Miring & Dinding Paranet (`00:11–00:20`, 20 kata)

- **Shot:** `medium` tampak samping-serong rangka kumbung di bawah matahari terik, lalu merunduk masuk saat atap miring dan paranet terpasang.
- **Sub-beats visual:**
  1. `00:11–00:14`: Sinar matahari tajam dan garis angin hangat menerpa langsung deretan baglog hingga uap air keluar cepat dari mulut baglog.
  2. `00:14–00:17`: Tangan perakit memasang atap teduh miring berbahan anyaman/rumbia-genteng di atas rangka dan menarik dinding jaring *paranet* gelap mengelilingi sisi kumbung.
  3. `00:17–00:20`: Cahaya di dalam kumbung langsung berubah teduh sejuk; terik matahari dan angin kencang terhenti di luar sementara suhu dalam mereda.
- **SFX:** Ketuk rangka atap (`wood-stake`), tarik paranet (`fabric-net`), *whoosh* penyejuk (`cam-whoosh`).
- **Narration:**
  Angin panas dan matahari langsung bikin baglog kehilangan lembap. Kamu pasang atap teduh miring dan dinding paranet. Ruangannya langsung sejuk.
- **Captions (46 px, maks 2 baris):**
  `Angin panas dan matahari langsung` / `bikin baglog kehilangan lembap.` / `Kamu pasang atap teduh miring` / `dan dinding paranet. Ruangannya langsung sejuk.`

---

## Scene 3 — Ronde 2: Udara Siang Kering → Lantai Pasir Basah & Semprot Kabut Halus (`00:20–00:29`, 20 kata)

- **Shot:** `close cutaway` penampang lantai tanah kumbung dan bagian bawah rak baglog (atap miring dan dinding paranet tetap terlihat sebagai penanda).
- **Sub-beats visual:**
  1. `00:20–00:23`: Siang hari panas; permukaan tanah dasar kumbung retak kering dan tunas jamur di rak bawah tampak tipis lesu berhenti membesar.
  2. `00:23–00:26`: Tangan perakit menebar lapisan pasir lembap di lantai kumbung lalu menyemprotkan kabut air halus (*misting*) ke udara dan dinding—tidak menembak langsung ke mulut baglog.
  3. `00:26–00:29`: Kabut sejuk mengambang lembut di dalam kumbung, pasir menyerap air menjaga lembap, dan bakal tunas jamur menggemuk putih segar.
- **SFX:** Tebar/serok pasir (`dig-soil`), semprot kabut halus (`water-pour` / *mist*), *whoosh* geser (`cam-whoosh`).
- **Narration:**
  Pas tengah hari, udaranya tetap kurang lembap buat jamur mekar. Kamu tebar lantai pasir lalu semprot kabut halus. Tunasnya menggemuk.
- **Captions (46 px, maks 2 baris):**
  `Pas tengah hari, udaranya tetap kurang lembap` / `buat jamur mekar.` / `Kamu tebar lantai pasir lalu semprot kabut halus.` / `Tunasnya menggemuk.`

---

## Scene 4 — Ronde 3: Tampias Hujan Deras → Perpanjang Tepi Atap Miring (`00:29–00:38`, 21 kata)

- **Shot:** `medium-wide` sisi luar-dan-irisan kumbung saat hujan tropis deras mengguyur halaman (paranet dan lantai pasir tetap terlihat).
- **Sub-beats visual:**
  1. `00:29–00:32`: Langit mendung gelap dan hujan deras miring; tampias air menembus celah sisi atas paranet dan menetes langsung membasahi mulut baglog tepi.
  2. `00:32–00:35`: Tangan perakit menyambung dan memanjangkan tepi atap miring (*teritisan*) lebar di sekeliling kumbung agar curahan air jatuh jauh di luar dinding paranet.
  3. `00:35–00:38`: Hujan tetap deras di luar, air meluncur menjauh dari atap ke tanah luar, sementara barisan baglog di dalam rak tetap kering aman.
- **SFX:** Derai hujan (`rain-shower`), ketuk pasang kaso atap (`wood-stake`), kucuran talang/atap (`water-drain`).
- **Narration:**
  Begitu hujan deras turun, tampias air masuk membasahi mulut baglog. Kamu panjangkan tepi atap miring di sekeliling kumbung. Baglog tetap kering.
- **Captions (46 px, maks 2 baris):**
  `Begitu hujan deras turun, tampias air masuk` / `membasahi mulut baglog.` / `Kamu panjangkan tepi atap miring` / `di sekeliling kumbung. Baglog tetap kering.`

---

## Scene 5 — Ronde 4: Pengap Tinggi CO₂ → Jendela Ventilasi Silang Berkasa (`00:38–00:47`, 21 kata)

- **Shot:** `close cutaway` dalam kumbung memperlihatkan bentuk tangkai jamur di rak tengah dan dinding paranet kiri-kanan.
- **Sub-beats visual:**
  1. `00:38–00:41`: Seminggu jalan; kabut udara pengap (CO₂ terperangkap) memenuhi ruang tertutup, membuat jamur tumbuh bertangkai panjang kurus dengan tudung kecil kuncup.
  2. `00:41–00:44`: Tangan perakit membuat dua jendela ventilasi silang buka-tutup berlapis kasa halus di sisi berlawanan kumbung lalu menahannya terbuka.
  3. `00:44–00:47`: Arus udara segar masuk halus keluar di sisi seberang; rumpun jamur baru tumbuh berbatang padat dengan tudung tiram putih melebar penuh.
- **SFX:** Buka/pasang bingkai kayu (`wood-stake`), tarik kasa jendela (`fabric-net`), *whoosh* arus udara (`cam-whoosh`).
- **Narration:**
  Seminggu jalan, tangkai jamurnya memanjang kurus dengan tudung kecil karena pengap. Kamu buat jendela ventilasi silang berkasa. Tudungnya langsung melebar penuh.
- **Captions (46 px, maks 2 baris):**
  `Seminggu jalan, tangkai jamurnya memanjang kurus` / `dengan tudung kecil karena pengap.` / `Kamu buat jendela ventilasi silang berkasa.` / `Tudungnya langsung melebar penuh.`

---

## Scene 6 — Ronde 5: Lalat Jamur Kecil → Perangkap Plastik Kuning Berminyak (`00:47–00:56`, 21 kata)

- **Shot:** `medium` lorong dalam kumbung dengan rak jamur tiram putih mekar di kiri-kanan dan jendela ventilasi berkasa di belakang.
- **Sub-beats visual:**
  1. `00:47–00:50`: Sekawanan kecil lalat jamur (*Lycoriella*) beterbangan di udara lembap dan mulai hinggap di lipatan tudung jamur putih.
  2. `00:50–00:53`: Tanpa semprotan kimia, tangan perakit menggantung lembaran/gelas plastik kuning terang yang dioles minyak tipis di sela tiang rak.
  3. `00:53–00:56`: Warna kuning terang menarik lalat jamur menempel di perangkap berminyak, sementara tudung-tudung jamur tiram putih di rak kembali bersih utuh.
- **SFX:** Klip gantung tali/plastik (`tag-click`), gesek plastik kuning (`tarp-rustle`), *whoosh* fokus (`cam-whoosh`).
- **Narration:**
  Masalahnya, udara lembap mengundang lalat jamur kecil hinggap di tudung. Tanpa racun kimia, kamu gantung perangkap plastik kuning berminyak. Lalat tertangkap.
- **Captions (46 px, maks 2 baris):**
  `Masalahnya, udara lembap mengundang lalat jamur kecil` / `hinggap di tudung.` / `Tanpa racun kimia, kamu gantung perangkap` / `plastik kuning berminyak. Lalat tertangkap.`

---

## Scene 7 — Ronde 6: Bercak Kapang Hijau di Baglog Berdempet → Keluarkan & Renggangkan Susunan (`00:56–01:05`, 20 kata)

- **Shot:** `close cutaway` jajaran baglog pada rak bambu tingkat dua (perangkap kuning tergantung di sisi rak tetap tampak).
- **Sub-beats visual:**
  1. `00:56–00:59`: Masuk minggu ketiga; deretan baglog yang menempel rapat memerangkap hawa hangat, dan satu baglog mulai memunculkan bercak kapang hijau (*Trichoderma*) di bagian depan.
  2. `00:59–01:02`: Tangan perakit segera mencabut dan mengeluarkan baglog berbercak hijau itu menjauh dari kumbung, lalu menggeser baglog tersisa agar berjarak renggang selebar jari.
  3. `01:02–01:05`: Sirkulasi udara mengalir di sela setiap baglog; deretan baglog yang tersisa tetap putih bersih penuh miselium sehat.
- **SFX:** Cabut/geser plastik baglog (`tarp-rustle`), ketuk rak bambu (`wood-stake`), klik bersih (`tag-click`).
- **Narration:**
  Masuk minggu ketiga, satu baglog berdempet muncul bercak hijau. Kamu keluarkan baglog itu lalu renggangkan susunannya. Baglog lain aman.
- **Captions (46 px, maks 2 baris):**
  `Masuk minggu ketiga, satu baglog berdempet` / `muncul bercak hijau.` / `Kamu keluarkan baglog itu lalu renggangkan susunannya.` / `Baglog lain aman.`

---

## Scene 8 — Ronde 7: Sisa Pangkal Membusuk → Cabut Seluruh Rumpun Sampai Pangkalnya (`01:05–01:14`, 22 kata)

- **Shot:** `medium` close-up kerja tangan di depan mulut baglog rak tengah (baglog renggang dan perangkap kuning di belakang tetap tampak).
- **Sub-beats visual:**
  1. `01:05–01:08`: Giliran panen pertama; sisa potongan pangkal batang jamur yang tertinggal di mulut baglog menghitam lembek, mengeluarkan garis bau busuk yang mengganggu pertumbuhan baru.
  2. `01:08–01:11`: Tangan perakit menggenggam pangkal rumpun jamur tiram segar, memutar halus dan mencabut seluruh rumpun bersih tuntas sampai akarnya tanpa menyisakan potongan di mulut baglog.
  3. `01:11–01:14`: Mulut baglog bersih putih; beberapa hari kemudian gelombang tunas baru menyembul serentak dan tumbuh merata di sepanjang rak.
- **SFX:** Petik/cabut rumpun bersih (`pellet-scatter` lembut / *snap*), *whoosh* transisi waktu (`cam-whoosh`), pop tunas mekar (`tag-pop` sangat lembut).
- **Narration:**
  Giliran panen pertama, potongan pangkal yang tertinggal malah membusuk dan bau. Kamu cabut seluruh rumpun sampai pangkalnya. Gelombang tunas berikutnya tumbuh merata.
- **Captions (46 px, maks 2 baris):**
  `Giliran panen pertama, potongan pangkal` / `yang tertinggal malah membusuk dan bau.` / `Kamu cabut seluruh rumpun sampai pangkalnya.` / `Gelombang tunas berikutnya tumbuh merata.`

---

## Scene 9 — Kumbung Stabil Menghadapi Panas & Hujan (`01:14–01:22`, 18 kata)

- **Shot:** `wide` irisan penuh kumbung mini jadi di sudut halaman menampilkan transisi sinar terik ke hujan ringan dengan seluruh 7 fitur bekerja harmonis.
- **Sub-beats visual:**
  1. `01:14–01:18`: Tampak penuh kumbung jadi: atap teduh miring bertepi lebar menahan panas dan menepis hujan, dinding paranet & jendela ventilasi silang mengalirkan udara segar, lantai pasir lembap berkabut lembut.
  2. `01:18–01:22`: Kamera menyapu lembut melintasi tiga susun rak bambu berjarak renggang dengan perangkap kuning tergantung dan rumpun jamur tiram putih mekar tebal bergelombang.
- **SFX:** Suasana halaman sejuk (`yard-ambience`), semprotan kabut halus singkat (`water-pour` pelan), *whoosh* sweep (`cam-whoosh`).
- **Narration:**
  Sekarang, mau panas terik atau hujan deras, kumbung tetap lembap, udara lancar, bebas lalat, dan jamur mekar bergelombang.
- **Captions (46 px, maks 2 baris):**
  `Sekarang, mau panas terik atau hujan deras,` / `kumbung tetap lembap, udara lancar,` / `bebas lalat, dan jamur mekar bergelombang.`

---

## Scene 10 — Monetisasi: Timbang Panen Awal Jamur Tiram (`01:22–01:35`, 28 kata)

- **Shot:** `medium` di sisi kumbung jadi (rak jamur tiram tetap terlihat sebagai penanda di kiri/belakang); tiang timbangan gantung dan keranjang anyaman besar penuh jamur tiram putih mengisi ≥40% lebar frame.
- **Sub-beats visual:**
  1. `01:22–01:25`: Tangan perakit mengangkat keranjang anyaman bambu penuh rumpun jamur tiram putih segar dan menggantungkannya ke pengait timbangan gantung; jarum timbangan turun stabil di angka `10 kg`.
  2. `01:25–01:29`: Tepat pada kata `"sepuluh"`, tag kertas harga 400 px jatuh bergantung tali pada paku palang timbangan (`world-anchored`, ayunan reda `0,5 dtk`) menampilkan `10 kg × Rp23.000` saat harga pasar disebut.
  3. `01:29–01:35`: Chip kuning `≈ Rp230.000` muncul (*pop* `0,15 dtk`) tepat pada `"dua ratus tiga puluh ribu"` bersama catatan dua baris `estimasi harga pasar` / `Nov 2026`, ditahan mantap `≥3,0 dtk` di 1x.
- **SFX:** Gemerincing rantai timbangan (`scale-chain`), klik jatuh tag harga (`tag-click`), pop angka/total (`tag-pop`).
- **Narration:**
  Panen awal dari seratus baglog ini kamu timbang. Kira-kira sepuluh kilo. Di pasar sekitar dua puluh tiga ribu per kilo, jadi kurang lebih dua ratus tiga puluh ribu.
- **Captions (46 px, maks 2 baris):**
  `Panen awal dari seratus baglog ini kamu timbang.` / `Kira-kira sepuluh kilo.` / `Di pasar sekitar dua puluh tiga ribu per kilo,` / `jadi kurang lebih dua ratus tiga puluh ribu.`

---

## Scene 11 — Penutup Lebar & End Card Thumbnail (`01:35–01:45`, 22 kata + `0,625 dtk` end card)

- **Shot:** `wide` tarik mundur lembut (*living drift pull-out*) memperlihatkan keseluruhan kumbung mini jamur tiram di sudut halaman senja hangat bersama keranjang panen dan tanaman samping yang subur, lalu *hard cut* ke *end card* `0,625 dtk` (1x).
- **Sub-beats visual:**
  1. `01:35–01:40`: Tampak lebar halaman sore keemasan; jendela rumah tetangga mulai menyala hangat, pohon pisang melambai pelan, dan kumbung mini jamur tiram berdiri lengkap memamerkan tiga susun rak putih penuh jamur mekar.
  2. `01:40–01:44.4`: Pada kalimat tanya penutup, tiga kata berurutan **bikin di halaman** tetap tersorot kuning `#FFD44D` sampai akhir baris dan handle `@bikindihalaman.id` muncul halus di bawah caption.
  3. `01:44.4–01:45.0` (`0,625 dtk` 1x / `0,5 dtk` 1,25x): *Hard cut* bersih (caption padam) ke *end card* yang identik piksel demi piksel dengan `exports/thumbnail.png` (**Bikin kumbung jamur / di sudut halaman**).
- **SFX:** Suasana senja halaman (`yard-ambience`), *whoosh* tarik mundur lembut (`cam-whoosh`).
- **Narration:**
  Selamat, kamu sudah punya kumbung jamur tiram sendiri yang panen bergelombang. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (46 px, maks 2 baris):**
  `Selamat, kamu sudah punya kumbung jamur tiram sendiri` / `yang panen bergelombang.` / `Habis ini, apa lagi yang mau kamu` **`bikin di halaman?`** *(tetap kuning + `@bikindihalaman.id`)*
