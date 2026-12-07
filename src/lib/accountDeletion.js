// Server-only: what deleting a coach account would remove, and whether this
// account may delete itself. Used by the Account page (to show it) and by
// /api/account/delete (to enforce it). NEVER import into a client component:
// callers pass the service-role client.

export const SUPPORT_EMAIL = "support@2bcreations.com";

// The sample teams on the homepage (DEMO_TEAMS in src/app/page.js). The
// account that holds one cannot delete itself: the homepage would lose its
// demo. Keep this list in step with that one.
const DEMO_TEAM_SLUGS = ["riverside-raptors-12u", "downtown-dragons-16u", "westside-wolves-12u"];

// Accounts that other people's data hangs off cannot remove themselves from
// the dashboard; they go through support.
export const BLOCK_MESSAGES = {
  admin: `This is a site administrator account, so it can't be deleted from here. Email ${SUPPORT_EMAIL}.`,
  league: `This account runs a league or a league team, and deleting it would break that league's schedule. Email ${SUPPORT_EMAIL} and we will sort it out with you.`,
  demo: `This account holds a sample team shown on our homepage, so it can't be deleted from here. Any other coach account can be deleted on this page. Questions: ${SUPPORT_EMAIL}.`,
};

// Returns { ok, blocked, teams } where blocked is null, "admin", "league" or
// "demo", and teams is every team this coach OWNS:
// [{ id, name, players, otherCoaches }].
// ok is false when a lookup failed; nothing may be deleted then.
export async function accountDeletionState(admin, user) {
  const email = String(user?.email || "").trim().toLowerCase();
  if (!admin || !user?.id || !email) return { ok: false, blocked: null, teams: [] };

  const lookups = await Promise.all([
    admin.from("admins").select("email").eq("email", email).limit(1),
    admin.from("league_admins").select("id").eq("user_id", user.id).limit(1),
    admin.from("league_admins").select("id").eq("email", email).limit(1),
    admin.from("school_admins").select("id").eq("user_id", user.id).limit(1),
    admin.from("school_admins").select("id").eq("email", email).limit(1),
    admin.from("teams").select("id, name, slug, league_id").eq("coach_id", user.id).order("created_at"),
  ]);
  if (lookups.some((r) => r.error)) return { ok: false, blocked: null, teams: [] };
  const [adminRow, leagueById, leagueByEmail, schoolById, schoolByEmail, owned] = lookups.map((r) => r.data || []);

  let blocked = null;
  if (adminRow.length > 0) blocked = "admin";
  else if (leagueById.length + leagueByEmail.length + schoolById.length + schoolByEmail.length > 0 || owned.some((t) => t.league_id)) blocked = "league";
  else if (owned.some((t) => DEMO_TEAM_SLUGS.includes(t.slug))) blocked = "demo";

  // Counts, so the coach sees what goes with each team.
  const players = {};
  const otherCoaches = {};
  if (owned.length > 0) {
    const ids = owned.map((t) => t.id);
    const [playerRows, staffRows] = await Promise.all([
      admin.from("players").select("team_id").in("team_id", ids),
      admin.from("team_coaches").select("team_id, user_id").in("team_id", ids),
    ]);
    if (playerRows.error || staffRows.error) return { ok: false, blocked: null, teams: [] };
    for (const p of playerRows.data || []) players[p.team_id] = (players[p.team_id] || 0) + 1;
    for (const s of staffRows.data || []) {
      if (s.user_id !== user.id) otherCoaches[s.team_id] = (otherCoaches[s.team_id] || 0) + 1;
    }
  }
  return {
    ok: true,
    blocked,
    teams: owned.map((t) => ({ id: t.id, name: t.name, players: players[t.id] || 0, otherCoaches: otherCoaches[t.id] || 0 })),
  };
}
