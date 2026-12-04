-- Migration appliquée au projet amadourefdig depuis le SQL Editor Supabase.
-- Limite les échecs de connexion de l'espace privé par adresse IP pseudonymisée.

create table if not exists public.admin_login_attempts (
  key_hash text primary key check (key_hash ~ '^[0-9a-f]{64}$'),
  failed_attempts smallint not null default 1 check (failed_attempts between 1 and 4),
  locked_until timestamptz,
  updated_at timestamptz not null default now()
);

create index if not exists admin_login_attempts_updated_at_idx
  on public.admin_login_attempts (updated_at);

alter table public.admin_login_attempts enable row level security;

drop policy if exists admin_login_attempts_service_role_all on public.admin_login_attempts;
create policy admin_login_attempts_service_role_all
  on public.admin_login_attempts
  for all
  to service_role
  using (true)
  with check (true);

revoke all on table public.admin_login_attempts from public, anon, authenticated;
grant all on table public.admin_login_attempts to service_role;

create or replace function public.check_admin_login_lockout(p_key_hash text)
returns table (is_blocked boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_locked_until timestamptz;
  v_now timestamptz := now();
begin
  if p_key_hash is null or p_key_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid lockout key';
  end if;

  delete from public.admin_login_attempts
  where updated_at < v_now - interval '24 hours';

  select attempts.locked_until
  into v_locked_until
  from public.admin_login_attempts as attempts
  where attempts.key_hash = p_key_hash;

  if v_locked_until is not null and v_locked_until > v_now then
    return query
    select true, greatest(1, ceil(extract(epoch from v_locked_until - v_now))::integer);
  else
    return query select false, 0;
  end if;
end;
$$;

create or replace function public.record_admin_login_failure(p_key_hash text)
returns table (is_blocked boolean, retry_after_seconds integer)
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_attempts smallint;
  v_locked_until timestamptz;
  v_now timestamptz := now();
begin
  if p_key_hash is null or p_key_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid lockout key';
  end if;

  insert into public.admin_login_attempts as attempts (key_hash, failed_attempts, locked_until, updated_at)
  values (p_key_hash, 1, null, v_now)
  on conflict (key_hash) do update
  set failed_attempts = case
        when attempts.locked_until > v_now then 4
        when attempts.locked_until is not null then 1
        else least(attempts.failed_attempts + 1, 4)
      end,
      locked_until = case
        when attempts.locked_until > v_now then attempts.locked_until
        when attempts.locked_until is not null then null
        when attempts.failed_attempts >= 3 then v_now + interval '5 minutes'
        else null
      end,
      updated_at = v_now
  returning attempts.failed_attempts, attempts.locked_until
  into v_attempts, v_locked_until;

  if v_locked_until is not null and v_locked_until > v_now then
    return query
    select true, greatest(1, ceil(extract(epoch from v_locked_until - v_now))::integer);
  else
    return query select false, 0;
  end if;
end;
$$;

create or replace function public.clear_admin_login_failures(p_key_hash text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if p_key_hash is null or p_key_hash !~ '^[0-9a-f]{64}$' then
    raise exception 'Invalid lockout key';
  end if;

  delete from public.admin_login_attempts where key_hash = p_key_hash;
end;
$$;

revoke all on function public.check_admin_login_lockout(text) from public, anon, authenticated;
revoke all on function public.record_admin_login_failure(text) from public, anon, authenticated;
revoke all on function public.clear_admin_login_failures(text) from public, anon, authenticated;
grant execute on function public.check_admin_login_lockout(text) to service_role;
grant execute on function public.record_admin_login_failure(text) to service_role;
grant execute on function public.clear_admin_login_failures(text) to service_role;

comment on table public.admin_login_attempts is
  'Limitation temporaire des tentatives de connexion à l’espace privé Pulart.';
