/* ═══════════════════════════════════════════════════════════════
   JANEWU.ARTCRAFT — script.js · v3
   1. Bilingual strings (EN / 繁體中文) — add "es" here later for
      Spanish; the switching code needs no other changes.
   2. Language toggle with localStorage persistence.
   3. Mobile navigation.
   4. Restrained scroll-reveal + thread-rule draw (once each).
   4.5 Optional process loop video with safe absent-file fallback.
   5. Graceful fallback for missing images.
   6. Honest mailto: inquiry form (no backend, nothing is stored).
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

      heroEyebrow: "Lingnan references · Contemporary craft",
      heroHeadline: '<span class="hl-line"><span>Wearable Art.</span></span><span class="hl-line"><span><em>Timeless Blessings.</em></span></span>',
      heroSubtitle: "Hand-embroidered objects informed by Lingnan visual culture\u00A0— thread, color, and a quiet blessing carried into contemporary life.",
      ctaCatalog: "Request catalog",
      ctaCollections: "View collections",
      ctaTrade: "Trade inquiry",
      ctaCustom: "Discuss custom work",
      heroScroll: "Explore the collections",
      heroCaption: "Hand-embroidered fan brooches · silk thread",
      heroAlt: "Two hand-embroidered fan-shaped brooches with silk floral motifs, resting on kraft paper in raking light",
      phLabel: "Photography in preparation",
      phFuture: "Further works to come",

      stEyebrow: "The studio",
      stTitle: "Studio Story",
      stBody1: "Jane Wu ArtCraft Studio carries traditional motifs into contemporary objects, worked stitch by stitch. The studio focuses on hand-embroidered works and decorative pieces informed by Lingnan visual culture. We welcome inquiries from overseas boutiques, galleries, designers, and business buyers who value objects made with care and cultural meaning.",
      stBody2: "The studio explores how traditional motifs and embroidery techniques can live within contemporary objects. Informed by Lingnan visual culture, it values careful making, material character, and the warmth carried by symbolic imagery.",

      colEyebrow: "Four collection families",
      colTitle: "Collections",
      colWearTag: "Jewelry · Accessories",
      colWearTitle: "Wearable Gifts",
      colWearBody: "Hand-embroidered jewelry and accessories drawing on auspicious motifs\u00A0— small pieces that keep a wish close in everyday dress.",
      colWearAlt: "Butterfly-shaped earrings hand-embroidered in blue and green silk thread, on kraft paper",
      colHomeTag: "Interior objects",
      colHomeTitle: "Home & Desk Objects",
      colHomeBody: "Embroidered coasters, card holders, ornaments, and small objects that introduce texture and cultural character to contemporary interiors.",
      colSigTag: "Display works",
      colSigTitle: "Signature Heritage-Inspired Pieces",
      colSigBody: "Double-sided embroidery displays, screens, jewelry boxes, and wood-framed presentation pieces that bring traditional techniques into a contemporary setting.",
      colCusTag: "Gifting programs",
      colCusTitle: "Custom Business Gifts",
      colCusBody: "Cultural gifting concepts for retailers, organizations, corporate programs, and special occasions, developed through discussion of quantity, timing, presentation, and audience.",

      craftEyebrow: "Every stitch",
      craftTitle: "Craft & Materials",
      craftBody: "Every stitch draws on traditional embroidery techniques. Silk thread catches the light; auspicious motifs and carefully paired materials let familiar symbols settle into everyday objects.",
      mat1: "Embroidery",
      mat2: "Silk, glass, rattan, and metal",
      mat3: "Selected woods and wood-framed presentation pieces",
      matBody: "The collection brings embroidery together with materials such as silk, glass, rattan, metal, and selected woods. Materials and techniques vary by piece; individual specifications will be confirmed in the product catalog.",

      prEyebrow: "From motif to object",
      prTitle: "Making Process",
      prLede: "No two pieces follow exactly the same path. These are the stages most works pass through.",
      pr1Title: "Motif",
      pr1Body: "A blessing, symbol, or Lingnan reference is chosen and drawn.",
      pr2Title: "Material selection",
      pr2Body: "Silk threads, ground fabric, and settings are matched to the design.",
      pr3Title: "Embroidery",
      pr3Body: "The motif is stitched by hand, drawing on traditional techniques.",
      pr4Title: "Assembly",
      pr4Body: "Embroidered panels are set into frames, findings, or mounts.",
      pr5Title: "Finishing",
      pr5Body: "Each piece is checked, tidied, and prepared for presentation.",
      pr1Alt: "Line diagram: a ginkgo-leaf motif drawn on a drafting sheet",
      pr2Alt: "Line diagram: a palette of hanging silk threads",
      pr3Alt: "Line diagram: a rhythm of satin stitches with a dotted needle path",
      pr4Alt: "Line diagram: an embroidered panel lowering into an open frame",
      pr5Alt: "Line diagram: a finished piece resting on a small presentation stand",

      tradeEyebrow: "Retailers · Designers · Cultural buyers",
      tradeTitle: "Partner With Us.",
      tradeBody: "Jane Wu ArtCraft Studio welcomes inquiries from independent retailers, museum shops, interior designers, cultural organizations, and corporate gift buyers. The collection ranges from lightweight embroidered accessories to double-sided embroidery displays and wood-framed presentation pieces. Contact us to discuss catalog access, trade quantities, custom concepts, timing, and packaging.",

      galEyebrow: "Selected works",
      galTitle: "Gallery",
      galBody: "A first edit of embroidered jewelry, brooches, hair accessories, and gifting charms.",
      gal01Alt: "Two pairs of floral embroidered earrings with pearl studs on cocoa paper",
      gal02Alt: "Two pairs of diamond-shaped embroidered drop earrings with pearl studs",
      gal03Alt: "Blue butterfly embroidered drop earrings photographed in raking light",
      gal04Alt: "Gourd-shaped earrings with multicolored floral and bird embroidery",
      gal05Alt: "Gold-thread embroidered brooch with a pearl drop",
      gal06Alt: "Three gourd-shaped embroidered brooches in black, pink, and red",
      gal07Alt: "Three embroidered hair clips in pearl-edged gold frames",
      gal08Alt: "Turquoise-and-gold tassel hanging charm presented in an orange gift box",
      gal09Alt: "Gold and pastel tassel charm hanging from a pale pink handbag",
      gal10Alt: "Turquoise-and-gold tassel charm with a balance-shaped frame on a pale pink handbag",
      gal11Alt: "Blue teardrop earrings with floral embroidery on botanical paper",
      gal12Alt: "Gold-and-silver couched-thread earrings with pearl studs on black velvet",

      conEyebrow: "Begin a conversation",
      conTitle: "Contact",
      conBody: "Request the studio catalog, or simply tell us about your shop, your audience, and the project you have in mind.",
      fName: "Full Name",
      fCompany: "Company or Store Name",
      fBizType: "Business Type",
      fLocation: "Country and City",
      fWeb: "Website or Social Media",
      fInquiry: "Inquiry Type",
      fQty: "Estimated Quantity",
      fTimeline: "Target Timeline",
      fBudget: "Budget Range",
      fOptional: "optional",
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
      formError: "Please complete your name, company, inquiry type, and message.",
      formSend: "Compose inquiry email",
      formNote: "This site has no server. Sending opens a pre-filled message in your own email application — nothing is submitted or stored here.",
      mailSubject: "Inquiry — Jane Wu ArtCraft Studio",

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
      navTrade: "商務與客製",
      navGallery: "作品圖集",
      navContact: "聯絡",

      heroEyebrow: "嶺南意象 · 當代工藝",
      heroHeadline: '<span class="hl-line"><span>佩戴於身的</span></span><span class="hl-line"><span><em>藝術與祝福</em></span></span>',
      heroSubtitle: "手工刺繡器物，取材自嶺南視覺文化——絲線、色彩，與一份含蓄的祝福，走進當代生活。",
      ctaCatalog: "索取產品圖冊",
      ctaCollections: "查看系列",
      ctaTrade: "商務洽詢",
      ctaCustom: "洽談客製",
      heroScroll: "探索系列作品",
      heroCaption: "手工刺繡扇形胸針 · 真絲繡線",
      heroAlt: "兩枚以絲線繡成花卉圖案的扇形胸針，置於牛皮紙上，斜射光線掠過",
      phLabel: "產品攝影籌備中",
      phFuture: "更多作品即將加入",

      stEyebrow: "工作室",
      stTitle: "工作室的故事",
      stBody1: "Jane Wu 文創藝術工作室把傳統紋樣一針一線帶進當代器物。工作室專注手工刺繡作品與裝飾擺設，取材自嶺南視覺文化。歡迎看重用心製作與文化寓意的海外精品店、畫廊、設計師及商務買家，與我們聯絡合作。",
      stBody2: "工作室探索傳統紋樣與刺繡技藝，如何在當代器物中延續。從嶺南視覺文化出發，重視細緻的製作、材質本身的性格，以及吉祥意象所承載的溫度。",

      colEyebrow: "四大系列",
      colTitle: "系列作品",
      colWearTag: "飾品 · 配件",
      colWearTitle: "可佩戴小物",
      colWearBody: "手工刺繡飾品與配件，取材自吉祥紋樣——小小一件，讓心願隨日常衣著貼身而行。",
      colWearAlt: "以藍綠色絲線手工刺繡而成的蝴蝶造型耳環，置於牛皮紙上",
      colHomeTag: "空間器物",
      colHomeTitle: "家居與桌面陳設",
      colHomeBody: "刺繡杯墊、名片夾、掛飾與小型器物，為當代空間增添細膩質感與文化氣息。",
      colSigTag: "陳設作品",
      colSigTitle: "文化典藏之作",
      colSigBody: "雙面繡陳設、屏風、首飾盒與木框展示作品，讓傳統刺繡技藝在當代空間中展現新的觀看方式。",
      colCusTag: "禮贈規劃",
      colCusTitle: "商務禮贈與客製",
      colCusBody: "為零售商、文化機構、企業專案及特殊場合規劃文化禮贈，並依數量、時間、包裝呈現與受眾需求進行洽談。",

      craftEyebrow: "一針一線",
      craftTitle: "工藝與材質",
      craftBody: "每一針，都取法傳統刺繡技藝。絲線映光；吉祥紋樣與細心搭配的材質相襯，讓熟悉的意象，靜靜融入日常器物。",
      mat1: "刺繡",
      mat2: "真絲、玻璃、藤編與金屬",
      mat3: "精選木材與木框展示作品",
      matBody: "系列作品將刺繡與真絲、玻璃、藤編、金屬及精選木材相互結合。不同作品所使用的材質與技法各有差異，詳細規格將於產品圖冊中逐一說明。",

      prEyebrow: "從圖騰到器物",
      prTitle: "製作過程",
      prLede: "每件作品的製作路徑不盡相同，以下是多數作品會經歷的階段。",
      pr1Title: "圖騰構思",
      pr1Body: "先選定祝福寓意、圖騰或嶺南意象，繪成圖稿。",
      pr2Title: "選材",
      pr2Body: "依設計搭配絲線、底布與配件材質。",
      pr3Title: "刺繡",
      pr3Body: "以手工刺繡呈現圖案，汲取傳統技法的靈感。",
      pr4Title: "組裝",
      pr4Body: "將繡片鑲嵌於框架、五金或底座之中。",
      pr5Title: "完成",
      pr5Body: "逐件檢視與整理，完成最後的呈現。",
      pr1Alt: "線描圖：繪於圖稿上的銀杏葉圖騰",
      pr2Alt: "線描圖：垂掛的絲線色列",
      pr3Alt: "線描圖：緞面繡的針腳節奏與虛線運針路徑",
      pr4Alt: "線描圖：繡片正嵌入開放式框架",
      pr5Alt: "線描圖：置於小展示座上的完成作品",

      tradeEyebrow: "零售商 · 設計師 · 文化買家",
      tradeTitle: "與我們合作。",
      tradeBody: "Jane Wu 文創藝術工作室歡迎獨立零售商、博物館商店、室內設計師、文化機構及企業禮贈買家的合作洽詢。系列涵蓋輕巧的刺繡飾品、雙面繡陳設及木框展示作品。歡迎聯絡我們，共同討論產品圖冊、採購數量、客製概念、目標時間與包裝方式。",

      galEyebrow: "精選作品",
      galTitle: "作品圖集",
      galBody: "首批精選作品，涵蓋刺繡首飾、胸針、髮飾與禮贈掛飾。",
      gal01Alt: "置於暖棕紙面上的兩對花卉刺繡珍珠耳環",
      gal02Alt: "兩對菱形刺繡珍珠垂墜耳環",
      gal03Alt: "斜射光線下的淺藍底蝴蝶刺繡垂墜耳環",
      gal04Alt: "帶有多彩花鳥刺繡的葫蘆形耳環",
      gal05Alt: "配珍珠墜飾的金線刺繡胸針",
      gal06Alt: "黑色、粉色與紅色三款葫蘆形刺繡胸針",
      gal07Alt: "三款珠邊金屬框刺繡髮夾",
      gal08Alt: "置於橙色禮盒中的青綠金色流蘇掛飾",
      gal09Alt: "懸掛於淡粉色手袋上的金色與粉彩流蘇包飾",
      gal10Alt: "淡粉色手袋上的青綠金色流蘇包飾，配天平造型框件",
      gal11Alt: "置於植物紋紙面上的藍色水滴形花卉刺繡耳環",
      gal12Alt: "黑色絨布上的金銀盤線刺繡珍珠耳環",

      conEyebrow: "展開對話",
      conTitle: "聯絡",
      conBody: "歡迎索取工作室產品圖冊，或直接告訴我們您的店鋪、顧客，以及心目中的計劃。",
      fName: "姓名",
      fCompany: "公司或店鋪名稱",
      fBizType: "業務類型",
      fLocation: "國家及城市",
      fWeb: "網站或社交媒體",
      fInquiry: "諮詢類型",
      fQty: "預計數量",
      fTimeline: "目標時間",
      fBudget: "預算範圍",
      fOptional: "選填",
      fMessage: "留言",
      optSelect: "請選擇…",
      optGift: "獨立禮品或生活風格店",
      optMuseum: "博物館或文化商店",
      optDesigner: "室內設計師",
      optHosp: "精品旅宿",
      optCorp: "企業禮贈買家",
      optOrg: "文化機構",
      optOther: "其他",
      optCatalog: "索取產品圖冊",
      optTrade: "商務訂購",
      optCustomWork: "客製合作",
      optGeneral: "一般諮詢",
      formError: "請填寫姓名、公司或店鋪名稱、諮詢類型與留言。",
      formSend: "撰寫諮詢郵件",
      formNote: "本網站不設伺服器。送出後將於您的電子郵件程式中開啟預先填好的郵件——本頁不會提交或儲存任何資料。",
      mailSubject: "合作洽詢 — Jane Wu 文創藝術工作室",

      footLine: "嶺南意象，繡入當代生活",
      footCopy: "© 2026 Jane Wu 文創藝術工作室"
    }
    /* es: { … }  ← add Spanish here later */
  };

  /* ── 2 · Language switching ──────────────────────────────── */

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
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (s[key] !== undefined) el.innerHTML = s[key];
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-alt");
      if (s[key] !== undefined) el.alt = s[key];
    });

    langToggle.textContent = s.toggleLabel;
    langToggle.setAttribute("aria-label", s.toggleAria);
    langToggle.setAttribute("lang", s.toggleLang);

  }

  function replayHeadline() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.querySelectorAll(".headline .hl-line > span").forEach(function (el) {
      el.getAnimations().forEach(function (a) { a.cancel(); a.play(); });
    });
  }

  langToggle.addEventListener("click", function () {
    lang = lang === "en" ? "zh" : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) { /* private mode: non-fatal */ }
    applyLanguage(lang);
    replayHeadline(); /* headline re-rises in the new language */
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

  /* ── 4 · Restrained reveal + thread rules (once each) ────── */

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        if (entry.target.classList.contains("thread")) {
          entry.target.classList.add("drawn");
        } else {
          entry.target.classList.add("in");
        }
        io.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    document.querySelectorAll(".reveal, .thread.rule").forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    document.querySelectorAll(".thread.rule").forEach(function (el) { el.classList.add("drawn"); });
  }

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

  /* ── 5 · Missing images degrade to the material placeholder ─ */

  document.querySelectorAll(".hero-photo img, .collection-photo img, .gallery-item img").forEach(function (img) {
    function markMissing() {
      var wrap = img.closest("figure") || img.parentElement;
      if (wrap) wrap.classList.add("img-missing");
    }
    if (img.complete && img.naturalWidth === 0) markMissing();
    img.addEventListener("error", markMissing);
  });

  /* ── 6 · Inquiry form → honest mailto: fallback ──────────── */

  /* REPLACE with the studio's real address before launch
     (see README: public launch is blocked until this is real): */
  var STUDIO_EMAIL = "REPLACE-WITH-STUDIO-EMAIL@example.com";

  var form = document.getElementById("inquiry-form");
  var formError = document.getElementById("form-error");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var s = STRINGS[lang];
    var v = function (id) { return document.getElementById(id).value.trim(); };
    var name = v("f-name"),
        company = v("f-company"),
        inquiry = v("f-inquiry"),
        message = v("f-message");

    if (!name || !company || !inquiry || !message) {
      formError.hidden = false;
      return;
    }
    formError.hidden = true;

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
