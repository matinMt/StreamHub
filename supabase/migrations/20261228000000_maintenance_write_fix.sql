-- Keep the maintenance write atomic and avoid touching already-offline channels.
create or replace function public.streamhub_stop_streams_on_maintenance()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
  if new.key='maintenance' and coalesce((new.value->>'enabled')::boolean,false) then
    update public.streams set is_live=false,viewer_count=0
      where is_live is true or coalesce(viewer_count,0)<>0;
  end if;
  return new;
end;
$$;

create or replace function public.streamhub_set_maintenance_mode(p_enabled boolean,p_message text default null)
returns jsonb language plpgsql security definer set search_path=public,pg_temp as $$
declare actor uuid:=auth.uid();
begin
  if actor is null or coalesce(public.current_profile_role(),'') not in ('owner','admin') then
    raise exception 'owner_or_admin_only' using errcode='42501';
  end if;
  insert into public.site_settings(key,value,updated_by)
    values('maintenance',jsonb_build_object('enabled',coalesce(p_enabled,false),
      'message',left(coalesce(p_message,'StreamHub maintenance'),300)),actor)
    on conflict(key) do update set value=excluded.value,updated_by=excluded.updated_by,updated_at=now();
  return jsonb_build_object('enabled',coalesce(p_enabled,false));
end;
$$;
revoke all on function public.streamhub_set_maintenance_mode(boolean,text) from public,anon;
grant execute on function public.streamhub_set_maintenance_mode(boolean,text) to authenticated;
