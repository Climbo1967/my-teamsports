import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "./LogoutButton";
import DashMenu from "./DashMenu";
import CoachDeviceMark from "./CoachDeviceMark";

// The root layout adds " | My-Team Sports" to this layout's title, so writing
// the suffix here made every coach page's tab read "Coach Dashboard | My-Team
// Sports | My-Team Sports". `absolute` is the title exactly as shown; the
// template is for the pages below that name themselves ("Admin", "Manual").
export const metadata = {
  title: { absolute: "Coach Dashboard | My-Team Sports", template: "%s | My-Team Sports" },
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default async function DashboardLayout({ children }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: isAdmin } = await supabase.rpc("is_admin");
  // League admins (commissioner/scheduler/scorer) get a Leagues entry. Empty
  // array for everyone else — no UI change for regular coaches.
  const { data: myLeagues } = await supabase.rpc("my_leagues");
  const hasLeagues = Array.isArray(myLeagues) && myLeagues.length > 0;

  return (
    <div className="min-h-screen bg-[var(--color-navy)]">
      <CoachDeviceMark />
      <nav className="relative bg-[var(--color-navy-mid)] border-b border-white/5 px-6 h-[70px] flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-3 shrink-0">
          <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-accent-blue)] to-blue-700 rounded-xl flex items-center justify-center">⚾</div>
          <span className="font-[family-name:var(--font-oswald)] font-bold text-lg tracking-wide text-white">
            MY-TEAM <span className="text-[var(--color-accent-blue)]">SPORTS</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-5 min-w-0 ml-5">
          <Link
            href="/dashboard/support"
            className="shrink-0 whitespace-nowrap text-sm font-semibold text-slate-300 border border-white/10 px-4 py-2 rounded-lg hover:bg-white/5 hover:text-white transition-colors"
          >
            🛟 Support
          </Link>
          {hasLeagues && (
            <Link
              href="/dashboard/leagues"
              className="shrink-0 whitespace-nowrap text-sm font-semibold text-amber-300 border border-amber-400/25 px-4 py-2 rounded-lg hover:bg-amber-400/10 transition-colors"
            >
              🏆 Leagues
            </Link>
          )}
          {isAdmin && (
            <Link
              href="/dashboard/admin"
              className="shrink-0 whitespace-nowrap text-sm font-semibold text-yellow-400 border border-yellow-500/25 px-4 py-2 rounded-lg hover:bg-yellow-500/10 transition-colors"
            >
              🛡️ Admin
            </Link>
          )}
          <Link
            href="/dashboard/account"
            className="hidden sm:block min-w-0 truncate text-sm text-slate-400 hover:text-white transition-colors"
            title={`Account: ${user.email}`}
          >
            👤 {user.email}
          </Link>
          <div className="shrink-0 whitespace-nowrap">
            <LogoutButton />
          </div>
        </div>
        <DashMenu isAdmin={!!isAdmin} hasLeagues={hasLeagues} email={user.email} />
      </nav>
      <main className="max-w-[1100px] mx-auto px-6 py-10">{children}</main>
    </div>
  );
}
