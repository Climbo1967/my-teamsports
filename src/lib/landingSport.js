// Which sport, if any, the page a coach first landed on is about.
//
// Sign-up records the first page a visitor saw (profiles.signup_landing_path).
// The new-team form uses this to start on that sport, so a coach who came in
// on the softball page is not handed a form set to Baseball.
//
// Only /sports/<slug> and /blog/<slug> pages count, and only when the slug
// names exactly one sport ("softball-team-website", "how-to-coach-youth-soccer").
// A slug that names none, or two different sports, gives null and the form
// keeps its usual default. Values are the ones in SPORTS (lib/constants.js).

// "flag-football" is listed before "football" and its words are removed once
// matched, so a flag football page is not also counted as a football page.
const SPORT_WORDS = [
  ["flag-football", "flag_football"],
  ["softball", "softball"],
  ["baseball", "baseball"],
  ["basketball", "basketball"],
  ["football", "football"],
  ["soccer", "soccer"],
  ["volleyball", "volleyball"],
  ["hockey", "hockey"],
];

export function sportFromLandingPath(path) {
  const m = /^\/(?:sports|blog)\/([a-z0-9-]+)\/?(?:[?#].*)?$/i.exec(String(path || "").trim());
  if (!m) return null;
  let slug = `-${m[1].toLowerCase()}-`;
  const found = [];
  for (const [word, value] of SPORT_WORDS) {
    const token = `-${word}-`;
    if (slug.includes(token)) {
      found.push(value);
      slug = slug.split(token).join("--");
    }
  }
  return found.length === 1 ? found[0] : null;
}
