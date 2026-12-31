-- Scouting reports (2026-12-31).
--
-- Why: the printable scouting report is the page that brings the most coaches
-- in from search, and the first support ticket from a real coach was "How do
-- you do a scouting report". The app had no answer: its Scouting tab only
-- showed hit charts for baseball and softball and told every other sport to
-- change sport.
--
-- A coach now fills a report in on the phone, one per opponent, and it stays
-- with the team for the rematch. What the form asks depends on the sport and
-- lives in the app (src/lib/scouting.js); the answers are stored as one JSON
-- document so a sport's questions can change without a database change.
--
-- Staff only. Nothing here is ever shown on the public team site.

create table if not exists public.scouting_reports (
  id          uuid primary key default gen_random_uuid(),
  team_id     uuid not null references public.teams(id) on delete cascade,
  opponent    text not null check (char_length(btrim(opponent)) between 1 and 80),
  sport       text,
  scouted_on  date,
  data        jsonb not null default '{}'::jsonb
              check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 150000),
  -- The AI game plan last built from this report (the AI Coach add-on).
  ai_plan     text check (ai_plan is null or char_length(ai_plan) <= 12000),
  ai_plan_at  timestamptz,
  created_by  uuid default auth.uid() references auth.users(id) on delete set null,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index if not exists scouting_reports_team_idx on public.scouting_reports (team_id, updated_at desc);
create index if not exists scouting_reports_created_by_idx on public.scouting_reports (created_by);

alter table public.scouting_reports enable row level security;

drop policy if exists "staff manage scouting reports" on public.scouting_reports;
create policy "staff manage scouting reports" on public.scouting_reports
  for all to authenticated
  using (public.is_team_coach(team_id))
  with check (public.is_team_coach(team_id));

revoke all on public.scouting_reports from anon, authenticated;
grant select, insert, update, delete on public.scouting_reports to authenticated;

-- updated_at follows every change, whoever makes it.
create or replace function public.scouting_reports_touch()
returns trigger
language plpgsql
set search_path to ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

revoke all on function public.scouting_reports_touch() from public, anon, authenticated;

drop trigger if exists scouting_reports_touch on public.scouting_reports;
create trigger scouting_reports_touch
  before update on public.scouting_reports
  for each row execute function public.scouting_reports_touch();

-- AI Coach use log: one more tool, the game plan built from a scouting report.
alter table public.ai_coach_events drop constraint if exists ai_coach_events_kind_check;
alter table public.ai_coach_events add constraint ai_coach_events_kind_check
  check (kind = any (array['briefing', 'practice', 'lineup', 'chat', 'game_plan', 'hub_view', 'locked_view']));
