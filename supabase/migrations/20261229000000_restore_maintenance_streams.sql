-- Preserve the directory state across maintenance. Only server-side code may
-- write the snapshot, and banned channels are never brought online.
create table if not exists public.maintenance_stream_snapshot (
  stream_id integer primary key references public.streams(id) on delete cascade,
  was_live boolean not null,
  viewer_count integer not null default 0
);
alter table public.maintenance_stream_snapshot enable row level security;
revoke all on public.maintenance_stream_snapshot from public, anon, authenticated;

create or replace function public.streamhub_stop_streams_on_maintenance()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
declare was_enabled boolean := false; now_enabled boolean;
begin
  if new.key <> 'maintenance' then return new; end if;
  if tg_op = 'UPDATE' then
    was_enabled := coalesce((old.value->>'enabled')::boolean,false);
  end if;
  now_enabled := coalesce((new.value->>'enabled')::boolean,false);
  if now_enabled and not was_enabled then
    delete from public.maintenance_stream_snapshot;
    insert into public.maintenance_stream_snapshot(stream_id,was_live,viewer_count)
      select id,is_live,viewer_count from public.streams where is_live;
    update public.streams set is_live=false,viewer_count=0
      where is_live or viewer_count<>0;
  elsif was_enabled and not now_enabled then
    update public.streams s set is_live=true,viewer_count=case when s.demo_mode then snap.viewer_count else 0 end
      from public.maintenance_stream_snapshot snap
      where s.id=snap.stream_id and snap.was_live and not s.is_banned;
    delete from public.maintenance_stream_snapshot;
  end if;
  return new;
end;
$$;
-- The existing trigger invokes the replacement function.
-- Older maintenance runs did not save a snapshot. Recover only the eight
-- explicitly seeded demo listings when all eight are offline after maintenance.
update public.streams set is_live=true, viewer_count=case id
  when 1 then 128 when 2 then 73 when 3 then 94 when 4 then 182
  when 5 then 116 when 6 then 58 when 7 then 42 when 8 then 89 end
where demo_mode and not is_banned
  and (id,slug) in ((1,'aria_kexoer'),(2,'sam_saberi'),(3,'parsalip'),
    (4,'bigezmoge'),(5,'flame_hossein'),(6,'hipoplogist'),(7,'saeeid_raf'),(8,'aref_trex'))
  and not exists(select 1 from public.site_settings where key='maintenance'
    and coalesce((value->>'enabled')::boolean,false))
  and (select count(*) from public.streams where id between 1 and 8 and demo_mode and not is_live and not is_banned
    and slug in ('aria_kexoer','sam_saberi','parsalip','bigezmoge','flame_hossein','hipoplogist','saeeid_raf','aref_trex'))=8;
