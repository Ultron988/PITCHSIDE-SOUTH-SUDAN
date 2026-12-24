create table if not exists public.league_data (
  id smallint primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.league_admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.league_data enable row level security;
alter table public.league_admins enable row level security;

revoke all on public.league_data from anon, authenticated;
grant select on public.league_data to anon, authenticated;
grant insert, update on public.league_data to authenticated;

revoke all on public.league_admins from anon, authenticated;
grant select on public.league_admins to authenticated;

create or replace function public.is_league_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.league_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_league_admin() from public;
grant execute on function public.is_league_admin() to authenticated;

drop policy if exists "Anyone can read the league" on public.league_data;
create policy "Anyone can read the league"
  on public.league_data for select
  to anon, authenticated
  using (true);

drop policy if exists "League admins can create the league" on public.league_data;
create policy "League admins can create the league"
  on public.league_data for insert
  to authenticated
  with check (public.is_league_admin());

drop policy if exists "League admins can update the league" on public.league_data;
create policy "League admins can update the league"
  on public.league_data for update
  to authenticated
  using (public.is_league_admin())
  with check (public.is_league_admin());

drop policy if exists "Admins can view their own role" on public.league_admins;
create policy "Admins can view their own role"
  on public.league_admins for select
  to authenticated
  using (user_id = (select auth.uid()));
