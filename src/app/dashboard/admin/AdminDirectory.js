"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { SPORTS, SPORT_EMOJI, sportLabel } from "@/lib/constants";
import { Card, Select, Label } from "@/components/ui";
import { FILL_INS, fillTemplate, tokensUsed } from "@/lib/coachEmailPlan";
import AdminSectionNav from "./AdminSectionNav";

const KIND_LABELS = { welcome: "Welcome", trial_ending: "Trial ending", trial_ended: "Trial ended", nudge_site_live: "Team site live", nudge_parents_see: "What parents see", admin: "From you", outreach: "Outreach" };

// Open/closed state for the two long lists (Coaches, Teams). Both start
// collapsed. The choice is remembered in this browser; if storage is blocked
// it still works for the visit.
const openFlags = new Map();
const flagListeners = new Set();
function readFlag(key) {
  if (openFlags.has(key)) return openFlags.get(key);
  let saved = false;
  try { saved = window.localStorage.getItem(key) === "1"; } catch {}
  openFlags.set(key, saved);
  return saved;
}
function writeFlag(key, value) {
  openFlags.set(key, value);
  try { window.localStorage.setItem(key, value ? "1" : "0"); } catch {}
  flagListeners.forEach((fn) => fn());
}
function subscribeFlags(fn) {
  flagListeners.add(fn);
  return () => flagListeners.delete(fn);
}
function useOpenFlag(key) {
  const open = useSyncExternalStore(subscribeFlags, () => readFlag(key), () => false);
  return [open, () => writeFlag(key, !open)];
}

// Heading that shows or hides the list under it.
function ListToggle({ id, title, note, open, onToggle, controls }) {
  return (
    <h2 id={id} className="text-xl font-bold mb-4 scroll-mt-24">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={controls}
        className="w-full flex items-center justify-between gap-3 text-left rounded-2xl border border-white/[0.06] bg-white/[0.03] px-4 py-3 hover:bg-white/[0.06] transition-colors"
      >
        <span>
          {title}
          {note ? <>{" "}<span className="text-sm font-normal text-slate-400">· {note}</span></> : null}
        </span>
        <span className="text-sm font-normal text-slate-400 whitespace-nowrap">{open ? "Hide ▲" : "Show ▼"}</span>
      </button>
    </h2>
  );
}

