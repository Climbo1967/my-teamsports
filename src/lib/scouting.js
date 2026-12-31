// Scouting reports: what each sport's form asks, and the helpers the Scouting
// tab, the print sheet, the Schedule tab and the AI game plan all share.
//
// PURE: no server or browser imports, so the page, the API route and a test
// can all use it.
//
// A report is one row in scouting_reports. Everything the coach types is in
// its `data` JSON:
//   record, coach, watched   the header lines
//   tables   { players: [ { num, name, pos, good, weak, plan } ], ... }
//   f        { <field id>: "answer" }       the offense / defense lines
//   checks   [ "Slow starters", ... ]       tendencies ticked
//   keys     [ "", "", "" ]                 keys to the game, in order
//   diagrams { <key>: <play board diagram> }
//   answer   "what we do about it"
//
// The questions follow the free printable scouting sheets on the blog, so a
// coach who came for the sheet finds the same page in the app.

export const MAX_ROWS = 8;
const LINE = 160;   // one-line answers
const AREA = 1500;  // the free-text box

const PLAYER_COLS = (plan = "How we play them") => [
  { key: "num", label: "#", size: "num" },
  { key: "name", label: "Name", size: "name" },
  { key: "pos", label: "Pos", size: "pos" },
  { key: "good", label: "What they do well" },
  { key: "weak", label: "Weakness" },
  { key: "plan", label: plan },
];

const COMMON_TENDENCIES = [
  "Slow starters", "Fold after a bad stretch", "One player does everything", "Short bench / tire late",
  "Loud bench, ride momentum", "Lose their heads when it gets physical",
];

const basketball = {
  watch: "one game in the stands",
  tables: [{ key: "players", title: "Key players", hint: "their best five or six", cols: PLAYER_COLS("How we guard them") }],
  sections: [
    { key: "offense", title: "Their offense", fields: [
      { id: "off_system", label: "Half-court offense", pick: ["Motion", "Set plays", "Dribble-drive", "Pick and roll", "5-out", "Not sure"] },
      { id: "off_pace", label: "Pace", pick: ["Push every time", "Pick their spots", "Walk it up"] },
      { id: "off_scorer", label: "Go-to scorer # and how they score", ph: "#12, drives right, pulls up" },
      { id: "off_handler", label: "Who handles under pressure #" },
      { id: "off_shooters", label: "Shooters to close out on #" },
      { id: "off_zone", label: "Against a zone they" , ph: "pass around it / attack the middle" },
      { id: "off_boards", label: "Offensive rebounding", pick: ["Crash hard", "Send two", "Get back"] },
      { id: "off_inbounds", label: "Inbounds play to watch for" },
    ] },
    { key: "defense", title: "Their defense", fields: [
      { id: "def_base", label: "Base defense", pick: ["Man", "2-3 zone", "3-2 zone", "1-3-1", "Switches"] },
      { id: "def_press", label: "Press", pick: ["Full court", "Half court", "After makes only", "None"] },
      { id: "def_screens", label: "On ball screens they", pick: ["Switch", "Hedge", "Go under", "Not sure"] },
      { id: "def_weak", label: "Weak defender # (attack)" },
      { id: "def_rim", label: "Shot blocker #" },
      { id: "def_fouls", label: "Who gets in foul trouble #" },
      { id: "def_boards", label: "Defensive rebounding", pick: ["Box out well", "Give up second shots"] },
    ] },
  ],
  tendencies: [
    "Slow starters", "Fold when pressed", "One player takes every big shot", "Weak with the off hand",
    "Turn it over against pressure", "Live on the three", "Can't shoot from outside", "Foul a lot",
    "Poor free-throw shooters", "Short bench / tire late", "Don't get back on defense", "Loud bench, ride momentum",
  ],
  diagrams: [{ key: "set", label: "Their main set" }, { key: "inbounds", label: "Their go-to inbounds play" }],
  heads: { ours: "When we have the ball", theirs: "When they have the ball" },
};

