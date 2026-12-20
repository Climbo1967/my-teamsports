-- Tell the coach when parents use the team site (owner's yes, 2026-12-20).
--
-- Parent views were logged per team but only the admin page could read them.
-- A coach never saw that parents were opening the site, sending RSVPs or
-- replying on the Team Board. This gives the coach that, in two places:
--
--   1. The team overview shows a "This week" line. It reads
--      public.team_parent_activity(team id), new here.
--   2. The trial-ending email says what parents did on the team's site before
--      it asks for money. The daily email job reads coach_email_snapshot(),
--      which gets three more keys on each team row.
--
-- The three numbers, each over the last 7 days:
--   views    rows in team_views (parent views; coach previews are never logged)
--   rsvps    rows in rsvps sent or changed (one row per player per event)
--   replies  Team Board posts by a parent that the coach has not removed
--
-- public.team_parent_activity(p_team_id) answers only for a coach of that team
-- (head coach or assistant, public.is_team_coach); anyone else gets null. It
-- reads; it writes nothing. No names, no who-viewed: counts only.
--
-- coach_email_snapshot() is restated below exactly as it was, plus the three
-- keys parent_views_7d, rsvps_7d and board_replies_7d on each team. Still
-- service role only (create or replace keeps the grants).
--
-- Additive. Safe to re-run.

create or replace function public.team_parent_activity(p_team_id uuid)
 returns jsonb
 language sql
 stable security definer
 set search_path to ''
as $function$
  select case when public.is_team_coach(p_team_id) then jsonb_build_object(
    'views_7d', (
      select count(*) from public.team_views v
      where v.team_id = p_team_id and v.viewed_at >= now() - interval '7 days'),
    'rsvps_7d', (
      select count(*) from public.rsvps r
      where r.team_id = p_team_id and r.updated_at >= now() - interval '7 days'),
    'board_replies_7d', (
      select count(*) from public.team_board_posts bp
      where bp.team_id = p_team_id and bp.author_coach is null and bp.deleted_at is null
        and bp.created_at >= now() - interval '7 days')
  ) else null end;
$function$;

revoke all on function public.team_parent_activity(uuid) from public;
revoke all on function public.team_parent_activity(uuid) from anon;
grant execute on function public.team_parent_activity(uuid) to authenticated;

create or replace function public.coach_email_snapshot()
 returns jsonb
 language sql
 stable security definer
 set search_path to ''
as $function$
  select jsonb_build_object(
    'now', now(),
    'coaches', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', p.id,
        'email', lower(u.email),
        'full_name', p.full_name,
        'created_at', p.created_at,
        'confirmed', u.email_confirmed_at is not null,
        'opt_out', p.email_opt_out,
        'unsub_token', p.unsub_token,
        'excluded', exists (select 1 from public.monitor_exclusions x where lower(x.email) = lower(u.email)),
        'ai_trial_ends_at', p.ai_trial_ends_at
      ))
      from public.profiles p
      join auth.users u on u.id = p.id
    ), '[]'::jsonb),
    'teams', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', t.id,
        'coach_id', t.coach_id,
        'name', t.name,
        'sport', t.sport,
        'created_at', t.created_at,
        'trial_ends_at', t.trial_ends_at,
        'paid_through', t.paid_through,
        'ai_trial_ends_at', t.ai_trial_ends_at,
        'ai_paid_through', t.ai_paid_through,
        'ai_enabled', t.ai_enabled,
        'league_id', t.league_id,
        'players', (select count(*) from public.players pl where pl.team_id = t.id),
        'events', (select count(*) from public.events ev where ev.team_id = t.id),
        'games', (select count(*) from public.events ev where ev.team_id = t.id and ev.event_type = 'game'),
        'plays', (select count(*) from public.plays py where py.team_id = t.id),
        -- What parents did on the team's site in the last 7 days (same three
        -- numbers as team_parent_activity()).
        'parent_views_7d', (select count(*) from public.team_views v where v.team_id = t.id and v.viewed_at >= now() - interval '7 days'),
        'rsvps_7d', (select count(*) from public.rsvps r where r.team_id = t.id and r.updated_at >= now() - interval '7 days'),
        'board_replies_7d', (select count(*) from public.team_board_posts bp where bp.team_id = t.id and bp.author_coach is null and bp.deleted_at is null and bp.created_at >= now() - interval '7 days')
      ))
      from public.teams t
    ), '[]'::jsonb),
    'sent_keys', coalesce((
      select jsonb_agg(jsonb_build_object('coach_id', e.coach_id, 'key', e.dedupe_key))
      from public.coach_emails e
      where e.dedupe_key is not null
        -- A claim left in "sending" this long was interrupted; let the planner
        -- offer the email again (src/lib/coachEmail.js releases the row).
        and not (e.status = 'sending' and e.created_at < now() - interval '10 minutes')
    ), '[]'::jsonb)
  );
$function$;
