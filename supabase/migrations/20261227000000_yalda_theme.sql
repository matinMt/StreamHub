create or replace function public.streamhub_set_presentation(p_key text,p_value jsonb)
returns jsonb language plpgsql security definer set search_path=public,pg_temp as $$
declare actor uuid:=auth.uid(); result jsonb;
begin
 if actor is null or coalesce(public.current_profile_role(),'') not in ('owner','admin') then
   raise exception 'owner_or_admin_only' using errcode='42501';
 end if;
 if p_key='appearance' then
   if coalesce(p_value->>'season','') not in ('default','eid','halloween','winter','yalda') then raise exception 'invalid_season'; end if;
   result:=jsonb_build_object('season',p_value->>'season');
 elsif p_key='announcement' then
   result:=jsonb_build_object('enabled',coalesce((p_value->>'enabled')::boolean,false),
     'fa',left(coalesce(p_value->>'fa',''),300),'en',left(coalesce(p_value->>'en',''),300));
 else raise exception 'invalid_setting'; end if;
 insert into public.site_settings(key,value,updated_by) values(p_key,result,actor)
 on conflict(key) do update set value=excluded.value,updated_by=excluded.updated_by,updated_at=now();
 insert into public.moderation_actions(actor_id,action,details) values(actor,'site_presentation',jsonb_build_object('key',p_key,'value',result));
 return result;
end; $$;
revoke all on function public.streamhub_set_presentation(text,jsonb) from public,anon;
grant execute on function public.streamhub_set_presentation(text,jsonb) to authenticated;

-- Update only the seeded demonstration channels; preserve users' own categories.
update public.streams set category='Grand Theft Auto',updated_at=now()
 where slug='aria_kexoer' and demo_mode=true and category in ('گیمینگ','Gaming');
update public.streams set category='بازی‌های دیگر',updated_at=now()
 where slug='flame_hossein' and demo_mode=true and category in ('گیمینگ','Gaming');
update public.streams set category='بازی‌های دیگر',updated_at=now()
 where category in ('گیمینگ','Gaming');
