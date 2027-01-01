# Jane Wu · ArtCraft — site README

A bilingual (English / 繁體中文) static website for Jane Wu ArtCraft Studio, a contemporary Lingnan craft studio. No build step, no framework, no server: three files and an assets folder.

---

## 1 · What's in the folder

```
index.html        Page structure + English fallback copy + <head> metadata
styles.css        All visual design (type, palette, layout, motion)
script.js         Bilingual strings, language switch, stitched fan, gallery viewer, form
check-i18n.js     Copy checker — run before every publish (Node, no installs)
README.md         This file
assets/
  images/         hero-material.jpg, detail-stitches.jpg, gallery-01…12.jpg,
                  og-image.jpg, favicon.svg
  fonts/          Newsreader, Source Sans 3, LXGW WenKai TC (only the characters used)
  video/          process-loop.mp4 (optional — section hides itself if absent)
```


---

## 2 · Run it locally

From the site folder:

```bash
python3 -m http.server 8000
```

Then open <http://localhost:8000>.

Any static server works (`npx serve`, VS Code Live Server). Opening `index.html` directly by double-click mostly works too, but a local server is closer to the live site — fonts, the optional video and language memory all behave as they will in production.

**Reset the language** (the site remembers the last choice): in the browser console run `localStorage.removeItem("jw-lang")` and reload. With no saved choice, Chinese-language browsers open in 繁中 and all others in English.

---

## 3 · How the two languages work

Every piece of visible text in `index.html` carries a key:

```html
<p class="hero-subtitle" data-i18n="heroSubtitle">Hand-embroidered objects …</p>
```

`script.js` holds the same key in two blocks, `STRINGS.en` and `STRINGS.zh`. When a visitor presses 中文 / EN, the script swaps every keyed element to that language.

Attribute types:

| Attribute | Swaps | Used for |
|---|---|---|
| `data-i18n` | plain text | almost everything |
| `data-other` | the same key in the *other* language | the second face beside each heading; fills itself |
| `data-i18n-label` | `aria-label` | the fan drawing |
| `data-i18n-alt` | image `alt` | every photo (gallery alt text is also the caption in the viewer) |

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
- **Chinese line breaks** are handled automatically for `<p>` text: `script.js` (`keepWords`) keeps words whole and the closing six characters together, using invisible word joiners at display time. Write Chinese strings normally.
- **Opening language:** a saved choice wins. Otherwise Chinese-language browsers open in 繁中 and all others in English.
- **English widows** are handled in CSS with `text-wrap: pretty`.

### Things not to touch while editing copy

Class names, IDs, element order, `styles.css`, and image paths. Copy edits are text-only.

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
| `script.js` | `keepWords` helper for Chinese line breaks (display only) |

---

### December 2026: design pass (v4)

- **Idea:** double-sided embroidery. English and Chinese are the two faces of one cloth, so every heading shows both and the language switch makes them trade places.
- **Color:** the cream page gives way to the cocoa paper of the photographs, plain silk white and verdigris. Gold is kept for metal and thread; peony marks errors.
- **Removed:** small caps labels and gold lines above headings, empty photo boxes, the five icon columns, fade-in on scroll.
- **Added:** a fan that is stitched stage by stage in "How a piece is made", a gallery viewer, a four-question form with optional details, buttons that preset the inquiry type.
- **Photos:** the watermarked `collection-wearable.jpg` is deleted; `gallery-03.jpg` shows the same earrings. `gallery-08` to `10` are off the page (branded-looking box and bag) but still in the folder.
- **Copy:** headings in sentence case; Studio, Collections, Materials, Trade and form text shortened. Chinese labels moved to Hong Kong usage (訂製, 查詢, 紋樣). The hero headline and subtitle, the wearable, craft and contact paragraphs, and the footer line are unchanged.
- **Fonts:** self-hosted, so the page does not depend on Google Fonts.

---

## 7 · Before going public

- [ ] **Studio email.** `script.js` → `STUDIO_EMAIL` is still `REPLACE-WITH-STUDIO-EMAIL@example.com`. The inquiry form opens an email to this address, so the site isn't launch-ready until it's real.
- [ ] **Photography rights (launch blocker).** Confirm usage rights for every product photograph, including the unmarked ones: one image from the same shoot carried a third-party watermark.
- [ ] **JSON-LD description** in `<head>` still reads "…for contemporary gifting and display." It was left out of the December pass on purpose; approve a revision separately if wanted.
- [ ] **Still to shoot.** Home and desk, pieces for display, custom gifts; and `gallery-08` to `10` again on plain grounds. When they arrive, delete the `colNote` line in Collections. Five necklace images stay out until exact-product composites are ready.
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
- Watch for: Chinese lines breaking awkwardly or leaving a single character on the last line, English running noticeably longer than its neighbors, the two faces trading places cleanly on toggle, no errors in the browser console.

**Creative run** — does it sound right?
- Read only the changed lines, aloud, in both languages.
- Test each against the five guardrails above.
- Ideally have someone who didn't write the lines do this read.

---

## 9 · Publishing

The site is plain static files. Any static host works — upload the whole folder with `index.html` at the root. There is no server code and no database; the inquiry form sends nothing and stores nothing, it only opens the visitor's own email app.

---

## 10 · The Chinese display font

`assets/fonts/wenkai-tc-subset.woff2` holds only the characters the site uses. If new Chinese copy needs others, the checker lists them; they still show, in a system font. To add them, put the characters in `assets/fonts/wenkai-characters.txt` and, with [LXGW WenKai TC](https://github.com/google/fonts/tree/main/ofl/lxgwwenkaitc) downloaded:

```bash
pip install fonttools brotli
pyftsubset LXGWWenKaiTC-Regular.ttf --text-file=assets/fonts/wenkai-characters.txt \
  --flavor=woff2 --layout-features='*' --output-file=assets/fonts/wenkai-tc-subset.woff2
```

---

## Image replacement guide

Replace the file, keep the name.

| Path | Status | Content |
|---|---|---|
| `assets/images/hero-material.jpg` | ✅ real | Fan brooches (hero) |
| `assets/images/detail-stitches.jpg` | ✅ real | Close crop of `gallery-04` (Craft and materials) |
| `assets/images/gallery-01.jpg` … `gallery-12.jpg` | ✅ real | `03` in Collections; `01 02 04 05 06 07 11 12` in Gallery; `08 09 10` not shown |
| `assets/images/og-image.jpg` | ✅ generated | 1200×630 social image from the hero asset |
| `assets/video/process-loop.mp4` | ⬜ optional | Muted process loop (auto-detected) |
| `assets/images/favicon.svg` | ⬜ placeholder mark | Final brand mark |

When adding or replacing an image, update its alt text in both languages: English in `index.html`, both languages in `script.js` (keys ending in `Alt`).
