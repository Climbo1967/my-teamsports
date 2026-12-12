// How a game reads on a schedule.
//
// Until 2026-12-07 a coach could not say whether a game was home or away, so
// they typed it into the Opponent box ("at Tigers") and parents read
// "vs at Tigers". Games now carry events.is_home:
//   true  -> home
//   false -> away
//   null  -> the coach did not say (every game entered before this)
// League games have always had it set by the league schedule.

// "vs Tigers" at home or when not said, "at Tigers" away. Null with no opponent.
export function opponentLabel(event) {
  if (!event?.opponent) return null;
  return `${event.is_home === false ? "at" : "vs"} ${event.opponent}`;
}

// "Home" / "Away" for a game where the coach said which, otherwise null.
export function homeAwayTag(event) {
  if (!event || event.event_type !== "game") return null;
  if (event.is_home === true) return "Home";
  if (event.is_home === false) return "Away";
  return null;
}

// ---- Tournaments and other multi-day events ----
//
// A tournament is its own event type (since 2026-12-12; before that coaches
// entered them as "Other" with one start time). events.ends_on is its LAST day
// as a plain date ("2027-01-17"), set only when it runs past its first day.
// A plain date has no time zone: the day the coach picked is the day everyone
// reads, wherever they are.

function parseDay(day) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(day || ""));
  return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : null;
}

// "Sun, Jan 17" for a plain date; null when it is not one.
export function plainDayLabel(day, options = { weekday: "short", month: "short", day: "numeric" }) {
  const p = parseDay(day);
  if (!p) return null;
  return new Date(Date.UTC(p[0], p[1] - 1, p[2], 12)).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
}

// "through Sun, Jan 17" for an event with a last day, otherwise "".
export function throughLabel(event, options) {
  const label = event?.ends_on ? plainDayLabel(event.ends_on, options) : null;
  return label ? `through ${label}` : "";
}

// The moment an event stops counting as upcoming, in ms. For most events that
// is its start. A multi-day event stays upcoming through its last day: until
// noon UTC on the day after, which is early morning everywhere in the US. It
// is one fixed instant, so the server and every browser split upcoming from
// past the same way.
export function eventEndMs(event) {
  const start = new Date(event?.starts_at).getTime();
  const p = parseDay(event?.ends_on);
  return p ? Math.max(start, Date.UTC(p[0], p[1] - 1, p[2] + 1, 12)) : start;
}

// What to call an event that has no opponent and no title of its own.
export function eventTypeName(type, other = "Team Event") {
  if (type === "practice") return "Practice";
  if (type === "game") return "Game";
  if (type === "tournament") return "Tournament";
  return other;
}

// One line for the AI Coach's schedule: `tournament "Spring Classic" (through Jan 17)`.
export function tournamentLine(event) {
  const name = event?.title ? ` "${String(event.title).slice(0, 80)}"` : "";
  const through = throughLabel(event, { month: "short", day: "numeric" });
  return `tournament${name}${through ? ` (${through})` : ""}`;
}
