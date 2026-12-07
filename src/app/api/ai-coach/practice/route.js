import { NextResponse, after } from "next/server";
import { rateLimited, RATE_MSG } from "@/lib/ratelimit";
import { createClient } from "@/lib/supabase/server";
import { computeRecord, formatRecord, STAT_KEYS, sportLabel } from "@/lib/constants";
import { askClaude } from "@/lib/ai";
import { logAiUse } from "@/lib/aiUse";
import { aiActiveFor } from "@/lib/pricing";
import { aiMonthlyUse, aiCapMessage } from "@/lib/aiCap";
import { fetchAll } from "@/lib/supabase/fetchAll";
import { eventDay } from "@/lib/aiDates";
import { opponentLabel } from "@/lib/eventLabel";

// A briefing or practice plan can take 20–40 s to generate; give the function
// room so the platform doesn't cut it off with an HTML error page.
export const maxDuration = 60;

const MINUTES = new Set([45, 60, 75, 90]);
const FOCI = {
  auto: "Let the data decide where to spend the time.",
  offense: "Weight the plan toward offense/hitting/scoring, while keeping it balanced.",
  defense: "Weight the plan toward defense/fielding/stopping the other team, while keeping it balanced.",
  fundamentals: "Emphasize core fundamentals and skill-building appropriate for this age.",
  conditioning: "Work in extra movement, agility, and conditioning, kept fun and age-appropriate.",
};

export async function POST(request) {
  if (await rateLimited(request, "ai-practice", { limit: 10, windowMs: 300_000 })) {
    return NextResponse.json({ error: RATE_MSG }, { status: 429 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Bad request." }, { status: 400 });
  }
  const teamId = body?.teamId;
  if (!teamId) return NextResponse.json({ error: "Missing team." }, { status: 400 });
  const minutes = MINUTES.has(Number(body?.minutes)) ? Number(body.minutes) : 75;
  const focus = FOCI[body?.focus] ? body.focus : "auto";
  // The coach's browser time zone, so the next game's date reads the way the
  // coach sees it (lib/aiDates.js).
  const tz = body?.tz;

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
  const budget = await aiMonthlyUse("practice", teamId);
  if (!budget.allowed) {
    return NextResponse.json({ error: aiCapMessage("practice") }, { status: 429 });
  }

  const [{ data: players }, { data: events }, { data: stats }] = await Promise.all([
    supabase.from("players").select("id, name, jersey_number, position").eq("team_id", teamId).order("sort_order").order("name"),
    supabase.from("events").select("event_type, opponent, is_home, starts_at, result").eq("team_id", teamId).order("starts_at"),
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
  const nextGame = evs.filter((e) => e.event_type === "game" && new Date(e.starts_at).getTime() >= now)[0];
  const nextStr = nextGame
    ? `${opponentLabel(nextGame) || "Game"} on ${eventDay(nextGame.starts_at, tz, { weekday: "short", month: "short", day: "numeric" })}`
    : "none scheduled";

  const legend = keys.map((k) => `${k.abbr}=${k.label}`).join(", ");
  const dataBlock = [
    `Team: ${team.name} (${sportLabel(team.sport)}${team.season ? ", " + team.season : ""})`,
    team.age_group ? `Age group: ${team.age_group}` : null,
    `Roster size: ${roster.length}`,
    `Record: ${rec.played ? `${formatRecord(rec)} (${rec.played} games)` : "no games recorded yet"}`,
    past.length ? `Recent results:\n${past.join("\n")}` : "Recent results: none yet",
    `Next game: ${nextStr}`,
    statLines.length ? `Season stats (${legend}):\n${statLines.join("\n")}` : "Season stats: none recorded yet",
  ].filter(Boolean).join("\n\n");

  const system = `You are an experienced, encouraging youth ${sportLabel(team.sport)} coach. Build ONE practice plan totaling about ${minutes} minutes for this team, grounded ONLY in the data provided. ${FOCI[focus]} Target the team's real weak spots, prep a bit for the next opponent if one is scheduled, keep kids moving and engaged, and make it age-appropriate and positive. Never invent stats. The team's sport and format are the coach's settled decision, sanctioned by their league — if this is tackle football, coach tackle football. Never suggest switching formats or sports (for example flag instead of tackle), and never question whether the sport suits the age group; channel safety into correct, sport-appropriate technique and smart practice design instead. If an age group is provided, match drill complexity, terminology, and expectations to it. Output plain text only (no markdown symbols, asterisks, or bullets). Start with a one-line "Focus:" summary. Then list the practice as time-blocked segments, each on its own line beginning with the minutes, like "10 min - Dynamic warm-up: ...". Include a warm-up, 3 to 5 skill/drill blocks tied to the data, a short fun/competitive segment, and a brief cool-down and team talk. Make the segment minutes add up to about ${minutes}. End with one line "Coach's reminder:" giving an encouraging point of emphasis.`;
  const prompt = `Here is the team's data. Build the ${minutes}-minute practice plan.\n\n${dataBlock}`;

  const result = await askClaude({ system, prompt, maxTokens: 1100 });
  if (!result.ok) {
    return NextResponse.json({ error: result.error || "Could not build the practice plan." }, { status: 502 });
  }
  // Use log: one row per practice plan actually delivered (never blocks the reply).
  after(() => logAiUse("practice", { teamId, userId: user.id }));
  return NextResponse.json({ ok: true, plan: result.text, minutes, focus, generatedAt: new Date().toISOString() });
}
