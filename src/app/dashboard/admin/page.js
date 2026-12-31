import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { coachFillIns, fillTemplate, groupEmailLog } from "@/lib/coachEmailPlan";
import { loadCoachSnapshot } from "@/lib/coachEmail";
import { loadAiUseRows } from "@/lib/aiUse";
import { summarizeAiUse } from "@/lib/aiUseSummary";
import AdminDirectory from "./AdminDirectory";
import AdminActivation from "./AdminActivation";
import AdminSupport from "./AdminSupport";
import AdminAiUse from "./AdminAiUse";
import AdminOutreach from "./AdminOutreach";
import { coachIsPaying, outreachBody } from "@/lib/outreach";
import { signupCounts } from "@/lib/adminSignups";

export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("admin_overview");

  if (error || !data) {
    redirect("/dashboard");
  }

  const { data: support } = await supabase
    .from("support_requests")
    .select("*")
    .order("created_at", { ascending: false });

  // Shown as a tile in the summary row at the top of the page.
  const openSupport = (support || []).filter((s) => s.status === "open").length;

  // Replies already sent from this console (admin-only by RLS). Null when the
  // support_replies migration is not applied; the list then shows none.
  const { data: supportReplies } = await supabase
    .from("support_replies")
    .select("id, request_id, body, created_at")
    .order("created_at", { ascending: true });

  // All site counters ({key: views}); admin-only RPC, null for anyone else.
  const { data: counters } = await supabase.rpc("admin_counters");

  // Parent views of team sites, per team (admin-only RPC). Null until the
  // team_views migration is applied; the page then shows no view numbers.
  const { data: teamViews } = await supabase.rpc("admin_team_views");

  // Team Board use: threads started and messages posted, in total and per team
  // (admin-only RPC). Null until the admin_team_board migration is applied;
  // the page then shows a dash on the tile and in the two columns.
  const { data: teamBoard } = await supabase.rpc("admin_team_board");

  // Coaches active today: how many coaches signed up, signed in or opened the
  // app, today and in 7 days, and each coach's latest activity (admin-only
  // RPC). Null until the admin_coach_activity migration is applied; the page
  // then shows a dash on the tile and the old sign-in date in the Coaches list.
  const { data: coachActivity } = await supabase.rpc("admin_coach_activity");

  // Sign-ups today and in 7 days, for the line under the Coaches tile. Counted
  // here, on the server, from the coach list above, so the page and the
  // browser never disagree about what "now" is.
  const signups = signupCounts(data.coaches, coachActivity || null, new Date());

  // Money collected through Stripe, in total and per team (admin-only RPC).
  // Null until the admin_payments migration is applied; the page then shows a
  // dash on the Paid teams tile and in the Paid column.
  const { data: payments } = await supabase.rpc("admin_payments");

  // Email tools: per-coach fill-in values + opt-outs, and the sent log. Only
  // reached once admin_overview() has succeeded, i.e. the viewer IS an admin.
  // Null/empty when the email-log migration isn't applied — the card then
  // turns sending off rather than sending without an unsubscribe link.
  let emailMeta = null;
  let emailLog = [];
  // Outreach drafts waiting for a Send or Skip (admin-only by RLS), newest
  // first. Null until the outreach_proposals migration is applied, or when the
  // coach list cannot be read; the section then says it is not set up.
  let outreach = null;
  const { data: outreachRows, error: outreachError } = await supabase
    .from("outreach_proposals")
    .select("id, coach_id, email, reason, subject, body, built, confidence, proposed_by, status, created_at, decided_at, decision_note")
    .order("created_at", { ascending: false })
    .limit(60);
  // AI Coach use log, summarised for real coaches only. Null when either the
  // log table or the coach snapshot isn't available.
  let aiUse = null;
  let aiUseTruncated = false;
  const admin = createAdminClient();
  const snap = await loadCoachSnapshot(admin, { teamLinks: true });
  if (snap.ok) {
    const now = new Date();
    const teamsByCoach = new Map();
    for (const t of snap.snapshot.teams) teamsByCoach.set(t.coach_id, [...(teamsByCoach.get(t.coach_id) || []), t]);
    emailMeta = {};
    for (const c of snap.snapshot.coaches) {
      if (!c.email || !c.unsub_token) continue;
      const fill = coachFillIns(c, teamsByCoach.get(c.id) || [], now);
      emailMeta[c.email] = { greeting: fill.greeting, values: fill.values, missing: fill.missing, optOut: !!c.opt_out };
    }
    const { data: log } = await admin
      .from("coach_emails")
      .select("id, email, kind, subject, status, created_at, provider_id")
      .neq("status", "seeded")
      .order("created_at", { ascending: false })
      .limit(300);
    // One line per email, not per log row (a combined trial note logs a row
    // per trial). 300 rows is enough to fill the 100 lines shown.
    emailLog = groupEmailLog(log || [], 100);

    // Each draft with its coach's details and the email exactly as it would go.
    if (!outreachError && outreachRows) {
      const today = now.toISOString().slice(0, 10);
      const coachById = new Map(snap.snapshot.coaches.map((c) => [c.id, c]));
      const day = (d) => new Date(`${String(d).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });
      outreach = outreachRows.map((p) => {
        const coach = coachById.get(p.coach_id) || null;
        const teams = coach ? teamsByCoach.get(coach.id) || [] : [];
        const fill = coachFillIns(coach || {}, teams, now);
        const flags = [];
        if (p.status === "pending") {
          if (!coach) flags.push("This coach no longer has an account");
          else {
            if (coach.opt_out) flags.push("Unsubscribed since this was drafted; it will not send");
            if (coachIsPaying(teams, today)) flags.push("Has paid since this was drafted");
          }
        }
        return {
          id: p.id, status: p.status, created_at: p.created_at, decided_at: p.decided_at, decision_note: p.decision_note,
          reason: p.reason, built: p.built, confidence: p.confidence, proposed_by: p.proposed_by,
          email: coach?.email || p.email, coach_name: coach?.full_name || null,
          teams: teams.map((t) => {
            const paid = t.paid_through && String(t.paid_through).slice(0, 10) >= today;
            const trial = t.trial_ends_at ? `trial ${String(t.trial_ends_at).slice(0, 10) >= today ? "ends" : "ended"} ${day(t.trial_ends_at)}` : "no trial date";
            return `${t.name} (${t.players || 0} players, ${paid ? `paid through ${day(t.paid_through)}` : trial})`;
          }),
          subject: fillTemplate(p.subject, fill.values),
          preview: outreachBody(fillTemplate(p.body, fill.values), fill.greeting),
          flags,
        };
      });
    }

    const use = await loadAiUseRows(admin);
    if (use.ok) {
      aiUse = summarizeAiUse(use.rows, snap.snapshot.teams, snap.snapshot.coaches, now);
      aiUseTruncated = use.truncated;
    }
  }

  return (
    <>
      {/* The three panels render inside the directory, under the summary
          tiles and above the Email Coaches card. */}
      <AdminDirectory data={data} counters={counters || {}} emailMeta={emailMeta} emailLog={emailLog} openSupport={openSupport} outreachWaiting={(outreach || []).filter((o) => o.status === "pending").length} teamViews={teamViews || null} teamBoard={teamBoard || null} payments={payments || null} coachActivity={coachActivity || null} signups={signups}>
        {/* Targets of the section list beside the page. */}
        <div id="admin-funnel" className="scroll-mt-24">
          <AdminActivation data={data} />
        </div>
        <div id="admin-ai-use" className="scroll-mt-24">
          <AdminAiUse summary={aiUse} truncated={aiUseTruncated} />
        </div>
        {/* Target of the "Open support tickets" tile. */}
        <div id="support-requests" className="scroll-mt-24">
          <AdminSupport initial={support || []} replies={supportReplies || []} />
        </div>
        {/* Drafts from the owner's assistant, waiting for Send or Skip. */}
        <div id="admin-outreach" className="scroll-mt-24">
          <AdminOutreach items={outreach} />
        </div>
      </AdminDirectory>
    </>
  );
}
