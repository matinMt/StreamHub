create table if not exists public.site_update_schedule (
  singleton boolean primary key default true check (singleton),
  enabled boolean not null default false,
  message text not null default 'The site is being updated. Please check back soon.',
  ends_at timestamptz,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

insert into public.site_update_schedule (singleton, enabled)
values (true, false)
on conflict (singleton) do nothing;

alter table public.site_update_schedule enable row level security;
grant select on public.site_update_schedule to anon, authenticated;
drop policy if exists "Anyone can read site update status" on public.site_update_schedule;
create policy "Anyone can read site update status"
  on public.site_update_schedule for select to anon, authenticated using (true);
revoke insert, update, delete on public.site_update_schedule from anon, authenticated;

create or replace function public.streamhub_set_site_update(
  p_enabled boolean,
  p_ends_at timestamptz,
  p_message text default null
) returns public.site_update_schedule
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor_role text;
  result_row public.site_update_schedule;
begin
  if auth.uid() is null then
    raise exception 'LOGIN_REQUIRED' using errcode = '42501';
  end if;

  select role into actor_role from public.profiles where id = auth.uid();
  if coalesce(actor_role, '') not in ('owner', 'admin') then
    raise exception 'OWNER_ADMIN_ONLY' using errcode = '42501';
  end if;

  if p_enabled and (p_ends_at is null or p_ends_at <= now() or p_ends_at > now() + interval '24 hours') then
    raise exception 'INVALID_UPDATE_END_TIME' using errcode = '22023';
  end if;

  insert into public.site_update_schedule(singleton, enabled, message, ends_at, updated_by, updated_at)
  values (true, coalesce(p_enabled, false), coalesce(nullif(left(trim(p_message), 500), ''), 'The site is being updated. Please check back soon.'), case when p_enabled then p_ends_at else null end, auth.uid(), now())
  on conflict (singleton) do update set
    enabled = excluded.enabled,
    message = excluded.message,
    ends_at = excluded.ends_at,
    updated_by = excluded.updated_by,
    updated_at = excluded.updated_at
  returning * into result_row;

  return result_row;
end;
$$;

revoke all on function public.streamhub_set_site_update(boolean, timestamptz, text) from public;
grant execute on function public.streamhub_set_site_update(boolean, timestamptz, text) to authenticated;
