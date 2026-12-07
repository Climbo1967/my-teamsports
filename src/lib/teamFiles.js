// Server-only: removes every stored file that belongs to a team. NEVER import
// into a client component (callers pass the service-role client).
//
// A team's files live under `<teamId>/` (logo, headshots, gallery) and
// `parent-uploads/<teamId>/` (photos parents added). Deleting the team row
// does not touch storage, so whoever deletes a team removes these as well:
// /api/team/delete for one team, /api/account/delete for a whole account.
const BUCKET = "team-media";

// Returns { removed, leftover }. Never throws: a file that cannot be removed
// is counted, and the caller logs it for cleanup.
export async function removeTeamFiles(admin, teamId) {
  let removed = 0;
  let leftover = 0;
  if (!admin || !teamId) return { removed, leftover };
  for (const prefix of [teamId, `parent-uploads/${teamId}`]) {
    let paths = [];
    try {
      paths = await listAll(admin, prefix);
    } catch {
      paths = [];
    }
    for (let i = 0; i < paths.length; i += 100) {
      const chunk = paths.slice(i, i + 100);
      try {
        const { error } = await admin.storage.from(BUCKET).remove(chunk);
        if (error) leftover += chunk.length;
        else removed += chunk.length;
      } catch {
        leftover += chunk.length;
      }
    }
  }
  return { removed, leftover };
}

// Storage lists one folder level at a time; our tree is at most
// <teamId>/<kind>/<file>, so two levels cover it (and a third just in case).
async function listAll(admin, prefix, depth = 0) {
  const out = [];
  let offset = 0;
  for (;;) {
    const { data, error } = await admin.storage.from(BUCKET).list(prefix, { limit: 1000, offset });
    if (error || !data) break;
    for (const entry of data) {
      const full = `${prefix}/${entry.name}`;
      // Folders come back with no id/metadata.
      if (entry.id || entry.metadata) out.push(full);
      else if (depth < 3) out.push(...(await listAll(admin, full, depth + 1)));
    }
    if (data.length < 1000) break;
    offset += data.length;
  }
  return out;
}
