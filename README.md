# Jane Wu · ArtCraft — site README

A bilingual (English / 繁體中文) static website for Jane Wu ArtCraft Studio, a contemporary Lingnan craft studio. No build step, no framework, no server: three files and an assets folder.

---

## 1 · What's in the folder

```
index.html        Page structure + English fallback copy + <head> metadata
styles.css        All visual design (type, palette, layout, motion)
script.js         Bilingual strings, language toggle, nav, reveals, mailto form
check-i18n.js     Copy checker — run before every publish (Node, no installs)
README.md         This file
assets/
  images/         hero-material.jpg, collection-*.jpg, gallery-01…12.jpg,
                  process-01…05 *.svg, og-image.jpg, favicon.svg
  video/          process-loop.mp4 (optional — section hides itself if absent)
```

Missing photos are fine: each image falls back to the "Photography in preparation" placeholder automatically.

---

## 2 · Run it locally

From the site folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Any static server works (`npx serve`, VS Code Live Server). Opening `index.html` directly by double-click mostly works too, but a local server is closer to the live site — fonts, the optional video and language memory all behave as they will in production.

**Reset the language** (the site remembers the last choice): in the browser console run `localStorage.removeItem("jw-lang")` and reload. The site always starts in English for a first-time visitor.

---

## 3 · How the two languages work

Every piece of visible text in `index.html` carries a key:

```html
<p class="hero-subtitle" data-i18n="heroSubtitle">Hand-embroidered objects …</p>
```

`script.js` holds the same key in two blocks, `STRINGS.en` and `STRINGS.zh`. When a visitor presses 中文 / EN, the script swaps every keyed element to that language.

Three attribute types:

| Attribute | Swaps | Used for |
|---|---|---|
| `data-i18n` | plain text | almost everything |
| `data-i18n-html` | inner HTML | the hero headline only (it carries line-animation spans) |
| `data-i18n-alt` | image `alt` | every photo and process diagram |

`htmlTitle` and `metaDescription` are swapped by the script too; `og:title` and `og:description` are static in `<head>` and stay English (social cards are read by crawlers, not visitors).

---

## 4 · Updating copy — the workflow

Every text change touches **up to four places**. Miss one and the page shows the old line for a split second, or in one language only.

1. **`script.js` → `STRINGS.en`** — the new English string.
2. **`script.js` → `STRINGS.zh`** — the paired Traditional Chinese string, same key.
3. **`index.html`** — the English fallback text inside the element with that `data-i18n` key. It must match `STRINGS.en` exactly.
4. **`index.html` `<head>`** — only if you changed `htmlTitle` or `metaDescription`:
   - `htmlTitle` → `<title>` and `og:title`
   - `metaDescription` → `<meta name="description">` and `og:description` (og keeps the first sentence, without the "Trade and custom inquiries welcome." tail)

Then run the checker:

```bash
node check-i18n.js
```

- **✓ No errors** — fallbacks, metadata and both languages are in sync.
- **✗ errors** (exit code 1) — a key is missing from one language, or an English fallback doesn't match `STRINGS.en`. Fix before publishing.
- **! warnings** — non-US spelling, a guardrail word, or the placeholder email. Read them and decide; they don't block.

### Adding a new line of text

Add the element to `index.html` with a new `data-i18n="yourKey"`, add `yourKey` to **both** `STRINGS.en` and `STRINGS.zh`, then run the checker. It fails if either language is missing the key.

### Adding Spanish later

Add an `es: { … }` block after `zh` in `STRINGS`, with every key. The switching code needs no change beyond deciding how the toggle cycles; the checker will list any key the new block is missing.

### Typesetting conventions

- **Em dashes in English** are spaced, with a non-breaking space before the dash so it never starts a line: ` — ` in `script.js`, `&nbsp;— ` in `index.html`.
- **Chinese paragraphs** keep their last four characters together automatically. `script.js` (`keepTail`) joins them with invisible word joiners at display time, for `<p>` elements in Chinese only. Write Chinese strings normally; don't add joiners by hand.
- **English widows** are handled in CSS with `text-wrap: pretty` (see the checklist in section 7).

### Things not to touch while editing copy

Class names, IDs, element order, `styles.css`, image paths and the animation spans inside `heroHeadline`. Copy edits are text-only.

---

## 5 · Voice and copy guardrails

