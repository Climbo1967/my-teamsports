// Depth chart: for each position, who starts and who backs them up.
//
// PURE (no server or browser imports): the Depth Chart tab, its print sheet
// and a test all use it.
//
// A team has one chart (one row in depth_charts). Its `data` is:
//   { v: 1, units: [ { key, positions: [ { id, label, players: [id|null x3] } ] } ] }
// Units come from the sport (football has offense, defense and special teams;
// most sports have one). Positions start from the sport's standard set and the
// coach can rename, add and remove them: youth teams play 6-, 8- and 11-player
// football, 7v7 and 9v9 soccer, and so on. Players are roster ids.

export const DEPTH = 3;            // strings per position
export const MAX_POSITIONS = 30;   // per unit
const LABEL_MAX = 16;

const one = (positions, name = "Positions") => ({ cols: ["Starter", "2nd", "3rd"], units: [{ key: "lineup", name, positions }] });

const TEMPLATES = {
  football: {
    cols: ["1st", "2nd", "3rd"],
    units: [
      { key: "offense", name: "Offense", positions: ["QB", "RB", "FB", "WR", "WR", "TE", "LT", "LG", "C", "RG", "RT"] },
      { key: "defense", name: "Defense", positions: ["DE", "DT", "DT", "DE", "OLB", "MLB", "OLB", "CB", "CB", "SS", "FS"] },
      { key: "special", name: "Special teams", positions: ["K", "P", "LS", "H", "KR", "PR"] },
    ],
  },
  flag_football: {
    cols: ["1st", "2nd", "3rd"],
    units: [
      { key: "offense", name: "Offense", positions: ["QB", "C", "WR", "WR", "RB"] },
      { key: "defense", name: "Defense", positions: ["Rusher", "CB", "CB", "LB", "S"] },
    ],
  },
  basketball: one(["PG", "SG", "SF", "PF", "C"]),
  soccer: one(["GK", "LB", "CB", "CB", "RB", "LM", "CM", "CM", "RM", "ST", "ST"]),
  volleyball: one(["S", "OH", "OH", "MB", "MB", "OPP", "L", "DS"]),
  baseball: one(["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF", "DH"]),
  softball: one(["P", "C", "1B", "2B", "3B", "SS", "LF", "CF", "RF", "DP"]),
  hockey: {
    cols: ["Line 1", "Line 2", "Line 3"],
    units: [
      { key: "forwards", name: "Forwards", positions: ["LW", "C", "RW"] },
      { key: "defense", name: "Defense", positions: ["LD", "RD"] },
      { key: "goalies", name: "Goalies", positions: ["G"] },
    ],
  },
};
const GENERAL = one([]);

/** The sport's standard units, positions and column names. */
export function templateFor(sport) {
  return TEMPLATES[sport] || GENERAL;
}

const emptyRow = () => Array.from({ length: DEPTH }, () => null);

function standardPositions(unit) {
  return unit.positions.map((label, i) => ({ id: `${unit.key}-${i}`, label, players: emptyRow() }));
}

/** A chart with the sport's standard positions and nobody in them. */
export function blankChart(sport) {
  return { v: 1, units: templateFor(sport).units.map((u) => ({ key: u.key, positions: standardPositions(u) })) };
}

/**
 * What gets saved and shown: the sport's units in order, each position with a
 * label and exactly three slots. Safe on anything (an empty row, junk, a chart
 * saved before the team changed sport). With `rosterIds`, a player who is no
 * longer on the roster is taken off the chart.
 */
export function cleanChart(raw, sport, rosterIds = null) {
  const tpl = templateFor(sport);
  const known = rosterIds ? new Set(rosterIds) : null;
  const saved = new Map((Array.isArray(raw?.units) ? raw.units : []).filter((u) => u && typeof u.key === "string").map((u) => [u.key, u]));
  const units = tpl.units.map((u) => {
    const mine = saved.get(u.key);
    if (!mine || !Array.isArray(mine.positions)) return { key: u.key, positions: standardPositions(u) };
    const seenIds = new Set();
    const positions = [];
    for (const p of mine.positions) {
      if (positions.length >= MAX_POSITIONS) break;
      if (!p || typeof p !== "object") continue;
      let id = typeof p.id === "string" && p.id ? p.id.slice(0, 40) : `p${positions.length}`;
      while (seenIds.has(id)) id = `${id}x`;
      seenIds.add(id);
      const label = (typeof p.label === "string" ? p.label : "").trim().slice(0, LABEL_MAX);
      const used = new Set();
      const players = emptyRow().map((_, i) => {
        const v = Array.isArray(p.players) ? p.players[i] : null;
        if (typeof v !== "string" || !v || used.has(v) || (known && !known.has(v))) return null;
        used.add(v);
        return v;
      });
      positions.push({ id, label, players });
    }
    return { key: u.key, positions };
  });
  return { v: 1, units };
}

/** Every player id that is somewhere in a unit (or on the whole chart). */
export function placedIds(chart, unitKey = null) {
  const out = new Set();
  for (const u of chart?.units || []) {
    if (unitKey && u.key !== unitKey) continue;
    for (const p of u.positions || []) for (const id of p.players || []) if (id) out.add(id);
  }
  return out;
}

/** Roster players who have no spot in this unit, in roster order. */
export function notPlaced(chart, unitKey, players) {
  const placed = placedIds(chart, unitKey);
  return (players || []).filter((p) => !placed.has(p.id));
}

/** True when nobody is on the chart and the positions are the standard ones. */
export function isUntouched(chart, sport) {
  return JSON.stringify(cleanChart(chart, sport)) === JSON.stringify(blankChart(sport));
}

/** "#12 Sam Lee" for the pickers and the print sheet. */
export function playerLabel(p) {
  if (!p) return "";
  return `${p.jersey_number ? `#${p.jersey_number} ` : ""}${p.name || ""}`.trim();
}

export function unitName(sport, key) {
  return templateFor(sport).units.find((u) => u.key === key)?.name || "Positions";
}

/** A new id for a position the coach adds. */
export function newPositionId() {
  return `c${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
}
