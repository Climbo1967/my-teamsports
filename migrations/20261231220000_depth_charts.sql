-- Depth charts (2026-12-31).
--
-- Why: coaches sign up from the depth chart posts (football, special teams,
-- basketball), and the football post has long said "build and update it online
-- so your assistants always see the current version". The app had nowhere to
-- do that. A team now has one depth chart: for each position, who starts and
-- who backs them up, picked from the roster.
--
-- One row per team. The positions and the players in them are one JSON
-- document, shaped by the app per sport (src/lib/depthChart.js), so positions
-- can be added or renamed without a database change.
--
-- Staff only. A depth chart is never shown on the public team site.

create table if not exists public.depth_charts (
  team_id     uuid primary key references public.teams(id) on delete cascade,
  data        jsonb not null default '{}'::jsonb
              check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 60000),
  updated_by  uuid default auth.uid() references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists depth_charts_updated_by_idx on public.depth_charts (updated_by);

alter table public.depth_charts enable row level security;

drop policy if exists "staff manage depth chart" on public.depth_charts;
create policy "staff manage depth chart" on public.depth_charts
  for all to authenticated
  using (public.is_team_coach(team_id))
  with check (public.is_team_coach(team_id));

revoke all on public.depth_charts from anon, authenticated;
grant select, insert, update, delete on public.depth_charts to authenticated;

-- Every change records when it was made and by which coach.
create or replace function public.depth_charts_touch()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  new.updated_at := now();
  new.updated_by := coalesce(auth.uid(), new.updated_by);
  return new;
end;
$$;

revoke all on function public.depth_charts_touch() from public, anon, authenticated;

drop trigger if exists depth_charts_touch on public.depth_charts;
create trigger depth_charts_touch
  before insert or update on public.depth_charts
  for each row execute function public.depth_charts_touch();
