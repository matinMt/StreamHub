-- Run once in Supabase SQL Editor after matinmt has completed email signup.
-- Replace the email below with the exact email on the owner's Auth account.
do $$
declare
  owner_user_id uuid;
  existing_owner uuid;
begin
  select id into owner_user_id from auth.users
    where lower(email) = lower('REPLACE_WITH_OWNER_EMAIL')
    limit 1;
  if owner_user_id is null then
    raise exception 'Owner account not found. Sign up and verify the email first.';
  end if;
  select id into existing_owner from public.profiles where role='owner' and id <> owner_user_id limit 1;
  if existing_owner is not null then
    raise exception 'An owner is already assigned. Refusing to replace the owner.';
  end if;
  update public.profiles
    set username='matinmt', display_name='Matin Mt', role='owner', is_banned=false
    where id=owner_user_id;
  if not found then raise exception 'Owner profile was not created by the signup trigger.'; end if;
end $$;
