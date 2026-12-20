-- Prepared only. Do not apply to a connected project as part of T23C.
create schema if not exists maisua_voice_private;
revoke all on schema maisua_voice_private from public, anon, authenticated;
grant usage on schema maisua_voice_private to service_role;

create table maisua_voice_private.daily (
  day date primary key,
  calls integer not null default 0,
  cost bigint not null default 0,
  alerted boolean not null default false
);
create table maisua_voice_private.lease (
  id uuid primary key default gen_random_uuid(),
  expires_at timestamptz not null
);
alter table maisua_voice_private.daily enable row level security;
alter table maisua_voice_private.lease enable row level security;
revoke all on all tables in schema maisua_voice_private from public, anon, authenticated;
grant select, insert, update, delete on all tables in schema maisua_voice_private to service_role;

create function public.maisua_voice_reserve(
  p_cost bigint, p_calls_cap integer, p_cost_cap bigint, p_parallel integer
) returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  ts timestamptz;
  d date;
  used maisua_voice_private.daily%rowtype;
  lease_id uuid;
begin
  if p_cost is null or p_cost <= 0 or p_calls_cap is null or p_calls_cap <= 0
    or p_cost_cap is null or p_cost_cap <= 0 or p_parallel is null or p_parallel not between 1 and 25
  then return jsonb_build_object('status', 'unavailable'); end if;

  -- Same lock across isolates and the midnight boundary.
  perform pg_advisory_xact_lock(1764655691, 23);
  ts := clock_timestamp();
  d := (ts at time zone 'Europe/Madrid')::date;
  insert into maisua_voice_private.daily(day) values (d) on conflict do nothing;
  select * into used from maisua_voice_private.daily where day = d;
  if used.calls >= p_calls_cap or p_cost > p_cost_cap - used.cost then
    update maisua_voice_private.daily set alerted = true where day = d;
    return jsonb_build_object('status', 'limit', 'alert', not used.alerted);
  end if;
  delete from maisua_voice_private.lease where expires_at <= ts;
  if (select count(*) from maisua_voice_private.lease) >= p_parallel then
    return jsonb_build_object('status', 'busy');
  end if;
  update maisua_voice_private.daily set calls = calls + 1, cost = cost + p_cost where day = d;
  insert into maisua_voice_private.lease(expires_at)
    values (ts + interval '60 seconds') returning id into lease_id;
  return jsonb_build_object('status', 'ok', 'lease', lease_id);
end;
$$;

create function public.maisua_voice_release(p_lease uuid)
returns void language sql security invoker set search_path = '' as $$
  delete from maisua_voice_private.lease where id = p_lease;
$$;

revoke all on function public.maisua_voice_reserve(bigint, integer, bigint, integer) from public, anon, authenticated;
revoke all on function public.maisua_voice_release(uuid) from public, anon, authenticated;
grant execute on function public.maisua_voice_reserve(bigint, integer, bigint, integer) to service_role;
grant execute on function public.maisua_voice_release(uuid) to service_role;
