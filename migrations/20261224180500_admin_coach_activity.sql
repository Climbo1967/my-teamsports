-- Admin page: coaches active today (owner's ask, 2026-12-24).
--
-- The owner wants to see on the admin page whether any coach has been in the
-- app, without having to ask. A tile shows how many coaches were active today,
-- with "in 7 days" and the time of the latest activity under it, and the
-- Coaches list shows each coach's last activity.
--
-- public.admin_coach_activity() answers for admins only (null for anyone
-- else), like admin_team_views() and admin_team_board(). It reads; it writes
-- nothing.
--
-- What counts as a coach being active: the latest of
--   - the account being created (they signed up)
--   - their last sign-in
--   - any of their sessions being started or renewed. A coach who is already
--     signed in and opens the app has the session renewed (at most about once
--     an hour), so this is "opened the app", not only "typed a password".
-- Only the latest time is kept per coach, so "today" and "in 7 days" are
-- exact, but "who was active yesterday and again today" cannot be told apart
-- from "today". A coach who signs out loses the session, and the sign-in time
-- still counts.
--
-- Left out of today, d7 and last: the owner's own and test accounts (same
-- definition as the monitor: public.admins, public.monitor_exclusions,
-- @example.com). They still appear in `coaches`, flagged, so their rows in
-- the Coaches list show a time.
--
-- Answer:
--   { today, d7, last,
--     coaches: { "<email, lower case>": { last, own, today } } }
-- "today" is the Central-time day; a coach's `today` is true when their
-- latest activity falls in it, so the page does not have to work out dates.

create or replace function public.admin_coach_activity()
 returns jsonb
 language sql
 stable security definer
 set search_path to ''
as $function$
  select case when public.is_admin() then (
    with day0 as (
      select (date_trunc('day', now() at time zone 'America/Chicago') at time zone 'America/Chicago') as t0
    ),
    c as (
      select lower(u.email) as email,
             (lower(u.email) in (select x.email from public.monitor_exclusions x)
               or lower(u.email) in (select a.email from public.admins a)
               or lower(u.email) like '%@example.com') as is_own,
             greatest(
               u.created_at,
               u.last_sign_in_at,
               (select max(greatest(s.created_at, s.updated_at, s.refreshed_at at time zone 'UTC'))
                  from auth.sessions s where s.user_id = u.id)
             ) as last_active
      from auth.users u
      where u.email is not null
    )
    select jsonb_build_object(
      'today', (select count(*) from c, day0 where not c.is_own and c.last_active >= day0.t0),
      'd7',    (select count(*) from c where not is_own and last_active >= now() - interval '7 days'),
      'last',  (select max(last_active) from c where not is_own),
      'coaches', coalesce((
        select jsonb_object_agg(email, jsonb_build_object('last', last_active, 'own', is_own, 'today', last_active >= day0.t0))
        from c, day0
      ), '{}'::jsonb)
    )
  ) else null end;
$function$;

revoke all on function public.admin_coach_activity() from public;
revoke all on function public.admin_coach_activity() from anon;
grant execute on function public.admin_coach_activity() to authenticated;
