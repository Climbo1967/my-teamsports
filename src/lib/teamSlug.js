// Team addresses (/team/<slug>) are lowercase letters, digits and single
// hyphens. Links get mangled on the way to a parent: phones and document apps
// swap hyphens for typographic dashes, and a pasted link can drag a trailing
// period or bracket along. On 2026-12-04 a visitor opened a link to
// aspire-nw-13-2 with en dashes where two of the hyphens belong, typed the
// right passcode and was told it was wrong, because the address matched no team.
//
// cleanTeamSlug() turns what was typed into the address we would have issued.
// Pure and idempotent: cleanTeamSlug(cleanTeamSlug(x)) === cleanTeamSlug(x).

// Hyphen look-alikes: U+2010 to U+2015 (hyphen, non-breaking hyphen, figure
// dash, en dash, em dash, horizontal bar) and U+2212 (minus sign).
const DASHES = /[\u2010-\u2015\u2212]/g;
// Characters that take up no space: soft hyphen, zero-width space / joiners,
// word joiner, byte-order mark.
const INVISIBLE = /[\u00AD\u200B-\u200D\u2060\uFEFF]/g;

export function cleanTeamSlug(raw) {
  let s = String(raw ?? "");
  // The route parameter can arrive still percent-encoded.
  try {
    s = decodeURIComponent(s);
  } catch {
    // Not valid encoding: use it as typed.
  }
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(INVISIBLE, "")
    .replace(DASHES, "-")
    .trim()
    .replace(/-{2,}/g, "-")
    .replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
}

// True for the only shape a team address ever has.
export function isTeamSlug(s) {
  return typeof s === "string" && s.length <= 80 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
}
