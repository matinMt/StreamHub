-- StreamHub core backend: authentication profiles, offline streamer directory,
-- authenticated chat, presence-ready streams, follows, reports and owner-only settings.
begin;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null default '',
  avatar_url text,
  bio text not null default '',
  role text not null default 'user' check (role in ('user','moderator','admin','owner')),
  is_banned boolean not null default false,
  is_public boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.reserved_usernames (
  username text primary key check (username ~ '^[a-z0-9_]{3,24}$'),
  created_at timestamptz not null default now()
);
insert into public.reserved_usernames(username) values ('matinmt') on conflict do nothing;

create table if not exists public.streams (
  id integer primary key,
  slug text not null unique check (slug ~ '^[a-z0-9_]{3,32}$'),
  title text not null default '',
  category text not null default 'جاست چت',
  description text not null default '',
  avatar_url text,
  thumbnail_url text,
  owner_id uuid references public.profiles(id) on delete set null,
  is_live boolean not null default false,
  is_banned boolean not null default false,
  warning_count integer not null default 0 check (warning_count >= 0),
  viewer_count integer not null default 0 check (viewer_count >= 0),
  follower_count integer not null default 0 check (follower_count >= 0),
  total_views bigint not null default 0 check (total_views >= 0),
  chat_enabled boolean not null default true,
  demo_mode boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.streams add column if not exists demo_mode boolean not null default false;

-- Keep the existing directory visible as clearly marked demo listings until
-- real stream publishing is added. matinmt is the owner account, not a streamer.
insert into public.streams(id,slug,title,category,viewer_count,follower_count,total_views,is_live,demo_mode) values
  (1,'aria_kexoer','استریم هیجان‌انگیز','گیمینگ',128,600000,6000000,true,true),
  (2,'sam_saberi','گپ و گفت صمیمانه','جاست چت',73,300000,3000000,true,true),
  (3,'parsalip','چالش و خنده','جاست چت',94,100000,1000000,true,true),
  (4,'bigezmoge','لحظات جذاب','جاست چت',182,200000,2000000,true,true),
  (5,'flame_hossein','بازی حرفه‌ای','گیمینگ',116,120000,1200000,true,true),
  (6,'hipoplogist','ملودی‌های شاد','موسیقی',58,130000,1300000,true,true),
  (7,'saeeid_raf','مسابقه فوتبال','ورزشی',42,100000,1000000,true,true),
  (8,'aref_trex','تکنولوژی روز','تکنولوژی',89,500000,5000000,true,true)
on conflict (id) do nothing;
update public.streams set is_live=true, demo_mode=true,
  viewer_count=case id when 1 then 128 when 2 then 73 when 3 then 94 when 4 then 182 when 5 then 116 when 6 then 58 when 7 then 42 when 8 then 89 else viewer_count end
where id between 1 and 8 and slug in ('aria_kexoer','sam_saberi','parsalip','bigezmoge','flame_hossein','hipoplogist','saeeid_raf','aref_trex');

create table if not exists public.chat_messages (
  id bigint generated always as identity primary key,
  stream_id integer not null references public.streams(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null check (char_length(body) between 1 and 500),
  created_at timestamptz not null default now()
);
create index if not exists chat_messages_stream_created_idx on public.chat_messages(stream_id, created_at desc);

create or replace function public.guard_chat_rate()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare recent_count integer;
begin
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text, 0));
  if exists(select 1 from public.chat_messages where user_id=new.user_id and created_at > now()-interval '2 seconds') then
    raise exception 'chat_rate_limited' using errcode='P0001';
  end if;
  select count(*) into recent_count from public.chat_messages where user_id=new.user_id and created_at > now()-interval '1 minute';
  if recent_count >= 30 then raise exception 'chat_rate_limited' using errcode='P0001'; end if;
  return new;
end;
$$;
drop trigger if exists chat_messages_rate_guard on public.chat_messages;
create trigger chat_messages_rate_guard before insert on public.chat_messages for each row execute function public.guard_chat_rate();

