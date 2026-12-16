-- Soft-Delete / Restricted Profile Status + Admin Hard-Delete Sync
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query -> Run

alter table public.profiles
  add column if not exists account_status text not null default 'active',
  add column if not exists deletion_requested_at timestamptz;

-- Keep the trigger so when Admin deletes a row from public.profiles,
-- the matching auth.users account is permanently deleted and cannot sign in again.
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
