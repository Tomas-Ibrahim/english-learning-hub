-- English Learning Hub: per-user cloud sync
-- Run this file in the Supabase SQL Editor.
create table if not exists public.elh_user_state (
  user_id uuid not null references auth.users(id) on delete cascade,
  state_key text not null,
  state_value jsonb not null default 'null'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, state_key)
);

alter table public.elh_user_state enable row level security;

drop policy if exists "Users can read their own ELH state" on public.elh_user_state;

create policy "Users can read their own ELH state"
  on public.elh_user_state for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert their own ELH state" on public.elh_user_state;

create policy "Users can insert their own ELH state"
  on public.elh_user_state for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update their own ELH state" on public.elh_user_state;

create policy "Users can update their own ELH state"
  on public.elh_user_state for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "Users can delete their own ELH state" on public.elh_user_state;

create policy "Users can delete their own ELH state"
  on public.elh_user_state for delete
  using (auth.uid() = user_id);

create index if not exists elh_user_state_updated_at_idx
  on public.elh_user_state (updated_at desc);

create or replace function public.elh_set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

drop trigger if exists elh_user_state_updated_at on public.elh_user_state;
create trigger elh_user_state_updated_at
before update on public.elh_user_state
for each row execute function public.elh_set_updated_at();