const volleyball = {
  watch: "one match of watching",
  tables: [{ key: "players", title: "Key players", hint: "their best five or six", cols: PLAYER_COLS() }],
  sections: [
    { key: "offense", title: "Their offense", fields: [
      { id: "off_system", label: "System", pick: ["5-1", "6-2", "4-2", "Not sure"] },
      { id: "off_setter", label: "Setter #" },
      { id: "off_hitter", label: "Go-to hitter # and where they hit" },
      { id: "off_pressure", label: "Under pressure the set goes to" },
      { id: "off_middle", label: "Middle attack", pick: ["Quick", "Slide", "Rarely"] },
      { id: "off_dump", label: "Setter dumps", pick: ["Often", "Sometimes", "Never"] },
      { id: "off_oos", label: "Out of system they", pick: ["Free ball", "Tip", "Swing"] },
      { id: "off_server", label: "Toughest server #" },
    ] },
    { key: "defense", title: "Their defense and serve receive", fields: [
      { id: "def_base", label: "Base defense", pick: ["Perimeter", "Rotation", "Middle up"] },
      { id: "def_block", label: "Block", pick: ["Single", "Double"] },
      { id: "def_weakblock", label: "Weak blocker #" },
      { id: "def_open", label: "Open shot", pick: ["Line", "Cross", "Tip middle"] },
      { id: "def_receive", label: "Serve receive", pick: ["3 passers", "4 passers", "W"] },
      { id: "def_passer", label: "Weakest passer # (serve them)" },
      { id: "def_libero", label: "Libero # (serve away from)" },
      { id: "def_short", label: "Short serve", pick: ["Handle it", "Struggle"] },
    ] },
  ],
  tendencies: [
    "Slow starters", "Fold after a run of errors", "One hitter gets every big set", "Weak in one rotation",
    "Tip and roll-shot a lot", "Free-ball a lot", "Struggle with deep serves", "Miss serves under pressure",
    "Loud bench, ride momentum", "Sub a lot / deep bench", "Slow to cover tips", "Setter is the best athlete",
  ],
  diagrams: [{ key: "best", label: "The rotation where they score most" }, { key: "stuck", label: "The rotation where they get stuck" }],
  heads: { ours: "Serving and attacking", theirs: "Serve receive and defense" },
};

const diamond = (soft) => ({
  watch: "one game in the stands",
  tables: [
    { key: "players", title: "Their hitters", hint: "the ones who beat you, usually four or five", cols: [
      { key: "num", label: "#", size: "num" },
      { key: "name", label: "Name", size: "name" },
      { key: "pos", label: "Pos", size: "pos" },
      { key: "bats", label: "Bats", size: "pos" },
      { key: "good", label: "At the plate" },
      { key: "plan", label: "How we pitch them" },
      { key: "speed", label: soft ? "Speed / slaps" : "Speed / steals" },
    ] },
    { key: "pitchers", title: "Their pitchers", hint: "", cols: [
      { key: "num", label: "#", size: "num" },
      { key: "name", label: "Name", size: "name" },
      { key: "arm", label: "R / L", size: "pos" },
      { key: "good", label: "Pitches they throw" },
      { key: "tempo", label: "Speed, tempo, control" },
      { key: "plan", label: "How we hit them" },
    ] },
  ],
  sections: [
    { key: "offense", title: "Their offense", fields: [
      { id: "off_leadoff", label: "Lead-off # and how they get on" },
      { id: "off_bunt", label: "Bunt", pick: ["Often", "Sometimes", "Never"] },
      { id: "off_bunters", label: soft ? "Bunters and slappers #" : "Bunters #" },
      { id: "off_steal", label: "Steal", pick: ["Every chance", "Pick their spots", "Rarely"] },
      { id: "off_13", label: "First-and-third play" },
      { id: "off_swing", label: "At the plate they", pick: ["Swing early", "Take pitches"] },
      { id: "off_spray", label: "Where they hit it", ph: "top of the order pulls, #7 goes opposite" },
    ] },
    { key: "defense", title: "Their defense", fields: [
      { id: "def_catcher", label: "Catcher's arm", pick: ["Strong", "Average", "Run on it"] },
      { id: "def_of", label: "Weak arm in the outfield (take the extra base)" },
      { id: "def_if", label: "Infield soft spot" },
      soft
        ? { id: "def_corners", label: "Corners play in on bunts", pick: ["Yes", "No"] }
        : { id: "def_hold", label: "Pitcher holds runners", pick: ["Well", "Barely", "Not at all"] },
      { id: "def_buntcover", label: "Who covers on a bunt" },
      { id: "def_depth", label: "Outfield depth", pick: ["Shallow", "Normal", "Deep"] },
    ] },
  ],
  tendencies: [
    "Swing at the first pitch", "Chase the high one", "Run on anything in the dirt", "Fall apart after an error",
    "Short on pitching", "Slow starters", "Bottom of the order is an out", "Aggressive on the bases",
    soft ? "Small ball with two strikes" : "Bunt with two strikes", "Loud dugout, ride momentum", "Walks hurt them", "Sloppy on relays and cutoffs",
  ],
  diagrams: [{ key: "spray", label: "Where their hitters put the ball" }, { key: "lineup", label: "How we line up against them" }],
  heads: { ours: "At the plate and on the bases", theirs: "On the mound and in the field" },
});

