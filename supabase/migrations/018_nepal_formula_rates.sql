-- 018_nepal_formula_rates.sql
-- Computes Nepal gold/silver rates per tola from international prices:
--   rate = USD per oz x USD/NPR x 0.375 x factor   (gold 1.2188, silver 1.3310)
-- SHADOW MODE by default: results go to nepal_formula_log only. When
-- auto_publish = true they are also written to local_rate_updates (source
-- 'formula'), and a manual entry for the same day is NEVER overwritten.
-- Run in: Supabase Dashboard > SQL Editor.

create table if not exists public.nepal_rate_settings (
  id           smallint primary key default 1 check (id = 1),
  gold_factor  numeric(8,4) not null default 1.2188,
  silver_factor numeric(8,4) not null default 1.3310,
  usdnpr       numeric(10,4),
  usdnpr_date  date,
  auto_publish boolean not null default false,
  updated_at   timestamptz not null default now()
);
insert into public.nepal_rate_settings (id) values (1) on conflict do nothing;

create table if not exists public.nepal_formula_log (
  nepal_date  date not null,
  metal       public.metal_type not null,
  rate        numeric(18,4) not null,
  usd_per_oz  numeric(14,4) not null,
  usdnpr      numeric(10,4) not null,
  factor      numeric(8,4)  not null,
  observed_at timestamptz   not null,
  computed_at timestamptz   not null default now(),
  primary key (nepal_date, metal)
);

alter table public.nepal_rate_settings enable row level security;
alter table public.nepal_formula_log   enable row level security;

drop policy if exists "Admins read settings" on public.nepal_rate_settings;
create policy "Admins read settings" on public.nepal_rate_settings
  for select to authenticated using ((select public.is_admin()));
drop policy if exists "Admins read formula log" on public.nepal_formula_log;
create policy "Admins read formula log" on public.nepal_formula_log
  for select to authenticated using ((select public.is_admin()));

grant select on public.nepal_rate_settings, public.nepal_formula_log to authenticated;
grant select, insert, update on public.nepal_rate_settings, public.nepal_formula_log to service_role;

-- The calculation. A run at 00:00 Nepal time still counts for the day that
-- just ended (that run is the day's "close").
create or replace function public.update_nepal_formula_rates()
returns jsonb
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  s public.nepal_rate_settings%rowtype;
  d date := ((now() - interval '1 minute') at time zone 'Asia/Kathmandu')::date;
  m record; f numeric; step numeric; r numeric; done int := 0;
begin
  select * into s from public.nepal_rate_settings where id = 1;
  if s.usdnpr is null or s.usdnpr_date is null or s.usdnpr_date < d - 3 then
    return jsonb_build_object('ok', false, 'reason', 'USD/NPR missing or older than 3 days');
  end if;

  for m in
    select distinct on (metal) metal, price_per_troy_ounce as p, observed_at
    from public.market_price_cache
    where metal in ('gold', 'silver') and quote_currency = 'USD'
    order by metal, observed_at desc
  loop
    continue when m.observed_at < now() - interval '6 hours';   -- skip stale feed
    f    := case when m.metal = 'gold' then s.gold_factor else s.silver_factor end;
    step := case when m.metal = 'gold' then 100 else 5 end;      -- Nepal quoting steps
    r    := round(m.p * s.usdnpr * 0.375 * f / step) * step;

    insert into public.nepal_formula_log
      (nepal_date, metal, rate, usd_per_oz, usdnpr, factor, observed_at)
    values (d, m.metal, r, m.p, s.usdnpr, f, m.observed_at)
    on conflict (nepal_date, metal) do update set
      rate = excluded.rate, usd_per_oz = excluded.usd_per_oz, usdnpr = excluded.usdnpr,
      factor = excluded.factor, observed_at = excluded.observed_at, computed_at = now();

    if s.auto_publish then
      insert into public.local_rate_updates
        (metal, rate, currency, unit, rate_date, source, is_published)
      values (m.metal, r, 'NPR', 'tola', d, 'formula', true)
      on conflict (metal, rate_date, unit, currency) do update
        set rate = excluded.rate
        where public.local_rate_updates.source = 'formula';       -- manual always wins
    end if;
    done := done + 1;
  end loop;
  return jsonb_build_object('ok', true, 'nepal_date', d, 'metals_updated', done);
end $$;

revoke all on function public.update_nepal_formula_rates() from public, anon, authenticated;
grant execute on function public.update_nepal_formula_rates() to service_role;

-- Back-test view: formula vs the rates your brother entered by hand.
create or replace view public.nepal_formula_vs_manual with (security_invoker = true) as
select l.nepal_date, l.metal, l.rate as formula_rate, u.rate as manual_rate,
       round((l.rate / u.rate - 1) * 100, 2) as diff_percent
from public.nepal_formula_log l
join public.local_rate_updates u
  on u.rate_date = l.nepal_date and u.metal = l.metal
 and u.unit = 'tola' and u.currency = 'NPR' and u.source <> 'formula'
order by l.nepal_date desc, l.metal;
grant select on public.nepal_formula_vs_manual to authenticated;

-- ---------------------------------------------------------------
-- SCHEDULING (run separately, once). First enable the extensions in
-- Dashboard > Database > Extensions: pg_cron and pg_net.
--
-- 1) Compute every 15 minutes (database only, no API cost):
--    select cron.schedule('nepal-formula-rates', '*/15 * * * *',
--      $$ select public.update_nepal_formula_rates() $$);
--
-- 2) Refresh international prices. Pick an interval that fits your
--    goldapi plan (30 min is about 2,900 calls/month for gold + silver).
--    Paste your real secret ONLY in the SQL Editor, never in a file:
--    select cron.schedule('market-refresh', '*/30 * * * *', $$
--      select net.http_post(
--        url := 'https://YOUR_PROJECT_REF.supabase.co/functions/v1/refresh-market-prices',
--        headers := jsonb_build_object('x-market-refresh-secret', 'YOUR_SECRET')) $$);
--
-- 3) Refresh USD/NPR once a morning (04:30 UTC = 10:15 Nepal):
--    select cron.schedule('usdnpr-refresh', '30 4 * * *', $$
--      select net.http_post(
--        url := 'https://YOUR_PROJECT_REF.supabase.co/functions/v1/refresh-usdnpr',
--        headers := jsonb_build_object('x-market-refresh-secret', 'YOUR_SECRET')) $$);