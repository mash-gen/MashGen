-- MashGen + MashLabs Supabase Schema
-- Run this once in Supabase Dashboard -> SQL Editor -> New Query -> Run

-- 1. Talent Profiles (automatically created on signup via trigger)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text not null default '',
  role text not null default 'talent',
  domain text not null default 'Software Engineering & SWE Eval',
  level text not null default 'Senior / Staff',
  availability text not null default '20–30 hrs/week',
  profile_url text default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Users can view own profile" on public.profiles;
create policy "Users can view own profile"
  on public.profiles for select
  to authenticated
  using (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.profiles;
create policy "Users can insert own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.profiles;
create policy "Users can update own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- Automatically create a profile row when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name, role, domain, level, availability, profile_url)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'name', split_part(coalesce(new.email, ''), '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'talent'),
    coalesce(new.raw_user_meta_data->>'domain', 'Software Engineering & SWE Eval'),
    coalesce(new.raw_user_meta_data->>'level', 'Senior / Staff'),
    coalesce(new.raw_user_meta_data->>'availability', '20–30 hrs/week'),
    coalesce(new.raw_user_meta_data->>'profile_url', '')
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. MashLabs Projects
create table if not exists public.projects (
  id text primary key,
  title text not null,
  domain text not null,
  rate text not null,
  commitment text not null,
  work_type text not null default 'Remote · Async',
  status text not null default 'Hiring Now',
  summary text not null,
  requirements text[] not null default '{}',
  deliverable text not null,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;

drop policy if exists "Authenticated users can view active projects" on public.projects;
create policy "Authenticated users can view active projects"
  on public.projects for select
  to authenticated
  using (is_active = true);

-- Seed initial MashLabs projects
insert into public.projects (id, title, domain, rate, commitment, work_type, status, summary, requirements, deliverable)
values
  (
    'ml-swe-01',
    'Senior Python & SWE Agent Trajectory Author',
    'Software Engineering',
    '$85 – $140 / hr',
    '15–30 hrs/week',
    'Remote · Async',
    'Priority',
    'Author verifiable multi-file bug-fix trajectories, unit tests, and repository-level reasoning steps for frontier coding agents.',
    array['Python / TypeScript', 'Git & CI debugging', '4+ yrs production SWE'],
    'Docker-verified PR patches + step-by-step reasoning rubrics'
  ),
  (
    'ml-stem-02',
    'PhD STEM Reasoning & Proof Evaluator (Math / Physics)',
    'STEM & Math',
    '$95 – $160 / hr',
    '10–25 hrs/week',
    'Remote · Flexible',
    'Hiring Now',
    'Design graduate-level competition problems, verify symbolic derivations, and grade step-by-step LLM proof attempts.',
    array['PhD or MS in Math / Physics', 'LaTeX fluency', 'Formal proof checking'],
    'Original problem sets + step-level error annotations'
  ),
  (
    'ml-rlhf-03',
    'Enterprise Tool-Use & Multi-Turn RLHF Specialist',
    'Software Engineering',
    '$70 – $115 / hr',
    '15–25 hrs/week',
    'Remote · Async',
    'Hiring Now',
    'Evaluate multi-turn agent tool calls across SQL, REST APIs, and internal enterprise workflows using structured preference rubrics.',
    array['SQL & API workflows', 'Rubric writing', 'Strong technical writing'],
    'Ranked preference pairs + failure-mode rationales'
  ),
  (
    'ml-fin-04',
    'Quantitative Finance & Valuation Benchmark Reviewer',
    'Finance & Legal',
    '$90 – $150 / hr',
    '10–20 hrs/week',
    'Remote · Flexible',
    'New',
    'Create and audit financial modeling, DCF valuation, and SEC filing synthesis tasks to benchmark enterprise AI assistants.',
    array['CFA / IB / Quant background', 'Financial modeling', 'Audit precision'],
    'Ground-truth financial workbooks + grading rubrics'
  ),
  (
    'ml-mm-05',
    'Multimodal UI, Chart & Document Vision Annotator',
    'Multimodal',
    '$55 – $95 / hr',
    '15–30 hrs/week',
    'Remote · Async',
    'Hiring Now',
    'Evaluate vision-language model outputs on dense engineering diagrams, UI screenshots, and multi-page technical PDFs.',
    array['Attention to detail', 'Data visualization literacy', 'Rubric QA'],
    'Grounded visual QA pairs + hallucination tags'
  ),
  (
    'ml-safe-06',
    'AI Safety & Adversarial Red-Teaming Analyst',
    'AI Safety',
    '$75 – $125 / hr',
    '10–20 hrs/week',
    'Remote · Flexible',
    'Priority',
    'Probe frontier models for policy bypasses, prompt injection vulnerabilities, and multi-turn jailbreaks in sandboxed environments.',
    array['Security or Trust & Safety', 'Adversarial testing', 'Clear reporting'],
    'Reproducible red-team transcripts + severity taxonomy'
  ),
  (
    'ml-leg-07',
    'Corporate Legal & Regulatory Reasoning Reviewer',
    'Finance & Legal',
    '$95 – $155 / hr',
    '10–20 hrs/week',
    'Remote · Flexible',
    'New',
    'Draft complex contract analysis prompts and evaluate model citations against real statutory and regulatory frameworks.',
    array['JD / LL.M. or practicing counsel', 'Contract & compliance law', 'Citation verification'],
    'Clause-level legal rubrics + model comparison audits'
  )
on conflict (id) do nothing;

-- 3. MashLabs Project Applications
create table if not exists public.project_applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id text not null references public.projects(id) on delete cascade,
  applicant_name text not null,
  applicant_email text not null,
  profile_url text not null,
  availability text not null,
  note text not null,
  status text not null default 'submitted',
  created_at timestamptz not null default now(),
  unique (user_id, project_id)
);

alter table public.project_applications enable row level security;

drop policy if exists "Users can view own applications" on public.project_applications;
create policy "Users can view own applications"
  on public.project_applications for select
  to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Users can create own applications" on public.project_applications;
create policy "Users can create own applications"
  on public.project_applications for insert
  to authenticated
  with check (auth.uid() = user_id);

-- 4. Client Portal & Contact Us Inquiries
create table if not exists public.client_inquiries (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'client_portal',
  name text not null,
  email text not null,
  organization text not null,
  role_title text default '',
  need text not null,
  comments text not null,
  status text not null default 'new',
  created_at timestamptz not null default now()
);

alter table public.client_inquiries enable row level security;

-- Allow anyone (anon or authenticated) to submit a client inquiry,
-- while keeping submitted inquiries private (no public SELECT policy).
drop policy if exists "Anyone can submit client inquiry" on public.client_inquiries;
create policy "Anyone can submit client inquiry"
  on public.client_inquiries for insert
  to anon, authenticated
  with check (true);
