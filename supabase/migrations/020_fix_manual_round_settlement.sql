-- 020_fix_manual_round_settlement.sql
-- Fixes auto_settle_prediction_rounds() for rounds opened with the ADMIN BUTTON.
-- Those rounds open at today's own rate, so comparing with today's final rate always
-- tied and got cancelled. Now:
--   * auto rounds (opened at yesterday's close): settle on that day's final rate
--   * admin-button rounds (opening = that day's own rate): settle on the next
--     published day's rate; wait if none yet; cancel after 5 days with none
--   * unchanged rate -> cancelled (void). Run in: Supabase > SQL Editor.

create or replace function public.auto_settle_prediction_rounds()
returns jsonb
language plpgsql security definer
set search_path = public, pg_temp
as $$
declare
  today     date := (now() at time zone 'Asia/Kathmandu')::date;
  r         record;
  d         date;
  same_day  numeric;
  fin       numeric;
  v_choice  public.prediction_choice;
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
    d := (r.opened_at at time zone 'Asia/Kathmandu')::date;

    select l.rate into same_day
    from public.local_rate_updates l
    where l.metal = r.metal and l.currency = 'NPR' and l.unit = 'tola'
      and l.is_published and l.rate_date = d;

    if same_day is not null and same_day = r.opening_price then
      -- admin-button round: use the next published, finished day
      select l.rate into fin
      from public.local_rate_updates l
      where l.metal = r.metal and l.currency = 'NPR' and l.unit = 'tola'
        and l.is_published and l.rate_date > d and l.rate_date < today
      order by l.rate_date asc limit 1;
      if fin is null then
        if d < today - 5 then
          update public.prediction_rounds set status = 'cancelled' where id = r.id;
          n_void := n_void + 1;
        end if;
        continue;                      -- otherwise wait for the next day's rate
      end if;
    else
      fin := same_day;                 -- auto round (may be null -> cancelled below)
    end if;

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

revoke all on function public.auto_settle_prediction_rounds() from public, anon, authenticated;
grant execute on function public.auto_settle_prediction_rounds() to service_role;