"use client";

// One game's shot chart. Tap the court where a shot was taken, then Made or
// Missed (and, if you like, who took it). Circle = made, X = missed, the
// shooter's number beside it: the same marks as the printable. The 12 zones,
// the quarters and the shooters add themselves up underneath. Saves by itself.

import { use, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button, Spinner } from "@/components/ui";
import ShotCourt from "@/components/ShotCourt";
import {
  GROUPS, MAX_SHOTS, PERIODS, ZONES, addShot, byPeriod, byPlayer, cleanShots, cleanTitle, filterShots,
  periodLabel, pctText, readout, removeShot, shooterChip, shooterName, shotLabel, tally, updateShot, zoneInfo, zoneOf,
} from "@/lib/shotChart";
import ScoreNav from "../../ScoreNav";

const pill = (on) => `text-sm font-semibold px-3 py-1.5 rounded-lg border transition-colors ${
  on ? "bg-[var(--color-accent-blue)] border-[var(--color-accent-blue)] text-white" : "bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/25"}`;
const selectCls = "bg-white/[0.05] border border-white/[0.1] rounded-lg px-3 py-2 text-white text-sm [&>option]:bg-[#132140]";

export default function ShotChartPage({ params }) {
  const { teamId, chartId } = use(params);
  const router = useRouter();
  const supabase = createClient();
  const base = `/dashboard/teams/${teamId}/scorekeeper/shot-chart`;

  const [team, setTeam] = useState(undefined);
  const [players, setPlayers] = useState([]);
  const [doc, setDoc] = useState(null);          // { title, played_on, shots }
  const [missing, setMissing] = useState(false);
  const [rev, setRev] = useState(0);
  const [status, setStatus] = useState("idle");  // idle | saving | saved | error
  const [savedAt, setSavedAt] = useState("");

  const [period, setPeriod] = useState(1);       // the quarter new shots go in
  const [show, setShow] = useState("game");      // game | period
  const [who, setWho] = useState("");            // shooter filter
  const [view, setView] = useState("marks");     // marks | zones
  const [pending, setPending] = useState(null);  // { x, y } waiting for Made / Missed
  const [pendingPlayer, setPendingPlayer] = useState(null);
  const [selectedId, setSelectedId] = useState(null);

  const latest = useRef(null);
  const savedRev = useRef(0);
  const savedTitle = useRef("");
  const inFlight = useRef(false);
  const again = useRef(false);

  useEffect(() => {
    let live = true;
    (async () => {
      const [{ data: t }, { data: roster }, { data: row }] = await Promise.all([
        supabase.from("teams").select("name, sport").eq("id", teamId).single(),
        supabase.from("players").select("id, name, jersey_number").eq("team_id", teamId).order("sort_order").order("name"),
        supabase.from("shot_charts").select("id, title, played_on, shots").eq("id", chartId).eq("team_id", teamId).maybeSingle(),
      ]);
      if (!live) return;
      setTeam(t || null);
      setPlayers(roster || []);
      if (!row) { setMissing(true); return; }
      const shots = cleanShots(row.shots);
      savedTitle.current = row.title;
      setDoc({ title: row.title, played_on: row.played_on || "", shots });
      // Carry on in the quarter the chart was last being kept in.
      setPeriod(shots.reduce((m, s) => Math.max(m, s.period), 1));
    })();
    return () => { live = false; };
  }, [teamId, chartId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { latest.current = doc ? { rev, doc } : null; });

  const save = useCallback(async () => {
    // One write at a time; a change made while one is in flight is written next.
    if (inFlight.current) { again.current = true; return true; }
    inFlight.current = true;
    let ok = true;
    for (;;) {
      again.current = false;
      const cur = latest.current;
      if (!cur || cur.rev === savedRev.current) break;
      setStatus("saving");
      // A chart always keeps a name: an emptied box saves the last name it had.
      const title = cleanTitle(cur.doc.title) || savedTitle.current;
      const { error } = await supabase.from("shot_charts")
        .update({ title, played_on: cur.doc.played_on || null, shots: cleanShots(cur.doc.shots) })
        .eq("id", chartId).eq("team_id", teamId);
      if (error) { setStatus("error"); ok = false; break; }
      savedRev.current = cur.rev;
      savedTitle.current = title;
      setSavedAt(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
      setStatus("saved");
      if (!again.current) break;
    }
    inFlight.current = false;
    return ok;
  }, [teamId, chartId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (rev === 0) return undefined;
    const t = setTimeout(() => { save(); }, 1200);
    return () => clearTimeout(t);
  }, [rev, save]);

  useEffect(() => {
    const flush = () => { if (document.visibilityState === "hidden") save(); };
    document.addEventListener("visibilitychange", flush);
    window.addEventListener("pagehide", save);
    return () => {
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("pagehide", save);
      save();
    };
  }, [save]);

  const edit = (fn) => { setDoc((d) => fn(d)); setRev((r) => r + 1); };
  const editShots = (fn) => edit((d) => ({ ...d, shots: fn(d.shots) }));

  const playersById = useMemo(() => new Map(players.map((p) => [p.id, p])), [players]);

  if (missing) {
    return (
      <div className="bg-white/[0.02] border border-dashed border-white/[0.08] rounded-2xl p-10 text-center" id="shot-missing">
        <p className="text-slate-300 mb-3">That shot chart is not here. It may have been deleted.</p>
        <Link href={base} className="text-[var(--color-accent-blue)] font-semibold">← All shot charts</Link>
      </div>
    );
  }
  if (team === undefined || doc === null) return <Spinner />;

  const shots = doc.shots;
  const full = shots.length >= MAX_SHOTS;
  const inPeriod = filterShots(shots, { period: show === "period" ? period : 0 });
  const visible = filterShots(inPeriod, { player: who });
  const t = tally(visible);
  const shooters = byPlayer(inPeriod, players);
  const quarters = byPeriod(filterShots(shots, { player: who }));
  const selected = selectedId ? shots.find((s) => s.id === selectedId) || null : null;
  const usedPeriods = PERIODS.filter((p) => p <= 4 || period === 5 || shots.some((s) => s.period === 5));
  const saveLine = status === "saving" ? "Saving..."
    : status === "error" ? "Not saved"
    : status === "saved" ? `Saved ${savedAt}`
    : "Saves as you go";

  function tapCourt(x, y) {
    if (full) return;
    setSelectedId(null);
    setPending({ x, y });
    // Looking at one shooter: a new shot is most likely theirs.
    setPendingPlayer(who && who !== "none" ? who : null);
  }
  function commit(made) {
    if (!pending) return;
    editShots((list) => addShot(list, { x: pending.x, y: pending.y, made, player: pendingPlayer, period }));
    setPending(null);
    setPendingPlayer(null);
  }
  function undo() {
    if (shots.length === 0) return;
    setSelectedId(null);
    editShots((list) => list.slice(0, -1));
  }
  async function openPrint() {
    await save();
    router.push(`${base}/${chartId}/print`);
  }

  return (
    <div className="max-w-5xl">
      <ScoreNav teamId={teamId} current="shots" />

      <div className="flex flex-wrap items-end justify-between gap-3 mb-4">
        <div className="flex flex-wrap items-end gap-3 min-w-[240px] flex-1">
          <div className="flex-1 min-w-[200px]">
            <Link href={base} className="text-xs text-slate-400 hover:text-white no-underline">← All shot charts</Link>
            <input
              id="shot-title" aria-label="Chart name" value={doc.title} maxLength={80}
              onChange={(e) => edit((d) => ({ ...d, title: e.target.value }))}
              className="mt-1 w-full bg-transparent border-b border-white/15 focus:border-[var(--color-accent-blue)] outline-none text-xl font-bold text-white py-1"
            />
          </div>
          <input
            id="shot-day" type="date" aria-label="Date played" value={doc.played_on}
            onChange={(e) => edit((d) => ({ ...d, played_on: e.target.value }))}
            className={selectCls}
          />
        </div>
        <div className="flex items-center gap-3">
          <span id="shot-save" className={`text-xs ${status === "error" ? "text-red-400 font-semibold" : "text-slate-500"}`}>{saveLine}</span>
          {status === "error" && <button type="button" onClick={save} className="text-xs text-[var(--color-accent-blue)] font-semibold hover:underline">Try again</button>}
          <Button variant="ghost" onClick={openPrint} className="!py-2">🖨 Print</Button>
        </div>
      </div>

      {status === "error" && (
        <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/[0.07] px-4 py-2.5 text-sm text-red-200">
          Your last change did not save. Check your connection, then tap Try again. Keep this page open until it says Saved.
        </p>
      )}

      <div className="grid lg:grid-cols-[minmax(0,520px)_minmax(0,1fr)] gap-6 items-start">
        {/* the court and what you do on it */}
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-3" id="shot-period" role="group" aria-label="Quarter being charted">
            <span className="text-xs text-slate-500 mr-1">Charting</span>
            {usedPeriods.map((p) => (
              <button key={p} type="button" aria-pressed={period === p} onClick={() => setPeriod(p)} className={pill(period === p)}>{periodLabel(p)}</button>
            ))}
            {!usedPeriods.includes(5) && <button type="button" onClick={() => setPeriod(5)} className="text-xs text-slate-400 hover:text-white underline">+ OT</button>}
          </div>

          <ShotCourt
            id="shot-court" mode={view} shots={visible} zoneTally={t.zones}
            labelFor={(s) => shotLabel(s, playersById)}
            onTap={view === "marks" ? tapCourt : null}
            onPick={view === "marks" ? (id) => { setPending(null); setSelectedId((cur) => (cur === id ? null : id)); } : null}
            selectedId={selectedId} pending={pending}
            title={`Shot chart, ${visible.length} shots`}
          />

          <div className="mt-3 min-h-[92px]">
            {pending ? (
              <div id="shot-add" className="rounded-xl border border-blue-400/30 bg-blue-500/[0.07] px-4 py-3">
                <p className="text-sm text-slate-200 mb-2">
                  <span className="font-semibold">{periodLabel(period)} shot</span> · {zoneInfo(zoneOf(pending.x, pending.y)).name}
                </p>
                {players.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-3" role="group" aria-label="Who took the shot (optional)">
                    {players.map((p) => (
                      <button key={p.id} type="button" title={shooterName(p)} aria-pressed={pendingPlayer === p.id}
                        onClick={() => setPendingPlayer((cur) => (cur === p.id ? null : p.id))}
                        className={`text-sm font-semibold min-w-[44px] px-2 py-1.5 rounded-lg border ${pendingPlayer === p.id ? "bg-white text-[#0f1a30] border-white" : "bg-white/[0.04] border-white/10 text-slate-200 hover:border-white/30"}`}>
                        {shooterChip(p)}
                      </button>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  <button type="button" id="shot-made" onClick={() => commit(true)} className="flex-1 min-w-[110px] rounded-lg bg-[var(--color-accent-green)] hover:bg-green-500 text-white font-bold py-2.5">○ Made</button>
                  <button type="button" id="shot-missed" onClick={() => commit(false)} className="flex-1 min-w-[110px] rounded-lg bg-red-500 hover:bg-red-600 text-white font-bold py-2.5">✕ Missed</button>
                  <button type="button" onClick={() => { setPending(null); setPendingPlayer(null); }} className="px-3 text-sm text-slate-400 hover:text-white">Cancel</button>
                </div>
              </div>
            ) : selected ? (
              <div id="shot-edit" className="rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3">
                <p className="text-sm text-slate-200 mb-2">
                  <span className="font-semibold">{periodLabel(selected.period)} · {selected.made ? "Made" : "Missed"}</span> · {zoneInfo(zoneOf(selected.x, selected.y)).name}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  <button type="button" onClick={() => editShots((list) => updateShot(list, selected.id, { made: !selected.made }))} className={pill(false)}>
                    Change to {selected.made ? "missed" : "made"}
                  </button>
                  <select aria-label="Shooter" value={selected.player || ""} onChange={(e) => editShots((list) => updateShot(list, selected.id, { player: e.target.value || null }))} className={selectCls}>
                    <option value="">No shooter marked</option>
                    {selected.player && !playersById.has(selected.player) && <option value={selected.player}>Former player</option>}
                    {players.map((p) => <option key={p.id} value={p.id}>{shooterName(p)}</option>)}
                  </select>
                  <select aria-label="Quarter" value={selected.period} onChange={(e) => editShots((list) => updateShot(list, selected.id, { period: Number(e.target.value) }))} className={selectCls}>
                    {PERIODS.map((p) => <option key={p} value={p}>{periodLabel(p)}</option>)}
                  </select>
                  <button type="button" onClick={() => { editShots((list) => removeShot(list, selected.id)); setSelectedId(null); }} className="text-sm text-red-400 hover:underline">Delete shot</button>
                  <button type="button" onClick={() => setSelectedId(null)} className="text-sm text-slate-400 hover:text-white ml-auto">Done</button>
                </div>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 px-1" id="shot-hint">
                <p className="text-sm text-slate-400">
                  {full ? `This chart is full (${MAX_SHOTS} shots). Start a new chart for the next game.`
                    : view === "zones" ? "Switch to Marks to add or change shots."
                    : shots.length === 0 ? "Tap the court where the shot was taken, then Made or Missed."
                    : "Tap the court for the next shot. Tap a mark to change it."}
                </p>
                {shots.length > 0 && view === "marks" && <button type="button" id="shot-undo" onClick={undo} className="text-sm text-slate-300 hover:text-white underline">↩ Undo last shot</button>}
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-2" id="shot-show">
            <span className="text-xs text-slate-500 mr-1">Show</span>
            <button type="button" aria-pressed={show === "game"} onClick={() => setShow("game")} className={pill(show === "game")}>Whole game</button>
            <button type="button" aria-pressed={show === "period"} onClick={() => setShow("period")} className={pill(show === "period")}>{periodLabel(period)} only</button>
            <span className="w-px h-5 bg-white/10 mx-1" />
            <button type="button" aria-pressed={view === "marks"} onClick={() => setView("marks")} className={pill(view === "marks")}>Marks</button>
            <button type="button" aria-pressed={view === "zones"} onClick={() => { setView("zones"); setPending(null); setSelectedId(null); }} className={pill(view === "zones")}>Zones</button>
            <select id="shot-who" aria-label="Show one shooter" value={who} onChange={(e) => { setWho(e.target.value); setSelectedId(null); }} className={`${selectCls} ml-auto max-w-[180px]`}>
              <option value="">All shooters</option>
              {players.map((p) => <option key={p.id} value={p.id}>{shooterName(p)}</option>)}
              <option value="none">No shooter marked</option>
            </select>
          </div>
        </div>

        {/* what it adds up to */}
        <div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3" id="shot-totals">
            <div className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2">
              <p className="text-[11px] text-slate-500">Field goals</p>
              <p className="font-bold text-white tabular-nums">{t.made} of {t.att}</p>
              <p className="text-xs text-slate-400">{pctText(t.made, t.att)} · {t.points} pts</p>
            </div>
            {GROUPS.map((g) => (
              <div key={g.key} className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-3 py-2" data-group={g.key}>
                <p className="text-[11px] text-slate-500">{g.label}</p>
                <p className="font-bold text-white tabular-nums">{t.groups[g.key].made} of {t.groups[g.key].att}</p>
                <p className="text-xs text-slate-400">{pctText(t.groups[g.key].made, t.groups[g.key].att)}</p>
              </div>
            ))}
          </div>

          <div id="shot-readout" className="mb-4">
            {readout(t).map((line, i) => <p key={i} className="text-sm text-slate-300 mb-1.5">{line}</p>)}
          </div>

          <p className="text-xs text-slate-500 mb-4" id="shot-quarters">
            {quarters.map((q) => `${periodLabel(q.period)} ${q.made}/${q.att}`).join(" · ")}
          </p>

          <div className="overflow-x-auto rounded-xl border border-white/[0.06] mb-5">
            <table className="w-full text-sm" id="shot-zones">
              <thead>
                <tr className="bg-white/[0.04] text-slate-400 text-xs text-left">
                  <th className="font-medium py-2 pl-3 pr-2">Zone</th>
                  <th className="font-medium py-2 pr-2">Where</th>
                  <th className="font-medium py-2 px-2 text-right">Made</th>
                  <th className="font-medium py-2 px-2 text-right">Shots</th>
                  <th className="font-medium py-2 pl-2 pr-3 text-right">%</th>
                </tr>
              </thead>
              <tbody>
                {ZONES.map((z) => {
                  const r = t.zones.get(z.n);
                  return (
                    <tr key={z.n} className="border-t border-white/[0.05]" data-zone={z.n}>
                      <td className="py-1.5 pl-3 pr-2 text-slate-400 tabular-nums">{z.n}</td>
                      <td className="py-1.5 pr-2 text-white">{z.name}</td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-slate-200">{r.made}</td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-slate-200">{r.att}</td>
                      <td className="py-1.5 pl-2 pr-3 text-right tabular-nums text-slate-400">{pctText(r.made, r.att)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {shooters.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-white/[0.06]">
              <table className="w-full text-sm" id="shot-players">
                <thead>
                  <tr className="bg-white/[0.04] text-slate-400 text-xs text-left">
                    <th className="font-medium py-2 pl-3 pr-2">Shooter</th>
                    <th className="font-medium py-2 px-2 text-right">Made</th>
                    <th className="font-medium py-2 px-2 text-right">%</th>
                    <th className="font-medium py-2 px-2 text-right">Threes</th>
                    <th className="font-medium py-2 pl-2 pr-3 text-right">Pts</th>
                  </tr>
                </thead>
                <tbody>
                  {shooters.map((r) => (
                    <tr key={r.id || "none"} className="border-t border-white/[0.05]">
                      <td className="py-1.5 pl-3 pr-2 text-white">{r.label}</td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-slate-200">{r.made} of {r.att}</td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-slate-400">{pctText(r.made, r.att)}</td>
                      <td className="py-1.5 px-2 text-right tabular-nums text-slate-400">{r.threeMade} of {r.threeAtt}</td>
                      <td className="py-1.5 pl-2 pr-3 text-right tabular-nums text-slate-200">{r.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <p className="text-xs text-slate-500 mt-3">Points here are from the field only; free throws are not on a shot chart.</p>
        </div>
      </div>
    </div>
  );
}
