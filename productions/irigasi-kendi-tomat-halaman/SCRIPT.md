# Bikin Kebun Tomat Irigasi Kendi di Halaman

- **Script version:** v1
- **Board:** `budidaya-di-halaman` (Revision 12 — Editorial v10 / Visual v6)
- **Pillar:** *Related backyard builds* (overseas *Olla* clay-pot subsurface irrigation adapted with local Indonesian terracotta *kendi gerabah*)
- **Language & POV:** Bahasa Indonesia percakapan; `"kamu"` merujuk tunggal pada perakit/pemelihara bedengan tomat irigasi kendi di satu sudut halaman rumah yang sama.
- **Voice & Audio:** ElevenLabs `eleven_v4` via `narration.py` (board default **Pribs – Friendly Casual Narration**, `5g0yKK2JwTRka0IG61Hh` dari `boards/budidaya-di-halaman/AUDIO.json`), BGM `none`, SFX organik berdasar event dari pustaka board (`boards/budidaya-di-halaman/assets/sfx/manifest.json`).
- **Duration & word budget (pre-synthesis):** **265 kata lisan** (`29 + 24 + 25 + 25 + 26 + 26 + 23 + 24 + 17 + 23 + 23`). Estimasi 1x **`~99 dtk narasi / ~105 dtk film`** (di tengah jendela kontrak `90,0–112,5 dtk` di 1x; **`~84 dtk`** pada ekspor `1,25x` / 30 fps). Akan direkonsiliasi persis dengan waktu terukur sesudah *take* tunggal disintesis.
- **Event map:** 17 kejadian utama (1 hook bangun awal + 7 ronde masalah–perbaikan [14 kejadian] + 1 uji sistem stabil + 1 adegan panen, timbang & estimasi nilai + penutup lebar senja). Tanpa *in-video thumbnail end card*; `exports/thumbnail.png` (T1 Before/After Diagonal Split) diserahkan terpisah.

---

## On-screen copy (di luar caption ucapan)

- **Cover pembuka (Frame 0–3,2 dtk pada Adegan 1, `78 px` Bricolage Grotesque 800 di atas *scrim* atas lembut):**
  - Baris 1: **Irigasi kendi** (putih hangat `#FFF9E8`)
  - Baris 2: **di halaman sendiri** (kuning `#FFD44D`)
- **Thumbnail terpisah (`exports/thumbnail.png`, T1 Before/After Diagonal Split, tanpa *end card* di dalam video):**
  - Belahan kiri (`AWAL`): sudut halaman tanah kosong kering dengan sekop dan kendi gerabah belum ditanam.
  - Belahan kanan (`HASIL`): potongan 2.5D bedengan tomat rimbun dengan 2 kendi tanah liat tertanam bertutup piringan, halo kelembapan di sekitar akar, mulsa jerami, parit drainase, ajir bambu, dan buah tomat merah ranum di bawah cahaya berbintik, dihubungkan panah lengkung kuning `#FFD44D`.
  - Judul 2 baris `Bricolage Grotesque 800` dalam area aman `1:1` (`y 420–1500`):
    - Baris 1 (`100 px`, `#FFF9E8`): **TANAM KENDI**
    - Baris 2 (`88 px`, badge kuning miring `-1.4°` `#FFD44D`): **PANEN 10 KG TOMAT!**
- **Price tag (Adegan 10 — Timbang Panen 10 kg):** Tag kertas `400 px` tergantung tali pada paku palang timbangan gantung di samping bedengan tomat jadi (terjangkar di *world space*):
  - Baris 1 (`38 px`): `10 kg × Rp9.800`
  - Chip total (`54 px`, latar kuning `#FFD44D`): `≈ Rp98.000`
  - Catatan (`28 px`, 2 baris): `estimasi harga pasar Jatim` / `Des 2026`
- **Closing signature (akhir Adegan 11):** Tiga kata berurutan **bikin di halaman** tetap tersorot kuning (`#FFD44D`) sampai akhir kalimat; `@bikindihalaman.id` muncul halus (*fade in*) kecil di bawah caption tanpa menutupi bedengan jadi.

---

