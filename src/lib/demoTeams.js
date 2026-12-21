// The three homepage demo teams keep themselves current.
//
// "See a live team" is the homepage's second button, and by December 2026 the
// demo teams it opens had no upcoming events at all: every game was from June
// or July. Adding a batch of future games would only go stale again, so the
// daily job (api/cron/coach-emails) calls refreshDemoTeams() and each demo team
// always shows:
//
//   - two recent games with results,
//   - one practice and two games in the next two weeks,
//   - one pinned announcement posted "yesterday",
//   - the season label of today's date.
//
// How a row is dated. Every managed event has a weekday, a time and a slot:
//   next 1 / next 2   the first / second such weekday strictly AFTER today
//   last 1 / last 2   the first / second such weekday strictly BEFORE today
// "Today" is the Central-time day. An upcoming event is never dated today by a
// run, and every upcoming time is noon or later, so between two daily runs
// (the job runs mid-morning Central) no managed game ever sits in the past
// without a result.
//
// What the job owns. Only the rows listed here, by id:
//   - `seed` rows are created if missing, with the text below. After that only
//     their date is managed, so the wording can be edited in the dashboard. A
//     deleted seed row comes back on the next run.
//   - rows without `seed` already existed; only their date is moved, and a
//     deleted one stays deleted.
//
// What it never touches. The three games left "in progress" on purpose: their
// LIVE NOW banners show visitors the live scoreboard (owner decision,
// 2026-10-04). They are not listed here, and as a second guard any managed
// event that has an in-progress game is skipped, so scoring a demo game live
// freezes its date until the game is ended.

import { defaultSeason } from "./constants.js";

export const DEMO_TIME_ZONE = "America/Chicago";
const DAY_MS = 24 * 60 * 60 * 1000;

// Events of the three stuck-live demo games. Never managed; checked by the tests.
export const DEMO_LIVE_EVENT_IDS = [
  "34ac3b28-97f4-4de3-8423-1ab871d07463",
  "2c0087b8-4acd-40b6-8f7d-5c0728881911",
  "636f30a6-b70e-422a-861d-5ec93d84d31a",
];

const SUN = 0, MON = 1, TUE = 2, WED = 3, THU = 4, SAT = 6;
const next = (n, weekday, hour, minute = 0) => ({ dir: "next", n, weekday, hour, minute });
const last = (n, weekday, hour, minute = 0) => ({ dir: "last", n, weekday, hour, minute });