create table if not exists public.follows (
  user_id uuid not null references public.profiles(id) on delete cascade,
  stream_id integer not null references public.streams(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id, stream_id)
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);
insert into public.site_settings(key,value) values
  ('maintenance','{"enabled":false,"message":"StreamHub is under maintenance. Please check back soon."}'::jsonb)
on conflict (key) do nothing;

create table if not exists public.moderation_actions (
  id bigint generated always as identity primary key,
  actor_id uuid not null references public.profiles(id) on delete restrict,
  stream_id integer references public.streams(id) on delete set null,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index if not exists moderation_actions_created_idx on public.moderation_actions(created_at desc);

create table if not exists public.reports (
  id bigint generated always as identity primary key,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  stream_id integer references public.streams(id) on delete set null,
  category text not null check (category in ('site','streamer','chat')),
  reason text not null check (char_length(reason) between 3 and 3000),
  status text not null default 'open' check (status in ('open','reviewing','resolved','dismissed')),
  assigned_to uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = public, pg_temp as $$
begin new.updated_at = now(); return new; end;
$$;
drop trigger if exists profiles_touch_updated_at on public.profiles;
create trigger profiles_touch_updated_at before update on public.profiles for each row execute function public.touch_updated_at();
drop trigger if exists streams_touch_updated_at on public.streams;
create trigger streams_touch_updated_at before update on public.streams for each row execute function public.touch_updated_at();
drop trigger if exists reports_touch_updated_at on public.reports;
create trigger reports_touch_updated_at before update on public.reports for each row execute function public.touch_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  requested_username text;
  clean_username text;
begin
  requested_username := lower(coalesce(new.raw_user_meta_data->>'username', new.raw_user_meta_data->>'user_name', split_part(coalesce(new.email,''),'@',1)));
  clean_username := regexp_replace(requested_username, '[^a-z0-9_]', '', 'g');
  if length(clean_username) < 3 or length(clean_username) > 24 then
    clean_username := 'user_' || substr(replace(new.id::text,'-',''),1,12);
  end if;
  if exists(select 1 from public.reserved_usernames where username = clean_username) then
    clean_username := 'user_' || substr(replace(new.id::text,'-',''),1,12);
  end if;
  insert into public.profiles(id, username, display_name, role)
  values(new.id, clean_username, coalesce(nullif(new.raw_user_meta_data->>'display_name',''), clean_username), 'user')
  on conflict (id) do nothing;
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_streamhub on auth.users;
create trigger on_auth_user_created_streamhub after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.current_profile_role()
returns text language sql stable security definer set search_path = public, pg_temp as $$
  select coalesce((select case when is_banned then 'guest' else role end from public.profiles where id = auth.uid()), 'guest');
$$;
create or replace function public.is_streamhub_staff()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select public.current_profile_role() in ('owner','admin','moderator');
$$;
create or replace function public.is_streamhub_owner()
returns boolean language sql stable security definer set search_path = public, pg_temp as $$
  select public.current_profile_role() = 'owner';
$$;
revoke all on function public.current_profile_role() from public;
revoke all on function public.is_streamhub_staff() from public;
revoke all on function public.is_streamhub_owner() from public;
grant execute on function public.current_profile_role() to anon, authenticated;
grant execute on function public.is_streamhub_staff() to anon, authenticated;
grant execute on function public.is_streamhub_owner() to anon, authenticated;

alter table public.profiles enable row level security;
alter table public.reserved_usernames enable row level security;
alter table public.streams enable row level security;
alter table public.chat_messages enable row level security;
alter table public.follows enable row level security;
alter table public.site_settings enable row level security;
alter table public.moderation_actions enable row level security;
alter table public.reports enable row level security;

revoke all on public.profiles, public.reserved_usernames, public.streams, public.chat_messages, public.follows, public.site_settings, public.moderation_actions, public.reports from anon, authenticated;
grant select on public.profiles, public.streams, public.site_settings to anon, authenticated;
grant update (display_name, avatar_url, bio, is_public) on public.profiles to authenticated;
grant select, insert on public.chat_messages to authenticated;
grant select on public.chat_messages to anon;
grant select, insert, delete on public.follows to authenticated;
grant select on public.moderation_actions, public.reports to authenticated;
grant insert (reporter_id, stream_id, category, reason) on public.reports to authenticated;
grant usage, select on all sequences in schema public to authenticated;

drop policy if exists profiles_read_public on public.profiles;
create policy profiles_read_public on public.profiles for select to anon, authenticated using (is_public or id = auth.uid() or public.is_streamhub_staff());
drop policy if exists profiles_insert_self on public.profiles;
-- Profiles are created only by the trusted auth.users trigger. This prevents
-- clients from racing the reserved owner username or forging profile rows.
revoke insert on public.profiles from anon, authenticated;
drop policy if exists profiles_update_self on public.profiles;
create policy profiles_update_self on public.profiles for update to authenticated using (id = auth.uid() and not is_banned) with check (id = auth.uid() and not is_banned);

drop policy if exists streams_read_public on public.streams;
create policy streams_read_public on public.streams for select to anon, authenticated using (true);

drop policy if exists chat_read_public on public.chat_messages;
create policy chat_read_public on public.chat_messages for select to anon, authenticated using (true);
drop policy if exists chat_insert_authenticated on public.chat_messages;
create policy chat_insert_authenticated on public.chat_messages for insert to authenticated
  with check (user_id = auth.uid() and exists(select 1 from public.profiles p where p.id = auth.uid() and not p.is_banned)
    and exists(select 1 from public.streams s where s.id = stream_id and s.chat_enabled and not s.is_banned));

drop policy if exists follows_read_own on public.follows;
create policy follows_read_own on public.follows for select to authenticated using (user_id = auth.uid());
drop policy if exists follows_insert_own on public.follows;
create policy follows_insert_own on public.follows for insert to authenticated with check (user_id = auth.uid());
drop policy if exists follows_delete_own on public.follows;
create policy follows_delete_own on public.follows for delete to authenticated using (user_id = auth.uid());

drop policy if exists settings_read_public on public.site_settings;
create policy settings_read_public on public.site_settings for select to anon, authenticated using (true);
drop policy if exists moderation_read_staff on public.moderation_actions;
create policy moderation_read_staff on public.moderation_actions for select to authenticated using (public.is_streamhub_staff());
drop policy if exists reports_insert_self on public.reports;
create policy reports_insert_self on public.reports for insert to authenticated with check (reporter_id = auth.uid());
drop policy if exists reports_read_self_or_staff on public.reports;
create policy reports_read_self_or_staff on public.reports for select to authenticated using (reporter_id = auth.uid() or public.is_streamhub_staff());

create or replace function public.admin_action(p_action text, p_stream_id integer default null, p_payload jsonb default '{}'::jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  actor uuid := auth.uid();
  actor_role text;
  resulting_count integer;
  updated_row public.streams%rowtype;
  updated_stream_id integer;
  maintenance_value jsonb;
begin
  if actor is null then raise exception 'authentication_required' using errcode = '42501'; end if;
  actor_role := public.current_profile_role();
  if actor_role not in ('owner','admin','moderator') then raise exception 'staff_only' using errcode = '42501'; end if;

  if p_action = 'toggle_maintenance' then
    if actor_role not in ('owner','admin') then raise exception 'owner_or_admin_only' using errcode = '42501'; end if;
    maintenance_value := jsonb_build_object('enabled', coalesce((p_payload->>'enabled')::boolean,false), 'message', left(coalesce(p_payload->>'message','StreamHub is under maintenance.'),300));
    insert into public.site_settings(key,value,updated_by) values ('maintenance',maintenance_value,actor)
      on conflict (key) do update set value=excluded.value, updated_by=excluded.updated_by, updated_at=now();
  elsif p_action = 'update_stream' then
    if actor_role not in ('owner','admin') then raise exception 'owner_or_admin_only' using errcode = '42501'; end if;
    if p_stream_id is null then raise exception 'stream_required'; end if;
    update public.streams set
      title = case when p_payload ? 'title' then coalesce(nullif(left(trim(p_payload->>'title'),120),''), title) else title end,
      category = case when p_payload ? 'category' then coalesce(nullif(left(trim(p_payload->>'category'),60),''), category) else category end,
      description = case when p_payload ? 'description' then left(coalesce(p_payload->>'description',''),3000) else description end,
      thumbnail_url = case when p_payload ? 'thumbnail_url' then nullif(left(trim(coalesce(p_payload->>'thumbnail_url','')),2048),'') else thumbnail_url end,
      chat_enabled = case when p_payload ? 'chat_enabled' then coalesce((p_payload->>'chat_enabled')::boolean,false) else chat_enabled end
    where id=p_stream_id returning * into updated_row;
    if not found then raise exception 'stream_not_found'; end if;
    updated_stream_id := updated_row.id;
  elsif p_action = 'set_stream_offline' then
    if actor_role not in ('owner','admin') then raise exception 'owner_or_admin_only' using errcode = '42501'; end if;
    update public.streams set is_live=false,viewer_count=0 where id=p_stream_id returning * into updated_row;
    if not found then raise exception 'stream_not_found'; end if;
    updated_stream_id := updated_row.id;
  elsif p_action in ('warn_streamer','ban_streamer','unban_streamer') then
    if actor_role not in ('owner','admin','moderator') then raise exception 'staff_only' using errcode = '42501'; end if;
    if p_stream_id is null then raise exception 'stream_required'; end if;
    if p_action='warn_streamer' then
      update public.streams set warning_count=warning_count+1,
        is_banned=(warning_count+1 >= 3), is_live=case when warning_count+1 >= 3 then false else is_live end
      where id=p_stream_id returning warning_count into resulting_count;
    elsif p_action='ban_streamer' then
      update public.streams set is_banned=true,is_live=false where id=p_stream_id returning warning_count into resulting_count;
    else
      update public.streams set is_banned=false,warning_count=0 where id=p_stream_id returning warning_count into resulting_count;
    end if;
    if not found then raise exception 'stream_not_found'; end if;
  elsif p_action='clear_chat' then
    if actor_role not in ('owner','admin','moderator') then raise exception 'staff_only' using errcode = '42501'; end if;
    if p_stream_id is null then raise exception 'stream_required'; end if;
    delete from public.chat_messages where stream_id=p_stream_id;
  elsif p_action='set_report_status' then
    if actor_role not in ('owner','admin','moderator') then raise exception 'staff_only' using errcode = '42501'; end if;
    update public.reports set status=p_payload->>'status', assigned_to=actor
      where id=(p_payload->>'report_id')::bigint and p_payload->>'status' in ('reviewing','resolved','dismissed');
    if not found then raise exception 'report_not_found_or_invalid_status'; end if;
  elsif p_action in ('ban_account','unban_account') then
    if actor_role not in ('owner','admin') then raise exception 'owner_or_admin_only' using errcode = '42501'; end if;
    if (p_payload->>'user_id') is null then raise exception 'user_required'; end if;
    if exists(select 1 from public.profiles where id=(p_payload->>'user_id')::uuid and role='owner') then raise exception 'owner_account_protected' using errcode = '42501'; end if;
    if actor_role='admin' and exists(select 1 from public.profiles where id=(p_payload->>'user_id')::uuid and role='admin') then raise exception 'admin_account_protected' using errcode = '42501'; end if;
    update public.profiles set is_banned=(p_action='ban_account') where id=(p_payload->>'user_id')::uuid;
    if not found then raise exception 'user_not_found'; end if;
  else
    raise exception 'unsupported_admin_action';
  end if;

  insert into public.moderation_actions(actor_id,stream_id,action,details)
    values(actor,p_stream_id,p_action,coalesce(p_payload,'{}'::jsonb));
  return jsonb_build_object('ok',true,'action',p_action,'warning_count',resulting_count,'stream',case when updated_stream_id is null then null else to_jsonb(updated_row) end);
end;
$$;
revoke all on function public.admin_action(text,integer,jsonb) from public, anon;
grant execute on function public.admin_action(text,integer,jsonb) to authenticated;

do $$
begin
  alter publication supabase_realtime add table public.chat_messages;
exception when duplicate_object then null when undefined_object then null;
end $$;

commit;
