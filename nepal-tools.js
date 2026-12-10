/*
 * nepal-tools.js — (1) market estimate section, (2) better weight converter,
 * (3) jewellery price calculator. Load after script.js and i18n.js.
 * Unit standards are in one place below: change them here if your shop uses different values.
 */
(() => {
  "use strict";
  const db = window.gnsSupabase;
  const TOLA_G = 11.6638, AANA_PER_TOLA = 16, LAL_PER_TOLA = 100, OZT_G = 31.1035, TAX_RATE = 0.005;
  const UNIT_G = { tola: TOLA_G, aana: TOLA_G / AANA_PER_TOLA, lal: TOLA_G / LAL_PER_TOLA, gram: 1, kg: 1000, ozt: OZT_G };
  const LABEL = { tola: "Tola", aana: "Aana", lal: "Lal", gram: "Gram", kg: "Kilogram", ozt: "Troy ounce" };
  const ne = () => Boolean(window.gnsI18n && window.gnsI18n.get() === "ne");
  const n0 = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
  const nd = (d) => new Intl.NumberFormat("en-IN", { maximumFractionDigits: d });
  const rs = (v) => "Rs. " + n0.format(Math.round(v));
  const $ = (id) => document.getElementById(id);
  const num = (id) => { const v = parseFloat($(id).value); return Number.isFinite(v) && v > 0 ? v : 0; };
  const unitOptions = (keys) => keys.map((k) => `<option value="${k}">${LABEL[k]}</option>`).join("");
  const rows = (items) => items.map(([k, v, cls]) => `<div${cls ? ` class="${cls}"` : ""}><dt>${k}</dt><dd>${v}</dd></div>`).join("");

  /* ---------- (2) weight converter ---------- */
  const conv = document.querySelector("#tools .converter-card");
  if (conv) {
    conv.innerHTML = '<span class="tool-index">02 / WEIGHT CONVERTER</span><h3>Weight <em>converter</em></h3>' +
      '<p class="muted-copy">Convert between tola, aana, lal, grams and more.</p>' +
      '<label for="cvValue">Enter amount</label><input type="number" id="cvValue" min="0" step="any" value="1" />' +
      '<label for="cvFrom">From</label><select id="cvFrom">' + unitOptions(["tola", "aana", "lal", "gram", "kg", "ozt"]) + '</select>' +
      '<dl class="nt-list" id="cvOut" aria-live="polite"></dl>';
    const run = () => {
      const from = $("cvFrom").value, grams = (parseFloat($("cvValue").value) || 0) * UNIT_G[from];
      $("cvOut").innerHTML = rows(Object.keys(UNIT_G).filter((u) => u !== from).map((u) => [LABEL[u], nd(4).format(grams / UNIT_G[u])]));
    };
    $("cvValue").addEventListener("input", run); $("cvFrom").addEventListener("change", run); run();
  }

  /* ---------- (3) jewellery price calculator ---------- */
  const grid = document.querySelector("#tools .tools-grid");
  if (grid) {
    const card = document.createElement("article");
    card.className = "tool-card tool-wide";
    card.innerHTML = '<span class="tool-index">03 / JEWELLERY PRICE</span><h3>Jewellery price <em>calculator</em></h3>' +
      "<p class=\"muted-copy\">Estimate the price from weight, jarti and jyala. Fill in your jeweller's figures.</p>" +
      '<div class="form-row"><div><label for="jcMetal">Metal</label><select id="jcMetal"><option value="gold">Gold</option><option value="silver">Silver</option></select></div>' +
      '<div><label for="jcRate">Rate per tola (Rs.)</label><input type="number" id="jcRate" min="0" step="any" /></div></div>' +
      '<p class="nt-hint" id="jcHint"></p>' +
      '<div class="form-row"><div><label for="jcWeight">Net weight</label><input type="number" id="jcWeight" min="0" step="any" placeholder="e.g. 2.5" /></div>' +
      '<div><label for="jcUnit">Unit</label><select id="jcUnit">' + unitOptions(["tola", "aana", "lal", "gram"]) + '</select></div></div>' +
      '<div class="form-row"><div><label for="jcJarti">Jarti (waste) %</label><input type="number" id="jcJarti" min="0" step="any" placeholder="e.g. 10" /></div>' +
      '<div><label for="jcJyala">Jyala (making charge)</label><input type="number" id="jcJyala" min="0" step="any" placeholder="e.g. 5000" /></div>' +
      '<div><label for="jcMode">Jyala is</label><select id="jcMode"><option value="tola">Per tola</option><option value="total">Total amount</option><option value="pct">% of metal value</option></select></div></div>' +
      '<p class="nt-fixed">Tax is 0.5% of the metal value.</p><dl class="nt-list" id="jcOut" aria-live="polite"></dl>' +
      '<p class="nt-est-note">Estimate only. Ask your jeweller for the final bill.</p>';
    grid.appendChild(card);
    let published = {}, est = {};
    const calc = () => {
      const rate = num("jcRate"), unit = $("jcUnit").value, netTola = (num("jcWeight") * UNIT_G[unit]) / TOLA_G;
      if (!rate || !netTola) { $("jcOut").innerHTML = ""; return; }
      const jarti = netTola * (num("jcJarti") / 100), finalTola = netTola + jarti, metal = finalTola * rate, tax = metal * TAX_RATE;
      const j = num("jcJyala"), mode = $("jcMode").value, jyala = mode === "tola" ? j * finalTola : mode === "pct" ? (metal * j) / 100 : j;
      $("jcOut").innerHTML = rows([
        ["Net weight", `${nd(3).format(netTola)} tola · ${nd(2).format(netTola * TOLA_G)} g`],
        ["Final weight", `${nd(3).format(finalTola)} tola · ${nd(2).format(finalTola * TOLA_G)} g`],
        ["Metal value", rs(metal)], ["Tax (0.5%)", rs(tax)], ["Jyala", rs(jyala)], ["Total price", rs(metal + tax + jyala), "nt-total"]]);
    };
    const hint = () => {
      const m = $("jcMetal").value, p = published[m], e = est[m];
      $("jcHint").innerHTML = (p ? `<span>Latest published rate</span>: ${rs(p)} ` : "") + (e ? '<button type="button" id="jcUseEst">Use today\'s estimate</button>' : "");
      const b = $("jcUseEst"); if (b) b.addEventListener("click", () => { $("jcRate").value = Math.round(e); calc(); });
    };
    const setRate = () => { const p = published[$("jcMetal").value]; if (p) $("jcRate").value = p; hint(); calc(); };
    ["jcRate", "jcWeight", "jcJarti", "jcJyala"].forEach((id) => $(id).addEventListener("input", calc));
    ["jcUnit", "jcMode"].forEach((id) => $(id).addEventListener("change", calc));
    $("jcMetal").addEventListener("change", setRate);
    if (db) (async () => {
      try {
        for (const m of ["gold", "silver"]) {
          const { data } = await db.from("local_rate_updates").select("rate").eq("metal", m).eq("currency", "NPR").eq("unit", "tola").eq("is_published", true).order("rate_date", { ascending: false }).limit(1);
          if (data && data[0]) published[m] = Number(data[0].rate);
        }
      } catch (e) { /* the calculator still works with a typed rate */ }
      window.addEventListener("gns:estimates", (ev) => { est = ev.detail || {}; hint(); });
      setRate();
    })();
  }

  /* ---------- (1) market estimate section ---------- */
  const after = document.getElementById("rates");
  if (db && after) {
    const sec = document.createElement("section");
    sec.className = "section-wrap"; sec.id = "nepalEstimate"; sec.hidden = true;
    sec.innerHTML = '<div class="section-heading"><div><p class="eyebrow">INTERNATIONAL MARKET · IN NEPALI RUPEES</p><h2>Market <em>estimate</em></h2></div>' +
      '<p class="section-aside">Calculated from international prices.<br />This is not the official Nepal rate.</p></div><div class="tools-grid" id="estGrid"></div>' +
      '<p class="nt-est-note">Estimates move with the international market. Official rates are published separately above.</p>';
    after.after(sec);
    let last = [];
    const when = (iso) => new Intl.DateTimeFormat(ne() ? "ne-NP-u-nu-latn" : "en-GB", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kathmandu" }).format(new Date(iso));
    const draw = () => {
      const g = $("estGrid"); g.replaceChildren();
      last.forEach((r) => {
        const rate = Number(r.rate), prev = r.prev_rate == null ? null : Number(r.prev_rate), d = prev ? rate - prev : 0;
        const cls = d > 0 ? "nt-up" : d < 0 ? "nt-down" : "nt-flat";
        const a = document.createElement("article"); a.className = "tool-card";
        a.innerHTML = `<span class="tool-index">${r.metal === "gold" ? "GOLD" : "SILVER"} · NEPAL</span><h3>${r.metal === "gold" ? "Gold" : "Silver"} <em>estimate</em></h3>` +
          `<p class="nt-est-value">${rs(rate)}</p><p class="${cls}">${prev ? `${d > 0 ? "↑" : d < 0 ? "↓" : ""} ${rs(Math.abs(d))} (${Math.abs((d / prev) * 100).toFixed(2)}%) ` : ""}<span>${prev ? "vs yesterday's estimate" : "Estimated per tola"}</span></p>` +
          `<dl class="nt-list">${rows([["International price", `USD ${nd(2).format(Number(r.usd_per_oz))} / oz`], ["Dollar rate", `NPR ${nd(2).format(Number(r.usdnpr))}`], ["Updated", when(r.observed_at)]])}</dl>`;
        g.appendChild(a);
      });
    };
    const load = async () => {
      try {
        const { data, error } = await db.rpc("get_nepal_estimates");
        if (error || !data || !data.length) return;
        last = data.sort((a, b) => (a.metal < b.metal ? -1 : 1)); sec.hidden = false; draw();
        const map = {}; last.forEach((r) => { map[r.metal] = Number(r.rate); });
        window.dispatchEvent(new CustomEvent("gns:estimates", { detail: map }));
      } catch (e) { /* keep the section hidden if the estimate is unavailable */ }
    };
    document.addEventListener("gns:language", draw);
    load(); setInterval(() => { if (!document.hidden) load(); }, 300000);
  }
})();