export const DEMO_TEAMS = [
  {
    slug: "riverside-raptors-12u",
    events: [
      // Already on the team: a past win, a practice and an upcoming game.
      { id: "f20bba88-ccd2-42a4-a4b4-1593fa252260", when: last(2, SAT, 13) },
      { id: "a17eed92-cee1-481c-bad5-6972ce1b6981", when: next(1, WED, 17, 30) },
      { id: "4b48cddf-fad5-41ea-afb3-db1095f01041", when: next(1, SAT, 13) },
      {
        id: "68d134a4-1f7e-4702-adcf-3b3851fc10ec", when: last(1, SAT, 13),
        seed: { event_type: "game", opponent: "Lakeview Lightning", location: "Lakeview Sports Complex", result: "W 6-2", is_home: false },
      },
      {
        id: "8530c7ab-db01-4f7c-8b09-59d1b9d71118", when: next(2, SAT, 13),
        seed: { event_type: "game", opponent: "Cedar Creek Cubs", location: "City Park Field 1", is_home: true, notes: "Arrive 45 minutes early for warm-ups" },
      },
    ],
    announcement: {
      id: "1553f5d8-153b-497d-ad10-08ec78cad7d6",
      seed: {
        title: "Game day reminders",
        body: "Be at the field 45 minutes before first pitch for warm-ups. Bring your glove, cleats and a full water bottle.\nPlease RSVP on the schedule below so we can set the lineup.",
      },
    },
    players: [
      { id: "b9a7e3cd-1c9e-469a-8b17-98f44f97b814", name: "Ethan Park", jersey_number: "2", position: "Second Base" },
      { id: "d7131d7b-645a-4372-a21b-cc9a50276d29", name: "Noah Bennett", jersey_number: "9", position: "First Base" },
      { id: "55026a08-b348-45e3-9d98-2b940dfa9cb7", name: "Liam Ortiz", jersey_number: "15", position: "Third Base" },
      { id: "d6aeeaed-6194-40fc-a190-4263d8e20124", name: "Caleb Nguyen", jersey_number: "18", position: "Left Field" },
      { id: "2a3c40ab-bd9a-41e9-b914-9e30dfa8209b", name: "Mason Hughes", jersey_number: "21", position: "Right Field" },
      { id: "c9bd5441-8bae-4bb7-b633-a3305a2778a6", name: "Dylan Carter", jersey_number: "5", position: "Pitcher" },
      { id: "9a4a2bbf-dd0c-4863-911a-1692ef48b3c9", name: "Jordan Ellis", jersey_number: "11", position: "Catcher" },
      { id: "6e6c3a6b-b547-4719-9e82-dd8fc6d46e45", name: "Aiden Walsh", jersey_number: "30", position: "Utility" },
    ],
  },
  {
    slug: "downtown-dragons-16u",
    events: [
      // Already on the team: a past win.
      { id: "2f090c7b-7bc4-441a-8f57-c8c1adb02e58", when: last(2, WED, 18, 30) },
      {
        id: "fe34b720-6142-4950-aaf1-f0bf4004b80f", when: last(1, TUE, 19),
        seed: { event_type: "game", opponent: "Northside Knights", location: "Downtown Rec Center", result: "W 58-51", is_home: true },
      },
      {
        id: "e080001d-be63-4e44-9a6c-4b566fbf2d67", when: next(1, MON, 18),
        seed: { event_type: "practice", title: "Practice", location: "Downtown Rec Center", notes: "Shooting and press break. Bring both jerseys." },
      },
      {
        id: "7332371c-09bb-40f9-bfe0-a57fdd77ab02", when: next(1, THU, 19),
        seed: { event_type: "game", opponent: "Eastview Eagles", location: "Downtown Rec Center", is_home: true },
      },
      {
        id: "b5ddbdaf-7c93-4c8a-9f99-6c50507f751d", when: next(2, THU, 19),
        seed: { event_type: "game", opponent: "Central City Comets", location: "Central City Gym", is_home: false, notes: "Wear the white jerseys" },
      },
    ],
    announcement: {
      id: "0119e607-f959-46fb-a212-8a7c5dcda560",
      seed: {
        title: "This week",
        body: "Practice is at the Rec Center this week. On game nights, shootaround starts 45 minutes before tip-off.\nPlease RSVP on the schedule below so we can plan the rotation.",
      },
    },
    players: [],
  },
  {
    slug: "westside-wolves-12u",
    events: [
      {
        id: "43277c9e-b01c-4ae5-a1ce-e723a8235f88", when: last(2, SUN, 14),
        seed: { event_type: "game", opponent: "Bayside Bears", location: "Westside Community Park", result: "W 27-14", is_home: true },
      },
      {
        id: "ae65ecf6-f71b-4dca-96d5-08aa4fc5db9d", when: last(1, SUN, 14),
        seed: { event_type: "game", opponent: "Ridgeview Rams", location: "Ridgeview Middle School", result: "L 13-20", is_home: false },
      },
      {
        id: "4bfeec5c-7d93-4092-83ae-2b4cedb3777e", when: next(1, THU, 17, 30),
        seed: { event_type: "practice", title: "Practice", location: "Westside Community Park", notes: "Flag belts are provided. Bring water." },
      },
      {
        id: "32066b2d-17b2-44cd-a039-dc6118de0874", when: next(1, SUN, 14),
        seed: { event_type: "game", opponent: "Southside Stallions", location: "Westside Community Park", is_home: true },
      },
      {
        id: "4de202f4-1b65-4b43-b0a3-31977eb67b7f", when: next(2, SUN, 15, 30),
        seed: { event_type: "game", opponent: "Lakeshore Lions", location: "Lakeshore Fields", is_home: false },
      },
    ],
    announcement: {
      id: "644e1bf8-0434-4a3a-9a55-d018273ead62",
      seed: {
        title: "Game day reminders",
        body: "Every player needs a mouthguard on game days; flag belts are provided. Be there 30 minutes before kickoff.\nPlease RSVP on the schedule below so we know who is in.",
      },
    },
    players: [],
  },
];

