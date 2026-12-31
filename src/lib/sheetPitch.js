// The short sign-up line shown right under a post's "Download PDF" button.
//
// Why it exists: printable posts bring most of the site's visitors, and the
// only sign-up box was at the very bottom of the article. A coach who came for
// the sheet clicks Download at the top and leaves without ever seeing it. This
// line sits where that coach already is, and says what the app does about the
// job the sheet is for. The words depend on the kind of sheet (worked out from
// the post's slug) and the sport (the post's tag).
//
// Every claim here is something the app does for every sport: roster, schedule
// with RSVPs, live score, stats entered once with totals worked out, the
// Coach's Playbook (draw, save, print), a scouting report per opponent (the
// Scouting tab), a depth chart and a rotation plan (the Depth Chart tab), and the AI assistant coach (the Coach
// add-on) writing practice plans and game plans. Keep it that
// way: do not promise a feature that only one sport has. The one exception is
// the shot chart line, which only ever shows on the basketball shot chart
// post, and the shot chart is a basketball feature.

const SPORTS = new Set(["Soccer", "Basketball", "Flag Football", "Football", "Baseball", "Softball", "Volleyball", "Hockey"]);

// First match wins, so the more specific words come first.
const KINDS = [
  ["tryout", /tryout/],
  ["practice", /practice-(plan|script)|drills/],
  ["shot", /shot-chart/],
  ["stats", /stat-sheet|score-sheet/],
  ["scout", /scouting-report/],
  ["plan", /game-plan/],
  ["plays", /wristband|play-sheet/],
  ["depth", /depth-chart/],
  ["rotation", /rotation-chart|substitution-rotation/],
  ["lineup", /lineup|depth-chart|rotation|roster|line-chart|shift-chart|formation|substitution|positions/],
];

export function sheetKind(slug) {
  const s = String(slug || "");
  for (const [kind, re] of KINDS) if (re.test(s)) return kind;
  return "team";
}

export function sheetPitch(slug, tag) {
  const team = SPORTS.has(tag) ? `${/^[AEIOU]/.test(tag) ? "an" : "a"} ${tag.toLowerCase()} team` : "a youth sports team";
  switch (sheetKind(slug)) {
    case "tryout":
      return {
        lead: "Roster picked?",
        text: "Paste the names in once and the team has its own site: schedule with RSVPs, live scores and photos, all behind one link for parents.",
      };
    case "practice":
      return {
        lead: "Want next week's plan written for you?",
        text: "The AI assistant coach (the Coach add-on) turns your own games into a practice plan, on the same team site as your roster and schedule.",
      };
    case "stats":
      return {
        lead: "Rather not add it up by hand?",
        text: "Keep score on your phone, enter the stats once, and the season totals add themselves up on your team's own site. Parents follow along with one link.",
      };
    case "shot":
      return {
        lead: "Rather tap it than tally it?",
        text: "The same shot chart is in the app: tap the court for each shot, made or missed, and the 12 zones add themselves up by quarter and by player. Every game adds to a season chart, and it prints on one page.",
      };
    case "scout":
      return {
        lead: "Rather fill it in on your phone?",
        text: "The same scouting report is in the app: one per opponent, saved with your team for the rematch and printed on one page. The AI assistant coach (the Coach add-on) turns it into a game plan.",
      };
    case "plays":
      return {
        lead: "Draw it once, print it every week.",
        text: "The Coach's Playbook is a dry-erase board on your phone: draw your plays, save them, and print them as a numbered play sheet or as wristband cards cut to size. Players open them on your team's own site.",
      };
    case "depth":
      return {
        lead: "Tired of rewriting this every week?",
        text: "The same depth chart is in the app: pick players from your roster for each position, three deep, change it in a tap and print it on one page. Your other coaches always see the current one.",
      };
    case "rotation":
      return {
        lead: "Rather not do the math every week?",
        text: "The same rotation plan is in the app: tap who plays each part of the game, and every player's total adds itself up. One tap fills in a fair plan from your roster, and it prints on one page.",
      };
    case "lineup":
      return {
        lead: "Tired of rewriting this every week?",
        text: "Put the roster and schedule on your team's own site: always current, parents RSVP there, and everyone opens the same link.",
      };
    default:
      return {
        lead: `Coaching ${team} this season?`,
        text: "Give it a home: roster, schedule with RSVPs and a live score on one site parents open with a link. No app to install.",
      };
  }
}
