-- get_live_game(): a game left "in progress" no longer shows as LIVE to parents forever (2026-12-02).
--
-- Applied to production on 2026-12-02 through the Supabase connector as migration
-- live_game_ignores_stale_in_progress_games (Ron approved: coach activity review, bug 1).
-- This file is the record. Nothing to run.
--
-- What was wrong: a coach who opened the Scorekeeper and never tapped "End game" left the
-- LIVE banner on the parent page with no time limit. A real team (Robertson County Lady
-- Devils) had shown "live, 0-0" since Nov 29 for a game scheduled Nov 30.
--
-- What changed: an in-progress game counts as live only if it was updated in the last
-- 12 hours. Both scorekeepers write updated_at on every change, so a game that is really
-- being scored always qualifies. Nothing is deleted or finalized; the coach can still open
-- the game in the Scorekeeper and finish it.
--
-- The three homepage demo teams are exempt on purpose. Ron, 2026-10-04: "the demo teams
-- banner has to stay. it shows what the app does for people looking at website." Their
-- slugs match DEMO_TEAMS in src/app/page.js; keep the two lists in step.
--
-- Checked after applying: the three demo teams still return their live game (7-4, 44-38,
-- 33-20); Robertson County Lady Devils returns none. Grants, SECURITY DEFINER, volatility
-- and search_path are unchanged (create or replace).

create or replace function public.get_live_game(p_slug text, p_passcode text)
returns jsonb
language plpgsql
security definer
set search_path to ''
as $function$
begin
  perform public.passcode_gate(p_slug, p_passcode);
  return (
  select case when g.id is null then null else jsonb_build_object(
    'event_id', g.event_id,
    'status', g.status,
    'is_home', g.is_home,
    'our_score', g.our_score,
    'opp_score', g.opp_score,
    'inning', g.inning,
    'half', g.half,
    'outs', g.outs,
    'balls', g.balls,
    'strikes', g.strikes,
    'sport', t.sport,
    'period', g.period,
    'clock_seconds', g.clock_seconds,
    'clock_running', g.clock_running,
    'clock_updated_at', g.clock_updated_at,
    'team_name', t.name,
    'opponent', e.opponent,
    'updated_at', g.updated_at,
    'batter', (
      select jsonb_build_object('name', p.name, 'jersey_number', p.jersey_number)
      from public.game_lineups l join public.players p on p.id = l.player_id
      where l.event_id = g.event_id and l.spot = g.current_spot limit 1
    )
  ) end
  from public.teams t
  left join lateral (
    select gs.* from public.game_scores gs
    where gs.team_id = t.id and gs.status = 'in_progress'
      -- Stale games are not live: nothing has changed on this one for 12 hours.
      -- The three homepage demo teams keep their banner (Ron, 2026-10-04).
      and (
        gs.updated_at > now() - interval '12 hours'
        or t.slug in ('riverside-raptors-12u', 'downtown-dragons-16u', 'westside-wolves-12u')
      )
    order by gs.updated_at desc limit 1
  ) g on true
  left join public.events e on e.id = g.event_id
  where t.slug = lower(trim(p_slug)) and t.passcode = upper(trim(p_passcode))
  );
end;
$function$;
