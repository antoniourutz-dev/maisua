-- Local/disposable database only. Apply the migration first. Run with psql
-- -v ON_ERROR_STOP=1 -f this_file. Tests roll back; not a production check.
begin;
do $$
begin
  if has_function_privilege('anon', 'public.maisua_voice_reserve()', 'execute')
      or has_function_privilege('authenticated', 'public.maisua_voice_reserve()', 'execute')
      or has_schema_privilege('anon', 'maisua_voice_private', 'usage')
      or has_schema_privilege('authenticated', 'maisua_voice_private', 'usage') then
    raise exception 'Unexpected browser privilege';
  end if;
end $$;

set local role service_role;
do $$
declare
  u timestamp := clock_timestamp() at time zone 'UTC';
  m timestamp := date_trunc('minute', u);
  d date := u::date;
  mo date := date_trunc('month', u)::date;
begin
  -- A future minute makes the test stable even if a real minute rolls over.
  update maisua_voice_private.quota set minute_bucket = m + interval '1 minute',
    day_bucket = d + 1, month_bucket = (mo + interval '1 month')::date,
    minute_calls = 11, day_calls = 0, month_calls = 383;
  if public.maisua_voice_reserve() <> 'ok_warning' then raise exception 'Expected 80%% warning'; end if;
  if public.maisua_voice_reserve() <> 'rate' then raise exception 'Expected minute cap'; end if;
  update maisua_voice_private.quota set minute_bucket = m - interval '1 minute';
  if public.maisua_voice_reserve() <> 'ok' then raise exception 'Expected minute reset, no repeat warning'; end if;

  update maisua_voice_private.quota set day_calls = 79;
  if public.maisua_voice_reserve() <> 'ok' then raise exception 'Expected final daily permit'; end if;
  if public.maisua_voice_reserve() <> 'daily' then raise exception 'Expected daily cap'; end if;
  update maisua_voice_private.quota set day_bucket = d - 1;
  if public.maisua_voice_reserve() <> 'ok' then raise exception 'Expected day reset'; end if;
  if (select month_calls from maisua_voice_private.quota) <> 387 then
    raise exception 'Daily reset erased monthly usage';
  end if;
  update maisua_voice_private.quota set month_calls = 479;
  if public.maisua_voice_reserve() <> 'ok' then raise exception 'Expected final monthly permit'; end if;
  if public.maisua_voice_reserve() <> 'monthly' then raise exception 'Expected monthly cap'; end if;
  update maisua_voice_private.quota set month_bucket = (mo - interval '1 month')::date;
  if public.maisua_voice_reserve() <> 'ok' then raise exception 'Expected monthly reset'; end if;
  if (select month_calls from maisua_voice_private.quota) <> 1 then
    raise exception 'Expected one reservation in new month';
  end if;
end $$;
rollback;
