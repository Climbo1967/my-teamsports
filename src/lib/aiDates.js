// Dates in the data the AI Coach reads.
//
// The AI routes run on the server, whose clock is UTC. Formatting an event's
// date there moved every evening event to the next day: a Monday 7:30 PM
// Eastern game reached the AI as "Dec 1" instead of "Nov 30". The coach's
// browser now sends its time zone with each request and the routes format
// with it. Central time is used when the zone is missing or not a real one.

export const FALLBACK_TZ = "America/Chicago";

// The zone to format with: the one sent, if the runtime knows it.
export function safeTimeZone(tz) {
  if (typeof tz !== "string" || tz.length === 0 || tz.length > 64) return FALLBACK_TZ;
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return tz;
  } catch {
    return FALLBACK_TZ;
  }
}

// An event's calendar day as the coach sees it, e.g. "Nov 30".
export function eventDay(iso, tz, options = { month: "short", day: "numeric" }) {
  return new Date(iso).toLocaleDateString("en-US", { ...options, timeZone: safeTimeZone(tz) });
}

// Browser side: the time zone to send along. Null when it can't be read.
export function browserTimeZone() {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || null;
  } catch {
    return null;
  }
}