// ── dates ────────────────────────────────────────────────────────────────────

const DAY_PARTS = new Intl.DateTimeFormat("en-CA", { timeZone: DEMO_TIME_ZONE, year: "numeric", month: "2-digit", day: "2-digit" });
const WALL_PARTS = new Intl.DateTimeFormat("en-US", {
  timeZone: DEMO_TIME_ZONE, hourCycle: "h23",
  year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit",
});

// Calendar-day number in Central time (days since 1970-01-01).
export function centralDayNumber(now) {
  const [y, m, d] = DAY_PARTS.format(now).split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
}

// 0 = Sunday. 1970-01-01 was a Thursday.
export function weekdayOf(dayNumber) {
  return (((dayNumber + 4) % 7) + 7) % 7;
}

// The instant at which Central wall clocks read hour:minute on that day.
// Works across daylight saving because it asks the time zone, twice.
export function centralInstant(dayNumber, hour, minute = 0) {
  const target = dayNumber * DAY_MS + (hour * 60 + minute) * 60 * 1000; // the wall time, as if it were UTC
  let t = target;
  for (let i = 0; i < 2; i++) {
    const p = Object.fromEntries(WALL_PARTS.formatToParts(new Date(t)).map((x) => [x.type, x.value]));
    const wall = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), Number(p.hour), Number(p.minute));
    t += target - wall;
  }
  return new Date(t);
}

// The day a slot falls on, counted from today. Never today itself.
export function slotDay(today, when) {
  const wd = weekdayOf(today);
  if (when.dir === "next") {
    const first = ((when.weekday - wd + 7) % 7) || 7;
    return today + first + 7 * (when.n - 1);
  }
  const first = ((wd - when.weekday + 7) % 7) || 7;
  return today - first - 7 * (when.n - 1);
}

// The season label of today's Central date ("Winter 2026").
export function demoSeason(now) {
  const [y, m, d] = DAY_PARTS.format(now).split("-").map(Number);
  return defaultSeason(new Date(y, m - 1, d, 12));
}

// ── the plan ────────────────────────────────────────────────────────────────

// Where every managed row should be dated as of `now`. Pure: no database.
export function demoPlan(now = new Date()) {
  const today = centralDayNumber(now);
  const season = demoSeason(now);
  return DEMO_TEAMS.map((team) => ({
    slug: team.slug,
    season,
    events: team.events.map((e) => ({
      id: e.id,
      starts_at: centralInstant(slotDay(today, e.when), e.when.hour, e.when.minute).toISOString(),
      seed: e.seed || null,
    })),
    announcement: {
      id: team.announcement.id,
      // Posted "yesterday evening".
      created_at: centralInstant(today - 1, 18, 15).toISOString(),
      seed: team.announcement.seed,
    },
    players: team.players,
  }));
}

// ── the job ─────────────────────────────────────────────────────────────────

const sameInstant = (a, b) => new Date(a).getTime() === new Date(b).getTime();

