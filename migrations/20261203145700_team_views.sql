-- Parent views of team sites, one row per view (Ron's yes, 2026-12-03).
--
-- Why: Ron asked "any way to track parents viewing teams just so I know if the
-- app is actually being used?" The only signal was one running total
-- (site_counter 'team'), which cannot say which team was viewed or when. It
-- had not moved since 2026-11-24.
--
-- What is kept: the team and the time. Nothing about the viewer: no name, no
-- address, no device. The team page writes a row only after the passcode has
-- been accepted and only when the viewer is not that team's coach previewing
-- (same rule as the existing 'team' counter, which keeps counting as before).
--
-- Like bump_counter(), log_team_view() is callable by anyone, so the numbers
-- are a usage signal, not an audit record.
--
-- Counting starts when this ships; the old total cannot be split by team.

create table if not exists public.team_views (
  id        bigint generated always as identity primary key,
  team_id   uuid not null references public.teams(id) on delete cascade,
  viewed_at timestamptz not null default now()
);

create index if not exists team_views_team_idx on public.team_views (team_id, viewed_at desc);
create index if not exists team_views_time_idx on public.team_views (viewed_at desc);

-- No policies on purpose: only the two functions below touch the table.
alter table public.team_views enable row level security;
revoke all on public.team_views from anon, authenticated;

-- Write one view for the team with this slug. Unknown slug: does nothing.
create or replace function public.log_team_view(p_slug text)
 returns void
 language plpgsql
 security definer
 set search_path to ''
as $function$
declare
  v_team uuid;
begin
  if p_slug is null or length(p_slug) > 120 then
    return;
  end if;
  select t.id into v_team from public.teams t where t.slug = p_slug;
  if v_team is null then
    return;
  end if;
  insert into public.team_views (team_id) values (v_team);
end;
$function$;

revoke all on function public.log_team_view(text) from public;
grant execute on function public.log_team_view(text) to anon, authenticated;

-- Admin reader; everyone else gets null. "today" is the Central-time day.
-- Totals leave out demo teams: the three homepage demo teams (by slug) and the
-- eight teams in the 'demo' league. The per-team list includes them, flagged,
-- so their numbers are visible but never mixed into the totals.
create or replace function public.admin_team_views()
 returns jsonb
 language sql
 stable
 security definer
 set search_path to ''
as $function$
  select case when public.is_admin() then (
    with demo as (
      -- Homepage demo teams; slugs match DEMO_TEAMS in src/app/page.js.
      select t.id from public.teams t
      where t.slug in ('riverside-raptors-12u', 'downtown-dragons-16u', 'westside-wolves-12u')
      union
      -- League demo teams (same definition the monitor uses).
      select t.id from public.teams t
      join public.leagues l on l.id = t.league_id
      where l.slug = 'demo'
    ),
    day0 as (
      select (date_trunc('day', now() at time zone 'America/Chicago') at time zone 'America/Chicago') as t0
    ),
    v as (
      select tv.team_id, tv.viewed_at, (tv.team_id in (select id from demo)) as is_demo
      from public.team_views tv
    ),
    g as (
      select team_id,
             bool_or(is_demo) as is_demo,
             count(*) filter (where viewed_at >= now() - interval '7 days') as d7,
             max(viewed_at) as last_view
      from v group by team_id
    )
    select jsonb_build_object(
      'today', (select count(*) from v, day0 where not v.is_demo and v.viewed_at >= day0.t0),
      'd7',    (select count(*) from v where not is_demo and viewed_at >= now() - interval '7 days'),
      'since', (select min(viewed_at) from v),
      'teams', coalesce((
        select jsonb_object_agg(team_id::text, jsonb_build_object('d7', d7, 'last', last_view, 'demo', is_demo))
        from g
      ), '{}'::jsonb)
    )
  ) else null end;
$function$;

revoke all on function public.admin_team_views() from public;
revoke all on function public.admin_team_views() from anon;
grant execute on function public.admin_team_views() to authenticated;
