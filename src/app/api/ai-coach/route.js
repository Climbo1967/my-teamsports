import { NextResponse, after } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { computeRecord, formatRecord, STAT_KEYS, sportLabel } from "@/lib/constants";
import { askClaude } from "@/lib/ai";
import { rateLimited, RATE_MSG } from "@/lib/ratelimit";
import { logAiUse } from "@/lib/aiUse";
import { aiActiveFor } from "@/lib/pricing";
import { aiMonthlyUse, aiCapMessage } from "@/lib/aiCap";
import { fetchAll } from "@/lib/supabase/fetchAll";
import { eventDay } from "@/lib/aiDates";
import { opponentLabel, eventEndMs, tournamentLine } from "@/lib/eventLabel";

// A briefing or practice plan can take 20–40 s to generate; give the function
// room so the platform doesn't cut it off with an HTML error page.
export const maxDuration = 60;

export async function POST(request) {
  if (await rateLimited(request, "ai-briefing", { limit: 10, windowMs: 300_000 })) {
    return NextResponse.json({ error: RATE_MSG }, { status: 429 });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  // tz: the coach's browser time zone, so event dates read the way the coach
  // sees them (lib/aiDates.js).
  const { teamId, tz } = payload || {};
  if (!teamId) return NextResponse.json({ error: "Missing team." }, { status: 400 });

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Please sign in again." }, { status: 401 });

  // RLS only returns the team if this coach is on its staff.
  const { data: team } = await supabase
    .from("teams").select("id, name, sport, season, age_group, ai_enabled, ai_paid_through, ai_trial_ends_at").eq("id", teamId).single();
  if (!team) return NextResponse.json({ error: "Team not found." }, { status: 404 });
  const aiActive = aiActiveFor(team);
  if (!aiActive) {
    return NextResponse.json({ error: "The AI Assistant Coach isn't enabled for this team yet." }, { status: 403 });
  }
  // Monthly allowance per team, counted from the use log (sweep #19).
  const budget = await aiMonthlyUse("briefing", teamId);
  if (!budget.allowed) {
    return NextResponse.json({ error: aiCapMessage("briefing") }, { status: 429 });
  }

  const [{ data: players }, { data: events }, { data: stats }] = await Promise.all([
    supabase.from("players").select("id, name, jersey_number, position").eq("team_id", teamId).order("sort_order").order("name"),
    supabase.from("events").select("event_type, title, opponent, is_home, starts_at, ends_on, result, notes").eq("team_id", teamId).order("starts_at"),
    fetchAll(() => supabase.from("stats").select("player_id, stat_key, value, event_id").eq("team_id", teamId)),
  ]);

  const roster = players || [];
  const evs = events || [];
  const rec = computeRecord(evs);
  const keys = STAT_KEYS[team.sport] || STAT_KEYS.other;
  const nameById = Object.fromEntries(roster.map((p) => [p.id, (p.jersey_number ? `#${p.jersey_number} ` : "") + p.name]));

  const agg = {};
  for (const s of stats || []) {
    if (!agg[s.player_id]) agg[s.player_id] = { _games: new Set() };
    agg[s.player_id][s.stat_key] = (agg[s.player_id][s.stat_key] || 0) + Number(s.value);
    if (s.event_id) agg[s.player_id]._games.add(s.event_id);
  }
  const statLines = roster.filter((p) => agg[p.id]).map((p) => {
    const a = agg[p.id];
    const parts = keys.filter((k) => a[k.key]).map((k) => `${k.abbr} ${a[k.key]}`);
    return `- ${nameById[p.id]} (${a._games.size} g): ${parts.join(", ") || "no stats"}`;
  });

  const now = Date.now();
  const past = evs.filter((e) => e.result).slice(-6).map((e) => `${opponentLabel(e) || "Game"}: ${e.result}`);
  // A tournament still running counts as upcoming, and is named with its last day.
  const upcoming = evs.filter((e) => eventEndMs(e) >= now).slice(0, 5).map((e) =>
    `${eventDay(e.starts_at, tz)} ${e.event_type === "game" ? (opponentLabel(e) || "Game") : e.event_type === "tournament" ? tournamentLine(e) : e.event_type}`);

  const legend = keys.map((k) => `${k.abbr}=${k.label}`).join(", ");
  const dataBlock = [
    `Team: ${team.name} (${sportLabel(team.sport)}${team.season ? ", " + team.season : ""})`,
    team.age_group ? `Age group: ${team.age_group}` : null,
    `Roster size: ${roster.length}`,
    `Record: ${rec.played ? `${formatRecord(rec)} (${rec.played} games)` : "no games recorded yet"}`,
    past.length ? `Recent results:\n${past.join("\n")}` : "Recent results: none yet",
    upcoming.length ? `Upcoming:\n${upcoming.join("\n")}` : "Upcoming: none scheduled",
    statLines.length ? `Season stats (${legend}):\n${statLines.join("\n")}` : "Season stats: none recorded yet",
  ].filter(Boolean).join("\n\n");

  const system = `You are an experienced, encouraging assistant coach for a youth ${sportLabel(team.sport)} team. Give specific, practical, age-appropriate guidance grounded ONLY in the data provided. Be concrete — name players and cite their numbers — but stay positive and development-focused; these are kids. The team's sport and format are the coach's settled decision, sanctioned by their league — if this is tackle football, coach tackle football. Never suggest switching formats or sports (for example flag instead of tackle), and never question whether the sport suits the age group; channel safety into correct, sport-appropriate technique and smart practice design instead. If an age group is provided, match drill complexity, terminology, and expectations to it. If the data is thin, focus on early-season fundamentals and what to start tracking. Never invent stats. Output plain text (no markdown symbols or bullets), about 250-350 words, organized under these short headers, each on its own line: Snapshot, What's working, What to work on, Players to watch, Focus for next practice.`;
  const prompt = `Here is the team's data. Write the coach's briefing.\n\n${dataBlock}`;

  const result = await askClaude({ system, prompt, maxTokens: 1100 });
  if (!result.ok) {
    return NextResponse.json({ error: result.error || "Could not generate the briefing." }, { status: 502 });
  }
  // Use log: one row per briefing actually delivered (never blocks the reply).
  after(() => logAiUse("briefing", { teamId, userId: user.id }));
  return NextResponse.json({ ok: true, briefing: result.text, generatedAt: new Date().toISOString() });
}
