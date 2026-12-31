-- Rotation plan (2026-12-31).
--
-- Why: the rotation and substitution posts promise equal playing time without
-- the math, and the app had no rotation at all. A team's rotation plan (who is
-- in during each part of a game) is kept beside its depth chart, in its own
-- column, so saving one never touches the other.
--
-- Shape is the app's (src/lib/rotation.js):
--   { v, segments, onField, segs: [ [player ids in during part 1], ... ] }
-- Staff only, like the rest of the row.

alter table public.depth_charts
  add column if not exists rotation jsonb not null default '{}'::jsonb;

alter table public.depth_charts drop constraint if exists depth_charts_rotation_check;
alter table public.depth_charts add constraint depth_charts_rotation_check
  check (jsonb_typeof(rotation) = 'object' and octet_length(rotation::text) <= 60000);
