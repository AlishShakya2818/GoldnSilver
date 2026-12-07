// refresh-usdnpr: saves Nepal Rastra Bank's daily USD/NPR mid rate in nepal_rate_settings.
// Protected by the same secret header as refresh-market-prices. Untested against the live NRB API.
import { createClient } from "npm:@supabase/supabase-js@2";

const json = (b: unknown, s = 200) =>
  new Response(JSON.stringify(b), { status: s, headers: { "Content-Type": "application/json" } });
const nepalDate = (offset = 0) =>
  new Date(Date.now() + (5 * 60 + 45) * 60000 + offset * 864e5).toISOString().slice(0, 10);

Deno.serve(async (req) => {
  const secret = Deno.env.get("MARKET_REFRESH_SECRET");
  if (!secret || req.headers.get("x-market-refresh-secret") !== secret) return json({ error: "Unauthorized" }, 401);

  let key: string | undefined;
  try { key = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default; } catch { /* ignore */ }
  key ??= Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const url = Deno.env.get("SUPABASE_URL");
  if (!key || !url) return json({ error: "Server not configured" }, 500);

  try {
    const r = await fetch(
      `https://www.nrb.org.np/api/forex/v1/rates?page=1&per_page=10&from=${nepalDate(-7)}&to=${nepalDate()}`,
      { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(8000) },
    );
    if (!r.ok) throw new Error(`NRB HTTP ${r.status}`);
    const days = ((await r.json())?.data?.payload ?? []) as any[];
    days.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    for (const day of days) {
      const usd = (day.rates ?? []).find((x: any) => x?.currency?.ISO3 === "USD");
      if (!usd) continue;
      const unit = Number(usd.currency?.unit) || 1;
      const mid = (Number(usd.buy) + Number(usd.sell)) / 2 / unit;
      if (!(mid > 80 && mid < 300)) throw new Error(`USD/NPR out of range: ${mid}`);
      const db = createClient(url, key, { auth: { persistSession: false } });
      const { error } = await db.from("nepal_rate_settings")
        .update({ usdnpr: Math.round(mid * 10000) / 10000, usdnpr_date: String(day.date).slice(0, 10), updated_at: new Date().toISOString() })
        .eq("id", 1);
      if (error) throw error;
      return json({ ok: true, usdnpr: mid, date: day.date });
    }
    throw new Error("USD not found in NRB reply");
  } catch (e) {
    console.error("refresh-usdnpr failed:", e instanceof Error ? e.message : e);
    return json({ error: "USD/NPR refresh failed" }, 502);
  }
});