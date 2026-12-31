"use client";

// A game's shot chart on paper, one page: the court with every mark, the
// 12-zone table, the shooters, and a small court per quarter when more than
// one quarter was charted.

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import ShotCourt from "@/components/ShotCourt";
import {
  ZONES, byPeriod, byPlayer, cleanShots, dayLabel, filterShots, periodLabel, pctText, shotLabel, tally,
} from "@/lib/shotChart";

const PRINT_CSS = `
  @page { size: portrait; margin: 11mm; }
  @media print {
    .no-print { display: none !important; }
    html, body { background: #fff !important; }
    body * { visibility: hidden !important; }
    #shot-print, #shot-print * { visibility: visible !important; }
    #shot-print { position: absolute; left: 0; top: 0; width: 100%; }
  }
  @media (max-width: 640px) { .shot-print-cols { display: block !important; } .shot-print-cols > div { width: 100% !important; margin-bottom: 14px; } }
`;

const cell = { border: "1px solid #b8c0cc", padding: "2.5px 6px", fontSize: 11, lineHeight: 1.25, verticalAlign: "middle" };
const th = { ...cell, background: "#eef1f6", fontWeight: 700, fontSize: 9, textTransform: "uppercase", letterSpacing: 0.3, textAlign: "center", padding: "2.5px 4px" };
const num = { ...cell, textAlign: "center", fontVariantNumeric: "tabular-nums", padding: "2.5px 4px" };
const btn = { background: "#2f6bff", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer", textDecoration: "none" };

export default function ShotChartPrintPage({ params }) {
  const { teamId, chartId } = use(params);
  const supabase = createClient();
  const [state, setState] = useState(null);

  useEffect(() => {
    let live = true;
    (async () => {
      const [{ data: t }, { data: roster }, { data: row }] = await Promise.all([
        supabase.from("teams").select("name, season").eq("id", teamId).single(),
        supabase.from("players").select("id, name, jersey_number").eq("team_id", teamId).order("sort_order").order("name"),
        supabase.from("shot_charts").select("id, title, played_on, shots").eq("id", chartId).eq("team_id", teamId).maybeSingle(),
      ]);
      if (!live) return;
      setState({ team: t || {}, players: roster || [], chart: row || null });
    })();
    return () => { live = false; };
  }, [teamId, chartId]); // eslint-disable-line react-hooks/exhaustive-deps

  const list = `/dashboard/teams/${teamId}/scorekeeper/shot-chart`;
  if (!state) return <div style={{ padding: 40, fontFamily: "system-ui", color: "#94a3b8" }}>Loading shot chart…</div>;
  if (!state.chart) {
    return (
      <div style={{ padding: 40, fontFamily: "system-ui", color: "#cbd5e1" }} id="shot-print-missing">
        That shot chart is not here. <Link href={list} style={{ color: "#60a5fa" }}>← All shot charts</Link>
      </div>
    );
  }

  const { team, players, chart } = state;
  const shots = cleanShots(chart.shots);
  const byId = new Map(players.map((p) => [p.id, p]));
  const t = tally(shots);
  const shooters = byPlayer(shots, players);
  const quarters = byPeriod(shots).filter((q) => q.att > 0);

  return (
    <div id="shot-print" style={{ background: "#fff", color: "#111", minHeight: "100vh", borderRadius: 12, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <style>{PRINT_CSS}</style>

      <div className="no-print" style={{ position: "sticky", top: 0, zIndex: 5, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 20px", background: "#0f1b33", color: "#fff", borderRadius: "12px 12px 0 0" }}>
        <strong>Shot chart</strong>
        <span style={{ display: "flex", gap: 10 }}>
          <button onClick={() => window.print()} style={btn}>🖨 Print / Save PDF</button>
          <Link href={`${list}/${chartId}`} style={{ ...btn, background: "transparent", border: "1px solid rgba(255,255,255,.3)" }}>← Back to the chart</Link>
        </span>
      </div>

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "20px 20px 24px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, borderBottom: "2.5px solid #111", paddingBottom: 6, marginBottom: 10 }} id="shot-print-head">
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#555" }}>Basketball shot chart</div>
            <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.15 }}>{(team.name || "").toUpperCase()}</div>
          </div>
          <div style={{ textAlign: "right", fontSize: 12, color: "#333" }}>
            <div style={{ fontWeight: 700 }}>{chart.title}</div>
            <div>{[dayLabel(chart.played_on), team.season].filter(Boolean).join(" · ")}</div>
          </div>
        </div>

        <div className="shot-print-cols" style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
          <div style={{ width: "54%" }}>
            <ShotCourt id="shot-print-court" theme="print" shots={shots} labelFor={(s) => shotLabel(s, byId)} title="Shot chart" />
            <div style={{ fontSize: 10.5, color: "#333", marginTop: 5 }}>
              <strong>○ made &nbsp; ✕ missed</strong> &nbsp; number = shooter. &nbsp;
              <span id="shot-print-total">Field goals {t.made} of {t.att} ({pctText(t.made, t.att)}), {t.points} points from the field.</span>
            </div>
          </div>
          <div style={{ width: "46%" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }} id="shot-print-zones">
              <thead>
                <tr>
                  <th style={th}>Zone</th>
                  <th style={{ ...th, textAlign: "left" }}>Where</th>
                  <th style={th}>Made</th>
                  <th style={th}>Shots</th>
                  <th style={th}>%</th>
                </tr>
              </thead>
              <tbody>
                {ZONES.map((z) => {
                  const r = t.zones.get(z.n);
                  return (
                    <tr key={z.n}>
                      <td style={{ ...num, fontWeight: 700 }}>{z.n}</td>
                      <td style={{ ...cell, whiteSpace: "nowrap", fontSize: 10.5 }}>{z.name}</td>
                      <td style={num}>{r.made}</td>
                      <td style={num}>{r.att}</td>
                      <td style={num}>{pctText(r.made, r.att)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div style={{ fontSize: 9.5, color: "#555", marginTop: 4 }}>Zones 1-2 are the paint, 3-7 mid-range, 8-12 threes. Same zones as the printable zone chart.</div>
          </div>
        </div>

        {shooters.length > 0 && (
          <table style={{ width: "100%", borderCollapse: "collapse", marginTop: 12 }} id="shot-print-players">
            <thead>
              <tr>
                <th style={{ ...th, textAlign: "left" }}>Shooter</th>
                <th style={th}>Made</th>
                <th style={th}>%</th>
                <th style={th}>Threes</th>
                <th style={th}>Points</th>
              </tr>
            </thead>
            <tbody>
              {shooters.map((r) => (
                <tr key={r.id || "none"}>
                  <td style={{ ...cell, fontWeight: 600 }}>{r.label}</td>
                  <td style={num}>{r.made} of {r.att}</td>
                  <td style={num}>{pctText(r.made, r.att)}</td>
                  <td style={num}>{r.threeMade} of {r.threeAtt}</td>
                  <td style={num}>{r.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {quarters.length > 1 && (
          <div style={{ display: "flex", gap: 10, marginTop: 12 }} id="shot-print-quarters">
            {quarters.map((q) => (
              <div key={q.period} style={{ flex: "1 1 0", maxWidth: `${Math.min(24, 96 / quarters.length)}%` }}>
                <div style={{ fontSize: 10.5, fontWeight: 700, marginBottom: 2 }}>{periodLabel(q.period)}: {q.made} of {q.att}</div>
                <ShotCourt theme="print" markScale={1.8} shots={filterShots(shots, { period: q.period })} labelFor={() => ""} title={`${periodLabel(q.period)} shots`} />
              </div>
            ))}
          </div>
        )}

        <div style={{ fontSize: 9.5, color: "#888", marginTop: 12, borderTop: "1px solid #ddd", paddingTop: 5 }}>my-teamsports.com</div>
      </div>
    </div>
  );
}
