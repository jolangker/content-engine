# Affiliate product references (Shopee)

Read this guide when a production opts into affiliate mode via `--affiliate`, `--affiliate=auto`, `--affiliate=<product-id>`, or user-supplied Shopee product details and affiliate links (or during a package-only affiliate retrofit on an existing export). Affiliate mode is **off by default** unless requested.

## Scope and core rules

- **Opt-in per production:** standard episodes remain purely editorial with no affiliate links or disclosures.
- **No change to destination channels:** manual upload copy still targets only the board's resolved destinations (for example Instagram, YouTube, and Facebook in the board's `ACCOUNTS.json`). Shopee Video is not added as a publishing destination.
- **1 hero product by default (up to 3 only when explicitly requested):** every referenced product must genuinely appear in the build shown in the video.
  - *Default quota:* select **1 hero product per episode** during topic discovery, product-first intake, and topic-first matching. The validator (`affiliate.py`) still permits up to 3 items when the user explicitly supplies or requests 2–3 products.
  - *Product-first:* anchor the episode around 1 hero product supplied or selected by the user (add complementary catalog items up to 3 total only when explicitly requested).
  - *Topic-first:* design the build naturally first, then match 1 key depicted hero item (or up to 3 if explicitly requested) from active entries in `boards/<slug>/AFFILIATE.json` (plus any user-supplied ad-hoc items).
