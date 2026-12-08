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
  setInterval(tick, REFRESH_MS);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) tick(); });
})();