// Rotation plan: who is on the field in each segment of a game, so playing
// time is decided before the game and adds itself up.
//
// PURE (no server or browser imports): the Rotation plan page, its print sheet
// and a test all use it.
//
// It follows the free printable rotation chart: one row per player, one column
// per segment (a quarter, half a quarter, an inning, a period), a mark where
// the player is in, a total per player. Stored beside the team's depth chart
// (depth_charts.rotation):
//   { v: 1, segments: 8, onField: 5, segs: [ [playerId, ...], ... ] }
// segs[i] is who is in during segment i. Players are roster ids.

export const MIN_SEGMENTS = 2;
export const MAX_SEGMENTS = 10;
export const MAX_ON_FIELD = 15;

// What a game is cut into, and how many play at once, to start from. The
// coach changes both: leagues differ (7v7 soccer, 8-player football, ...).
const DEFAULTS = {
  basketball: { segments: 8, onField: 5 },   // each quarter split in two
  soccer: { segments: 4, onField: 7 },
  football: { segments: 4, onField: 11 },
  flag_football: { segments: 4, onField: 5 },
  hockey: { segments: 3, onField: 6 },
  volleyball: { segments: 3, onField: 6 },
  baseball: { segments: 6, onField: 9 },
  softball: { segments: 6, onField: 9 },
};
const GENERAL = { segments: 4, onField: 5 };

const SHORT = { basketball: "Q", soccer: "Q", football: "Q", flag_football: "Q", hockey: "P", volleyball: "Set ", baseball: "Inn ", softball: "Inn " };

export function rotationDefaults(sport) {
  return DEFAULTS[sport] || GENERAL;
}

const clampInt = (v, lo, hi, dflt) => {
  const n = Math.floor(Number(v));
  return Number.isFinite(n) && n >= lo && n <= hi ? n : dflt;
};

/** A plan with the sport's usual shape and nobody in it. */
export function blankRotation(sport) {
  const d = rotationDefaults(sport);
  return { v: 1, segments: d.segments, onField: d.onField, segs: Array.from({ length: d.segments }, () => []) };
}

/**
 * What gets saved and shown. Safe on anything. With `rosterIds`, a player who
 * is no longer on the roster is taken out, and marks come back in roster order.
 */
export function cleanRotation(raw, sport, rosterIds = null) {
  const d = rotationDefaults(sport);
  const r = raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  const segments = clampInt(r.segments, MIN_SEGMENTS, MAX_SEGMENTS, d.segments);
  const onField = clampInt(r.onField, 1, MAX_ON_FIELD, d.onField);
  const order = rosterIds ? new Map(rosterIds.map((id, i) => [id, i])) : null;
  const segs = Array.from({ length: segments }, (_, i) => {
    const list = Array.isArray(r.segs?.[i]) ? r.segs[i] : [];
    let ids = [...new Set(list.filter((x) => typeof x === "string" && x))];
    if (order) ids = ids.filter((id) => order.has(id)).sort((a, b) => order.get(a) - order.get(b));
    return ids.slice(0, 60);
  });
  return { v: 1, segments, onField, segs };
}

/** Column headings: Q1..Q4, 1a 1b 2a 2b for a split basketball game, Inn 1.. */
export function segmentLabels(sport, segments) {
  if (sport === "basketball" && segments === 8) return ["1a", "1b", "2a", "2b", "3a", "3b", "4a", "4b"];
  const short = SHORT[sport] ?? "";
  if (segments === 2 && short === "Q") return ["H1", "H2"];
  return Array.from({ length: segments }, (_, i) => `${short}${i + 1}`);
}

/** How many segments each player is in: Map(playerId -> count). */
export function playingTime(rot, players) {
  const out = new Map((players || []).map((p) => [p.id, 0]));
  for (const seg of rot?.segs || []) for (const id of seg) if (out.has(id)) out.set(id, out.get(id) + 1);
  return out;
}

/** Fewest and most segments any player is in, and who is in none. */
export function fairness(rot, players) {
  const t = playingTime(rot, players);
  const counts = [...t.values()];
  if (counts.length === 0) return { min: 0, max: 0, none: [] };
  return { min: Math.min(...counts), max: Math.max(...counts), none: (players || []).filter((p) => t.get(p.id) === 0) };
}

/**
 * An even plan: every segment has `onField` players and nobody plays more
 * than one segment more than anybody else. Goes down the roster in order and
 * wraps around, so the first players listed start the game.
 */
export function fillEvenly(rot, players) {
  const ids = (players || []).map((p) => p.id);
  const n = ids.length;
  const base = { v: 1, segments: rot.segments, onField: rot.onField };
  if (n === 0) return { ...base, segs: Array.from({ length: rot.segments }, () => []) };
  const each = Math.min(rot.onField, n);
  const segs = Array.from({ length: rot.segments }, (_, s) => {
    const picked = new Set();
    for (let k = 0; k < each; k += 1) picked.add(ids[(s * each + k) % n]);
    return ids.filter((id) => picked.has(id));
  });
  return { ...base, segs };
}

/** True when nobody is in any segment. */
export function isEmptyRotation(rot) {
  return !(rot?.segs || []).some((s) => s.length > 0);
}

/** Change the number of segments, keeping the marks that still fit. */
export function resizeRotation(rot, segments) {
  const n = clampInt(segments, MIN_SEGMENTS, MAX_SEGMENTS, rot.segments);
  return { ...rot, segments: n, segs: Array.from({ length: n }, (_, i) => rot.segs[i] || []) };
}

/** Put a player in a segment, or take them out. */
export function toggleMark(rot, segIndex, playerId) {
  return {
    ...rot,
    segs: rot.segs.map((s, i) => (i !== segIndex ? s : s.includes(playerId) ? s.filter((x) => x !== playerId) : [...s, playerId])),
  };
}
