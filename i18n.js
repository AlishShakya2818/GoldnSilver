/*
 * i18n.js — English / नेपाली switch for the public site.
 * Replaces visible text using the dictionary below (exact text match), including
 * text that other scripts add later. Original English is restored when you switch back.
 * Console helper: gnsI18n.missing() lists text that still has no Nepali translation.
 */
(() => {
  "use strict";
  const KEY = "gnsLang";
  const D = {
    "Home":"गृहपृष्ठ","Today's Rates":"आजको दर","Market Watch":"बजार अवलोकन","Challenge":"च्यालेन्ज",
    "Articles":"लेखहरू","Tools":"उपकरणहरू","RATES · NEPAL":"दर · नेपाल",
    "THE NEPAL PRECIOUS METALS JOURNAL":"नेपाल बहुमूल्य धातु पत्रिका","DAILY CHALLENGE":"दैनिक च्यालेन्ज",
    "Your daily question is ready.":"तपाईंको दैनिक प्रश्न तयार छ।","Go to today's quiz ↗":"आजको क्विजमा जानुहोस् ↗",
    "Sign in":"साइन इन","Signed in":"साइन इन गरिएको","Sign out":"साइन आउट","Explore Rates":"दरहरू हेर्नुहोस्",
    "Today's quiz is ready.":"आजको क्विज तयार छ।","NAVIGATION":"नेभिगेसन",
    "Gold N Silver Challenge":"गोल्ड एन सिल्भर च्यालेन्ज","Articles & Guides":"लेख तथा मार्गदर्शन",
    "Calculators":"क्याल्कुलेटरहरू","About":"हाम्रोबारे","Independent market information · Nepal":"स्वतन्त्र बजार जानकारी · नेपाल",
    "PRECIOUS METALS · NEPAL":"बहुमूल्य धातु · नेपाल","THE DAILY MARKET EDITION":"दैनिक बजार संस्करण",
    "Know the value.":"मूल्य चिन्नुहोस्।","Read between the lines.":"पङ्क्तिबीचको कुरा पढ्नुहोस्।",
    "View today's rates":"आजको दर हेर्नुहोस्","Read market stories":"बजारका कथा पढ्नुहोस्",
    "MARKET INFORMATION":"बजार जानकारी","FOR EVERYDAY DECISIONS":"दैनिक निर्णयका लागि","EDITION DATE":"संस्करण मिति",
    "GOLD · SILVER · MARKET INSIGHT":"सुन · चाँदी · बजार विश्लेषण","SCROLL TO EXPLORE ↓":"तल स्क्रोल गर्नुहोस् ↓",
    "THE NUMBERS TODAY":"आजका अङ्क","Today's":"आजको","rates":"दर","Daily Nepal rates":"दैनिक नेपाल दर",
    "Verified local rates":"प्रमाणित स्थानीय दर","Per tola · Nepalese Rupees":"प्रति तोला · नेपाली रुपैयाँ",
    "FINE GOLD · 24K":"शुद्ध सुन · 24K","Fine Gold":"शुद्ध सुन","Silver":"चाँदी","FINE SILVER":"शुद्ध चाँदी",
    "Not available":"उपलब्ध छैन","PER TOLA":"प्रति तोला","Awaiting verified source":"प्रमाणित स्रोतको प्रतीक्षामा",
    "Official Nepal market rate · NPR per tola":"नेपाल बजारको दर · रु प्रति तोला",
    "Waiting for today's published Nepal rate":"आजको प्रकाशित नेपाल दरको प्रतीक्षामा",
    "Today's rates are awaiting publication":"आजको दर प्रकाशनको प्रतीक्षामा छ",
    "Estimate from international prices":"अन्तर्राष्ट्रिय मूल्यबाट अनुमानित",
    "TRACK THE LOCAL MARKET":"स्थानीय बजार पछ्याउनुहोस्","Nepal market":"नेपाल बजार","trends":"प्रवृत्ति",
    "Historical local rates":"ऐतिहासिक स्थानीय दर","NPR per tola":"रु प्रति तोला","GOLD · NEPAL":"सुन · नेपाल",
    "Gold price history":"सुनको मूल्य इतिहास","SILVER · NEPAL":"चाँदी · नेपाल","Silver price history":"चाँदीको मूल्य इतिहास",
    "7D":"७ दिन","30D":"३० दिन","90D":"९० दिन","1Y":"१ वर्ष","A CLOSER LOOK":"नजिकबाट हेर्दा","Market":"बजार","watch":"अवलोकन",
    "INTERNATIONAL MARKET · TRADINGVIEW":"अन्तर्राष्ट्रिय बजार · TradingView",
    "International spot market · USD per troy ounce":"अन्तर्राष्ट्रिय हाजिर बजार · अमेरिकी डलर प्रति ट्रोय औंस",
    "INTERNATIONAL":"अन्तर्राष्ट्रिय","International Spot Prices":"अन्तर्राष्ट्रिय हाजिर मूल्य","Connecting...":"जडान हुँदैछ...",
    "Loading...":"लोड हुँदैछ...","Loading…":"लोड हुँदैछ…","Loading":"लोड हुँदैछ","Gold":"सुन",
    "USD / troy ounce":"अमेरिकी डलर / ट्रोय औंस","Waiting for price data":"मूल्य तथ्याङ्कको प्रतीक्षामा",
    "Open chart on TradingView":"TradingView मा चार्ट खोल्नुहोस्","NOT NEPAL RETAIL RATES":"नेपालको खुद्रा दर होइन",
    "REGIONAL OVERVIEW":"क्षेत्रीय अवलोकन","Across":"सम्पूर्ण","Nepal":"नेपाल","NATIONAL REFERENCE":"राष्ट्रिय सन्दर्भ",
    "Published Nepal rates":"प्रकाशित नेपाल दर","LEARN · PREDICT · EARN BADGES":"सिक्नुहोस् · अनुमान गर्नुहोस् · उपलब्धि चिह्न कमाउनुहोस्",
    "The Gold N Silver":"गोल्ड एन सिल्भर","Test your market knowledge":"आफ्नो बजार ज्ञान परीक्षण गर्नुहोस्",
    "One new challenge every day":"हरेक दिन एउटा नयाँ च्यालेन्ज","YOUR DAILY MARKET QUIZ":"तपाईंको दैनिक बजार क्विज",
    "How well do you know":"तपाईं कति जान्नुहुन्छ","gold and silver?":"सुन र चाँदीबारे?",
    "QUESTION OF THE DAY":"आजको प्रश्न","ONE QUESTION DAILY":"दैनिक एउटा प्रश्न","POINTS":"अङ्क","QUESTION 01":"प्रश्न ०१",
    "ONE QUESTION · FOUR CHOICES":"एउटा प्रश्न · चारवटा विकल्प","Loading today's question…":"आजको प्रश्न लोड हुँदैछ…",
    "Submit answer ↗":"उत्तर पेश गर्नुहोस् ↗","Submitting…":"पेश गर्दै…","Quit quiz":"क्विज छोड्नुहोस्",
    "GOLD N SILVER DAILY CHALLENGE":"गोल्ड एन सिल्भर दैनिक च्यालेन्ज","NO ENTRY FEE · JUST FOR FUN":"कुनै शुल्क छैन · केवल रमाइलोका लागि",
    "YOUR DAILY STREAK":"तपाईंको दैनिक निरन्तरता","days":"दिन","Play every day to keep your streak going.":"निरन्तरता कायम राख्न हरेक दिन खेल्नुहोस्।",
    "WHY PLAY?":"किन खेल्ने?","Build your knowledge":"आफ्नो ज्ञान बढाउनुहोस्","Learn useful facts about precious metals.":"बहुमूल्य धातुबारे उपयोगी कुरा सिक्नुहोस्।",
    "Collect achievements":"उपलब्धि जम्मा गर्नुहोस्","Unlock badges as you complete challenges.":"च्यालेन्ज पूरा गर्दै उपलब्धि चिह्न अनलक गर्नुहोस्।",
    "Keep your streak":"निरन्तरता कायम राख्नुहोस्","Create an account to save your progress.":"प्रगति सुरक्षित राख्न खाता बनाउनुहोस्।",
    "DON'T LOSE YOUR PROGRESS":"आफ्नो प्रगति नगुमाउनुहोस्","Your next challenge starts tomorrow.":"तपाईंको अर्को च्यालेन्ज भोलि सुरु हुन्छ।",
    "Create free account ↗":"निःशुल्क खाता बनाउनुहोस् ↗","THE MARKET CALL · NEPAL":"बजार अनुमान · नेपाल","Higher or":"बढ्छ कि","lower?":"घट्छ?",
    "LIVE NEPAL ROUNDS":"लाइभ नेपाल राउन्डहरू","NEPAL GOLD":"नेपाल सुन","Gold · NPR / tola":"सुन · रु / तोला",
    "Round opening rate":"राउन्ड सुरुको दर","Checking today's Nepal prediction round…":"आजको नेपाल अनुमान राउन्ड जाँच गर्दै…",
    "Where will the next published Nepal gold rate move?":"अर्को प्रकाशित नेपाल सुनको दर कता जान्छ?","Higher":"बढ्छ","Lower":"घट्छ",
    "Correct answer":"सही उत्तर","Not quite — 0 points this time":"ठीक भएन — यसपटक ० अङ्क"
  };
  Object.assign(D, {
    "01 / VALUE ESTIMATOR":"01 / मूल्य अनुमानक","02 / WEIGHT CONVERTER":"02 / तौल रूपान्तरक",
    "1 tola = 11.6638 grams.":"1 तोला = 11.6638 ग्राम।","A clearer view of":"अझ स्पष्ट दृष्टिकोण:",
    "A considered view of gold, silver and the market in Nepal.":"नेपालमा सुन, चाँदी र बजारबारे विचारपूर्ण दृष्टिकोण।",
    "ABOUT THIS JOURNAL":"यस पत्रिकाबारे","About us":"हाम्रोबारे","Achievements":"उपलब्धिहरू","All time":"सबै समय",
    "All topics":"सबै विषय","Answer 100 daily questions correctly":"100 दैनिक प्रश्नको सही उत्तर दिनुहोस्",
    "Approved market perspectives":"स्वीकृत बजार दृष्टिकोणहरू","At least 8 characters":"कम्तीमा 8 अक्षर",
    "Back to articles":"लेखहरूमा फर्कनुहोस्",
    "By creating an account, you agree to use the challenge for educational and entertainment purposes.":"खाता बनाउँदा तपाईं यो च्यालेन्ज शैक्षिक र मनोरञ्जनका उद्देश्यले मात्र प्रयोग गर्न सहमत हुनुहुन्छ।",
    "CHART EMBED: TRADINGVIEW · OANDA SYMBOL":"चार्ट: TradingView · OANDA सङ्केत","COMMUNITY NOTES":"समुदायका टिप्पणी",
    "Calculate estimate ↗":"अनुमान निकाल्नुहोस् ↗","Century Club":"शतक क्लब",
    "Choose gold price direction":"सुनको मूल्यको दिशा छान्नुहोस्","Choose international metal chart":"अन्तर्राष्ट्रिय धातु चार्ट छान्नुहोस्",
    "Choose silver price direction":"चाँदीको मूल्यको दिशा छान्नुहोस्",
    "City-wise Nepal rates are not available until a verified local source is connected.":"प्रमाणित स्थानीय स्रोत जोडिएसम्म सहरअनुसार नेपाल दर उपलब्ध छैन।",
    "City-wise Nepal rates will appear here after a verified local source is connected. We are not displaying estimated or invented city prices.":"प्रमाणित स्थानीय स्रोत जोडिएपछि सहरअनुसार नेपाल दर यहाँ देखिनेछ। हामी अनुमानित वा बनावटी सहरको मूल्य देखाउँदैनौं।",
    "Close":"बन्द गर्नुहोस्","Close account window":"खाता विन्डो बन्द गर्नुहोस्","Close navigation":"नेभिगेसन बन्द गर्नुहोस्",
    "Comments are reviewed by the site administrator before appearing publicly.":"टिप्पणीहरू सार्वजनिक हुनुअघि साइट प्रशासकले समीक्षा गर्छन्।",
    "Complete seven consecutive daily quizzes":"लगातार सात दिन दैनिक क्विज पूरा गर्नुहोस्",
    "Complete thirty consecutive daily quizzes":"लगातार तीस दिन दैनिक क्विज पूरा गर्नुहोस्",
    "Confirm password":"पासवर्ड पुष्टि गर्नुहोस्","Contact":"सम्पर्क",
    "Convert between the traditional tola measurement and grams.":"परम्परागत तोला र ग्रामबीच रूपान्तरण गर्नुहोस्।",
    "Convert weight ↗":"तौल रूपान्तरण गर्नुहोस् ↗",
    "Create a free account to save your streak, collect badges and track your quiz progress.":"आफ्नो निरन्तरता सुरक्षित राख्न, उपलब्धि चिह्न जम्मा गर्न र क्विज प्रगति हेर्न निःशुल्क खाता बनाउनुहोस्।",
    "Create account":"खाता बनाउनुहोस्","DEADLINE PASSED":"समय सकियो","Daily challenge":"दैनिक च्यालेन्ज",
    "Daily quiz notifications":"दैनिक क्विज सूचनाहरू","Daily quiz reminder":"दैनिक क्विज सम्झना","Disclaimer":"अस्वीकरण",
    "Dismiss reminder":"सम्झना हटाउनुहोस्","Display name":"प्रदर्शन नाम","END OF ARTICLE":"लेखको अन्त्य",
    "EST. NEPAL":"स्थापित · नेपाल","EXPLORE":"अन्वेषण गर्नुहोस्","Email address":"इमेल ठेगाना","Enter amount":"रकम राख्नुहोस्",
    "Enter weight":"तौल राख्नुहोस्","Enter your password again":"पासवर्ड फेरि राख्नुहोस्",
    "Estimate the metal value by weight and purity. Making charges and taxes are not included.":"तौल र शुद्धताका आधारमा धातुको मूल्य अनुमान गर्नुहोस्। बनाइ शुल्क र कर समावेश छैन।",
    "FACEBOOK UPDATE":"फेसबुक अपडेट","FROM OUR FACEBOOK PAGE":"हाम्रो फेसबुक पेजबाट"
  });
  const MON = { jan:"जनवरी", feb:"फेब्रुअरी", mar:"मार्च", apr:"अप्रिल", may:"मे", jun:"जुन",
    jul:"जुलाई", aug:"अगस्ट", sep:"सेप्टेम्बर", oct:"अक्टोबर", nov:"नोभेम्बर", dec:"डिसेम्बर" };
  const mon = (w) => MON[w.slice(0, 3).toLowerCase()] || w;
  const rs = (t) => t.replace(/\bRs\.?/g, "रु.");
  const noise = (t) => !/[A-Za-z]{3,}/.test(t.replace(/\b(Rs|NPR|USD|AM|PM)\b/g, ""));
  const P = [
    [/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/, (m, d, mo, y) => `${d} ${mon(mo)} ${y}`],
    [/^Estimate from international prices · Updated ([A-Za-z]+) (\d+), (.*)$/, (m, mo, d, t) => `अन्तर्राष्ट्रिय मूल्यबाट अनुमानित · अद्यावधिक: ${mon(mo)} ${d}, ${t}`],
    [/^Updated ([A-Za-z]+) (\d+), (.*)$/, (m, mo, d, t) => `अद्यावधिक: ${mon(mo)} ${d}, ${t}`],
    [/^(\d+) MIN READ$/, "$1 मिनेट पढाइ"],
    [/^(\d+)-Day Streak$/, "$1 दिनको निरन्तरता"],
    [/^(\d+) published records? · (.*) over this period$/, (m, n, c) => `${n} प्रकाशित अभिलेख · ${rs(c)} यस अवधिमा`],
    [/^Per 10g: (.*)$/, "प्रति १० ग्राम: $1"],
    [/^Source: (.*)$/, "स्रोत: $1"],
    [/^Correct answer! \+(\d+) points$/, "सही उत्तर! +$1 अङ्क"],
    [/^Correct answer: (.*)$/, "सही उत्तर: $1"],
  ];
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEXTAREA", "CODE", "PRE"]);
  const norm = (s) => s.replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  const tr = (en) => {
    const k = norm(en);
    if (D[k]) return D[k];
    for (const [re, out] of P) if (re.test(k)) return k.replace(re, out);
    return null;
  };

  let lang = localStorage.getItem(KEY) === "ne" ? "ne" : "en";
  const missing = new Set();
  const textRec = new WeakMap();       // text node -> {en, ne}
  let busy = false, observer = null, button = null;

  function applyText(n) {
    const cur = n.nodeValue, rec = textRec.get(n);
    if (lang === "ne") {
      if (rec && cur === rec.ne) return;
      const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(cur);
      if (!/[A-Za-z]/.test(m[2])) return;
      const ne = tr(m[2]);
      if (ne) { const out = m[1] + ne + m[3]; textRec.set(n, { en: cur, ne: out }); n.nodeValue = out; }
      else if (!noise(m[2])) missing.add(norm(m[2]));
    } else if (rec && cur === rec.ne) { n.nodeValue = rec.en; textRec.delete(n); }
  }
  function applyAttrs(el) {
    el.__i18n = el.__i18n || {};
    ATTRS.forEach((a) => {
      const cur = el.getAttribute && el.getAttribute(a);
      if (!cur) return;
      const rec = el.__i18n[a];
      if (lang === "ne") {
        if (rec && cur === rec.ne) return;
        const ne = tr(cur);
        if (ne) { el.__i18n[a] = { en: cur, ne }; el.setAttribute(a, ne); } else if (!noise(cur)) missing.add(norm(cur));
      } else if (rec && cur === rec.ne) { el.setAttribute(a, rec.en); delete el.__i18n[a]; }
    });
  }
  function walk(root) {
    if (root.nodeType === 3) { if (!root.parentElement || !SKIP.has(root.parentElement.tagName) && !root.parentElement.closest("[data-no-i18n]")) applyText(root); return; }
    if (root.nodeType !== 1 || SKIP.has(root.tagName) || root.closest("[data-no-i18n]")) return;
    applyAttrs(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    while (w.nextNode()) {
      const n = w.currentNode;
      if (n.nodeType === 3) { const p = n.parentElement; if (p && !SKIP.has(p.tagName) && !p.closest("[data-no-i18n]")) applyText(n); }
      else if (!SKIP.has(n.tagName)) applyAttrs(n);
    }
  }
  function run(fn) { busy = true; try { fn(); } finally { if (observer) observer.takeRecords(); busy = false; } }

  function loadFonts() {
    if (document.getElementById("gnsNeFonts")) return;
    const l = document.createElement("link");
    l.id = "gnsNeFonts"; l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Noto+Serif+Devanagari:wght@500;600;700&display=swap";
    document.head.append(l);
  }
  let titleEn = null;
  function setLang(next) {
    lang = next === "ne" ? "ne" : "en";
    localStorage.setItem(KEY, lang);
    document.documentElement.lang = lang;
    if (lang === "ne") loadFonts();
    run(() => {
      walk(document.body);
      if (titleEn === null) titleEn = document.title;
      document.title = lang === "ne" ? (tr(titleEn) || "गोल्ड एन सिल्भर रेट्स | नेपाल") : titleEn;
    });
    if (button) {
      button.textContent = lang === "ne" ? "EN" : "नेपाली";
      button.setAttribute("aria-label", lang === "ne" ? "Switch to English" : "नेपालीमा हेर्नुहोस्");
    }
    document.dispatchEvent(new CustomEvent("gns:language", { detail: { lang } }));
  }

  function init() {
    button = document.createElement("button");
    button.setAttribute("data-no-i18n", ""); button.type = "button"; button.className = "lang-toggle"; button.id = "langToggle";
    button.addEventListener("click", () => setLang(lang === "ne" ? "en" : "ne"));
    const actions = document.querySelector(".header-actions");
    if (actions) actions.prepend(button); else document.body.prepend(button);

    observer = new MutationObserver((muts) => {
      if (busy || lang !== "ne") return;
      run(() => muts.forEach((m) => {
        if (m.type === "characterData") applyText(m.target);
        else if (m.type === "attributes") applyAttrs(m.target);
        else m.addedNodes.forEach(walk);
      }));
    });
    observer.observe(document.body, { childList: true, subtree: true, characterData: true,
      attributes: true, attributeFilter: ATTRS });
    setLang(lang);
  }

  window.gnsI18n = { set: setLang, get: () => lang, missing: () => [...missing].sort() };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();