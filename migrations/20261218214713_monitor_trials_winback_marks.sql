-- Trial board: what became of each win-back draft (owner's yes, 2026-12-18).
--
-- The owner's assistant queues win-back drafts through POST /api/monitor/outreach
-- and then could not see what the owner did with them: nothing it can read said
-- whether a draft was sent, edited or skipped. On 2026-12-17 its daily report
-- named a coach as a fresh target a day after that coach had been sent one.
--
-- This puts the answer on the board it already reads (GET /api/monitor/trials,
-- scope 'trials'). Read-only. No message text, no new route, nothing writable.
--
-- Added to every row of `teams` and `no_team_yet` (same four keys on both; a
-- coach with two teams carries the same marks on each):
--
--   winback              null when the coach has never had a draft, else the
--                        LATEST draft:
--                          status        'waiting' | 'sent' | 'dismissed'
--                                        (the table's pending / sent / skipped)
--                          proposed_by   name of the token that queued it
--                          queued_at     when it was queued
--                          sent_at       when the owner sent it, else null
--                          dismissed_at  when the owner skipped it, else null
--                          sent_count    drafts ever sent to this coach
--   last_email           { kind, at } of the last email this app sent the coach
--                        (any kind in the sent log), or null
--   last_personal_email  { kind, at } of the last personal one (kind 'admin' =
--                        the owner wrote from the admin page, 'outreach' = a
--                        sent draft), or null
--   quiet_until          set only while a new draft would be turned away as
--                        contacted_recently: the moment that stops. Null when
--                        the coach may be drafted for as far as this rule goes.
--
-- Added at the top level:
--
--   outreach             { ok: true, waiting, quiet_days, any_email_quiet_days,
--                          quiet_kinds, email_history_since }
--                        waiting = drafts in the queue now; the rest are the
--                        rule's numbers and the date the sent log starts, so a
--                        reader knows how far back "last_email" can see.
--
-- The key names and the three status words follow the owner's other app that
-- shipped the same marks on 2026-12-18, so the assistant reads one shape.
--
-- quiet_until repeats the rule in src/lib/outreach.js (contactedRecently):
-- 14 days after a personal email, 2 days after any email, counting rows whose
-- status is sent or sending. Hours are used (336, 48) so the answer matches the
-- app's arithmetic across a clock change. If those numbers or PERSONAL_KINDS
-- change there, change them here.
--
-- Nothing existing changes: every key the board had keeps its name and value,
-- and the rows keep their sort rule. Teams that tie on that rule used to come
-- out in no fixed order; the team id now settles ties, so two reads of the same
-- data list them the same way. Grants are untouched (create or replace keeps
-- them: service role only). Safe to re-run.

create or replace function public.monitor_trials()
 returns jsonb
 language sql
 stable security definer
 set search_path to ''
as $function$
  with u as (select * from public.monitor_real_users()),
       t as (select * from public.monitor_real_teams()),
       -- The sent log, as the quiet rule counts it.
       e as (
         select ce.coach_id, ce.kind, ce.created_at
         from public.coach_emails ce
         where ce.coach_id is not null and ce.status in ('sent', 'sending')
       ),
       -- The latest draft for each coach.
       d as (
         select distinct on (o.coach_id) o.coach_id, o.status, o.proposed_by, o.created_at, o.decided_at
         from public.outreach_proposals o
         order by o.coach_id, o.created_at desc, o.id
       ),
       -- The four marks, once per coach.
       m as (
         select u.id as coach_id,
           (select jsonb_build_object(
              'status', case d.status when 'pending' then 'waiting' when 'skipped' then 'dismissed' else d.status end,
              'proposed_by', d.proposed_by,
              'queued_at', d.created_at,
              'sent_at', case when d.status = 'sent' then d.decided_at end,
              'dismissed_at', case when d.status = 'skipped' then d.decided_at end,
              'sent_count', (select count(*) from public.outreach_proposals s where s.coach_id = u.id and s.status = 'sent'))
            from d where d.coach_id = u.id) as winback,
           (select jsonb_build_object('kind', e.kind, 'at', e.created_at)
            from e where e.coach_id = u.id order by e.created_at desc limit 1) as last_email,
           (select jsonb_build_object('kind', e.kind, 'at', e.created_at)
            from e where e.coach_id = u.id and e.kind in ('admin', 'outreach') order by e.created_at desc limit 1) as last_personal_email,
           greatest(
             (select max(e.created_at) + interval '336 hours' from e where e.coach_id = u.id and e.kind in ('admin', 'outreach')),
             (select max(e.created_at) + interval '48 hours' from e where e.coach_id = u.id)
           ) as quiet_end
         from u
       )
  select jsonb_build_object(
    'generated_at', now(),
    'counts', (select coalesce(jsonb_object_agg(status, n), '{}'::jsonb) from (select status, count(*) as n from t group by status) c),
    'outreach', jsonb_build_object(
      'ok', true,
      'waiting', (select count(*) from public.outreach_proposals o where o.status = 'pending'),
      'quiet_days', 14,
      'any_email_quiet_days', 2,
      'quiet_kinds', jsonb_build_array('admin', 'outreach'),
      'email_history_since', (select min(e.created_at) from e)),
    'teams', coalesce((
      select jsonb_agg(jsonb_build_object(
        'team_id', t.id, 'team', t.name, 'sport', t.sport, 'status', t.status,
        'coach_name', t.coach_name, 'coach_email', t.coach_email, 'coach_last_sign_in', t.coach_last_sign_in,
        'players', t.players, 'events', t.events, 'created_at', t.created_at,
        'trial_ends_at', t.trial_ends_at, 'paid_through', t.paid_through,
        'league', t.league_slug, 'league_paid_through', t.league_paid_through, 'school_paid_through', t.school_paid_through,
        'ai_trial_ends_at', t.ai_trial_ends_at, 'ai_paid_through', t.ai_paid_through, 'ai_enabled', t.ai_enabled,
        'season_payments', t.season_paid, 'ai_payments', t.ai_paid, 'last_ai_chat_at', t.last_ai_chat_at,
        'winback', m.winback, 'last_email', m.last_email, 'last_personal_email', m.last_personal_email,
        'quiet_until', case when m.quiet_end > now() then m.quiet_end end
      ) order by
        case t.status when 'expired_unpaid' then 0 when 'trial_open' then 1 when 'comped' then 2 when 'league' then 3 else 4 end,
        t.players desc, t.trial_ends_at asc, t.id)
      from t left join m on m.coach_id = t.coach_id
    ), '[]'::jsonb),
    'no_team_yet', coalesce((
      select jsonb_agg(jsonb_build_object('coach_name', u.full_name, 'coach_email', u.email, 'signed_up', u.created_at,
        'confirmed', u.email_confirmed_at is not null, 'last_sign_in', u.last_sign_in_at,
        'ai_trial_ends_at', u.ai_trial_ends_at, 'landing_path', u.signup_landing_path,
        'winback', m.winback, 'last_email', m.last_email, 'last_personal_email', m.last_personal_email,
        'quiet_until', case when m.quiet_end > now() then m.quiet_end end
      ) order by u.created_at desc)
      from u left join m on m.coach_id = u.id
      where not exists (select 1 from t where t.coach_id = u.id)
    ), '[]'::jsonb)
  );
$function$;
