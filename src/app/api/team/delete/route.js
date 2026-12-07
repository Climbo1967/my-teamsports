import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { rateLimited, RATE_MSG } from "@/lib/ratelimit";
import { removeTeamFiles } from "@/lib/teamFiles";

// Deletes a team and its files. The browser used to delete the row directly,
// which left every object under `<teamId>/` (logo, headshots, gallery) and
// `parent-uploads/<teamId>/` (parents' photos of kids) in storage for good,
// while /terms says a deleted team's content is removed.
//
// Order: the row goes first through the coach's own session (RLS and the
// owner guard decide who may delete; nothing here widens that), then the
// files with the service role. If the row delete is refused, no file is
// touched; if a file removal fails, the team is still gone and the leftovers
// are logged for cleanup.
export async function POST(request) {
  if (await rateLimited(request, "team-delete", { limit: 5, windowMs: 600_000 })) {
    return NextResponse.json({ error: RATE_MSG }, { status: 429 });
  }
  let payload;
  try { payload = await request.json(); } catch { return NextResponse.json({ error: "Bad request." }, { status: 400 }); }
  const teamId = String(payload?.teamId || "");
  if (!/^[0-9a-f-]{36}$/i.test(teamId)) return NextResponse.json({ error: "Bad request." }, { status: 400 });

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });

  // .select() so a delete the database refused (not the owner) comes back as
  // zero rows instead of looking like success.
  const { data: gone, error } = await supabase.from("teams").delete().eq("id", teamId).select("id");
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  if (!gone || gone.length === 0) return NextResponse.json({ error: "Only the head coach can delete this team." }, { status: 403 });

  const { removed, leftover } = await removeTeamFiles(createAdminClient(), teamId);
  if (leftover) console.error(`[team/delete] team ${teamId}: ${leftover} storage objects could not be removed`);
  return NextResponse.json({ ok: true, removed, leftover });
}
