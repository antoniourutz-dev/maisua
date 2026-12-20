-- Run only against an isolated test database after applying the local migration.
begin;
set local role service_role;
do $$
declare
  a jsonb;
  b jsonb;
  n integer;
begin
  a := public.maisua_voice_reserve(30, 2, 70, 1);
  if a->>'status' <> 'ok' then raise exception 'expected first reservation'; end if;
  b := public.maisua_voice_reserve(30, 2, 70, 1);
  if b->>'status' <> 'busy' then raise exception 'expected shared concurrency limit'; end if;
  perform public.maisua_voice_release((a->>'lease')::uuid);
  a := public.maisua_voice_reserve(40, 2, 70, 1);
  if a->>'status' <> 'ok' then raise exception 'exact daily cap must be admitted'; end if;
  perform public.maisua_voice_release((a->>'lease')::uuid);
  a := public.maisua_voice_reserve(1, 3, 70, 1);
  if a is distinct from '{"alert":true,"status":"limit"}'::jsonb then raise exception 'expected euro cap and first alert'; end if;
  a := public.maisua_voice_reserve(1, 2, 200, 1);
  if a is distinct from '{"alert":false,"status":"limit"}'::jsonb then raise exception 'expected calls cap and no duplicate alert'; end if;
  select calls into n from maisua_voice_private.daily where day = (clock_timestamp() at time zone 'Europe/Madrid')::date;
  if n <> 2 then raise exception 'denied reservations must not increment usage'; end if;
  if has_function_privilege('anon', 'public.maisua_voice_reserve(bigint,integer,bigint,integer)', 'execute')
      or has_function_privilege('authenticated', 'public.maisua_voice_release(uuid)', 'execute')
  then raise exception 'ledger functions must not be callable by frontend roles'; end if;
end $$;
rollback;
