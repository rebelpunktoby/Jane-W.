#!/usr/bin/env node
/* ═══════════════════════════════════════════════════════════════
   JANEWU.ARTCRAFT — check-i18n.js
   Run before every publish:   node check-i18n.js
   No dependencies. Reads index.html and script.js from this folder.

   ERRORS (exit code 1) — the site would show wrong or missing text:
     · a language block is missing a key that another block has
     · index.html uses a data-i18n key that script.js does not define
     · English fallback text in index.html differs from STRINGS.en
     · <title> / meta description differ from STRINGS.en

   WARNINGS (exit code 0) — review, then decide:
     · non-US spellings in English copy
     · guardrail words (overclaiming or luxury clichés)
     · Chinese characters missing from the display font
     · placeholder studio email still in place
   ═══════════════════════════════════════════════════════════════ */

"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const dir = __dirname;
const html = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const js = fs.readFileSync(path.join(dir, "script.js"), "utf8");

const errors = [];
const warnings = [];

/* ── Load STRINGS without running the browser code ─────────── */

const start = js.indexOf("var STRINGS = {");
const end = js.indexOf("\n  };", start);
if (start < 0 || end < 0) {
  console.error("Could not find the STRINGS block in script.js.");
  process.exit(1);
}
const STRINGS = vm.runInNewContext("(" + js.slice(start + "var STRINGS = ".length, end + 4) + ")");
const langs = Object.keys(STRINGS);
const en = STRINGS.en;

const decode = (s) =>
  s.replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

/* ── 1 · Every language has the same keys ─────────────────── */

const allKeys = new Set(langs.flatMap((l) => Object.keys(STRINGS[l])));
for (const l of langs) {
  for (const k of allKeys) {
    if (!(k in STRINGS[l])) errors.push(`STRINGS.${l} is missing key "${k}"`);
  }
}

/* ── 2 · index.html keys exist, and fallbacks match English ─ */

const seen = new Set();

for (const m of html.matchAll(/data-i18n="(\w+)"[^>]*>([^<]*)</g)) {
  const [, key, text] = m;
  seen.add(key);
  if (!(key in en)) { errors.push(`index.html uses data-i18n="${key}" but STRINGS.en has no such key`); continue; }
  if (decode(text) !== en[key]) errors.push(`Fallback mismatch for "${key}"\n      html: ${decode(text)}\n      js:   ${en[key]}`);
}

for (const m of html.matchAll(/data-(?:other|i18n-label)="(\w+)"/g)) {
  seen.add(m[1]);
  if (!(m[1] in en)) errors.push(`index.html uses "${m[1]}" in data-other or data-i18n-label but STRINGS.en has no such key`);
}

for (const m of html.matchAll(/data-i18n-html="(\w+)">([\s\S]*?)<\/h1>/g)) {
  const [, key, inner] = m;
  seen.add(key);
  if (!(key in en)) { errors.push(`index.html uses data-i18n-html="${key}" but STRINGS.en has no such key`); continue; }
  if (inner !== en[key]) errors.push(`Fallback mismatch for "${key}" (HTML markup differs)`);
}

for (const m of html.matchAll(/alt="([^"]*)"\s*data-i18n-alt="(\w+)"/g)) {
  const [, alt, key] = m;
  seen.add(key);
  if (!(key in en)) { errors.push(`index.html uses data-i18n-alt="${key}" but STRINGS.en has no such key`); continue; }
  if (decode(alt) !== en[key]) errors.push(`Alt-text mismatch for "${key}"\n      html: ${decode(alt)}\n      js:   ${en[key]}`);
}

/* ── 3 · Head metadata matches English ────────────────────── */

const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1];
if (title !== undefined && decode(title) !== en.htmlTitle) errors.push(`<title> differs from STRINGS.en.htmlTitle`);

const metaDesc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1];
if (metaDesc !== undefined && decode(metaDesc) !== en.metaDescription) errors.push(`<meta name="description"> differs from STRINGS.en.metaDescription`);

const ogDesc = (html.match(/<meta property="og:description" content="([^"]*)"/) || [])[1];
if (ogDesc !== undefined && !en.metaDescription.startsWith(decode(ogDesc))) {
  warnings.push(`og:description is not the opening of metaDescription — check they still say the same thing`);
}

const ogTitle = (html.match(/<meta property="og:title" content="([^"]*)"/) || [])[1];
if (ogTitle !== undefined && decode(ogTitle) !== en.htmlTitle) warnings.push(`og:title differs from STRINGS.en.htmlTitle`);

/* ── 4 · Spelling: US English ─────────────────────────────── */

const ukSpellings = /\b(jewellery|colour\w*|catalogue|organisation\w*|centre|favourite|honour\w*|grey)\b/i;
for (const [k, v] of Object.entries(en)) {
  const hit = typeof v === "string" && v.match(ukSpellings);
  if (hit) warnings.push(`US spelling: STRINGS.en.${k} contains "${hit[0]}"`);
}

/* ── 5 · Tone guardrails ──────────────────────────────────── */

const guardEn = /\b(intangible cultural heritage|one-of-a-kind|one of a kind|luxury|luxurious|exquisite|award-winning|certified|master artisan)\b/i;
const guardZh = /(非遺|非物質文化遺產|獨一無二|奢華|頂級|極致|大師|東方之美)/;
for (const l of langs) {
  for (const [k, v] of Object.entries(STRINGS[l])) {
    if (typeof v !== "string") continue;
    const hit = v.match(guardEn) || v.match(guardZh);
    if (hit) warnings.push(`Guardrail word: STRINGS.${l}.${k} contains "${hit[0]}"`);
  }
}

/* ── 6 · Chinese display font covers the copy ──────────────── */

const subsetList = path.join(dir, "assets/fonts/wenkai-characters.txt");
if (fs.existsSync(subsetList)) {
  const have = new Set(fs.readFileSync(subsetList, "utf8"));
  const lacking = [...new Set(Object.values(STRINGS.zh || {}).join(""))].filter((c) => /[\u3400-\u9fff]/.test(c) && !have.has(c));
  if (lacking.length) warnings.push(`Characters not in the WenKai font file: ${lacking.join("")} — they show in a system font in headings (README, section 10)`);
}

/* ── 7 · Launch blockers ──────────────────────────────────── */

if (/REPLACE-WITH-STUDIO-EMAIL/.test(js)) warnings.push(`STUDIO_EMAIL in script.js is still the placeholder — inquiry form is not launch-ready`);

/* ── Report ───────────────────────────────────────────────── */

console.log(`Languages: ${langs.join(", ")} · ${allKeys.size} keys each · ${seen.size} keys used in index.html`);
if (warnings.length) {
  console.log(`\n${warnings.length} warning(s):`);
  warnings.forEach((w) => console.log("  ! " + w));
}
if (errors.length) {
  console.log(`\n${errors.length} error(s):`);
  errors.forEach((e) => console.log("  ✗ " + e));
  process.exit(1);
}
console.log("\n✓ No errors. English fallbacks, metadata and both language blocks are in sync.");