// Brings the database in line with demoPlan(now). Safe to run any number of
// times; a second run on the same day changes nothing. Never throws: problems
// are returned in `errors` so the caller's own work is not affected.
export async function refreshDemoTeams(admin, now = new Date()) {
  const out = { ok: true, teams: 0, inserted: 0, moved: 0, skippedLive: 0, seasons: 0, errors: [] };
  const fail = (what, error) => { out.ok = false; out.errors.push(`${what}: ${String(error?.message || error).slice(0, 160)}`); };
  if (!admin) { fail("setup", "no database client"); return out; }

  try {
    const plan = demoPlan(now);
    const { data: teams, error: teamsError } = await admin.from("teams").select("id, slug, season").in("slug", plan.map((t) => t.slug));
    if (teamsError) { fail("teams", teamsError); return out; }
    const teamBySlug = new Map((teams || []).map((t) => [t.slug, t]));

    const eventIds = plan.flatMap((t) => t.events.map((e) => e.id));
    const noteIds = plan.map((t) => t.announcement.id);
    const playerIds = plan.flatMap((t) => t.players.map((p) => p.id));

    const [events, live, notes, players] = await Promise.all([
      admin.from("events").select("id, starts_at").in("id", eventIds),
      admin.from("game_scores").select("event_id").in("event_id", eventIds).eq("status", "in_progress"),
      admin.from("announcements").select("id, created_at").in("id", noteIds),
      playerIds.length ? admin.from("players").select("id").in("id", playerIds) : { data: [] },
    ]);
    for (const [what, res] of [["events", events], ["game_scores", live], ["announcements", notes], ["players", players]]) {
      if (res.error) { fail(what, res.error); return out; }
    }
    const eventNow = new Map((events.data || []).map((e) => [e.id, e.starts_at]));
    const liveIds = new Set((live.data || []).map((g) => g.event_id));
    const noteNow = new Map((notes.data || []).map((a) => [a.id, a.created_at]));
    const havePlayers = new Set((players.data || []).map((p) => p.id));

    for (const t of plan) {
      const team = teamBySlug.get(t.slug);
      if (!team) continue; // a demo team that no longer exists is simply skipped
      out.teams += 1;

      for (const e of t.events) {
        if (DEMO_LIVE_EVENT_IDS.includes(e.id)) continue; // belt and braces: never listed, never touched
        if (liveIds.has(e.id)) { out.skippedLive += 1; continue; }
        if (!eventNow.has(e.id)) {
          if (!e.seed) continue; // an older row the owner deleted stays deleted
          const { error } = await admin.from("events").insert({ id: e.id, team_id: team.id, ...e.seed, starts_at: e.starts_at });
          if (error) fail(`event ${e.id}`, error); else out.inserted += 1;
        } else if (!sameInstant(eventNow.get(e.id), e.starts_at)) {
          const { error } = await admin.from("events").update({ starts_at: e.starts_at }).eq("id", e.id).eq("team_id", team.id);
          if (error) fail(`event ${e.id}`, error); else out.moved += 1;
        }
      }

      const a = t.announcement;
      if (!noteNow.has(a.id)) {
        const { error } = await admin.from("announcements").insert({ id: a.id, team_id: team.id, ...a.seed, pinned: true, created_at: a.created_at });
        if (error) fail(`announcement ${a.id}`, error); else out.inserted += 1;
      } else if (!sameInstant(noteNow.get(a.id), a.created_at)) {
        const { error } = await admin.from("announcements").update({ created_at: a.created_at }).eq("id", a.id).eq("team_id", team.id);
        if (error) fail(`announcement ${a.id}`, error); else out.moved += 1;
      }

      const missing = t.players.filter((p) => !havePlayers.has(p.id));
      if (missing.length) {
        const { error } = await admin.from("players").insert(missing.map((p) => ({ ...p, team_id: team.id })));
        if (error) fail(`players ${t.slug}`, error); else out.inserted += missing.length;
      }

      if (team.season !== t.season) {
        const { error } = await admin.from("teams").update({ season: t.season }).eq("id", team.id);
        if (error) fail(`season ${t.slug}`, error); else out.seasons += 1;
      }
    }
  } catch (error) {
    fail("refresh", error);
  }
  return out;
}