Use these for every future line, in both languages.

1. **Lead with the material, not the market.** Thread, silk, light, hand and surface come before "gifting", "boutiques" or "buyers". Commercial detail lives in Trade & Custom and Contact.
2. **Keep the hedges.** "Informed by", "draws on", "vary by piece" stay. Never upgrade to "handmade heirloom", "one-of-a-kind", "master artisan", "certified", "award-winning" or "intangible cultural heritage / 非遺". "Hand-embroidered" and "stitched by hand" are confirmed and fine.
3. **Continuity over superlative.** Prefer quiet verbs of continuity ("carried into", "settle into", "走進", "取法") to "timeless", "luxury", "exquisite", "傳遞東方之美" — and vary them; the same verb twice on one page becomes a tic.
4. **Match temperature across languages.** If the English is plainspoken, the Chinese doesn't grandstand. Calm answers calm.
5. **Ground Lingnan lightly.** A living reference, not a museum caption — suggest the roots, don't lecture.

**Spelling:** US English throughout — `jewelry`, `color`, `catalog`.
**Chinese:** elegant, contemporary Traditional Chinese natural to a Hong Kong reader; avoid stock phrasing, translated-sounding syntax, and Taiwan or Mainland register. Put the noun first rather than stacking description in front of it (手工刺繡器物，取材自… not 汲取…靈感的手工刺繡器物).

| Prefer (HK) | Avoid |
|---|---|
| 訂製 | 客製 |
| 查詢 / 聯絡 | 洽詢 |
| 紋樣 / 圖案 (motif) | 圖騰 (totem) |
| 衣著 | 穿搭 |
| 顧客 | 受眾 |
| 精品店 / 畫廊 | 買手店 / 藝文空間 |
| 計劃 | 計畫 |

The checker flags the most common guardrail words in both languages, but it can't judge tone — a human read is still the real test.

---

## 6 · Change log

### December 2026 — editorial copy pass

Nine elements refined for a calmer, more tactile, less commercial voice. No layout, CSS, asset or behavior changes.

| Key | Languages changed |
|---|---|
| `metaDescription` (+ `<meta name="description">`, `og:description`) | EN, 繁中 |
| `heroEyebrow` | EN, 繁中 |
| `heroSubtitle` | EN, 繁中 |
| `stBody1` | EN, 繁中 |
| `colWearBody` | EN, 繁中 |
| `craftBody` | EN, 繁中 |
| `tradeTitle` | 繁中 only (EN "Partner With Us." kept) |
| `conBody` | EN, 繁中 |
| `footLine` | EN, 繁中 |

Deliberately unchanged: the hero headline (*Wearable Art. Timeless Blessings.* / *佩戴於身的藝術與祝福*), navigation, all CTAs, form text, alt text, gallery text and the Making Process section.

### December 2026 — second pass (flow, Hong Kong register, typesetting)

After a line-break audit and an independent review. Removed the repeated "carry … into contemporary" phrasing, softened two overclaims ("lineage", "Lingnan craft"), moved the Chinese to Hong Kong usage with noun-first sentences, and added typesetting fixes.

| Key | Change |
|---|---|
| `heroEyebrow` | EN "lineage" → "references"; 繁中 嶺南意象 · 當代工藝 |
| `heroSubtitle` | EN non-breaking space before dash; 繁中 noun-first rewrite |
| `metaDescription` | 繁中 matches new subtitle; 訂製查詢 |
| `stBody1` | 繁中 only: 紋樣, HK vocabulary, no added claims |
| `stBody2` | EN opens "The studio explores…"; 繁中 shorter clauses, 紋樣 |
| `colWearBody` | EN "keep a wish close"; 繁中 adds 配件, 衣著 |
| `craftBody` | EN "settle into everyday objects"; 繁中 取法, 融入 |
| `tradeTitle` | 繁中 與我們合作。 |
| `conBody` | 繁中 顧客, 計劃 |
| `galBody` | EN "jewellery" → "jewelry" |
| `footLine` | EN "Lingnan references, stitched into contemporary life"; 繁中 嶺南意象，繡入當代生活 |
| `og:locale:alternate` | `zh_TW` → `zh_HK` |
| `script.js` | `keepTail` helper for Chinese paragraph last lines (display only) |

---

## 7 · Before going public