const soccer = {
  watch: "one match on the touchline",
  tables: [{ key: "players", title: "Key players", hint: "their best five or six", cols: [
    { key: "num", label: "#", size: "num" },
    { key: "name", label: "Name", size: "name" },
    { key: "pos", label: "Pos", size: "pos" },
    { key: "foot", label: "Foot", size: "pos" },
    { key: "good", label: "What they do well" },
    { key: "weak", label: "Weakness" },
    { key: "plan", label: "Who marks them, and how" },
  ] }],
  sections: [
    { key: "offense", title: "Their attack", fields: [
      { id: "off_shape", label: "Formation", ph: "4-3-3" },
      { id: "off_build", label: "Build-up", pick: ["Short from the back", "Long"] },
      { id: "off_threat", label: "Main threat # and which side" },
      { id: "off_width", label: "Width comes from", pick: ["Wingers", "Fullbacks"] },
      { id: "off_corners", label: "Corners", pick: ["Near post", "Far post", "Short"] },
      { id: "off_fk", label: "Free-kick taker #" },
      { id: "off_throw", label: "Long throw", pick: ["Yes", "No"] },
      { id: "off_counter", label: "Counter-attack", pick: ["Fast", "Slow"] },
    ] },
    { key: "defense", title: "Their defense", fields: [
      { id: "def_line", label: "Back line", pick: ["High", "Middle", "Deep"] },
      { id: "def_press", label: "Press", pick: ["High", "Midfield", "None"] },
      { id: "def_slow", label: "Slow defender # (run at)" },
      { id: "def_space", label: "Space behind the fullbacks", pick: ["Left", "Right", "Both", "Neither"] },
      { id: "def_corners", label: "Defend corners", pick: ["Zone", "Player-to-player"] },
      { id: "def_keeper", label: "Keeper", pick: ["Stays on the line", "Comes out"] },
      { id: "def_keeperweak", label: "Keeper's weak side, and how they kick" },
      { id: "def_lose", label: "After they lose the ball they", pick: ["Press", "Drop"] },
    ] },
  ],
  tendencies: [
    "Slow starters", "Tire in the last 15 minutes", "One player runs everything", "Everything goes down one side",
    "Dangerous on set pieces", "Weak on set pieces", "Give the ball away at the back", "Leave gaps when they attack",
    "Foul a lot / lose their heads", "Keeper struggles with high balls", "Offside trap", "Deep bench",
  ],
  diagrams: [{ key: "shape", label: "Their shape in open play" }, { key: "setpiece", label: "Their corners and free kicks" }],
  heads: { ours: "When we have the ball", theirs: "When they have the ball" },
};

