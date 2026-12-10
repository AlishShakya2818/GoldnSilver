-- 024_official_rates_recent.sql  (run AFTER importing the CSV)
-- Official FENEGOSIDA rates for 28 Nov - 8 Dec 2026. Replaces formula estimates for those
-- finished days; any manual entry is left untouched. Run in: Supabase > SQL Editor.
insert into public.local_rate_updates (metal, rate, currency, unit, rate_date, source, is_published)
values
('gold',248100,'NPR','tola','2026-11-29','FENEGOSIDA archive',true),
('gold',249100,'NPR','tola','2026-11-30','FENEGOSIDA archive',true),
('gold',244000,'NPR','tola','2026-12-01','FENEGOSIDA archive',true),
('gold',244300,'NPR','tola','2026-12-02','FENEGOSIDA archive',true),
('gold',249700,'NPR','tola','2026-12-03','FENEGOSIDA archive',true),
('gold',251000,'NPR','tola','2026-12-04','FENEGOSIDA archive',true),
('gold',257200,'NPR','tola','2026-12-06','FENEGOSIDA archive',true),
('gold',254500,'NPR','tola','2026-12-07','FENEGOSIDA archive',true),
('gold',254600,'NPR','tola','2026-12-08','FENEGOSIDA archive',true),
('silver',3215,'NPR','tola','2026-11-29','FENEGOSIDA archive',true),
('silver',3250,'NPR','tola','2026-11-30','FENEGOSIDA archive',true),
('silver',3160,'NPR','tola','2026-12-01','FENEGOSIDA archive',true),
('silver',3170,'NPR','tola','2026-12-02','FENEGOSIDA archive',true),
('silver',3355,'NPR','tola','2026-12-03','FENEGOSIDA archive',true),
('silver',3275,'NPR','tola','2026-12-04','FENEGOSIDA archive',true),
('silver',3395,'NPR','tola','2026-12-06','FENEGOSIDA archive',true),
('silver',3350,'NPR','tola','2026-12-07','FENEGOSIDA archive',true),
('silver',3335,'NPR','tola','2026-12-08','FENEGOSIDA archive',true)
on conflict (metal, rate_date, unit, currency) do update
  set rate = excluded.rate, source = excluded.source
  where public.local_rate_updates.source = 'formula';
