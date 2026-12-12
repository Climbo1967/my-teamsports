import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { coachFillIns, groupEmailLog } from "@/lib/coachEmailPlan";
import { loadCoachSnapshot } from "@/lib/coachEmail";
import { loadAiUseRows } from "@/lib/aiUse";
import { summarizeAiUse } from "@/lib/aiUseSummary";
import AdminDirectory from "./AdminDirectory";
import AdminActivation from "./AdminActivation";
import AdminSupport from "./AdminSupport";
import AdminAiUse from "./AdminAiUse";

export const metadata = { title: "Admin | My-Team Sports" };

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
      <AdminDirectory data={data} counters={counters || {}} emailMeta={emailMeta} emailLog={emailLog} openSupport={openSupport} teamViews={teamViews || null} payments={payments || null}>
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
      </AdminDirectory>
    </>
  );
}
