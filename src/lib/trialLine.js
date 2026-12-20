// The one-line "free trial" strip on a coach's team pages.
//
// Owner directive, 2026-12-20. The only place the app said when the free trial
// ends was the Billing tab, so the lock card (or the email three days before)
// was often the first a coach heard of the price. The strip sits under the
// team name on every page of the team, from day 1:
//
//   more than 7 days left   quiet:  "Free trial: 23 days left. After that the
//                                    Season Pass is $15, one payment."
//   7 days or less          soon:   "Free trial ends Friday, December 25 (4
//                                    days left). Keep your coach tools for
//                                    $15, one payment."
//   the last day            soon:   "Free trial ends today. Keep your coach
//                                    tools for $15, one payment."
//
// From October 1 a pass also covers the whole next year (lib/pricing.js), and
// the strip says so, in the lock card's words.
//
// Shown only while a team is on an unpaid free trial: never for a team with a
// Season Pass, a league-covered team, or a team whose trial has run out (that
// team gets the lock card instead). Days are calendar days in Central time,
// the same as the trial emails, so the strip and the email agree.
//
// Pure: no server, database or React code.
import { fmtUsd, passOffer, priceFor, teamAccess } from "./pricing.js";
import { centralDay, formatDay } from "./coachEmailPlan.js";

export const TRIAL_SOON_DAYS = 7;

// team: { trial_ends_at, paid_through, league_id }; league: the optional
// team_league_info result the team layout already loads.
// Returns null, or { tone: "quiet" | "soon", daysLeft, text, cta }.
export function trialLine(team, now = new Date(), league = null) {
  if (!team || team.league_id) return null;
  const access = teamAccess(team, now, league);
  if (!access.trialActive || access.paid || access.leagueActive) return null;

  const daysLeft = Math.max(0, centralDay(team.trial_ends_at) - centralDay(now));
  const offer = passOffer(now);
  const price = fmtUsd(priceFor("season", offer.priceYear));
  const covers = offer.lateYear ? ` It covers the rest of ${offer.priceYear} and all of ${offer.passYear}.` : "";

  if (daysLeft > TRIAL_SOON_DAYS) {
    return {
      tone: "quiet",
      daysLeft,
      text: `Free trial: ${daysLeft} days left. After that the Season Pass is ${price}, one payment.${covers}`,
      cta: "See the Season Pass",
    };
  }
  const when = daysLeft === 0
    ? "today"
    : `${formatDay(team.trial_ends_at)} (${daysLeft} ${daysLeft === 1 ? "day" : "days"} left)`;
  return {
    tone: "soon",
    daysLeft,
    text: `Free trial ends ${when}. Keep your coach tools for ${price}, one payment.${covers}`,
    cta: "Get the Season Pass",
  };
}
