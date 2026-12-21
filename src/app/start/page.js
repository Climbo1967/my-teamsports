// The page the installed app opens on (manifest start_url). It shows nothing
// to most people: it reads which cookies exist and sends them on. See
// lib/appStart.js for the rules. Two cases draw a page: a device that has
// opened several team sites (a short list), and the login page's "Parent or
// player?" link on a device that has opened none.
import Link from "next/link";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createPasscodeClient } from "@/lib/supabase/passcode";
import { SPORT_EMOJI } from "@/lib/constants";
import { slugLabel, startDestination } from "@/lib/appStart";

export const metadata = {
  title: { absolute: "My-Team Sports" },
  robots: { index: false, follow: false },
  alternates: { canonical: null },
};
export const dynamic = "force-dynamic";

// The team's real name, read the same way its site reads it (with the
// passcode this device already holds). A stale passcode just falls back to a
// label made from the address; the link then shows the passcode form.
async function teamChoices(slugs, cookieStore) {
  const hdrs = await headers();
  const ip = (hdrs.get("x-forwarded-for") || "").split(",")[0].trim() || hdrs.get("x-real-ip") || "unknown";
  const client = await createPasscodeClient(ip);
  return Promise.all(
    slugs.map(async (slug) => {
      const fallback = { slug, name: slugLabel(slug), emoji: "🏅" };
      const passcode = cookieStore.get(`team_access_${slug}`)?.value;
      if (!passcode) return fallback;
      try {
        const { data } = await client.rpc("get_team_site", { p_slug: slug, p_passcode: passcode });
        const team = data?.team;
        if (!team?.name) return fallback;
        return { slug, name: team.name, emoji: SPORT_EMOJI[team.sport] || "🏅" };
      } catch {
        return fallback;
      }
    })
  );
}

function Shell({ children }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-b from-[var(--color-navy)] to-[var(--color-navy-mid)]">
      <div className="w-full max-w-md">
        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="w-11 h-11 bg-gradient-to-br from-[var(--color-accent-blue)] to-blue-700 rounded-xl flex items-center justify-center text-lg">⚾</div>
          <span className="font-[family-name:var(--font-oswald)] font-bold text-xl tracking-wide text-white">
            MY-TEAM <span className="text-[var(--color-accent-blue)]">SPORTS</span>
          </span>
        </div>
        <div className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-8">{children}</div>
        <p className="text-sm text-slate-500 text-center mt-6">
          Coach?{" "}
          <Link href="/login" className="text-[var(--color-accent-blue)] hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}

export default async function StartPage({ searchParams }) {
  const { as } = (await searchParams) || {};
  const cookieStore = await cookies();
  const names = cookieStore.getAll().map((c) => c.name);
  const dest = startDestination(names, { asParent: as === "parent" });

  if (dest.kind === "dashboard") redirect("/dashboard");
  if (dest.kind === "login") redirect("/login");
  if (dest.kind === "team") redirect(`/team/${dest.slug}`);

  if (dest.kind === "choose") {
    const teams = await teamChoices(dest.slugs, cookieStore);
    return (
      <Shell>
        <h1 id="start-title" className="text-2xl font-bold text-center mb-2">YOUR TEAMS</h1>
        <p className="text-sm text-slate-400 text-center mb-6">Pick the team you want to open.</p>
        <ul className="space-y-3">
          {teams.map((t) => (
            <li key={t.slug}>
              <a
                href={`/team/${t.slug}`}
                className="flex items-center gap-3 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3.5 hover:border-white/20 hover:bg-white/[0.06] transition-colors"
              >
                <span className="text-xl shrink-0" aria-hidden="true">{t.emoji}</span>
                <span className="font-semibold text-white min-w-0 break-words">{t.name}</span>
                <span className="ml-auto text-slate-500 shrink-0" aria-hidden="true">→</span>
              </a>
            </li>
          ))}
        </ul>
      </Shell>
    );
  }

  // asParent, and this device has not opened a team site.
  return (
    <Shell>
      <h1 id="start-title" className="text-2xl font-bold text-center mb-3">OPEN YOUR TEAM&apos;S LINK</h1>
      <p className="text-sm text-slate-400 text-center">
        No team is saved on this device yet. Open the link your coach sent and enter the passcode once.
        To put your team on your home screen, add it from that page.
      </p>
    </Shell>
  );
}
