"use client";

import { use, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { STAT_KEYS } from "@/lib/constants";
import { Input, Select, Label, Button, Card, EmptyState, ErrorText, Spinner, TextArea } from "@/components/ui";
import { queueScheduleAlert } from "@/lib/pushClient";
import { confirmDialog } from "@/components/confirm";
import { useAudience } from "@/components/Audience";
import { opponentLabel, homeAwayTag, throughLabel, eventEndMs, eventTypeName } from "@/lib/eventLabel";
import { normOpponent } from "@/lib/scouting";

// Push slice 3: build the human-readable alert line for a schedule change.
// Formatted on the client so times render in the coach's local timezone.
// True when an event starts after this moment. Used in handlers / at form open,
// never re-evaluated during render.
function isUpcoming(iso) {
  return new Date(iso).getTime() > Date.now();
}

function scheduleAlertPayload(kind, row) {
  const isGame = row.event_type === "game";
  const label = isGame
    ? `Game${row.opponent ? " " + opponentLabel(row) : ""}`
    : (row.title || eventTypeName(row.event_type, "Event"));
  const starts = new Date(row.starts_at).toLocaleString("en-US", {
    weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit",
  });
  // A tournament that runs more than a day: "Sat, Jan 16, 8:00 AM, through Sun, Jan 17".
  const through = throughLabel(row);
  const when = through ? `${starts}, ${through}` : starts;
  return { kind, label, when, location: row.location || null };
}

export default function SchedulePage({ params }) {
  const { teamId } = use(params);
  const who = useAudience();
  const supabase = createClient();
  const [events, setEvents] = useState(null);
  const [players, setPlayers] = useState([]);
  const [rsvps, setRsvps] = useState([]);
  const [sport, setSport] = useState("other");
  // Scouting reports by opponent, so a game can say one is ready (lib/scouting.js).
  const [scouted, setScouted] = useState({});
  const [editing, setEditing] = useState(null);
  const [statsFor, setStatsFor] = useState(null); // event object
  const [error, setError] = useState(null);
  const [now, setNow] = useState(0);

  // Fetch only (no state writes) so the mount effect can apply the result in a
  // promise callback and drop a response that lands after unmount.
  const fetchData = useCallback(async () => {
    const [{ data: eventRows, error: err }, { data: playerRows }, { data: rsvpRows }, { data: team }, { data: reportRows }] = await Promise.all([
      supabase.from("events").select("*").eq("team_id", teamId).order("starts_at"),
      supabase.from("players").select("id, name, jersey_number").eq("team_id", teamId).order("name"),
      supabase.from("rsvps").select("event_id, player_id, status, note").eq("team_id", teamId),
      supabase.from("teams").select("sport").eq("id", teamId).single(),
      // Newest first, so the latest report on an opponent is the one linked.
      supabase.from("scouting_reports").select("id, opponent").eq("team_id", teamId).order("updated_at", { ascending: false }),
    ]);
    return { eventRows, err, playerRows, rsvpRows, team, reportRows, loadedAt: Date.now() };
  }, [teamId]); // eslint-disable-line react-hooks/exhaustive-deps

  const apply = useCallback(({ eventRows, err, playerRows, rsvpRows, team, reportRows, loadedAt }) => {
    if (err) setError(err.message);
    setEvents(eventRows || []);
    setPlayers(playerRows || []);
    setRsvps(rsvpRows || []);
    if (team) setSport(team.sport);
    const byOpponent = {};
    for (const r of reportRows || []) {
      const k = normOpponent(r.opponent);
      if (k && !byOpponent[k]) byOpponent[k] = r.id;
    }
    setScouted(byOpponent);
    // Upcoming/past split is taken as of each load, not re-read every render.
    setNow(loadedAt);
  }, []);

  const load = useCallback(async () => { apply(await fetchData()); }, [fetchData, apply]);

  useEffect(() => {
    let live = true;
    fetchData().then((d) => { if (live) apply(d); });
    return () => { live = false; };
  }, [fetchData, apply]);

  async function remove(event) {
    // Deleting an event cascades to everything recorded against it (stats,
    // live scoring, RSVPs), so say so when there is anything to lose.
    const scored = event.event_type === "game" && (event.result || !isUpcoming(event.starts_at));
    const message = scored
      ? `This also deletes any stats, live scoring and RSVPs recorded for this game. ${who.Many} will no longer see it on the team site.`
      : `${who.Many} will no longer see it on the team site.`;
    if (!(await confirmDialog({ title: "Delete event?", message, confirmLabel: "Delete", danger: true }))) return;
    setError(null);
    const { error: err } = await supabase.from("events").delete().eq("id", event.id);
    if (err) { setError(err.message); return; }
    // Alert opted-in devices only when an UPCOMING event is canceled.
    if (isUpcoming(event.starts_at)) {
      queueScheduleAlert(teamId, scheduleAlertPayload("canceled", event));
    }
    load();
  }

  if (!events) return <Spinner />;

  // A multi-day tournament stays under Upcoming through its last day.
  const upcoming = events.filter((e) => eventEndMs(e) >= now);
  const past = events.filter((e) => eventEndMs(e) < now).reverse();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <p className="text-slate-400 text-sm">{upcoming.length} upcoming · {past.length} past</p>
        <Button variant="green" onClick={() => setEditing("new")}>+ Add Event</Button>
      </div>

      <ErrorText>{error}</ErrorText>

      {editing && (
        // Keyed on the row so switching Edit → Edit (or Edit → Add) remounts the
        // form with that row's values instead of keeping the previous one's.
        <EventForm
          key={editing === "new" ? "new" : editing.id}
          teamId={teamId}
          event={editing === "new" ? null : editing}
          onDone={() => { setEditing(null); load(); }}
          onCancel={() => setEditing(null)}
        />
      )}

      {statsFor && (
        <StatsEditor
          key={statsFor.id}
          teamId={teamId}
          event={statsFor}
          players={players}
          sport={sport}
          onClose={() => setStatsFor(null)}
        />
      )}

      {events.length === 0 && !editing ? (
        <EmptyState icon="📅" text={`No games or practices yet. Add your first event — ${who.many} will see it instantly.`} />
      ) : (
        <div className="space-y-8 mt-6">
          {upcoming.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-3">Upcoming</h3>
              <div className="space-y-3">
                {upcoming.map((e) => (
                  <EventRow
                    key={e.id} event={e} players={players} teamId={teamId}
                    reportId={scouted[normOpponent(e.opponent)] || null}
                    rsvps={rsvps.filter((r) => r.event_id === e.id)}
                    onEdit={() => setEditing(e)} onDelete={() => remove(e)}
                  />
                ))}
              </div>
            </section>
          )}
          {past.length > 0 && (
            <section>
              <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500 mb-3">Past — add results and stats</h3>
              <div className="space-y-3">
                {past.map((e) => (
                  <EventRow
                    key={e.id} event={e} past players={players} teamId={teamId}
                    reportId={scouted[normOpponent(e.opponent)] || null}
                    rsvps={[]}
                    onEdit={() => setEditing(e)} onDelete={() => remove(e)}
                    onStats={e.event_type === "game" ? () => setStatsFor(e) : null}
                  />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

function EventRow({ event, past, players, rsvps, onEdit, onDelete, onStats, teamId, reportId }) {
  const [showRsvps, setShowRsvps] = useState(false);
  const d = new Date(event.starts_at);
  const going = rsvps.filter((r) => r.status === "going");
  const maybe = rsvps.filter((r) => r.status === "maybe");
  const out = rsvps.filter((r) => r.status === "not_going");
  const playerName = (id) => players.find((p) => p.id === id)?.name || "Unknown";
  // A game against a named opponent: open the scouting report on them, or
  // (before the game) start one with the name already filled in.
  const isGameVs = event.event_type === "game" && !!event.opponent;
  const scoutBase = `/dashboard/teams/${teamId}/scouting`;

  return (
    <div className={`bg-white/[0.03] border border-white/[0.06] rounded-xl px-5 py-4 ${past ? "opacity-80" : ""}`}>
      <div className="flex flex-wrap items-center gap-4">
        <div className="text-center min-w-[56px]">
          <p className="text-xs uppercase tracking-widest text-slate-500">{d.toLocaleDateString("en-US", { month: "short" })}</p>
          <p className="text-xl font-bold text-white">{d.getDate()}</p>
        </div>
        <div className="flex-1 min-w-[180px]">
          <p className="font-semibold text-white">
            {event.event_type === "game" && event.opponent ? opponentLabel(event) : event.title || eventTypeName(event.event_type)}
            {event.result && <span className="ml-2 text-[var(--color-accent-green)] font-bold">{event.result}</span>}
            {event.league_game_id && event.title && <span className="ml-2 text-xs font-semibold uppercase tracking-wider text-yellow-400">{event.title}</span>}
          </p>
          <p className="text-sm text-slate-400">
            {d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}
            {throughLabel(event) ? `, ${throughLabel(event)}` : ""}
            {event.location ? ` · ${event.location}` : ""}
          </p>
          {event.notes && <p className="text-xs text-slate-500 mt-1 whitespace-pre-wrap">{event.notes}</p>}
        </div>
        {event.league_game_id ? (
          // Mirrored from the league schedule: the league admin owns date/opponent/
          // location (a DB trigger blocks edits too). Coach keeps Stats + scorekeeper.
          <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-400/10 text-amber-300 border border-amber-400/30" title="Scheduled by the league">
            🏆 League{event.is_home === false ? " · Away" : event.is_home ? " · Home" : ""}
          </span>
        ) : (
          <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${
            event.event_type === "game"
              ? "bg-blue-500/10 text-[var(--color-accent-blue)] border border-blue-500/25"
              : event.event_type === "tournament"
                ? "bg-purple-500/10 text-purple-300 border border-purple-500/25"
                : "bg-green-500/10 text-green-400 border border-green-500/25"
          }`}>
            {event.event_type}{homeAwayTag(event) ? ` \u00b7 ${homeAwayTag(event)}` : ""}
          </span>
        )}
        <div className="flex gap-3 items-center">
          {isGameVs && reportId && (
            <Link href={`${scoutBase}/${reportId}`} className="text-xs text-purple-300 hover:underline font-semibold whitespace-nowrap">📈 Scouting report</Link>
          )}
          {isGameVs && !reportId && !past && (
            <Link href={`${scoutBase}?opponent=${encodeURIComponent(event.opponent)}`} className="text-xs text-slate-400 hover:text-white hover:underline whitespace-nowrap">📈 Scout them</Link>
          )}
          {onStats && <button onClick={onStats} className="text-xs text-[var(--color-accent-green)] hover:underline font-semibold">📊 Stats</button>}
          {!event.league_game_id && (
            <>
              <button onClick={onEdit} className="text-xs text-[var(--color-accent-blue)] hover:underline">Edit</button>
              <button onClick={onDelete} className="text-xs text-red-400 hover:underline">Delete</button>
            </>
          )}
        </div>
      </div>

      {!past && rsvps.length > 0 && (
        <div className="mt-3 pt-3 border-t border-white/[0.06]">
          <button onClick={() => setShowRsvps(!showRsvps)} className="text-xs text-slate-400 hover:text-white">
            <span className="text-green-400 font-semibold">{going.length} going</span>
            {maybe.length > 0 && <span className="text-yellow-400"> · {maybe.length} maybe</span>}
            {out.length > 0 && <span className="text-red-400"> · {out.length} out</span>}
            <span className="ml-2 text-slate-600">{showRsvps ? "▲ hide" : "▼ who"}</span>
          </button>
          {showRsvps && (
            <div className="mt-2 grid sm:grid-cols-3 gap-2 text-xs">
              <RsvpList label="Going" color="text-green-400" items={going} playerName={playerName} />
              <RsvpList label="Maybe" color="text-yellow-400" items={maybe} playerName={playerName} />
              <RsvpList label="Can't make it" color="text-red-400" items={out} playerName={playerName} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function RsvpList({ label, color, items, playerName }) {
  if (items.length === 0) return null;
  return (
    <div>
      <p className={`font-semibold mb-1 ${color}`}>{label}</p>
      {items.map((r) => (
        <p key={r.player_id} className="text-slate-400">
          {playerName(r.player_id)}{r.note ? <span className="text-slate-600"> — {r.note}</span> : ""}
        </p>
      ))}
    </div>
  );
}

function StatsEditor({ teamId, event, players, sport, onClose }) {
  const supabase = createClient();
  const keys = STAT_KEYS[sport] || STAT_KEYS.other;
  const [values, setValues] = useState(null); // { playerId: { key: value } }
  const [liveScored, setLiveScored] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    (async () => {
      const [{ data }, { count: abCount }, { count: spCount }] = await Promise.all([
        supabase.from("stats").select("player_id, stat_key, value").eq("event_id", event.id),
        supabase.from("at_bats").select("id", { count: "exact", head: true }).eq("event_id", event.id),
        supabase.from("scoring_plays").select("id", { count: "exact", head: true }).eq("event_id", event.id),
      ]);
      const map = {};
      for (const row of data || []) {
        map[row.player_id] = map[row.player_id] || {};
        map[row.player_id][row.stat_key] = Number(row.value);
      }
      setValues(map);
      setLiveScored(((abCount || 0) + (spCount || 0)) > 0);
    })();
  }, [event.id]); // eslint-disable-line react-hooks/exhaustive-deps

  function setStat(playerId, key, raw) {
    const v = raw === "" ? "" : Math.max(0, Number(raw) || 0);
    setValues((prev) => ({ ...prev, [playerId]: { ...prev[playerId], [key]: v } }));
  }

  async function save() {
    setBusy(true);
    setError(null);
    const rows = [];
    for (const p of players) {
      for (const k of keys) {
        const v = values[p.id]?.[k.key];
        if (v !== undefined && v !== "" && Number(v) > 0) {
          rows.push({ team_id: teamId, event_id: event.id, player_id: p.id, stat_key: k.key, value: Number(v) });
        }
      }
    }
    // Only the columns this grid manages are touched, so stats in other
    // columns (live-scored keys, a manually-kept Runs column) stay as they are.
    // Write first, then clear: the old delete-then-insert lost the game's
    // previous numbers whenever the insert failed (bug sweep 2026-10-03).
    // (event_id, player_id, stat_key) is unique, so the upsert replaces in place.
    if (rows.length > 0) {
      const { error: upErr } = await supabase.from("stats").upsert(rows, { onConflict: "event_id,player_id,stat_key" });
      if (upErr) { setError(upErr.message); setBusy(false); return; }
    }
    // Then remove the cells the coach cleared, one managed column at a time.
    for (const k of keys) {
      const keep = rows.filter((r) => r.stat_key === k.key).map((r) => r.player_id);
      let q = supabase.from("stats").delete().eq("event_id", event.id).eq("stat_key", k.key);
      if (keep.length > 0) q = q.not("player_id", "in", `(${keep.join(",")})`);
      const { error: delErr } = await q;
      if (delErr) { setError(`Saved, but could not clear old ${k.abbr || k.key} values: ${delErr.message}`); setBusy(false); return; }
    }
    setBusy(false);
    onClose();
  }

  const d = new Date(event.starts_at);

  return (
    <Card className="mb-6 border-green-500/25">
      <div className="flex items-center justify-between mb-1">
        <h3 className="font-bold text-lg">
          📊 GAME STATS {event.opponent ? `— ${opponentLabel(event).toUpperCase()}` : ""}
        </h3>
        <span className="text-xs text-slate-500">{d.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
      </div>
      <p className="text-sm text-slate-400 mb-4">Enter what you tracked — blanks are fine. Totals appear on each player&apos;s card on the team site.</p>

      {liveScored && (
        <div className="mb-4 rounded-lg border border-amber-500/30 bg-amber-500/[0.06] px-3 py-2 text-xs text-amber-200/90">
          This game was scored live — these numbers come from the live scorer. Manual edits here will be replaced if you reopen and score the live game again.
        </div>
      )}

      {players.length === 0 ? (
        <p className="text-sm text-slate-500">Add players to the roster first.</p>
      ) : !values ? (
        <Spinner />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left">
                <th className="py-2 pr-4 text-slate-400 font-medium">Player</th>
                {keys.map((k) => (
                  <th key={k.key} className="py-2 px-2 text-slate-400 font-medium text-center" title={k.label}>{k.abbr}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p.id} className="border-t border-white/[0.05]">
                  <td className="py-2 pr-4 text-white whitespace-nowrap">
                    {p.jersey_number ? <span className="text-slate-500">#{p.jersey_number} </span> : ""}{p.name}
                  </td>
                  {keys.map((k) => (
                    <td key={k.key} className="py-1.5 px-1 text-center">
                      <input
                        type="number"
                        min="0"
                        value={values[p.id]?.[k.key] ?? ""}
                        onChange={(e) => setStat(p.id, k.key, e.target.value)}
                        className="w-16 bg-white/[0.05] border border-white/[0.1] rounded-md px-2 py-1.5 text-center text-white focus:outline-none focus:border-[var(--color-accent-blue)]"
                      />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-4"><ErrorText>{error}</ErrorText></div>
      <div className="flex gap-3 mt-2">
        <Button variant="green" onClick={save} disabled={busy || !values}>{busy ? "Saving..." : "Save stats"}</Button>
        <Button variant="ghost" onClick={onClose}>Cancel</Button>
      </div>
    </Card>
  );
}

function parseResult(str) {
  const m = /^\s*([WLT])\s+(\d+)\s*-\s*(\d+)/i.exec(str || "");
  if (!m) return { outcome: "", us: "", them: "" };
  return { outcome: m[1].toUpperCase(), us: m[2], them: m[3] };
}

function composeResult(outcome, us, them) {
  if (!outcome) return null;
  const u = String(us).trim() === "" ? 0 : Math.max(0, Number(us) || 0);
  const t = String(them).trim() === "" ? 0 : Math.max(0, Number(them) || 0);
  return `${outcome} ${u}-${t}`;
}

function toLocalInputValue(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function EventForm({ teamId, event, onDone, onCancel }) {
  const supabase = createClient();
  const [type, setType] = useState(event?.event_type || "game");
  const [opponent, setOpponent] = useState(event?.opponent || "");
  // "" = not said, "home", "away". Stored as events.is_home (null / true / false).
  const [homeAway, setHomeAway] = useState(event?.is_home === true ? "home" : event?.is_home === false ? "away" : "");
  const [title, setTitle] = useState(event?.title || "");
  const [location, setLocation] = useState(event?.location || "");
  const [startsAt, setStartsAt] = useState(toLocalInputValue(event?.starts_at));
  // Tournaments only: the last day, as a plain date. Empty = a one-day tournament.
  const [lastDay, setLastDay] = useState(event?.ends_on || "");
  const _pr = parseResult(event?.result);
  const [outcome, setOutcome] = useState(_pr.outcome);
  const [usScore, setUsScore] = useState(_pr.us);
  const [themScore, setThemScore] = useState(_pr.them);
  const [notes, setNotes] = useState(event?.notes || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [repeat, setRepeat] = useState(false);
  const [repeatUntil, setRepeatUntil] = useState("");

  // Whether this event was already in the past when the form opened.
  const [isPast] = useState(() => Boolean(event) && !isUpcoming(event.starts_at));

  async function save(e) {
    e.preventDefault();
    setError(null);
    // The day the event starts, as the coach sees it ("2027-01-16").
    const startDay = startsAt.slice(0, 10);
    if (type === "tournament" && lastDay && lastDay < startDay) {
      setError("The last day can't be before the day it starts.");
      return;
    }
    setBusy(true);
    const row = {
      team_id: teamId,
      event_type: type,
      opponent: type === "game" ? opponent.trim() || null : null,
      is_home: type === "game" ? (homeAway === "home" ? true : homeAway === "away" ? false : null) : null,
      title: title.trim() || null,
      location: location.trim() || null,
      starts_at: new Date(startsAt).toISOString(),
      // Only a tournament that runs past its first day has a last day.
      ends_on: type === "tournament" && lastDay && lastDay > startDay ? lastDay : null,
      result: composeResult(outcome, usScore, themScore),
      notes: notes.trim() || null,
    };
    // Repeat weekly: expand one entry into a row per week through the end date.
    // Capped at 26 weeks; results/notes only ever apply to the first occurrence.
    let rows = [row];
    if (!event && repeat && repeatUntil && type !== "tournament") {
      const until = new Date(repeatUntil + "T23:59:59");
      rows = [];
      const cursor = new Date(startsAt);
      while (cursor <= until && rows.length < 26) {
        rows.push({ ...row, starts_at: cursor.toISOString(), result: rows.length === 0 ? row.result : null, notes: rows.length === 0 ? row.notes : null });
        cursor.setDate(cursor.getDate() + 7);
      }
      if (rows.length === 0) rows = [row];
    }

    const query = event
      ? supabase.from("events").update(row).eq("id", event.id)
      : supabase.from("events").insert(rows);
    const { error: err } = await query;
    setBusy(false);
    if (err) { setError(err.message); return; }

    // Push slice 3: alert opted-in devices about upcoming-schedule changes.
    // Result/notes-only edits and past events never alert; quick consecutive
    // edits get bundled into one digest notification (~25s debounce).
    // A repeating series sends ONE alert (for the first occurrence), not 12.
    const isFuture = isUpcoming(row.starts_at);
    if (!event && isFuture) {
      queueScheduleAlert(teamId, scheduleAlertPayload("added", rows[0]));
    } else if (event) {
      const wasFuture = isUpcoming(event.starts_at);
      const meaningful =
        event.event_type !== row.event_type ||
        (event.opponent || null) !== row.opponent ||
        (event.is_home ?? null) !== row.is_home ||
        (event.title || null) !== row.title ||
        (event.location || null) !== row.location ||
        (event.ends_on || null) !== row.ends_on ||
        new Date(event.starts_at).toISOString() !== row.starts_at;
      if (meaningful && (isFuture || wasFuture)) {
        queueScheduleAlert(teamId, scheduleAlertPayload("changed", row));
      }
    }

    onDone();
  }

  return (
    <Card className="mb-6 border-blue-500/25">
      <h3 className="font-bold text-lg mb-4">{event ? "EDIT EVENT" : "ADD EVENT"}</h3>
      <form onSubmit={save} className="space-y-4">
        <div className="grid sm:grid-cols-4 gap-4">
          <div>
            <Label>Type</Label>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
              <option value="game">Game</option>
              <option value="practice">Practice</option>
              <option value="tournament">Tournament</option>
              <option value="other">Other</option>
            </Select>
          </div>
          {type === "game" ? (
            <>
              {/* Coaches used to type "at Tigers" into Opponent, and parents read
                  "vs at Tigers". Away games now read "at Tigers" on their own. */}
              <div>
                <Label>Home or away</Label>
                <Select value={homeAway} onChange={(e) => setHomeAway(e.target.value)}>
                  <option value="">Not set</option>
                  <option value="home">Home</option>
                  <option value="away">Away</option>
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Label>Opponent</Label>
                <Input value={opponent} onChange={(e) => setOpponent(e.target.value)} maxLength={80} placeholder="Eastside Eagles" />
              </div>
            </>
          ) : (
            <div className="sm:col-span-3">
              <Label>{type === "tournament" ? "Tournament name" : "Title"}</Label>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={80} placeholder={type === "practice" ? "Practice" : type === "tournament" ? "Spring Classic" : "Team pizza night"} />
            </div>
          )}
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <Label>{type === "tournament" ? "Starts *" : <>Date &amp; Time *</>}</Label>
            <Input type="datetime-local" value={startsAt} onChange={(e) => setStartsAt(e.target.value)} required />
          </div>
          <div>
            <Label>Location</Label>
            <Input value={location} onChange={(e) => setLocation(e.target.value)} maxLength={120} placeholder="City Park Field 3" />
          </div>
          {type === "tournament" && (
            <div>
              <Label>Last day</Label>
              <Input type="date" value={lastDay} min={startsAt ? startsAt.slice(0, 10) : undefined} onChange={(e) => setLastDay(e.target.value)} aria-label="Last day" />
              <p className="text-xs text-slate-500 mt-1.5">Leave empty for a one-day tournament.</p>
            </div>
          )}
        </div>

        {!event && type !== "tournament" && (
          <div className="flex flex-wrap items-end gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-300 cursor-pointer select-none pb-2.5">
              <input
                type="checkbox"
                checked={repeat}
                onChange={(e) => setRepeat(e.target.checked)}
                className="w-4 h-4 accent-[var(--color-accent-green)]"
              />
              Repeat weekly
            </label>
            {repeat && (
              <div>
                <Label>Until</Label>
                <Input type="date" value={repeatUntil} onChange={(e) => setRepeatUntil(e.target.value)} required />
              </div>
            )}
            {repeat && repeatUntil && startsAt && (
              <p className="text-xs text-slate-500 pb-3">
                {Math.min(26, Math.max(1, Math.floor((new Date(repeatUntil + "T23:59:59") - new Date(startsAt)) / 604800000) + 1))} events, same time every week
              </p>
            )}
          </div>
        )}

        {(isPast || outcome) && type === "game" && (
          <div>
            <Label>Result</Label>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex gap-1.5">
                {[["W", "Win"], ["L", "Loss"], ["T", "Tie"]].map(([o, lbl]) => (
                  <button key={o} type="button" onClick={() => setOutcome(outcome === o ? "" : o)}
                    className={`px-3 py-2 rounded-lg text-sm font-bold border transition-colors ${
                      outcome === o
                        ? o === "W" ? "bg-green-500/20 border-green-500/40 text-green-300"
                          : o === "L" ? "bg-red-500/20 border-red-500/40 text-red-300"
                          : "bg-slate-500/20 border-slate-400/40 text-slate-200"
                        : "bg-white/[0.05] border-white/10 text-slate-400 hover:text-white"
                    }`}>
                    {lbl}
                  </button>
                ))}
              </div>
              {outcome && (
                <div className="flex items-center gap-2">
                  <div className="w-20"><Input type="number" min="0" value={usScore} onChange={(e) => setUsScore(e.target.value)} placeholder="Us" className="text-center" /></div>
                  <span className="text-slate-500">-</span>
                  <div className="w-20"><Input type="number" min="0" value={themScore} onChange={(e) => setThemScore(e.target.value)} placeholder="Them" className="text-center" /></div>
                </div>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-1.5">Counts toward your win-loss record on the team site.</p>
          </div>
        )}

        <div>
          <Label>Notes for the team</Label>
          <TextArea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} maxLength={500} placeholder="Arrive 30 min early. Wear white jerseys." />
        </div>

        <ErrorText>{error}</ErrorText>

        <div className="flex gap-3">
          <Button type="submit" variant="green" disabled={busy || !startsAt}>
            {busy ? "Saving..." : event ? "Save changes" : "Add event"}
          </Button>
          <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    </Card>
  );
}