## Scene 1 — Bangun Awal Prematur & Daun Tetap Layu (`00:00.0–00:11.0`, 29 kata)

- **Shot:** `wide` sudut halaman tanah kosong berlatar 5-lapis 2.5D (rumah tetangga, pagar kayu, pohon pisang bergoyang); *push-in* lembut ke bibit tomat yang terkulai dua hari kemudian.
- **Sub-beats visual:**
  1. `00:00.0–00:03.8` (`Frame 0` + gerak `0,25 dtk`): Sudut bedengan tanah kosong dengan sekop dan kendi berglasir mengilap; perakit 2-bone IK langsung menggali lubang dan membenamkan kendi sebatas leher.
  2. `00:03.8–00:07.8`: Perakit menuang air penuh ke dalam kendi dan menanam bibit tomat muda di sekelilingnya.
  3. `00:07.8–00:11.0`: Transisi cahaya dua hari kemudian; air di dalam kendi masih penuh, tetapi daun tomat di sampingnya terkulai layu.
- **SFX:** Gali tanah (`dig-thud` ×2), tuang air (`water-pour`), *whoosh* push-in (`cam-whoosh`), suasana pagi halaman (`yard-ambience`).
- **Narration:**
  Kalo kamu tanam kendi di bedengan halaman, kemudian kamu isi air dan tanam tomat di sekitarnya, kamu sudah punya kebun irigasi kendi. Tapi dua hari kemudian, daun tomatnya tetap layu.
- **Captions (`46 px`, maks 2 baris):**
  `Kalo kamu tanam kendi di bedengan halaman,` / `kemudian kamu isi air dan tanam tomat di sekitarnya,` / `kamu sudah punya kebun irigasi kendi.` / `Tapi dua hari kemudian, daun tomatnya tetap layu.`

---

## Scene 2 — Ronde 1: Kendi Berglasir Menutup Pori → Ganti Kendi Gerabah Polos (`00:11.0–00:20.0`, 24 kata)

- **Shot:** `macro cutaway` irisan 3-lapis bawah tanah membelah dinding kendi dan tanah kering di sekitarnya.
- **Sub-beats visual:**
  1. `00:11.0–00:14.0`: Penampang dekat memperlihatkan lapisan glasir mengilap di dinding kendi yang menahan air tetap terperangkap di dalam, sementara tanah luar pucat kering.
  2. `00:14.0–00:17.2`: Perakit mengangkat kendi berglasir dan menggantinya dengan **kendi gerabah polos tanpa glasir** berpori hangat.
  3. `00:17.2–00:20.0`: Halo tanah lembap cokelat gelap langsung merembes keluar dari dinding gerabah menuju akar, dan daun tomat langsung menegak segar.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), cabut/pasang kendi (`dig-thud`), rembesan air (`water-pour`), klik segar (`tag-click`).
- **Narration:**
  Kendi berglasir menutup pori, jadi airnya terjebak di dalam. Kamu ganti kendi gerabah polos tanpa glasir. Tanah kering langsung menyedot airnya, daun kembali segar.
- **Captions (`46 px`, maks 2 baris):**
  `Kendi berglasir menutup pori, jadi airnya terjebak di dalam.` / `Kamu ganti kendi gerabah polos tanpa glasir.` / `Tanah kering langsung menyedot airnya, daun kembali segar.`

---

## Scene 3 — Ronde 2: Mulut Terbuka Menguap & Nyamuk → Pasang Tutup Piringan Gerabah (`00:20.0–00:29.5`, 25 kata)

- **Shot:** `medium close-up` fokus leher kendi yang menyembul di atas permukaan bedengan.
- **Sub-beats visual:**
  1. `00:20.0–00:23.5`: Sinar matahari memicu garis uap naik dari mulut kendi terbuka; permukaan air turun cepat dan nyamuk berdengung di atas leher kendi dengan jentik di dalam air.
  2. `00:23.5–00:26.5`: Tangan perakit meletakkan **piringan tutup gerabah** yang pas menutup rapat mulut kendi (damped spring settle).
  3. `00:26.5–00:29.5`: Uap berhenti, nyamuk memantul pergi, dan permukaan air di dalam kendi bertahan stabil.
