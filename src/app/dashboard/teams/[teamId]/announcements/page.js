"use client";

import { use, useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Input, Label, Button, Card, EmptyState, ErrorText, Spinner, TextArea } from "@/components/ui";
import { confirmDialog } from "@/components/confirm";
import { useAudience } from "@/components/Audience";

export default function AnnouncementsPage({ params }) {
  const { teamId } = use(params);
  const who = useAudience();
  const supabase = createClient();
  const [posts, setPosts] = useState(null);
  const [subscribers, setSubscribers] = useState([]);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [sendingId, setSendingId] = useState(null);
  const [boardEnabled, setBoardEnabled] = useState(false);

  const load = useCallback(async () => {
    const [{ data, error: err }, { data: subs }, { data: team }] = await Promise.all([
      supabase.from("announcements").select("*").eq("team_id", teamId)
        .order("pinned", { ascending: false }).order("created_at", { ascending: false }),
      supabase.from("subscribers").select("id, email, name").eq("team_id", teamId),
      supabase.from("teams").select("board_enabled").eq("id", teamId).single(),
    ]);
    if (err) setError(err.message);
    setPosts(data || []);
    setSubscribers(subs || []);
    setBoardEnabled(Boolean(team?.board_enabled));
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { load(); }, [load]);

  async function post(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { data: created, error: err } = await supabase.from("announcements").insert({
      team_id: teamId,
      title: title.trim() || null,
      body: body.trim(),
    }).select().single();
    setBusy(false);
    if (err) { setError(err.message); return; }
    // When the team board is on, an announcement opens a matching thread so
    // parents have a place to reply (announcements themselves stay one-way).
    if (boardEnabled && created) {
      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("team_board_threads").insert({
        team_id: teamId,
        title: (created.title || created.body).slice(0, 150),
        announcement_id: created.id,
        created_by_coach: user?.id || null,
      });
    }
    setTitle("");
    setBody("");
    load();
  }

  async function togglePin(p) {
    await supabase.from("announcements").update({ pinned: !p.pinned }).eq("id", p.id);
    load();
  }

  async function remove(p) {
    if (!(await confirmDialog({ title: "Delete post?", message: "It disappears from the team site immediately.", confirmLabel: "Delete", danger: true }))) return;
    await supabase.from("announcements").delete().eq("id", p.id);
    load();
  }

  async function emailPost(p) {
    setSendingId(p.id);
    setError(null);
    try {
      const res = await fetch("/api/send-announcement", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ teamId, announcementId: p.id, subject: p.title || "Team update", body: p.body }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Could not send email.");
      await load();
      // Something went out, but not everything: say so instead of looking done.
      if (data.emailFailed > 0) {
        setError(`Sent to ${data.emailCount} email subscriber${data.emailCount === 1 ? "" : "s"} and ${data.pushCount} device${data.pushCount === 1 ? "" : "s"}, but ${data.emailFailed} email${data.emailFailed === 1 ? "" : "s"} failed: ${data.emailError || "unknown error"}. Try again to resend.`);
      }
    } catch (e) {
      setError(e.message);
    } finally {
      setSendingId(null);
    }
  }

  async function removeSubscriber(id) {
    if (!(await confirmDialog({ title: "Remove subscriber?", message: "They'll stop getting emailed announcements.", confirmLabel: "Remove", danger: true }))) return;
    const { error: err } = await supabase.from("subscribers").delete().eq("id", id);
    if (err) { setError(err.message); return; }
    setSubscribers((subs) => subs.filter((s) => s.id !== id));
  }

  if (!posts) return <Spinner />;

  return (
    <div className="max-w-3xl">
      <Card className="mb-8 border-blue-500/25">
        <h3 className="font-bold text-lg mb-4">POST TO THE TEAM</h3>
        <form onSubmit={post} className="space-y-4">
          <div>
            <Label>Title (optional)</Label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} placeholder="Saturday's game moved to 2pm" />
          </div>
          <div>
            <Label>Message *</Label>
            <TextArea value={body} onChange={(e) => setBody(e.target.value)} rows={3} maxLength={4000} required placeholder="Keep it informational, uplifting, and positive — the whole team sees this." />
          </div>
          <ErrorText>{error}</ErrorText>
          <Button type="submit" variant="green" disabled={busy || !body.trim()}>
            {busy ? "Posting..." : "Post announcement"}
          </Button>
        </form>
      </Card>

      {subscribers.length > 0 && (
        <Card className="mb-8">
          <h3 className="font-bold text-lg mb-1">SUBSCRIBERS ({subscribers.length})</h3>
          <p className="text-sm text-slate-400 mb-4">{who.Many} who opted in to email announcements. Remove anyone who asks to stop.</p>
          <div className="space-y-2">
            {subscribers.map((s) => (
              <div key={s.id} className="flex items-center justify-between gap-3 bg-white/[0.03] rounded-lg px-3 py-2">
                <div className="min-w-0">
                  <p className="text-sm text-white truncate">{s.name || s.email}</p>
                  {s.name && <p className="text-xs text-slate-500 truncate">{s.email}</p>}
                </div>
                <button onClick={() => removeSubscriber(s.id)} className="text-xs text-red-400 hover:underline whitespace-nowrap">Remove</button>
              </div>
            ))}
          </div>
        </Card>
      )}

      {posts.length === 0 ? (
        <EmptyState icon="💬" text="No announcements yet. Your first post will appear at the top of the team site." />
      ) : (
        <div className="space-y-4">
          {posts.map((p) => (
            <Card key={p.id} className={p.pinned ? "border-yellow-500/30" : ""}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  {p.pinned && <span className="text-xs font-semibold text-yellow-400 uppercase tracking-wider">📌 Pinned</span>}
                  {p.title && <h4 className="font-bold text-white">{p.title}</h4>}
                </div>
                <span className="text-xs text-slate-500 whitespace-nowrap">
                  {new Date(p.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                </span>
              </div>
              <p className="text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">{p.body}</p>
              <div className="flex gap-4 mt-3">
                <button onClick={() => togglePin(p)} className="text-xs text-slate-400 hover:text-white">
                  {p.pinned ? "Unpin" : "📌 Pin to top"}
                </button>
                {p.emailed_at ? (
                  <span className="text-xs text-[var(--color-accent-green)]">✓ Notified {new Date(p.emailed_at).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                ) : (
                  <button
                    onClick={() => emailPost(p)}
                    disabled={sendingId === p.id}
                    className="text-xs text-[var(--color-accent-green)] hover:underline disabled:opacity-60 disabled:no-underline"
                  >
                    {sendingId === p.id ? "Sending..." : "📣 Notify team (email + app alerts)"}
                  </button>
                )}
                <button onClick={() => remove(p)} className="text-xs text-red-400 hover:underline">Delete</button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
