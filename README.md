# JaneWu.ArtCraft — GitHub Preview Candidate

The bilingual (EN / 繁體中文) website foundation for **Jane Wu ArtCraft Studio / Jane Wu 文創藝術工作室** — v2 direction (70% international editorial · 20% contemporary Eastern character · 10% restrained Art Deco) with the v3 final polish applied: a softer editorial type system, a visual Making Process sequence, and restrained gray-blue-green grounds for Process and Contact.

A static, GitHub Pages–ready single-page site. No framework, no package manager, no build step, no backend.

> ⚠️ **Public launch is blocked** until the items under "Still Needed Before Public Launch" are resolved — most critically the placeholder studio email.

---

## Contents

```
index.html            All markup (English is the no-JS default)
styles.css            v3 design system + responsive layout + motion
script.js             Bilingual strings, language toggle, nav, reveals,
                      optional process video, form
assets/images/        Photography, process diagrams (SVG), og-image, favicon
assets/video/         Drop-in slot for the optional process-loop.mp4
README.md             This file
```

## Run it

- **Locally:** double-click `index.html`.
- **GitHub Pages:** push the folder to a repository, Settings → Pages → deploy from the branch root.

Web fonts (Newsreader, Source Sans 3, LXGW WenKai TC, Noto Serif TC, Noto Sans TC) load from Google Fonts when online and fall back to system faces offline.

---

## Preview Candidate Update

This candidate preserves the approved v3 design and replaces the four-image
working gallery with twelve factual product photographs selected from the 2026
archive. Every gallery file is a deterministic crop and web export of the
original photograph; no AI-redrawn product is included. The twelve lazy-loaded
gallery images total approximately 3 MB.

The gallery now represents embroidered earrings, brooches, hair accessories,
gift-boxed charms, and bag charms. The five necklace/background-rebuild
candidates remain outside this preview until exact-product composites are
ready. Home & Desk, Signature Display, and Custom Business Gifts still use
deliberate placeholders because the supplied archive does not yet establish
those categories photographically.

## v3 Change Summary

**Typography (softer editorial system)** — Bodoni Moda and Manrope replaced. English: Newsreader (regular + italic, moderate contrast) for display headlines; Source Sans 3 (regular and medium only — no heavy weights anywhere) for body, navigation, labels, buttons, and forms. Traditional Chinese: LXGW WenKai TC for display headings, loaded from Google Fonts with Noto Serif TC as the declared fallback; Noto Sans TC (regular/medium) for body and interface. Chinese headings gained more generous line height (1.42–1.5) with restrained tracking. Italics appear only in short English emphasis; no all-caps sentences; wordmark tracking stays modest.

**Making Process as a visual sequence** — The text list is now five stages read left-to-right on desktop and as a swipeable snap-scroll strip below ~980px. Each stage pairs a restrained original line diagram (see `assets/images/process-01…05-*.svg` — interpretive drawings, deliberately not documentary: no artisan, hands, workshop, machinery, or certification) with its short approved bilingual caption; the one-sentence "no two pieces follow the same path" caveat remains. An optional muted looping video slot (`assets/video/process-loop.mp4`) sits above the sequence: it appears only after the file proves playable, autoplays muted for most visitors, offers play controls instead of autoplay under `prefers-reduced-motion`, and is removed entirely when the file is absent — the page never shows a broken player.

**Gray-blue-green grounds** — Making Process and Contact moved from ink to oxidized-bronze/celadon-shadow tones: process `#5C706B` (the suggested `#667B76` darkened slightly so warm-ivory body text passes WCAG AA at 4.6:1), contact `#526A66` as specified (5.1:1), with `#405753` as the hover/focus tone. Antique gold now serves only rules, borders, and decorative numerals on these grounds — it cannot pass AA as text there, so form labels are warm ivory. Form fields sit on translucent warm-ivory surfaces with fine gold borders, solid readable placeholders, and a deeper-tone focus state. The footer stays ink-dark so the page keeps a clear ending.

**Unchanged by instruction** — Hero layout and approved headline; Studio Story placement; the four collection families; the material index and careful claims; Trade & Custom before Gallery; all deferred features; the email launch blocker; bilingual synchronization; every graceful fallback; the v2 spacing, proportions, and page density.

## Process media instructions

- **Diagrams:** `assets/images/process-01-motif.svg` … `process-05-finishing.svg` — lightweight (~1 KB each), transparent, ivory/gold line work sized 240×200. Replace with real process photography later by swapping each `<img class="step-art">` source; the layout holds.
- **Optional loop video:** place a muted, seamlessly-looping H.264 MP4 at `assets/video/process-loop.mp4` (≤ ~6 MB recommended). No code changes needed — `script.js` detects and reveals it. See `assets/video/README.txt`.

## v2 Change Summary

**Typography** — Cormorant + Marcellus replaced. English: Bodoni Moda for major display headlines only; Manrope for navigation, labels, body, buttons, and forms. Chinese: Noto Serif TC for display headings; Noto Sans TC for everything else. Wordmark tracking reduced to a restrained mixed-case setting; long all-caps phrases removed (buttons and CTAs are now sentence case; uppercase survives only in short editorial eyebrows).

