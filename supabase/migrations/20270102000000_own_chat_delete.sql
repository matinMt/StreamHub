-- Allow authors to delete their own messages while retaining staff moderation.
create or replace function public.streamhub_moderate_chat_message(p_message_id bigint)
returns boolean language plpgsql security definer set search_path=public,pg_temp as $$
declare actor uuid:=auth.uid(); stream_key integer; channel_owner uuid; author uuid;
begin
 select stream_id,user_id into stream_key,author from public.chat_messages where id=p_message_id;
 if not found then return false; end if;
 select owner_id into channel_owner from public.streams where id=stream_key;
 if actor is null or (author is distinct from actor and coalesce(public.current_profile_role(),'') not in ('owner','admin','moderator') and channel_owner is distinct from actor) then
  raise exception 'permission_denied' using errcode='42501';
 end if;
 delete from public.chat_messages where id=p_message_id;
 insert into public.moderation_actions(actor_id,stream_id,action,details)
 values(actor,stream_key,'delete_chat_message',jsonb_build_object('message_id',p_message_id));
 return true;
end; $$;
revoke all on function public.streamhub_moderate_chat_message(bigint) from public,anon;
grant execute on function public.streamhub_moderate_chat_message(bigint) to authenticated;
