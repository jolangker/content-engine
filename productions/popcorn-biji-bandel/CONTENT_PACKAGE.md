# Content Package — Popcorn dan Biji Bandel

> **Destination assumption:** platform-neutral short-form package (`publishing_targets: []`, inherited from [boards/lab-koby/ACCOUNTS.json](../../boards/lab-koby/ACCOUNTS.json)). The copy is ready to paste on vertical short-form platforms and stays within the final script ([SCRIPT.md](SCRIPT.md)) and the verified sources ([SOURCES.md](SOURCES.md)).

---

## Publishable copy

### Recommended title
```text
Kenapa Selalu Ada Biji Jagung yang Nggak Mau Meletus?
```

### Alternative titles
1. **Mechanism hook:**
```text
Popcorn Itu Panci Presto Mini: Begini Cara Biji Jagung Meletus
```
2. **Test hook:**
```text
Biji Jagung Ditusuk Jarum, Kenapa Jadi Nggak Bisa Meletus?
```

### Description / caption (platform-neutral)
```text
Satu panci jagung, kenapa selalu ada biji yang bandel nggak mau meletus?

Tiap biji popcorn dibungkus kulit keras yang rapat (perikarp). Di dalamnya ada pati dan sedikit air, sekitar 14 persen. Pas dipanasin, airnya pengin jadi uap tapi terkurung kulit, jadi makin panas lewat dari 100 derajat dan tekanannya terus naik. Sementara itu patinya melembek kayak jeli.

Di sekitar 180 derajat, tekanannya kira-kira 9 kali tekanan udara biasa. Kulitnya nggak kuat, lalu duar! Air langsung jadi uap dan meniup pati lembek jadi busa yang mengeras: popcorn, dua kali lebih gede dengan kepadatan tinggal seperdelapan.

Si bandel? Kulitnya sering retak kecil, jadi uapnya bocor duluan dan tekanannya nggak pernah cukup. Biji yang terlalu kering juga susah meletus karena airnya kurang.

Referensi: Hoseney, Zeleznak & Abdelrahman (1983, Journal of Cereal Science); Virot & Ponomarenko (2015, J. R. Soc. Interface); Tandjung et al. (2005, Biomacromolecules); Purdue University College of Agriculture (2020).
```

### Hashtags
```text
#sainsseharihari #faktasains #edukasisains #popcorn #berondongjagung #sainsdapur #animasiedukasi #labkoby
```

### Editorial keywords / tags
*(Comma-separated search keywords. Use them as platform tags where the destination supports tags; otherwise keep them as editorial keywords.)*
```text
kenapa popcorn meletus, kenapa ada biji jagung yang tidak meletus, cara kerja popcorn, sains popcorn, perikarp jagung, tekanan uap dalam biji jagung, suhu popcorn meletus 180 derajat, kenapa popcorn mengembang, biji popcorn retak, sains dapur, edukasi sains bahasa indonesia, animasi sains
```

### Cover text & frame
- **Cover text (Variant B — Big-Face Reaction):** `POPCORN BANDEL? / KENAPA NGGAK MELETUS!`
- **Standalone fresh cover artwork:** [exports/thumbnail.png](exports/thumbnail.png) (`1080×1920`, freshly authored in [video/thumbnail.html](video/thumbnail.html) and exported via `boards/lab-koby/export-thumbnail.py` — showing goggled Koby in shock, popcorn puffs, flying pan lid, cracked unpopped kernel, and `✕ ZONK!` stamp with zero burned-in subtitles).
- **Fallback in-video frame offset (platforms without custom thumbnail upload):** `2.90 s` of [exports/popcorn-biji-bandel.mp4](exports/popcorn-biji-bandel.mp4).

---

## Delivery metadata & editorial notes

- **Production slug:** `popcorn-biji-bandel`
- **Board:** `lab-koby` (`approved`, `editorial v1 / visual v1`)
- **Account / destination:** `unset` (platform-neutral; `boards/lab-koby/ACCOUNTS.json` is empty)
- **Language:** Indonesian (`id`), `kamu`/`kita` register; 2 terms defined in-line (`perikarp`, `pati`)
- **Delivered version:** `v1`, `composition_sha256 4990beac685222e7bddf021b3f176e27a3f8567be4a56ecfecd644694c450597`. The user approved the final preview on 2026-11-29 ("approve").
- **Delivered files:**
  - Video: [exports/popcorn-biji-bandel.mp4](exports/popcorn-biji-bandel.mp4) (`SHA-256 9fa5ac59164906e7fd40acdb33fc4b4da60d0000af0c95334e3f025a8ccf27a3`, `144,304,214 bytes`)
  - Cover frame: [exports/thumbnail.png](exports/thumbnail.png)
  - Script: [SCRIPT.md](SCRIPT.md) · Sources: [SOURCES.md](SOURCES.md) · Review: [video/REVIEW.md](video/REVIEW.md)
  - Export gate: [video/verification/quality-gate-export.json](video/verification/quality-gate-export.json) (`status: passed`; disclose `listening: unavailable`)
- **Verified specs (from the delivered file):**
  - **Duration:** `77.50 s` (`1.0x`, 14 scenes)
  - **Dimensions / aspect:** `1080×1920` (`9:16`)
  - **Format:** MP4 — H.264 `yuv420p` `30 fps` (~14.7 Mbps), AAC `48 kHz` stereo
  - **Captions:** burned in (centred at `x = 540`, region `[64, 1585, 952, 155]`, active-word highlight); no sidecar file
  - **Audio:** `−14.36 LUFS` integrated, `−1.08 dBTP` true peak; 13/13 quiet scene cuts; 74/74 SFX matched at `0.0 s` offset; median vocal-band SNR `33.88 dB`
  - **Listening limit:** no one has confirmed listening to the take or the mix (ASR content check only). ASR heard "bandel" as "Bundle".
- **Claim guardrails (from SOURCES.md):**
  - Temperatures and pressures are rounded ("sekitar 180 derajat", "kira-kira 9 kali"; sources give 177–180 °C, ~135 psi ≈ 9 atm).
  - "Sering retak" — not every unpopped kernel is cracked; dryness is the other cause named.
  - The needle test is shown as Koby's experiment (education sources), not as an instruction; hot oil and needles need care.
  - No follow/like CTA (board editorial).
- **Unset optional upload settings (need a user/destination decision):** publication date & timezone, visibility, audience / made-for-kids, paid promotion disclosure, licensing/rights declaration — all `unset`.
