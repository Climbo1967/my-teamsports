"use client";

// Rotation plan: one row per player, one column per part of the game; tap a
// box to put a player in. Totals and the on-field count add themselves up, and
// "Fill evenly" writes a fair plan in one tap. Staff only; saved by itself
// beside the team's depth chart (depth_charts.rotation).
//
// Why it exists: the rotation and substitution posts promise equal playing
// time without the math, and the app had no rotation at all until 2026-12-31.

import { use, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button, Spinner } from "@/components/ui";
import { confirmDialog } from "@/components/confirm";
import { playerLabel } from "@/lib/depthChart";
import {
  MIN_SEGMENTS, MAX_SEGMENTS, MAX_ON_FIELD, cleanRotation, segmentLabels, playingTime, fairness,
  fillEvenly, isEmptyRotation, resizeRotation, toggleMark,
} from "@/lib/rotation";
import DepthNav from "../DepthNav";

const range = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);

export default function RotationPage({ params }) {
  const { teamId } = use(params);
  const router = useRouter();
  const supabase = createClient();
  const base = `/dashboard/teams/${teamId}`;

  const [team, setTeam] = useState(undefined);
  const [players, setPlayers] = useState([]);
  const [rot, setRot] = useState(null);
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
        supabase.from("players").select("id, name, jersey_number").eq("team_id", teamId).order("sort_order").order("name"),
        supabase.from("depth_charts").select("rotation").eq("team_id", teamId).maybeSingle(),
      ]);
      if (!live) return;
      const sport = t?.sport || "other";
      setTeam(t || null);
      setPlayers(roster || []);
      setLoadError(!!error);
      setRot(cleanRotation(row?.rotation, sport, (roster || []).map((p) => p.id)));
    })();
    return () => { live = false; };
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  const sport = team?.sport || "other";

  useEffect(() => {
    latest.current = rot ? { rev, rot, sport, ids: players.map((p) => p.id) } : null;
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
      // Only the rotation column is sent, so the depth chart in the same row is never touched.
      const { error } = await supabase.from("depth_charts")
        .upsert({ team_id: teamId, rotation: cleanRotation(cur.rot, cur.sport, cur.ids) }, { onConflict: "team_id" });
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

  const edit = (fn) => { setRot((r) => fn(r)); setRev((r) => r + 1); };

  async function openPrint() {
    await save();
    router.push(`${base}/depth-chart/rotation/print`);
  }

  async function fill() {
    if (!isEmptyRotation(rot)) {
      const ok = await confirmDialog({
        title: "Replace this plan?",
        message: "Fill evenly writes a new plan over the one you have: every part of the game gets the right number of players and everyone plays about the same.",
        confirmLabel: "Fill evenly",
      });
      if (!ok) return;
    }
    edit((r) => fillEvenly(r, players));
  }

  async function startOver() {
    const ok = await confirmDialog({
      title: "Clear the rotation plan?",
      message: "Every mark comes off. The number of parts and players on the field stay as they are.",
      confirmLabel: "Clear it",
      danger: true,
    });
    if (ok) edit((r) => ({ ...r, segs: r.segs.map(() => []) }));
  }

  if (team === undefined || rot === null) return <Spinner />;

  const labels = segmentLabels(sport, rot.segments);
  const time = playingTime(rot, players);
  const fair = fairness(rot, players);
  const empty = isEmptyRotation(rot);
  const saveLine = status === "saving" ? "Saving..."
    : status === "error" ? "Not saved"
    : status === "saved" ? `Saved ${savedAt}`
    : "Saves as you go";

  return (
    <div className="max-w-4xl">
      <DepthNav teamId={teamId} current="rotation" />

      <div className="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div className="min-w-[220px] flex-1">
          <h2 className="text-xl font-bold mb-1">🔁 Rotation plan</h2>
          <p className="text-slate-400 text-sm max-w-2xl">
            Decide who plays each part of the game before it starts. Tap a box to put a player in; the totals add themselves up. Only you and your coaches see it.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span id="rot-save" className={`text-xs ${status === "error" ? "text-red-400 font-semibold" : "text-slate-500"}`}>{saveLine}</span>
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
          The saved rotation plan could not be loaded, so this is a blank one. Refresh the page before you change anything.
        </p>
      )}

      <div className="flex flex-wrap items-end gap-x-5 gap-y-3 mb-5 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3">
        <div>
          <label htmlFor="rot-segments" className="block text-[11px] text-slate-500 mb-1">The game is split into</label>
          <select id="rot-segments" value={rot.segments} onChange={(e) => edit((r) => resizeRotation(r, e.target.value))}
            className="bg-white/[0.05] border border-white/[0.1] rounded-lg px-3 py-2 text-white text-sm [&>option]:bg-[#132140]">
            {range(MIN_SEGMENTS, MAX_SEGMENTS).map((n) => <option key={n} value={n}>{n} parts</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="rot-onfield" className="block text-[11px] text-slate-500 mb-1">Players in at once</label>
          <select id="rot-onfield" value={rot.onField} onChange={(e) => edit((r) => ({ ...r, onField: Number(e.target.value) }))}
            className="bg-white/[0.05] border border-white/[0.1] rounded-lg px-3 py-2 text-white text-sm [&>option]:bg-[#132140]">
            {range(1, MAX_ON_FIELD).map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        {players.length > 0 && <Button variant="green" onClick={fill}>⚖ Fill evenly</Button>}
        {!empty && <button type="button" onClick={startOver} className="text-sm text-red-400 hover:underline pb-2">Clear</button>}
      </div>

      {players.length === 0 ? (
        <p id="rot-no-roster" className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-4 py-3 text-sm text-slate-300">
          There is nobody to put in the plan yet.{" "}
          <Link href={`${base}/roster`} className="text-[var(--color-accent-blue)] font-semibold">Add your players on the Roster tab</Link>, then come back.
        </p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-white/[0.06]">
            <table className="w-full text-sm border-collapse" id="rot-grid">
              <thead>
                <tr className="bg-white/[0.04] text-slate-400">
                  <th className="text-left font-medium py-2 pl-3 pr-2 sticky left-0 bg-[#111c33]">Player</th>
                  {labels.map((l, i) => <th key={i} className="font-medium py-2 px-0.5 text-center text-xs whitespace-nowrap min-w-[30px]">{l}</th>)}
                  <th className="font-medium py-2 px-2 text-right text-xs whitespace-nowrap">Plays</th>
                </tr>
              </thead>
              <tbody>
                {players.map((p) => {
                  const n = time.get(p.id) || 0;
                  return (
                    <tr key={p.id} className="border-t border-white/[0.05]" data-player={p.id}>
                      <td className="py-1 pl-3 pr-2 text-white whitespace-nowrap max-w-[130px] sm:max-w-[220px] overflow-hidden text-ellipsis sticky left-0 bg-[#0f1a30]">{playerLabel(p)}</td>
                      {rot.segs.map((seg, i) => {
                        const on = seg.includes(p.id);
                        return (
                          <td key={i} className="p-0.5 text-center">
                            <button
                              type="button" aria-pressed={on} aria-label={`${playerLabel(p)}, ${labels[i]}`}
                              onClick={() => edit((r) => toggleMark(r, i, p.id))}
                              className={`w-full min-w-[26px] h-9 rounded-md border text-base leading-none transition-colors ${
                                on ? "bg-[var(--color-accent-green)] border-[var(--color-accent-green)] text-white" : "bg-white/[0.03] border-white/[0.08] text-transparent hover:border-white/25"
                              }`}
                            >●</button>
                          </td>
                        );
                      })}
                      <td className={`py-1 px-2 text-right whitespace-nowrap tabular-nums font-semibold ${n === 0 ? "text-red-400" : "text-slate-200"}`}>{n} of {rot.segments}</td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-white/10 bg-white/[0.03]" id="rot-counts">
                  <td className="py-2 pl-3 pr-2 text-xs text-slate-400 sticky left-0 bg-[#111c33]">In at once</td>
                  {rot.segs.map((seg, i) => (
                    <td key={i} className={`py-2 text-center text-xs font-bold tabular-nums ${seg.length === rot.onField ? "text-green-400" : seg.length > rot.onField ? "text-red-400" : "text-yellow-300"}`}>{seg.length}</td>
                  ))}
                  <td className="py-2 px-2 text-right text-xs text-slate-500">of {rot.onField}</td>
                </tr>
              </tfoot>
            </table>
          </div>

          <p className="text-sm mt-3" id="rot-fair">
            {empty
              ? <span className="text-slate-500">Nobody is in yet. Tap the boxes, or tap Fill evenly to start from a fair plan.</span>
              : fair.none.length > 0
                ? <span className="text-red-300"><span className="font-semibold">Not playing ({fair.none.length}):</span> {fair.none.map(playerLabel).join(", ")}</span>
                : fair.min === fair.max
                  ? <span className="text-green-400">Everyone plays {fair.min} of {rot.segments}.</span>
                  : <span className="text-slate-300">Everyone plays between {fair.min} and {fair.max} of {rot.segments}.</span>}
          </p>
          <p className="text-xs text-slate-500 mt-1">The row under the grid counts who is in for each part: green is the right number, yellow is short, red is too many.</p>
        </>
      )}
    </div>
  );
}
