"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui";

// The outreach review queue (owner directive, 2026-12-12). The owner's
// assistant can add a draft win-back email here and nothing more; each draft
// waits until the owner presses Send or Skip. Nothing is sent automatically.
//
// items: null when the queue table is not set up, otherwise the drafts, each
// already carrying the coach's details and the email exactly as it would go:
//   { id, status, created_at, decided_at, decision_note, reason, built,
//     confidence, proposed_by, email, coach_name, teams: [text], subject,
//     preview, flags: [text] }
// Central time, spelled out, so the server and the browser print the same thing.
const when = (iso) => `${new Date(iso).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Chicago" })} CT`;

export default function AdminOutreach({ items }) {
  const router = useRouter();
  const [busy, setBusy] = useState(null);     // id being sent or skipped
  const [armed, setArmed] = useState(null);   // id whose Send is waiting for the second click
  const [notice, setNotice] = useState(null); // { ok, text }
  // The draft being edited: { id, subject, body }. The boxes start with the
  // email exactly as it reads (greeting included), so what is typed is what goes.
  const [editing, setEditing] = useState(null);

  if (!items) {
    return (
      <div className="mb-10">
        <h2 className="text-xl font-bold mb-1">🤝 OUTREACH</h2>
        <p className="text-sm text-slate-500">The outreach queue isn&apos;t set up on the database yet.</p>
      </div>
    );
  }

  const waiting = items.filter((i) => i.status === "pending");
  const done = items.filter((i) => i.status !== "pending").slice(0, 8);

  async function saveEdit(item) {
    setBusy(item.id);
    setNotice(null);
    let saved = false;
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, action: "edit", subject: editing.subject, body: editing.body }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) setNotice({ ok: false, text: data.error || "Your changes were not saved. Try again." });
      else { saved = true; setNotice({ ok: true, text: `Saved your changes to the draft for ${item.email}. Not sent yet.` }); }
    } catch {
      setNotice({ ok: false, text: "Network error. Your changes were not saved; try again." });
    }
    // On a failure the boxes stay open with what was typed.
    if (saved) setEditing(null);
    setBusy(null);
    router.refresh();
  }

  async function decide(item, action) {
    setBusy(item.id);
    setNotice(null);
    try {
      const res = await fetch("/api/admin/outreach", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, action }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) setNotice({ ok: false, text: data.error || "That did not work. Try again." });
      else setNotice({ ok: true, text: action === "send" ? `Sent to ${data.to || item.email}.` : `Skipped the draft for ${item.email}.` });
    } catch {
      setNotice({ ok: false, text: "Network error. Nothing was changed; try again." });
    }
    setArmed(null);
    setBusy(null);
    router.refresh();
  }

  return (
    <div className="mb-10">
      <h2 className="text-xl font-bold mb-1">
        🤝 OUTREACH{" "}
        {waiting.length > 0 && <span className="text-orange-400 text-base">({waiting.length} waiting)</span>}
      </h2>
      <p className="text-sm text-slate-500 mb-4">
        Win-back emails drafted for you. Edit the wording if you like. Nothing goes out until you press Send; it then goes from the app, with the unsubscribe link, and shows under Emails Sent.
      </p>
      {notice && <p role="status" className={`text-sm mb-4 ${notice.ok ? "text-green-400" : "text-red-400"}`}>{notice.text}</p>}

      {waiting.length === 0 ? (
        <Card><p className="text-slate-500 text-sm text-center py-4">No drafts waiting.</p></Card>
      ) : (
        <div className="space-y-4">
          {waiting.map((it) => (
            <div key={it.id} data-outreach={it.id}>
            <Card className="border-orange-500/20">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 mb-2">
                <p className="font-semibold text-white break-all">
                  {it.coach_name || "Coach"} <span className="font-normal text-slate-400">&lt;{it.email}&gt;</span>
                </p>
                <p className="text-xs text-slate-500">{it.proposed_by || "assistant"} · {when(it.created_at)}</p>
              </div>
              {it.teams.length > 0 && <p className="text-xs text-slate-400 mb-2">{it.teams.join(" · ")}</p>}
              {it.flags.length > 0 && (
                <p className="text-xs text-amber-300 mb-2">{it.flags.map((f) => `⚠️ ${f}`).join(" · ")}</p>
              )}
              <dl className="text-sm text-slate-300 space-y-1 mb-3">
                <div><dt className="inline text-slate-500">Why now: </dt><dd className="inline">{it.reason}</dd></div>
                {it.built && <div><dt className="inline text-slate-500">What they built: </dt><dd className="inline">{it.built}</dd></div>}
                {it.confidence && <div><dt className="inline text-slate-500">Confidence: </dt><dd className="inline">{it.confidence}</dd></div>}
              </dl>
              {editing?.id === it.id ? (
                <div className="rounded-xl border border-[var(--color-accent-blue)]/40 bg-black/20 p-4 mb-4">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-2">Editing the email to {it.email}</p>
                  <label className="block text-xs text-slate-400 mb-1" htmlFor={`outreach-subject-${it.id}`}>Subject</label>
                  <input
                    id={`outreach-subject-${it.id}`}
                    type="text"
                    value={editing.subject}
                    maxLength={150}
                    onChange={(e) => setEditing({ ...editing, subject: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white mb-3"
                  />
                  <label className="block text-xs text-slate-400 mb-1" htmlFor={`outreach-body-${it.id}`}>Message</label>
                  <textarea
                    id={`outreach-body-${it.id}`}
                    value={editing.body}
                    maxLength={5000}
                    rows={Math.min(18, Math.max(8, editing.body.split("\n").length + 2))}
                    onChange={(e) => setEditing({ ...editing, body: e.target.value })}
                    className="w-full rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-white"
                  />
                  <p className="text-xs text-slate-500 mt-2">This is the whole email, greeting included. The unsubscribe link is added under it when it sends.</p>
                </div>
              ) : (
                <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4 mb-4">
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-2">The email as {it.email} will read it</p>
                  <p className="text-sm font-semibold text-white mb-2 break-words">{it.subject}</p>
                  <p className="text-sm text-slate-200 whitespace-pre-wrap break-words">{it.preview}</p>
                </div>
              )}
              <div className="flex flex-wrap items-center gap-3">
                {editing?.id === it.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => saveEdit(it)}
                      disabled={busy === it.id || !editing.subject.trim() || !editing.body.trim()}
                      className="rounded-lg bg-[var(--color-accent-blue)] px-4 py-2 text-sm font-semibold text-white disabled:opacity-50"
                    >
                      {busy === it.id ? "Saving…" : "Save changes"}
                    </button>
                    <button type="button" onClick={() => setEditing(null)} disabled={busy === it.id} className="text-sm text-slate-400 hover:text-white">
                      Cancel
                    </button>
                  </>
                ) : armed === it.id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => decide(it, "send")}
                      disabled={busy === it.id}
                      className="rounded-lg bg-[var(--color-accent-green)] px-4 py-2 text-sm font-semibold text-black disabled:opacity-50"
                    >
                      {busy === it.id ? "Sending…" : `Yes, send to ${it.email}`}
                    </button>
                    <button type="button" onClick={() => setArmed(null)} disabled={busy === it.id} className="text-sm text-slate-400 hover:text-white">
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => setArmed(it.id)}
                      disabled={busy !== null || editing !== null}
                      className="rounded-lg bg-[var(--color-accent-green)] px-4 py-2 text-sm font-semibold text-black disabled:opacity-50"
                    >
                      📨 Send
                    </button>
                    <button
                      type="button"
                      onClick={() => { setArmed(null); setNotice(null); setEditing({ id: it.id, subject: it.subject, body: it.preview }); }}
                      disabled={busy !== null || editing !== null}
                      className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-white/5 disabled:opacity-50"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => decide(it, "skip")}
                      disabled={busy !== null || editing !== null}
                      className="rounded-lg border border-white/10 px-4 py-2 text-sm font-semibold text-slate-300 hover:bg-white/5 disabled:opacity-50"
                    >
                      {busy === it.id ? "Skipping…" : "Skip"}
                    </button>
                  </>
                )}
              </div>
            </Card>
            </div>
          ))}
        </div>
      )}

      {done.length > 0 && (
        <div className="mt-4 text-sm">
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-500 mb-2">Recently decided</p>
          <ul className="space-y-1">
            {done.map((it) => (
              <li key={it.id} className="text-slate-400 break-words">
                <span className={it.status === "sent" ? "text-green-400" : "text-slate-500"}>{it.status === "sent" ? "Sent" : "Skipped"}</span>
                {" · "}{it.email}{" · "}{it.subject}
                {it.decided_at ? ` · ${when(it.decided_at)}` : ""}
                {it.decision_note ? ` · ${it.decision_note}` : ""}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
