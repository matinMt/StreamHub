create or replace function public.streamhub_close_ticket(p_ticket_id bigint)
returns public.support_tickets
language plpgsql security definer set search_path=public,pg_temp as $$
declare actor uuid:=auth.uid(); result public.support_tickets%rowtype;
begin
  if actor is null then raise exception 'authentication_required' using errcode='42501'; end if;
  update public.support_tickets set status='closed',updated_at=now()
    where id=p_ticket_id and (user_id=actor or public.is_streamhub_staff()) returning * into result;
  if not found then raise exception 'ticket_not_found_or_forbidden' using errcode='42501'; end if;
  return result;
end;
$$;
revoke all on function public.streamhub_close_ticket(bigint) from public,anon;
grant execute on function public.streamhub_close_ticket(bigint) to authenticated;

create or replace function public.streamhub_guard_closed_ticket()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
  if exists(select 1 from public.support_tickets where id=new.ticket_id and status='closed') then
    raise exception 'ticket_closed' using errcode='55000';
  end if;
  return new;
end;
$$;
drop trigger if exists streamhub_closed_ticket_guard on public.support_replies;
create trigger streamhub_closed_ticket_guard before insert on public.support_replies
for each row execute function public.streamhub_guard_closed_ticket();

create or replace function public.streamhub_block_live_during_maintenance()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
  if new.is_live and exists(select 1 from public.site_settings where key='maintenance' and coalesce((value->>'enabled')::boolean,false)) then
    raise exception 'site_maintenance_live_disabled' using errcode='55000';
  end if;
  return new;
end;
$$;
drop trigger if exists streamhub_maintenance_live_guard on public.streams;
create trigger streamhub_maintenance_live_guard before insert or update of is_live on public.streams
for each row execute function public.streamhub_block_live_during_maintenance();

create or replace function public.streamhub_stop_streams_on_maintenance()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
  if new.key='maintenance' and coalesce((new.value->>'enabled')::boolean,false) then
    update public.streams set is_live=false,viewer_count=0 where is_live or viewer_count<>0;
  end if;
  return new;
end;
$$;
drop trigger if exists streamhub_stop_streams_on_maintenance on public.site_settings;
create trigger streamhub_stop_streams_on_maintenance after insert or update of value on public.site_settings
for each row execute function public.streamhub_stop_streams_on_maintenance();

update public.streams set is_live=false,viewer_count=0
where exists(select 1 from public.site_settings where key='maintenance' and coalesce((value->>'enabled')::boolean,false));

create or replace function public.streamhub_set_maintenance_mode(p_enabled boolean,p_message text default null)
returns jsonb language plpgsql security definer set search_path=public,pg_temp as $$
declare actor uuid:=auth.uid(); actor_role text;
begin
  if actor is null then raise exception 'authentication_required' using errcode='42501'; end if;
  actor_role:=public.current_profile_role();
  if coalesce(actor_role,'') not in ('owner','admin') then raise exception 'owner_or_admin_only' using errcode='42501'; end if;
  insert into public.site_settings(key,value,updated_by) values('maintenance',jsonb_build_object('enabled',coalesce(p_enabled,false),'message',left(coalesce(p_message,'StreamHub maintenance'),300)),actor)
  on conflict(key) do update set value=excluded.value,updated_by=excluded.updated_by,updated_at=now();
  if p_enabled then update public.streams set is_live=false,viewer_count=0; end if;
  return jsonb_build_object('enabled',coalesce(p_enabled,false));
end;
$$;
revoke all on function public.streamhub_set_maintenance_mode(boolean,text) from public,anon;
grant execute on function public.streamhub_set_maintenance_mode(boolean,text) to authenticated;

create or replace function public.streamhub_ban_chat_user(p_stream_id integer,p_user_id uuid)
returns void language plpgsql security definer set search_path=public,pg_temp as $$
declare actor uuid:=auth.uid(); owner_id uuid; actor_role text;
begin
  if actor is null or p_user_id is null or actor=p_user_id then raise exception 'invalid_ban_request' using errcode='42501'; end if;
  select s.owner_id into owner_id from public.streams s where s.id=p_stream_id;
  if not found then raise exception 'stream_not_found'; end if;
  actor_role:=public.current_profile_role();
  if coalesce(actor_role,'') not in ('owner','admin','moderator') and owner_id is distinct from actor then raise exception 'moderator_only' using errcode='42501'; end if;
  insert into public.chat_user_timeouts(stream_id,user_id,issued_by,reason,expires_at)
    values(p_stream_id,p_user_id,actor,'Permanent channel ban','infinity'::timestamptz);
  insert into public.moderation_actions(actor_id,stream_id,action,details)
    values(actor,p_stream_id,'chat_ban',jsonb_build_object('user_id',p_user_id));
end;
$$;
revoke all on function public.streamhub_ban_chat_user(integer,uuid) from public,anon;
grant execute on function public.streamhub_ban_chat_user(integer,uuid) to authenticated;
