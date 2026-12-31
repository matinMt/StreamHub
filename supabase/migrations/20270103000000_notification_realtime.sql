-- Deliver account notifications to the signed-in recipient via Supabase Realtime.
-- RLS on account_notifications restricts delivery to its owner.
do $$
begin
 if exists(select 1 from pg_publication where pubname='supabase_realtime')
 and not exists(select 1 from pg_publication_tables where pubname='supabase_realtime' and schemaname='public' and tablename='account_notifications') then
  alter publication supabase_realtime add table public.account_notifications;
 end if;
end $$;
