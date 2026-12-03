import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { sendEmail, basicHtml, isDeliverableEmail, SUPPORT_FROM, SUPPORT_INBOX } from "@/lib/email";
import { rateLimited, RATE_MSG } from "@/lib/ratelimit";

// Answers a support ticket from the admin console THROUGH the app.
//
// Ron, 2026-12-03: the console's "Reply by email" link opened his own mail
// program, so replies went out from his personal address. This route sends the
// reply from My-Team Sports Support on the verified my-teamsports.com domain,
// quotes the coach's message under it, and points Reply-To at the support
// inbox so the coach's answer comes back there.
//
// Security: admin-only via is_admin(). The recipient is never taken from the
// request: it is the coach_email stored on the ticket, so this route can only
// write to someone who actually filed that ticket.
//
// A reply is saved to support_replies only after the email was accepted for
// delivery. If saving fails the coach still has the email, and the response
// says so instead of pretending.
export async function POST(request) {
  if (await rateLimited(request, "admin-support-reply", { limit: 30, windowMs: 600_000 })) {
    return NextResponse.json({ error: RATE_MSG }, { status: 429 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const requestId = String(payload?.requestId || "").trim();
  const message = String(payload?.message || "").trim().slice(0, 5000);
  const resolve = payload?.resolve === true;

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(requestId)) {
    return NextResponse.json({ error: "That ticket could not be found." }, { status: 400 });
  }
  if (!message) {
    return NextResponse.json({ error: "Write a reply first." }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) return NextResponse.json({ error: "Admins only." }, { status: 403 });

  const admin = createAdminClient();
  if (!admin) return NextResponse.json({ error: "The server is not set up to send replies." }, { status: 503 });

  const { data: ticket, error: ticketError } = await admin
    .from("support_requests")
    .select("id, coach_email, coach_name, team_name, subject, message, status, created_at")
    .eq("id", requestId)
    .maybeSingle();
  if (ticketError) return NextResponse.json({ error: "Could not load that ticket. Try again." }, { status: 500 });
  if (!ticket) return NextResponse.json({ error: "That ticket could not be found." }, { status: 404 });

  if (!isDeliverableEmail(ticket.coach_email)) {
    return NextResponse.json({ error: `The address on this ticket (${ticket.coach_email}) is not one email can be sent to.` }, { status: 400 });
  }

  const subject = /^re:/i.test(ticket.subject) ? ticket.subject : `Re: ${ticket.subject}`;
  const sentOn = new Date(ticket.created_at).toLocaleDateString("en-US", {
    month: "long", day: "numeric", year: "numeric", timeZone: "America/Chicago",
  });
  const quoteLabel = `Your message from ${sentOn}${ticket.team_name ? ` (${ticket.team_name})` : ""}`;
  const signature = "My-Team Sports Support";
  const footer = "You are getting this because you sent a support request in My-Team Sports. Reply to this email if you need anything else.";

  const mail = await sendEmail({
    to: ticket.coach_email,
    from: SUPPORT_FROM,
    replyTo: SUPPORT_INBOX,
    subject: subject.slice(0, 200),
    text: `${message}\n\n${signature}\n\n----\n${quoteLabel}:\n${ticket.message}\n\n${footer}`,
    html: basicHtml({
      body: `${message}\n\n${signature}`,
      quote: { label: quoteLabel, text: ticket.message },
      footer,
    }),
  });
  if (!mail?.ok) {
    console.error(`[support-reply] send failed for ticket ${ticket.id}: ${mail?.error || "unknown error"}`);
    return NextResponse.json({ error: "The reply could not be sent, so nothing was saved. Try again." }, { status: 502 });
  }

  // The email is out. Keep the copy; if that fails, say so rather than fail the
  // request (sending twice would be worse than a missing copy).
  const { data: saved, error: saveError } = await admin
    .from("support_replies")
    .insert({ request_id: ticket.id, admin_id: user.id, body: message, provider_id: mail.id || null })
    .select("id, request_id, body, created_at")
    .maybeSingle();
  if (saveError) {
    console.error(`[support-reply] sent but not saved for ticket ${ticket.id}: ${saveError.message}`);
  }

  let status = ticket.status;
  let resolveFailed = false;
  if (resolve && ticket.status !== "resolved") {
    const { error: statusError } = await admin.from("support_requests").update({ status: "resolved" }).eq("id", ticket.id);
    if (statusError) resolveFailed = true;
    else status = "resolved";
  }

  return NextResponse.json({
    ok: true,
    to: ticket.coach_email,
    status,
    saved: !saveError,
    resolveFailed,
    reply: saved || { id: `unsaved-${Date.now()}`, request_id: ticket.id, body: message, created_at: new Date().toISOString() },
  });
}
