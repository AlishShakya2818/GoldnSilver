/*
 * nepal-live.js — keeps the Nepal rate cards and charts current without a reload.
 * Every 5 minutes (and when the tab becomes visible again) it asks script.js to
 * reload today's rates, which re-draws the cards and charts. Safe to remove.
 * Requires one line in script.js:  window.gnsReloadNepalRates = loadNepalMarketData;
 */
(() => {
  "use strict";
  const REFRESH_MS = 5 * 60 * 1000;
  const ids = ["goldRate", "silverRate"];
  const last = {};

  const tick = () => {
    if (!document.hidden && typeof window.gnsReloadNepalRates === "function") {
      window.gnsReloadNepalRates();
    }
  };

  // Brief fade when a displayed rate actually changes.
  const watch = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    last[id] = el.textContent;
    new MutationObserver(() => {
      const now = el.textContent;
      if (now !== last[id] && !/not available/i.test(now) && /\d/.test(last[id] || "")) {
        el.classList.remove("nl-flash");
        void el.offsetWidth;
        el.classList.add("nl-flash");
      }
      last[id] = now;
    }).observe(el, { childList: true, characterData: true, subtree: true });
  };

  const style = document.createElement("style");
  style.textContent =
    "@keyframes nlFlash{from{opacity:.35}to{opacity:1}}" +
    ".nl-flash{animation:nlFlash 1.2s ease-out}" +
    "@media (prefers-reduced-motion:reduce){.nl-flash{animation:none}}";
  document.head.append(style);

  ids.forEach(watch);
  // Top bar: replace the fixed "SOURCE PENDING" text with the real status of today's rates.
  const label = document.querySelector(".announcement .demo-label");
  const setLabel = (text) => {
    if (!label) return;
    const nodes = [...label.childNodes].filter((n) => n.nodeType === 3 && n.nodeValue.trim());
    if (nodes.length) { if (nodes[nodes.length - 1].nodeValue.trim() !== text) nodes[nodes.length - 1].nodeValue = "\n        " + text + "\n      "; }
    else label.append(text);
  };
  const syncStatus = () => {
    const gold = document.getElementById("goldRate"), note = document.querySelector(".gold-card .rate-footnote");
    if (!gold || !/\d/.test(gold.textContent)) return setLabel("NEPAL RATES · SOURCE PENDING");
    setLabel(note && /estimate/i.test(note.textContent) ? "NEPAL RATES · ESTIMATED" : "NEPAL RATES · PUBLISHED");
  };
  const goldEl = document.getElementById("goldRate");
  if (goldEl) new MutationObserver(syncStatus).observe(goldEl, { childList: true, characterData: true, subtree: true });
  setTimeout(syncStatus, 1500); setInterval(syncStatus, 60000);

  setInterval(tick, REFRESH_MS);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
})();