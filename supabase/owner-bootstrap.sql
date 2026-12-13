-- Run once in Supabase SQL Editor after matinmt has completed email signup.
-- Replace the email below with the exact email on the owner's Auth account.
do $$
declare
  owner_user_id uuid;
  existing_owner uuid;
begin
  select id into owner_user_id from auth.users
    where lower(email) = lower('REPLACE_WITH_OWNER_EMAIL')
      and email_confirmed_at is not null
    limit 1;
  if owner_user_id is null then
    raise exception 'Verified owner account not found. Confirm the email and check the exact address.';
  end if;
  select id into existing_owner from public.profiles where role='owner' and id <> owner_user_id limit 1;
  if existing_owner is not null then
    raise exception 'An owner is already assigned. Refusing to replace the owner.';
  end if;
  insert into public.profiles(id,username,display_name,role,is_banned)
    values(owner_user_id,'matinmt','Matin Mt','owner',false)
  on conflict (id) do update
    set username='matinmt', display_name='Matin Mt', role='owner', is_banned=false, updated_at=now();
end $$;
