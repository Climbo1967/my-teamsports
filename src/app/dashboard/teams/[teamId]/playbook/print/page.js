"use client";

// Printable play sheets. Ink-friendly "paper" board.
//  - /playbook/print                  -> the whole playbook, one play per page
//  - /playbook/print?id=<play>        -> a single play sheet
//  - /playbook/print?layout=sheet     -> a numbered play sheet, 12 plays a page
//  - /playbook/print?layout=wristband -> wristband cards, cut to size
// The sheet and the cards number the same plays 1..n in playbook order, so
// "call 7" means the same play on the clipboard and on the wrist
// (lib/playbookPrint.js).

import { use, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import PlayField from "@/components/PlayField";
import { sportLabel } from "@/lib/constants";
import {
  WRIST_SIZES, WRIST_STYLES, SHEET_PER_PAGE, COPY_CHOICES,
  wristSize, wristStyle, playsPerCard, copyCount, layoutOf, chunk, numberedPlays, keepKnown,
} from "@/lib/playbookPrint";

const printCss = (layout) => `
  @page { size: portrait; margin: ${layout === "pages" ? "14mm" : "0.4in"}; }
  .sheet { page-break-after: always; break-after: page; }
  .sheet:last-child { page-break-after: auto; break-after: auto; }
  .pb-keep { break-inside: avoid; page-break-inside: avoid; }
  @media screen { .pb-scroll { overflow-x: auto; } }
  @media print {
    .no-print { display: none !important; }
    html, body { background: #fff !important; }
    body * { visibility: hidden !important; }
    #pb-print, #pb-print * { visibility: visible !important; }
    #pb-print { position: absolute; left: 0; top: 0; width: 100%; }
    .sheet { box-shadow: none !important; border: none !important; }
    .pb-pad { padding: 0 !important; max-width: none !important; }
  }
`;

const LAYOUT_LABELS = { pages: "One play per page", sheet: "Play sheet", wristband: "Wristband cards" };

// What the coach last chose on this device, per team. Browser storage can be
// missing or blocked; then the choices simply start fresh each time.
function readSaved(teamId) {
  try {
    const v = JSON.parse(window.localStorage.getItem(`mts-pb-print-${teamId}`) || "{}");
    return v && typeof v === "object" ? v : {};
  } catch { return {}; }
}
function writeSaved(teamId, value) {
  try { window.localStorage.setItem(`mts-pb-print-${teamId}`, JSON.stringify(value)); } catch {}
}

export default function PlaybookPrintPage({ params }) {
  const { teamId } = use(params);
  const supabase = createClient();
  const [team, setTeam] = useState(null);
  const [plays, setPlays] = useState(null);
  const [error, setError] = useState(null);
  const [single, setSingle] = useState(false);
  const [layout, setLayout] = useState("pages");
  const [opts, setOpts] = useState({ skip: [], size: "standard", style: "diagrams", copies: 1 });

  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const id = query.get("id");
    (async () => {
      const { data: t } = await supabase.from("teams").select("name, sport, season").eq("id", teamId).single();
      let q = supabase.from("plays").select("*").eq("team_id", teamId).order("sort_order").order("created_at");
      if (id) q = supabase.from("plays").select("*").eq("id", id);
      const { data: rows, error: err } = await q;
      setTeam(t || {});
      if (err) setError(err.message);
      setPlays(rows || []);
      setSingle(!!id);
      if (!id) {
        const saved = readSaved(teamId);
        setLayout(layoutOf(query.get("layout")));
        setOpts({
          skip: keepKnown(saved.skip, rows || []),
          size: wristSize(saved.size),
          style: wristStyle(saved.style),
          copies: copyCount(saved.copies),
        });
      }
    })();
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  const change = (patch) => {
    const next = { ...opts, ...patch };
    setOpts(next);
    writeSaved(teamId, next);
  };

  if (plays === null) return <div style={{ padding: 40, fontFamily: "system-ui", color: "#333" }}>Loading playbook…</div>;

  const items = numberedPlays(plays, opts.skip);
  const numberOf = new Map(items.map((x) => [x.play.id, x.n]));
  const cats = [...new Set(plays.map((p) => p.category).filter(Boolean))];
  const size = WRIST_SIZES[opts.size];
  const per = playsPerCard(opts.size, opts.style);
  const cards = chunk(items, per);
  const sheetPages = chunk(items, SHEET_PER_PAGE);
  const teamName = (team?.name || "").toUpperCase();

  const title = single ? "Play sheet"
    : layout === "sheet" ? `Play sheet — ${items.length} ${items.length === 1 ? "play" : "plays"}`
    : layout === "wristband" ? `Wristband cards — ${items.length} ${items.length === 1 ? "play" : "plays"}`
    : plays.length === 1 ? "Play sheet" : `Playbook — ${plays.length} plays`;

  return (
    <div id="pb-print" style={{ background: "#fff", color: "#111", minHeight: "100vh" }}>
      <style>{printCss(single ? "pages" : layout)}</style>

      <div className="no-print" style={{ position: "sticky", top: 0, zIndex: 5, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "12px 20px", background: "#0f1b33", color: "#fff" }}>
        <strong>{title}</strong>
        <span style={{ display: "flex", gap: 10 }}>
          <button onClick={() => window.print()} style={btn}>🖨 Print / Save PDF</button>
          <button onClick={() => window.close()} style={{ ...btn, background: "transparent", border: "1px solid rgba(255,255,255,.3)" }}>Close</button>
        </span>
      </div>

      {!single && plays.length > 0 && (
        <div className="no-print" id="pb-options" style={{ background: "#f1f4f9", borderBottom: "1px solid #d5dbe5", padding: "12px 20px", fontFamily: "system-ui", fontSize: 13, color: "#1f2937" }}>
          <div style={row} role="group" aria-label="What to print">
            {Object.keys(LAYOUT_LABELS).map((k) => (
              <button key={k} type="button" aria-pressed={layout === k} onClick={() => setLayout(k)} style={pick(layout === k)}>{LAYOUT_LABELS[k]}</button>
            ))}
          </div>

          {layout !== "pages" && (
            <>
              <div style={{ ...row, marginTop: 10 }}>
                <span style={lab}>Plays</span>
                <button type="button" onClick={() => change({ skip: [] })} style={pick(opts.skip.length === 0)}>All</button>
                {cats.length > 1 && cats.map((c) => (
                  <button key={c} type="button" onClick={() => change({ skip: plays.filter((p) => p.category !== c).map((p) => p.id) })} style={pick(false)}>Only {c}</button>
                ))}
              </div>
              <div style={{ ...row, marginTop: 8 }} id="pb-plays" role="group" aria-label="Plays to include">
                {plays.map((p) => {
                  const on = numberOf.has(p.id);
                  return (
                    <button key={p.id} type="button" aria-pressed={on} title={on ? "Leave this play out" : "Put this play back"}
                      onClick={() => change({ skip: on ? [...opts.skip, p.id] : opts.skip.filter((x) => x !== p.id) })}
                      style={{ ...pick(on), textDecoration: on ? "none" : "line-through", opacity: on ? 1 : 0.55 }}>
                      <strong>{on ? numberOf.get(p.id) : "–"}</strong> {p.name}
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {layout === "wristband" && (
            <div style={{ ...row, marginTop: 10 }}>
              <span style={lab}>Card size</span>
              {Object.keys(WRIST_SIZES).map((k) => (
                <button key={k} type="button" aria-pressed={opts.size === k} onClick={() => change({ size: k })} style={pick(opts.size === k)}>{WRIST_SIZES[k].label} · {WRIST_SIZES[k].note}</button>
              ))}
              <span style={{ ...lab, marginLeft: 10 }}>Shows</span>
              {Object.keys(WRIST_STYLES).map((k) => (
                <button key={k} type="button" aria-pressed={opts.style === k} onClick={() => change({ style: k })} style={pick(opts.style === k)}>{WRIST_STYLES[k].label}</button>
              ))}
              <label style={{ ...lab, marginLeft: 10 }} htmlFor="pb-copies">Copies</label>
              <select id="pb-copies" value={opts.copies} onChange={(e) => change({ copies: copyCount(e.target.value) })} style={{ padding: "5px 8px", borderRadius: 6, border: "1px solid #b8c0cc", background: "#fff", fontSize: 13 }}>
                {COPY_CHOICES.map((n) => <option key={n} value={n}>{n}</option>)}
              </select>
            </div>
          )}

          {layout !== "pages" && (
            <p style={{ margin: "10px 0 0", color: "#4b5563", fontSize: 12.5 }} id="pb-help">
              {layout === "wristband"
                ? `Print at 100% (turn off "fit to page"), cut on the dashed lines, and try one card in the wristband before you cut them all. ${cards.length} ${cards.length === 1 ? "card" : "cards"} hold these plays, ${per} to a card. `
                : ""}
              The numbers follow your playbook order. Print the play sheet and the wristband cards with the same plays ticked, and a number means the same play on both.
            </p>
          )}
        </div>
      )}

      {error && <p style={{ color: "#b91c1c", padding: 20 }}>{error}</p>}
      {plays.length === 0 && <p style={{ padding: 40, fontFamily: "system-ui" }}>No plays to print yet.</p>}
      {plays.length > 0 && items.length === 0 && (single ? false : layout !== "pages") && (
        <p style={{ padding: 40, fontFamily: "system-ui" }}>Every play is left out. Put at least one back to print.</p>
      )}

      {(single || layout === "pages") && (
        <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 20px" }}>
          {plays.map((p) => (
            <div key={p.id} className="sheet" style={{ padding: "8px 0 28px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: 6, marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{p.name}</div>
                  <div style={{ fontSize: 13, color: "#555" }}>
                    {p.category}{p.formation ? ` · ${p.formation}` : ""}
                  </div>
                </div>
                <div style={{ textAlign: "right", fontSize: 12, color: "#555" }}>
                  <div style={{ fontWeight: 700, color: "#111" }}>{(team?.name || "").toUpperCase()}</div>
                  <div>{sportLabel(team?.sport || "football")} playbook</div>
                </div>
              </div>

              <div style={{ display: "flex", gap: 18, alignItems: "flex-start" }}>
                <div style={{ width: 420, maxWidth: "62%", border: "1px solid #cbd5cf", borderRadius: 8, overflow: "hidden" }}>
                  <PlayField diagram={p.diagram} theme="paper" sport={team?.sport} style={{ display: "block", width: "100%" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color: "#666", marginBottom: 6 }}>Coaching notes</div>
                  <div style={{ fontSize: 14, lineHeight: 1.5, whiteSpace: "pre-wrap" }}>{p.notes || "—"}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!single && layout === "sheet" && items.length > 0 && (
        <div className="pb-pad" style={{ maxWidth: 780, margin: "0 auto", padding: "20px 20px 28px", fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
          {sheetPages.map((group, pi) => (
            <div key={pi} className="sheet" id={`pb-sheet-${pi + 1}`} style={{ paddingBottom: 16 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", borderBottom: "2px solid #111", paddingBottom: 5, marginBottom: 10 }}>
                <div style={{ fontSize: 20, fontWeight: 800 }}>{teamName} — PLAY SHEET</div>
                <div style={{ fontSize: 11.5, color: "#555" }}>
                  {sportLabel(team?.sport || "football")}{team?.season ? ` · ${team.season}` : ""}{sheetPages.length > 1 ? ` · page ${pi + 1} of ${sheetPages.length}` : ""}
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "0.14in" }}>
                {group.map(({ n, play }) => (
                  <div key={play.id} className="pb-keep" data-play={n} style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 3 }}>
                      <span style={{ flex: "none", minWidth: 22, height: 22, padding: "0 4px", borderRadius: 11, background: "#111", color: "#fff", fontSize: 12.5, fontWeight: 800, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{n}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{play.name}</span>
                    </div>
                    <div style={{ border: "1px solid #b9c7be", borderRadius: 5, overflow: "hidden" }}>
                      <PlayField diagram={play.diagram} theme="paper" sport={team?.sport} style={{ display: "block", width: "100%" }} />
                    </div>
                    <div style={{ fontSize: 9.5, color: "#555", marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {play.category}{play.formation ? ` · ${play.formation}` : ""}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {!single && layout === "wristband" && items.length > 0 && (
        <div className="pb-pad pb-scroll" style={{ padding: "20px 20px 28px", fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, sans-serif" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.2in", alignItems: "flex-start" }} id="pb-cards">
            {Array.from({ length: opts.copies }).flatMap((_, c) => cards.map((group, ci) => (
              <WristCard key={`${c}-${ci}`} group={group} per={per} size={size} style={opts.style} sport={team?.sport} />
            )))}
          </div>
        </div>
      )}
    </div>
  );
}

// One insert card, at its real size. The dashed edge is the cut line.
function WristCard({ group, per, size, style, sport }) {
  const box = {
    width: `${size.w}in`, height: `${size.h}in`, flex: "none", boxSizing: "border-box",
    border: "1px dashed #444", background: "#fff", color: "#111", overflow: "hidden",
  };
  if (style === "names") {
    const rows = Math.ceil(per / 2);
    const slots = Array.from({ length: per }, (_, i) => group[i] || null);
    return (
      <div className="pb-keep pb-card" data-style="names" style={{ ...box, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: `repeat(${rows}, 1fr)`, gridAutoFlow: "column" }}>
        {slots.map((x, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 5, padding: "0 6px", minWidth: 0, borderBottom: (i + 1) % rows ? "1px solid #c9ced6" : "none", borderRight: i < rows ? "1px solid #c9ced6" : "none" }}>
            {x && <span style={{ flex: "none", width: 20, fontSize: 15, fontWeight: 800, textAlign: "right" }}>{x.n}</span>}
            {x && <span style={{ fontSize: 12, fontWeight: 600, lineHeight: 1.1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.play.name}</span>}
          </div>
        ))}
      </div>
    );
  }
  const slots = Array.from({ length: per }, (_, i) => group[i] || null);
  const cols = per / 2;
  return (
    <div className="pb-keep pb-card" data-style="diagrams" style={{ ...box, display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gridTemplateRows: "1fr 1fr" }}>
      {slots.map((x, i) => (
        <div key={i} style={{ minWidth: 0, minHeight: 0, display: "flex", flexDirection: "column", padding: "2px 3px 3px", borderRight: (i + 1) % cols ? "1px solid #c9ced6" : "none", borderBottom: i < cols ? "1px solid #c9ced6" : "none" }}>
          {x && (
            <>
              <div style={{ flex: "none", display: "flex", alignItems: "baseline", gap: 4, height: 15, overflow: "hidden" }}>
                <span style={{ fontSize: 13, fontWeight: 800, lineHeight: "15px" }}>{x.n}</span>
                <span style={{ fontSize: 8, fontWeight: 600, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{x.play.name}</span>
              </div>
              <div style={{ flex: 1, minHeight: 0 }}>
                <PlayField diagram={x.play.diagram} theme="paper" sport={sport} style={{ display: "block", width: "100%", height: "100%" }} />
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

const btn = { background: "#2f6bff", color: "#fff", border: "none", borderRadius: 8, padding: "8px 14px", fontWeight: 700, fontSize: 13, cursor: "pointer" };
const row = { display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center" };
const lab = { fontWeight: 700, fontSize: 12, textTransform: "uppercase", letterSpacing: 0.5, color: "#4b5563", marginRight: 2 };
const pick = (on) => ({
  background: on ? "#0f1b33" : "#fff", color: on ? "#fff" : "#1f2937", border: `1px solid ${on ? "#0f1b33" : "#b8c0cc"}`,
  borderRadius: 999, padding: "5px 11px", fontSize: 12.5, fontWeight: 600, cursor: "pointer",
});
