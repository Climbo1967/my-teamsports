"use client";

// The Depth Chart tab: for each position, who starts and who backs them up,
// picked from the roster. One chart per team, staff only, saved by itself a
// moment after every change (the same way a scouting report saves).
//
// Why it exists: coaches sign up from the depth chart posts, and the football
// one says "build and update it online so your assistants always see the
// current version". Until 2026-12-31 the app had nowhere to do that.

import { use, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button, Card, Spinner } from "@/components/ui";
import { confirmDialog } from "@/components/confirm";
import {
  DEPTH, MAX_POSITIONS, templateFor, blankChart, cleanChart, notPlaced, isUntouched, playerLabel, unitName, newPositionId,
} from "@/lib/depthChart";
import DepthNav from "./DepthNav";

export default function DepthChartPage({ params }) {
  const { teamId } = use(params);
  const router = useRouter();
  const supabase = createClient();
  const base = `/dashboard/teams/${teamId}`;

  const [team, setTeam] = useState(undefined);
  const [players, setPlayers] = useState([]);
  const [chart, setChart] = useState(null);
  const [rev, setRev] = useState(0);
  const [status, setStatus] = useState("idle"); // idle | saving | saved | error
  const [savedAt, setSavedAt] = useState("");
  const [loadError, setLoadError] = useState(false);

  const latest = useRef(null);
  const savedRev = useRef(0);
  const inFlight = useRef(false);
  const again = useRef(false);

  useEffect(() => {
    let live = true;
    (async () => {
      const [{ data: t }, { data: roster }, { data: row, error }] = await Promise.all([
        supabase.from("teams").select("name, sport").eq("id", teamId).single(),
        supabase.from("players").select("id, name, jersey_number, position").eq("team_id", teamId).order("sort_order").order("name"),
        supabase.from("depth_charts").select("data, updated_at").eq("team_id", teamId).maybeSingle(),
      ]);
      if (!live) return;
      const sport = t?.sport || "other";
      setTeam(t || null);
      setPlayers(roster || []);
      setLoadError(!!error);
      setChart(cleanChart(row?.data, sport, (roster || []).map((p) => p.id)));
    })();
    return () => { live = false; };
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  const sport = team?.sport || "other";

  useEffect(() => {
    latest.current = chart ? { rev, chart, sport, ids: players.map((p) => p.id) } : null;
  });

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
      const { error } = await supabase.from("depth_charts")
        .upsert({ team_id: teamId, data: cleanChart(cur.chart, cur.sport, cur.ids) }, { onConflict: "team_id" });
      if (error) { setStatus("error"); ok = false; break; }
      savedRev.current = cur.rev;
      setSavedAt(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
      setStatus("saved");
      if (!again.current) break;
    }
    inFlight.current = false;
    return ok;
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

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

  const edit = (fn) => { setChart((c) => fn(c)); setRev((r) => r + 1); };
  const editUnit = (key, fn) => edit((c) => ({ ...c, units: c.units.map((u) => (u.key === key ? { ...u, positions: fn(u.positions) } : u)) }));

  async function openPrint() {
    await save();
    router.push(`${base}/depth-chart/print`);
  }

  async function startOver() {
    const ok = await confirmDialog({
      title: "Start the depth chart over?",
      message: "Every player comes off the chart and the positions go back to the standard set for your sport.",
      confirmLabel: "Start over",
      danger: true,
    });
    if (ok) edit(() => blankChart(sport));
  }

  if (team === undefined || chart === null) return <Spinner />;

  const tpl = templateFor(sport);
  const saveLine = status === "saving" ? "Saving..."
    : status === "error" ? "Not saved"
    : status === "saved" ? `Saved ${savedAt}`
    : "Saves as you go";

  return (
    <div className="max-w-4xl">
      <DepthNav teamId={teamId} current="chart" />

      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="min-w-[220px] flex-1">
          <h2 className="text-xl font-bold mb-1">📊 Depth chart</h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Who starts and who backs them up at every position. Pick from your roster, rename or add positions to fit how you play, and print it on one page. Only you and your coaches see it.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span id="depth-save" className={`text-xs ${status === "error" ? "text-red-400 font-semibold" : "text-slate-500"}`}>{saveLine}</span>
          {status === "error" && <button type="button" onClick={save} className="text-xs text-[var(--color-accent-blue)] font-semibold hover:underline">Try again</button>}
          <Button variant="ghost" onClick={openPrint} className="!py-2">🖨 Print</Button>
        </div>
      </div>

      {status === "error" && (
        <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/[0.07] px-4 py-2.5 text-sm text-red-200">
          Your last change did not save. Check your connection, then tap Try again. Keep this page open until it says Saved.
        </p>
      )}
      {loadError && (
        <p className="mb-4 rounded-lg border border-yellow-400/30 bg-yellow-400/[0.07] px-4 py-2.5 text-sm text-yellow-100">
          The saved depth chart could not be loaded, so this is a blank one. Refresh the page before you change anything.
        </p>
      )}
      {players.length === 0 && (
        <p id="depth-no-roster" className="mb-5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
          There is nobody to put on the chart yet.{" "}
          <Link href={`${base}/roster`} className="text-[var(--color-accent-blue)] font-semibold">Add your players on the Roster tab</Link>, then come back.
        </p>
      )}

      {chart.units.map((u) => {
        const waiting = notPlaced(chart, u.key, players);
        return (
          <Card key={u.key} className="mb-6">
            <div className="grid grid-cols-12 gap-2 items-baseline mb-3">
              <h3 className="font-bold col-span-12 sm:col-span-3">{unitName(sport, u.key)}</h3>
              <div className="hidden sm:grid col-span-8 grid-cols-3 gap-2 text-[11px] uppercase tracking-wide text-slate-500">
                {tpl.cols.map((c) => <span key={c}>{c}</span>)}
              </div>
            </div>

            {u.positions.length === 0 && (
              <p className="text-slate-500 text-sm mb-3">No positions yet. Add the ones you play.</p>
            )}

            <div className="space-y-3 sm:space-y-2" data-unit={u.key}>
              {u.positions.map((p, pi) => (
                <div key={p.id} className="grid grid-cols-12 gap-2 items-center rounded-lg sm:rounded-none border sm:border-0 border-white/[0.06] p-2 sm:p-0">
                  <div className="col-span-10 sm:col-span-3">
                    <input
                      aria-label={`${unitName(sport, u.key)} position ${pi + 1} name`}
                      value={p.label} maxLength={16} placeholder="Position"
                      onChange={(e) => editUnit(u.key, (ps) => ps.map((x) => (x.id === p.id ? { ...x, label: e.target.value } : x)))}
                      className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-3 py-2 text-white font-semibold placeholder:text-slate-600 focus:outline-none focus:border-[var(--color-accent-blue)]"
                    />
                  </div>
                  <div className="col-span-2 sm:col-span-1 sm:order-last text-right">
                    <button
                      type="button" title="Remove this position"
                      aria-label={`Remove ${p.label || "position"} from ${unitName(sport, u.key)}`}
                      onClick={() => editUnit(u.key, (ps) => ps.filter((x) => x.id !== p.id))}
                      className="text-slate-500 hover:text-red-400 px-2 py-1"
                    >✕</button>
                  </div>
                  <div className="col-span-12 sm:col-span-8 grid grid-cols-3 gap-2">
                    {Array.from({ length: DEPTH }, (_, d) => (
                      <div key={d} className="min-w-0">
                        <label className="sm:hidden block text-[10px] uppercase tracking-wide text-slate-500 mb-0.5">{tpl.cols[d]}</label>
                        <select
                          aria-label={`${unitName(sport, u.key)} ${p.label || `position ${pi + 1}`}, ${tpl.cols[d]}`}
                          value={p.players[d] || ""}
                          onChange={(e) => editUnit(u.key, (ps) => ps.map((x) => {
                            if (x.id !== p.id) return x;
                            const v = e.target.value || null;
                            // One player holds one spot at a position: picking them again moves them.
                            const next = x.players.map((cur, i) => (i === d ? v : cur === v ? null : cur));
                            return { ...x, players: next };
                          }))}
                          className={`w-full bg-white/[0.05] border rounded-lg px-1.5 sm:px-2 py-2 text-xs sm:text-sm focus:outline-none focus:border-[var(--color-accent-blue)] [&>option]:bg-[#132140] ${p.players[d] ? "border-white/[0.18] text-white" : "border-white/[0.08] text-slate-500"}`}
                        >
                          <option value="">—</option>
                          {players.map((pl) => <option key={pl.id} value={pl.id}>{playerLabel(pl)}</option>)}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mt-4">
              {u.positions.length < MAX_POSITIONS ? (
                <button
                  type="button"
                  onClick={() => editUnit(u.key, (ps) => [...ps, { id: newPositionId(), label: "", players: Array.from({ length: DEPTH }, () => null) }])}
                  className="text-sm text-[var(--color-accent-blue)] font-semibold hover:underline"
                >+ Add position</button>
              ) : <span />}
            </div>

            {players.length > 0 && (
              <p className="text-xs mt-3" data-waiting={u.key}>
                {waiting.length === 0
                  ? <span className="text-green-400">Everyone on your roster has a spot here.</span>
                  : <span className="text-slate-400"><span className="text-slate-500">Not on this chart yet ({waiting.length}):</span> {waiting.map(playerLabel).join(", ")}</span>}
              </p>
            )}
          </Card>
        );
      })}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className={`text-xs ${status === "error" ? "text-red-400 font-semibold" : "text-slate-500"}`}>{saveLine}</span>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={openPrint}>🖨 Print</Button>
          {!isUntouched(chart, sport) && <Button variant="danger" onClick={startOver}>Start over</Button>}
        </div>
      </div>
    </div>
  );
}
