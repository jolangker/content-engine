# Bedah Sistem — Brand Kit & Multi-Platform Social Branding Guide (Draft)

> **Status:** `DRAFT` — Ready for user review before channel registration. Aligned 100% with approved board Revision 2 ([DIRECTION.md](../DIRECTION.md), [EDITORIAL.md](../EDITORIAL.md), [frame.md](../frame.md), and [CONTRACT.json](../CONTRACT.json) — *Editorial Cinema & Spatial Desk*). Approved board specs, contract, and tracker status (`approved`) remain untouched; once handles are registered, record them in [ACCOUNTS.json](../ACCOUNTS.json).

---

## 1. Channel Identity & Handle Recommendations

- **Display Name:** `Bedah Sistem`
- **Primary Handle Recommendation:** `@bedahsistem`
- **Backup Handles (if taken):**
  - `@bedahsistem.id` *(cleanest Indonesian brand variant for IG/TikTok)*
  - `@bedah.sistem` *(Instagram / TikTok dot variant)*
  - `@bedahsistemid` *(YouTube / X handle without punctuation)*
  - `@bedahsistemtv` *(video-essay fallback)*
- **Tagline:** *Mekanisme tersembunyi di balik paradoks sehari-hari.*
- **Audience & Positioning:** Long-form (`10–18 min`, `16:9` HD) Indonesian analytical video essays unpacking hidden incentives, economic traps, and structural mechanics across everyday paradoxes for curious Indonesian viewers (`18–38`).
- **Platform Categories:**
  - **YouTube (Primary):** Education (*Pendidikan*)
  - **Instagram:** Education / Media/News Company *(or Digital Creator)*
  - **TikTok:** Education & Business (*Edukasi*)
  - **Facebook Page:** Media/News Company / Education
  - **X (Twitter):** Economics, Urbanism & Documentary Media

---

## 2. Brand Visual System (Tokens & Usage Rules)

### Logo & Monogram System

All brand marks and banners are rendered deterministically from the canonical v2 visual engine ([bedah-sistem-v2-kit.js](../assets/bedah-sistem-v2-kit.js)) and bundled SIL OFL typefaces ([Sora](../assets/fonts/Sora-Variable.ttf) + [Space Grotesk](../assets/fonts/SpaceGrotesk-Variable.ttf)) via [branding.html](branding.html) and [export-social.py](export-social.py).

- **Compact Monogram (`BS.`):** Bold `Sora 800` white **`B`** + Electric Lime **`S`** punctuated by a Merah Koral focal dot (`.`) inside an Obsidian (`#09090B`) precision frame with dual opposing Electric Lime split-shutter arcs. Engineered to stay legible down to `32 × 32 px` on both Light Mode and Dark Mode surfaces.
- **Primary Horizontal Lockup — Dark Surfaces ([logo-wordmark-dark.png](logo-wordmark-dark.png)):** Transparent PNG pairing the Obsidian `BS.` icon tile with **`BEDAH`** (`#FFFFFF`) **`SISTEM`** (`#A3E635`). Use on `#09090B`, `#18181B`, dark photography, or dark presentation slides.
- **Primary Horizontal Lockup — Light Surfaces ([logo-wordmark-light.png](logo-wordmark-light.png)):** Transparent PNG pairing the Obsidian `BS.` icon tile with **`BEDAH`** (`#09090B`) + **`SISTEM`** (`#09090B` ink over a wet `#A3E635` Electric Lime highlighter stroke). Obeys `frame.md` contrast law: **never place bare `#A3E635` text directly on white or `#F5F5F2` paper**.
- **YouTube Studio Video Watermark ([youtube-watermark.png](youtube-watermark.png)):** Standalone `150 × 150 px` transparent circular `BS.` seal uploaded via YouTube Studio (*Customization → Branding → Video watermark*). **Never bake persistent watermarks into master `1920 × 1080` MP4 videos** (enforced by `CONTRACT.json` `zero-tiny-header-chrome`).
- **Clear Space & Don'ts:** Maintain at least `0.5×` monogram tile height of clear space around wordmarks; never stretch, add neon outer glows, swap fonts, or place Electric Lime letters directly on light paper.

