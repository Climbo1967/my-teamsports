-- Team Board on for every team (owner's yes, 2026-12-20).
--
-- The Team Board (coach starts a thread, parents reply with a typed name, no
-- accounts, text only) shipped dark on 2026-07-11: teams.board_enabled
-- defaulted to false and nothing in the app could switch it. It was turned on
-- by hand on 2026-08-03 for the 8 teams that existed that day. Every team made
-- since started with it off, so the coach had no Team Board tab and the parent
-- site had no Board section. By 2026-12-20 that was 62 of 70 teams, and the
-- board had never had a thread or a post.
--
-- First sign that a coach wanted it: one posted an announcement that said only
-- "GROUP CHAT!". The owner's decision: the board is part of the free trial and
-- the Season Pass, not a separate paid extra, and it is on for everyone.
--
--   1. New teams start with the board on (column default true). The new-team
--      form does not send this column, so the default is what a new team gets.
--   2. Every existing team is switched on.
--
-- What a team sees once it is on:
--   - Coach: a "Team Board" tab beside "Message Board". Posting an announcement
--     also opens a thread for it (announcements posted before today do not get
--     one). Only coach posts send push alerts.
--   - Parents: a "Board" section on the team site, behind the same passcode.
--     With no threads it reads "No threads yet — the coach will start the first
--     conversation." Parents can only reply; they cannot start a thread.
-- Switching it on sends nothing to anyone.
--
-- No other column changes. To switch one team off again:
--   update public.teams set board_enabled = false where id = '<team id>';
-- Safe to re-run.

alter table public.teams alter column board_enabled set default true;

update public.teams set board_enabled = true where board_enabled is distinct from true;