- [ ] **Studio email.** `script.js` → `STUDIO_EMAIL` is still `REPLACE-WITH-STUDIO-EMAIL@example.com`. The inquiry form opens an email to this address, so the site isn't launch-ready until it's real.
- [ ] **Photography rights (launch blocker).** Confirm usage rights for every supplied product photograph; some carry a third-party watermark in the corner.
- [ ] **JSON-LD description** in `<head>` still reads "…for contemporary gifting and display." It was left out of the December pass on purpose; approve a revision separately if wanted.
- [ ] **English widows (one CSS line).** Add to `styles.css`, near the base paragraph styles:
  ```css
  p { text-wrap: pretty; }
  ```
  Measured with the site fonts, this clears every single-word last line in the English. Browsers that don't support it ignore it.
- [ ] **Locked Chinese labels still in Taiwan register.** These were kept unchanged on purpose and now sit beside Hong Kong copy: 商務與客製 (nav), 洽談客製 / 商務洽詢 (CTAs), 商務禮贈與客製 (collection title), 客製合作 (form option), 合作洽詢 (email subject), 圖騰 and 汲取…靈感 in the Making Process (`prEyebrow`, `pr1Title`, `pr1Body`, `pr1Alt`, `pr3Body`). Two body paragraphs outside both passes also carry it: `tradeBody` (客製, 洽詢) and `colCusBody` (受眾). Approve a label pass to move them to 訂製 / 查詢 / 紋樣 / 顧客.
- [ ] **Photography.** Replace placeholders in `assets/images/` as shoots come in — same filenames, no code changes.
- [ ] **Still to shoot.** Home & Desk Objects, a Signature display piece, and Custom Business Gifts. These use deliberate placeholders. Five necklace images stay out until exact-product composites are ready.
- [ ] **Catalog.** "Request catalog" opens the inquiry form. Decide whether there will be a PDF and where it lives.
- [ ] **Domain and metadata.** Once the final URL is set, add `og:url`, `<link rel="canonical">` and a JSON-LD `url`.
- [ ] **Favicon.** `assets/images/favicon.svg` is a placeholder mark.
- [ ] **Location.** Left out on purpose until confirmed.
- [ ] `node check-i18n.js` shows no errors.
- [ ] Visual pass in both languages (below).

---

## 8 · Verification — the double run

Do both after any copy change, before publishing.

**Visual run** — does it look right?
- Load the page at desktop width (~1440 px) and phone width (~390 px).
- Toggle to 中文 and back. Check the hero, each section lede and the footer in both languages.
- Watch for: Chinese lines breaking awkwardly or leaving a single character on the last line, English running noticeably longer than its neighbors, the headline animation replaying cleanly on toggle, no errors in the browser console.

**Creative run** — does it sound right?
- Read only the changed lines, aloud, in both languages.
- Test each against the five guardrails above.
- Ideally have someone who didn't write the lines do this read.

---

## 9 · Publishing

The site is plain static files. Any static host works — upload the whole folder with `index.html` at the root. There is no server code and no database; the inquiry form sends nothing and stores nothing, it only opens the visitor's own email app.

---

## Image replacement guide

Replace the file, keep the name. Missing files never show a broken icon; the kraft-and-thread placeholder appears instead.

| Path | Status | Content |
|---|---|---|
| `assets/images/hero-material.jpg` | ✅ real | Fan brooches (hero) |
| `assets/images/collection-wearable.jpg` | ✅ real | Butterfly earrings (Wearable Gifts) |
| `assets/images/gallery-01.jpg` … `gallery-12.jpg` | ✅ real | Earrings, brooches, hair accessories, gift-boxed and handbag charms |
| `assets/images/og-image.jpg` | ✅ generated | 1200×630 social image from the hero asset |
| `assets/images/process-01…05-*.svg` | ✅ original diagrams | Making Process sequence |
| `assets/video/process-loop.mp4` | ⬜ optional | Muted process loop (auto-detected) |
| `assets/images/favicon.svg` | ⬜ placeholder mark | Final brand mark |
| Home & Desk / Signature / Custom collection photos | ⬜ deliberate placeholders | Add `<img>` back inside each `.collection-photo` when supplied |

When adding or replacing an image, update its alt text in both languages: English in `index.html`, both languages in `script.js` (keys ending in `Alt`).
