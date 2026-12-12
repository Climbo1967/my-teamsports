-- Outreach review queue (owner's yes, 2026-12-12).
--
-- The owner's assistant may draft a win-back email to a coach, but the email
-- must go out through this app and only when the owner presses Send. This adds
-- the queue those drafts wait in, and a monitor token scope that can add to it.
--
--   1. monitor_tokens.scope may now also be 'outreach'. A token with that
--      scope can call POST /api/monitor/outreach and nothing else.
--   2. public.outreach_proposals: one row per draft. status is pending, sent
--      or skipped. At most one pending draft per coach.
--
-- Who can touch the table: admins can read it (the admin page). Nobody can
-- write it through the public API; the two server routes write it with the
-- service key. Nothing in the database sends anything.
--
-- Additive only: no existing row changes. Safe to re-run.

alter table public.monitor_tokens drop constraint if exists monitor_tokens_scope_check;
alter table public.monitor_tokens add constraint monitor_tokens_scope_check
  check (scope in ('growth', 'coach', 'trials', 'tickets', 'outreach'));

create table if not exists public.outreach_proposals (
  id            uuid primary key default gen_random_uuid(),
  created_at    timestamptz not null default now(),
  -- The coach the draft is for. A coach who deletes their account takes their
  -- drafts with them.
  coach_id      uuid not null references public.profiles(id) on delete cascade,
  email         text not null,          -- the coach's address when it was queued
  reason        text not null,          -- why now, one line
  subject       text not null,
  body          text not null,          -- plain text
  built         text,                   -- what the coach has built, for the review screen
  confidence    text,
  proposed_by   text,                   -- name of the token that queued it
  status        text not null default 'pending' check (status in ('pending', 'sent', 'skipped')),
  decided_at    timestamptz,
  decided_by    uuid,                   -- the admin who pressed Send or Skip
  decision_note text,
  provider_id   text                    -- the mail provider's id once sent
);

create unique index if not exists outreach_one_pending_per_coach
  on public.outreach_proposals (coach_id) where status = 'pending';
create index if not exists outreach_proposals_created
  on public.outreach_proposals (created_at desc);

alter table public.outreach_proposals enable row level security;

drop policy if exists outreach_proposals_select_admin on public.outreach_proposals;
create policy outreach_proposals_select_admin on public.outreach_proposals
  for select using ((select public.is_admin()));

-- Belt and braces on top of row security: signed-out visitors get nothing,
-- signed-in users can only ever read (and row security limits that to admins).
revoke all on public.outreach_proposals from anon;
revoke insert, update, delete, truncate, references, trigger on public.outreach_proposals from authenticated;
