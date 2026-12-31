"use client";

// Shot charts for a basketball team: one chart per game, plus the whole
// season added up. Second view under the Scorekeeper tab.
//
// Why it exists: the printable shot chart brings coaches in from search and
// the app had no shot chart until 2026-12-31. Staff only.

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button, Card, ErrorText, Input, Label, Spinner } from "@/components/ui";
import { confirmDialog } from "@/components/confirm";
import { opponentLabel } from "@/lib/eventLabel";
import ShotCourt from "@/components/ShotCourt";
import {
  GROUPS, cleanShots, cleanTitle, tally, byPlayer, chartSummary, readout, pctText, localDay, dayLabel,
} from "@/lib/shotChart";
import ScoreNav from "../ScoreNav";

const DAY = 24 * 60 * 60 * 1000;

export default function ShotChartsPage({ params }) {
  const { teamId } = use(params);
  const router = useRouter();
  const supabase = createClient();
  const base = `/dashboard/teams/${teamId}/scorekeeper/shot-chart`;

  const [team, setTeam] = useState(undefined);
  const [charts, setCharts] = useState(null);
  const [players, setPlayers] = useState([]);
  const [games, setGames] = useState([]); // games near today, nearest first
  const [error, setError] = useState(null);
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [day, setDay] = useState("");
  const [busy, setBusy] = useState(false);

  const fetchData = useCallback(async () => {
    const [{ data: t }, { data: rows, error: err }, { data: evs }, { data: roster }] = await Promise.all([
      supabase.from("teams").select("name, sport").eq("id", teamId).single(),
      supabase.from("shot_charts")
        .select("id, title, played_on, event_id, shots, updated_at")
        .eq("team_id", teamId).order("played_on", { ascending: false }).order("created_at", { ascending: false }),
      supabase.from("events")
        .select("id, event_type, opponent, is_home, starts_at")
        .eq("team_id", teamId).eq("event_type", "game").order("starts_at"),
      supabase.from("players").select("id, name, jersey_number").eq("team_id", teamId).order("sort_order").order("name"),
    ]);
    return { t, rows, err, evs, roster, loadedAt: Date.now() };
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  const apply = useCallback(({ t, rows, err, evs, roster, loadedAt }) => {
    setTeam(t || null);
    if (err) setError("Shot charts could not be loaded. Refresh the page to try again.");
    setCharts(rows || []);
    setPlayers(roster || []);
    // Games from the last 10 days through the next 14, the nearest to today first.
    const near = (evs || [])
      .map((e) => ({ ...e, ms: new Date(e.starts_at).getTime() }))
      .filter((e) => e.ms >= loadedAt - 10 * DAY && e.ms <= loadedAt + 14 * DAY)
      .sort((a, b) => Math.abs(a.ms - loadedAt) - Math.abs(b.ms - loadedAt));
    setGames(near.slice(0, 6));
  }, []);

  const load = useCallback(async () => { apply(await fetchData()); }, [fetchData, apply]);

  useEffect(() => {
    let live = true;
    fetchData().then((d) => { if (live) apply(d); });
    return () => { live = false; };
  }, [fetchData, apply]);

  async function create(row) {
    const clean = cleanTitle(row.title);
    if (!clean) { setError("Type who you played, or what the chart is for."); return; }
    setBusy(true); setError(null);
    const { data, error: err } = await supabase.from("shot_charts")
      .insert({ team_id: teamId, title: clean, played_on: row.played_on || localDay(), event_id: row.event_id || null, shots: [] })
      .select("id").single();
    setBusy(false);
    if (err || !data) { setError("That chart could not be started. Try again."); return; }
    router.push(`${base}/${data.id}`);
  }

  async function remove(c) {
    const ok = await confirmDialog({
      title: "Delete this shot chart?",
      message: `The chart "${c.title}" and every shot on it will be gone for good.`,
      confirmLabel: "Delete chart",
      danger: true,
    });
    if (!ok) return;
    const { error: err } = await supabase.from("shot_charts").delete().eq("id", c.id);
    if (err) setError("That chart could not be deleted. Try again.");
    load();
  }

  if (team === undefined || charts === null) return <Spinner />;

  if ((team?.sport || "other") !== "basketball") {
    return (
      <div className="bg-white/[0.02] border border-dashed border-white/[0.08] rounded-2xl p-10 text-center" id="shot-not-basketball">
        <div className="text-4xl mb-3">🏀</div>
        <p className="text-slate-400">The shot chart is for basketball teams.</p>
        <Link href={`/dashboard/teams/${teamId}/scorekeeper`} className="inline-block mt-3 text-[var(--color-accent-blue)] font-semibold">← Back to the Scorekeeper</Link>
      </div>
    );
  }

  const chartFor = new Map();
  for (const c of charts) if (c.event_id && !chartFor.has(c.event_id)) chartFor.set(c.event_id, c);
  const gameDay = (g) => new Date(g.starts_at).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  const gameTitle = (g) => (g.opponent ? opponentLabel(g) : `Game ${gameDay(g)}`);

  const seasonShots = charts.flatMap((c) => cleanShots(c.shots));
  const season = tally(seasonShots);
  const seasonPlayers = byPlayer(seasonShots, players);
  const gamesCharted = charts.filter((c) => cleanShots(c.shots).length > 0).length;

  return (
    <div>
      <ScoreNav teamId={teamId} current="shots" />

      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="min-w-[220px] flex-1">
          <h2 className="text-xl font-bold mb-1">🎯 Shot chart</h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Tap the court for every shot: where it was taken, made or missed, and who took it. The app adds up the 12 zones, so by halftime you know where your points come from. Only you and your coaches see it.
          </p>
        </div>
        {!adding && <Button variant="green" onClick={() => { setAdding(true); setError(null); setDay(localDay()); }}>+ New chart</Button>}
      </div>

      <ErrorText>{error}</ErrorText>

      {adding && (
        <Card className="border-green-500/25 mb-6">
          <form onSubmit={(e) => { e.preventDefault(); create({ title, played_on: day }); }} className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[220px]">
              <Label>Who did you play, or what is this chart for?</Label>
              <Input id="shot-title" autoFocus value={title} maxLength={80} onChange={(e) => setTitle(e.target.value)} placeholder="vs Tigers, scrimmage, practice" />
            </div>
            <div>
              <Label>Date</Label>
              <Input id="shot-day" type="date" value={day} onChange={(e) => setDay(e.target.value)} />
            </div>
            <Button variant="green" type="submit" disabled={busy}>{busy ? "Starting..." : "Start chart"}</Button>
            <Button variant="ghost" type="button" onClick={() => { setAdding(false); setTitle(""); }}>Cancel</Button>
          </form>
        </Card>
      )}

      {games.length > 0 && (
        <div className="mb-6" id="shot-games">
          <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">From your schedule</p>
          <div className="flex flex-wrap gap-2">
            {games.map((g) => {
              const c = chartFor.get(g.id);
              return c ? (
                <Link key={g.id} href={`${base}/${c.id}`}
                  className="px-3 py-2 rounded-lg text-sm border bg-green-500/10 border-green-500/30 text-green-300 hover:border-green-400/60 no-underline">
                  {g.opponent ? opponentLabel(g) : "Game"} · {gameDay(g)} <span className="font-semibold">· Open chart →</span>
                </Link>
              ) : (
                <button key={g.id} type="button" disabled={busy}
                  onClick={() => create({ title: gameTitle(g), played_on: localDay(new Date(g.starts_at)), event_id: g.id })}
                  className="px-3 py-2 rounded-lg text-sm border bg-white/[0.05] border-white/10 text-slate-300 hover:border-white/25">
                  {g.opponent ? opponentLabel(g) : "Game"} · {gameDay(g)} <span className="font-semibold text-[var(--color-accent-blue)]">· Chart it →</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {charts.length === 0 ? (
        <div className="bg-white/[0.02] border border-dashed border-white/[0.08] rounded-2xl p-8 md:p-10" id="shot-empty">
          <div className="text-4xl mb-3">🎯</div>
          <p className="text-white font-semibold mb-2">No shot charts yet.</p>
          <p className="text-slate-400 text-sm max-w-xl mb-4">
            Hand the phone to an assistant or a player who isn&apos;t dressed. For every shot they tap the spot on the court, then Made or Missed. That is the whole job.
          </p>
          <ul className="text-slate-400 text-sm space-y-1.5 mb-5 list-disc pl-5 max-w-xl">
            <li>Makes, attempts and percent for each of the 12 zones, added up for you.</li>
            <li>By quarter and by player, so you can see what changed and who is taking which shots.</li>
            <li>Every game adds to a season chart.</li>
            <li>Prints on one page for the film session without film.</li>
          </ul>
          {!adding && <Button variant="green" onClick={() => { setAdding(true); setDay(localDay()); }}>Start your first chart</Button>}
        </div>
      ) : (
        <>
          <div className="space-y-3" id="shot-list">
            {charts.map((c) => (
              <div key={c.id} className="bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <Link href={`${base}/${c.id}`} className="flex-1 min-w-[200px] no-underline">
                  <p className="font-semibold text-white">{c.title}</p>
                  <p className="text-sm text-slate-400">{c.played_on ? `${dayLabel(c.played_on)} · ` : ""}{chartSummary(c.shots)}</p>
                </Link>
                <div className="flex flex-wrap gap-3 items-center text-xs">
                  <Link href={`${base}/${c.id}`} className="text-[var(--color-accent-blue)] hover:underline font-semibold">Open</Link>
                  <Link href={`${base}/${c.id}/print`} className="text-slate-300 hover:underline">Print</Link>
                  <button type="button" onClick={() => remove(c)} className="text-red-400 hover:underline">Delete</button>
                </div>
              </div>
            ))}
          </div>

          {season.att > 0 && (
            <div className="mt-10 pt-8 border-t border-white/10" id="shot-season">
              <h3 className="text-lg font-bold mb-1">Season so far</h3>
              <p className="text-slate-400 text-sm mb-4">
                Every charted game added together: {season.att} shot{season.att === 1 ? "" : "s"} in {gamesCharted} game{gamesCharted === 1 ? "" : "s"}, {season.made} made ({pctText(season.made, season.att)}).
              </p>
              <div className="grid md:grid-cols-2 gap-6 items-start">
                <div className="max-w-[520px]">
                  <ShotCourt id="shot-season-court" mode="zones" zoneTally={season.zones} title="Season shot chart by zone" />
                </div>
                <div>
                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {GROUPS.map((g) => (
                      <div key={g.key} className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
                        <p className="text-[11px] text-slate-500">{g.label}</p>
                        <p className="font-bold text-white tabular-nums">{season.groups[g.key].made} of {season.groups[g.key].att}</p>
                        <p className="text-xs text-slate-400">{pctText(season.groups[g.key].made, season.groups[g.key].att)}</p>
                      </div>
                    ))}
                  </div>
                  {readout(season).map((line, i) => <p key={i} className="text-sm text-slate-300 mb-2">{line}</p>)}
                  <table className="w-full text-sm mt-3" id="shot-season-players">
                    <thead>
                      <tr className="text-slate-500 text-xs text-left">
                        <th className="font-medium py-1">Shooter</th>
                        <th className="font-medium py-1 text-right">Made</th>
                        <th className="font-medium py-1 text-right">%</th>
                        <th className="font-medium py-1 text-right">Threes</th>
                      </tr>
                    </thead>
                    <tbody>
                      {seasonPlayers.map((r) => (
                        <tr key={r.id || "none"} className="border-t border-white/[0.05]">
                          <td className="py-1.5 text-white">{r.label}</td>
                          <td className="py-1.5 text-right tabular-nums text-slate-200">{r.made} of {r.att}</td>
                          <td className="py-1.5 text-right tabular-nums text-slate-400">{pctText(r.made, r.att)}</td>
                          <td className="py-1.5 text-right tabular-nums text-slate-400">{r.threeMade} of {r.threeAtt}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
