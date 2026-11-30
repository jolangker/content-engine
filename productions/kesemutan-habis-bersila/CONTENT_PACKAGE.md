# Content Package — Kesemutan Habis Bersila

> **Destination assumption:** platform-neutral short-form package (`publishing_targets: []`, inherited from [boards/lab-koby/ACCOUNTS.json](../../boards/lab-koby/ACCOUNTS.json)). The copy is ready to paste on vertical short-form platforms and stays within the final script ([SCRIPT.md](SCRIPT.md)) and the verified sources ([SOURCES.md](SOURCES.md)).

---

## Publishable copy

### Recommended title
```text
Kenapa Habis Duduk Bersila Kaki Mati Rasa, Terus Kesemutan?
```

### Alternative titles
1. **Myth-flip hook:**
```text
Kesemutan Bukan Karena Kaki Kehabisan Darah — Ini Biang Keroknya
```
2. **Mechanism hook:**
```text
Kaki "Mati" Lalu Nyetrum: Begini Saraf Kamu Ngambek Pas Duduk Bersila
```

### Description / caption (platform-neutral)
```text
Habis kondangan atau pengajian duduk bersila lama, kaki tiba-tiba mati rasa… terus kesemutan kayak ditusuk jarum. Kenapa?

Bukan kakimu kehabisan darah. Yang paling "ngambek" itu sarafnya. Pas kamu duduk bersila, kaki ketindih berat badan: sarafnya kegencet, bareng pembuluh darah kecil yang ngasih dia oksigen. Saraf butuh energi buat jaga muatan listriknya. Begitu pasokannya seret, sinyalnya macet dan otak nggak dapat kabar. Makanya kaki terasa mati rasa dan berat.

Begitu kaki diluruskan, tekanannya lepas, darah balik, dan saraf nyala lagi. Tapi saraf peraba di kulit belum stabil, jadi nembak sinyal acak sendiri. Otak membacanya sebagai ribuan jarum kecil: itulah kesemutan, nama kerennya parestesia. Biasanya cuma beberapa menit.

Tips: luruskan kaki, gerakkan pergelangan pelan-pelan, dan tunggu dulu sebelum jalan biar nggak jatuh. Kalau duduk lama, ganti posisi sesekali. Kalau kesemutan sering muncul tanpa posisi yang menekan, terjadi di kedua sisi, atau nggak hilang-hilang, periksakan ke dokter.

Habis ini, eksperimen apa lagi yang seru buat kita tes di Lab Koby?

Referensi: Mogyoros, Bostock & Burke (2000, Muscle & Nerve); Lin et al. (2002, Journal of Physiology); Cleveland Clinic — Paresthesia; Harvard Health Publishing (2020); The Conversation (Gillen, 2021).
```

### Hashtags
```text
#kesemutan #faktasains #edukasisains #sainstubuh #parestesia #dudukbersila #animasiedukasi #labkoby
```

### Editorial keywords / tags
*(Comma-separated search keywords. Use them as platform tags where the destination supports tags; otherwise keep them as editorial keywords.)*
```text
kenapa kaki kesemutan, kesemutan habis duduk bersila, kenapa kaki mati rasa, kaki tidur, parestesia, penyebab kesemutan, saraf terjepit sementara, cara menghilangkan kesemutan, kesemutan bukan kehabisan darah, sains tubuh, edukasi sains bahasa indonesia, animasi sains
```

### Cover text & frame
- **Cover text (Variant B — Big-Face Reaction):** `KAKI MATI? / Kok Malah Nyetrum!`
- **Standalone fresh cover artwork:** [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, freshly authored in `video/thumbnail.html` and exported via `boards/lab-koby/export-thumbnail.py` — shocked jaw-drop Koby on a teal comic starburst, grey numb leg with z's, cyan zap with needles, `BZZZT!` stamp, teaser pill "Rahasia kesemutan habis duduk bersila"; no burned-in subtitles).
- **Fallback in-video frame offset (platforms without custom thumbnail upload):** `49.20 s` of the video (BZZZT! climax).

---

## Delivery metadata & editorial notes

- **Production slug:** `kesemutan-habis-bersila`
- **Board:** `lab-koby` (`approved`, `editorial v1 / visual v1`), Pillar A (body/reflexes)
- **Account / destination:** `unset` (platform-neutral; `boards/lab-koby/ACCOUNTS.json` is empty)
- **Language:** Indonesian (`id`), `kamu`/`kita` register; 2 terms defined in-line (`saraf`, `parestesia`)
- **Delivered version:** `v1`, `composition_sha256 adc4c7c375c70e400f4e44c1f94f3a1aba0c64b9f3892a3c516672bb9d175145`; independent sub-agent review cleared draft proof v8 for delivery; render authorized by the user's `--automation` instruction (no human final-preview approval).
- **Delivered files:**
  - Video: `exports/kesemutan-habis-bersila.mp4` (`SHA-256 9191310e01e6ce531ea78940e09d7231d0c1e45572f24457e50fdf51b118e0d7`, `87,046,924 bytes`) — archived to Google Drive (see EPISODE.md); the local heavy copy is removed after the verified archive to keep storage free
  - Cover: [exports/thumbnail.png](exports/thumbnail.png)
  - Script: [SCRIPT.md](SCRIPT.md) · Sources: [SOURCES.md](SOURCES.md) · Review: [video/REVIEW.md](video/REVIEW.md)
- **Verified specs (from the delivered file):**
  - **Duration:** `85.37 s` (`1.0x`, 14 scenes)
  - **Dimensions / aspect:** `1080×1920` (`9:16`)
  - **Format:** MP4 — H.264 `yuv420p` `30 fps`, AAC `48 kHz` stereo
  - **Captions:** burned in (centred at `x = 540`, region `[64, 1585, 952, 155]`, active-word highlight; final "Lab Koby" held amber); no sidecar file
  - **Audio:** `−14.66 LUFS` integrated, `−0.95 dBTP` true peak; 13/13 quiet scene cuts; 36/36 SFX cues matched at `0.0 s` offset; median vocal-band SNR `37.41 dB`
  - **Listening limit:** nobody has listened to the take or the mix (ASR content check only; ASR heard "Koby" as "Kobi" and "macet" as "macek").
- **Claim guardrails (from SOURCES.md):**
  - "Yang paling ngambek itu sarafnya" — the nerve is the main actor; the nerve's own small blood vessels are also squeezed (blood is not denied a role).
  - Shaking/moving to speed recovery is unstudied; movement is framed as a safe way to release pressure.
  - "Biasanya beberapa menit"; the doctor line is a boundary note, not a diagnosis.
  - No like/follow/subscribe CTA (board editorial); closing uses the Next-Experiment "Lab Koby" pattern.
- **Unset optional upload settings (need a user/destination decision):** publication date & timezone, visibility, audience / made-for-kids, paid promotion disclosure, licensing/rights declaration — all `unset`.
