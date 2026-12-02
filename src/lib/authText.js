// Small text helpers shared by the sign-up, log-in and reset-password pages.

// Shown under every "choose a password" field. The form's own rule is length;
// the auth service also refuses passwords that appear in lists of leaked
// passwords, which the old hint ("At least 6 characters") never mentioned.
export const PASSWORD_HINT =
  "At least 6 characters. Very common passwords (like 123456 or password1) are not accepted.";

// Turns the auth service's wording into something a coach can act on. Anything
// we don't recognise is passed through unchanged.
export function friendlyAuthError(message) {
  const text = String(message || "");
  if (/known to be weak|easy to guess|pwned|compromised/i.test(text)) {
    return "That password is too common, so it can't be used. Pick one that is longer or less ordinary: three unrelated words works well.";
  }
  return text;
}

// Where to send a coach after logging in. Only pages inside the dashboard are
// allowed, so a crafted ?next= can never send someone to another site.
// Returns a path (with its query string) or null.
export function safeDashboardNext(value) {
  if (!value || typeof value !== "string") return null;
  if (!value.startsWith("/dashboard") || /[\\\u0000-\u001f]/.test(value) || value.includes("//")) return null;
  try {
    const url = new URL(value, "https://my-teamsports.com");
    if (url.origin !== "https://my-teamsports.com") return null;
    if (url.pathname !== "/dashboard" && !url.pathname.startsWith("/dashboard/")) return null;
    return url.pathname + url.search;
  } catch {
    return null;
  }
}
