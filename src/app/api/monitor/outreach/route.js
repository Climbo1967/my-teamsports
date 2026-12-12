import { NextResponse } from "next/server";
import { authorizeMonitor } from "@/lib/monitor";
import { loadCoachSnapshot } from "@/lib/coachEmail";
import { OUTREACH_LIMITS, PERSONAL_QUIET_DAYS, SKIP_REASONS, normalizeProposal, resolveCoach, skipReason } from "@/lib/outreach";

// POST /api/monitor/outreach — the owner's assistant ADDS a draft win-back
// email to the review queue. Scope 'outreach' (its own token, revocable like
// the others). Owner directive 2026-12-12; rules in lib/outreach.js.
//
// This route can only queue. It never sends, and it returns nothing about a
// coach beyond whether the draft was queued or why it was not. The owner
// reviews each draft on the admin page and presses Send or Skip there;
// nothing is ever sent automatically.
//
// Body: one proposal, or { "proposals": [ ...up to 20 ] }.
//   { ref, reason, subject, body, built?, confidence? }
//   ref        a coach's email, or a coach id or team id from the trial board
//   reason     one line: why now
//   subject    the email subject
//   body       the message in plain text. The app opens it with
//              "Hi <first name>," unless it already starts with a greeting,
//              and adds the unsubscribe footer. The same fill-ins as the
//              admin email tool work ({team}, {trial_end}, ...).
//   built      optional: what the coach has built, for the review screen
//   confidence optional: a short word or number
//
// 200: { queued: [{ ref, id }], skipped: [{ ref, reason, detail }], auto_send: false }
// `reason` is one of the codes in SKIP_REASONS.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const NO_STORE = { "cache-control": "no-store, must-revalidate" };
const reply = (body, status = 200) => NextResponse.json(body, { status, headers: NO_STORE });

export async function POST(request) {
  const auth = await authorizeMonitor(request, "outreach");
  if (!auth.supabase) return auth;
  const admin = auth.supabase;

  let payload;
  try {
    payload = await request.json();
  } catch {
    return reply({ error: "Bad request: the body must be JSON." }, 400);
  }
  const list = Array.isArray(payload?.proposals) ? payload.proposals : payload && typeof payload === "object" && !Array.isArray(payload) ? [payload] : null;
  if (!list || list.length === 0) return reply({ error: "Send one proposal, or { proposals: [...] }." }, 400);
  if (list.length > OUTREACH_LIMITS.batch) return reply({ error: `At most ${OUTREACH_LIMITS.batch} proposals in one call.` }, 400);

  const snap = await loadCoachSnapshot(admin);
  if (!snap.ok) return reply({ error: "Outreach unavailable: the coach list could not be read." }, 503);
  const snapshot = snap.snapshot;

  // Drafts already waiting (one per coach at most; the database enforces it too).
  const { data: pendingRows, error: pendingError } = await admin
    .from("outreach_proposals").select("coach_id").eq("status", "pending");
  if (pendingError) return reply({ error: "Outreach unavailable: the review queue is not set up." }, 503);
  const pending = new Set((pendingRows || []).map((r) => r.coach_id));

  const now = new Date();
  const since = new Date(now.getTime() - PERSONAL_QUIET_DAYS * 86_400_000).toISOString();
  const queued = [];
  const skipped = [];
  const skip = (ref, reason, detail) => skipped.push({ ref, reason, detail: detail || SKIP_REASONS[reason] });
  const seen = new Set();

  for (const raw of list) {
    const checked = normalizeProposal(raw);
    if (!checked.ok) { skip(checked.ref, "invalid", checked.detail); continue; }
    const p = checked.value;
    const coach = resolveCoach(p.ref, snapshot);
    if (coach && seen.has(coach.id)) { skip(p.ref, "duplicate_in_request"); continue; }
    if (coach) seen.add(coach.id);

    let emails = [];
    if (coach) {
      const { data: rows, error } = await admin
        .from("coach_emails").select("kind, status, created_at").eq("coach_id", coach.id).gte("created_at", since);
      if (error) { skip(p.ref, "error"); continue; }
      emails = rows || [];
    }
    const teams = coach ? (snapshot.teams || []).filter((t) => t.coach_id === coach.id) : [];
    const why = skipReason({ coach, teams, hasPending: coach ? pending.has(coach.id) : false, emails, now });
    if (why) { skip(p.ref, why); continue; }
    if (pending.size >= OUTREACH_LIMITS.pending) { skip(p.ref, "queue_full"); continue; }

    const { data: row, error: insertError } = await admin
      .from("outreach_proposals")
      .insert({
        coach_id: coach.id, email: coach.email, reason: p.reason, subject: p.subject, body: p.body,
        built: p.built, confidence: p.confidence, proposed_by: auth.token.name, status: "pending",
      })
      .select("id")
      .single();
    if (insertError) {
      // 23505: another call queued this coach a moment ago.
      skip(p.ref, insertError.code === "23505" ? "already_queued" : "error");
      continue;
    }
    pending.add(coach.id);
    queued.push({ ref: p.ref, id: row.id });
  }

  return reply({ queued, skipped, auto_send: false });
}
