import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { createPasscodeClient, lockedOut, LOCKOUT_MSG } from "@/lib/supabase/passcode";
import { signMediaUrls } from "@/lib/media";
import { cleanTeamSlug, isTeamSlug } from "@/lib/teamSlug";
import { SPORT_EMOJI, sportLabel, computeRecord, formatRecord, hexToRgba, DEFAULT_TEAM_COLOR } from "@/lib/constants";
import PasscodeGate from "./PasscodeGate";
import CoachPreviewBar from "./CoachPreviewBar";
import TeamSiteSections from "./TeamSiteSections";
import LiveScoreBanner from "./LiveScoreBanner";
import PushOptIn from "./PushOptIn";
import ViewPing from "@/components/ViewPing";
import { audienceFor } from "@/lib/audience";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  // `absolute` so the root template doesn't append the site name twice; no
  // canonical (the root's "/" would otherwise be inherited onto every team).
  // The team's own install manifest, so "Add to Home Screen" from here makes
  // an app that opens on this team (manifest.webmanifest/route.js).
  const clean = cleanTeamSlug(slug);
  return {
    title: { absolute: "Team Site | My-Team Sports" },
    robots: { index: false, follow: false },
    alternates: { canonical: null },
    ...(isTeamSlug(clean) ? { manifest: `/team/${clean}/manifest.webmanifest` } : {}),
  };
}

export default async function TeamPage({ params, searchParams }) {
  const { slug } = await params;
  const { from } = (await searchParams) || {};
  const normalizedSlug = String(slug).toLowerCase();

  // A link that was retyped or reformatted (typographic dashes for hyphens, a
  // trailing period) matches no team, and the passcode form then refuses the
  // right passcode. Send it to the address we issued (lib/teamSlug.js).
  const cleanedSlug = cleanTeamSlug(slug);
  if (cleanedSlug !== normalizedSlug && isTeamSlug(cleanedSlug)) {
    redirect(`/team/${cleanedSlug}`);
  }

  const cookieStore = await cookies();
  const passcode = cookieStore.get(`team_access_${normalizedSlug}`)?.value;

  const supabase = await createClient();

  // Parent reads go through the passcode client so the database's wrong-guess
  // throttle is keyed by the parent's own IP, not Vercel's (lib/supabase/passcode.js).
  const hdrs = await headers();
  const viewerIp = (hdrs.get("x-forwarded-for") || "").split(",")[0].trim() || hdrs.get("x-real-ip") || "unknown";
  const passcodeClient = await createPasscodeClient(viewerIp);

  let site = null;
  let gateNotice = null;
  if (passcode) {
    const { data, error } = await passcodeClient.rpc("get_team_site", {
      p_slug: normalizedSlug,
      p_passcode: passcode,
    });
    site = data;
    // Locked out: say so instead of silently showing the passcode form.
    if (lockedOut(error)) gateNotice = LOCKOUT_MSG;
  }

  // Coach preview: a signed-in coach of this team (owner or assistant) sees
  // their own site without typing the parent passcode. RLS on `teams` is the
  // authorization — the row only comes back if the current user is a coach of
  // it. The coach gets the same access cookie parents have (set by
  // /api/team-access/coach, since a page can't set cookies), so the Team
  // Board, RSVP, live score and parent upload all work in the preview too.
  let coachPreview = null;
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) {
    const { data: own } = await supabase
      .from("teams")
      .select("id, passcode, age_group")
      .eq("slug", normalizedSlug)
      .maybeSingle();
    if (own?.passcode) {
      coachPreview = { teamId: own.id, passcode: own.passcode, many: audienceFor(own.age_group).many };
      const cookieMatches = passcode && passcode.toUpperCase().trim() === String(own.passcode).toUpperCase().trim();
      if (!site || !cookieMatches) {
        // No cookie, or a stale one from before a passcode change. Go set it,
        // unless we just came from there (cookies blocked): then render the
        // preview from the coach's own passcode and leave the gated parts off.
        if (from !== "coach") {
          redirect(`/api/team-access/coach?slug=${encodeURIComponent(normalizedSlug)}`);
        }
        const { data } = await passcodeClient.rpc("get_team_site", {
          p_slug: normalizedSlug,
          p_passcode: own.passcode,
        });
        if (data) site = data;
      }
    }
  }

  if (!site) {
    return <PasscodeGate slug={normalizedSlug} notice={gateNotice} />;
  }

  // The bucket is private and the RPC returns stored object paths — turn the
  // logo, player headshots, and gallery photos into signed URLs in one batch
  // before anything renders.
  const admin = createAdminClient();
  const players = site.players || [];
  const photos = site.photos || [];
  const values = [site.team.logo_url, ...players.map((p) => p.photo_url), ...photos.map((ph) => ph.url)];
  const signed = await signMediaUrls(admin, values, undefined, { teamId: site.team.id });
  site = {
    ...site,
    team: { ...site.team, logo_url: signed[0] },
    players: players.map((p, i) => ({ ...p, photo_url: signed[1 + i] })),
    photos: photos.map((ph, i) => ({ ...ph, url: signed[1 + players.length + i] })),
  };

  const emoji = SPORT_EMOJI[site.team.sport] || "🏆";
  const record = computeRecord(site.events);
  const teamColor = site.team.primary_color || DEFAULT_TEAM_COLOR;

  return (
    <div className="min-h-screen bg-[var(--color-navy)]">
      {/* Coach previews don't count as parent views. */}
      {coachPreview ? (
        <CoachPreviewBar teamId={coachPreview.teamId} passcode={coachPreview.passcode} many={coachPreview.many} />
      ) : (
        <ViewPing pageKey="team" teamSlug={normalizedSlug} />
      )}
      {/* TEAM HEADER */}
      <header className="relative bg-gradient-to-b from-[#0d1f3c] to-[var(--color-navy)] border-b border-white/5 px-6 py-14 text-center overflow-hidden">
        <div className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: teamColor }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[120%] h-full" style={{ background: `radial-gradient(ellipse at top, ${hexToRgba(teamColor, 0.12)}, transparent 70%)` }} />
        <div className="relative">
          {site.team.logo_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={site.team.logo_url}
              alt={site.team.name}
              className="w-24 h-24 mx-auto mb-4 rounded-2xl object-cover border border-white/10 shadow-xl"
            />
          ) : (
            <div className="text-6xl mb-4">{emoji}</div>
          )}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">{site.team.name.toUpperCase()}</h1>
          <p className="text-slate-400 mt-2 capitalize">
            {sportLabel(site.team.sport)}{site.team.season ? ` · ${site.team.season}` : ""}
          </p>
          {record.played > 0 && (
            <div className="inline-flex items-center gap-2 mt-4 bg-white/[0.05] border border-white/10 rounded-full px-5 py-2">
              <span className="text-xs uppercase tracking-widest text-slate-500">Record</span>
              <span className="font-[family-name:var(--font-oswald)] text-xl font-bold text-[var(--color-accent-green)]">
                {formatRecord(record)}
              </span>
            </div>
          )}
        </div>
      </header>

      <LiveScoreBanner slug={normalizedSlug} teamName={site.team.name} />

      <PushOptIn slug={normalizedSlug} teamName={site.team.name} />

      <TeamSiteSections site={site} slug={normalizedSlug} emoji={emoji} />

      <footer className="px-6 py-10 text-center border-t border-white/5">
        <p className="text-xs text-slate-600">
          Powered by{" "}
          <a href="https://my-teamsports.com" className="font-semibold text-slate-500 hover:text-slate-400">
            MY-TEAM SPORTS.com
          </a>
        </p>
      </footer>
    </div>
  );
}
