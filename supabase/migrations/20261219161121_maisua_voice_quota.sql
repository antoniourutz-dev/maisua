begin;

-- Keep only one aggregate row. No IP, user, phrase, recording or result.
create schema maisua_voice_private;
revoke all on schema maisua_voice_private from public, anon, authenticated;
grant usage on schema maisua_voice_private to service_role;
create table maisua_voice_private.quota (
  singleton boolean primary key default true check (singleton),
  minute_bucket timestamp not null default '-infinity',
  day_bucket date not null default '-infinity',
  month_bucket date not null default '-infinity',
  minute_calls integer not null default 0 check (minute_calls between 0 and 12),
  day_calls integer not null default 0 check (day_calls between 0 and 80),
  month_calls integer not null default 0 check (month_calls between 0 and 480)
);
alter table maisua_voice_private.quota enable row level security;
revoke all on table maisua_voice_private.quota from public, anon, authenticated, service_role;
grant select, update on table maisua_voice_private.quota to service_role;
create policy quota_read on maisua_voice_private.quota for select to service_role using (true);
create policy quota_update on maisua_voice_private.quota for update to service_role
  using (true) with check (true);
insert into maisua_voice_private.quota default values;

-- Invoker only: anonymous and authenticated browsers cannot reserve or read quota.
-- A lock serializes reservations across Edge isolates, including cold starts.
create function public.maisua_voice_reserve() returns text
language plpgsql
security invoker
set search_path = ''
as $$
declare
  q maisua_voice_private.quota%rowtype;
  utc_now timestamp;
  minute_now timestamp;
  day_now date;
  month_now date;
begin
  select * into strict q from maisua_voice_private.quota where singleton for update;
  utc_now := pg_catalog.clock_timestamp() at time zone 'UTC';
  minute_now := pg_catalog.date_trunc('minute', utc_now);
  day_now := utc_now::date;
  month_now := pg_catalog.date_trunc('month', utc_now)::date;
  if q.month_bucket < month_now then q.month_calls := 0; end if;
  if q.day_bucket < day_now then q.day_calls := 0; end if;
  if q.minute_bucket < minute_now then q.minute_calls := 0; end if;
  if q.month_calls >= 480 then return 'monthly'; end if;
  if q.day_calls >= 80 then return 'daily'; end if;
  if q.minute_calls >= 12 then return 'rate'; end if;
  update maisua_voice_private.quota set
    minute_bucket = greatest(q.minute_bucket, minute_now),
    day_bucket = greatest(q.day_bucket, day_now),
    month_bucket = greatest(q.month_bucket, month_now),
    minute_calls = q.minute_calls + 1,
    day_calls = q.day_calls + 1,
    month_calls = q.month_calls + 1
  where singleton;
  if q.month_calls = 383 then return 'ok_warning'; end if;
  return 'ok';
end;
$$;
revoke all on function public.maisua_voice_reserve() from public, anon, authenticated;
grant execute on function public.maisua_voice_reserve() to service_role;

commit;