const football = (flag) => ({
  watch: "one game in the stands",
  tables: [{ key: "players", title: "Key players", hint: "their best five or six", cols: PLAYER_COLS() }],
  sections: [
    { key: "offense", title: "Their offense", fields: [
      { id: "off_form", label: "Formations", ph: flag ? "trips right, bunch" : "I-form, spread, wing-T" },
      { id: "off_mix", label: "Run or pass", pick: ["Run first", "Balanced", "Pass first"] },
      { id: "off_goto", label: "Go-to play" },
      { id: "off_qb", label: "Quarterback", pick: ["Runs", "Throws", "Both"] },
      { id: "off_runner", label: "Best runner #" },
      { id: "off_receiver", label: "Best receiver #" },
      { id: "off_short", label: flag ? "Near the goal line they" : "On third or fourth and short they" },
      { id: "off_motion", label: "Motion or snap count to watch" },
    ] },
    { key: "defense", title: "Their defense", fields: [
      flag
        ? { id: "def_rush", label: "Rusher", pick: ["Every down", "Sometimes", "Rarely"] }
        : { id: "def_front", label: "Front", ph: "5-3, 4-4, 6-2" },
      { id: "def_cover", label: "Coverage", pick: ["Man", "Zone", "Mix"] },
      flag
        ? { id: "def_pull", label: "Flag pulling", pick: ["Solid", "Miss a lot"] }
        : { id: "def_blitz", label: "Blitz", pick: ["Often", "On passing downs", "Rarely"] },
      { id: "def_best", label: "Best defender # (go away from)" },
      { id: "def_weak", label: "Weak spot to attack" },
      { id: "def_deep", label: "Deep ball", pick: ["Covered", "There for us"] },
      ...(flag ? [] : [{ id: "def_kick", label: "Kicking game and returner #" }]),
    ] },
  ],
  tendencies: [
    "Slow starters", "Same play on first down", "Run to the wide side", "Go for it on fourth down",
    "Fold after a turnover", "Penalties hurt them", "One player does everything", "Weak on the edges",
    "Give up the deep ball", "Tire in the second half", "Loud sideline, ride momentum", "Short bench",
  ],
  diagrams: [{ key: "offense", label: "Their go-to play" }, { key: "defense", label: "Their base defense" }],
  heads: { ours: "When we have the ball", theirs: "When they have the ball" },
});

const hockey = {
  watch: "one game in the stands",
  tables: [{ key: "players", title: "Key players", hint: "their best five or six", cols: PLAYER_COLS() }],
  sections: [
    { key: "offense", title: "Their offense", fields: [
      { id: "off_line", label: "Top line #" },
      { id: "off_scorer", label: "Go-to scorer # and where they shoot from" },
      { id: "off_entry", label: "Zone entry", pick: ["Carry it in", "Dump and chase", "Mix"] },
      { id: "off_breakout", label: "Breakout", pick: ["Up the boards", "Through the middle", "D carries it"] },
      { id: "off_pp", label: "Power play", pick: ["Umbrella", "Overload", "Point shots", "Not sure"] },
      { id: "off_draws", label: "Who takes the big faceoffs #" },
    ] },
    { key: "defense", title: "Their defense and goalie", fields: [
      { id: "def_forecheck", label: "Forecheck", pick: ["Two in hard", "One in", "Sit back"] },
      { id: "def_slow", label: "Slow defender # (go wide on)" },
      { id: "def_pk", label: "Penalty kill", pick: ["Box", "Diamond", "Pressure"] },
      { id: "def_goalie", label: "Goalie", pick: ["Stays deep", "Challenges", "Plays the puck"] },
      { id: "def_goalieweak", label: "Where the goalie gets beat" },
      { id: "def_rebounds", label: "Rebounds", pick: ["Controls them", "Gives them up"] },
    ] },
  ],
  tendencies: [
    "Slow starters", "Take a lot of penalties", "One line does the scoring", "Tire in the third",
    "Don't back-check", "Weak on faceoffs", "Give up rebounds", "Chippy after the whistle",
    "Short bench", "Slow line changes", "Loud bench, ride momentum", "Fold after giving up a goal",
  ],
  diagrams: [{ key: "breakout", label: "Their breakout" }, { key: "pp", label: "Their power play" }],
  heads: { ours: "When we have the puck", theirs: "When they have the puck" },
};