### Canonical Color Palette (`B3 Taktil` — from [frame.md](../frame.md))

| Token | Hex | Brand Role & Contrast Rule |
| --- | --- | --- |
| `inkDark` (Obsidian) | `#09090B` | Primary dark canvas: avatar base, Sinema B&W, Obsidian Dark-Flip, primary dark text on paper. |
| `darkCard` (Arang 3D) | `#18181B` | Secondary dark surface: pillar chips, 3D diorama blocks, dark UI frames. |
| `canvasPaper` (Kertas Taktil) | `#F5F5F2` | Warm Meja Redaksi cutting-mat desk canvas & light collateral background. |
| `surfaceCard` (Kliping Putih) | `#FFFFFF` | Elevated photographic prints, millimeter data sheets, torn dossiers, primary white text on Obsidian. |
| `accentLime` (Electric Lime) | `#A3E635` | Single hero focal accent per composition (max 1 focal zone): split-shutter seam, hero 3D monolith, wet highlighter fill behind `#09090B`, or high-contrast display accent on `#09090B`. |
| `accentCoral` (Merah Koral) | `#EF4444` | Opposing semantic punctuation: friction/cost thresholds, hand-drawn anomaly loops, editorial redaction pair, `BS.` focal dot. |
| `inkMuted` / `inkLightMuted` | `#52525B` / `#A1A1AA` | Supporting labels & captions on light paper (`#52525B`) or dark Obsidian (`#A1A1AA`). |

### Typography Pairing (Bundled SIL OFL)

- **Display, Wordmark & Editorial Copy:** **`Sora`** ([Sora-Variable.ttf](../assets/fonts/Sora-Variable.ttf), [SIL OFL 1.1](../assets/fonts/Sora-OFL.txt)) — `800` ExtraBold (`-0.03em` tracking) for wordmarks, depth-masked cinema titles, and headlines; `500` Medium for taglines and short callouts.
- **Technical Labels, Numerals & Pillar Tags:** **`Space Grotesk`** ([SpaceGrotesk-Variable.ttf](../assets/fonts/SpaceGrotesk-Variable.ttf), [SIL OFL 1.1](../assets/fonts/SpaceGrotesk-OFL.txt)) — `700` Bold / `500` Medium with tabular numerals (`tabular-nums`) for pillar chips, eyebrows, ratios, and diagram tags.

### Voice & Copy Guardrails (from [EDITORIAL.md](../EDITORIAL.md) & [CONTRACT.json](../CONTRACT.json))

- **Tone & Register:** Natural, sharp, conversational Indonesian (`kita` / `kalian`) — like an investigative friend sketching a mechanism on a café napkin. Calm authority, zero hype, sparing dry humor.
- **Signature Connectors:** `"Kita mundur sebentar"`, `"Akibatnya"`, `"Masalahnya"`, `"Padahal"`.
- **Banned Phrases (never use in bios, descriptions, or pinned comments):** `"halo guys"`, `"balik lagi di channel"`, `"di video kali ini"`, `"sebelum kita mulai"`, `"jangan lupa subscribe"`, `"aktifkan lonceng"`, `"game-changer"`, `"mind-blowing"`, `"wajib tahu"`.
- **Claim Red Lines:** Never promise `"pasti kaya"`, `"dijamin sukses"`, or `"rahasia terlarang"`; always qualify estimates transparently and cite primary data sources per episode.

---

## 3. Ready-to-Upload Visual Assets

Review the full draft kit at a glance in [brand-kit-sheet.png](brand-kit-sheet.png) (includes live `88px / 56px / 32px` Light & Dark circle-crop stress tests plus dashed safe-zone overlays; all individual upload files below are 100% guide-free and production-ready).

