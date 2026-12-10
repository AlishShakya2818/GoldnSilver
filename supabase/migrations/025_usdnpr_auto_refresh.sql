-- 025_usdnpr_auto_refresh.sql
-- Fetches Nepal Rastra Bank's daily USD/NPR rate automatically (no Edge Function, no secrets).
-- Two-step because pg_net is asynchronous: each run (1) applies the answer to an earlier request,
-- then (2) sends a new request if today's rate is not stored yet.
-- Needs the pg_net and pg_cron extensions (Dashboard > Database > Extensions). Run in: SQL Editor.

create table if not exists public.usdnpr_pending (
  request_id   bigint primary key,
  requested_at timestamptz not null default now()
);
alter table public.usdnpr_pending enable row level security;   -- no policies: nobody but the function

create or replace function public.usdnpr_refresh()
returns jsonb
language plpgsql security definer
set search_path = public, extensions, pg_temp
as $$
declare
  today   date := (now() at time zone 'Asia/Kathmandu')::date;
  after_noon boolean := (now() at time zone 'Asia/Kathmandu')::time > time '12:00';
  p record; r record; j jsonb; day jsonb; usd jsonb;
  mid numeric; unit numeric; d date; eff date; applied boolean := false; rid bigint; s public.nepal_rate_settings%rowtype;
begin
  -- 1) apply finished requests
  for p in select * from public.usdnpr_pending order by requested_at loop
    select * into r from net._http_response where id = p.request_id;
    if found then
      delete from public.usdnpr_pending where request_id = p.request_id;
      if r.status_code = 200 then
        begin
          j := r.content::jsonb;
          for day in select e from jsonb_array_elements(coalesce(j #> '{data,payload}', '[]'::jsonb)) as t(e)
                     order by e ->> 'date' desc loop
            select x into usd from jsonb_array_elements(coalesce(day -> 'rates', '[]'::jsonb)) as t(x)
              where upper(coalesce(x #>> '{currency,ISO3}', x #>> '{currency,iso3}')) = 'USD' limit 1;
            if usd is not null then
              unit := coalesce(nullif(usd #>> '{currency,unit}', '')::numeric, 1);
              mid  := ((usd ->> 'buy')::numeric + (usd ->> 'sell')::numeric) / 2 / unit;
              d    := (day ->> 'date')::date;
              -- NRB sometimes skips holidays: after midday, carry the latest rate (max 7 days old) forward
              eff  := case when d = today then today when after_noon and d >= today - 7 then today else d end;
              if mid between 80 and 300 then
                update public.nepal_rate_settings
                   set usdnpr = round(mid, 4), usdnpr_date = eff, updated_at = now()
                 where id = 1 and (usdnpr_date is null or eff >= usdnpr_date);
                applied := true;
              end if;
              exit;
            end if;
          end loop;
        exception when others then
          raise warning 'usdnpr_refresh parse failed: %', sqlerrm;
        end;
      end if;
    elsif p.requested_at < now() - interval '1 hour' then
      delete from public.usdnpr_pending where request_id = p.request_id;
    end if;
  end loop;

  -- 2) ask again if today's rate is not stored yet
  select * into s from public.nepal_rate_settings where id = 1;
  if s.usdnpr_date is distinct from today and not exists (select 1 from public.usdnpr_pending) then
    select net.http_get(url := 'https://www.nrb.org.np/api/forex/v1/rates?page=1&per_page=5&from='
           || to_char(today - 7, 'YYYY-MM-DD') || '&to=' || to_char(today, 'YYYY-MM-DD')) into rid;
    insert into public.usdnpr_pending (request_id) values (rid);
  end if;

  select * into s from public.nepal_rate_settings where id = 1;
  return jsonb_build_object('applied', applied, 'usdnpr', s.usdnpr, 'usdnpr_date', s.usdnpr_date,
                            'pending', (select count(*) from public.usdnpr_pending));
end $$;

revoke all on function public.usdnpr_refresh() from public, anon, authenticated;
grant execute on function public.usdnpr_refresh() to service_role;

-- SCHEDULE (run once, separately, after testing): every 20 min from 09:45 to ~15:40 Nepal time,
-- but it only calls NRB while today's rate is still missing.
-- select cron.schedule('usdnpr-refresh', '*/20 4-9 * * *', $$ select public.usdnpr_refresh() $$);
