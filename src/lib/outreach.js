// Outreach proposals: the rules, with no server or database code in here so
// they can be tested on their own.
//
// Owner directive, 2026-12-12: the owner's assistant may DRAFT a win-back
// email to a coach, but it must go out through this app (unsubscribe link,
// sent log), and only when the owner presses Send. The assistant holds a
// monitor token with the "outreach" scope and can do exactly one thing with
// it: add a draft to the review queue (POST /api/monitor/outreach). It cannot
// send, and it cannot read or change a coach. Nothing here ever sends by
// itself.

export const OUTREACH_LIMITS = {
  batch: 20,        // proposals accepted in one call
  pending: 50,      // drafts allowed to wait in the queue at once
  reason: 300,
  subject: 150,
  body: 5000,
  built: 500,
  confidence: 20,
};

// A coach who got a personal email (from the owner, or an earlier draft that
// was sent) this recently is left alone...
export const PERSONAL_QUIET_DAYS = 14;
// ...and so is one who got any email from the app in the last couple of days
// (welcome, trial reminder), so two notes do not land on top of each other.
export const ANY_QUIET_DAYS = 2;
export const PERSONAL_KINDS = ["admin", "outreach"];

// Why a proposal was not queued. The codes are the contract with the caller;
// the sentences are for a person reading the reply.
export const SKIP_REASONS = {
  invalid: "The proposal is missing something or is too long.",
  unknown_coach: "No coach matches that ref.",
  excluded: "That is one of the owner's own or test accounts.",
  no_account: "That coach has no confirmed account to email.",
  unsubscribed: "That coach has unsubscribed from emails.",
  paying: "That coach already has a paid team.",
  already_queued: "A draft for that coach is already waiting for review.",
  contacted_recently: "That coach was emailed too recently.",
  duplicate_in_request: "The same coach appears twice in this request.",
  queue_full: "The review queue is full; wait for the owner to clear it.",
  error: "The draft could not be saved. Try again later.",
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function text(value, max) {
  if (typeof value !== "string" && typeof value !== "number") return "";
  // Control characters (other than new lines and tabs) have no place in an email.
  return String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").replace(/\r\n?/g, "\n").trim().slice(0, max + 1);
}

// Checks one raw proposal. Returns { ok: true, value } or { ok: false, ref, detail }.
export function normalizeProposal(raw) {
  const L = OUTREACH_LIMITS;
  const ref = text(raw?.ref, 320).toLowerCase();
  const bad = (detail) => ({ ok: false, ref: ref || null, detail });
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return bad("Each proposal must be an object.");
  if (!ref) return bad("ref is required: a coach's email, or a coach or team id from the trial board.");
  const reason = text(raw.reason, L.reason);
  const subject = text(raw.subject, L.subject).replace(/\n+/g, " ");
  const body = text(raw.body, L.body);
  const built = text(raw.built, L.built);
  const confidence = text(raw.confidence, L.confidence);
  if (!reason) return bad("reason is required: one line on why now.");
  if (!subject) return bad("subject is required.");
  if (!body) return bad("body is required: the message, in plain text.");
  if (reason.length > L.reason) return bad(`reason is longer than ${L.reason} characters.`);
  if (subject.length > L.subject) return bad(`subject is longer than ${L.subject} characters.`);
  if (body.length > L.body) return bad(`body is longer than ${L.body} characters.`);
  if (built.length > L.built) return bad(`built is longer than ${L.built} characters.`);
  if (confidence.length > L.confidence) return bad(`confidence is longer than ${L.confidence} characters.`);
  if (/<\/?[a-z][^>]*>/i.test(body)) return bad("body must be plain text, not HTML.");
  return { ok: true, value: { ref, reason, subject, body, built: built || null, confidence: confidence || null } };
}

// Checks the owner's edit of a waiting draft (subject and message only), by
// the same rules a new proposal has to pass.
// Returns { ok: true, subject, body } or { ok: false, detail }.
export function normalizeEdit(raw) {
  const checked = normalizeProposal({ ref: "edit", reason: "edit", subject: raw?.subject, body: raw?.body });
  return checked.ok ? { ok: true, subject: checked.value.subject, body: checked.value.body } : { ok: false, detail: checked.detail };
}

// Finds the coach a ref points at: an email, a coach id, or a team id (the
// trial board lists teams, so a team id means that team's coach).
export function resolveCoach(ref, snapshot) {
  const coaches = snapshot?.coaches || [];
  const key = String(ref || "").trim().toLowerCase();
  if (!key) return null;
  if (UUID.test(key)) {
    const byId = coaches.find((c) => String(c.id).toLowerCase() === key);
    if (byId) return byId;
    const team = (snapshot?.teams || []).find((t) => String(t.id).toLowerCase() === key);
    return team ? coaches.find((c) => c.id === team.coach_id) || null : null;
  }
  return coaches.find((c) => String(c.email || "").toLowerCase() === key) || null;
}

// A coach is paying when any team of theirs has a pass that has not run out.
export function coachIsPaying(teams, today) {
  return (teams || []).some((t) => t.paid_through && String(t.paid_through).slice(0, 10) >= today);
}

// Was this coach emailed too recently? `emails` are their rows from the sent
// log: [{ kind, status, created_at }].
export function contactedRecently(emails, now = new Date()) {
  const ms = now.getTime();
  const day = 86_400_000;
  return (emails || []).some((e) => {
    if (e.status !== "sent" && e.status !== "sending") return false;
    const age = ms - new Date(e.created_at).getTime();
    if (!(age >= 0)) return true; // a timestamp in the future: treat as just now
    if (age < ANY_QUIET_DAYS * day) return true;
    return PERSONAL_KINDS.includes(e.kind) && age < PERSONAL_QUIET_DAYS * day;
  });
}

// The one place the "may this coach be drafted for" rules live. Returns a
// SKIP_REASONS code, or null when the draft may be queued.
export function skipReason({ coach, teams, hasPending, emails, now = new Date() }) {
  if (!coach) return "unknown_coach";
  if (coach.excluded) return "excluded";
  if (!coach.email || !coach.unsub_token || coach.confirmed === false) return "no_account";
  if (coach.opt_out) return "unsubscribed";
  if (coachIsPaying(teams, now.toISOString().slice(0, 10))) return "paying";
  if (hasPending) return "already_queued";
  if (contactedRecently(emails, now)) return "contacted_recently";
  return null;
}

// The message as it will be sent. The app opens with "Hi <first name>," unless
// the draft already opens with a greeting of its own.
export function outreachBody(body, greeting) {
  const clean = String(body || "").trim();
  if (/^(hi|hello|hey|dear|good (morning|afternoon|evening))\b/i.test(clean)) return clean;
  return `Hi ${greeting || "Coach"},\n\n${clean}`;
}