const general = {
  watch: "one game of watching",
  tables: [{ key: "players", title: "Key players", hint: "their best five or six", cols: PLAYER_COLS() }],
  sections: [
    { key: "offense", title: "On offense", fields: [
      { id: "off_what", label: "What they like to do" },
      { id: "off_threat", label: "Main threat #" },
      { id: "off_pace", label: "Pace", pick: ["Fast", "Steady", "Slow"] },
      { id: "off_pressure", label: "Under pressure they" },
    ] },
    { key: "defense", title: "On defense", fields: [
      { id: "def_what", label: "How they defend" },
      { id: "def_best", label: "Best defender #" },
      { id: "def_weak", label: "Weak spot to attack" },
    ] },
  ],
  tendencies: [...COMMON_TENDENCIES, "Make mistakes under pressure", "Foul a lot", "Strong start, weak finish", "Deep bench", "Well coached, disciplined", "Rely on size"],
  diagrams: [],
  heads: { ours: "When we are on offense", theirs: "When they are on offense" },
};

const FORMS = {
  basketball,
  volleyball,
  baseball: diamond(false),
  softball: diamond(true),
  soccer,
  football: football(false),
  flag_football: football(true),
  hockey,
};

/** The form for a sport; the general one for "other" or anything unknown. */
export function formFor(sport) {
  return FORMS[sport] || general;
}

/**
 * One opponent, however the coach typed it: "at Tigers", "vs. tigers " and
 * "Tigers" are the same team. Used to match a report to games on the schedule.
 */
