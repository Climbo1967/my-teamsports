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
 *   badge            "$15 for the 2026 season"
 *   seasonLabel      "2026 season"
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
  const badge = `${season} for the ${seasonLabel}`;
  return {
    year,
    nextYear,
    passYear: offer.passYear,
    lateYear: offer.lateYear,
    season,
    ai,
    seasonLabel,
    badge,
  };
}
