/* ═══════════════════════════════════════════════════════════════
   JANEWU.ARTCRAFT — script.js · v4
   1. Bilingual strings (EN / 繁體中文)
   2. Language switch: the two faces of each heading trade places
   3. Navigation
   4. The stitched fan: drawn in five stages as the steps scroll by
   4.5 Optional process loop video with safe absent-file fallback
   5. Look closer: gallery viewer
   6. Honest mailto: inquiry form (no backend, nothing is stored)
   ═══════════════════════════════════════════════════════════════ */

(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  /* ── 1 · Strings ─────────────────────────────────────────── */

  var STRINGS = {
    en: {
      docLang: "en",
      htmlTitle: "Jane Wu ArtCraft Studio — Wearable Art. Timeless Blessings.",
      metaDescription: "Hand-embroidered objects informed by Lingnan visual culture — thread, color, and a quiet blessing carried into contemporary life. Trade and custom inquiries welcome.",
      skip: "Skip to content",
      menu: "Menu",
      toggleLabel: "中文",
      toggleAria: "切換至中文",
      toggleLang: "zh-Hant",

      navStudio: "Studio",
      navCollections: "Collections",
      navCraft: "Craft",
      navTrade: "Trade & Custom",
      navGallery: "Gallery",
      navContact: "Contact",

      heroSubtitle: "Hand-embroidered objects informed by Lingnan visual culture\u00A0— thread, color, and a quiet blessing carried into contemporary life.",
      ctaCatalog: "Request catalog",
      ctaCollections: "View collections",
      ctaTrade: "Trade inquiry",
      ctaCustom: "Discuss custom work",
      heroCaption: "Hand-embroidered fan brooches in silk thread",
      heroAlt: "Two hand-embroidered fan-shaped brooches with silk floral motifs, resting on kraft paper in raking light",

      stTitle: "The studio",
      stBody1: "Jane Wu ArtCraft Studio carries traditional motifs into contemporary objects, worked stitch by stitch: jewelry, small things for the home, and embroidered pieces for display.",
      stBody2: "The motifs draw on Lingnan visual culture, and many carry a wish. We want that wish to be something you can wear, hang up, or give.",

      colTitle: "Collections",
      colWearTitle: "Wearable gifts",
      colWearBody: "Hand-embroidered jewelry and accessories drawing on auspicious motifs\u00A0— small pieces that keep a wish close in everyday dress.",
      colHomeTitle: "Home and desk",
      colHomeBody: "Embroidered coasters, card holders, ornaments, and other small objects for a room or a desk.",
      colSigTitle: "Pieces for display",
      colSigBody: "Double-sided embroidery, screens, jewelry boxes, and wood-framed pieces.",
      colCusTitle: "Custom gifts",
      colCusBody: "Gifts for a shop, an organization, a company, or an occasion. We agree on quantity, timing, and packaging with you first.",

      craftTitle: "Craft and materials",
      craftBody: "Every stitch draws on traditional embroidery techniques. Silk thread catches the light; auspicious motifs and carefully paired materials let familiar symbols settle into everyday objects.",
      matBody: "Embroidery is paired with silk, glass, rattan, metal, and selected woods. Materials and techniques vary by piece; the product catalog confirms the details of each.",

      prTitle: "How a piece is made",
      prLede: "Pieces differ, but most pass through these five stages.",
      pr1Title: "Motif",
      pr1Body: "A blessing, symbol, or Lingnan reference is chosen and drawn.",
      pr2Title: "Materials",
      pr2Body: "Silk threads, ground fabric, and settings are matched to the design.",
      pr3Title: "Embroidery",
      pr3Body: "The motif is stitched by hand, drawing on traditional techniques.",
      pr4Title: "Assembly",
      pr4Body: "Embroidered panels are set into frames, findings, or mounts.",
      pr5Title: "Finishing",
      pr5Body: "Each piece is checked, tidied, and prepared for presentation.",

      tradeTitle: "For shops and buyers",
      tradeBody: "We welcome inquiries from independent retailers, museum shops, interior designers, cultural organizations, and corporate gift buyers. The work ranges from light embroidered accessories to double-sided embroidery and wood-framed pieces. Write to us about the catalog, quantities, custom ideas, timing, or packaging.",

      galTitle: "Gallery",
      galBody: "Earrings, brooches, and hair clips. Select a photo to look closer.",
      gal01Alt: "Two pairs of floral embroidered earrings with pearl studs on cocoa paper",
      gal02Alt: "Two pairs of diamond-shaped embroidered drop earrings with pearl studs",
      gal03Alt: "Blue butterfly embroidered drop earrings photographed in raking light",
      gal04Alt: "Gourd-shaped earrings with multicolored floral and bird embroidery",
      gal05Alt: "Gold-thread embroidered brooch with a pearl drop",
      gal06Alt: "Three gourd-shaped embroidered brooches in black, pink, and red",
      gal07Alt: "Three embroidered hair clips in pearl-edged gold frames",
      gal11Alt: "Blue teardrop earrings with floral embroidery on botanical paper",
      gal12Alt: "Gold-and-silver couched-thread earrings with pearl studs on black velvet",

      conTitle: "Contact",
      conBody: "Request the studio catalog, or simply tell us about your shop, your audience, and the project you have in mind.",
      fName: "Full name",
      fCompany: "Company or store name",
      fBizType: "Business type",
      fLocation: "Country and city",
      fWeb: "Website or social media",
      fInquiry: "Inquiry type",
      fQty: "Estimated quantity",
      fTimeline: "Target timeline",
      fBudget: "Budget range",
      fMessage: "Message",
      optSelect: "Please select…",
      optGift: "Independent gift or lifestyle shop",
      optMuseum: "Museum or cultural shop",
      optDesigner: "Interior designer",
      optHosp: "Boutique hospitality",
      optCorp: "Corporate gift buyer",
      optOrg: "Cultural organization",
      optOther: "Other",
      optCatalog: "Catalog request",
      optTrade: "Trade order",
      optCustomWork: "Custom work",
      optGeneral: "General question",
      formSend: "Compose inquiry email",
      formNote: "This opens a ready-written message in your own email app. Nothing is sent or stored by this page.",
      mailSubject: "Inquiry — Jane Wu ArtCraft Studio",

      heroLine1: "Wearable Art.",
      heroLine2: "Timeless Blessings.",
      colNote: "Photographs of the home, display, and custom pieces are in preparation.",
      craftAlt: "Close view of satin stitches in red, orange, and gold thread on a drop earring",
      prAlt: "Drawing of an embroidered fan brooch being completed: sketch, cloth, stitches, gold rim, pearl",
      galClose: "Close",
      galPrev: "Previous",
      galNext: "Next",
      fMore: "Add project details (optional)",
      errName: "Enter your name.",
      errCompany: "Enter your company or store name.",
      errInquiry: "Choose an inquiry type.",
      errMessage: "Write a short message.",

      footLine: "Lingnan references, stitched into contemporary life",
      footCopy: "© 2026 Jane Wu ArtCraft Studio"
    },

    zh: {
      docLang: "zh-Hant",
      htmlTitle: "Jane Wu 文創藝術工作室 — 佩戴於身的藝術與祝福",
      metaDescription: "手工刺繡器物，取材自嶺南視覺文化——絲線、色彩，與一份含蓄的祝福，走進當代生活。歡迎商務及訂製查詢。",
      skip: "跳至主要內容",
      menu: "選單",
      toggleLabel: "EN",
      toggleAria: "Switch to English",
      toggleLang: "en",

      navStudio: "工作室",
      navCollections: "系列作品",
      navCraft: "工藝",
      navTrade: "商務與訂製",
      navGallery: "作品圖集",
      navContact: "聯絡",

      heroSubtitle: "手工刺繡器物，取材自嶺南視覺文化——絲線、色彩，與一份含蓄的祝福，走進當代生活。",
      ctaCatalog: "索取產品圖冊",
      ctaCollections: "查看系列",
      ctaTrade: "商務查詢",
      ctaCustom: "商量訂製",
      heroCaption: "手工刺繡扇形胸針，真絲繡線",
      heroAlt: "兩枚以絲線繡成花卉圖案的扇形胸針，置於牛皮紙上，斜射光線掠過",

      stTitle: "工作室",
      stBody1: "Jane Wu 文創藝術工作室把傳統紋樣一針一線帶進當代器物：首飾、家居小物，以及可以陳設的繡品。",
      stBody2: "紋樣取自嶺南視覺文化，不少都寄託着祝願。我們想讓這份祝願可以佩戴，可以懸掛，也可以相贈。",

      colTitle: "系列作品",
      colWearTitle: "可佩戴小物",
      colWearBody: "手工刺繡飾品與配件，取材自吉祥紋樣——小小一件，讓心願隨日常衣著貼身而行。",
      colHomeTitle: "家居與案頭",
      colHomeBody: "刺繡杯墊、名片夾、掛飾，以及其他放在家中或案頭的小物。",
      colSigTitle: "陳設作品",
      colSigBody: "雙面繡、屏風、首飾盒，以及木框作品。",
      colCusTitle: "訂製禮品",
      colCusBody: "為店鋪、機構、公司或特別場合而做。數量、時間與包裝，先與您商量好。",

      craftTitle: "工藝與材質",
      craftBody: "每一針，都取法傳統刺繡技藝。絲線映光；吉祥紋樣與細心搭配的材質相襯，讓熟悉的意象，靜靜融入日常器物。",
      matBody: "刺繡與真絲、玻璃、藤編、金屬及精選木材相配。每件作品的材質與技法不同，詳情以產品圖冊為準。",

      prTitle: "一件作品的製作",
      prLede: "每件作品不盡相同，大多經過這五個階段。",
      pr1Title: "紋樣",
      pr1Body: "先選定祝福寓意、紋樣或嶺南意象，繪成圖稿。",
      pr2Title: "選材",
      pr2Body: "依設計搭配絲線、底布與配件材質。",
      pr3Title: "刺繡",
      pr3Body: "以手工刺繡呈現圖案，取法傳統技法。",
      pr4Title: "組裝",
      pr4Body: "將繡片鑲嵌於框架、五金或底座之中。",
      pr5Title: "完成",
      pr5Body: "逐件檢視與整理，完成最後的呈現。",

      tradeTitle: "店鋪與買家",
      tradeBody: "歡迎獨立零售商、博物館商店、室內設計師、文化機構及企業禮品買家查詢。作品由輕巧的刺繡飾物，到雙面繡與木框作品都有。圖冊、數量、訂製構思、時間或包裝，都可以來信商量。",

      galTitle: "作品圖集",
      galBody: "耳環、胸針與髮夾。點選照片，可以細看。",
      gal01Alt: "置於暖棕紙面上的兩對花卉刺繡珍珠耳環",
      gal02Alt: "兩對菱形刺繡珍珠垂墜耳環",
      gal03Alt: "斜射光線下的淺藍底蝴蝶刺繡垂墜耳環",
      gal04Alt: "帶有多彩花鳥刺繡的葫蘆形耳環",
      gal05Alt: "配珍珠墜飾的金線刺繡胸針",
      gal06Alt: "黑色、粉色與紅色三款葫蘆形刺繡胸針",
      gal07Alt: "三款珠邊金屬框刺繡髮夾",
      gal11Alt: "置於植物紋紙面上的藍色水滴形花卉刺繡耳環",
      gal12Alt: "黑色絨布上的金銀盤線刺繡珍珠耳環",

      conTitle: "聯絡我們",
      conBody: "歡迎索取工作室產品圖冊，或直接告訴我們您的店鋪、顧客，以及心目中的計劃。",
      fName: "姓名",
      fCompany: "公司或店鋪名稱",
      fBizType: "業務類型",
      fLocation: "國家及城市",
      fWeb: "網站或社交媒體",
      fInquiry: "查詢類型",
      fQty: "預計數量",
      fTimeline: "目標時間",
      fBudget: "預算範圍",
      fMessage: "留言",
      optSelect: "請選擇…",
      optGift: "獨立禮品或生活風格店",
      optMuseum: "博物館或文化商店",
      optDesigner: "室內設計師",
      optHosp: "精品酒店",
      optCorp: "企業禮品買家",
      optOrg: "文化機構",
      optOther: "其他",
      optCatalog: "索取產品圖冊",
      optTrade: "商務訂購",
      optCustomWork: "訂製",
      optGeneral: "一般查詢",
      formSend: "撰寫查詢電郵",
      formNote: "按下後，會在您的電郵程式開啟已填好的信件。本頁不會傳送或儲存任何資料。",
      mailSubject: "合作查詢 — Jane Wu 文創藝術工作室",

      heroLine1: "佩戴於身的",
      heroLine2: "藝術與祝福",
      colNote: "家居、陳設及訂製作品的照片正在籌備中。",
      craftAlt: "垂墜耳環近照：紅、橙與金色繡線的針腳",
      prAlt: "扇形刺繡胸針逐步完成的繪圖：圖稿、底布、針腳、金邊、珍珠",
      galClose: "關閉",
      galPrev: "上一張",
      galNext: "下一張",
      fMore: "補充項目資料（選填）",
      errName: "請填寫姓名。",
      errCompany: "請填寫公司或店鋪名稱。",
      errInquiry: "請選擇查詢類型。",
      errMessage: "請寫下簡短留言。",

      footLine: "嶺南意象，繡入當代生活",
      footCopy: "© 2026 Jane Wu 文創藝術工作室"
    }
    /* es: { … }  ← add Spanish here later */
  };

  /* ── 2 · Language switching ──────────────────────────────── */

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var LANG_KEY = "jw-lang";
  var langToggle = document.querySelector(".lang-toggle");
  var metaDesc = document.querySelector('meta[name="description"]');
  var storedLang;
  try { storedLang = localStorage.getItem(LANG_KEY); } catch (e) { storedLang = null; }
  /* A saved choice wins. Otherwise Chinese-language browsers open in Chinese. */
  var browserLang = (navigator.languages && navigator.languages[0]) || navigator.language || "";
  var lang = (storedLang && STRINGS[storedLang]) ? storedLang : (/^zh\b/i.test(browserLang) ? "zh" : "en");

  /* Chinese line breaks: keep each word whole, and keep the closing six
     characters together, so a line never splits a word or ends on a stub.
     Uses invisible word joiners (U+2060) at display time; the strings above
     stay clean. Short labels are left alone. */
  var WJ = "\u2060";
  var CJK_TAIL = /((?:[\u3400-\u9fff]\u2060?){5}[\u3400-\u9fff])([\u3002\uff0c\u3001\uff01\uff1f\u300d\u300f]*)$/;
  var segmenter = (window.Intl && Intl.Segmenter) ? new Intl.Segmenter("zh-HK", { granularity: "word" }) : null;
  function keepWords(text) {
    if (text.length < 16) return text;
    if (segmenter) {
      text = Array.from(segmenter.segment(text), function (part) {
        return /^[\u3400-\u9fff]{2,4}$/.test(part.segment) ? part.segment.split("").join(WJ) : part.segment;
      }).join("");
    }
    text = text.replace(/佩戴/g, "佩" + WJ + "戴"); /* the segmenter splits this one */
    return text.replace(CJK_TAIL, function (m, chars, punct) {
      return chars.replace(/\u2060/g, "").split("").join(WJ) + punct;
    });
  }

  function applyLanguage(l) {
    var s = STRINGS[l];
    if (!s) return;

    document.documentElement.lang = s.docLang;
    document.body.classList.toggle("zh", l === "zh");
    document.title = s.htmlTitle;
    if (metaDesc) metaDesc.setAttribute("content", s.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (s[key] === undefined) return;
      el.textContent = (l === "zh" && el.tagName === "P") ? keepWords(s[key]) : s[key];
    });
    /* The other face: each heading also carries its text in the other language. */
    var o = STRINGS[l === "en" ? "zh" : "en"];
    document.querySelectorAll("[data-other]").forEach(function (el) {
      el.textContent = o[el.getAttribute("data-other")];
      (el.closest(".other") || el).lang = o.docLang;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (s[key] !== undefined) el.alt = s[key];
    });

    document.querySelectorAll("[data-i18n-label]").forEach(function (el) {
      el.setAttribute("aria-label", s[el.getAttribute("data-i18n-label")]);
    });

    langToggle.textContent = s.toggleLabel;
    langToggle.setAttribute("aria-label", s.toggleAria);
    langToggle.setAttribute("lang", s.toggleLang);

  }

  /* Turning the cloth: on a language switch the two faces of every heading on
     screen trade places. Each script keeps one transition name, so the browser
     moves it from the small position to the large one, and back. */
  function nameFaces(on) {
    var n = 0;
    document.querySelectorAll(".pair").forEach(function (pair) {
      var main = pair.querySelector(".main"), other = pair.querySelector(".other");
      var r = pair.getBoundingClientRect();
      var show = on && r.bottom > 0 && r.top < window.innerHeight;
      main.style.viewTransitionName = show ? "face-" + n + "-" + lang : "";
      other.style.viewTransitionName = show ? "face-" + n + "-" + (lang === "en" ? "zh" : "en") : "";
      n++;
    });
  }

  langToggle.addEventListener("click", function () {
    var next = lang === "en" ? "zh" : "en";
    try { localStorage.setItem(LANG_KEY, next); } catch (e) { /* private mode: non-fatal */ }
    if (!document.startViewTransition || reduceMotion) {
      lang = next; applyLanguage(lang); return;
    }
    nameFaces(true);
    var turn = document.startViewTransition(function () {
      lang = next; applyLanguage(lang); nameFaces(true);
    });
    turn.finished.finally(function () { nameFaces(false); });
  });

  applyLanguage(lang);

  /* ── 3 · Mobile navigation ───────────────────────────────── */

  var menuToggle = document.querySelector(".menu-toggle");
  var navLinks = document.getElementById("nav-links");

  menuToggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.focus();
    }
  });

  /* ── 4 · The stitched fan ────────────────────────────────────
     Original drawing after the studio's fan brooches. Every stitch is one
     line. .stage[data-step] 1–5 decides what is visible (see styles.css). */

  var stage = document.querySelector(".stage");
  (function drawFan() {
    if (!stage) return;
    var out = [], CX = 200, CY = 318, seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    function f(n) { return n.toFixed(1); }
    function at(cx, cy, r, deg) {
      var a = deg * Math.PI / 180;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
    }
    /* outline: seven scallops between two straight ribs */
    var A0 = -158, A1 = -22, N = 7, R = 218, r0 = 40;
    var p = at(CX, CY, r0, A0), q = at(CX, CY, R, A0);
    var fan = "M" + f(p[0]) + " " + f(p[1]) + "L" + f(q[0]) + " " + f(q[1]);
    for (var i = 1; i <= N; i++) {
      q = at(CX, CY, R, A0 + (A1 - A0) * i / N);
      fan += "A42 42 0 0 1 " + f(q[0]) + " " + f(q[1]);
    }
    p = at(CX, CY, r0, A1);
    fan += "L" + f(p[0]) + " " + f(p[1]) + "A40 40 0 0 0 " + f(at(CX, CY, r0, A0)[0]) + " " + f(at(CX, CY, r0, A0)[1]) + "Z";

    var flowers = [
      { x: 206, y: 188, r: 62, turn: -90, c: ["#a92c4c", "#d95f80", "#f3b9c6", "#fdf1ee"] },
      { x: 98, y: 222, r: 42, turn: -60, c: ["#c4547a", "#e79ab2", "#f8d8de", "#fffaf6"] },
      { x: 304, y: 216, r: 44, turn: -110, c: ["#8d2741", "#c64462", "#ec9aab", "#fbe3e2"] }
    ];
    var leaves = [
      { x: 172, y: 256, a: -168, l: 74, w: 17, c: ["#2f5a45", "#4f8063", "#86ab83"] },
      { x: 236, y: 258, a: -14, l: 72, w: 16, c: ["#27503f", "#47785e", "#7ba381"] },
      { x: 140, y: 172, a: -132, l: 52, w: 13, c: ["#3c6a52", "#6b9775", "#a5c09b"] },
      { x: 262, y: 160, a: -52, l: 50, w: 12, c: ["#2f5a45", "#5b8a6a", "#94b48f"] }
    ];
    var sketch = "", stitches = [], pearls = "";
    function stitch(x1, y1, x2, y2, c, w) {
      stitches.push([x1, y1, x2, y2, c, w]);
    }
    leaves.forEach(function (L) {
      var tip = at(L.x, L.y, L.l, L.a), up = at((L.x + tip[0]) / 2, (L.y + tip[1]) / 2, L.w * 1.9, L.a - 90),
          dn = at((L.x + tip[0]) / 2, (L.y + tip[1]) / 2, L.w * 1.9, L.a + 90);
      sketch += "M" + f(L.x) + " " + f(L.y) + "Q" + f(up[0]) + " " + f(up[1]) + " " + f(tip[0]) + " " + f(tip[1]) +
        "Q" + f(dn[0]) + " " + f(dn[1]) + " " + f(L.x) + " " + f(L.y) + "M" + f(L.x) + " " + f(L.y) + "L" + f(tip[0]) + " " + f(tip[1]);
      for (var t = 0.03; t < 0.98; t += 0.035) {
        var c = at(L.x, L.y, L.l * t, L.a), half = L.w * Math.sin(Math.PI * Math.pow(t, .85));
        [-1, 1].forEach(function (side) {
          var e = at(c[0], c[1], half * (1.05 + rnd() * .12), L.a + side * 58);
          stitch(c[0], c[1], e[0], e[1], L.c[side < 0 ? (rnd() < .3 ? 2 : 1) : (rnd() < .3 ? 1 : 0)], 2.3);
        });
      }
    });
    flowers.forEach(function (F) {
      for (var k = 0; k < 5; k++) {
        var mid = F.turn + k * 72, edge = [];
        for (var d = -34; d <= 34; d += 2.1) {
          var reach = F.r * (.72 + .3 * Math.cos(d / 34 * Math.PI / 2)) - (Math.abs(d) < 3 ? F.r * .07 : 0);
          var a = mid + d;
          edge.push(at(F.x, F.y, reach, a));
          /* long-and-short stitch: dark at the heart, pale at the rim */
          var m1 = reach * (.4 + rnd() * .14), m2 = reach * (.68 + rnd() * .14);
          var s0 = at(F.x, F.y, F.r * .13, a), s1 = at(F.x, F.y, m1, a), s2 = at(F.x, F.y, m2, a), s3 = at(F.x, F.y, reach * (.97 + rnd() * .05), a);
          stitch(s3[0], s3[1], at(F.x, F.y, m2 * .92, a)[0], at(F.x, F.y, m2 * .92, a)[1], F.c[3], F.r * .052);
          stitch(s2[0], s2[1], at(F.x, F.y, m1 * .9, a)[0], at(F.x, F.y, m1 * .9, a)[1], F.c[rnd() < .25 ? 1 : 2], F.r * .045);
          stitch(s1[0], s1[1], s0[0], s0[1], F.c[rnd() < .35 ? 1 : 0], F.r * .036);
        }
        sketch += "M" + f(F.x) + " " + f(F.y) + edge.map(function (e) { return "L" + f(e[0]) + " " + f(e[1]); }).join("") + "Z";
      }
      pearls += '<circle cx="' + F.x + '" cy="' + F.y + '" r="' + f(F.r * .15) + '" fill="url(#pearl)"/>';
    });

    /* the cloth is fine vertical threads, not a flat fill */
    var cloth = "";
    for (var x = -6; x < 420; x += 3) cloth += '<path d="M' + x + ' 40V330" stroke="' + (rnd() < .5 ? "#c9d6cd" : "#b8c9c0") + '" stroke-width="1.7"/>';

    out.push('<svg viewBox="-12 66 424 300" aria-hidden="true"><defs><clipPath id="fanclip"><path d="' + fan + '"/></clipPath>',
      '<radialGradient id="pearl" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="#eadfd6"/><stop offset="1" stop-color="#a89a92"/></radialGradient></defs>',
      '<path class="shadow" d="' + fan + '" transform="translate(7 11)"/>',
      '<g class="cloth" clip-path="url(#fanclip)"><path d="' + fan + '" fill="#c0cfc6"/>' + cloth + '</g>',
      '<path class="sketch" d="' + fan + sketch + '"/>',
      '<g class="stitches" clip-path="url(#fanclip)">');
    stitches.forEach(function (s, n) {
      out.push('<path pathLength="1" style="--n:' + (n / stitches.length).toFixed(3) + '" d="M' + f(s[0]) + " " + f(s[1]) + "L" + f(s[2]) + " " + f(s[3]) + '" stroke="' + s[4] + '" stroke-width="' + f(s[5]) + '"/>');
    });
    out.push('</g><g class="rim"><path d="' + fan + '" stroke="#8b6a32" stroke-width="8"/><path d="' + fan + '" stroke="#d9b974" stroke-width="5.4"/>',
      '<path d="' + fan + '" stroke="#f6e5b4" stroke-width="3" stroke-dasharray=".1 5.6" stroke-linecap="round"/>',
      '<g transform="translate(0 -37)"><path d="M' + f(CX - 24) + " " + (CY + 26) + 'Q200 296 ' + f(CX + 24) + " " + (CY + 26) + 'Q200 372 ' + f(CX - 24) + " " + (CY + 26) + 'Z" fill="#d9b974" stroke="#8b6a32" stroke-width="1.5"/>',
      '<path d="M200 344L184 331M200 344L192 325M200 344V322M200 344L208 325M200 344L216 331" stroke="#8b6a32" stroke-width="1.2"/></g></g>',
      '<g class="pearls">' + pearls + '</g></svg>');
    stage.innerHTML = out.join("");

    var steps = Array.prototype.slice.call(document.querySelectorAll(".steps li"));
    if (reduceMotion || !("IntersectionObserver" in window)) { stage.dataset.step = 5; return; }
    stage.dataset.step = 1;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        stage.dataset.step = steps.indexOf(e.target) + 1;
        steps.forEach(function (li) { li.classList.toggle("now", li === e.target); });
      });
    }, { rootMargin: "-58% 0px -41% 0px" });
    steps.forEach(function (li) { io.observe(li); });
  })();

  /* ── 4.5 · Optional process loop video ───────────────────────
     Hidden until assets/video/process-loop.mp4 proves it can play.
     Absent file → the source errors, the block is removed, and the
     illustrated sequence stands alone. Reduced-motion visitors get
     play controls instead of autoplay. */

  var processMedia = document.getElementById("process-media");
  var processVideo = document.getElementById("process-video");
  if (processMedia && processVideo) {
    var processSource = processVideo.querySelector("source");

    processVideo.addEventListener("canplay", function () {
      processMedia.hidden = false;
      if (reduceMotion) {
        processVideo.controls = true;
      } else {
        var p = processVideo.play();
        if (p && p.catch) p.catch(function () { processVideo.controls = true; });
      }
    }, { once: true });

    var dropVideo = function () { processMedia.remove(); };
    processVideo.addEventListener("error", dropVideo);
    if (processSource) processSource.addEventListener("error", dropVideo);
  }

  /* ── 5 · Look closer ─────────────────────────────────────────
     Each photo is a button. The caption is the photo's own alt text. */

  var works = Array.prototype.slice.call(document.querySelectorAll(".work"));
  var viewer = document.getElementById("viewer");
  if (works.length && viewer && viewer.showModal) {
    var vImg = viewer.querySelector("img"), vCap = viewer.querySelector(".viewer-caption"), current = 0;

    var show = function (n) {
      current = (n + works.length) % works.length;
      var img = works[current].querySelector("img");
      vImg.src = img.src; vImg.alt = ""; vCap.textContent = img.alt;
    };
    /* the photo grows from its place in the sheet, and returns to it */
    var morph = function (from, to, change) {
      if (!document.startViewTransition || reduceMotion) { change(); return; }
      from.style.viewTransitionName = "work";
      document.startViewTransition(function () {
        from.style.viewTransitionName = "";
        change();
        to.style.viewTransitionName = "work";
      }).finished.finally(function () { to.style.viewTransitionName = ""; });
    };
    var close = function () {
      var thumb = works[current].querySelector("img");
      morph(vImg, thumb, function () { viewer.close(); });
      works[current].focus();
    };

    works.forEach(function (w, n) {
      w.addEventListener("click", function () {
        morph(w.querySelector("img"), vImg, function () { show(n); viewer.showModal(); });
      });
    });
    viewer.querySelector(".v-prev").addEventListener("click", function () { show(current - 1); });
    viewer.querySelector(".v-next").addEventListener("click", function () { show(current + 1); });
    viewer.querySelector(".v-close").addEventListener("click", close);
    viewer.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
    viewer.addEventListener("click", function (e) { if (e.target === viewer) close(); });
    viewer.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* ── 6 · Inquiry form → honest mailto: fallback ──────────── */

  /* REPLACE with the studio's real address before launch
     (see README: public launch is blocked until this is real): */
  var STUDIO_EMAIL = "REPLACE-WITH-STUDIO-EMAIL@example.com";

  var form = document.getElementById("inquiry-form");

  /* A button that names a purpose sets the inquiry type for the visitor. */
  document.querySelectorAll("[data-inquiry]").forEach(function (a) {
    a.addEventListener("click", function () {
      var opt = form.querySelector('#f-inquiry [data-i18n="' + a.getAttribute("data-inquiry") + '"]');
      if (opt) { opt.selected = true; check(document.getElementById("f-inquiry")); }
    });
  });

  function check(field) {
    var bad = !field.value.trim();
    var note = document.getElementById(field.id + "-err");
    note.hidden = !bad;
    field.setAttribute("aria-invalid", bad ? "true" : "false");
    return !bad;
  }
  var required = ["f-name", "f-company", "f-inquiry", "f-message"].map(function (id) { return document.getElementById(id); });
  required.forEach(function (field) {
    field.addEventListener("input", function () { if (field.getAttribute("aria-invalid") === "true") check(field); });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var missing = required.filter(function (field) { return !check(field); });
    if (missing.length) { missing[0].focus(); return; }

    var s = STRINGS[lang];
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var name = v("f-name"),
        company = v("f-company"),
        inquiry = v("f-inquiry"),
        message = v("f-message");

    var lines = [
      s.fName + ": " + name,
      s.fCompany + ": " + company,
      s.fBizType + ": " + (v("f-type") || "—"),
      s.fLocation + ": " + (v("f-location") || "—"),
      s.fWeb + ": " + (v("f-web") || "—"),
      s.fInquiry + ": " + inquiry,
      s.fQty + ": " + (v("f-qty") || "—"),
      s.fTimeline + ": " + (v("f-timeline") || "—"),
      s.fBudget + ": " + (v("f-budget") || "—"),
      "",
      s.fMessage + ":",
      message
    ];

    var mailto = "mailto:" + STUDIO_EMAIL +
      "?subject=" + encodeURIComponent(s.mailSubject + " — " + inquiry) +
      "&body=" + encodeURIComponent(lines.join("\n"));

    window.location.href = mailto;
  });

})();
