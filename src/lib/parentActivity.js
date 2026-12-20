// What parents did on a team's site in the last 7 days, and how to say it.
// Pure: no server or database code, so it can be tested on its own. Used by
// the coach's team overview ("This week") and by the trial-ending email.
//
// Owner directive, 2026-12-20: the coach is never told that parents are using
// the site (the view count was on the admin page only), and the one coach who
// paid did so right after watching his people show up. Tell the coach.
//
// The numbers come from public.team_parent_activity() (one team, for its
// coach) and from the per-team keys of coach_email_snapshot() (the daily
// email job):
//   views    parent views of the team site (coach previews are not counted)
//   rsvps    RSVPs sent or changed
//   replies  parent replies on the Team Board that the coach has not removed

const int = (v) => {
  const n = Math.floor(Number(v));
  return Number.isFinite(n) && n > 0 ? n : 0;
};

// Accepts the RPC's answer ({ views_7d, rsvps_7d, board_replies_7d }) or a
// snapshot team row ({ parent_views_7d, rsvps_7d, board_replies_7d }).
export function activityCounts(raw) {
  return {
    views: int(raw?.views_7d ?? raw?.parent_views_7d),
    rsvps: int(raw?.rsvps_7d),
    replies: int(raw?.board_replies_7d),
  };
}

export function hasActivity(counts) {
  return !!counts && (int(counts.views) > 0 || int(counts.rsvps) > 0 || int(counts.replies) > 0);
}

const num = (n) => n.toLocaleString("en-US");

// ["12 parent views", "3 RSVPs", "2 board replies"]; a zero is left out.
// `who` is the team's audience words (lib/audience.js): on an adult team the
// first part reads "12 player views". Left out, it says "parent".
export function activityParts(counts, who) {
  const views = int(counts?.views), rsvps = int(counts?.rsvps), replies = int(counts?.replies);
  const parts = [];
  if (views > 0) parts.push(`${num(views)} ${who?.one || "parent"} ${views === 1 ? "view" : "views"}`);
  if (rsvps > 0) parts.push(`${num(rsvps)} ${rsvps === 1 ? "RSVP" : "RSVPs"}`);
  if (replies > 0) parts.push(`${num(replies)} board ${replies === 1 ? "reply" : "replies"}`);
  return parts;
}

function joinClauses(list) {
  if (list.length <= 1) return list.join("");
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

// One sentence for an email, or "" when nothing happened.
// "In the last 7 days, parents opened the Hawks page 12 times, sent 3 RSVPs
// and posted 2 board replies." On an adult team (`who` from lib/audience.js)
// it says "players".
export function activitySentence(teamName, counts, who) {
  if (!hasActivity(counts)) return "";
  const views = int(counts.views), rsvps = int(counts.rsvps), replies = int(counts.replies);
  const name = String(teamName || "").trim();
  const page = name ? `the ${name} page` : "your team page";
  const clauses = [];
  if (views > 0) clauses.push(`opened ${page} ${views === 1 ? "once" : `${num(views)} times`}`);
  if (rsvps > 0) clauses.push(`sent ${num(rsvps)} ${rsvps === 1 ? "RSVP" : "RSVPs"}`);
  if (replies > 0) clauses.push(`posted ${num(replies)} board ${replies === 1 ? "reply" : "replies"}`);
  // With no view to carry the team's name, say whose page it was at the end.
  const where = views > 0 ? "" : ` on ${page}`;
  return `In the last 7 days, ${who?.many || "parents"} ${joinClauses(clauses)}${where}.`;
}
