-- Dedicated Payment Method Requests Table
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query -> Run

create table if not exists public.payment_method_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  user_name text not null default '',
  user_email text not null,
  status text not null default 'approval_waiting', -- 'approval_waiting' | 'approved' | 'rejected'
  notes text default '',
  requested_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id)
);

alter table public.payment_method_requests enable row level security;

drop policy if exists "Users can view own payment method request" on public.payment_method_requests;
create policy "Users can view own payment method request"
  on public.payment_method_requests for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create own payment method request" on public.payment_method_requests;
create policy "Users can create own payment method request"
  on public.payment_method_requests for insert
  to authenticated
  with check (auth.uid() = user_id);
