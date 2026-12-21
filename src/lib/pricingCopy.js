import { passOffer, priceFor, fmtUsd } from "./pricing";

/**
 * Marketing copy for the current season's price, derived from lib/pricing.js
 * so the public pages roll to the new year on January 1 by themselves (bug
 * sweep 2026-10-03, #23: the pricing page, FAQ, homepage and sport pages
 * hard-coded "$15 / 2026 season"). One plain price since 2026-12-20: no
 * "half off" and no higher "regular" price anywhere.
 *
 * The pages that use this are statically rendered, so each one also sets
 * `export const revalidate = 3600` (Next needs the literal) to re-render
 * hourly; otherwise the copy would freeze at build time.
 *
 * Returns the price year and the strings the pages share:
 *   year, nextYear   the year whose price applies, and the one after
 *   season, ai       this year's prices, formatted ("$15", "$20")
 *   lateYear         true from October 1 (a pass also covers next year)
 *   seasonLabel      "2026 season"
 *
 * What a pass covers, said the way the date makes true. From October 1 a pass
 * bought now runs through December 31 of NEXT year, so "for the 2026 season"
 * undersells it badly (on 2026-12-21 the homepage read "$15 for the 2026
 * season" with ten days of 2026 left). From October 1 these say next year:
 *   coverLabel       "for the 2026 season"        | "through the 2027 season"
 *   wholeLabel       "for the whole 2026 season"  | "through the whole 2027 season"
 *   cardLabel        "2026 season"                | "through 2027"
 *   badge            "$15 for the 2026 season"    | "$15 through the 2027 season"
 *   planSentence     "the Coach Plan is $15 for the 2026 season"
 *                    | "the Coach Plan is $15, and a pass bought now covers
 *                       the rest of 2026 and all of 2027"
 *   coverYear        the last year a pass bought today covers
 */
export function pricingCopy(now = new Date()) {
  const offer = passOffer(now);
  const year = offer.priceYear;
  const nextYear = year + 1;
  const seasonCents = priceFor("season", year);
  const aiCents = priceFor("ai", year);
  const season = fmtUsd(seasonCents);
  const ai = fmtUsd(aiCents);
  const seasonLabel = `${year} season`;
  const late = offer.lateYear;
  const coverYear = offer.passYear;
  const coverLabel = late ? `through the ${coverYear} season` : `for the ${seasonLabel}`;
  const wholeLabel = late ? `through the whole ${coverYear} season` : `for the whole ${seasonLabel}`;
  const cardLabel = late ? `through ${coverYear}` : seasonLabel;
  const badge = `${season} ${coverLabel}`;
  const restAndNext = `the rest of ${year} and all of ${nextYear}`;
  const planSentence = late
    ? `the Coach Plan is ${season}, and a pass bought now covers ${restAndNext}`
    : `the Coach Plan is ${season} for the ${seasonLabel}`;
  return {
    year,
    nextYear,
    passYear: offer.passYear,
    lateYear: offer.lateYear,
    season,
    ai,
    seasonLabel,
    coverYear,
    coverLabel,
    wholeLabel,
    cardLabel,
    planSentence,
    badge,
  };
}