| Asset | File | Dimensions | Target Platforms & Safe-Zone Verification |
| --- | --- | --- | --- |
| **Brand Kit Review Sheet** | [brand-kit-sheet.png](brand-kit-sheet.png) | `1680 × 2229 px` | Internal review cheat sheet showing circle-crop tests, transparent lockups, safe-zone overlays, and palette/type tokens. |
| **Profile Avatar** | [profile-avatar.png](profile-avatar.png) | `1080 × 1080 px` (1:1) | **All platforms** (YouTube, Instagram, TikTok, Facebook, X). Circle-safe Obsidian badge (`r = 452 px`), dual Electric Lime split-shutter rim arcs (crisp even on YouTube Dark Mode), and optically centered `BS.` monogram verified legible down to `32 × 32 px`. |
| **YouTube Channel Banner** | [youtube-banner.png](youtube-banner.png) | `2560 × 1440 px` (16:9) | Official TV / Desktop / Mobile spec. Wordmark `BEDAH SISTEM`, tagline, 3 pillar chips, skewed lime split-shutter, and tactile `INSENTIF` millimeter card sit **100% inside the `1546 × 423 px` all-device safe area** (`x: 507..2053, y: 508..931`); 3D obsidian monoliths & taped B&W Highway print fill the Desktop `2560 × 423` flanks; archival prints & torn `MEJA REDAKSI` dossier complete 4K TV bleed. |
| **YouTube Video Watermark** | [youtube-watermark.png](youtube-watermark.png) | `150 × 150 px` (PNG, transparent) | YouTube Studio → *Customization* → *Branding* → *Video watermark*. Transparent circular `BS.` seal kept out of master video files. |
| **Facebook Page Cover** | [facebook-cover.png](facebook-cover.png) | `1640 × 624 px` (2× `820 × 312`) | Retina Facebook Page Cover. Left flank (`x < 395`) holds dark 3D diorama texture clear of Desktop circular avatar overlap; wordmark, pillars, and tactile `INSENTIF` card stay cleanly inside the Mobile center-crop window (`x: 180..1460`). |
| **X (Twitter) Header** | [x-header.png](x-header.png) | `1500 × 500 px` (3:1) | Official X profile header. Offset cleanly right of the bottom-left circular profile avatar (`x < 380`) across Desktop and Mobile. |
| **Wordmark Lockup (Dark BG)** | [logo-wordmark-dark.png](logo-wordmark-dark.png) | `1200 × 280 px` (PNG, transparent) | Horizontal `BS.` icon + `BEDAH SISTEM` (`#FFFFFF` + `#A3E635`) for dark slides, media kits, thumbnails, or end-screen overlays. |
| **Wordmark Lockup (Light BG)** | [logo-wordmark-light.png](logo-wordmark-light.png) | `1200 × 280 px` (PNG, transparent) | Horizontal `BS.` icon + `BEDAH` (`#09090B`) + `SISTEM` (`#09090B` over wet `#A3E635` highlighter) for light docs, decks, and press kits. |

---

## 4. Copy-Paste Bios & Short Profiles (`lang: "id"`)

### Instagram Bio *(141 / 150 chars)*

```text
Mekanisme tersembunyi di balik paradoks sehari-hari.
Video esai: bisnis, kota & ekonomi pop-culture.
Tonton episode lengkap 16:9 di YouTube ↓
```

### TikTok Bio *(72 / 80 chars)*

```text
Mekanisme di balik paradoks sehari-hari.
Video esai 16:9 lengkap di YT ↓
```

### X (Twitter) Bio *(141 / 160 chars)*

```text
Mekanisme tersembunyi di balik paradoks sehari-hari. Video esai analitis soal bisnis, kota, infrastruktur, hingga ekonomi game & pop-culture.
```

### Facebook Page Intro *(99 / 101 chars)*

```text
Mekanisme tersembunyi di balik paradoks sehari-hari. Video esai bisnis, kota & ekonomi pop-culture.
```

---

## 5. Copy-Paste Channel & Page Descriptions

### YouTube Channel Description (*About*)

