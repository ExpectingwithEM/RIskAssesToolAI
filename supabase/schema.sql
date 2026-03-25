-- Homebirth Risk Assessment Tool — Database Schema
-- Run this in the Supabase SQL Editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles table (linked to auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text not null,
  credentials text, -- e.g., "CNM", "CPM", "LM"
  practice_name text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Assessments table
create table public.assessments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  patient_id text not null, -- Anonymous ID, e.g., "PT-20260101-001"
  status text check (status in ('in_progress', 'completed')) default 'in_progress' not null,
  current_section integer default 1 not null,

  -- Section data stored as JSONB
  section1_data jsonb,
  section2_data jsonb,
  section3_data jsonb,
  section4_data jsonb,
  section5_data jsonb,
  section6_data jsonb,
  section7_data jsonb,

  -- Scoring results (populated on completion)
  total_score integer,
  classification text check (classification in ('LOW', 'MODERATE', 'HIGH', 'NOT_RECOMMENDED')),
  scoring_result jsonb, -- Full ScoringResult object

  -- Provider override
  provider_override boolean default false,
  override_classification text check (override_classification in ('LOW', 'MODERATE', 'HIGH', 'NOT_RECOMMENDED')),
  override_rationale text,
  provider_signature text,

  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Auto-red triggers log
create table public.auto_red_triggers (
  id uuid default uuid_generate_v4() primary key,
  assessment_id uuid references public.assessments(id) on delete cascade not null,
  field text not null,
  section integer not null,
  description text not null,
  clinical_text text not null,
  created_at timestamptz default now() not null
);

-- Indexes
create index idx_assessments_user_id on public.assessments(user_id);
create index idx_assessments_patient_id on public.assessments(patient_id);
create index idx_assessments_status on public.assessments(status);
create index idx_auto_red_triggers_assessment on public.auto_red_triggers(assessment_id);

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.assessments enable row level security;
alter table public.auto_red_triggers enable row level security;

-- Profiles: users can only read/update their own profile
create policy "Users can view own profile"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Users can update own profile"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Users can insert own profile"
  on public.profiles for insert
  with check (auth.uid() = id);

-- Assessments: users can only CRUD their own assessments
create policy "Users can view own assessments"
  on public.assessments for select
  using (auth.uid() = user_id);

create policy "Users can create own assessments"
  on public.assessments for insert
  with check (auth.uid() = user_id);

create policy "Users can update own assessments"
  on public.assessments for update
  using (auth.uid() = user_id);

create policy "Users can delete own assessments"
  on public.assessments for delete
  using (auth.uid() = user_id);

-- Auto-red triggers: accessible via assessment ownership
create policy "Users can view own assessment triggers"
  on public.auto_red_triggers for select
  using (
    exists (
      select 1 from public.assessments
      where assessments.id = auto_red_triggers.assessment_id
      and assessments.user_id = auth.uid()
    )
  );

create policy "Users can create triggers for own assessments"
  on public.auto_red_triggers for insert
  with check (
    exists (
      select 1 from public.assessments
      where assessments.id = auto_red_triggers.assessment_id
      and assessments.user_id = auth.uid()
    )
  );

-- Function to auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', ''));
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to create profile on signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Updated_at trigger function
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row execute procedure public.handle_updated_at();

create trigger set_assessments_updated_at
  before update on public.assessments
  for each row execute procedure public.handle_updated_at();
