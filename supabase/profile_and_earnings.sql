-- MashLabs Profile Setup, Resume Storage & Earnings Migration
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query -> Run

-- 1. Extend public.profiles with personal, professional, resume & payout fields
alter table public.profiles
  add column if not exists headline text default '',
  add column if not exists country text default '',
  add column if not exists timezone text default '',
  add column if not exists languages text default 'English',
  add column if not exists bio text default '',
  add column if not exists years_experience text default '',
  add column if not exists hourly_rate text default '',
  add column if not exists skills text[] not null default '{}',
  add column if not exists linkedin_url text default '',
  add column if not exists education text default '',
  add column if not exists resume_url text default '',
  add column if not exists resume_filename text default '',
  add column if not exists payout_method text default 'Wise',
  add column if not exists payout_email text default '';

-- 2. Create Supabase Storage bucket for resumes
insert into storage.buckets (id, name, public)
values ('resumes', 'resumes', false)
on conflict (id) do nothing;

drop policy if exists "Users can upload own resume" on storage.objects;
create policy "Users can upload own resume"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can update own resume" on storage.objects;
create policy "Users can update own resume"
  on storage.objects for update
  to authenticated
  using (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can view own resume" on storage.objects;
create policy "Users can view own resume"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

drop policy if exists "Users can delete own resume" on storage.objects;
create policy "Users can delete own resume"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'resumes'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- 3. Create public.payouts table for the Earnings tab
create table if not exists public.payouts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id text references public.projects(id) on delete set null,
  project_title text not null,
  hours numeric(8,2) not null default 0,
  rate numeric(8,2) not null default 0,
  amount numeric(10,2) not null default 0,
  status text not null default 'pending', -- 'pending' | 'processing' | 'paid'
  period_label text not null default '',
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.payouts enable row level security;

drop policy if exists "Users can view own payouts" on public.payouts;
create policy "Users can view own payouts"
  on public.payouts for select
  to authenticated
  using (auth.uid() = user_id);
