-- Admin page: how much the Team Board is used (owner's yes, 2026-12-20).
--
-- The Team Board was switched on for every team the same day. The owner wants
-- to see on the admin page whether anyone uses it, the way parent views are
-- shown: a tile with a total and "today / 7 days", and per-team numbers in the
-- Teams list.
--
-- public.admin_team_board() answers for admins only (null for anyone else),
-- like admin_team_views(). It reads; it writes nothing.
--
-- What counts as one board post:
--   - a thread being started (by a coach, or opened by an announcement)
--   - every message after that, from a coach or a parent
-- A thread started with a first message is one post, not two: the coach's
-- message written in the same few seconds as its thread is the thread's
-- opening, and is not counted again. A reply the coach later removes still
-- counts (it was use). A thread the coach deletes takes its posts with it and
-- is no longer counted.
--
-- Left out of total, today and d7: the demo teams (same definition as
-- admin_team_views) and teams that belong to the owner's own or test accounts
-- (same definition as the monitor: public.admins, public.monitor_exclusions,
-- @example.com). They still appear in `teams`, flagged, so their rows in the
-- Teams list show a number.
--
-- Answer:
--   { total, today, d7,
--     teams: { "<team id>": { d7, last, demo, own } } }   only teams with a post
-- "today" is the Central-time day.
--
-- Additive: one new function. Safe to re-run.

create or replace function public.admin_team_board()
 returns jsonb
 language sql
 stable security definer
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
    own as (
      -- Teams of the owner's own and test accounts.
      select t.id from public.teams t
      join auth.users u on u.id = t.coach_id
      where lower(u.email) in (select x.email from public.monitor_exclusions x)
         or lower(u.email) in (select a.email from public.admins a)
         or lower(u.email) like '%@example.com'
    ),
    day0 as (
      select (date_trunc('day', now() at time zone 'America/Chicago') at time zone 'America/Chicago') as t0
    ),
    e as (
      -- One row per board post.
      select th.team_id, th.created_at as at
      from public.team_board_threads th
      union all
      select p.team_id, p.created_at
      from public.team_board_posts p
      join public.team_board_threads th on th.id = p.thread_id
      where not (
        -- the opening message of its own thread
        p.author_coach is not null
        and p.created_at < th.created_at + interval '10 seconds'
        and not exists (
          select 1 from public.team_board_posts q
          where q.thread_id = p.thread_id
            and (q.created_at, q.id) < (p.created_at, p.id)
        )
      )
    ),
    v as (
      select e.team_id, e.at,
             (e.team_id in (select id from demo)) as is_demo,
             (e.team_id in (select id from own)) as is_own
      from e
    ),
    g as (
      select team_id,
             bool_or(is_demo) as is_demo,
             bool_or(is_own) as is_own,
             count(*) filter (where at >= now() - interval '7 days') as d7,
             max(at) as last_post
      from v group by team_id
    )
    select jsonb_build_object(
      'total', (select count(*) from v where not is_demo and not is_own),
      'today', (select count(*) from v, day0 where not v.is_demo and not v.is_own and v.at >= day0.t0),
      'd7',    (select count(*) from v where not is_demo and not is_own and at >= now() - interval '7 days'),
      'teams', coalesce((
        select jsonb_object_agg(team_id::text, jsonb_build_object('d7', d7, 'last', last_post, 'demo', is_demo, 'own', is_own))
        from g
      ), '{}'::jsonb)
    )
  ) else null end;
$function$;

revoke all on function public.admin_team_board() from public;
revoke all on function public.admin_team_board() from anon;
grant execute on function public.admin_team_board() to authenticated;
