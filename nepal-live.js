/*
 * nepal-live.js — keeps the Nepal rate cards current without a page reload.
 * Every 60 s it re-reads today's published rate rows (manual or formula) and
 * updates #goldRate / #silverRate. Load after script.js. Safe to remove.
 */
(() => {
  "use strict";
  const db = window.gnsSupabase;
  if (!db) return;
  const targets = { gold: "goldRate", silver: "silverRate" };

  const nepalToday = () =>
    new Date(Date.now() + (5 * 60 + 45) * 60000).toISOString().slice(0, 10);

  async function refresh() {
    if (document.hidden) return;
    try {
      const { data, error } = await db
        .from("local_rate_updates")
        .select("metal, rate")
        .eq("rate_date", nepalToday())
        .eq("currency", "NPR")
        .eq("unit", "tola")
        .eq("is_published", true);
      if (error || !data) return;
      data.forEach(({ metal, rate }) => {
        const el = document.getElementById(targets[metal]);
        const value = Number(rate);
        if (!el || !(value > 0)) return;
        const next = el.textContent.replace(/\d[\d,]*(\.\d+)?/, Math.round(value).toLocaleString("en-US"));
        if (/\d/.test(el.textContent) && next !== el.textContent) {
          el.textContent = next;
          el.classList.remove("nl-flash");
          void el.offsetWidth;                 // restart the flash animation
          el.classList.add("nl-flash");
        }
      });
    } catch (e) { /* keep the last shown rate */ }
  }

  const style = document.createElement("style");
  style.textContent =
    "@keyframes nlFlash{from{opacity:.35}to{opacity:1}}" +
    ".nl-flash{animation:nlFlash 1.2s ease-out}" +
    "@media (prefers-reduced-motion:reduce){.nl-flash{animation:none}}";
  document.head.append(style);

  setInterval(refresh, 60000);
  document.addEventListener("visibilitychange", refresh);
})();
