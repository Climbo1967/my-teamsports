-- Admin console: the Teams list gets Events, Photos and Subscribers columns
-- (Ron's yes, 2026-12-03), so the summary tiles for those three numbers land
-- on a per-team breakdown. admin_overview() already returned players per team;
-- this adds three more counts beside it. Nothing else in the function changes.
--
-- Written as a patch of the live definition rather than a full restatement, so
-- the other ~90 lines cannot be altered by a copying mistake. Safe to re-run:
-- it does nothing when the counts are already there, and stops with an error
-- if the function is not in the shape it expects.
--
-- Lines added to each team object, right after 'players':
--   'events',      (select count(*) from public.events e       where e.team_id  = t.id),
--   'photos',      (select count(*) from public.photos ph      where ph.team_id = t.id),
--   'subscribers', (select count(*) from public.subscribers sb where sb.team_id = t.id),
--
-- Applied to production 2026-12-03. Checked after: the function with the three
-- lines taken back out is byte-identical to the one before (md5 b8ad5ae5...),
-- and the per-team sums equal the totals (events 86, photos 7, subscribers 2).
do $mig$
declare
  def    text;
  anchor text := E'''players'', (select count(*) from public.players p where p.team_id = t.id),\n';
  added  text := E'        ''events'', (select count(*) from public.events e where e.team_id = t.id),\n'
              || E'        ''photos'', (select count(*) from public.photos ph where ph.team_id = t.id),\n'
              || E'        ''subscribers'', (select count(*) from public.subscribers sb where sb.team_id = t.id),\n';
begin
  select pg_get_functiondef(p.oid) into def
    from pg_proc p join pg_namespace n on n.oid = p.pronamespace
   where n.nspname = 'public' and p.proname = 'admin_overview';

  if def is null then
    raise exception 'admin_overview() not found';
  end if;
  if position('public.events e where e.team_id = t.id' in def) > 0 then
    return; -- already applied
  end if;
  if (length(def) - length(replace(def, anchor, ''))) / length(anchor) <> 1 then
    raise exception 'admin_overview() is not in the expected shape; not changed';
  end if;

  execute replace(def, anchor, anchor || added);
end
$mig$;
