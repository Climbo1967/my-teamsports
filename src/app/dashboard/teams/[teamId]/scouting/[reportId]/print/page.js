"use client";

// A scouting report on paper: page 1 is the report, and the AI game plan (if
// one has been written) starts a new page. Ink-friendly, like the play sheets.
// Only what the coach filled in is printed; an empty report prints its headings.

import { use, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import PlayField from "@/components/PlayField";
import { sportLabel } from "@/lib/constants";
import { formFor, cleanData, dayLabel } from "@/lib/scouting";

const PRINT_CSS = `
  @page { size: portrait; margin: 12mm; }
  .scout-break { page-break-before: always; break-before: page; }
  .scout-keep { break-inside: avoid; page-break-inside: avoid; }
  @media print {
    .no-print { display: none !important; }
    html, body { background: #fff !important; }
    body * { visibility: hidden !important; }
    #scout-print, #scout-print * { visibility: visible !important; }
    #scout-print { position: absolute; left: 0; top: 0; width: 100%; }
  }
`;

const h = { fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: 1, color: "#0f1b33", borderBottom: "1.5px solid #0f1b33", paddingBottom: 3, margin: "14px 0 6px" };
const cell = { border: "1px solid #b8c0cc", padding: "4px 6px", fontSize: 11.5, verticalAlign: "top", lineHeight: 1.35 };
const th = { ...cell, background: "#eef1f6", fontWeight: 700, fontSize: 10, textTransform: "uppercase", letterSpacing: 0.5, textAlign: "left" };
const btn = { background: "#2f6bff", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer", textDecoration: "none" };

export default function ScoutingPrintPage({ params }) {
  const { teamId, reportId } = use(params);
  const supabase = createClient();
  const [team, setTeam] = useState(null);
  const [report, setReport] = useState(undefined);

  useEffect(() => {
    let live = true;
    (async () => {
      const [{ data: t }, { data: r }] = await Promise.all([
        supabase.from("teams").select("name, sport, season").eq("id", teamId).single(),
        supabase.from("scouting_reports").select("*").eq("id", reportId).eq("team_id", teamId).maybeSingle(),
      ]);
      if (!live) return;
      setTeam(t || {});
      setReport(r || null);
    })();
    return () => { live = false; };
  }, [teamId, reportId]); // eslint-disable-line react-hooks/exhaustive-deps

  const back = `/dashboard/teams/${teamId}/scouting/${reportId}`;

  if (report === undefined) return <div style={{ padding: 40, fontFamily: "system-ui", color: "#94a3b8" }}>Loading report…</div>;
  if (!report) {
    return (
      <div style={{ padding: 40 }}>
        <p style={{ marginBottom: 12 }}>That scouting report isn&apos;t here.</p>
        <Link href={`/dashboard/teams/${teamId}/scouting`}>← All scouting reports</Link>
      </div>
    );
  }

  const sport = report.sport || team?.sport || "other";
  const form = formFor(sport);
  const d = cleanData(report.data, sport);
  const keys = d.keys.filter((k) => k.trim());
  const drawn = form.diagrams.filter((g) => d.diagrams[g.key]);
  const facts = [
    d.record && `Record ${d.record}`,
    d.coach && `Coach ${d.coach}`,
    d.watched && `Watched: ${d.watched}`,
  ].filter(Boolean);

  return (
    <div id="scout-print" style={{ background: "#fff", color: "#111", minHeight: "100vh", borderRadius: 12, fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
      <style>{PRINT_CSS}</style>

      <div className="no-print" style={{ position: "sticky", top: 0, zIndex: 5, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 20px", background: "#0f1b33", color: "#fff", borderRadius: "12px 12px 0 0" }}>
        <strong>Scouting report — {report.opponent}</strong>
        <span style={{ display: "flex", gap: 10 }}>
          <button onClick={() => window.print()} style={btn}>🖨 Print / Save PDF</button>
          <Link href={back} style={{ ...btn, background: "transparent", border: "1px solid rgba(255,255,255,.3)" }}>← Back to report</Link>
        </span>
      </div>

      <div style={{ maxWidth: 780, margin: "0 auto", padding: "22px 20px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: 16, borderBottom: "2.5px solid #111", paddingBottom: 6 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#555" }}>{sportLabel(sport)} scouting report</div>
            <div style={{ fontSize: 26, fontWeight: 800, lineHeight: 1.15 }}>{report.opponent}</div>
          </div>
          <div style={{ textAlign: "right", fontSize: 11.5, color: "#444" }}>
            <div style={{ fontWeight: 700, color: "#111" }}>{(team?.name || "").toUpperCase()}</div>
            {report.scouted_on && <div>Scouted {dayLabel(report.scouted_on, { month: "short", day: "numeric", year: "numeric" })}</div>}
          </div>
        </div>
        {facts.length > 0 && <div style={{ fontSize: 12, color: "#333", marginTop: 6 }}>{facts.join("  ·  ")}</div>}

        {form.tables.map((t) => {
          const rows = d.tables[t.key];
          if (!rows.length) return null;
          return (
            <div key={t.key} className="scout-keep">
              <div style={h}>{t.title}</div>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead>
                  <tr>{t.cols.map((c) => <th key={c.key} style={th}>{c.label}</th>)}</tr>
                </thead>
                <tbody>
                  {rows.map((r, i) => (
                    <tr key={i}>
                      {t.cols.map((c) => <td key={c.key} style={{ ...cell, fontWeight: c.key === "num" || c.key === "name" ? 700 : 400, whiteSpace: c.size === "num" ? "nowrap" : "normal" }}>{r[c.key] || ""}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        })}

        <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
          {form.sections.map((s) => {
            const got = s.fields.filter((fld) => d.f[fld.id]);
            return (
              <div key={s.key} style={{ flex: 1, minWidth: 0 }} className="scout-keep">
                <div style={h}>{s.title}</div>
                {got.length === 0 ? <div style={{ fontSize: 11.5, color: "#777" }}>—</div> : got.map((fld) => (
                  <div key={fld.id} style={{ fontSize: 11.5, lineHeight: 1.45, marginBottom: 2 }}>
                    <span style={{ color: "#555" }}>{fld.label}:</span> <strong>{d.f[fld.id]}</strong>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {d.checks.length > 0 && (
          <div className="scout-keep">
            <div style={h}>Tendencies</div>
            <div style={{ fontSize: 11.5, lineHeight: 1.6 }}>
              {d.checks.map((c) => <span key={c} style={{ display: "inline-block", marginRight: 14 }}>☑ {c}</span>)}
            </div>
          </div>
        )}

        {drawn.length > 0 && (
          <div className="scout-keep">
            <div style={h}>What they run</div>
            <div style={{ display: "flex", gap: 16 }}>
              {drawn.map((g) => (
                <div key={g.key} style={{ width: 230 }}>
                  <div style={{ fontSize: 10.5, fontWeight: 700, color: "#444", marginBottom: 3 }}>{g.label}</div>
                  <div style={{ border: "1px solid #b8c0cc", borderRadius: 6, overflow: "hidden" }}>
                    <PlayField diagram={d.diagrams[g.key]} theme="paper" sport={sport} style={{ display: "block", width: "100%" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="scout-keep">
          <div style={h}>Keys to the game</div>
          {keys.length === 0 ? <div style={{ fontSize: 11.5, color: "#777" }}>—</div> : (
            <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.5 }}>
              {keys.map((k, i) => <div key={i}>{i + 1}. {k}</div>)}
            </div>
          )}
        </div>

        {d.answer.trim() && (
          <div className="scout-keep">
            <div style={h}>What we do about it</div>
            <div style={{ fontSize: 12, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{d.answer.trim()}</div>
          </div>
        )}

        {report.ai_plan && (
          <div className="scout-break" id="scout-print-plan">
            <div style={{ borderBottom: "2.5px solid #111", paddingBottom: 6, marginBottom: 10, paddingTop: 26 }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", color: "#555" }}>Game plan</div>
              <div style={{ fontSize: 22, fontWeight: 800 }}>{(team?.name || "Us")} vs {report.opponent}</div>
            </div>
            <div style={{ fontSize: 12.5, lineHeight: 1.55, whiteSpace: "pre-wrap" }}>{report.ai_plan}</div>
            <div style={{ fontSize: 10, color: "#777", marginTop: 12 }}>Written by the AI Assistant Coach from this scouting report. Use your coaching judgment.</div>
          </div>
        )}

        <div style={{ fontSize: 9.5, color: "#888", marginTop: 16, borderTop: "1px solid #ddd", paddingTop: 5 }}>my-teamsports.com</div>
      </div>
    </div>
  );
}
