import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail } from "@/lib/email";
import { rateLimited, RATE_MSG } from "@/lib/ratelimit";
import { coachFillIns, fillTemplate } from "@/lib/coachEmailPlan";
import { loadCoachSnapshot, renderCoachEmail } from "@/lib/coachEmail";
import { normalizeEdit, outreachBody } from "@/lib/outreach";

// The owner's decision on one draft in the outreach queue: send it, skip it,
// or edit its wording first.
// POST { id, action: "send" | "skip" } or { id, action: "edit", subject, body }.
// Admin-only via is_admin().
//
// Edit (owner directive, 2026-12-12: "I should be able to edit drafts")
// replaces the subject and message of a draft that is still waiting, under the
// same rules a new draft has to pass. It changes nothing else and sends
// nothing; a draft that was already sent or skipped cannot be edited.
//
// Send goes through the same path as the admin email tool: from the app's
// verified address with the owner's first name, Reply-To the owner, the
// unsubscribe footer and headers, and a row in the sent log (kind "outreach").
// The recipient is never taken from the request: it is the coach the draft
// was queued for. A coach who unsubscribed after the draft was queued is not
// emailed; the draft is closed as skipped instead.
//
// The draft is claimed (pending -> sent) BEFORE the email goes, so a double
// click cannot send twice. If the send fails the claim is released and the
// draft goes back to waiting.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function POST(request) {
  if (await rateLimited(request, "admin-outreach", { limit: 60, windowMs: 600_000 })) {
    return NextResponse.json({ error: RATE_MSG }, { status: 429 });
  }
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const id = String(payload?.id || "").trim();
  const action = payload?.action;
  if (!UUID.test(id) || (action !== "send" && action !== "skip" && action !== "edit")) {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  let edited = null;
  if (action === "edit") {
    edited = normalizeEdit(payload);
    if (!edited.ok) return NextResponse.json({ error: edited.detail.replace(/^subject is/, "The subject is").replace(/^body is/, "The message is").replace(/^body must/, "The message must") }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) return NextResponse.json({ error: "Admins only." }, { status: 403 });

  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "The server is not set up for this." }, { status: 503 });

  const decidedAt = new Date().toISOString();
  const close = (status, note) => admin
    .from("outreach_proposals")
    .update({ status, decided_at: decidedAt, decided_by: user.id, decision_note: note || null })
    .eq("id", id).eq("status", "pending")
    .select("id, coach_id, email, subject, body, proposed_by")
    .maybeSingle();
  const gone = () => NextResponse.json({ error: "That draft was already sent or skipped." }, { status: 409 });

  if (action === "edit") {
    const { data: row, error } = await admin
      .from("outreach_proposals")
      .update({ subject: edited.subject, body: edited.body })
      .eq("id", id).eq("status", "pending")
      .select("id")
      .maybeSingle();
    if (error) return NextResponse.json({ error: "Could not save your changes. Try again." }, { status: 500 });
    return row ? NextResponse.json({ ok: true, status: "pending", edited: true }) : gone();
  }

  if (action === "skip") {
    const { data: row, error } = await close("skipped");
    if (error) return NextResponse.json({ error: "Could not update that draft. Try again." }, { status: 500 });
    return row ? NextResponse.json({ ok: true, status: "skipped" }) : gone();
  }

  // --- send ---
  const { data: draft, error: loadError } = await admin
    .from("outreach_proposals").select("id, coach_id, status").eq("id", id).maybeSingle();
  if (loadError) return NextResponse.json({ error: "Could not load that draft. Try again." }, { status: 500 });
  if (!draft) return NextResponse.json({ error: "That draft could not be found." }, { status: 404 });
  if (draft.status !== "pending") return gone();

  const snap = await loadCoachSnapshot(admin, { teamLinks: true });
  if (!snap.ok) return NextResponse.json({ error: "The coach list could not be read, so nothing was sent." }, { status: 503 });
  const coach = (snap.snapshot.coaches || []).find((c) => c.id === draft.coach_id);
  if (!coach || !coach.email || !coach.unsub_token) {
    await close("skipped", "The coach no longer has an account to email.");
    return NextResponse.json({ error: "That coach no longer has an account to email. The draft was skipped." }, { status: 409 });
  }
  if (coach.opt_out) {
    await close("skipped", "The coach unsubscribed before this was sent.");
    return NextResponse.json({ error: "That coach has unsubscribed since this was drafted. Nothing was sent; the draft was skipped." }, { status: 409 });
  }

  // Claim it: from here on a second click finds nothing to send.
  const { data: claimed, error: claimError } = await close("sent");
  if (claimError) return NextResponse.json({ error: "Could not update that draft. Try again." }, { status: 500 });
  if (!claimed) return gone();

  const teams = (snap.snapshot.teams || []).filter((t) => t.coach_id === coach.id);
  const fill = coachFillIns(coach, teams, new Date());
  const subject = fillTemplate(claimed.subject, fill.values).slice(0, 200);
  const body = outreachBody(fillTemplate(claimed.body, fill.values), fill.greeting);
  const message = renderCoachEmail({ coach, subject, heading: subject, body, replyTo: user.email });
  const adminFirst = String(user.user_metadata?.full_name || "").trim().split(/\s+/)[0];
  if (adminFirst) message.from = `${adminFirst} at My-Team Sports <noreply@my-teamsports.com>`;

  const result = await sendEmail(message);
  if (!result.ok) {
    // Put the draft back so it can be tried again.
    const { error: releaseError } = await admin
      .from("outreach_proposals")
      .update({ status: "pending", decided_at: null, decided_by: null, decision_note: null })
      .eq("id", id).eq("status", "sent");
    return NextResponse.json(
      { error: releaseError
        ? "Sending failed, and the draft could not be put back in the queue. Nothing was sent."
        : `Sending failed; nothing was sent and the draft is still waiting. (${String(result.error || "").slice(0, 200)})` },
      { status: 502 }
    );
  }

  // The email is out. A logging hiccup must not report it as failed.
  const { error: logError } = await admin.from("coach_emails").insert({
    coach_id: coach.id, email: coach.email, kind: "outreach", subject, status: "sent", sent_by: user.id,
    provider_id: result.id || null, meta: { source: "outreach", proposal_id: id, proposed_by: claimed.proposed_by || null },
  });
  await admin.from("outreach_proposals").update({ provider_id: result.id || null }).eq("id", id);

  return NextResponse.json({ ok: true, status: "sent", to: coach.email, logged: !logError });
}