- **SFX:** Geser kamera (`cam-whoosh`), klik tutup gerabah (`pvc-snap`), klik aman (`tag-click`).
- **Narration:**
  Seminggu jalan, air kendi cepat surut dan muncul jentik nyamuk. Kamu tutup mulutnya pakai piringan gerabah yang pas. Penguapan berkurang dan nyamuk nggak masuk lagi.
- **Captions (`46 px`, maks 2 baris):**
  `Seminggu jalan, air kendi cepat surut dan muncul jentik nyamuk.` / `Kamu tutup mulutnya pakai piringan gerabah yang pas.` / `Penguapan berkurang dan nyamuk nggak masuk lagi.`

---

## Scene 4 — Ronde 3: Bibit Pinggir Kerdil → Geser Masuk ke Zona Lembap (`00:29.5–00:39.0`, 25 kata)

- **Shot:** `lateral cutaway` potongan memanjang memperlihatkan perbandingan bibit dekat kendi vs bibit di tepi bedengan.
- **Sub-beats visual:**
  1. `00:29.5–00:33.0`: Minggu kedua, halo lembap hanya menjangkau ~15–20 cm dari dinding kendi; bibit di sisi jauh tampak kerdil di tanah pucat kering.
  2. `00:33.0–00:36.0`: Perakit mencungkil bibit pinggir dengan sekop kecil dan memindahkannya lebih dekat ke lingkaran lembap sekitar kendi.
  3. `00:36.0–00:39.0`: Serabut akar putih tumbuh melengkung memeluk dinding gerabah basah, dan daunnya melebar sejajar.
