// Basketball shot chart: where each shot was taken, whether it went in, who
// took it and in which quarter, and what that adds up to.
//
// Why it exists: the printable shot chart brings coaches in from search and
// the app had no shot chart at all until 2026-12-31. This is the same chart
// as the printable (circle for a make, X for a miss, the same 12 zones with
// makes, attempts and percent), filled in by tapping the court on a phone.
//
// The court is a high-school half court measured in feet, basket at the top:
//   x: 0 (left sideline as drawn) to 50, y: 0 (baseline) to 42 (half court).
// A shot is { id, x, y, made, player, period }:
//   player is a roster player's id or null; period is 1-4, or 5 for overtime.
// Everything here is plain arithmetic on that list, so the editor, the season
// view and the print page all show the same numbers.

export const COURT = {
  width: 50, depth: 42,
  hoopX: 25, hoopY: 5.25,
  laneHalf: 6, laneDepth: 19,       // the lane is 12 ft wide and ends at the free-throw line
  rim: 4,                           // "at the rim" is inside 4 ft, as on the printable
  arc: 19.75,                       // high-school three-point line
  baselineAngle: 32, wingAngle: 72, // the dotted dividers on the printable, in degrees from the baseline
};

export const MAX_SHOTS = 400;
export const PERIODS = [1, 2, 3, 4, 5];
export const periodLabel = (p) => (Number(p) === 5 ? "OT" : `Q${Number(p)}`);

// Numbered and named exactly as on the printable zone chart.
export const ZONES = [
  { n: 1, name: "At the rim (inside 4 ft)", group: "paint", at: [25, 7.2] },
  { n: 2, name: "Paint (rest of the lane)", group: "paint", at: [25, 15.8] },
  { n: 3, name: "Left baseline mid-range", group: "mid", at: [11.5, 6.4] },
  { n: 4, name: "Right baseline mid-range", group: "mid", at: [38.5, 6.4] },
  { n: 5, name: "Left wing mid-range", group: "mid", at: [13.4, 16.2] },
  { n: 6, name: "Right wing mid-range", group: "mid", at: [36.6, 16.2] },
  { n: 7, name: "Top of key mid-range", group: "mid", at: [25, 22.3] },
  { n: 8, name: "Left corner 3", group: "three", at: [2.7, 9.5] },
  { n: 9, name: "Right corner 3", group: "three", at: [47.3, 9.5] },
  { n: 10, name: "Left wing 3", group: "three", at: [6.6, 26] },
  { n: 11, name: "Right wing 3", group: "three", at: [43.4, 26] },
  { n: 12, name: "Top of key 3", group: "three", at: [25, 32.5] },
];
export const GROUPS = [
  { key: "paint", label: "Paint", zones: "zones 1-2" },
  { key: "mid", label: "Mid-range", zones: "zones 3-7" },
  { key: "three", label: "Threes", zones: "zones 8-12" },
];
const ZONE_BY_N = new Map(ZONES.map((z) => [z.n, z]));
export const zoneInfo = (n) => ZONE_BY_N.get(n) || null;

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const round1 = (v) => Math.round(v * 10) / 10;

// Which of the 12 zones a spot on the court is in.
export function zoneOf(x, y) {
  const dx = x - COURT.hoopX;
  const dy = y - COURT.hoopY;
  const d = Math.hypot(dx, dy);
  // Beside or behind the basket the three-point line runs straight to the baseline.
  const three = dy <= 0 ? Math.abs(dx) > COURT.arc : d > COURT.arc;
  if (!three) {
    if (d <= COURT.rim) return 1;
    if (Math.abs(dx) <= COURT.laneHalf && y <= COURT.laneDepth) return 2;
  }
  const angle = (Math.atan2(Math.max(dy, 0), Math.abs(dx)) * 180) / Math.PI; // 0 = along the baseline, 90 = straight out
  const left = dx < 0;
  if (angle < COURT.baselineAngle) return three ? (left ? 8 : 9) : (left ? 3 : 4);
  if (angle < COURT.wingAngle) return three ? (left ? 10 : 11) : (left ? 5 : 6);
  return three ? 12 : 7;
}

export const isThree = (zone) => zone >= 8;

