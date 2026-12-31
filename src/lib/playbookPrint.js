// How the playbook prints, besides one play per page: a numbered play sheet
// and wristband cards. PURE (no React), so it can be tested on its own.
//
// Why: the two pages that bring the most coaches in from search are the
// football wristband template and the flag football play sheet. Those coaches
// drew plays in the app and then had no way to get them onto a wristband or a
// one-page sheet; the playbook only printed one play per page.
//
// The numbers are what the coach calls from the sideline, so the sheet and
// the cards must agree: both number the same plays, in playbook order, 1..n.

// Wrist coach inserts, in inches. The two sizes the printable template uses.
export const WRIST_SIZES = {
  standard: { label: "Standard", w: 4.5, h: 2.5, note: "4.5 × 2.5 in" },
  youth: { label: "Youth", w: 3.5, h: 2.25, note: "3.5 × 2.25 in" },
};

// What a card shows: small drawings, or just the call numbers and names.
export const WRIST_STYLES = {
  diagrams: { label: "Drawings" },
  names: { label: "Numbers and names" },
};

// Plays per card. Drawings sit in two rows (4 across at standard size, 3 at
// youth size) so the card is filled; a names card holds a full 12-play set at
// standard size (the "twelve plays all season" system).
const PER_CARD = {
  standard: { diagrams: 8, names: 12 },
  youth: { diagrams: 6, names: 10 },
};

export const SHEET_PER_PAGE = 12;
export const COPY_CHOICES = [1, 2, 3, 4, 6, 8, 10, 12];
export const LAYOUTS = ["pages", "sheet", "wristband"];

export function wristSize(key) {
  return WRIST_SIZES[key] ? key : "standard";
}

export function wristStyle(key) {
  return WRIST_STYLES[key] ? key : "diagrams";
}

export function playsPerCard(size, style) {
  return PER_CARD[wristSize(size)][wristStyle(style)];
}

export function copyCount(n) {
  const v = Number(n);
  return COPY_CHOICES.includes(v) ? v : 1;
}

export function layoutOf(value) {
  return LAYOUTS.includes(value) ? value : "pages";
}

/** Split a list into groups of n (the last one may be short). */
export function chunk(list, n) {
  const out = [];
  const size = Math.max(1, Math.floor(n) || 1);
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/**
 * The plays that go on the sheet and the cards, numbered 1..n in playbook
 * order. `skip` holds the ids the coach left out.
 */
export function numberedPlays(plays, skip = []) {
  const out = new Set(skip);
  return (plays || []).filter((p) => !out.has(p.id)).map((p, i) => ({ n: i + 1, play: p }));
}

/** Ids from a saved "left out" list that still exist in the playbook. */
export function keepKnown(ids, plays) {
  const known = new Set((plays || []).map((p) => p.id));
  return (Array.isArray(ids) ? ids : []).filter((id) => known.has(id));
}
