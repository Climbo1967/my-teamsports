import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { signMediaUrl } from "@/lib/media";
import { SPORT_EMOJI, sportLabel } from "@/lib/constants";
import TeamTabs from "./TeamTabs";
import BillingGate from "./BillingGate";
import CountedLink from "@/components/CountedLink";
import { teamAccess } from "@/lib/pricing";
import { isAdultAgeGroup } from "@/lib/audience";
import { trialLine } from "@/lib/trialLine";
import { AudienceProvider } from "@/components/Audience";

export default async function TeamManageLayout({ children, params }) {
  const { teamId } = await params;
  const supabase = await createClient();

  const { data: team } = await supabase
    .from("teams")
    .select("id, slug, name, sport, season, age_group, passcode, logo_url, paid_through, ai_paid_through, trial_ends_at, ai_enabled, board_enabled, league_id")
    .eq("id", teamId)
    .single();

  if (!team) notFound(); // RLS hides teams the coach doesn't own

  // League teams only: one RPC for league/school/division + coverage dates.
  // Solo teams (league_id null — every team today) skip the call entirely.
  let league = null;
  if (team.league_id) {
    const { data } = await supabase.rpc("team_league_info", { p_team_id: team.id });
    league = data || null;
  }

  // logo_url stores a private-bucket path; sign it for this render.
  const logoSrc = await signMediaUrl(createAdminClient(), team.logo_url, undefined, { teamId: team.id });

  const access = teamAccess(team, new Date(), league);
  // Free-trial strip under the team name (lib/trialLine.js); null for paid,
  // league-covered and locked teams.
  const trial = trialLine(team, new Date(), league);

  // "parents" or "players" on every page under this team (lib/audience.js).
  return (
    <AudienceProvider adult={isAdultAgeGroup(team.age_group)}>
    <div>
      <div className="flex flex-wrap items-center gap-4 mb-6">
        {logoSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={logoSrc} alt={team.name} className="w-14 h-14 rounded-xl object-cover border border-white/10" />
        ) : (
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-700/20 border border-white/10 flex items-center justify-center text-3xl">
            {SPORT_EMOJI[team.sport] || "🏆"}
          </div>
        )}
        <div className="flex-1 min-w-[200px]">
          <div className="flex flex-wrap items-baseline gap-x-3">
            <h1 className="text-2xl md:text-3xl font-bold">{team.name.toUpperCase()}</h1>
            {/* Settings is the last of 15 tabs; coaches re-created a team
                rather than find it. Hidden while the dashboard is locked. */}
            {access.active && (
              <Link
                href={`/dashboard/teams/${team.id}/settings`}
                className="text-xs text-slate-500 hover:text-white transition-colors whitespace-nowrap"
              >
                ✏️ Edit team
              </Link>
            )}
          </div>
          <p className="text-sm text-slate-500 capitalize">
            {sportLabel(team.sport)}{team.season ? ` · ${team.season}` : ""}{team.age_group ? ` · ${team.age_group}` : ""}
          </p>
          {league && (
            <p className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 font-semibold text-amber-300">
                🏆 {league.league.short_name || league.league.name}
              </span>
              {league.division?.name && (
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-slate-300">
                  {league.division.name}
                </span>
              )}
              {league.school?.name && (
                <span className="text-slate-500">{league.school.name}</span>
              )}
              {league.league.is_public && (
                <Link href={`/leagues/${league.league.slug}`} target="_blank" className="text-[var(--color-accent-blue)] hover:underline">
                  League standings ↗
                </Link>
              )}
            </p>
          )}
        </div>
        <CountedLink
          counterKey="team_site_viewed"
          href={`/team/${team.slug}`}
          target="_blank"
          className="text-sm font-medium text-[var(--color-accent-blue)] border border-blue-500/25 px-4 py-2 rounded-lg hover:bg-blue-500/10 transition-colors"
        >
          View public site ↗
        </CountedLink>
      </div>

      {trial && (
        <p
          id="trial-line"
          className={`mb-5 rounded-lg border px-4 py-2.5 text-sm flex flex-wrap items-baseline gap-x-3 gap-y-1 ${
            trial.tone === "soon"
              ? "border-yellow-400/30 bg-yellow-400/[0.07] text-yellow-100"
              : "border-white/[0.06] bg-white/[0.02] text-slate-400"
          }`}
        >
          <span>{trial.text}</span>
          <Link
            href={`/dashboard/teams/${team.id}/billing`}
            className={`font-semibold whitespace-nowrap hover:underline ${
              trial.tone === "soon" ? "text-yellow-300" : "text-[var(--color-accent-blue)]"
            }`}
          >
            {trial.cta} →
          </Link>
        </p>
      )}

      <TeamTabs teamId={team.id} showBoard={team.board_enabled} />

      <div className="mt-8">
        {/* trialOnly: never had a Season Pass and not a league team, so the
            lock card says the free trial ended instead of "expired / renew". */}
        <BillingGate
          teamId={team.id}
          expired={!access.active}
          trialOnly={!team.paid_through && !team.league_id}
        >
          {children}
        </BillingGate>
      </div>
    </div>
    </AudienceProvider>
  );
}
