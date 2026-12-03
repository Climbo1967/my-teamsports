"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Card, Button, TextArea } from "@/components/ui";

const fmtDay = (iso) => new Date(iso).toLocaleDateString("en-US", { month: "short", day: "numeric" });

export default function AdminSupport({ initial, replies }) {
  const supabase = createClient();
  // Derived from the server prop each render: the console soft-refreshes its
  // data every 30 s (AdminDirectory), and seeding useState(initial) once meant
  // new tickets only showed after a hard reload. Status changes made here are
  // kept as overrides until the next refresh brings them back from the server.
  const [statusOverride, setStatusOverride] = useState({});
  const items = (initial || []).map((i) => (statusOverride[i.id] ? { ...i, status: statusOverride[i.id] } : i));
  const [filter, setFilter] = useState("open");
  const [busyId, setBusyId] = useState(null);

  // Replies are sent THROUGH the app (My-Team Sports Support), not from the
  // admin's own mail program (Ron, 2026-12-03). The draft lives in state, so
  // the 30 s refresh does not wipe what is being typed. A reply just sent is
  // shown from `sentHere` until the refresh returns it from the server.
  const [replyFor, setReplyFor] = useState(null);
  const [draft, setDraft] = useState("");
  const [resolveOnSend, setResolveOnSend] = useState(true);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [notice, setNotice] = useState("");
  const [sentHere, setSentHere] = useState([]);

  const serverReplyIds = new Set((replies || []).map((r) => r.id));
  const allReplies = [...(replies || []), ...sentHere.filter((r) => !serverReplyIds.has(r.id))];
  const repliesFor = (id) => allReplies.filter((r) => r.request_id === id);

  const shown = items.filter((i) => (filter === "all" ? true : i.status === filter));
  const openCount = items.filter((i) => i.status === "open").length;

  async function setStatus(item, status) {
    setBusyId(item.id);
    const { error } = await supabase.from("support_requests").update({ status }).eq("id", item.id);
    if (!error) setStatusOverride((m) => ({ ...m, [item.id]: status }));
    setBusyId(null);
  }

  function openReply(item) {
    setReplyFor(item.id);
    setDraft("");
    setSendError("");
    setResolveOnSend(item.status === "open");
  }

  async function sendReply(item) {
    const message = draft.trim();
    if (!message || sending) return;
    setSending(true);
    setSendError("");
    try {
      const res = await fetch("/api/admin/support-reply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ requestId: item.id, message, resolve: resolveOnSend }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setSendError(data.error || "The reply could not be sent. Try again.");
        return;
      }
      if (data.reply) setSentHere((list) => [...list, data.reply]);
      if (data.status && data.status !== item.status) setStatusOverride((m) => ({ ...m, [item.id]: data.status }));
      const extra = [
        data.saved === false ? "The email went out, but the copy could not be saved on the ticket." : "",
        data.resolveFailed ? "The ticket could not be marked resolved; use the button." : "",
      ].filter(Boolean).join(" ");
      setNotice(`✓ Reply sent to ${data.to} from My-Team Sports Support.${extra ? " " + extra : ""}`);
      setReplyFor(null);
      setDraft("");
    } catch {
      setSendError("The reply could not be sent. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="mb-10">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h2 className="text-xl font-bold">
          🛟 SUPPORT REQUESTS {openCount > 0 && <span className="text-sm text-orange-400">({openCount} open)</span>}
        </h2>
        <div className="flex gap-1 text-sm">
          {["open", "resolved", "all"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-lg capitalize ${filter === f ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {notice && (
        <p role="status" className="mb-3 text-sm text-[var(--color-accent-green)]">{notice}</p>
      )}

      {shown.length === 0 ? (
        <Card><p className="text-slate-500 text-sm text-center py-4">No {filter === "all" ? "" : filter} requests.</p></Card>
      ) : (
        <div className="space-y-3">
          {shown.map((it) => {
            const sent = repliesFor(it.id);
            const replying = replyFor === it.id;
            return (
              <Card key={it.id} className={it.status === "resolved" ? "opacity-60" : "border-orange-500/20"}>
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="min-w-0">
                    <h4 className="font-bold text-white break-words">{it.subject}</h4>
                    <p className="text-xs text-slate-500 break-words">
                      {it.coach_name ? it.coach_name + " · " : ""}{it.coach_email}{it.team_name ? " · " + it.team_name : ""}
                    </p>
                  </div>
                  <span className="text-xs text-slate-500 whitespace-nowrap">{fmtDay(it.created_at)}</span>
                </div>
                <p className="text-slate-300 text-sm whitespace-pre-wrap break-words leading-relaxed mb-3">{it.message}</p>

                {sent.length > 0 && (
                  <div className="mb-3 space-y-2">
                    {sent.map((r) => (
                      <div key={r.id} className="border-l-2 border-[var(--color-accent-green)]/60 pl-3">
                        <p className="text-xs text-slate-500 mb-0.5">Replied {fmtDay(r.created_at)} · from My-Team Sports Support</p>
                        <p className="text-slate-300 text-sm whitespace-pre-wrap break-words leading-relaxed">{r.body}</p>
                      </div>
                    ))}
                  </div>
                )}

                {replying ? (
                  <div className="mb-1">
                    <label htmlFor={`reply-${it.id}`} className="block text-xs text-slate-400 mb-1">
                      Reply to {it.coach_email}
                    </label>
                    <TextArea
                      id={`reply-${it.id}`}
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      rows={5}
                      maxLength={5000}
                      autoFocus
                      placeholder="Type your answer…"
                    />
                    <p className="text-xs text-slate-500 mt-1 mb-3">
                      Goes out from My-Team Sports Support (noreply@my-teamsports.com) with their message quoted. If they answer, it comes to support@2bcreations.com.
                    </p>
                    {sendError && <p role="alert" className="text-sm text-red-400 mb-3">{sendError}</p>}
                    <div className="flex flex-wrap gap-4 items-center">
                      <Button variant="green" onClick={() => sendReply(it)} disabled={sending || !draft.trim()}>
                        {sending ? "Sending…" : "Send reply"}
                      </Button>
                      <label className="flex items-center gap-2 text-xs text-slate-400">
                        <input
                          type="checkbox"
                          checked={resolveOnSend}
                          onChange={(e) => setResolveOnSend(e.target.checked)}
                          disabled={it.status === "resolved"}
                        />
                        Mark resolved when sent
                      </label>
                      <button onClick={() => { setReplyFor(null); setSendError(""); }} disabled={sending} className="text-xs text-slate-400 hover:text-white disabled:opacity-50">
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-4 items-center">
                    <button
                      onClick={() => openReply(it)}
                      className="text-xs font-semibold text-[var(--color-accent-green)] hover:underline"
                    >
                      ✉️ Reply
                    </button>
                    {it.status === "open" ? (
                      <button onClick={() => setStatus(it, "resolved")} disabled={busyId === it.id} className="text-xs text-slate-400 hover:text-white disabled:opacity-50">
                        {busyId === it.id ? "..." : "✓ Mark resolved"}
                      </button>
                    ) : (
                      <button onClick={() => setStatus(it, "open")} disabled={busyId === it.id} className="text-xs text-slate-400 hover:text-white disabled:opacity-50">
                        Reopen
                      </button>
                    )}
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
