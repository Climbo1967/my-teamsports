-- Tournament event type with a last day (Ron's yes, 2026-12-12).
--
-- Coaches were entering tournaments as "Other" events with one start time, so
-- a two-day tournament looked like a single morning and dropped off the
-- upcoming list as soon as it started. This adds:
--
--   1. events.ends_on (date, nullable): the LAST day of a tournament, set only
--      when it runs past its first day. A plain date, not a time, so it reads
--      the same in every time zone.
--   2. 'tournament' as an allowed events.event_type, next to game / practice /
--      other.
--   3. A check that only a tournament carries a last day.
--   4. get_team_site() hands ends_on to the team page with each event.
--
-- Additive only: no existing row changes. Every existing event keeps its type
-- and has ends_on null. Safe to re-run.

alter table public.events add column if not exists ends_on date;

alter table public.events drop constraint if exists events_event_type_check;
alter table public.events add constraint events_event_type_check
  check (event_type in ('game', 'practice', 'other', 'tournament'));

alter table public.events drop constraint if exists events_ends_on_tournament_only;
alter table public.events add constraint events_ends_on_tournament_only
  check (ends_on is null or event_type = 'tournament');

-- get_team_site(): patched in place rather than restated, so the rest of the
-- function cannot be altered by a copying mistake. Inside the object built for
-- each event,
--   'result', e.result, 'is_home', e.is_home
-- becomes
--   'result', e.result, 'is_home', e.is_home, 'ends_on', e.ends_on
-- It does nothing when the key is already there, and stops with an error if
-- the function is not in the shape it expects.
do $mig$
declare
  def    text;
  anchor text := '''result'', e.result, ''is_home'', e.is_home';
  added  text := ', ''ends_on'', e.ends_on';
begin
  select pg_get_functiondef(p.oid) into def
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'public' and p.proname = 'get_team_site';

  if def is null then
    raise exception 'get_team_site() not found';
  end if;
  if position('''ends_on'', e.ends_on' in def) > 0 then
    return; -- already applied
  end if;
  if (length(def) - length(replace(def, anchor, ''))) / length(anchor) <> 1 then
    raise exception 'get_team_site() is not in the expected shape; not changed';
  end if;

  execute replace(def, anchor, anchor || added);
end
$mig$;
