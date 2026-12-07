import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { accountDeletionState, BLOCK_MESSAGES, SUPPORT_EMAIL } from "@/lib/accountDeletion";
import DeleteAccount from "./DeleteAccount";

// The coach's own account: who is signed in, and how to delete the account.
// Reachable from the dashboard menu by every signed-in coach, with or without
// a team. The public explanation of deletion is at /delete-account.
export default async function AccountPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  // The dashboard layout has already sent a signed-out visitor to /login.
  if (!user) return null;

  const state = await accountDeletionState(createAdminClient(), user);
  const name = user.user_metadata?.full_name || null;

  return (
    <div className="max-w-2xl">
      <Link href="/dashboard" className="text-sm text-slate-400 hover:text-white transition-colors">
        &larr; My Teams
      </Link>
      <h1 className="text-3xl md:text-4xl font-bold mt-3 mb-6">ACCOUNT</h1>

      <div className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-6 mb-6">
        <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Signed in as</p>
        {name ? <p className="text-lg font-semibold text-white break-words">{name}</p> : null}
        <p className="text-slate-300 break-all">{user.email}</p>
        <p className="text-sm text-slate-500 mt-3">
          To change your password, log out and use{" "}
          <Link href="/forgot-password" className="text-[var(--color-accent-blue)] hover:underline">Forgot password</Link>.
        </p>
      </div>

      <div className="bg-white/[0.03] border border-red-500/20 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-white mb-1">DELETE ACCOUNT</h2>
        {!state.ok ? (
          <p className="text-sm text-slate-400">
            Account deletion is unavailable right now. Email{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[var(--color-accent-blue)] hover:underline">{SUPPORT_EMAIL}</a>.
          </p>
        ) : state.blocked ? (
          <p className="text-sm text-slate-400">{BLOCK_MESSAGES[state.blocked]}</p>
        ) : (
          <DeleteAccount email={user.email} teams={state.teams} />
        )}
        <p className="text-xs text-slate-500 mt-4">
          What is deleted and what is kept:{" "}
          <Link href="/delete-account" target="_blank" rel="noopener noreferrer" className="underline hover:text-white">my-teamsports.com/delete-account</Link>
        </p>
      </div>
    </div>
  );
}
