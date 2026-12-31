-- Persistent site-wide chat bans also apply to future channels.
create table if not exists public.global_chat_bans(
 user_id uuid primary key references public.profiles(id) on delete cascade,
 issued_by uuid not null references public.profiles(id),
 created_at timestamptz not null default now()
);
alter table public.global_chat_bans enable row level security;
revoke all on public.global_chat_bans from anon,authenticated;
create or replace function public.streamhub_ban_all_chats(p_user_id uuid)
returns void language plpgsql security definer set search_path=public,pg_temp as $$
declare actor uuid:=auth.uid(); actor_role text;
begin
 actor_role:=public.current_profile_role();
 if actor is null or coalesce(actor_role,'') not in ('owner','admin') or p_user_id is null or actor=p_user_id then
  raise exception 'moderation_denied' using errcode='42501';
 end if;
 if exists(select 1 from public.profiles where id=p_user_id and role in ('owner','admin')) then
  raise exception 'staff_protected' using errcode='42501';
 end if;
 insert into public.global_chat_bans(user_id,issued_by) values(p_user_id,actor) on conflict(user_id) do nothing;
 insert into public.moderation_actions(actor_id,action,details)
 values(actor,'chat_ban_all',jsonb_build_object('user_id',p_user_id));
end; $$;
revoke all on function public.streamhub_ban_all_chats(uuid) from public,anon;
grant execute on function public.streamhub_ban_all_chats(uuid) to authenticated;
create or replace function public.streamhub_guard_global_chat_ban()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if exists(select 1 from public.global_chat_bans where user_id=new.user_id) then
  raise exception 'GLOBAL_CHAT_BANNED' using errcode='42501';
 end if;
 return new;
end; $$;
drop trigger if exists streamhub_global_chat_ban on public.chat_messages;
create trigger streamhub_global_chat_ban before insert on public.chat_messages
for each row execute function public.streamhub_guard_global_chat_ban();

alter table public.chat_messages add column if not exists reply_to bigint references public.chat_messages(id) on delete set null;
create or replace function public.streamhub_validate_chat_reply()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if new.reply_to is not null and not exists(select 1 from public.chat_messages where id=new.reply_to and stream_id=new.stream_id) then
  raise exception 'invalid_chat_reply' using errcode='23514';
 end if;
 return new;
end; $$;
drop trigger if exists streamhub_validate_chat_reply on public.chat_messages;
create trigger streamhub_validate_chat_reply before insert or update of reply_to,stream_id on public.chat_messages
for each row execute function public.streamhub_validate_chat_reply();
