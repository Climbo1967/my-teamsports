import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { rateLimited, RATE_MSG } from "@/lib/ratelimit";
import { removeTeamFiles } from "@/lib/teamFiles";
import { accountDeletionState, BLOCK_MESSAGES, SUPPORT_EMAIL } from "@/lib/accountDeletion";

// A coach deletes their own account. Permanent.
//
// Who: only the signed-in coach, for their own account, after typing the
// account's email address. Nothing in the request names an account; the id
// always comes from the session.
//
// What goes: the sign-in, the profile, every team the coach OWNS (the team row
// takes its roster, schedule, stats, plays, posts, photos, subscribers and
// alert sign-ups with it), the files of those teams, the coach's AI chat
// history, support messages, the record of emails we sent them, and their
// places and invitations on other coaches' teams.
// What stays: payment rows (the database clears their link to the coach and
// the team, and keeps the team's name on them) and use counts that no longer
// point at anyone.
//
// Order: two links the database cannot clear in time are cleared first
// (team-board posts on other teams, payment rows). Then the sign-in is
// deleted, and the database removes the profile, the teams and everything
// under them in that same step, all or nothing. If it fails, nothing has been
// lost and the coach can try again. Whatever the database does not remove by
// itself is cleaned up after that, when there is no way back anyway; a
// clean-up that fails is logged, not shown.
export const maxDuration = 60;

const FAILED = `Something went wrong and your account was not deleted. Try again, or email ${SUPPORT_EMAIL}.`;

export async function POST(request) {
  if (await rateLimited(request, "account-delete", { limit: 5, windowMs: 600_000 })) {
    return NextResponse.json({ error: RATE_MSG }, { status: 429 });
  }
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });

  const email = String(user.email || "").trim().toLowerCase();
  const typed = String(payload?.confirmEmail || "").trim().toLowerCase();
  if (!email || typed !== email) {
    return NextResponse.json({ error: "Type the email address on this account to confirm." }, { status: 400 });
  }

  const admin = createAdminClient();
  if (!admin) {
    return NextResponse.json({ error: `Account deletion is unavailable right now. Email ${SUPPORT_EMAIL}.` }, { status: 503 });
  }

  const state = await accountDeletionState(admin, user);
  if (!state.ok) return NextResponse.json({ error: FAILED }, { status: 500 });
  if (state.blocked) return NextResponse.json({ error: BLOCK_MESSAGES[state.blocked] }, { status: 403 });
  const teamIds = state.teams.map((t) => t.id);

  // 1. Team-board posts on OTHER coaches' teams stay with those teams, but may
  //    not point at an account that is about to go (the database would refuse
  //    the delete). Posts on the coach's own teams go with the teams.
  const unlink = await Promise.all([
    admin.from("team_board_posts").update({ author_coach: null }).eq("author_coach", user.id),
    admin.from("team_board_threads").update({ created_by_coach: null }).eq("created_by_coach", user.id),
  ]);
  if (unlink.some((r) => r.error)) {
    console.error("[account/delete] could not unlink team-board posts");
    return NextResponse.json({ error: FAILED }, { status: 500 });
  }

  // 2. Payment rows are kept, without their link to the coach. The database
  //    would clear that link itself, but too late: deleting a team stamps the
  //    team's name on its payment rows first, and a payment row touched that
  //    way while it still points at the vanishing account makes the database
  //    refuse the whole delete. So the link is cleared here, and put back if
  //    the delete fails.
  const { data: unlinked, error: payErr } = await admin.from("payments").update({ coach_id: null }).eq("coach_id", user.id).select("id");
  if (payErr) {
    console.error("[account/delete] could not unlink payment rows");
    return NextResponse.json({ error: FAILED }, { status: 500 });
  }
  const paymentIds = (unlinked || []).map((p) => p.id);

  // 3. The sign-in, and with it the profile, the teams and everything under
  //    them, support messages and assistant-coach places.
  const { error: userErr } = await admin.auth.admin.deleteUser(user.id);
  if (userErr) {
    console.error(`[account/delete] sign-in delete failed: ${String(userErr.message || userErr).slice(0, 200)}`);
    if (paymentIds.length > 0) {
      const { error: relinkErr } = await admin.from("payments").update({ coach_id: user.id }).in("id", paymentIds);
      if (relinkErr) console.error(`[account/delete] ${paymentIds.length} payment rows could not be linked back`);
    }
    return NextResponse.json({ error: FAILED }, { status: 500 });
  }

  // 4. What the database leaves behind. The account is gone, so from here on
  //    the answer is "deleted" whatever happens; failures are counted.
  let problems = 0;
  const after = await Promise.allSettled([
    // Chat on teams the coach assisted (chat on their own teams went with them).
    admin.from("ai_chat_messages").delete().eq("coach_id", user.id),
    // The record of emails we sent this address.
    admin.from("coach_emails").delete().eq("email", email),
    // Invitations to assist a team that were never picked up.
    admin.from("team_coaches").delete().eq("email", email).is("user_id", null),
    // Belt and braces: none of these may outlive the account.
    admin.from("profiles").delete().eq("id", user.id),
    admin.from("teams").delete().eq("coach_id", user.id),
  ]);
  for (const r of after) {
    if (r.status === "rejected" || r.value?.error) problems += 1;
  }

  // 5. Files of the deleted teams.
  let removed = 0;
  let leftover = 0;
  for (const teamId of teamIds) {
    const r = await removeTeamFiles(admin, teamId);
    removed += r.removed;
    leftover += r.leftover;
  }

  // 6. Clear this browser's session cookies. The session is already dead.
  try {
    await supabase.auth.signOut({ scope: "local" });
  } catch {
    // Nothing to clear.
  }

  // Counts only: no name, address or id of the person who left.
  const line = `[account/delete] account deleted: teams=${teamIds.length} files_removed=${removed} files_left=${leftover} cleanup_problems=${problems}`;
  if (leftover > 0 || problems > 0) console.error(line);
  else console.log(line);
  return NextResponse.json({ ok: true, teams: teamIds.length });
}