- **Strict valid links only (no placeholders, no public scraping, no anti-bot bypass):**
  - Only accept verified HTTPS Shopee URLs on `s.shopee.co.id`, `shopee.co.id`, `www.shopee.co.id`, or `shp.ee` with a non-empty product/shortlink path.
  - **Never scrape public `shopee.co.id` pages** or fabricate specs from a bare shortlink. When an authenticated Shopee Affiliate portal browser session is configured (`affiliate.shopee.co.id` via Chrome CDP or a local Playwright profile; see [Authenticated portal query](#authenticated-portal-query-playwright)), the agent may search offers and generate tracked `s.shopee.co.id` links through `affiliate.py`. Otherwise, capture `name`, `functional_specs`, `visual_notes`, `category`, and `use_cases` from user-pasted product descriptions/specs or user-supplied screenshots. If the user provides only a bare URL for an item not yet in `AFFILIATE.json`, stop and ask for pasted specs or a screenshot before continuing.
  - **Never bypass CAPTCHA, OTP, or login gates:** if the portal browser reports `status: "needs_human_action"` (exit code `2`), stop immediately and ask the user to complete login or verification directly in their visible Chrome window.
  - **Never write placeholder links** (`[ISI_LINK_SHOPEE]`, `TBD`, `TODO`, etc.). If affiliate mode is active and zero valid-link items match the episode, stop and report a concrete blocker.

## Product selection criteria (default for discovery & matching)

When proposing products during affiliate topic discovery or selecting a hero item for an episode, follow these locked editorial selection rules:

1. **One hero product per episode by default:** Pair every topic candidate and episode with **1 single hero product** so the story has one unmistakable mechanical/functional spotlight. Only expand to 2–3 items when the user explicitly asks for or supplies multiple products.
2. **"Unexpectedly useful" (*aha-mechanism*) filter:** Prioritize specific, clever, underrated problem-solving tools, components, or hardware that general viewers do not immediately think of as useful—parts that solve a frustrating real-world bottleneck mechanically, passively, or automatically (for example: an automatic digital thermostat switching a heater bulb on/off, a V-slot acrylic fry-separating breeding box, a zero-electricity terracotta capillary watering spike, a mini mechanical float valve, a pheromone fruit-fly trap, a battery-free analog soil moisture probe, or a perforated rabbit footrest).
3. **Avoid generic everyday commodities:** Do not default to obvious, ubiquitous staples viewers already take for granted (plain buckets, basic tarps, ordinary shelving racks, standard pots, generic seeds, or raw timber) unless the user explicitly supplies one as the hero item.
4. **Visible cutaway payoff:** The hero item must visibly solve a real, concrete failure inside the episode's cutaway animation—earning organic curiosity toward the caption and pinned comment while keeping the video 100% editorial with zero spoken affiliate CTA.
5. **Automatic Shopee search keywords on bare `--affiliate` discovery:** Whenever bare `--affiliate` (or `--affiliate=auto`) is active during topic discovery or topic listing (without a pinned `--affiliate=<product-id>` or already-supplied product details), **always** include **1 proposed unexpectedly useful hero product**, its short "aha!" visual payoff, and **concrete Shopee Indonesia search keywords** for every candidate in the topic list—without waiting for the user to ask for keywords separately.

## Board catalog (`boards/<slug>/AFFILIATE.json`)

Reusable board products live in `boards/<slug>/AFFILIATE.json` (UTF-8 JSON, 2-space indent, `schema_version: 1`, `provider: "shopee"`). Manage and validate the catalog via `.agents/skills/shortform-production/scripts/affiliate.py`:

```bash
python .agents/skills/shortform-production/scripts/affiliate.py validate <board-slug>
python .agents/skills/shortform-production/scripts/affiliate.py list <board-slug>
python .agents/skills/shortform-production/scripts/affiliate.py match <board-slug> --query "<topic or components>" --limit 3
python .agents/skills/shortform-production/scripts/affiliate.py add <board-slug> \
  --id <product-slug> \
  --name "<Clean Product Name>" \
  --category <category> \
  --url "https://s.shopee.co.id/..." \
  --specs "<Concise functional specs>" \
  --use-case "<build use case>" \
  --visual-notes "<Physical shape/color cues for illustration>"
```

Each entry in `products` uses:
- `id`: unique lowercase slug (`^[a-z0-9][a-z0-9-]{0,63}$`)
- `name`: clean product name without rupiah prices
- `category`: functional group (e.g. `lining`, `shading`, `aeration`, `plumbing`, `pest-control`, `growing-media`, `containers`, `tools`)
- `use_cases`: non-empty list of relevant backyard build use cases
- `shopee_url`: verified HTTPS Shopee URL
- `functional_specs`: concise working specifications extracted from user-pasted text or screenshot
- `visual_notes`: physical shape, material, and color cues so storyboard and animation depict the item accurately without promotional logos
- `active`: boolean (`true` to allow matching)
- `added_at`: `YYYY-MM-DD`

Ad-hoc products provided only for one episode do not have to be added to `AFFILIATE.json` unless the user asks to save them, though they must pass the same URL and spec rules.

## Authenticated portal query (Playwright)

When Shopee Affiliate Open API credentials are unavailable, `affiliate.py` (backed by `shopee_browser.py`) can query the user's own authenticated **`affiliate.shopee.co.id`** portal using vanilla Playwright (no stealth/evasion patches, no public `shopee.co.id` scraping, and no CAPTCHA solving). Run portal commands with the Python interpreter that has `playwright` installed (for example `/home/jolley/apps/content-engine/.venv/bin/python`).

### Connection modes

1. **Chrome CDP (recommended — lowest friction & works from headless servers):**
   - Start desktop Chrome on the user's machine with `--remote-debugging-port=9222` and a dedicated `--user-data-dir` (Chrome 136+ requires a non-default profile directory for remote debugging). Log into `https://affiliate.shopee.co.id` and keep two tabs open: `https://affiliate.shopee.co.id/offer/product_offer` (for `search`) and `https://affiliate.shopee.co.id/offer/custom_link` (for `shorten`). Keeping both tabs open avoids full-page `page.goto()` reloads that can trigger Shopee traffic verification.
   - Convenience laptop launchers handle Chrome startup, both portal tabs, and SSH reverse forwarding in one command:
     - macOS/Linux: `.agents/skills/shortform-production/scripts/shopee_cdp_tunnel.sh <user>@<vm-host>` (or `--no-ssh` locally)
     - Windows PowerShell: `.agents/skills/shortform-production/scripts/shopee_cdp_tunnel.ps1 <user>@<vm-host>` (or `-NoSsh` locally)
   - Pass `--cdp-url http://127.0.0.1:9222` or configure `SHOPEE_BROWSER_CDP_URL` in Doppler/`.env`.
   - Commands reuse matching open portal tabs when available (and never close the user's browser or reused tabs; if a newly opened tab hits login/CAPTCHA, it is left open so the user can complete verification directly).
   - Note: Shopee Indonesia's Custom Link `Sub_id` tags accept alphanumeric characters (`a-z`, `A-Z`, `0-9`) only; `affiliate.py` automatically converts hyphenated slugs (e.g. `budidaya-di-halaman` → `budidayaDiHalaman`).
2. **Local persistent Playwright profile (for machines with a GUI display):**
   - Run `browser-login` once to sign in manually in a visible Chromium window; the session is persisted outside Git (default `~/.cache/content-engine/shopee-affiliate-profile`, configurable via `--profile-dir` or `SHOPEE_BROWSER_PROFILE_DIR`).

### Portal commands

```bash
# 1. Verify connection and login state
python .agents/skills/shortform-production/scripts/affiliate.py browser-status --cdp-url http://127.0.0.1:9222

# (Profile mode only, GUI required) Manual one-time login
python .agents/skills/shortform-production/scripts/affiliate.py browser-login

# 2. Optional one-time calibration check if Shopee changes portal markup/endpoints
python .agents/skills/shortform-production/scripts/affiliate.py browser-probe --cdp-url http://127.0.0.1:9222 --keyword "thermostat digital" --include-custom-link

# 3. Search product offers (observes portal JSON first, DOM fallback second)
python .agents/skills/shortform-production/scripts/affiliate.py search \
  --cdp-url http://127.0.0.1:9222 \
  --keyword "thermostat digital w3001" \
  --sort commission \
  --xtra-only \
  --min-rating 4.7 \
  --min-sales 50 \
  --limit 10 \
  --download-images /tmp/shopee-thumbs

# 4. Generate a tracked s.shopee.co.id shortlink via /offer/custom_link
python .agents/skills/shortform-production/scripts/affiliate.py shorten \
  --cdp-url http://127.0.0.1:9222 \
  --shop-id 123456789 \
  --item-id 23456789012 \
  --sub-id budidaya-di-halaman \
  --sub-id inkubator-telur

# 5. Shorten (when given a raw product URL or shop/item IDs) and save directly to boards/<slug>/AFFILIATE.json
python .agents/skills/shortform-production/scripts/affiliate.py import-item budidaya-di-halaman \
  --cdp-url http://127.0.0.1:9222 \
  --shop-id 123456789 \
  --item-id 23456789012 \
  --episode inkubator-telur \
  --id thermostat-w3001 \
  --name "Thermostat Digital W3001 220V" \
  --category tools \
  --specs "Digital temperature controller 220V AC with waterproof probe sensor" \
  --use-case "penetasan telur otomatis" \
  --visual-notes "White rectangular module with red LED display and metal probe wire"
```

### Handling login / OTP / CAPTCHA gates

- Whenever Shopee redirects to login, prompts for OTP, or shows a verification/CAPTCHA challenge, `affiliate.py` stops immediately and outputs JSON with `"status": "needs_human_action"` and **exit code `2`**.
- Do **not** retry in a loop or attempt to bypass/solve the gate. Report the blocker and URL to the user so they can complete login or verification directly in their visible Chrome window, then resume once confirmed.
- Portal results provide title, price range, sales, rating, commission rate, shop tier, thumbnail image (`--download-images` can be inspected with `read_file` for `visual_notes`), and tracked shortlinks; they do **not** replace verified `functional_specs`. Never fabricate detailed store specs beyond what is verified from the listing title, product photo, user input, or technical research.

## Persist the snapshot in `EPISODE.md`

Resolve affiliate items at intake/brief (or during `topic-selection` for product-first runs, or before `content_package` for topic-first matching) and persist a snapshot in `EPISODE.md`:

```text
affiliate_mode: active (topic-first | product-first | package-retrofit)
affiliate_source: board_catalog | ad_hoc | mixed
board_affiliate_file: boards/<slug>/AFFILIATE.json
board_affiliate_sha256: <sha256 when board catalog used>
affiliate_products:
  - id: <slug>
    name: <Clean Product Name>
    shopee_url: https://s.shopee.co.id/...
    functional_specs: <specs>
    visual_notes: <visual cues>
    role: hero | complement
```

Resume keeps the recorded `affiliate_products` snapshot unless the user explicitly edits it. Later edits to `AFFILIATE.json` do not silently mutate existing episodes.

## Editorial and visual boundaries

Follow the selected board's `EDITORIAL.md` (for `budidaya-di-halaman`, see `Optional Shopee affiliate references`):
- **Inside the video:** keep narration 100% editorial with **no spoken affiliate/link CTA**, no store names, and no brand hype. Name the component naturally by its functional type and traits, reflect `visual_notes` in storyboard/animation staging, and keep any income/harvest scene strictly focused on harvest value (never mix product purchase prices into the harvest price tag).
- **In `CONTENT_PACKAGE.md`:**
  - Keep the board's shared caption unchanged across all accounts (within the board's character and hashtag limits—for `budidaya-di-halaman`: ≤ 2,200 chars, ≤ 5 hashtags, no `#ad` or `#affiliate` hashtags).
  - Add a compact `Perlengkapan yang dipakai:` list of the 1–3 items and their verified Shopee URLs **without rupiah prices**.
  - Add a plain Shopee affiliate disclosure sentence inside the caption's `Catatan:` paragraph (e.g. `Tautan perlengkapan di atas merupakan tautan afiliasi Shopee.`).
  - Include a ready-to-copy `### Pinned Comment` fenced text block containing the same 1–3 items, valid Shopee URLs, and a brief affiliate note.

## Verification before completion or Drive upload

Before completing `content_package` or uploading an affiliate-enabled production in `drive_upload`, run:

```bash
python .agents/skills/shortform-production/scripts/affiliate.py check-package productions/<slug>/CONTENT_PACKAGE.md \
  --expected-url "https://s.shopee.co.id/..."
```

Repeat `--expected-url` for every snapshotted item in `EPISODE.md`. Fix any reported error (placeholder text, invalid/non-Shopee URL, > 3 items, rupiah price on an affiliate line, missing disclosure, missing Pinned Comment, caption length, or forbidden hashtag) before marking `content_package` complete or uploading to Google Drive.

## Package-only retrofit on existing exports

Because affiliate videos carry no spoken link CTA, an already-exported episode can add affiliate references via a package-only revision:
1. Verify each selected product (1–3 items, valid Shopee URLs) is genuinely depicted in the delivered video.
2. Record the `affiliate_products` snapshot in `EPISODE.md` with `affiliate_mode: active (package-retrofit)`.
3. Update `CONTENT_PACKAGE.md` (Shared Caption + Pinned Comment) and pass `affiliate.py check-package`.
4. Do not re-render video or audio.