export function normOpponent(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/^\s*(at|vs\.?|v\.?|@)\s+/, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const str = (v, max) => (typeof v === "string" ? v.slice(0, max) : "");

function emptyDiagramish(d) {
  if (!d || typeof d !== "object") return true;
  const n = (a) => (Array.isArray(a) ? a.length : 0);
  return n(d.tokens) + n(d.lines) + n(d.texts) === 0;
}

/**
 * What gets saved: only what this sport's form asks, trimmed to size, with
 * empty rows and empty drawings dropped. Safe on anything (old rows, junk).
 */
export function cleanData(raw, sport) {
  const form = formFor(sport);
  const d = raw && typeof raw === "object" ? raw : {};
  const out = {
    record: str(d.record, 40),
    coach: str(d.coach, 80),
    watched: str(d.watched, LINE),
    tables: {},
    f: {},
    checks: [],
    keys: [0, 1, 2].map((i) => str(Array.isArray(d.keys) ? d.keys[i] : "", LINE)),
    diagrams: {},
    answer: str(d.answer, AREA),
  };
  for (const t of form.tables) {
    const rows = Array.isArray(d.tables?.[t.key]) ? d.tables[t.key] : [];
    out.tables[t.key] = rows
      .map((r) => Object.fromEntries(t.cols.map((c) => [c.key, str(r?.[c.key], c.size ? 40 : LINE).trim()])))
      .filter((r) => Object.values(r).some(Boolean))
      .slice(0, MAX_ROWS);
  }
  for (const s of form.sections) {
    for (const fld of s.fields) {
      const v = str(d.f?.[fld.id], LINE).trim();
      if (!v) continue;
      if (fld.pick && !fld.pick.includes(v)) continue;
      out.f[fld.id] = v;
    }
  }
  const ticked = new Set(Array.isArray(d.checks) ? d.checks : []);
  out.checks = form.tendencies.filter((t) => ticked.has(t));
  for (const g of form.diagrams) {
    const dia = d.diagrams?.[g.key];
    if (!emptyDiagramish(dia)) out.diagrams[g.key] = dia;
  }
  return out;
}

/** Counts for the list ("5 players · 7 tendencies · 3 keys"), and "is there anything here". */
export function reportCounts(data, sport) {
  const d = cleanData(data, sport);
  const players = Object.values(d.tables).reduce((n, rows) => n + rows.length, 0);
  const answers = Object.keys(d.f).length;
  const keys = d.keys.filter((k) => k.trim()).length;
  const drawings = Object.keys(d.diagrams).length;
  const filled = players + answers + d.checks.length + keys + drawings + (d.answer.trim() ? 1 : 0);
  return { players, answers, tendencies: d.checks.length, keys, drawings, filled };
}

export function reportSummary(data, sport) {
  const c = reportCounts(data, sport);
  if (c.filled === 0) return "Nothing filled in yet";
  const bits = [];
  if (c.players) bits.push(`${c.players} ${c.players === 1 ? "player" : "players"}`);
  if (c.answers) bits.push(`${c.answers} ${c.answers === 1 ? "note" : "notes"}`);
  if (c.tendencies) bits.push(`${c.tendencies} ${c.tendencies === 1 ? "tendency" : "tendencies"}`);
  if (c.keys) bits.push(`${c.keys} ${c.keys === 1 ? "key" : "keys"}`);
  if (c.drawings) bits.push(`${c.drawings} ${c.drawings === 1 ? "drawing" : "drawings"}`);
  return bits.join(" · ") || "Notes only";
}

/**
 * The report as plain lines, for the AI game plan. Only what the coach filled
 * in; a drawing is named but not described (the AI cannot see it).
 */
export function reportText(report, sport) {
  const form = formFor(sport);
  const d = cleanData(report?.data, sport);
  const lines = [`Opponent: ${String(report?.opponent || "").trim() || "(not named)"}`];
  if (d.record) lines.push(`Their record: ${d.record}`);
  if (d.coach) lines.push(`Their head coach: ${d.coach}`);
  if (d.watched) lines.push(`Game the coach watched: ${d.watched}`);
  for (const t of form.tables) {
    const rows = d.tables[t.key];
    if (!rows.length) continue;
    lines.push("", `${t.title}:`);
    for (const r of rows) {
      const who = [r.num ? `#${r.num.replace(/^#/, "")}` : "", r.name].filter(Boolean).join(" ") || "(no name)";
      const rest = t.cols
        .filter((c) => !["num", "name"].includes(c.key) && r[c.key])
        .map((c) => `${c.label}: ${r[c.key]}`);
      lines.push(`- ${who}${rest.length ? " | " + rest.join(" | ") : ""}`);
    }
  }
  for (const s of form.sections) {
    const got = s.fields.filter((fld) => d.f[fld.id]);
    if (!got.length) continue;
    lines.push("", `${s.title}:`);
    for (const fld of got) lines.push(`- ${fld.label}: ${d.f[fld.id]}`);
  }
  if (d.checks.length) lines.push("", `Tendencies the coach ticked: ${d.checks.join("; ")}`);
  const keys = d.keys.filter((k) => k.trim());
  if (keys.length) lines.push("", "The coach's own keys to the game, in order:", ...keys.map((k, i) => `${i + 1}. ${k}`));
  if (d.answer.trim()) lines.push("", `The coach's notes on what to do about it: ${d.answer.trim()}`);
  const drawn = form.diagrams.filter((g) => d.diagrams[g.key]).map((g) => g.label);
  if (drawn.length) lines.push("", `The coach also drew: ${drawn.join(", ")} (drawings are not shown to you).`);
  return lines.join("\n");
}

/** "2026-12-31" for today on the coach's own clock (a plain date, no time zone). */
export function localDay(now = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  return `${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}`;
}

/** "Thu, Dec 31" for a plain date; "" when it is not one. */
export function dayLabel(day, options = { weekday: "short", month: "short", day: "numeric" }) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(day || ""));
  if (!m) return "";
  return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])).toLocaleDateString("en-US", options);
}
