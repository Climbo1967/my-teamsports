// Where the installed app opens.
//
// Owner directive, 2026-12-21. The home-screen app opened on the marketing
// homepage for everyone: a coach had to find Login, and a parent who added
// their team's site to the home screen (iPhones need that for game alerts)
// landed on a sales page instead of their team. The app now opens on /start,
// which sends each person on:
//
//   signed-in coach                           -> their dashboard
//   coach's device, signed out                -> coach login
//   a team site was opened on this device     -> that team's site
//   several team sites                        -> a short list to pick from
//   nothing known                             -> coach login
//
// It reads cookie NAMES only, never their values:
//   sb-…-auth-token        a coach session (the dashboard checks it properly)
//   mts_coach              set once a coach has used the dashboard here
//   team_access_<slug>     set when a team site was opened with its passcode
//
// `asParent` is the "Parent or player?" link on the login page: it skips the
// coach rules, so a coach who is also a parent can still reach a team site.
//
// Pure: no server, database or React code.
import { isTeamSlug } from "./teamSlug.js";

const AUTH_COOKIE = /^sb-.*-auth-token/;
const TEAM_COOKIE = "team_access_";
export const COACH_DEVICE_COOKIE = "mts_coach";
export const MAX_TEAM_CHOICES = 6;

/** The team addresses this device has opened, oldest cookie first, no repeats. */
export function teamSlugs(cookieNames) {
  const seen = new Set();
  for (const name of cookieNames || []) {
    if (typeof name !== "string" || !name.startsWith(TEAM_COOKIE)) continue;
    const slug = name.slice(TEAM_COOKIE.length);
    if (isTeamSlug(slug)) seen.add(slug);
  }
  return [...seen];
}

/**
 * Returns one of:
 *   { kind: "dashboard" } | { kind: "login" } | { kind: "team", slug }
 *   | { kind: "choose", slugs } | { kind: "none" }
 * "none" only happens with asParent: no team is known on this device.
 */
export function startDestination(cookieNames, { asParent = false } = {}) {
  const names = (cookieNames || []).filter((n) => typeof n === "string");
  if (!asParent) {
    if (names.some((n) => AUTH_COOKIE.test(n))) return { kind: "dashboard" };
    if (names.includes(COACH_DEVICE_COOKIE)) return { kind: "login" };
  }
  const slugs = teamSlugs(names);
  if (slugs.length === 1) return { kind: "team", slug: slugs[0] };
  if (slugs.length > 1) return { kind: "choose", slugs: slugs.slice(0, MAX_TEAM_CHOICES) };
  return asParent ? { kind: "none" } : { kind: "login" };
}

/** "downtown-dragons-16u" -> "Downtown Dragons 16U": a label when the name can't be read. */
export function slugLabel(slug) {
  return String(slug || "")
    .split("-")
    .filter(Boolean)
    .map((w) => (/\d/.test(w) ? w.toUpperCase() : w.charAt(0).toUpperCase() + w.slice(1)))
    .join(" ");
}
