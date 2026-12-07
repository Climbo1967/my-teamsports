// How a game reads on a schedule.
//
// Until 2026-12-07 a coach could not say whether a game was home or away, so
// they typed it into the Opponent box ("at Roxborough Charter") and parents
// read "vs at Roxborough Charter". Games now carry events.is_home:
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
