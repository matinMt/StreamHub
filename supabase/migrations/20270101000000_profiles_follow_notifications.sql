-- Public profile statistics and private account notifications.
-- Existing directory channels belong to their matching registered username.
update public.streams s set owner_id=p.id from public.profiles p
 where s.owner_id is null and s.slug=p.username and not p.is_banned;
create table if not exists public.profile_follows (
 follower_id uuid not null references public.profiles(id) on delete cascade,
 profile_id uuid not null references public.profiles(id) on delete cascade,
 created_at timestamptz not null default now(),
 primary key(follower_id,profile_id), check(follower_id<>profile_id)
);
alter table public.profile_follows enable row level security;
revoke all on public.profile_follows from anon,authenticated;
grant select,insert,delete on public.profile_follows to authenticated;
create policy profile_follows_own on public.profile_follows for select to authenticated using(follower_id=auth.uid());
create policy profile_follows_insert on public.profile_follows for insert to authenticated
 with check(follower_id=auth.uid() and exists(select 1 from public.profiles p where p.id=profile_id and p.is_public and not p.is_banned));
create policy profile_follows_delete on public.profile_follows for delete to authenticated using(follower_id=auth.uid());
create table if not exists public.profile_views (
  profile_id uuid not null references public.profiles(id) on delete cascade,
  visitor_id uuid not null,
  view_day date not null default (now() at time zone 'utc')::date,
  primary key(profile_id,visitor_id,view_day)
);
alter table public.profile_views enable row level security;
revoke all on public.profile_views from anon,authenticated;

create or replace function public.streamhub_profile_stats(p_profile_id uuid)
returns jsonb language plpgsql security definer set search_path=public,pg_temp as $$
declare p public.profiles; result jsonb;
begin
 select * into p from public.profiles where id=p_profile_id;
 if not found or p.is_banned or (not p.is_public and p.id is distinct from auth.uid()) then
  raise exception 'profile_unavailable' using errcode='42501';
 end if;
 select jsonb_build_object(
  'joined_at',p.created_at,
  'followers',(select count(*) from (
    select follower_id from public.profile_follows where profile_id=p.id
    union select f.user_id from public.follows f join public.streams s on s.id=f.stream_id where s.owner_id=p.id
  ) followers),
  'views',coalesce((select sum(s.total_views) from public.streams s where s.owner_id=p.id),0)
     +(select count(*) from public.profile_views v where v.profile_id=p.id),
  'followers_list',coalesce((
    select jsonb_agg(x) from (
     select distinct q.id,q.username,q.display_name,q.avatar_url from public.profiles q
     where q.id in (
       select follower_id from public.profile_follows where profile_id=p.id
       union select f.user_id from public.follows f join public.streams s on s.id=f.stream_id where s.owner_id=p.id
     ) and q.is_public and not q.is_banned limit 100
    ) x), '[]'::jsonb)
 ) into result;
 return result;
end; $$;
create or replace function public.streamhub_record_profile_view(p_profile_id uuid,p_visitor_id uuid)
returns void language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if p_visitor_id is null or p_profile_id is not distinct from auth.uid() then return; end if;
 if exists(select 1 from public.profiles where id=p_profile_id and is_public and not is_banned) then
  insert into public.profile_views(profile_id,visitor_id) values(p_profile_id,p_visitor_id) on conflict do nothing;
 end if;
end; $$;
revoke all on function public.streamhub_profile_stats(uuid),public.streamhub_record_profile_view(uuid,uuid) from public;
grant execute on function public.streamhub_profile_stats(uuid),public.streamhub_record_profile_view(uuid,uuid) to anon,authenticated;

create or replace function public.streamhub_follow_event()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
declare channel public.streams; follower_name text;
begin
 if tg_op='INSERT' then
  select * into channel from public.streams where id=new.stream_id;
  update public.streams set follower_count=(select count(*) from public.follows where stream_id=new.stream_id) where id=new.stream_id;
  if channel.owner_id is not null and channel.owner_id<>new.user_id
     and not exists(select 1 from public.profile_follows where follower_id=new.user_id and profile_id=channel.owner_id) then
   select coalesce(nullif(display_name,''),username) into follower_name from public.profiles where id=new.user_id;
   insert into public.account_notifications(user_id,kind,title,body)
    values(channel.owner_id,'new_follow','New follower',coalesce(follower_name,'User'));
  end if;
  return new;
 end if;
 update public.streams set follower_count=(select count(*) from public.follows where stream_id=old.stream_id) where id=old.stream_id;
 return old;
end; $$;
drop trigger if exists streamhub_follow_event on public.follows;
create trigger streamhub_follow_event after insert or delete on public.follows for each row execute function public.streamhub_follow_event();

create or replace function public.streamhub_profile_follow_event()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
declare follower_name text;
begin
 select coalesce(nullif(display_name,''),username) into follower_name from public.profiles where id=new.follower_id;
 if not exists(select 1 from public.follows f join public.streams s on s.id=f.stream_id
               where f.user_id=new.follower_id and s.owner_id=new.profile_id) then
  insert into public.account_notifications(user_id,kind,title,body)
  values(new.profile_id,'new_follow','New follower',coalesce(follower_name,'User'));
 end if;
 return new;
end; $$;
drop trigger if exists streamhub_profile_follow_event on public.profile_follows;
create trigger streamhub_profile_follow_event after insert on public.profile_follows
 for each row execute function public.streamhub_profile_follow_event();

create or replace function public.streamhub_notify_live()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if new.is_live and (tg_op='INSERT' or not old.is_live) and not new.is_banned then
  insert into public.account_notifications(user_id,kind,title,body)
   select recipient,'stream_live','Channel is live',new.slug from (
    select f.user_id as recipient from public.follows f where f.stream_id=new.id
    union select f.follower_id from public.profile_follows f where f.profile_id=new.owner_id
   ) followers where recipient is distinct from new.owner_id;
 end if;
 return new;
end; $$;
drop trigger if exists streamhub_notify_live on public.streams;
create trigger streamhub_notify_live after insert or update of is_live on public.streams for each row execute function public.streamhub_notify_live();
