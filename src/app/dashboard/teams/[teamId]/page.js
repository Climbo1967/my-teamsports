import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { computeRecord, formatRecord } from "@/lib/constants";
import CopyInviteButton from "./CopyInviteButton";
import PasscodeManager from "@/components/PasscodeManager";
import LocalDateTime from "@/components/LocalDateTime";
import { opponentLabel, throughLabel, eventEndMs, eventTypeName } from "@/lib/eventLabel";
import { activityCounts, activityParts } from "@/lib/parentActivity";
import { audienceFor } from "@/lib/audience";

export default async function TeamOverviewPage({ params }) {
  const { teamId } = await params;
  const supabase = await createClient();

  const [{ data: team }, players, events, announcements, photos, { data: activityRaw }] = await Promise.all([
    supabase.from("teams").select("*").eq("id", teamId).single(),
    supabase.from("players").select("id", { count: "exact", head: true }).eq("team_id", teamId),
    supabase.from("events").select("id", { count: "exact", head: true }).eq("team_id", teamId),
    supabase.from("announcements").select("id", { count: "exact", head: true }).eq("team_id", teamId),
    supabase.from("photos").select("id", { count: "exact", head: true }).eq("team_id", teamId),
    // What parents did on this team's site in the last 7 days (coaches of the
    // team only). Null until the team_parent_activity migration is applied;
    // the "This week" line is then left off.
    supabase.rpc("team_parent_activity", { p_team_id: teamId }),
  ]);
  // "parents", or "players" on an adult team (lib/audience.js).
  const who = audienceFor(team?.age_group);
  const activityParts7d = activityRaw ? activityParts(activityCounts(activityRaw), who) : null;

  // Next up: events that have not started, plus a multi-day tournament that is
  // still running (its last day is today or later). The day filter is a day
  // generous; eventEndMs() below makes the exact cut.
  const nowDate = new Date();
  const nowMs = nowDate.getTime();
  const nowIso = nowDate.toISOString();
  const yesterday = new Date(nowMs - 86_400_000).toISOString().slice(0, 10);
  const [{ data: nextRows }, { data: resultRows }] = await Promise.all([
    supabase
      .from("events")
      .select("id, event_type, opponent, is_home, title, location, starts_at, ends_on")
      .eq("team_id", teamId)
      .or(`starts_at.gte."${nowIso}",ends_on.gte."${yesterday}"`)
      .order("starts_at")
      .limit(8),
    supabase
      .from("events")
      .select("result")
      .eq("team_id", teamId)
      .not("result", "is", null),
  ]);

  const nextEvents = (nextRows || []).filter((e) => eventEndMs(e) >= nowMs).slice(0, 3);
  const record = computeRecord(resultRows || []);

  const stats = [
    { label: "Players", count: players.count ?? 0, href: "roster", icon: "📋" },
    { label: "Events", count: events.count ?? 0, href: "schedule", icon: "📅" },
    { label: "Posts", count: announcements.count ?? 0, href: "announcements", icon: "💬" },
    { label: "Photos", count: photos.count ?? 0, href: "photos", icon: "📸" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* SHARE CARD */}
      <div className="lg:col-span-2 bg-gradient-to-br from-green-500/[0.08] to-blue-500/[0.06] border border-green-500/20 rounded-2xl p-7">
        <h2 className="text-xl font-bold mb-1">SHARE YOUR TEAM SITE</h2>
        <p className="text-sm text-slate-400 mb-5">
          Text this to {who.many} — they open the link in any browser and enter the passcode. No app, no accounts.
        </p>
        <div className="grid sm:grid-cols-2 gap-4 mb-5">
          <div className="bg-black/20 rounded-xl px-5 py-4">
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Team Link</p>
            <p className="text-[var(--color-accent-blue)] font-semibold break-all">
              my-teamsports.com/team/{team.slug}
            </p>
          </div>
          <div className="bg-black/20 rounded-xl px-5 py-4">
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Passcode</p>
            <PasscodeManager teamId={team.id} passcode={team.passcode} />
          </div>
        </div>
        <CopyInviteButton team={{ slug: team.slug, passcode: team.passcode }} />
        {/* Proof the link is being used, or a nudge to send it. Only the
            admin page showed parent views before; the coach never saw them. */}
        {activityParts7d && (
          <p id="parent-activity" className="mt-5 pt-4 border-t border-white/[0.08] text-sm flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-xs uppercase tracking-widest text-slate-500 whitespace-nowrap">This week</span>
            {activityParts7d.length > 0 ? (
              <span className="font-semibold text-white">{activityParts7d.join(" · ")}</span>
            ) : (
              <span className="text-slate-400">No {who.one} visits yet. Text the link above to get them in.</span>
            )}
          </p>
        )}
      </div>

      {/* NEXT UP */}
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-7">
        {record.played > 0 && (
          <div className="flex items-center justify-between mb-5 bg-white/[0.04] rounded-xl px-4 py-3">
            <span className="text-xs uppercase tracking-widest text-slate-500">Season record</span>
            <span className="font-[family-name:var(--font-oswald)] text-2xl font-bold text-[var(--color-accent-green)]">
              {formatRecord(record)}
            </span>
          </div>
        )}
        <h2 className="text-lg font-bold mb-4">NEXT UP</h2>
        {!nextEvents || nextEvents.length === 0 ? (
          <p className="text-sm text-slate-500">
            Nothing scheduled.{" "}
            <Link href={`/dashboard/teams/${teamId}/schedule`} className="text-[var(--color-accent-blue)] hover:underline">
              Add a game →
            </Link>
          </p>
        ) : (
          <ul className="space-y-3">
            {nextEvents.map((e) => (
              <li key={e.id} className="text-sm">
                <p className="font-semibold text-white">
                  {e.event_type === "game" && e.opponent ? opponentLabel(e) : e.title || eventTypeName(e.event_type, "Event")}
                </p>
                {/* Formatted in the browser: this is a server component, and the
                    server clock is UTC, so formatting here showed times 5 hours off. */}
                <p className="text-slate-500">
                  <LocalDateTime iso={e.starts_at} />
                  {throughLabel(e) ? `, ${throughLabel(e)}` : ""}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* STAT LINKS */}
      {stats.map((s) => (
        <Link
          key={s.label}
          href={`/dashboard/teams/${teamId}/${s.href}`}
          className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 hover:border-blue-500/25 transition-all flex items-center gap-4"
        >
          <span className="text-3xl">{s.icon}</span>
          <div>
            <p className="font-[family-name:var(--font-oswald)] text-3xl font-bold text-white">{s.count}</p>
            <p className="text-sm text-slate-500">{s.label}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