export function newShotId() {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

// A saved list made safe to use: only real shots, inside the court, one per id.
export function cleanShots(raw) {
  if (!Array.isArray(raw)) return [];
  const out = [];
  const seen = new Set();
  for (const s of raw) {
    if (!s || typeof s !== "object") continue;
    const x = Number(s.x);
    const y = Number(s.y);
    if (!Number.isFinite(x) || !Number.isFinite(y)) continue;
    let id = typeof s.id === "string" && s.id.length > 0 && s.id.length <= 40 ? s.id : newShotId();
    while (seen.has(id)) id = newShotId();
    seen.add(id);
    const period = PERIODS.includes(Number(s.period)) ? Number(s.period) : 1;
    out.push({
      id,
      x: round1(clamp(x, 0, COURT.width)),
      y: round1(clamp(y, 0, COURT.depth)),
      made: s.made === true,
      player: typeof s.player === "string" && s.player.length > 0 && s.player.length <= 40 ? s.player : null,
      period,
    });
    if (out.length >= MAX_SHOTS) break;
  }
  return out;
}

export function addShot(shots, { x, y, made, player = null, period = 1 }) {
  if (shots.length >= MAX_SHOTS) return shots;
  return cleanShots([...shots, { id: newShotId(), x, y, made: made === true, player, period }]);
}

export const removeShot = (shots, id) => shots.filter((s) => s.id !== id);
export const updateShot = (shots, id, patch) => cleanShots(shots.map((s) => (s.id === id ? { ...s, ...patch, id: s.id } : s)));

// period: 0 or missing = every quarter. player: "" or missing = everyone;
// "none" = shots with no shooter marked.
export function filterShots(shots, { period = 0, player = "" } = {}) {
  return shots.filter((s) => (!period || s.period === Number(period))
    && (!player || (player === "none" ? !s.player : s.player === player)));
}

const pct = (made, att) => (att > 0 ? Math.round((made / att) * 100) : null);
export const pctText = (made, att) => (att > 0 ? `${pct(made, att)}%` : "–");

// Everything the page shows about a list of shots.
export function tally(shots) {
  const zones = new Map(ZONES.map((z) => [z.n, { n: z.n, att: 0, made: 0 }]));
  const groups = { paint: { att: 0, made: 0 }, mid: { att: 0, made: 0 }, three: { att: 0, made: 0 } };
  let att = 0;
  let made = 0;
  let points = 0;
  for (const s of shots) {
    const n = zoneOf(s.x, s.y);
    const z = zones.get(n);
    const g = groups[ZONE_BY_N.get(n).group];
    att += 1; z.att += 1; g.att += 1;
    if (s.made) { made += 1; z.made += 1; g.made += 1; points += isThree(n) ? 3 : 2; }
  }
  return { att, made, pct: pct(made, att), points, zones, groups };
}

const jersey = (p) => (p && p.jersey_number !== null && p.jersey_number !== undefined && String(p.jersey_number).trim() !== "" ? String(p.jersey_number).trim() : "");
// What goes beside a mark on the court: the shooter's number.
export function shotLabel(shot, playersById) {
  if (!shot.player) return "";
  return jersey(playersById.get(shot.player));
}
export function shooterName(p) {
  if (!p) return "Former player";
  const j = jersey(p);
  return j ? `#${j} ${p.name}` : p.name;
}
// A chip for picking the shooter: the number when there is one, else the first name.
export function shooterChip(p) {
  const j = jersey(p);
  return j ? `#${j}` : String(p.name || "").trim().split(/\s+/)[0] || "?";
}

// One row per shooter, most attempts first; shots with no shooter last.
export function byPlayer(shots, players) {
  const byId = new Map((players || []).map((p) => [p.id, p]));
  const rows = new Map();
  for (const s of shots) {
    const key = s.player || "";
    if (!rows.has(key)) rows.set(key, { id: key, label: key ? shooterName(byId.get(key)) : "No shooter marked", att: 0, made: 0, threeAtt: 0, threeMade: 0, points: 0 });
    const r = rows.get(key);
    const three = isThree(zoneOf(s.x, s.y));
    r.att += 1;
    if (three) r.threeAtt += 1;
    if (s.made) { r.made += 1; if (three) r.threeMade += 1; r.points += three ? 3 : 2; }
  }
  return [...rows.values()].sort((a, b) => (a.id === "" ? 1 : 0) - (b.id === "" ? 1 : 0) || b.att - a.att || b.made - a.made || a.label.localeCompare(b.label));
}

export function byPeriod(shots) {
  return PERIODS.map((p) => {
    const list = shots.filter((s) => s.period === p);
    return { period: p, att: list.length, made: list.filter((s) => s.made).length };
  }).filter((r) => r.period <= 4 || r.att > 0);
}

export function chartSummary(shots) {
  const t = tally(cleanShots(shots));
  if (t.att === 0) return "No shots yet";
  return `${t.att} shot${t.att === 1 ? "" : "s"} · ${t.made} made (${t.pct}%)`;
}

// Up to three plain sentences about shot selection, in the printable's terms.
// Only what the numbers say; nothing is guessed about why.
export function readout(t) {
  if (t.att < 8) return ["Chart a few more shots and the read on where your points come from shows up here."];
  const { paint, mid, three } = t.groups;
  const lines = [];
  const share = (g) => Math.round((g.att / t.att) * 100);
  if (mid.att >= paint.att && mid.att >= three.att) {
    lines.push(`Most of your shots are mid-range twos: ${mid.att} of ${t.att}, ${mid.made} made. That is the lowest-value shot on the floor; the fix is sets that get the ball to the paint and the corners.`);
  } else if (paint.att >= three.att) {
    lines.push(`Most of your shots came in the paint: ${paint.att} of ${t.att} (${share(paint)}%), ${paint.made} made. That is where a youth team scores.`);
  } else {
    lines.push(`Most of your shots were threes: ${three.att} of ${t.att} (${share(three)}%), ${three.made} made.`);
  }
  if (paint.att >= 6 && paint.made / paint.att < 0.4) {
    lines.push(`You got to the paint but made ${paint.made} of ${paint.att} there. That points at finishing, not shot selection.`);
  }
  const corners = t.zones.get(8).att + t.zones.get(9).att;
  if (t.att >= 15 && corners === 0) {
    lines.push("No shots from either corner three. The offense is not getting the ball there.");
  }
  return lines.slice(0, 3);
}

// Today's date where the coach is, as YYYY-MM-DD.
export function localDay(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
export function dayLabel(ymd) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(String(ymd || ""))) return "";
  return new Date(`${ymd}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}
export const cleanTitle = (t) => String(t || "").replace(/\s+/g, " ").trim().slice(0, 80);
