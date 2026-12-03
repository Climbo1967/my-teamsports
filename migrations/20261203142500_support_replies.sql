-- Replies to support tickets, sent from the admin console THROUGH the app.
--
-- Ron, 2026-12-03: "When I reply to support tickets it doesn't use the app
-- email ... it tries to use mine. Not good." The console's reply link was a
-- mailto: that opened his own mail program. The console now sends the reply
-- itself (Resend, My-Team Sports Support) and keeps a copy here, one row per
-- reply that actually went out.
--
-- Access: admins can read; nobody writes from the browser. Rows are inserted
-- only by /api/admin/support-reply with the service role, after is_admin().
--
-- Undo: drop table public.support_replies;

create table if not exists public.support_replies (
  id          uuid primary key default gen_random_uuid(),
  request_id  uuid not null references public.support_requests(id) on delete cascade,
  admin_id    uuid not null,
  body        text not null check (char_length(body) between 1 and 5000),
  provider_id text,
  created_at  timestamptz not null default now()
);

create index if not exists support_replies_request_idx
  on public.support_replies (request_id, created_at);

alter table public.support_replies enable row level security;

drop policy if exists support_replies_select_admin on public.support_replies;
create policy support_replies_select_admin on public.support_replies
  for select to authenticated
  using ((select public.is_admin()));

revoke all on public.support_replies from anon, authenticated;
grant select on public.support_replies to authenticated;
