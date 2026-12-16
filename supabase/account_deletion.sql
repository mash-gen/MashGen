-- MashLabs Account Deletion + Profile->Auth Sync Trigger
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query -> Run

-- 1. If a row is deleted from public.profiles in Table Editor,
--    automatically delete the matching auth.users account so they can no longer sign in.
create or replace function public.handle_profile_deleted()
returns trigger
language plpgsql
security definer
set search_path = public, auth
as $$
begin
  delete from auth.users where id = old.id;
  return old;
end;
$$;

drop trigger if exists on_profile_deleted on public.profiles;
create trigger on_profile_deleted
  after delete on public.profiles
  for each row execute procedure public.handle_profile_deleted();

-- 2. RPC function allowing a signed-in user to permanently delete their own account
create or replace function public.delete_own_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'Not authenticated';
  end if;

  -- Deleting from auth.users cascades to profiles, project_applications, and payouts
  delete from auth.users where id = uid;
end;
$$;

grant execute on function public.delete_own_account() to authenticated;
