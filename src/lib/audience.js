// Who opens a team's site: parents, or the players themselves.
//
// Owner directive, 2026-12-20. The coach's pages and emails said "parents"
// everywhere, including on adult teams, where the people opening the team site
// are the players. The team's age group is a free-text box, so this is a rule
// of thumb: when the age group plainly says the team is adults (adult,
// college, men's, women's, coed, masters, 30+, over 40 ...) the coach's side
// says "players". Anything else, including a blank age group, keeps "parents".
//
// A youth marker wins over an adult word, so "Coed 10U", "Women's Varsity" and
// "Boys 18U" stay "parents": saying "parents" to an adult team is a small
// miss, and saying "players" to the coach of nine-year-olds is a worse one.
//
// Pure: no server, database or React code. The team site itself never says
// "parent" to the people who open it; only the coach's side uses these words.

// 10U, U12, U-14, under 12, 3rd grade, 5th, K-2, high school, varsity, JV ...
const YOUTH = new RegExp(
  [
    "\\d\\s*u\\b", "\\bu\\s*-?\\s*\\d", "\\bunder\\s*-?\\s*\\d",
    "\\bgrades?\\b", "\\b\\d{1,2}(st|nd|rd|th)\\b", "\\bk\\s*-\\s*\\d",
    "\\bhigh\\s*school\\b", "\\bmiddle\\s*school\\b", "\\bjunior\\s*high\\b", "\\bjr\\.?\\s*high\\b",
    "\\belementary\\b", "\\bvarsity\\b", "\\bjv\\b", "\\bfreshm[ae]n\\b", "\\bsophomores?\\b",
    "\\byouth\\b", "\\bkids?\\b", "\\bboys?\\b", "\\bgirls?\\b", "\\bjuniors?\\b",
    "\\bpee\\s*-?wee\\b", "\\bmites?\\b", "\\bsquirts?\\b", "\\bbantams?\\b", "\\bmidgets?\\b", "\\batoms?\\b",
    "\\bt\\s*-?ball\\b", "\\btee\\s*-?ball\\b", "\\blittle\\s*league\\b",
  ].join("|"),
  "i"
);

// adult, men's, women's, coed, college, masters, semi-pro, rec league ...
const ADULT_WORD = /\b(adults?|men'?s?|women'?s?|co-?ed|college|collegiate|university|masters?|semi-?pro|rec\s*league|beer\s*league)\b/i;
// 18+, 30 +, over 40, 21 and up, 35 & over
const ADULT_AGE = /(^|[^\d])(1[89]|[2-9]\d)\s*(\+|(and|&)\s*(over|up|older)\b)|\bover\s*-?\s*(1[89]|[2-9]\d)\b/i;

/** True when the age group text plainly says the team is adults. */
export function isAdultAgeGroup(ageGroup) {
  const text = String(ageGroup ?? "").replace(/[\u2018\u2019]/g, "'").trim();
  if (!text) return false;
  if (YOUTH.test(text)) return false;
  return ADULT_WORD.test(text) || ADULT_AGE.test(text);
}

const PARENTS = Object.freeze({
  adult: false,
  one: "parent", aOne: "a parent", One: "Parent",
  many: "parents", Many: "Parents",
  yours: "your parents",
  andPlayers: "parents and players",
  families: "families",
});

const PLAYERS = Object.freeze({
  adult: true,
  one: "player", aOne: "a player", One: "Player",
  many: "players", Many: "Players",
  yours: "your players",
  andPlayers: "players",
  families: "players",
});

/** The words for a team, from `true`/`false` (adult or not). */
export function audienceWords(adult) {
  return adult ? PLAYERS : PARENTS;
}

/** The words for a team, from its age group text. */
export function audienceFor(ageGroup) {
  return audienceWords(isAdultAgeGroup(ageGroup));
}
