# Lines of Power — Multi-Platform Social Branding Kit

Ready-to-upload visual assets and international English (`lang: "en"`) profile copy aligned with [DIRECTION.md](../DIRECTION.md), [EDITORIAL.md](../EDITORIAL.md), and [frame.md](../frame.md) (*Visual v2 · Obsidian Elevation*).

> **Language policy:** All public-facing channel names, bios, descriptions, and keywords are written in crisp, globally intelligible English matching the board's international documentary market. Once accounts are created, register the live handles in [ACCOUNTS.json](../ACCOUNTS.json).

---

## Channel Identity & Handle Recommendations

- **Display Name:** `Lines of Power`
- **Primary Handle Recommendation:** `@linesofpower`
- **Backup Handles (if taken):**
  - `@linesofpowermaps` *(strongest thematic clarity for YouTube/IG/TikTok/X)*
  - `@linesofpowerhq`
  - `@linesofpowerdocs`
  - `@lines.of.power` *(Instagram / TikTok dot variant)*
- **Tagline:** *How geography built empires—and broke them.*
- **Account / Channel Categories:**
  - **YouTube:** Education *(or Documentary / History)*
  - **Instagram:** Education / Media/News Company *(or Digital Creator)*
  - **Facebook Page:** Media/News Company / Education
  - **TikTok:** Education & History
  - **X (Twitter):** History & Geopolitics / Media

---

## Ready-to-Upload Visual Assets

All assets are rendered deterministically from the canonical Visual v2 cartographic engine (`../assets/map-kit/geo-theaters.js` using Natural Earth CC0 coastlines + `../assets/map-kit/cartography-kit.js`) and bundled SIL OFL typography (`Barlow Condensed`, `JetBrains Mono`, `Newsreader`) via [branding.html](branding.html) and [export-social.py](export-social.py).

| Asset | File | Dimensions | Target Platforms & Safe-Zone Notes |
| --- | --- | --- | --- |
| **Profile Avatar** | [profile-avatar.png](profile-avatar.png) | `1080 × 1080 px` (1:1) | **All platforms** (YouTube, Instagram, Facebook, TikTok, X). Circle-safe brushed-brass astrolabe bezel (`r = 456 px`), bold `LP` monogram + crimson-to-gold campaign vector built to stay crisp down to `32 × 32 px` comment icons. |
| **YouTube Channel Banner** | [youtube-banner.png](youtube-banner.png) | `2560 × 1440 px` (16:9) | Official YouTube TV/Desktop/Mobile spec. All critical text (`LINES OF POWER`, tagline, pillar chips, and Tactical Briefing Card) sits strictly inside the `1546 × 423 px` all-device safe area (`x: 507..2053`, `y: 508..931`); sculpted DEM theaters & campaign arcs fill Desktop flanks and TV margins. |
| **YouTube Video Watermark** | [youtube-watermark.png](youtube-watermark.png) | `150 × 150 px` (PNG, transparent) | Optional YouTube Studio -> *Customization* -> *Branding* -> *Video watermark*. Circular smoked-glass brass `LP` seal kept out of the master video file so YouTube handles subscribe hover cleanly. |
| **Facebook Page Cover** | [facebook-cover.png](facebook-cover.png) | `1640 × 624 px` (2× `820 × 312`) | Retina Facebook Page Cover. Bottom-left (`x < 380`) stays clear of the Desktop circular avatar overlap, and all typography + top-right telemetry stay inside the Mobile center-crop window. |
| **X (Twitter) Header** | [x-header.png](x-header.png) | `1500 × 500 px` (3:1) | Official X profile header. Offset clear of the bottom-left circular avatar overlap (`x < 360`) on both Desktop and Mobile. |

---

## Copy-Paste Bios & Short Profiles

### Instagram Bio *(143 / 150 chars)*

```text
How geography built empires—and broke them.
Map-driven history: empires, decisive sieges & modern borders.
Full 16:9 documentaries on YouTube ↓
```

### TikTok Bio *(75 / 80 chars)*

```text
How geography built empires—and broke them.
Map history docs · Full on YT ↓
```

### X (Twitter) Bio *(148 / 160 chars)*

```text
How geography built empires—and broke them. Long-form cartographic documentaries on empires, decisive campaigns, and where modern borders came from.
```

### Facebook Page Intro *(94 / 101 chars)*

```text
How geography built empires—and broke them. Map documentaries on empires, campaigns & borders.
```

---

## Copy-Paste Channel & Page Descriptions

### YouTube Channel Description (*About*)

```text
How geography built empires—and broke them.

Lines of Power is a cartographic history documentary channel exploring how straits, mountain passes, supply lines, and trade corridors decided the rise and collapse of empires—and drew the borders we live with today.

Every episode tells one continuous historical story on a living relief map across three core themes:
• Rise & Collapse of Empires — territorial biographies from frontier origins to peak reach and unraveling.
• Decisive Campaigns & Choke-Points — sieges, crossings, and maneuvers where terrain overturned the odds.
• Where Modern Borders Came From — the treaties, fractures, and geographic bottlenecks behind today's map.

Our approach to historical evidence:
Where primary chronicles and modern historians disagree on troop counts, casualties, or dates, we show the scholarly range directly on screen instead of guessing a single dramatic figure. Every episode lists its primary sources, cartographic datasets, and disputed points in the description.

New long-form map documentaries in 16:9 HD—built for viewers who love history, strategy, and geopolitics.
```

### Facebook Page Full Description (*About / Details*)

```text
Lines of Power tells the story of world history through the map—exploring how geography, trade bottlenecks, decisive campaigns, and strategic overextension built great empires and redrew modern borders.

From ancient Mediterranean campaigns and imperial sieges to the treaties that shaped the modern world, each long-form visual documentary breaks down how power actually moved across terrain—backed by primary chronicles, modern scholarship, and transparent source ranges.

Watch full 16:9 documentaries on YouTube and follow here for map breakdowns, tactical highlights, and episode releases.
```

---

## YouTube Studio Setup Checklist

1. **Channel Keywords** (*YouTube Studio -> Settings -> Channel -> Basic info*):
   ```text
   map history, historical documentaries, empires history, geopolitics, military history, animated maps, ancient history, medieval history, rise and fall of empires, decisive battles, how borders were drawn, lines of power
   ```
2. **Default Upload Settings:**
   - **Language:** English (United States or United Kingdom — voiceover is British Documentary UK, audience is global EN)
   - **Category:** Education
   - **Captions:** Upload the sidecar `.vtt` / `.srt` exported alongside each production (master video has zero burned-in captions so YouTube CC and future multi-language dubs stay clean).
3. **Cross-Platform Links** (*YouTube Studio -> Customization -> Profile -> Links*):
   - Add Instagram, Facebook, TikTok, and X handles once registered.
4. **Post-Creation Registration:**
   - Once the live handles are created, update [ACCOUNTS.json](../ACCOUNTS.json) with the exact `(platform, handle)` pairs (and optionally link YouTube / Meta channels via `shortform-insights` for analytics tracking).