- **SFX:** *Whoosh* lateral (`cam-whoosh`), sekop tanah (`dig-thud` ×2), klik tumbuh (`tag-click`).
- **Narration:**
  Masuk minggu kedua, bibit di pinggir tetap kerdil karena rembesan cuma sejengkal. Kamu geser bibitnya mendekat ke dinding kendi. Akarnya langsung memeluk gerabah lembap itu.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk minggu kedua, bibit di pinggir tetap kerdil` / `karena rembesan cuma sejengkal.` / `Kamu geser bibitnya mendekat ke dinding kendi.` / `Akarnya langsung memeluk gerabah lembap itu.`

---

## Scene 5 — Ronde 4: Permukaan Tanah Retak Terik → Tebar Mulsa Jerami Kering (`00:39.0–00:48.5`, 26 kata)

- **Shot:** `medium wide` bedengan di bawah terik siang OKLCH (langit cerah hangat, kilau panas di atas tanah).
- **Sub-beats visual:**
  1. `00:39.0–00:42.5`: Cahaya terik siang membuat kerak permukaan tanah retak dan kering cepat, menarik air dari dalam kendi lebih boros.
  2. `00:42.5–00:45.8`: Perakit menebarkan lapisan **mulsa jerami kering** keemasan merata di sekeliling batang tomat dan leher kendi.
  3. `00:45.8–00:48.5`: Tanah di bawah jerami kembali cokelat lembap dan sejuk; indikator hari berputar santai sementara air kendi tetap bertahan empat hari.
- **SFX:** Gemerisik jerami (`tarp-rustle` ×2), *whoosh* (`cam-whoosh`), klik aman (`tag-click`).
- **Narration:**
  Pas tengah hari, tanah permukaan retak terpanggang bikin kendi cepat kosong. Kamu tebar mulsa jerami kering di atas bedengan. Tanah tetap adem, sekali isi tahan empat hari.
- **Captions (`46 px`, maks 2 baris):**
  `Pas tengah hari, tanah permukaan retak terpanggang` / `bikin kendi cepat kosong.` / `Kamu tebar mulsa jerami kering di atas bedengan.` / `Tanah tetap adem, sekali isi tahan empat hari.`

---

## Scene 6 — Ronde 5: Hujan Deras Menggenangi Bedengan → Gali Parit Drainase Samping (`00:48.5–00:58.0`, 26 kata)

- **Shot:** `wide` transisi cuaca OKLCH mendung hujan deras dengan garis hujan miring dan genangan di atas bedengan.
- **Sub-beats visual:**
  1. `00:48.5–00:52.0`: Hujan deras mengguyur halaman; air menggenang di permukaan bedengan datar dan merendam zona akar tomat di penampang tanah.
  2. `00:52.0–00:55.2`: Perakit menggali **parit drainase dangkal** di sepanjang pinggir bedengan yang agak ditinggikan.
  3. `00:55.2–00:58.0`: Air hujan berlebih mengalir lancar keluar lewat parit samping, genangan surut, dan akar tomat kembali bernapas aman.
- **SFX:** Hujan deras (`rain-bed`), cangkul/gali parit (`dig-thud` ×2), aliran air keluar (`water-drain`), klik aman (`tag-click`).
- **Narration:**
  Begitu hujan deras turun, air menggenangi bedengan dan bikin akar terancam busuk. Kamu gali parit dangkal di pinggir bedengan. Air hujan langsung mengalir keluar, akar tetap aman.
- **Captions (`46 px`, maks 2 baris):**
  `Begitu hujan deras turun, air menggenangi bedengan` / `dan bikin akar terancam busuk.` / `Kamu gali parit dangkal di pinggir bedengan.` / `Air hujan langsung mengalir keluar, akar tetap aman.`

---

## Scene 7 — Ronde 6: Batang Tomat Berbuah Rebah → Pasang Ajir Bambu & Ikat Longgar (`00:58.0–01:06.5`, 23 kata)

- **Shot:** `medium` miring ke rimbunan tanaman tomat yang mulai berbuah di bulan kedua.
- **Sub-beats visual:**
  1. `00:58.0–01:01.0`: Batang tomat yang semakin tinggi dan sarat buah muda melengkung rebah menyentuh mulsa basah.
  2. `01:01.0–01:04.0`: Perakit menancapkan **ajir bambu** tegak di samping tiap batang lalu mengikatnya longgar dengan tali rafia/rami.
  3. `01:04.0–01:06.5`: Batang berdiri tegak dan tandan tomat menggantung bersih di udara, mulai memerah ranum.
- **SFX:** Tancap bambu (`wood-stake` ×3), ikat tali (`tarp-rustle`), klik aman (`tag-click`).
- **Narration:**
  Masuk bulan kedua, batang tomat berbuah mulai rebah ke mulsa basah. Kamu tancapkan ajir bambu lalu ikat batangnya longgar. Buahnya menggantung bersih dari tanah.
- **Captions (`46 px`, maks 2 baris):**
  `Masuk bulan kedua, batang tomat berbuah` / `mulai rebah ke mulsa basah.` / `Kamu tancapkan ajir bambu lalu ikat batangnya longgar.` / `Buahnya menggantung bersih dari tanah.`

---

## Scene 8 — Ronde 7: Endapan Air Menyumbat Pori → Saring Air Isi Pakai Kain Halus (`01:06.5–01:15.5`, 24 kata)

- **Shot:** `macro cutaway` penampang leher dan dinding dalam kendi saat pengisian ulang.
- **Sub-beats visual:**
  1. `01:06.5–01:09.5`: Partikel lumpur halus dari air isi menempel di dinding dalam gerabah, mempersempit aliran rembesan keluar.
  2. `01:09.5–01:12.8`: Perakit membentangkan **kain saring halus** di atas mulut kendi saat menuang air isi ulang dari gayung/ceret.
  3. `01:12.8–01:15.5`: Kotoran tertahan di atas kain, air jernih masuk ke kendi, dan halo rembesan bawah tanah kembali mengalir merata.
- **SFX:** *Whoosh* masuk makro (`cam-whoosh`), kain saring (`tarp-rustle`), tuang air bersih (`water-pour`), klik bersih (`tag-click`).
- **Narration:**
  Masalahnya, endapan air isi mulai menyumbat pori kendi dari dalam. Tiap isi ulang, kamu saring airnya pakai kain halus. Pori tetap bersih dan rembesannya lancar.
- **Captions (`46 px`, maks 2 baris):**
  `Masalahnya, endapan air isi mulai menyumbat` / `pori kendi dari dalam.` / `Tiap isi ulang, kamu saring airnya pakai kain halus.` / `Pori tetap bersih dan rembesannya lancar.`

---

## Scene 9 — Sistem Stabil (`01:15.5–01:22.5`, 17 kata)

- **Shot:** `wide` seluruh bedengan tomat 2.5D dengan kedua kendi tertanam, tutup piringan, mulsa jerami, parit drainase, ajir bambu, dan buah tomat merah ranum.
- **Sub-beats visual:**
  1. `01:15.5–01:19.0`: Transisi cuaca singkat dari terik siang ke hujan ringan lalu cerah lagi—kendi merembes halus saat kering, parit membuang air berlebih saat hujan.
  2. `01:19.0–01:22.5`: Keenam batang tomat berdiri kokoh dengan tandan buah merah cerah dan daun hijau rimbun bergoyang lembut.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana halaman cerah (`yard-ambience`).
- **Narration:**
  Sekarang, mau panas atau hujan, kendi merembes otomatis, tanah tetap adem, dan enam batang tomatnya berbuah lebat.
- **Captions (`46 px`, maks 2 baris):**
  `Sekarang, mau panas atau hujan, kendi merembes otomatis,` / `tanah tetap adem, dan enam batang tomatnya berbuah lebat.`

---

## Scene 10 — Panen & Estimasi Nilai (`01:22.5–01:34.5`, 23 kata)

- **Shot:** `medium wide` timbangan gantung dan keranjang anyaman di samping bedengan tomat jadi (interaksi > 45% lebar bingkai).
- **Sub-beats visual:**
  1. `01:22.5–01:26.5`: Perakit memetik tomat merah ke keranjang anyaman lalu menggantungnya di timbangan; jarum bergerak dan berhenti di angka `10 kg`.
  2. `01:26.5–01:30.5`: Tag kertas `400 px` jatuh mengayun pada paku palang timbangan (`0,2 s` drop + `0,5 s` pendulum settle); angka `10 kg × Rp9.800` lalu chip kuning `≈ Rp98.000` muncul berurutan mengikuti ucapan.
  3. `01:30.5–01:34.5`: Tag lengkap (`estimasi harga pasar Jatim / Des 2026`) ditahan tenang > `3,0 dtk` di 1x sementara keranjang bergoyang halus.
- **SFX:** Petik & masuk keranjang (`wood-stake` lembut), kait timbangan (`scale-clink`), jatuh & pop tag (`tag-click` ×2).
- **Narration:**
  Panen dari enam batang ini kira-kira sepuluh kilo. Di pasar sekitar sembilan ribu delapan ratus per kilo, jadi kurang lebih sembilan puluh delapan ribu.
- **Captions (`46 px`, maks 2 baris):**
  `Panen dari enam batang ini kira-kira sepuluh kilo.` / `Di pasar sekitar sembilan ribu delapan ratus per kilo,` / `jadi kurang lebih sembilan puluh delapan ribu.`

---

## Scene 11 — Penutup Lebar Senja (`01:34.5–01:44.0`, 23 kata)

- **Shot:** `wide pull-out` melambat ke seluruh halaman saat senja keemasan OKLCH (jendela rumah tetangga menyala hangat, kunang-kunang tipis, pohon pisang bergoyang).
- **Sub-beats visual:**
  1. `01:34.5–01:39.5`: Kamera mundur memperlihatkan seluruh kebun tomat irigasi kendi yang lengkap dan tenang di sudut halaman.
  2. `01:39.5–01:44.0`: Kalimat penutup menyala kuning pada tiga kata berurutan **bikin di halaman** hingga akhir baris; `@bikindihalaman.id` muncul halus di bawah caption.
- **SFX:** *Whoosh* tarik lebar (`cam-whoosh`), suasana senja halaman (`yard-ambience`).
- **Narration:**
  Selamat, kamu sudah punya kebun tomat irigasi kendi yang hemat air di halaman sendiri. Habis ini, apa lagi yang mau kamu bikin di halaman?
- **Captions (`46 px`, maks 2 baris):**
  `Selamat, kamu sudah punya kebun tomat irigasi kendi` / `yang hemat air di halaman sendiri.` / `Habis ini, apa lagi yang mau kamu bikin di halaman?`
