"use client";

// The rotation plan on paper: a row per player, a column per part of the
// game, a dot where the player is in, and each player's total. One page.

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { sportLabel } from "@/lib/constants";
import { playerLabel } from "@/lib/depthChart";
import { cleanRotation, segmentLabels, playingTime } from "@/lib/rotation";

const PRINT_CSS = `
  @page { size: portrait; margin: 12mm; }
  @media screen { .rot-scroll { overflow-x: auto; } }
  @media print {
    .no-print { display: none !important; }
    html, body { background: #fff !important; }
    body * { visibility: hidden !important; }
    #rot-print, #rot-print * { visibility: visible !important; }
    #rot-print { position: absolute; left: 0; top: 0; width: 100%; }
  }
`;

const cell = { border: "1px solid #b8c0cc", padding: "4px 6px", fontSize: 12.5, lineHeight: 1.3, verticalAlign: "middle" };
const th = { ...cell, background: "#eef1f6", fontWeight: 700, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.5, textAlign: "center" };
const btn = { background: "#2f6bff", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer", textDecoration: "none" };

export default function RotationPrintPage({ params }) {
  const { teamId } = use(params);
  const supabase = createClient();
  const [state, setState] = useState(null);

  useEffect(() => {
    let live = true;
    (async () => {
      const [{ data: t }, { data: roster }, { data: row }] = await Promise.all([
        supabase.from("teams").select("name, sport, season").eq("id", teamId).single(),
        supabase.from("players").select("id, name, jersey_number").eq("team_id", teamId).order("sort_order").order("name"),
        supabase.from("depth_charts").select("rotation").eq("team_id", teamId).maybeSingle(),
      ]);
      if (!live) return;
      const sport = t?.sport || "other";
      setState({ team: t || {}, sport, players: roster || [], rot: cleanRotation(row?.rotation, sport, (roster || []).map((p) => p.id)) });
    })();
    return () => { live = false; };
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  const back = `/dashboard/teams/${teamId}/depth-chart/rotation`;
  if (!state) return <div style={{ padding: 40, fontFamily: "system-ui", color: "#94a3b8" }}>Loading rotation plan…</div>;

  const { team, sport, players, rot } = state;
  const labels = segmentLabels(sport, rot.segments);
  const time = playingTime(rot, players);

  return (
    <div id="rot-print" style={{ background: "#fff", color: "#111", minHeight: "100vh", borderRadius: 12, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <style>{PRINT_CSS}</style>

      <div className="no-print" style={{ position: "sticky", top: 0, zIndex: 5, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 20px", background: "#0f1b33", color: "#fff", borderRadius: "12px 12px 0 0" }}>
        <strong>Rotation plan</strong>
        <span style={{ display: "flex", gap: 10 }}>
          <button onClick={() => window.print()} style={btn}>🖨 Print / Save PDF</button>
          <Link href={back} style={{ ...btn, background: "transparent", border: "1px solid rgba(255,255,255,.3)" }}>← Back to the plan</Link>
        </span>
      </div>

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "22px 20px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, borderBottom: "2.5px solid #111", paddingBottom: 6, marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#555" }}>{sportLabel(sport)} rotation plan</div>
            <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.15 }}>{(team.name || "").toUpperCase()}</div>
          </div>
          <div style={{ textAlign: "right", fontSize: 11.5, color: "#444" }}>
            {team.season && <div>{team.season}</div>}
            <div>vs ______________________</div>
          </div>
        </div>

        {players.length === 0 ? (
          <p style={{ fontSize: 13, color: "#555" }}>There are no players on the roster yet.</p>
        ) : (
          <div className="rot-scroll">
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr>
                <th style={{ ...th, textAlign: "left" }}>Player</th>
                {labels.map((l, i) => <th key={i} style={{ ...th, width: `${Math.min(8, 56 / rot.segments)}%` }}>{l}</th>)}
                <th style={{ ...th, width: "11%" }}>Plays</th>
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p.id}>
                  <td style={{ ...cell, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: 260 }}>{playerLabel(p)}</td>
                  {rot.segs.map((seg, i) => <td key={i} style={{ ...cell, textAlign: "center", fontSize: 15, fontWeight: 800 }}>{seg.includes(p.id) ? "●" : ""}</td>)}
                  <td style={{ ...cell, textAlign: "center", fontWeight: 700 }}>{time.get(p.id) || 0} of {rot.segments}</td>
                </tr>
              ))}
              <tr>
                <td style={{ ...cell, background: "#eef1f6", fontWeight: 700, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.5 }}>In at once (plan: {rot.onField})</td>
                {rot.segs.map((seg, i) => <td key={i} style={{ ...cell, background: "#eef1f6", textAlign: "center", fontWeight: 700 }}>{seg.length}</td>)}
                <td style={{ ...cell, background: "#eef1f6" }} />
              </tr>
            </tbody>
          </table>
          </div>
        )}

        <div style={{ fontSize: 9.5, color: "#888", marginTop: 16, borderTop: "1px solid #ddd", paddingTop: 5 }}>my-teamsports.com</div>
      </div>
    </div>
  );
}
