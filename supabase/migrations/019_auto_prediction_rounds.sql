-- 019_auto_prediction_rounds.sql
-- Automatic daily Higher/Lower rounds on Nepal rates.
--   * Opens one gold and one silver round each Nepal weekday at ~00:20,
--     opening price = the most recent published rate BEFORE today (yesterday's close).
--   * Predictions lock at 09:00 Nepal time.
--   * After the day ends, settles against that day's final published rate.
--   * Unchanged rate, or no final rate -> round is CANCELLED (void), not "everyone wrong".
-- Uses the same provider name as your admin button, so the admin screen keeps working
-- (the admin can still open or settle by hand). Run in: Supabase > SQL Editor.

create or replace function public.auto_open_prediction_rounds()
returns jsonb
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  d       date        := (now() at time zone 'Asia/Kathmandu')::date;
  v_close timestamptz := ((d + time '09:00') at time zone 'Asia/Kathmandu');
  prev    record;
  opened  integer := 0;
begin
  -- Nepal Sunday (0) and Saturday (6): international market closed, rates would tie.
  if extract(dow from d) in (0, 6) then
    return jsonb_build_object('ok', true, 'skipped', 'weekend');
  end if;
  if v_close <= now() + interval '1 minute' then
    return jsonb_build_object('ok', true, 'skipped', 'after the 09:00 deadline');
  end if;
  if exists (
    select 1 from public.prediction_rounds
    where provider = 'nepal_admin_rates' and opened_at is not null
      and (opened_at at time zone 'Asia/Kathmandu')::date = d
  ) then
    return jsonb_build_object('ok', true, 'skipped', 'already opened today');
  end if;

  for prev in
    select distinct on (metal) metal, rate
    from public.local_rate_updates
    where currency = 'NPR' and unit = 'tola' and is_published
      and metal in ('gold', 'silver')
      and rate_date < d and rate_date >= d - 5
    order by metal, rate_date desc
  loop
    insert into public.prediction_rounds
      (metal, provider, provider_symbol, quote_currency, opening_price, opened_at, closes_at, status)
    values
      (prev.metal, 'nepal_admin_rates',
       case when prev.metal = 'gold' then 'GOLD_NPR_TOLA' else 'SILVER_NPR_TOLA' end,
       'NPR', prev.rate, now(), v_close, 'open');
    opened := opened + 1;
  end loop;
  return jsonb_build_object('ok', true, 'rounds_opened', opened);
end $$;

create or replace function public.auto_settle_prediction_rounds()
returns jsonb
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  today   date := (now() at time zone 'Asia/Kathmandu')::date;
  r       record;
  fin     numeric;
  v_choice public.prediction_choice;
  n_settled integer := 0;
  n_void    integer := 0;
begin
  update public.prediction_rounds set status = 'closed'
  where status = 'open' and closes_at <= now();

  for r in
    select * from public.prediction_rounds
    where provider = 'nepal_admin_rates' and status = 'closed'
      and (opened_at at time zone 'Asia/Kathmandu')::date < today
    for update
  loop
    select l.rate into fin
    from public.local_rate_updates l
    where l.metal = r.metal and l.currency = 'NPR' and l.unit = 'tola' and l.is_published
      and l.rate_date = (r.opened_at at time zone 'Asia/Kathmandu')::date;

    if fin is null or fin = r.opening_price then
      update public.prediction_rounds set status = 'cancelled' where id = r.id;
      n_void := n_void + 1;
    else
      v_choice := case when fin > r.opening_price then 'higher' else 'lower' end;
      update public.predictions p set is_correct = (p.choice = v_choice) where p.round_id = r.id;
      update public.prediction_rounds
        set settlement_price = fin, settled_at = now(), status = 'settled'
        where id = r.id;
      n_settled := n_settled + 1;
    end if;
  end loop;
  return jsonb_build_object('ok', true, 'settled', n_settled, 'cancelled', n_void);
end $$;

revoke all on function public.auto_open_prediction_rounds()   from public, anon, authenticated;
revoke all on function public.auto_settle_prediction_rounds() from public, anon, authenticated;
grant execute on function public.auto_open_prediction_rounds()   to service_role;
grant execute on function public.auto_settle_prediction_rounds() to service_role;

-- SCHEDULE (run once, separately). Hourly at :35 UTC = :20 Nepal. The 00:20 Nepal run
-- does the work; later runs only catch up if one was missed (they never duplicate).
-- select cron.schedule('prediction-cycle', '35 * * * *', $$
--   select public.auto_settle_prediction_rounds();
--   select public.auto_open_prediction_rounds(); $$);