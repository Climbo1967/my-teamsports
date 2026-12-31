"use client";

// One scouting report: the form a coach fills in while watching an opponent.
//
// It is used on a phone in the stands, so it saves by itself a moment after
// every change (and when the coach switches away), and nothing is lost by
// closing the page. What it asks comes from src/lib/scouting.js, per sport.

import { use, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button, Card, ErrorText, Input, Spinner, TextArea } from "@/components/ui";
import { confirmDialog } from "@/components/confirm";
import { aiActiveFor } from "@/lib/pricing";
import { browserTimeZone } from "@/lib/aiDates";
import { hasBoard, normalizeDiagram, isEmptyDiagram } from "@/lib/playbook";
import PlaybookBoard from "@/components/PlaybookBoard";
import PlayField from "@/components/PlayField";
import { formFor, cleanData, reportCounts, MAX_ROWS } from "@/lib/scouting";

const SMALL_ONE = { num: "col-span-3 sm:col-span-2", name: "col-span-6 sm:col-span-6", pos: "col-span-3 sm:col-span-4" };
const SMALL_TWO = { num: "col-span-3 sm:col-span-2", name: "col-span-9 sm:col-span-4", pos: "col-span-6 sm:col-span-3" };
const WIDE = { 1: "sm:col-span-12", 2: "sm:col-span-6", 3: "sm:col-span-4", 4: "sm:col-span-3" };

// The working copy: what was saved, with a few blank rows to type into.
function workingCopy(raw, sport) {
  const form = formFor(sport);
  const d = cleanData(raw, sport);
  form.tables.forEach((t, i) => {
    const rows = d.tables[t.key] || [];
    const min = i === 0 ? 3 : 2;
    while (rows.length < min) rows.push({});
    d.tables[t.key] = rows;
  });
  return d;
}

