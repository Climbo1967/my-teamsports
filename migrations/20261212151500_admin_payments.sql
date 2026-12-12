-- Admin console: a "Paid teams" card and a Paid column in the Teams list
-- (Ron's yes, 2026-12-12). The admin page showed nothing about payments; the
-- "Subscribers" card counts parents on a team's announcement list, not payers.
--
-- New admin-only reader, same shape as admin_team_views(): everyone who is not
-- an admin gets null. Read-only; it changes no table and no other function.
--
-- "Paid" means money actually collected: a payments row with status 'paid' and
-- an amount above zero. A pass granted by hand has no such row, so it is listed
-- per team (with its dates) but never counted. Demo teams (the three homepage
-- demo teams by slug, and the teams in the 'demo' league) are flagged per team
-- and left out of the totals, the same rule admin_team_views() uses.
-- A payment whose team was later deleted keeps its row with no team: it still
-- counts in the dollars, not in the number of teams.
--
-- Returned:
--   paid_teams   teams (not demo) with at least one such payment
--   total_cents  cents collected (not demo)
--   last_paid    time of the newest such payment (not demo)
--   teams        { team id: { paid_cents, payments, last_paid,
--                             paid_through, ai_paid_through, demo } }
--                for every team that has a payment or a pass date
--
-- Applied to production 2026-12-12. Checked after: a caller who is not an
-- admin gets null, anon cannot execute it, admin_overview() is unchanged, and
-- the same query run directly gives 1 paid team and 1500 cents.
create or replace function public.admin_payments()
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
    pay as (
      select p.team_id, p.amount_cents, p.created_at,
             coalesce(p.team_id in (select id from demo), false) as is_demo
      from public.payments p
      where p.status = 'paid' and p.amount_cents > 0
    ),
    g as (
      select team_id,
             bool_or(is_demo) as is_demo,
             sum(amount_cents) as cents,
             count(*) as n,
             max(created_at) as last_paid
      from pay where team_id is not null group by team_id
    )
    select jsonb_build_object(
      'paid_teams',  (select count(*) from g where not is_demo),
      'total_cents', (select coalesce(sum(amount_cents), 0) from pay where not is_demo),
      'last_paid',   (select max(created_at) from pay where not is_demo),
      'teams', coalesce((
        select jsonb_object_agg(t.id::text, jsonb_build_object(
          'paid_cents', coalesce(g.cents, 0),
          'payments', coalesce(g.n, 0),
          'last_paid', g.last_paid,
          'paid_through', t.paid_through,
          'ai_paid_through', t.ai_paid_through,
          'demo', t.id in (select id from demo)))
        from public.teams t
        left join g on g.team_id = t.id
        where g.team_id is not null or t.paid_through is not null or t.ai_paid_through is not null
      ), '{}'::jsonb)
    )
  ) else null end;
$function$;

revoke all on function public.admin_payments() from public;
revoke all on function public.admin_payments() from anon;
grant execute on function public.admin_payments() to authenticated;
