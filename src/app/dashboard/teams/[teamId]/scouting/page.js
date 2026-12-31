"use client";

// The Scouting tab: one report per opponent, for every sport.
//
// Until 2026-12-31 this tab only held hit charts for baseball and softball
// and told every other sport to change sport, while the page that brings the
// most coaches in from search is the printable scouting report. A coach now
// fills the same report in here, on a phone, and it stays for the rematch.
// Baseball and softball keep their hit charts underneath.

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { SCOREKEEPER_SPORTS } from "@/lib/constants";
import { Button, Card, ErrorText, Input, Label, Spinner } from "@/components/ui";
import { confirmDialog } from "@/components/confirm";
import { opponentLabel } from "@/lib/eventLabel";
import { formFor, normOpponent, reportSummary, localDay, dayLabel } from "@/lib/scouting";
import HitterTendencies from "./HitterTendencies";

export default function ScoutingPage({ params }) {
  const { teamId } = use(params);
  const router = useRouter();
  const supabase = createClient();
  const base = `/dashboard/teams/${teamId}/scouting`;

  const [team, setTeam] = useState(undefined);
  const [reports, setReports] = useState(null);
  const [games, setGames] = useState([]);        // upcoming games with an opponent
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  const fetchData = useCallback(async () => {
    const [{ data: t }, { data: rows, error: err }, { data: evs }] = await Promise.all([
      supabase.from("teams").select("name, sport").eq("id", teamId).single(),
      supabase.from("scouting_reports")
        .select("id, opponent, sport, scouted_on, data, ai_plan_at, updated_at")
        .eq("team_id", teamId).order("updated_at", { ascending: false }),
      supabase.from("events")
        .select("id, event_type, opponent, is_home, starts_at")
        .eq("team_id", teamId).eq("event_type", "game").order("starts_at"),
    ]);
    return { t, rows, err, evs, loadedAt: Date.now() };
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  const apply = useCallback(({ t, rows, err, evs, loadedAt }) => {
    setTeam(t || null);
    if (err) setError("Scouting reports could not be loaded. Refresh the page to try again.");
    setReports(rows || []);
    setGames((evs || []).filter((e) => e.opponent && new Date(e.starts_at).getTime() >= loadedAt));
  }, []);

  const load = useCallback(async () => { apply(await fetchData()); }, [fetchData, apply]);

  useEffect(() => {
    let live = true;
    fetchData().then((d) => {
      if (!live) return;
      apply(d);
      // Arriving from "Scout them" on the Schedule tab: open the box with the
      // opponent already typed. Nothing is created until the coach says so.
      const want = new URLSearchParams(window.location.search).get("opponent");
      if (want) { setName(want.slice(0, 80)); setAdding(true); }
    });
    return () => { live = false; };
  }, [fetchData, apply]);

  async function create(opponent, from = null) {
    const clean = String(opponent || "").trim().slice(0, 80);
    if (!clean) { setError("Type the opponent's name first."); return; }
    setBusy(true); setError(null);
    const { data, error: err } = await supabase.from("scouting_reports")
      .insert({
        team_id: teamId,
        opponent: clean,
        sport: team?.sport || null,
        scouted_on: localDay(),
        data: from?.data || {},
      })
      .select("id").single();
    setBusy(false);
    if (err || !data) { setError("That report could not be started. Try again."); return; }
    router.push(`${base}/${data.id}`);
  }

  async function remove(r) {
    const ok = await confirmDialog({
      title: "Delete this scouting report?",
      message: `Your report on ${r.opponent} will be gone for good, along with its AI game plan.`,
      confirmLabel: "Delete report",
      danger: true,
    });
    if (!ok) return;
    const { error: err } = await supabase.from("scouting_reports").delete().eq("id", r.id);
    if (err) setError("That report could not be deleted. Try again.");
    load();
  }

  if (team === undefined || reports === null) return <Spinner />;

  const sport = team?.sport || "other";
  const form = formFor(sport);
  const byOpponent = new Map();
  for (const r of reports) {
    const k = normOpponent(r.opponent);
    if (k && !byOpponent.has(k)) byOpponent.set(k, r); // newest first
  }
  // The next game against each opponent, soonest first.
  const nextGame = new Map();
  for (const g of games) {
    const k = normOpponent(g.opponent);
    if (k && !nextGame.has(k)) nextGame.set(k, g);
  }
  const comingUp = [...nextGame.entries()].slice(0, 6);
  const gameDay = (g) => new Date(g.starts_at).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="min-w-[220px] flex-1">
          <h2 className="text-xl font-bold mb-1">📈 Scouting reports</h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            One report per opponent. Fill it in on your phone from {form.watch}, open it again before the rematch, and print it on one page for the bench.
          </p>
        </div>
        {!adding && <Button variant="green" onClick={() => { setAdding(true); setError(null); }}>+ New report</Button>}
      </div>

      <ErrorText>{error}</ErrorText>

      {adding && (
        <Card className="border-green-500/25 mb-6">
          <form
            onSubmit={(e) => { e.preventDefault(); create(name); }}
            className="flex flex-wrap items-end gap-3"
          >
            <div className="flex-1 min-w-[220px]">
              <Label>Who are you scouting?</Label>
              <Input
                id="scout-opponent" autoFocus value={name} maxLength={80}
                onChange={(e) => setName(e.target.value)} placeholder="Opponent's name"
                list="scout-opponents"
              />
              <datalist id="scout-opponents">
                {comingUp.map(([k, g]) => <option key={k} value={g.opponent} />)}
              </datalist>
            </div>
            <Button variant="green" type="submit" disabled={busy}>{busy ? "Starting..." : "Start report"}</Button>
            <Button variant="ghost" type="button" onClick={() => { setAdding(false); setName(""); }}>Cancel</Button>
          </form>
        </Card>
      )}

      {comingUp.length > 0 && (
        <div className="mb-6" id="scout-coming-up">
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">Coming up on your schedule</p>
          <div className="flex flex-wrap gap-2">
            {comingUp.map(([k, g]) => {
              const r = byOpponent.get(k);
              return r ? (
                <Link key={k} href={`${base}/${r.id}`}
                  className="px-3 py-2 rounded-lg text-sm border bg-green-500/10 border-green-500/30 text-green-300 hover:border-green-400/60 no-underline">
                  {opponentLabel(g)} · {gameDay(g)} <span className="font-semibold">· Report ready →</span>
                </Link>
              ) : (
                <button key={k} type="button" disabled={busy} onClick={() => create(g.opponent)}
                  className="px-3 py-2 rounded-lg text-sm border bg-white/[0.05] border-white/10 text-slate-300 hover:border-white/25">
                  {opponentLabel(g)} · {gameDay(g)} <span className="font-semibold text-[var(--color-accent-blue)]">· Scout them →</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {reports.length === 0 ? (
        <div className="bg-white/[0.02] border border-dashed border-white/[0.08] rounded-2xl p-8 md:p-10" id="scout-empty">
          <div className="text-4xl mb-3">📈</div>
          <p className="text-white font-semibold mb-2">No scouting reports yet.</p>
          <p className="text-slate-400 text-sm max-w-xl mb-4">
            Watch your next opponent for one game and fill this in as you go: their key players and how you handle each one, what they run, what they can&apos;t handle, and three keys for your team. It takes about five minutes and needs no stats.
          </p>
          <ul className="text-slate-400 text-sm space-y-1.5 mb-5 list-disc pl-5 max-w-xl">
            <li>Saved with your team, so it is there when you play them again.</li>
            <li>Prints on one page for the bench.</li>
            <li>Your other coaches can open and add to it.</li>
            <li>The AI Coach turns it into a game plan and a practice plan.</li>
          </ul>
          {!adding && <Button variant="green" onClick={() => setAdding(true)}>Start your first report</Button>}
        </div>
      ) : (
        <div className="space-y-3" id="scout-list">
          {reports.map((r) => {
            const g = nextGame.get(normOpponent(r.opponent));
            return (
              <div key={r.id} className="bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <Link href={`${base}/${r.id}`} className="flex-1 min-w-[200px] no-underline">
                  <p className="font-semibold text-white">
                    {r.opponent}
                    {r.ai_plan_at && <span className="ml-2 text-[10px] uppercase tracking-wide bg-purple-500/15 text-purple-300 rounded px-1.5 py-0.5 align-middle">Game plan</span>}
                  </p>
                  <p className="text-sm text-slate-400">
                    {r.scouted_on ? `Scouted ${dayLabel(r.scouted_on)} · ` : ""}{reportSummary(r.data, r.sport || sport)}
                  </p>
                  {g && <p className="text-xs text-green-400 mt-0.5">You play them {gameDay(g)}</p>}
                </Link>
                <div className="flex flex-wrap gap-3 items-center text-xs">
                  <Link href={`${base}/${r.id}`} className="text-[var(--color-accent-blue)] hover:underline font-semibold">Open</Link>
                  <a href={`${base}/${r.id}/print`} target="_blank" rel="noreferrer" className="text-slate-300 hover:underline">Print</a>
                  <button type="button" disabled={busy} onClick={() => create(r.opponent, r)} className="text-slate-300 hover:underline" title="Start a new report on this opponent from a copy of this one">Scout again</button>
                  <button type="button" onClick={() => remove(r)} className="text-red-400 hover:underline">Delete</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {SCOREKEEPER_SPORTS.includes(sport) && (
        <div className="mt-12 pt-8 border-t border-white/10">
          <HitterTendencies teamId={teamId} />
        </div>
      )}
    </div>
  );
}
