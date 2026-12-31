"use client";

// The depth chart on paper: every unit as a table, position down the side,
// first to third string across. Ink-friendly, one page for most teams.

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { sportLabel } from "@/lib/constants";
import { templateFor, cleanChart, playerLabel, unitName } from "@/lib/depthChart";

const PRINT_CSS = `
  @page { size: portrait; margin: 12mm; }
  .depth-keep { break-inside: avoid; page-break-inside: avoid; }
  @media print {
    .no-print { display: none !important; }
    html, body { background: #fff !important; }
    body * { visibility: hidden !important; }
    #depth-print, #depth-print * { visibility: visible !important; }
    #depth-print { position: absolute; left: 0; top: 0; width: 100%; }
  }
`;

// Row height is set so football's three units (28 positions) fit one Letter page.
const h = { fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1, color: "#0f1b33", margin: "10px 0 4px" };
const cell = { border: "1px solid #b8c0cc", padding: "3px 7px", fontSize: 12, lineHeight: 1.3, verticalAlign: "middle" };
const th = { ...cell, background: "#eef1f6", fontWeight: 700, fontSize: 10.5, textTransform: "uppercase", letterSpacing: 0.5, textAlign: "left" };
const btn = { background: "#2f6bff", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer", textDecoration: "none" };

export default function DepthChartPrintPage({ params }) {
  const { teamId } = use(params);
  const supabase = createClient();
  const [state, setState] = useState(null);

  useEffect(() => {
    let live = true;
    (async () => {
      const [{ data: t }, { data: roster }, { data: row }] = await Promise.all([
        supabase.from("teams").select("name, sport, season").eq("id", teamId).single(),
        supabase.from("players").select("id, name, jersey_number").eq("team_id", teamId),
        supabase.from("depth_charts").select("data, updated_at").eq("team_id", teamId).maybeSingle(),
      ]);
      if (!live) return;
      const sport = t?.sport || "other";
      setState({
        team: t || {}, sport, updatedAt: row?.updated_at || null,
        byId: new Map((roster || []).map((p) => [p.id, p])),
        chart: cleanChart(row?.data, sport, (roster || []).map((p) => p.id)),
      });
    })();
    return () => { live = false; };
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  const back = `/dashboard/teams/${teamId}/depth-chart`;
  if (!state) return <div style={{ padding: 40, fontFamily: "system-ui", color: "#94a3b8" }}>Loading depth chart…</div>;

  const { team, sport, chart, byId, updatedAt } = state;
  const tpl = templateFor(sport);
  const units = chart.units.filter((u) => u.positions.length > 0);

  return (
    <div id="depth-print" style={{ background: "#fff", color: "#111", minHeight: "100vh", borderRadius: 12, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <style>{PRINT_CSS}</style>

      <div className="no-print" style={{ position: "sticky", top: 0, zIndex: 5, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 20px", background: "#0f1b33", color: "#fff", borderRadius: "12px 12px 0 0" }}>
        <strong>Depth chart</strong>
        <span style={{ display: "flex", gap: 10 }}>
          <button onClick={() => window.print()} style={btn}>🖨 Print / Save PDF</button>
          <Link href={back} style={{ ...btn, background: "transparent", border: "1px solid rgba(255,255,255,.3)" }}>← Back to the chart</Link>
        </span>
      </div>

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "22px 20px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, borderBottom: "2.5px solid #111", paddingBottom: 6 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#555" }}>{sportLabel(sport)} depth chart</div>
            <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.15 }}>{(team.name || "").toUpperCase()}</div>
          </div>
          <div style={{ textAlign: "right", fontSize: 11.5, color: "#444" }}>
            {team.season && <div>{team.season}</div>}
            {updatedAt && <div>Updated {new Date(updatedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div>}
          </div>
        </div>

        {units.length === 0 && <p style={{ fontSize: 13, color: "#555", marginTop: 16 }}>There are no positions on this chart yet.</p>}

        {units.map((u) => (
          <div key={u.key} className="depth-keep" data-unit={u.key}>
            <div style={h}>{unitName(sport, u.key)}</div>
            <table style={{ width: "100%", borderCollapse: "collapse", tableLayout: "fixed" }}>
              <thead>
                <tr>
                  <th style={{ ...th, width: "16%" }}>Position</th>
                  {tpl.cols.map((c) => <th key={c} style={th}>{c}</th>)}
                </tr>
              </thead>
              <tbody>
                {u.positions.map((p) => (
                  <tr key={p.id}>
                    <td style={{ ...cell, fontWeight: 800 }}>{p.label}</td>
                    {p.players.map((id, i) => (
                      <td key={i} style={{ ...cell, fontWeight: i === 0 ? 700 : 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{playerLabel(byId.get(id))}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}

        <div style={{ fontSize: 9.5, color: "#888", marginTop: 16, borderTop: "1px solid #ddd", paddingTop: 5 }}>my-teamsports.com</div>
      </div>
    </div>
  );
}
