-- Home / Away on games (Ron's yes, 2026-12-07).
--
-- events.is_home has existed since the league work, but only league games set
-- it and the parent site never received it. Coaches can now pick Home or Away
-- on the event form, so get_team_site() has to hand the value to the team
-- page, which then shows an away game as "at Tigers" instead of "vs Tigers".
--
-- Written as a patch of the live definition rather than a full restatement, so
-- the rest of the function cannot be altered by a copying mistake. Safe to
-- re-run: it does nothing when the key is already there, and stops with an
-- error if the function is not in the shape it expects.
--
-- The one change, inside the object built for each event:
--   'notes', e.notes, 'result', e.result
-- becomes
--   'notes', e.notes, 'result', e.result, 'is_home', e.is_home
--
-- No table, column, policy or grant changes. is_home stays null for every game
-- entered before today, and null reads as "vs".
do $mig$
declare
  def    text;
  anchor text := '''notes'', e.notes, ''result'', e.result';
  added  text := ', ''is_home'', e.is_home';
begin
  select pg_get_functiondef(p.oid) into def
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'public' and p.proname = 'get_team_site';

  if def is null then
    raise exception 'get_team_site() not found';
  end if;
  if position('''is_home'', e.is_home' in def) > 0 then
    return; -- already applied
  end if;
  if (length(def) - length(replace(def, anchor, ''))) / length(anchor) <> 1 then
    raise exception 'get_team_site() is not in the expected shape; not changed';
  end if;

  execute replace(def, anchor, anchor || added);
end
$mig$;
