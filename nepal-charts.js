/*
 * nepal-charts.js — interactive Nepal gold/silver rate chart (replaces the two old canvas charts).
 * Data: public.local_rate_updates (official, manual and formula rows). Needs window.gnsSupabase.
 * Load after script.js and i18n.js. Remove the script tag to get the old charts back.
 */
(() => {
  "use strict";
  const db = window.gnsSupabase, host = document.getElementById("nepalHistory");
  if (!db || !host) return;
  const heading = host.querySelector(".section-heading"), oldGrid = host.querySelector(".nepal-chart-grid");
  if (!heading) return;
  if (oldGrid) oldGrid.hidden = true;

  const NS = "http://www.w3.org/2000/svg";
  const COL = { gold: "#b18b43", silver: "#8a9a8f" };
  const RANGES = [["7D", 7], ["30D", 30], ["90D", 90], ["6M", 183], ["1Y", 366], ["All", 0]];
  const S = { metal: "gold", range: 30, rows: { gold: [], silver: [] }, full: false, idx: null, view: [], geom: null };
  const ne = () => Boolean(window.gnsI18n && window.gnsI18n.get() === "ne");
  const nf = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
  const rs = (v) => "Rs. " + nf.format(Math.round(v));
  const FMT = { short: { day: "numeric", month: "short" }, month: { month: "short", year: "numeric" }, long: { day: "numeric", month: "long", year: "numeric" } };
  const fd = (iso, kind) => new Intl.DateTimeFormat(ne() ? "ne-NP-u-nu-latn" : "en-GB", { ...FMT[kind], timeZone: "UTC" }).format(new Date(iso + "T00:00:00Z"));
  const nepalToday = () => new Date(Date.now() + (5 * 60 + 45) * 60000);

  const panel = document.createElement("div");
  panel.className = "nc-panel";
  panel.innerHTML =
    '<div class="nc-controls"><div class="nc-seg" id="ncMetal" role="group" aria-label="Metal">' +
    '<button type="button" data-metal="gold" aria-pressed="true">Gold</button><button type="button" data-metal="silver" aria-pressed="false">Silver</button></div>' +
    '<div class="nc-seg" id="ncRange" role="group" aria-label="Time range">' +
    RANGES.map(([l, d]) => `<button type="button" data-range="${d}" aria-pressed="${d === 30}">${l}</button>`).join("") + "</div></div>" +
    '<p class="nc-now"><strong id="ncNow">—</strong><span class="nc-delta" id="ncDelta"></span><small id="ncNowLbl"></small></p>' +
    '<div class="nc-box" id="ncBox"><svg id="ncSvg" tabindex="0" role="img" aria-label="Nepal rate chart. Use the left and right arrow keys to read each day."></svg><div class="nc-tip" id="ncTip" aria-hidden="true"></div></div>' +
    '<dl class="nc-stats" id="ncStats"></dl>' +
    '<details class="nc-details"><summary>View this range as a table</summary><table><thead><tr><th scope="col">Date</th><th scope="col">Per tola</th></tr></thead><tbody id="ncBody"></tbody></table></details>' +
    '<p class="nc-note">Official rates come from FENEGOSIDA. Days marked as estimates are calculated from international prices.</p>';
  heading.after(panel);
  const $ = (id) => document.getElementById(id);

  const svgEl = (tag, attrs, parent) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; };
  const niceStep = (span, count) => { const raw = span / count, mag = Math.pow(10, Math.floor(Math.log10(raw))), n = raw / mag; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag; };

  async function fetchRows(fromISO) {
    const out = [];
    for (let from = 0; ; from += 1000) {
      let q = db.from("local_rate_updates").select("metal,rate,rate_date,source")
        .eq("currency", "NPR").eq("unit", "tola").eq("is_published", true)
        .order("rate_date", { ascending: true }).order("metal", { ascending: true }).range(from, from + 999);
      if (fromISO) q = q.gte("rate_date", fromISO);
      const { data, error } = await q;
      if (error) throw error;
      out.push(...data);
      if (data.length < 1000) break;
    }
    return out;
  }
  function setRows(rows) {
    S.rows = { gold: [], silver: [] };
    rows.forEach((r) => { const v = Number(r.rate); if (S.rows[r.metal] && v > 0) S.rows[r.metal].push({ d: r.rate_date, v, e: r.source === "formula" }); });
  }

  function current() {
    const all = S.rows[S.metal];
    let pts = S.range ? all.slice(-S.range) : all;
    if (pts.length > 900) { const k = Math.ceil(pts.length / 900); pts = pts.filter((_, i) => i % k === 0 || i === pts.length - 1); }
    return pts;
  }

  function render(animate) {
    const svg = $("ncSvg"), W = svg.clientWidth || 800, H = svg.clientHeight || 340;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.replaceChildren();
    const data = (S.view = current()), n = data.length;
    if (n < 2) {
      S.geom = null; $("ncStats").replaceChildren(); $("ncBody").replaceChildren();
      const t = svgEl("text", { x: W / 2, y: H / 2, "text-anchor": "middle", class: "nc-empty" }, svg); t.textContent = "Not enough records for this period.";
      $("ncNow").textContent = "—"; $("ncDelta").textContent = ""; $("ncNowLbl").textContent = ""; return;
    }
    const vals = data.map((p) => p.v), m = { l: W < 520 ? 58 : 74, r: 14, t: 14, b: 30 };
    let mn = Math.min(...vals), mx = Math.max(...vals); const pad = (mx - mn) * 0.12 || mx * 0.01; mn -= pad; mx += pad;
    const step = niceStep(mx - mn, 4), y0 = Math.floor(mn / step) * step, y1 = Math.ceil(mx / step) * step;
    const iw = W - m.l - m.r, ih = H - m.t - m.b, X = (i) => m.l + (i * iw) / (n - 1), Y = (v) => m.t + (1 - (v - y0) / (y1 - y0)) * ih;
    S.geom = { X, Y, m, W, iw };
    const col = COL[S.metal], defs = svgEl("defs", {}, svg), lg = svgEl("linearGradient", { id: "ncArea", x1: 0, x2: 0, y1: 0, y2: 1 }, defs);
    svgEl("stop", { offset: 0, "stop-color": col, "stop-opacity": 0.2 }, lg); svgEl("stop", { offset: 1, "stop-color": col, "stop-opacity": 0 }, lg);
    const grid = svgEl("g", { class: "nc-grid" }, svg), axis = svgEl("g", { class: "nc-axis" }, svg);
    for (let v = y0; v <= y1 + 1e-6; v += step) { const y = Y(v); svgEl("line", { x1: m.l, x2: W - m.r, y1: y, y2: y }, grid); svgEl("text", { x: m.l - 10, y: y + 4, "text-anchor": "end" }, axis).textContent = nf.format(v); }
    const ticks = W < 520 ? 3 : 5, long = n > 100;
    for (let k = 0; k < ticks; k++) { const i = Math.round((k * (n - 1)) / (ticks - 1)); svgEl("text", { x: X(i), y: H - 8, "text-anchor": k === 0 ? "start" : k === ticks - 1 ? "end" : "middle" }, axis).textContent = fd(data[i].d, long ? "month" : "short"); }
    let path = ""; data.forEach((p, i) => { path += (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(p.v).toFixed(1); });
    const area = svgEl("path", { d: `${path}L${X(n - 1)} ${m.t + ih}L${X(0)} ${m.t + ih}Z`, fill: "url(#ncArea)" }, svg);
    const line = svgEl("path", { d: path, class: "nc-line", stroke: col }, svg);
    const end = svgEl("circle", { cx: X(n - 1), cy: Y(vals[n - 1]), r: 4.5, fill: col, class: "nc-dot" }, svg);
    S.cross = svgEl("line", { class: "nc-cross", x1: 0, x2: 0, y1: m.t, y2: m.t + ih, opacity: 0 }, svg);
    S.dot = svgEl("circle", { r: 5, fill: col, class: "nc-dot", opacity: 0 }, svg);
    const hit = svgEl("rect", { x: m.l, y: m.t, width: iw, height: ih, fill: "transparent" }, svg);
    if (animate && !matchMedia("(prefers-reduced-motion: reduce)").matches && line.getTotalLength) {
      const L = line.getTotalLength(); line.style.strokeDasharray = L; line.style.strokeDashoffset = L; area.style.opacity = 0; end.style.opacity = 0;
      requestAnimationFrame(() => { line.style.transition = "stroke-dashoffset 1.1s cubic-bezier(.6,0,.2,1)"; line.style.strokeDashoffset = 0; area.style.transition = "opacity .6s .7s"; area.style.opacity = 1; end.style.transition = "opacity .3s 1s"; end.style.opacity = 1; });
    }
    const move = (e) => { const r = svg.getBoundingClientRect(); showIdx(Math.round((((e.clientX - r.left) * (W / r.width)) - m.l) / iw * (n - 1))); };
    hit.addEventListener("pointermove", move); hit.addEventListener("pointerdown", move); hit.addEventListener("pointerleave", hideTip);
    const first = data[0], last = data[n - 1], diff = last.v - first.v, pct = (diff / first.v) * 100;
    $("ncNow").textContent = rs(last.v);
    const cls = diff > 0 ? "nc-up" : diff < 0 ? "nc-down" : "nc-flat";
    $("ncDelta").className = "nc-delta " + cls; $("ncDelta").textContent = `${diff > 0 ? "↑" : diff < 0 ? "↓" : ""} ${rs(Math.abs(diff))} (${Math.abs(pct).toFixed(2)}%)`;
    $("ncNowLbl").textContent = `${last.e ? "Estimate" : "Latest"} · ${fd(last.d, "long")}`;
    renderStats(data, diff, pct, cls); renderTable(data);
    if (S.idx !== null) showIdx(S.idx);
  }

  function renderStats(data, diff, pct, cls) {
    let hi = 0, lo = 0; data.forEach((p, i) => { if (p.v > data[hi].v) hi = i; if (p.v < data[lo].v) lo = i; });
    const items = [["High", rs(data[hi].v), fd(data[hi].d, "long")], ["Low", rs(data[lo].v), fd(data[lo].d, "long")],
      ["Change", `${diff > 0 ? "↑" : diff < 0 ? "↓" : ""} ${rs(Math.abs(diff))}`, `${Math.abs(pct).toFixed(2)}% · ${fd(data[0].d, "short")} → ${fd(data[data.length - 1].d, "short")}`]];
    const dl = $("ncStats"); dl.replaceChildren();
    items.forEach(([a, b, c], k) => { const w = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd"), sm = document.createElement("small");
      dt.textContent = a; dd.textContent = b; if (k === 2) dd.className = cls; sm.textContent = c; dd.appendChild(sm); w.append(dt, dd); dl.appendChild(w); });
  }
  function renderTable(data) {
    const body = $("ncBody"); body.replaceChildren(); const n = data.length, every = n <= 31 ? 1 : n <= 200 ? 7 : Math.ceil(n / 60);
    for (let i = n - 1; i >= 0; i -= every) { const tr = document.createElement("tr"), a = document.createElement("td"), b = document.createElement("td");
      a.textContent = fd(data[i].d, "long"); b.textContent = rs(data[i].v); tr.append(a, b); body.appendChild(tr); }
  }

  function showIdx(i) {
    if (!S.geom || !S.view.length) return;
    const n = S.view.length; i = Math.max(0, Math.min(n - 1, i)); S.idx = i;
    const { X, Y, W } = S.geom, p = S.view[i], x = X(i), y = Y(p.v), svg = $("ncSvg"), tip = $("ncTip"), scale = svg.getBoundingClientRect().width / W;
    S.cross.setAttribute("x1", x); S.cross.setAttribute("x2", x); S.cross.setAttribute("opacity", 1);
    S.dot.setAttribute("cx", x); S.dot.setAttribute("cy", y); S.dot.setAttribute("opacity", 1);
    tip.replaceChildren(); const st = document.createElement("strong"), sp = document.createElement("span"), key = document.createElement("i"), tag = document.createElement("em");
    st.textContent = rs(p.v); key.style.background = COL[S.metal]; tag.textContent = p.e ? "Estimate" : "Official rate";
    sp.append(key, document.createTextNode(fd(p.d, "long")), tag); tip.append(st, sp);
    const boxW = $("ncBox").clientWidth, tw = tip.offsetWidth || 170;
    tip.style.left = Math.max(tw / 2, Math.min(boxW - tw / 2, x * scale)) + "px"; tip.style.top = Math.max(0, y * scale - tip.offsetHeight - 14) + "px"; tip.classList.add("show");
  }
  function hideTip() { $("ncTip").classList.remove("show"); if (S.cross) { S.cross.setAttribute("opacity", 0); S.dot.setAttribute("opacity", 0); } S.idx = null; }

  const press = (group, btn) => group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
  $("ncMetal").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; press(e.currentTarget, b); S.metal = b.dataset.metal; S.idx = null; render(true); });
  $("ncRange").addEventListener("click", async (e) => {
    const b = e.target.closest("button"); if (!b) return; press(e.currentTarget, b); S.range = Number(b.dataset.range); S.idx = null;
    if (S.range === 0 && !S.full) { try { $("ncNowLbl").textContent = "Loading history…"; setRows(await fetchRows(null)); S.full = true; } catch (err) { console.error("Chart history failed:", err); } }
    render(true);
  });
  $("ncSvg").addEventListener("keydown", (e) => { const n = S.view.length; let i = S.idx === null ? n - 1 : S.idx;
    if (e.key === "ArrowLeft") i--; else if (e.key === "ArrowRight") i++; else if (e.key === "Home") i = 0; else if (e.key === "End") i = n - 1; else return; e.preventDefault(); showIdx(i); });
  $("ncSvg").addEventListener("blur", hideTip);
  document.addEventListener("gns:language", () => render(false));
  let rz; window.addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => render(false), 150); });

  (async () => {
    try { const from = nepalToday(); from.setUTCDate(from.getUTCDate() - 366); setRows(await fetchRows(from.toISOString().slice(0, 10))); }
    catch (err) { console.error("Chart data failed:", err); }
    render(true);
  })();
})();