**Hero** — Approved headline, subtitle, and CTAs unchanged and fully live HTML. The split editorial composition is preserved on wide screens but the hard division is softened: the photograph now bleeds toward the type through an ivory gradient, the whole hero sits on warm ivory instead of ink, and a fine antique-gold rule closes the section. The portrait photo is never force-cropped to full-bleed; both brooches stay visible at every width. Mobile shows a 40svh image band, then headline — no oversized empty image area.

**Hierarchy** — Now Hero → Studio Story → Collections → Craft & Materials → Making Process → Trade & Custom → Gallery → Contact. The v1 intro and About copy are merged verbatim into one editorial Studio Story near the top. Navigation trimmed to six items: Studio · Collections · Craft · Trade & Custom · Gallery · Contact.

**Craft & Materials** — Materials presented as a quiet editorial index (three confirmed rows: embroidery; silk/glass/rattan/metal; selected woods and wood-framed pieces) with the approved variance note beneath. No feature cards, no new material claims.

**Making Process (new)** — Five cautious stages (motif, material selection, embroidery, assembly, finishing) introduced by "No two pieces follow exactly the same path." Set as a dark editorial band with gold numerals. The list markup is ready to take a `<figure>` per step when real process photography exists — none is invented now.

**Collections** — The four confirmed families are unchanged, each now carrying a small descriptor tag (Jewelry · Accessories / Interior objects / Display works / Gifting programs) beneath which the approved copy sits. **Asset honesty:** only the butterfly-earring photo (genuinely wearable jewelry) illustrates a collection. The gold-thread pendant and bag-charm photos no longer masquerade as "signature display pieces" or proof of a custom-gifting program — they moved to the gallery with accurate bilingual alt text (`gallery-03.jpg`, `gallery-04.jpg`). Home & Desk, Signature, and Custom show one deliberate material placeholder each.

**Gallery** — Renders the four real photographs plus exactly two deliberate "Further works to come" tiles. The ten broken `gallery-03…12` references are gone.

**Assets** — `og-image.jpg` (1200×630) generated from the supplied hero photograph: full photo fitted to height (both brooches visible) over a blurred self-background, finished with a single gold rule — no added text or claims. `collection-home.jpg` reference removed until a real image exists.

**Deferred by design** — No DIY kits, shipping promises, porcelain/Guangcai categories, prices, or ecommerce controls.

**Preserved from v1** — All approved copy verbatim; the factual guardrails; the ivory/ink/kraft/celadon/gold palette; the gold-thread signature (now with a quiet stepped echo — the 10% deco); draw·lift·sweep·settle motion, each running once; full reduced-motion support; bilingual switching with localStorage persistence; the honest `mailto:` form; keyboard access and focus states; static architecture.

---

## Still Needed Before Public Launch

1. **Studio email** — `STUDIO_EMAIL` in `script.js` is still `REPLACE-WITH-STUDIO-EMAIL@example.com`. The inquiry form cannot reach anyone until this is real. *(Launch blocker.)*
2. **Photography rights** — Confirm usage rights/licensing for all supplied product photographs (some carry a third-party watermark in the corner) before public deployment. *(Launch blocker.)*
3. **Missing product photography** — Real images for: Home & Desk Objects, a genuine Signature display piece (double-sided embroidery / screen / wood-framed work), and a Custom Business Gifts visual that doesn't overstate the program.
4. **Catalog link or PDF** — "Request catalog" currently routes to the inquiry form; decide whether a downloadable catalog will exist and where it lives.
5. **Extended gallery production** — The first twelve-image gallery is selected. Five necklace/background-rebuild candidates remain reserved until exact-product composites are ready.
6. **Domain & metadata** — Once the URL is confirmed: add `og:url`, `<link rel="canonical">`, and a `url` field in the JSON-LD.
7. **Favicon** — Replace the placeholder thread mark in `assets/images/favicon.svg` with the final brand mark.
8. **Location** — Still deliberately omitted per the content guardrails; add only when confirmed, never as a bracketed placeholder.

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

## Bilingual system

Unchanged mechanics from v1: one `STRINGS` object in `script.js` (`en`, `zh`), `data-i18n` / `data-i18n-html` / `data-i18n-alt` attributes, single visible language (brand name and language control excepted), `<html lang>` + title + meta description updated on switch, choice persisted as `jw-lang` in localStorage. **Spanish later:** add an `es:{…}` block mirroring the `en` keys and extend the toggle; no markup changes needed.

## Accessibility & quality checklist (verified)

- Semantic landmarks, skip link, visible focus states, keyboard-operable nav, menu, and language control
- One `h1`, ordered headings, bilingual alt text on all real photography
- Contrast-checked label color on light grounds (`--celadon-deep`)
- Responsive at ~375 / 768 / 1440 / wide; EN and ZH headings fit on mobile
- Content fully visible with JavaScript disabled; `prefers-reduced-motion` disables all animation
- Lazy-loaded below-the-fold images; zero references to nonexistent files
- Structured data limited to confirmed facts
