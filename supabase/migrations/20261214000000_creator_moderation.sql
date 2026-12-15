-- Server-side controls for creator stream settings and chat moderation.
begin;

create table if not exists public.stream_chat_settings (
  stream_id integer primary key references public.streams(id) on delete cascade,
  slow_mode_seconds integer not null default 0 check (slow_mode_seconds between 0 and 120),
  followers_only boolean not null default false,
  banned_words text[] not null default '{}',
  updated_by uuid references public.profiles(id) on delete set null,
  updated_at timestamptz not null default now()
);
alter table public.stream_chat_settings enable row level security;
revoke all on public.stream_chat_settings from anon, authenticated;
grant select on public.stream_chat_settings to authenticated;
drop policy if exists stream_chat_settings_read on public.stream_chat_settings;
create policy stream_chat_settings_read on public.stream_chat_settings for select to authenticated using (
  public.is_streamhub_staff() or exists(
    select 1 from public.streams s where s.id=stream_chat_settings.stream_id and s.owner_id=auth.uid()
  )
);

create or replace function public.streamhub_admin_update_stream(p_stream_id integer, p_payload jsonb)
returns public.streams
language plpgsql security definer set search_path = public, pg_temp as $$
declare actor uuid := auth.uid(); actor_role text; result public.streams%rowtype; channel_owner uuid;
begin
  actor_role := public.current_profile_role();
  select owner_id into channel_owner from public.streams where id=p_stream_id;
  if actor is null or (actor_role not in ('owner','admin') and channel_owner is distinct from actor) then raise exception 'owner_or_admin_only' using errcode='42501'; end if;
  update public.streams set
    title = case when p_payload ? 'title' then coalesce(nullif(left(trim(p_payload->>'title'),120),''),title) else title end,
    category = case when p_payload ? 'category' then coalesce(nullif(left(trim(p_payload->>'category'),60),''),category) else category end,
    description = case when p_payload ? 'description' then left(coalesce(p_payload->>'description',''),3000) else description end,
    thumbnail_url = case when p_payload ? 'thumbnail_url' then nullif(left(trim(coalesce(p_payload->>'thumbnail_url','')),300000),'') else thumbnail_url end,
    avatar_url = case when p_payload ? 'avatar_url' then nullif(left(trim(coalesce(p_payload->>'avatar_url','')),300000),'') else avatar_url end,
    chat_enabled = case when p_payload ? 'chat_enabled' then coalesce((p_payload->>'chat_enabled')::boolean,false) else chat_enabled end
  where id=p_stream_id returning * into result;
  if not found then raise exception 'stream_not_found'; end if;
  insert into public.moderation_actions(actor_id,stream_id,action,details)
    values(actor,p_stream_id,'update_stream',jsonb_build_object('fields', (select jsonb_agg(item.key) from jsonb_object_keys(p_payload) as item(key))));
  return result;
end;
$$;
revoke all on function public.streamhub_admin_update_stream(integer,jsonb) from public, anon;
grant execute on function public.streamhub_admin_update_stream(integer,jsonb) to authenticated;

