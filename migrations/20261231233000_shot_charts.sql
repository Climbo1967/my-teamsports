-- Basketball shot charts (2026-12-31).
--
-- Why: the printable shot chart brings coaches in from search, and the app
-- had no shot chart. A coach (or an assistant on the bench) now taps the
-- court on a phone for every shot: where it was taken, made or missed, who
-- took it and in which quarter. The app adds up the same 12 zones as the
-- printable sheet.
--
-- One row per charted game. The shots are one JSON list
--   [ { id, x, y, made, player, period }, ... ]
-- in feet on a half court (src/lib/shotChart.js), so the zones and the
-- percentages can change in the app without a database change.
--
-- Staff only. Nothing here is ever shown on the public team site.

create table if not exists public.shot_charts (
  id          uuid primary key default gen_random_uuid(),
  team_id     uuid not null references public.teams(id) on delete cascade,
  -- The game on the schedule this chart is for, when there is one. The chart
  -- stays if that game is deleted.
  event_id    uuid references public.events(id) on delete set null,
  title       text not null check (char_length(btrim(title)) between 1 and 80),
  played_on   date,
  shots       jsonb not null default '[]'::jsonb
              check (jsonb_typeof(shots) = 'array' and octet_length(shots::text) <= 150000),
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists shot_charts_team_idx on public.shot_charts (team_id, played_on desc, created_at desc);
create index if not exists shot_charts_event_idx on public.shot_charts (event_id);
create index if not exists shot_charts_created_by_idx on public.shot_charts (created_by);

alter table public.shot_charts enable row level security;

drop policy if exists "staff manage shot charts" on public.shot_charts;
create policy "staff manage shot charts" on public.shot_charts
  for all to authenticated
  using (public.is_team_coach(team_id))
  with check (public.is_team_coach(team_id));

revoke all on public.shot_charts from anon, authenticated;
grant select, insert, update, delete on public.shot_charts to authenticated;

-- updated_at follows every change, whoever makes it.
create or replace function public.shot_charts_touch()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke all on function public.shot_charts_touch() from public, anon, authenticated;

drop trigger if exists shot_charts_touch on public.shot_charts;
create trigger shot_charts_touch
  before update on public.shot_charts
  for each row execute function public.shot_charts_touch();