export default function ScoutingReportPage({ params }) {
  const { teamId, reportId } = use(params);
  const router = useRouter();
  const supabase = createClient();
  const base = `/dashboard/teams/${teamId}/scouting`;

  const [team, setTeam] = useState(undefined);
  const [report, setReport] = useState(undefined);
  const [opponent, setOpponent] = useState("");
  const [scoutedOn, setScoutedOn] = useState("");
  const [data, setData] = useState(null);
  const [rev, setRev] = useState(0);           // goes up on every change
  const [status, setStatus] = useState("idle"); // idle | saving | saved | error
  const [savedAt, setSavedAt] = useState("");

  // AI game plan
  const [plan, setPlan] = useState(null);       // { text, at }
  const [planBusy, setPlanBusy] = useState(false);
  const [planError, setPlanError] = useState(null);
  const [planStale, setPlanStale] = useState(false);

  const latest = useRef(null);   // what is on screen now
  const savedRev = useRef(0);    // the last change that reached the database
  const inFlight = useRef(false);
  const again = useRef(false);

  useEffect(() => {
    let live = true;
    (async () => {
      const [{ data: t }, { data: r }] = await Promise.all([
        supabase.from("teams").select("name, sport, ai_enabled, ai_paid_through, ai_trial_ends_at").eq("id", teamId).single(),
        supabase.from("scouting_reports").select("*").eq("id", reportId).eq("team_id", teamId).maybeSingle(),
      ]);
      if (!live) return;
      setTeam(t || null);
      setReport(r || null);
      if (r) {
        setOpponent(r.opponent || "");
        setScoutedOn(r.scouted_on || "");
        setData(workingCopy(r.data, r.sport || t?.sport));
        if (r.ai_plan) setPlan({ text: r.ai_plan, at: r.ai_plan_at });
      }
    })();
    return () => { live = false; };
  }, [teamId, reportId]); // eslint-disable-line react-hooks/exhaustive-deps

  const sport = report?.sport || team?.sport || "other";

  useEffect(() => {
    latest.current = report && data ? { rev, opponent, scoutedOn, data, sport, fallback: report.opponent } : null;
  });

  const save = useCallback(async () => {
    const cur = latest.current;
    if (!cur || cur.rev === savedRev.current) return true;
    if (inFlight.current) { again.current = true; return true; }
    inFlight.current = true;
    setStatus("saving");
    const { error } = await supabase.from("scouting_reports").update({
      opponent: cur.opponent.trim().slice(0, 80) || cur.fallback,
      scouted_on: /^\d{4}-\d{2}-\d{2}$/.test(cur.scoutedOn) ? cur.scoutedOn : null,
      data: cleanData(cur.data, cur.sport),
    }).eq("id", reportId);
    inFlight.current = false;
    if (error) { setStatus("error"); return false; }
    savedRev.current = cur.rev;
    setSavedAt(new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }));
    setStatus("saved");
    if (again.current) { again.current = false; return save(); }
    return true;
  }, [reportId]); // eslint-disable-line react-hooks/exhaustive-deps

  // Save a moment after the coach stops typing.
  useEffect(() => {
    if (rev === 0) return undefined;
    const t = setTimeout(() => { save(); }, 1200);
    return () => clearTimeout(t);
  }, [rev, save]);

  // ...and at once when the coach switches apps, locks the phone or leaves.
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

  const touch = () => { setRev((r) => r + 1); setPlanStale(true); };
  const edit = (fn) => { setData((d) => fn(d)); touch(); };

  async function buildPlan() {
    setPlanBusy(true); setPlanError(null);
    try {
      const saved = await save();
      if (!saved) throw new Error("Your latest changes could not be saved, so the game plan was not built. Check your connection and try again.");
      const res = await fetch("/api/ai-coach/game-plan", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamId, reportId, tz: browserTimeZone() }),
      });
      // A platform timeout answers with an HTML page, not JSON.
      const out = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(out.error || "Could not build the game plan.");
      setPlan({ text: out.plan, at: out.generatedAt });
      setPlanStale(false);
    } catch (e) { setPlanError(e.message); } finally { setPlanBusy(false); }
  }

  async function openPrint() {
    await save();
    router.push(`${base}/${reportId}/print`);
  }

  async function remove() {
    const ok = await confirmDialog({
      title: "Delete this scouting report?",
      message: `Your report on ${opponent || "this opponent"} will be gone for good, along with its AI game plan.`,
      confirmLabel: "Delete report",
      danger: true,
    });
    if (!ok) return;
    savedRev.current = rev; // nothing left to save
    const { error } = await supabase.from("scouting_reports").delete().eq("id", reportId);
    if (error) { setStatus("error"); return; }
    router.push(base);
  }

  if (team === undefined || report === undefined) return <Spinner />;
  if (!report || !data) {
    return (
      <Card className="max-w-xl">
        <p className="text-white font-semibold mb-2">That scouting report isn&apos;t here.</p>
        <p className="text-slate-400 text-sm mb-4">It may have been deleted by another coach on your staff.</p>
        <Link href={base} className="text-[var(--color-accent-blue)] font-semibold text-sm">← All scouting reports</Link>
      </Card>
    );
  }

  const form = formFor(sport);
  const aiOn = aiActiveFor(team || {});
  const counts = reportCounts(data, sport);
  const who = opponent.trim() || "this opponent";
  const setTop = (key, max) => (e) => edit((d) => ({ ...d, [key]: e.target.value.slice(0, max) }));

  const saveLine = status === "saving" ? "Saving..."
    : status === "error" ? "Not saved"
    : status === "saved" ? `Saved ${savedAt}`
    : "Saves as you type";

  return (
    <div className="max-w-4xl">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <Link href={base} className="text-sm text-slate-400 hover:text-white no-underline">← All scouting reports</Link>
        <div className="flex items-center gap-3">
          <span id="scout-save" className={`text-xs ${status === "error" ? "text-red-400 font-semibold" : "text-slate-500"}`}>{saveLine}</span>
          {status === "error" && <button type="button" onClick={save} className="text-xs text-[var(--color-accent-blue)] font-semibold hover:underline">Try again</button>}
          <Button variant="ghost" onClick={openPrint} className="!py-2">🖨 Print</Button>
        </div>
      </div>
      {status === "error" && (
        <p className="mb-4 rounded-lg border border-red-500/30 bg-red-500/[0.07] px-4 py-2.5 text-sm text-red-200">
          Your last change did not save. Check your connection, then tap Try again. Keep this page open until it says Saved.
        </p>
      )}

      {/* WHO */}
      <Card className="mb-6">
        <div className="grid grid-cols-12 gap-3">
          <div className="col-span-12 sm:col-span-8">
            <FieldLabel htmlFor="scout-name">Opponent</FieldLabel>
            <Input id="scout-name" value={opponent} maxLength={80} placeholder="Opponent's name"
              onChange={(e) => { setOpponent(e.target.value); touch(); }} className="text-lg font-semibold" />
          </div>
          <div className="col-span-12 sm:col-span-4">
            <FieldLabel htmlFor="scout-day">Scouted on</FieldLabel>
            <Input id="scout-day" type="date" value={scoutedOn} onChange={(e) => { setScoutedOn(e.target.value); touch(); }} />
          </div>
          <div className="col-span-6 sm:col-span-3">
            <FieldLabel htmlFor="scout-record">Their record</FieldLabel>
            <Input id="scout-record" value={data.record} onChange={setTop("record", 40)} placeholder="5-2" />
          </div>
          <div className="col-span-6 sm:col-span-4">
            <FieldLabel htmlFor="scout-coach">Head coach</FieldLabel>
            <Input id="scout-coach" value={data.coach} onChange={setTop("coach", 80)} />
          </div>
          <div className="col-span-12 sm:col-span-5">
            <FieldLabel htmlFor="scout-watched">Game you watched</FieldLabel>
            <Input id="scout-watched" value={data.watched} onChange={setTop("watched", 160)} placeholder="vs Eagles, lost by 6" />
          </div>
        </div>
      </Card>

      {/* PLAYERS */}
      {form.tables.map((t) => (
        <PlayerTable
          key={t.key} table={t} rows={data.tables[t.key] || []}
          onChange={(rows) => edit((d) => ({ ...d, tables: { ...d.tables, [t.key]: rows } }))}
        />
      ))}

      {/* WHAT THEY DO */}
      <div className="grid md:grid-cols-2 gap-6 mb-6">
        {form.sections.map((s) => (
          <Card key={s.key}>
            <h3 className="font-bold mb-4">{s.title}</h3>
            <div className="space-y-4">
              {s.fields.map((fld) => {
                const value = data.f[fld.id] || "";
                const set = (v) => edit((d) => ({ ...d, f: { ...d.f, [fld.id]: v } }));
                return (
                  <div key={fld.id}>
                    <FieldLabel htmlFor={fld.pick ? undefined : `f-${fld.id}`}>{fld.label}</FieldLabel>
                    {fld.pick ? (
                      <div className="flex flex-wrap gap-2" role="group" aria-label={fld.label}>
                        {fld.pick.map((opt) => (
                          <Chip key={opt} on={value === opt} onClick={() => set(value === opt ? "" : opt)}>{opt}</Chip>
                        ))}
                      </div>
                    ) : (
                      <Input id={`f-${fld.id}`} value={value} maxLength={160} placeholder={fld.ph || ""} onChange={(e) => set(e.target.value)} />
                    )}
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      {/* TENDENCIES */}
      <Card className="mb-6">
        <h3 className="font-bold mb-1">Tendencies</h3>
        <p className="text-slate-400 text-sm mb-4">Tap what you saw.</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Tendencies" id="scout-tendencies">
          {form.tendencies.map((t) => {
            const on = data.checks.includes(t);
            return (
              <Chip key={t} on={on} onClick={() => edit((d) => ({ ...d, checks: on ? d.checks.filter((x) => x !== t) : [...d.checks, t] }))}>
                {t}
              </Chip>
            );
          })}
        </div>
      </Card>

      {/* DRAWINGS */}
      {hasBoard(sport) && form.diagrams.length > 0 && (
        <Card className="mb-6">
          <h3 className="font-bold mb-1">Draw what they run</h3>
          <p className="text-slate-400 text-sm mb-4">Optional. Draw what you saw twice, not what you saw once.</p>
          <div className="space-y-4">
            {form.diagrams.map((g) => (
              <DiagramBox
                key={g.key} label={g.label} sport={sport} value={data.diagrams[g.key]}
                onChange={(dia) => edit((d) => {
                  const diagrams = { ...d.diagrams };
                  if (isEmptyDiagram(dia)) delete diagrams[g.key]; else diagrams[g.key] = dia;
                  return { ...d, diagrams };
                })}
              />
            ))}
          </div>
        </Card>
      )}

      {/* KEYS */}
      <Card className="mb-6">
        <h3 className="font-bold mb-1">Keys to the game</h3>
        <p className="text-slate-400 text-sm mb-4">Three, in order. Only what you would say to your players.</p>
        <div className="space-y-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="w-6 text-center font-bold text-[var(--color-accent-blue)]">{i + 1}</span>
              <Input
                aria-label={`Key ${i + 1}`} value={data.keys[i] || ""} maxLength={160}
                onChange={(e) => edit((d) => ({ ...d, keys: d.keys.map((k, j) => (j === i ? e.target.value : k)) }))}
              />
            </div>
          ))}
        </div>
        <div className="mt-5">
          <FieldLabel htmlFor="scout-answer">What we do about it</FieldLabel>
          <TextArea id="scout-answer" rows={4} value={data.answer} maxLength={1500} onChange={setTop("answer", 1500)}
            placeholder="How you line up, who guards whom, what you take away first." />
        </div>
      </Card>

      {/* AI GAME PLAN */}
      <section id="scout-plan" className="border-t border-white/10 pt-8 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="min-w-[220px] flex-1">
            <h2 className="text-xl font-bold">🧠 AI game plan</h2>
            <p className="text-slate-400 text-sm">Your assistant coach reads this report and writes a game plan for {who}, with a practice to get ready for it.</p>
          </div>
          {aiOn && (
            <Button variant="green" onClick={buildPlan} disabled={planBusy}>
              {planBusy ? "Reading your report..." : plan ? "Rebuild game plan" : "Build game plan"}
            </Button>
          )}
        </div>
        <ErrorText>{planError}</ErrorText>
        {!aiOn && (
          <Card className="border-blue-500/25">
            <p className="text-slate-300 text-sm mb-4">
              The AI Assistant Coach turns a scouting report into a game plan and a practice plan. It is a paid add-on on your team&apos;s Billing page. Your scouting reports stay yours either way.
            </p>
            <Link href={`/dashboard/teams/${teamId}/billing`} className="inline-block bg-[var(--color-accent-green)] text-white font-semibold text-sm px-5 py-2.5 rounded-lg hover:bg-green-500 transition-all no-underline">
              Unlock on your Billing page
            </Link>
          </Card>
        )}
        {aiOn && !plan && !planBusy && !planError && (
          <p className="text-slate-500 text-sm">
            {counts.filled < 3
              ? "Fill in a few things above first: a key player or two, what they run, what you ticked. Then tap Build game plan."
              : "Tap Build game plan. It needs no stats, only what you wrote above."}
          </p>
        )}
        {planBusy && <Spinner />}
        {plan && !planBusy && (
          <Card>
            {planStale && (
              <p className="text-xs text-yellow-300 mb-3">You changed the report after this plan was written. Tap Rebuild game plan to bring it up to date.</p>
            )}
            <p className="text-slate-200 text-sm whitespace-pre-wrap leading-relaxed" id="scout-plan-text">{plan.text}</p>
            {plan.at && (
              <p className="text-xs text-slate-600 mt-5">
                Written {new Date(plan.at).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} · AI-generated advice — use your coaching judgment. It prints with the report.
              </p>
            )}
          </Card>
        )}
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className={`text-xs ${status === "error" ? "text-red-400 font-semibold" : "text-slate-500"}`}>{saveLine}</span>
        <div className="flex gap-3">
          <Button variant="ghost" onClick={openPrint}>🖨 Print</Button>
          <Button variant="danger" onClick={remove}>Delete report</Button>
        </div>
      </div>
    </div>
  );
}

function FieldLabel({ htmlFor, children }) {
  return <label htmlFor={htmlFor} className="block text-xs font-medium text-slate-400 mb-1.5">{children}</label>;
}

function Chip({ on, onClick, children }) {
  return (
    <button
      type="button" aria-pressed={on} onClick={onClick}
      className={`px-3 py-2 rounded-lg text-sm border transition-colors ${
        on
          ? "bg-[var(--color-accent-blue)] border-[var(--color-accent-blue)] text-white font-semibold"
          : "bg-white/[0.05] border-white/10 text-slate-300 hover:border-white/25"
      }`}
    >
      {children}
    </button>
  );
}

function PlayerTable({ table, rows, onChange }) {
  const smalls = table.cols.filter((c) => c.size === "pos").length;
  const span = smalls >= 2 ? SMALL_TWO : SMALL_ONE;
  const wide = table.cols.filter((c) => !c.size);
  const wideSpan = WIDE[wide.length] || WIDE[3];
  const setCell = (i, key, v) => onChange(rows.map((r, j) => (j === i ? { ...r, [key]: v } : r)));

  return (
    <Card className="mb-6">
      <h3 className="font-bold mb-1">{table.title}</h3>
      {table.hint ? <p className="text-slate-400 text-sm mb-4">{table.hint}</p> : <div className="mb-4" />}
      <div className="space-y-3" data-table={table.key}>
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-12 gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
            {table.cols.filter((c) => c.size).map((c) => (
              <div key={c.key} className={span[c.size]}>
                <Input
                  aria-label={`${table.title} ${i + 1}: ${c.label}`} placeholder={c.label}
                  value={r[c.key] || ""} maxLength={40}
                  inputMode={c.size === "num" ? "numeric" : undefined}
                  onChange={(e) => setCell(i, c.key, e.target.value)} className="!px-3"
                />
              </div>
            ))}
            {wide.map((c) => (
              <div key={c.key} className={`col-span-12 ${wideSpan}`}>
                <label className="block text-[11px] text-slate-500 mb-1">{c.label}</label>
                <Input
                  aria-label={`${table.title} ${i + 1}: ${c.label}`}
                  value={r[c.key] || ""} maxLength={160}
                  onChange={(e) => setCell(i, c.key, e.target.value)} className="!px-3"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
      {rows.length < MAX_ROWS && (
        <button type="button" onClick={() => onChange([...rows, {}])} className="mt-3 text-sm text-[var(--color-accent-blue)] font-semibold hover:underline">
          + Add another
        </button>
      )}
    </Card>
  );
}

function DiagramBox({ label, sport, value, onChange }) {
  const [open, setOpen] = useState(false);
  const has = !isEmptyDiagram(value);
  const seen = useRef("");

  // The board reports its drawing as soon as it opens; only a real change counts.
  const onBoard = useCallback((dia) => {
    const next = JSON.stringify(normalizeDiagram(dia));
    if (!seen.current) { seen.current = next; return; }
    if (next === seen.current) return;
    seen.current = next;
    onChange(dia);
  }, [onChange]);

  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold text-white">{label}</p>
        <button type="button" onClick={() => { seen.current = ""; setOpen((v) => !v); }}
          className="text-sm text-[var(--color-accent-blue)] font-semibold hover:underline">
          {open ? "Done drawing" : has ? "Edit drawing" : "Draw it"}
        </button>
      </div>
      {open ? (
        <div className="mt-3"><PlaybookBoard initial={value} onChange={onBoard} sport={sport} /></div>
      ) : has ? (
        <div className="mt-3 max-w-[260px] rounded-lg overflow-hidden border border-white/10">
          <PlayField diagram={value} sport={sport} style={{ display: "block", width: "100%" }} />
        </div>
      ) : null}
    </div>
  );
}