create or replace function public.streamhub_admin_update_chat_settings(p_stream_id integer, p_payload jsonb)
returns public.stream_chat_settings
language plpgsql security definer set search_path = public, pg_temp as $$
declare actor uuid := auth.uid(); actor_role text; result public.stream_chat_settings%rowtype; words text[]; channel_owner uuid;
begin
  actor_role := public.current_profile_role();
  select owner_id into channel_owner from public.streams where id=p_stream_id;
  if actor is null or (actor_role not in ('owner','admin','moderator') and channel_owner is distinct from actor) then raise exception 'staff_only' using errcode='42501'; end if;
  select coalesce(array_agg(distinct lower(left(trim(value),40))), '{}') into words
    from jsonb_array_elements_text(case when jsonb_typeof(p_payload->'banned_words')='array' then p_payload->'banned_words' else '[]'::jsonb end) as item(value)
    where trim(value) <> '';
  insert into public.stream_chat_settings(stream_id,slow_mode_seconds,followers_only,banned_words,updated_by)
  values(p_stream_id,
    greatest(0,least(120,coalesce((p_payload->>'slow_mode_seconds')::integer,0))),
    coalesce((p_payload->>'followers_only')::boolean,false), words, actor)
  on conflict(stream_id) do update set slow_mode_seconds=excluded.slow_mode_seconds,
    followers_only=excluded.followers_only,banned_words=excluded.banned_words,
    updated_by=excluded.updated_by,updated_at=now()
  returning * into result;
  insert into public.moderation_actions(actor_id,stream_id,action,details)
    values(actor,p_stream_id,'update_chat_settings',jsonb_build_object('slow_mode_seconds',result.slow_mode_seconds,'followers_only',result.followers_only,'banned_word_count',cardinality(result.banned_words)));
  return result;
end;
$$;
revoke all on function public.streamhub_admin_update_chat_settings(integer,jsonb) from public, anon;
grant execute on function public.streamhub_admin_update_chat_settings(integer,jsonb) to authenticated;

create or replace function public.streamhub_moderate_chat_message(p_message_id bigint)
returns boolean language plpgsql security definer set search_path = public, pg_temp as $$
declare actor uuid := auth.uid(); stream_key integer; channel_owner uuid;
begin
  select stream_id into stream_key from public.chat_messages where id=p_message_id;
  select owner_id into channel_owner from public.streams where id=stream_key;
  if actor is null or (public.current_profile_role() not in ('owner','admin','moderator') and channel_owner is distinct from actor) then raise exception 'staff_only' using errcode='42501'; end if;
  delete from public.chat_messages where id=p_message_id returning stream_id into stream_key;
  if stream_key is null then return false; end if;
  insert into public.moderation_actions(actor_id,stream_id,action,details)
    values(actor,stream_key,'delete_chat_message',jsonb_build_object('message_id',p_message_id));
  return true;
end;
$$;
revoke all on function public.streamhub_moderate_chat_message(bigint) from public, anon;
grant execute on function public.streamhub_moderate_chat_message(bigint) to authenticated;

create or replace function public.guard_chat_rate()
returns trigger language plpgsql security definer set search_path = public, pg_temp as $$
declare recent_count integer; settings_row public.stream_chat_settings%rowtype;
begin
  perform pg_advisory_xact_lock(hashtextextended(new.user_id::text,0));
  if exists(select 1 from public.streams where id=new.stream_id and not chat_enabled) then
    raise exception 'chat_disabled' using errcode='P0001';
  end if;
  select * into settings_row from public.stream_chat_settings where stream_id=new.stream_id;
  if settings_row.followers_only and not exists(select 1 from public.follows where user_id=new.user_id and stream_id=new.stream_id) then
    raise exception 'followers_only' using errcode='P0001';
  end if;
  if exists(select 1 from unnest(settings_row.banned_words) as word where new.body ilike '%' || word || '%') then
    raise exception 'message_contains_banned_word' using errcode='P0001';
  end if;
  if coalesce(settings_row.slow_mode_seconds,0)>0 and exists(
    select 1 from public.chat_messages where user_id=new.user_id and stream_id=new.stream_id
      and created_at > now() - make_interval(secs => settings_row.slow_mode_seconds)
  ) then raise exception 'chat_slow_mode' using errcode='P0001'; end if;
  if exists(select 1 from public.chat_messages where user_id=new.user_id and created_at > now()-interval '2 seconds') then
    raise exception 'chat_rate_limited' using errcode='P0001';
  end if;
  select count(*) into recent_count from public.chat_messages where user_id=new.user_id and created_at > now()-interval '1 minute';
  if recent_count>=30 then raise exception 'chat_rate_limited' using errcode='P0001'; end if;
  return new;
end;
$$;

commit;