// Dollars from cents: "$15", or "$15.50" when there are cents.
function money(cents) {
  const n = Number(cents || 0) / 100;
  return `$${n.toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
}

// A pass date is a plain day ("2027-12-31"); read it as that day, not as
// midnight UTC, which would show the day before in US time zones.
function passDay(day) {
  const [y, m, d] = String(day).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function passLine(label, day) {
  if (!day) return null;
  const date = passDay(day);
  const today = new Date();
  const ended = date < new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return `${label} ${ended ? "ended" : "to"} ${date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
}

// The Paid column of the Teams list: what the team paid through Stripe, and
// under it how long its Season Pass and AI coach run. "Free" is a pass with no
// payment behind it (granted by hand, or a demo team).
function PaidCell({ info, known }) {
  if (!known) return <span className="text-slate-600">—</span>;
  if (!info) return <span className="text-slate-600">—</span>;
  const lines = [passLine("Pass", info.paid_through), passLine("AI", info.ai_paid_through)].filter(Boolean);
  return (
    <>
      <span className={info.paid_cents > 0 ? "text-green-400 font-semibold" : "text-slate-300"}>
        {info.paid_cents > 0 ? money(info.paid_cents) : "Free"}
      </span>
      {info.demo ? <span className="text-xs text-slate-500"> demo</span> : null}
      {lines.map((l) => <span key={l} className="block text-xs text-slate-500">{l}</span>)}
    </>
  );
}

// emailMeta: { [email]: { greeting, values, missing, optOut } } for every coach
// with an account, or null when the email log isn't set up (sending is then off).
// emailLog: the most recent emails the app sent to coaches.
// children: panels the page wants directly under the summary tiles and above
// the Email Coaches card (activation funnel, AI Coach use, support requests).
// payments: money collected through Stripe ({ paid_teams, total_cents,
// last_paid, teams: { id: {...} } }), or null when it could not be read.
// teamBoard: Team Board use ({ total, today, d7, teams: { id: { d7, last,
// demo, own } } }), or null when it could not be read. The three numbers leave
// out the demo teams and the owner's own teams; `teams` flags those instead.
// coachActivity: when coaches were last in the app ({ today, d7, last,
// coaches: { "<email>": { last, own, today } } }), or null when it could not be read.
// "Active" is the latest of signing up, signing in, or opening the app while
// signed in. today, d7 and last leave out the owner's own and test accounts.
export default function AdminDirectory({ data, counters = {}, emailMeta = null, emailLog = [], openSupport = 0, outreachWaiting = 0, teamViews = null, teamBoard = null, payments = null, coachActivity = null, signups = null, children = null }) {
  const { totals, teams, coaches } = data;
  const [roleFilter, setRoleFilter] = useState("all");
  const [sportFilter, setSportFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [copied, setCopied] = useState(false);
  const [selected, setSelected] = useState(() => new Set());
  const [subject, setSubject] = useState("");
  const [messageBody, setMessageBody] = useState("");
  const [sending, setSending] = useState(false);
  const [sendNotice, setSendNotice] = useState(null);
  const messageRef = useRef(null);
  const router = useRouter();
  const [coachesOpen, toggleCoaches] = useOpenFlag("mts-admin-coaches-open");
  const [teamsOpen, toggleTeams] = useOpenFlag("mts-admin-teams-open");

  // Put a fill-in where the cursor is (or at the end), then put the cursor
  // back right after it so typing carries on naturally.
  function insertFillIn(token) {
    const el = messageRef.current;
    const start = el ? el.selectionStart : messageBody.length;
    const end = el ? el.selectionEnd : messageBody.length;
    setMessageBody(messageBody.slice(0, start) + token + messageBody.slice(end));
    requestAnimationFrame(() => {
      if (!el) return;
      el.focus();
      el.setSelectionRange(start + token.length, start + token.length);
    });
  }

  // Keep the console live: soft-refresh the server data every 30s. Re-runs the
  // admin_overview fetch and reconciles in place, preserving filters and scroll.
  // Only while the tab is visible: a minimized or background tab used to keep
  // polling around the clock (same fix as QKM, 2026-10-05, on Ron's go). On
  // return it refreshes once and the 30 s cadence resumes.
  useEffect(() => {
    let id = null;
    const start = () => { if (id === null) id = setInterval(() => router.refresh(), 30000); };
    const stop = () => { if (id !== null) { clearInterval(id); id = null; } };
    const onVisibility = () => {
      if (document.visibilityState === "visible") { router.refresh(); start(); }
      else stop();
    };
    if (document.visibilityState === "visible") start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => { stop(); document.removeEventListener("visibilitychange", onVisibility); };
  }, [router]);

  const filtered = useMemo(() => {
    return coaches.filter((c) => {
      if (roleFilter === "owner" && !c.roles.includes("owner")) return false;
      if (roleFilter === "coach" && !c.roles.includes("coach")) return false;
      if (roleFilter === "none" && c.roles.length > 0) return false;
      if (sportFilter !== "all" && !c.sports.includes(sportFilter)) return false;
      if (statusFilter === "signed_up" && !c.signed_up) return false;
      if (statusFilter === "invited" && c.signed_up) return false;
      return true;
    });
  }, [coaches, roleFilter, sportFilter, statusFilter]);

  // Recipients: the coaches you've checked in the table — or, with nothing
  // checked, everyone matching the filters.
  const recipients = useMemo(() => {
    const inView = selected.size > 0 ? filtered.filter((c) => selected.has(c.email)) : filtered;
    return inView;
  }, [filtered, selected]);

  // Who actually gets it: coaches who unsubscribed are always left out, and so
  // is anyone invited but not signed up yet (no account = no unsubscribe link).
  const metaFor = (email) => (emailMeta ? emailMeta[email] : undefined);
  const sendable = emailMeta ? recipients.filter((c) => metaFor(c.email) && !metaFor(c.email).optOut) : recipients;
  const optedOutCount = emailMeta ? recipients.filter((c) => metaFor(c.email)?.optOut).length : 0;
  const noAccountCount = emailMeta ? recipients.filter((c) => !metaFor(c.email)).length : 0;

  // Fill-ins: what the first coach will actually read, and who falls back to
  // generic wording because they have no team or no trial date.
  const used = tokensUsed(`${subject} ${messageBody}`);
  const first = sendable[0] ? metaFor(sendable[0].email) : null;
  const preview = first && messageBody.trim() ? `Hi ${first.greeting},\n\n${fillTemplate(messageBody, first.values)}` : "";
  const generic = emailMeta && used.length > 0
    ? sendable.filter((c) => used.some((t) => metaFor(c.email).missing.includes(t)))
    : [];

  const emails = sendable.map((c) => c.email);
  const mailto = `mailto:?bcc=${emails.join(",")}${subject ? `&subject=${encodeURIComponent(subject)}` : ""}`;

  function toggleCoach(email) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(email)) next.delete(email);
      else next.add(email);
      return next;
    });
  }

  const allFilteredSelected = filtered.length > 0 && filtered.every((c) => selected.has(c.email));

  function toggleAllFiltered() {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allFilteredSelected) filtered.forEach((c) => next.delete(c.email));
      else filtered.forEach((c) => next.add(c.email));
      return next;
    });
  }

  // Send through the app (Resend, noreply@my-teamsports.com) — one personalized
  // email per coach, replies come back to the signed-in admin.
  async function sendFromApp() {
    if (sending || !emailMeta || emails.length === 0 || !subject.trim() || !messageBody.trim()) return;
    const n = emails.length;
    if (!window.confirm(`Send this to ${n} coach${n === 1 ? "" : "es"} from noreply@my-teamsports.com?`)) return;
    setSending(true);
    setSendNotice(null);
    try {
      const res = await fetch("/api/admin/email-coaches", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emails, subject: subject.trim(), message: messageBody.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSendNotice({ ok: false, text: data.error || "Sending failed — nothing went out." });
      } else {
        const left = [
          data.optedOut ? `${data.optedOut} unsubscribed` : "",
          data.noAccount ? `${data.noAccount} without an account` : "",
        ].filter(Boolean).join(", ");
        setSendNotice({
          ok: true,
          text: `✓ Sent to ${data.sent} coach${data.sent === 1 ? "" : "es"} from noreply@my-teamsports.com — replies come straight to your inbox.${left ? ` Left out: ${left}.` : ""}`,
        });
        setMessageBody("");
        router.refresh(); // pull the new rows into the sent log below
      }
    } catch {
      setSendNotice({ ok: false, text: "Network error — try again." });
    }
    setSending(false);
  }

  async function copyEmails() {
    await navigator.clipboard.writeText(emails.join(", "));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const fmt = (n) => Number(n || 0).toLocaleString();

  // Times on this page are Central, like the "today" the numbers use.
  const CT = "America/Chicago";
  const whenCT = (iso) => new Date(iso).toLocaleString("en-US", { timeZone: CT, month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
  const activity = (email) => coachActivity?.coaches?.[String(email || "").toLowerCase()] || null;

  // Every tile jumps to the part of this page that is closest to its number.
  // `open` is the saved flag of a collapsed list to open first.
  const COACHES = { to: "admin-coaches", open: "mts-admin-coaches-open" };
  const TEAMS = { to: "admin-teams", open: "mts-admin-teams-open" };
  const FUNNEL = { to: "admin-panels" };
  const summary = [
    // The line under it: accounts made today (Central day) and in the last 7
    // days, without the owner's own and test accounts (src/lib/adminSignups.js).
    { label: "Coaches", value: totals.coaches, icon: "🧢", ...COACHES,
      note: signups ? `${fmt(signups.today)} signed up today · ${fmt(signups.d7)} in 7 days` : null },
    // Coaches who signed up, signed in or opened the app today (Central day).
    // The owner's own and test accounts are not counted. The line under it
    // says how many in the last 7 days and when the latest one was in.
    { label: "Coaches active today", value: coachActivity ? fmt(coachActivity.today) : "—", icon: "🟢", ...COACHES,
      note: coachActivity
        ? `${fmt(coachActivity.d7)} in 7 days${coachActivity.last ? ` · last ${whenCT(coachActivity.last)}` : ""}`
        : null },
    { label: "Teams", value: totals.teams, icon: "🏟️", ...TEAMS },
    // Teams that have paid through Stripe, and the dollars collected. Demo
    // teams and passes granted by hand are not counted. Not the same thing as
    // "Parent emails" below, which is parents on a team's announcement list.
    { label: "Paid teams", value: payments ? fmt(payments.paid_teams) : "—", icon: "💳", ...TEAMS,
      note: payments
        ? `${money(payments.total_cents)} collected${payments.last_paid ? ` · last ${new Date(payments.last_paid).toLocaleDateString("en-US", { month: "short", day: "numeric" })}` : ""}`
        : null },
    { label: "Players", value: totals.players, icon: "📋", ...TEAMS },
    { label: "Events", value: totals.events, icon: "📅", ...TEAMS },
    { label: "Photos", value: totals.photos, icon: "📸", ...TEAMS },
    // Parents who gave an email address for a team's announcements. Called
    // "Subscribers" until 2026-12-12, which read as paying customers.
    { label: "Parent emails", value: totals.subscribers, icon: "🔔", ...TEAMS },
    { label: "Homepage views", value: fmt(totals.homepage_views), icon: "🏠", ...FUNNEL },
    // The big number is every parent view ever. The line under it comes from
    // the per-team view log (started 2026-12-03) and leaves out the demo teams.
    { label: "Team-site views", value: fmt(totals.team_views), icon: "👁️", ...TEAMS,
      note: teamViews ? `${fmt(teamViews.today)} today · ${fmt(teamViews.d7)} in 7 days` : null },
    // Every thread started and every message posted on a Team Board, by a
    // coach or a parent. Demo teams and the owner's own teams are not counted.
    { label: "Team Board posts", value: teamBoard ? fmt(teamBoard.total) : "—", icon: "🗣️", ...TEAMS,
      note: teamBoard ? `${fmt(teamBoard.today)} today · ${fmt(teamBoard.d7)} in 7 days` : null },
    // The two share actions — the only real "value" signals in onboarding.
    // Counted since 2026-09-29; coach previews of their own site are excluded
    // from "Team-site views" above, so that one stays parents-only.
    { label: "Invite copied", value: fmt(counters.invite_copied), icon: "📋", ...FUNNEL },
    { label: "Coach viewed own site", value: fmt(counters.team_site_viewed), icon: "👀", ...FUNNEL },
    // Support tickets still open. Turns orange when there is one.
    { label: "Open support tickets", value: fmt(openSupport), icon: "🛟", to: "support-requests", alert: openSupport > 0 },
  ];

  function goTo(tile) {
    if (tile.open) writeFlag(tile.open, true);
    // Wait a beat so a list that was just opened is on the page before scrolling.
    window.setTimeout(() => {
      document.getElementById(tile.to)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  }

  // The section list beside the page (AdminSectionNav), in page order. Each
  // one jumps the same way the tiles do.
  const sections = [
    { id: "summary", label: "Summary", icon: "📊", to: "admin-top" },
    { id: "funnel", label: "Funnel", icon: "🚀", to: "admin-funnel" },
    { id: "ai", label: "AI Coach Use", icon: "🤖", to: "admin-ai-use" },
    { id: "support", label: "Support", icon: "🛟", to: "support-requests", badge: openSupport > 0 ? openSupport : null, badgeLabel: "open" },
    { id: "outreach", label: "Outreach", icon: "🤝", to: "admin-outreach", badge: outreachWaiting > 0 ? outreachWaiting : null, badgeLabel: "waiting" },
    { id: "email", label: "Email Coaches", icon: "📣", to: "admin-email" },
    { id: "sent", label: "Emails Sent", icon: "📨", to: "admin-email-log" },
    { id: "coaches", label: "Coaches", icon: "🧢", ...COACHES },
    { id: "teams", label: "Teams", icon: "🏟️", ...TEAMS },
  ];

  return (
    // Left padding (wide windows only) keeps the page clear of the section
    // column pinned to the left edge: none once the side margin is wide
    // enough to hold it, up to the column's full width when there is no margin.
    // Bottom padding (small screens) keeps the last rows clear of the
    // Sections button.
    <div className="pb-20 lg:pb-0 lg:pl-[clamp(0px,calc(168px_-_(100vw_-_1100px)_/_2),168px)]">
      <AdminSectionNav sections={sections} onGo={goTo} />
      <h1 id="admin-top" className="text-3xl md:text-4xl font-bold mb-1 scroll-mt-24">ADMIN</h1>
      <p className="text-slate-400 mb-8">Who&apos;s using My-Team Sports, and tools to reach them. <span className="text-slate-600">· live &mdash; refreshes every 30s</span></p>

      {/* SUMMARY */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-10">
        {summary.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => goTo(s)}
            className={`block w-full rounded-2xl p-5 text-center border cursor-pointer transition-colors ${s.alert ? "bg-orange-500/10 border-orange-500/50 hover:border-orange-500/80" : "bg-white/[0.03] border-white/[0.06] hover:bg-white/[0.06] hover:border-white/20"}`}
          >
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className={`font-[family-name:var(--font-oswald)] text-3xl font-bold ${s.alert ? "text-orange-400" : "text-white"}`}>{s.value}</p>
            <p className={`text-xs ${s.alert ? "text-orange-300" : "text-slate-500"}`}>{s.label}</p>
            {s.note ? <p className="text-xs text-slate-400 mt-1">{s.note}</p> : null}
          </button>
        ))}
      </div>

      {/* ACTIVATION FUNNEL, AI COACH USE, SUPPORT REQUESTS (passed in by the page).
          The funnel is first, so this anchor lands on it. */}
      <div id="admin-panels" className="scroll-mt-24">{children}</div>

      {/* COACH DIRECTORY + EMAIL TOOLS */}
      <Card className="mb-10">
        <h2 id="admin-email" className="text-xl font-bold mb-4 scroll-mt-28">📣 EMAIL COACHES</h2>
        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div>
            <Label>Role</Label>
            <Select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
              <option value="all">All coaches</option>
              <option value="owner">Head coaches only</option>
              <option value="coach">Assistant coaches only</option>
              <option value="none">No team yet</option>
            </Select>
          </div>
          <div>
            <Label>Sport</Label>
            <Select value={sportFilter} onChange={(e) => setSportFilter(e.target.value)}>
              <option value="all">All sports</option>
              {SPORTS.map((s) => (
                <option key={s.value} value={s.value}>{s.emoji + " " + s.label}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label>Status</Label>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="signed_up">Signed up</option>
              <option value="invited">Invited, not signed up</option>
            </Select>
          </div>
        </div>
        <div className="mb-4">
          <Label>Subject</Label>
          <input
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            maxLength={150}
            placeholder="News from My-Team Sports"
            className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-4 py-2.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-[var(--color-accent-blue)]"
          />
        </div>
        <div className="mb-4">
          <Label>Message</Label>
          <textarea
            ref={messageRef}
            value={messageBody}
            onChange={(e) => setMessageBody(e.target.value)}
            maxLength={5000}
            rows={6}
            placeholder='Write your message once — each coach gets their own email starting "Hi <first name>,"'
            className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-4 py-2.5 text-white placeholder:text-slate-600 focus:outline-none focus:border-[var(--color-accent-blue)]"
          />
          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="text-xs text-slate-500">Fill-ins (tap to add, each coach gets their own):</span>
            {FILL_INS.filter((f) => f.token !== "{first_name}").map((f) => (
              <button
                key={f.token}
                type="button"
                onClick={() => insertFillIn(f.token)}
                title={f.label}
                className="text-xs font-mono text-slate-300 bg-white/[0.04] border border-white/10 rounded-full px-2.5 py-1 hover:bg-white/[0.08] transition-colors"
              >
                {f.token}
              </button>
            ))}
          </div>
        </div>
        {preview && (
          <div className="mb-4 rounded-lg border border-white/[0.08] bg-black/20 px-4 py-3">
            <p className="text-xs text-slate-500 mb-2 break-words"><span className="uppercase tracking-widest">Preview</span> &middot; as {sendable[0].email} will read it</p>
            <p className="text-sm text-slate-200 whitespace-pre-wrap break-words">{preview}</p>
          </div>
        )}
        {generic.length > 0 && (
          <p className="text-sm text-yellow-400 mb-3">
            {generic.length} coach{generic.length === 1 ? "" : "es"} will get generic wording for a fill-in (no team, trial date, or passcode on file):{" "}
            <span className="text-slate-400">{generic.map((c) => c.email).join(", ")}</span>
          </p>
        )}
        {!emailMeta && (
          <p className="text-sm text-yellow-400 mb-3">
            Sending from the app is off: the email log isn&apos;t set up on the database yet.
          </p>
        )}
        <p className="text-sm text-slate-400 mb-3">
          {selected.size > 0 ? (
            <>
              Sending to the <span className="text-white font-semibold">{emails.length}</span> coach{emails.length === 1 ? "" : "es"} checked in the Coaches list below ·{" "}
              <button onClick={() => setSelected(new Set())} className="underline hover:text-white">
                clear selection
              </button>
            </>
          ) : (
            <>
              Sending to all <span className="text-white font-semibold">{emails.length}</span> coach{emails.length === 1 ? "" : "es"} matching the filters — or open the Coaches list below and check boxes to pick individual coaches.
            </>
          )}
          {(optedOutCount > 0 || noAccountCount > 0) && (
            <span className="block text-xs text-slate-500 mt-1">
              Left out: {[optedOutCount ? `${optedOutCount} unsubscribed` : "", noAccountCount ? `${noAccountCount} invited, no account yet` : ""].filter(Boolean).join(" · ")}
            </span>
          )}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={sendFromApp}
            disabled={sending || !emailMeta || emails.length === 0 || !subject.trim() || !messageBody.trim()}
            className="bg-[var(--color-accent-green)] hover:bg-green-500 text-white font-semibold text-sm px-5 py-2.5 rounded-lg transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {sending ? "Sending…" : `📨 Send to ${emails.length} coach${emails.length === 1 ? "" : "es"}`}
          </button>
          <a
            href={emails.length > 0 ? mailto : undefined}
            className={`border border-white/10 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all ${
              emails.length > 0
                ? "text-slate-300 hover:bg-white/5"
                : "text-slate-600 cursor-not-allowed"
            }`}
          >
            ✉️ Open in my email app
          </a>
          <button
            onClick={copyEmails}
            disabled={emails.length === 0}
            className="border border-white/10 text-slate-300 hover:bg-white/5 font-semibold text-sm px-5 py-2.5 rounded-lg transition-all disabled:opacity-40"
          >
            {copied ? "✓ Copied!" : "📋 Copy email list"}
          </button>
        </div>
        <p className="text-xs text-slate-500 mt-3">
          Send delivers one email per coach from noreply@my-teamsports.com with a personal greeting and an unsubscribe link — replies go to your address. The green button needs a subject and a message. The other two buttons are the old way (your own email app, everyone BCC&apos;d).
        </p>
        {sendNotice && (
          <p className={`text-sm mt-2 ${sendNotice.ok ? "text-green-400" : "text-red-400"}`}>{sendNotice.text}</p>
        )}
      </Card>

      {/* SENT LOG */}
      <h2 id="admin-email-log" className="text-xl font-bold mb-1 scroll-mt-24">EMAILS SENT TO COACHES ({emailLog.length})</h2>
      <p className="text-sm text-slate-500 mb-4">Everything the app has sent: the automatic welcome and trial emails, and what you send from here. Newest first.</p>
      <div className="overflow-x-auto rounded-2xl border border-white/[0.06] mb-10 max-h-96 overflow-y-auto">
        {emailLog.length === 0 ? (
          <p className="text-sm text-slate-500 px-4 py-6">Nothing sent yet.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-white/[0.04] text-left sticky top-0">
              <tr>
                <th className="py-3 px-4 text-slate-400 font-medium">When</th>
                <th className="py-3 px-4 text-slate-400 font-medium">To</th>
                <th className="py-3 px-4 text-slate-400 font-medium">Type</th>
                <th className="py-3 px-4 text-slate-400 font-medium">Subject</th>
                <th className="py-3 px-4 text-slate-400 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {emailLog.map((e) => (
                <tr key={e.id} className="border-t border-white/[0.05]">
                  <td className="py-2.5 px-4 text-slate-400 whitespace-nowrap">
                    {new Date(e.created_at).toLocaleString("en-US", { timeZone: "America/Chicago", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} CT
                  </td>
                  <td className="py-2.5 px-4 text-slate-300">{e.email}</td>
                  <td className="py-2.5 px-4 text-slate-300 whitespace-nowrap">{KIND_LABELS[e.kind] || e.kind}</td>
                  <td className="py-2.5 px-4 text-slate-300">{e.subject}</td>
                  <td className={`py-2.5 px-4 whitespace-nowrap ${e.status === "failed" ? "text-red-400" : e.status === "sent" ? "text-green-400" : "text-slate-400"}`}>
                    {e.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* COACHES TABLE (collapsed until opened; the checkboxes keep their state either way) */}
      <ListToggle
        id="admin-coaches"
        title={`COACHES (${filtered.length})`}
        note={selected.size > 0 ? `${selected.size} checked` : null}
        open={coachesOpen}
        onToggle={toggleCoaches}
        controls="admin-coaches-list"
      />
      <div id="admin-coaches-list" hidden={!coachesOpen} className={coachesOpen ? "overflow-x-auto rounded-2xl border border-white/[0.06] mb-10" : ""}>
        {coachesOpen && (
        <table className="w-full text-sm">
          <thead className="bg-white/[0.04] text-left">
            <tr>
              <th className="py-3 pl-4 pr-1 w-8">
                <input
                  type="checkbox"
                  checked={allFilteredSelected}
                  onChange={toggleAllFiltered}
                  title="Select all shown"
                  className="h-4 w-4 accent-[var(--color-accent-blue)] cursor-pointer"
                />
              </th>
              <th className="py-3 px-4 text-slate-400 font-medium">Coach</th>
              <th className="py-3 px-4 text-slate-400 font-medium">Role</th>
              <th className="py-3 px-4 text-slate-400 font-medium">Teams</th>
              <th className="py-3 px-4 text-slate-400 font-medium">{coachActivity ? "Last active" : "Last sign-in"}</th>
              <th className="py-3 px-4 text-slate-400 font-medium">Joined</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((c) => (
              <tr key={c.email} className="border-t border-white/[0.05] hover:bg-white/[0.02]">
                <td className="py-3 pl-4 pr-1">
                  <input
                    type="checkbox"
                    checked={selected.has(c.email)}
                    onChange={() => toggleCoach(c.email)}
                    className="h-4 w-4 accent-[var(--color-accent-blue)] cursor-pointer"
                  />
                </td>
                <td className="py-3 px-4">
                  <p className="text-white font-medium">
                    {c.full_name || "—"}
                    {metaFor(c.email)?.optOut && (
                      <span className="ml-2 text-[10px] font-semibold uppercase tracking-wider text-red-400 border border-red-400/30 rounded px-1.5 py-0.5">Unsubscribed</span>
                    )}
                  </p>
                  <p className="text-xs text-slate-500">{c.email}</p>
                </td>
                <td className="py-3 px-4">
                  {!c.signed_up ? (
                    <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">Invited</span>
                  ) : c.roles.includes("owner") ? (
                    <span className="text-xs font-semibold uppercase tracking-wider text-yellow-400">Head Coach</span>
                  ) : c.roles.includes("coach") ? (
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Assistant</span>
                  ) : (
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-600">No team yet</span>
                  )}
                </td>
                <td className="py-3 px-4 text-slate-300">
                  {c.teams.length > 0 ? (
                    c.teams.map((t, i) => (
                      <span key={t}>
                        {i > 0 && ", "}
                        <span className="whitespace-nowrap">
                          {(SPORT_EMOJI[c.sports[i]] || "") + " "}{t}
                        </span>
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-600">—</span>
                  )}
                </td>
                <td className="py-3 px-4 text-slate-400 whitespace-nowrap">
                  {/* Behind the "Coaches active today" tile: the coach's latest
                      activity, with a green "today" when it was today. Falls
                      back to the sign-in date when activity could not be read. */}
                  {activity(c.email)?.last ? (
                    <>
                      {/* Date on one line (the width the column had before),
                          time and marks under it, free to wrap when tight. */}
                      {new Date(activity(c.email).last).toLocaleDateString("en-US", { timeZone: CT, month: "short", day: "numeric", year: "numeric" })}
                      <span className="block text-xs whitespace-normal">
                        {new Date(activity(c.email).last).toLocaleTimeString("en-US", { timeZone: CT, hour: "numeric", minute: "2-digit" })}
                        {activity(c.email).today ? <span className="font-semibold text-green-400"> today</span> : null}
                        {activity(c.email).own ? <span className="text-slate-500"> yours</span> : null}
                      </span>
                    </>
                  ) : c.last_sign_in_at
                    ? new Date(c.last_sign_in_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                    : "—"}
                </td>
                <td className="py-3 px-4 text-slate-400 whitespace-nowrap">
                  {c.joined_at
                    ? new Date(c.joined_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>

      {/* TEAMS TABLE (collapsed until opened) */}
      <ListToggle
        id="admin-teams"
        title={`TEAMS (${teams.length})`}
        open={teamsOpen}
        onToggle={toggleTeams}
        controls="admin-teams-list"
      />
      <div id="admin-teams-list" hidden={!teamsOpen} className={teamsOpen ? "overflow-x-auto rounded-2xl border border-white/[0.06]" : ""}>
        {teamsOpen && (
        <table className="w-full text-sm">
          {/* Ten columns that fit the page at desktop width. It used to be
              thirteen and ran off the right edge of its box: the sport now
              sits under the team name, and "last viewed" / "last post" sit
              under their counts. The box still scrolls sideways on a phone. */}
          <thead className="bg-white/[0.04] text-left">
            <tr>
              <th className="py-3 pl-3 pr-2 text-slate-400 font-medium">Team</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Paid</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Players</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Events</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Photos</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Parent emails</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Parent views (7d)</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Board posts (7d)</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Coaches</th>
              <th className="py-3 px-2 text-slate-400 font-medium">Created</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((t) => (
              <tr key={t.id} className="border-t border-white/[0.05] hover:bg-white/[0.02] align-top">
                <td className="py-3 pl-3 pr-2 min-w-[9rem]">
                  <a href={`/team/${t.slug}`} target="_blank" className="text-white font-medium hover:text-[var(--color-accent-blue)]">
                    {t.name}
                  </a>
                  <p className="text-xs text-slate-500">
                    {(SPORT_EMOJI[t.sport] || "🏆") + " " + sportLabel(t.sport)}{t.season ? ` · ${t.season}` : ""}
                  </p>
                </td>
                {/* What this team paid through Stripe, and its pass dates. */}
                <td className="py-3 px-2 whitespace-nowrap"><PaidCell info={payments?.teams?.[t.id]} known={!!payments} /></td>
                <td className="py-3 px-2 text-slate-300">{t.players}</td>
                {/* Per-team counts behind the Events / Photos / Parent emails tiles. */}
                <td className="py-3 px-2 text-slate-300">{t.events ?? 0}</td>
                <td className="py-3 px-2 text-slate-300">{t.photos ?? 0}</td>
                <td className="py-3 px-2 text-slate-300">{t.subscribers ?? 0}</td>
                {/* Parent views from the per-team log; demo teams are flagged.
                    The time of the last view sits under the count. */}
                <td className="py-3 px-2 text-slate-300">
                  <span className="whitespace-nowrap">
                    {teamViews?.teams?.[t.id]?.d7 ?? 0}
                    {teamViews?.teams?.[t.id]?.demo ? <span className="text-xs text-slate-500"> demo</span> : null}
                  </span>
                  <span className="block text-xs text-slate-500 whitespace-nowrap">
                    {teamViews?.teams?.[t.id]?.last
                      ? "last " + new Date(teamViews.teams[t.id].last).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
                      : "no views yet"}
                  </span>
                </td>
                {/* Team Board posts behind the Team Board posts tile; demo
                    teams and the owner's own teams are flagged, not counted.
                    The time of the last post sits under the count. */}
                <td className="py-3 px-2 text-slate-300">
                  <span className="whitespace-nowrap">
                    {teamBoard ? (teamBoard.teams?.[t.id]?.d7 ?? 0) : "—"}
                    {teamBoard?.teams?.[t.id]?.demo
                      ? <span className="text-xs text-slate-500"> demo</span>
                      : teamBoard?.teams?.[t.id]?.own ? <span className="text-xs text-slate-500"> yours</span> : null}
                  </span>
                  <span className="block text-xs text-slate-500 whitespace-nowrap">
                    {teamBoard?.teams?.[t.id]?.last
                      ? "last " + new Date(teamBoard.teams[t.id].last).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })
                      : teamBoard ? "no posts yet" : ""}
                  </span>
                </td>
                <td className="py-3 px-2 text-xs text-slate-400 min-w-[9rem]">
                  {t.coach_emails.map((email) => <span key={email} className="block break-all">{email}</span>)}
                </td>
                <td className="py-3 px-2 text-slate-400 whitespace-nowrap">
                  {new Date(t.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        )}
      </div>
    </div>
  );
}
