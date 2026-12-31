// Sign-ups today and in the last 7 days, for the small line under the
// "Coaches" tile on the admin page.
//
// Counted from the coach list the page already has (no extra query):
// - only people who have an account (an invited coach who has not signed up
//   is not a sign-up), by the time the account was made;
// - "today" is the Central-time day, and "7 days" is the last 7 days to the
//   minute: the same two windows as the "Coaches active today" tile, so a
//   coach who signed up today is in both tiles' numbers;
// - the owner's own and test accounts are left out, the same accounts the
//   "Coaches active today" tile leaves out (`activity.coaches[email].own`).
//   When that list is not available nobody can be told apart, so everyone
//   with an account is counted.
// Returns null when there is no coach list to count.

const CENTRAL = "America/Chicago";
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

const centralDay = (d) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: CENTRAL, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);

export function signupCounts(coaches, activity = null, now = new Date()) {
  if (!Array.isArray(coaches)) return null;
  const own = (email) => activity?.coaches?.[String(email || "").toLowerCase()]?.own === true;
  const today = centralDay(now);
  const nowMs = now.getTime();
  let t = 0;
  let w = 0;
  for (const c of coaches) {
    if (!c || !c.signed_up || !c.joined_at || own(c.email)) continue;
    const at = new Date(c.joined_at);
    const ms = at.getTime();
    if (Number.isNaN(ms) || ms > nowMs) continue;
    if (nowMs - ms <= WEEK_MS) w += 1;
    if (centralDay(at) === today) t += 1;
  }
  return { today: t, d7: w };
}
