import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import SupportForm from "./SupportForm";

// Support from the main dashboard menu: reachable by every signed-in coach,
// including one who has not created a team yet. The per-team Support tab is
// unchanged; both post to /api/support.
export default async function DashboardSupportPage() {
  const supabase = await createClient();
  // RLS returns only this coach's teams (owned or assisting).
  const { data: teams } = await supabase.from("teams").select("id, name").order("name");

  return (
    <div className="max-w-2xl">
      <Link href="/dashboard" className="text-sm text-slate-400 hover:text-white transition-colors">
        &larr; My Teams
      </Link>
      <h1 className="text-3xl md:text-4xl font-bold mt-3 mb-6">SUPPORT</h1>
      <SupportForm teams={teams || []} />
    </div>
  );
}