```text
Mekanisme tersembunyi di balik paradoks sehari-hari.

Pernah penasaran kenapa dua minimarket raksasa justru sering buka bersebelahan, kenapa memperlebar jalan tol sering membuat macet makin parah, atau kenapa game gratis bisa meraup pendapatan lebih besar dari game berbayar?

Bedah Sistem adalah kanal video esai analitis berbahasa Indonesia yang membongkar insentif tersembunyi, jebakan ekonomi, dan logika struktural di balik fenomena yang sering kita lihat setiap hari—tanpa sekadar mengulang berita permukaan atau kuliah teori yang kaku.

Setiap episode membedah satu paradoks nyata secara runtut lintas tiga pilar utama:
• Bisnis, Ritel & Model Ekonomi — strategi harga, perang lokasi, subsidi platform, kelangkaan merek, dan jebakan langganan.
• Kota, Infrastruktur & Fenomena Publik — paradoks kemacetan, zonasi hunian, ekonomi transportasi publik, hingga logistik urban.
• Ekonomi Olahraga, Game & Pop-Culture — inflasi bursa transfer, monetisasi game gratis, monopoli tiket konser, dan ekonomi atensi.

Standar data & referensi kami:
Setiap angka, kebijakan, dan studi kasus yang diangkat di setiap episode diverifikasi dari laporan primer, riset akademik, dan jurnalisme investigatif—dengan sumber lengkap dicantumkan di deskripsi video. Angka yang bersifat estimasi selalu ditandai secara transparan.

Episode baru hadir dalam format video esai 16:9—dirancang buat kamu yang senang melihat dunia sehari-hari lewat lensa yang lebih tajam.
```

### Facebook Page Full Description (*About / Details*)

```text
Bedah Sistem membongkar mekanisme tersembunyi, desain insentif, dan logika struktural di balik paradoks sehari-hari—mulai dari strategi bisnis dan ritel, tata kota dan infrastruktur, hingga ekonomi olahraga, game, dan pop-culture.

Lewat kombinasi arsip visual, meja redaksi data, dan diorama 3D, setiap topik dibahas secara runtut, berbasis sumber primer yang transparan, dan mudah diikuti tanpa jargon berbelit.

Tonton video esai lengkap 16:9 di YouTube, dan ikuti halaman ini untuk potongan analisis, ringkasan visual, serta diskusi episode terbaru.
```

---

## 6. YouTube Studio Setup Checklist

1. **Channel Keywords** (*YouTube Studio → Settings → Channel → Basic info*):
   ```text
   bedah sistem, video esai indonesia, analisis bisnis, ekonomi sehari-hari, tata kota, infrastruktur indonesia, fenomena sosial, studi kasus bisnis, ekonomi game, hukum ekonomi, dokumenter pendek indonesia, explainer indonesia
   ```
2. **Branding Assets** (*YouTube Studio → Customization → Branding*):
   - **Picture:** Upload [profile-avatar.png](profile-avatar.png) (`1080 × 1080 px`).
   - **Banner image:** Upload [youtube-banner.png](youtube-banner.png) (`2560 × 1440 px`).
   - **Video watermark:** Upload [youtube-watermark.png](youtube-watermark.png) (`150 × 150 px`, set display time to *Entire video* or *Custom start time: 0:15*).
3. **Default Upload Settings** (*YouTube Studio → Settings → Upload defaults*):
   - **Video language:** Indonesian (`Bahasa Indonesia`).
   - **Category:** Education (*Pendidikan*).
   - **Subtitles / CC:** Upload the sidecar `.srt` / `.vtt` produced alongside each episode (master `1920 × 1080` MP4s intentionally carry zero burned-in subtitles per [CONTRACT.json](../CONTRACT.json)).
   - **Music Attribution Block:** Remember that Bedah Sistem's reusable 7-track BGM pool uses Kevin MacLeod (*Incompetech*, **CC BY 4.0**). Include the exact credit block from [assets/sfx/CREDITS.md](../assets/sfx/CREDITS.md) in every episode's description listing the tracks used.
4. **Cross-Platform Links & Registration:**
   - Add Instagram, TikTok, Facebook, and X URLs under *YouTube Studio → Customization → Profile → Links* once created.
   - Record all confirmed `(platform, handle)` pairs in [ACCOUNTS.json](../ACCOUNTS.json), then optionally link YouTube / Meta channels via `shortform-insights` for performance tracking.

---

## 7. Re-Exporting After Tweaks

Edit [branding.html](branding.html) and regenerate all PNG assets deterministically with:

```bash
python boards/bedah-sistem/social/export-social.py
```
