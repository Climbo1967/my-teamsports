"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { ColorPicker } from "@/components/ui";
import { DEFAULT_TEAM_COLOR, SPORTS, defaultSeason } from "@/lib/constants";
import { uploadTeamImage } from "@/lib/upload";
import { pingCounter } from "@/components/ViewPing";
import { sportFromLandingPath } from "@/lib/landingSport";
import { audienceFor } from "@/lib/audience";

// Unambiguous characters only (no 0/O, 1/I/L)
const PASSCODE_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

function generatePasscode() {
  let code = "";
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  for (const b of bytes) code += PASSCODE_CHARS[b % PASSCODE_CHARS.length];
  return code;
}

function slugify(name) {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Analytics-only stamp: record that this coach reached onboarding step 1
 * (team created). Guarded so it can never downgrade a profile that already
 * finished or skipped onboarding, and non-fatal — a failure here must never
 * break team creation. Mirrors stampProfile() in GettingStartedForms.js.
 */
async function stampStepOne(supabase, userId) {
  try {
    await supabase
      .from("profiles")
      .update({ onboarding_step: 1 })
      .eq("id", userId)
      .eq("onboarding_completed", false);
  } catch {
    /* non-fatal */
  }
}

/**
 * First-session value spec (Sydney, approved by Ron 2026-09-30), Move 1:
 * the coach's next click after creating a team lands in a tool that produces a
 * finished thing with zero players — not the dashboard's "add your players" gate.
 *   - baseball / softball → Scorekeeper: Game 1 + a lineup typed inline
 *   - every other sport with a play board → a blank board, straight into drawing
 *   - "other" (no board, no scorer) → unchanged: team site / dashboard
 */
function firstToolFor(team) {
  const base = `/dashboard/teams/${team.id}`;
  if (team.sport === "baseball" || team.sport === "softball") {
    return { href: `${base}/scorekeeper`, label: "⚾ SET UP GAME 1", blurb: "Put your first game on the schedule and type your batting order — about a minute. Your roster fills in as you go." };
  }
  if (["football", "flag_football", "basketball", "soccer", "hockey", "volleyball"].includes(team.sport)) {
    return { href: `${base}/playbook?start=1`, label: "✏️ DRAW YOUR FIRST PLAY", blurb: "Open the play board, draw a play, and print it with your team name on top — no roster needed." };
  }
  return null;
}

export default function NewTeamPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [sport, setSport] = useState("baseball");
  // True once the coach has picked a sport themselves; nothing overrides it.
  const sportPicked = useRef(false);
  const [ageGroup, setAgeGroup] = useState("");
  const [season, setSeason] = useState(() => defaultSeason());
  const [color, setColor] = useState(DEFAULT_TEAM_COLOR);
  const [logoUrl, setLogoUrl] = useState(null);
  const [logoBusy, setLogoBusy] = useState(false);
  const fileRef = useRef(null);
  const cameraRef = useRef(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [created, setCreated] = useState(null);
  const [dupeName, setDupeName] = useState(null);

  // Start on the sport of the page this coach first landed on (recorded at
  // sign-up), instead of always Baseball: a coach who searched for a softball
  // team site and never touched the picker ended up with a baseball team.
  // Only a first guess. It never replaces a sport the coach has tapped, and
  // any failure leaves the form exactly as it was.
  useEffect(() => {
    let live = true;
    (async () => {
      try {
        const supabase = createClient();
        const { data: { user } } = await supabase.auth.getUser();
        if (!user) return;
        const { data } = await supabase.from("profiles").select("signup_landing_path").eq("id", user.id).maybeSingle();
        const guess = sportFromLandingPath(data?.signup_landing_path);
        if (live && guess && !sportPicked.current) setSport(guess);
      } catch {
        /* keep the default */
      }
    })();
    return () => { live = false; };
  }, []);

  async function handleSubmit(e, { allowDuplicate = false } = {}) {
    e?.preventDefault?.();
    setError(null);
    setDupeName(null);
    setLoading(true);

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      setError("Your session expired. Please log in again.");
      setLoading(false);
      return;
    }

    const baseSlug = slugify(name);
    if (!baseSlug) {
      setError("Please enter a team name with letters or numbers.");
      setLoading(false);
      return;
    }

    // Same-name guard: if this coach already has a team with this exact name,
    // confirm before creating a twin. This is the #1 source of accidental
    // duplicate teams — a coach lands back on this form (stale router cache)
    // and refills it, thinking the first save didn't take. Non-fatal on a read
    // error: fall through and let creation proceed.
    if (!allowDuplicate) {
      const { data: myTeams } = await supabase
        .from("teams")
        .select("name")
        .eq("coach_id", user.id);
      const wanted = name.trim().toLowerCase();
      const twin = (myTeams || []).find(
        (t) => (t.name || "").trim().toLowerCase() === wanted
      );
      if (twin) {
        setDupeName(twin.name);
        setLoading(false);
        return;
      }
    }

    const passcode = generatePasscode();

    // Try base slug, then add suffixes if taken
    let team = null;
    let lastError = null;
    for (let attempt = 0; attempt < 4; attempt++) {
      const slug =
        attempt === 0
          ? baseSlug
          : `${baseSlug}-${Math.floor(1000 + Math.random() * 9000)}`;
      const { data, error: insertError } = await supabase
        .from("teams")
        .insert({ coach_id: user.id, name: name.trim(), sport, age_group: ageGroup.trim() || null, season, slug, passcode, primary_color: color })
        .select()
        .single();
      if (!insertError) {
        team = data;
        break;
      }
      lastError = insertError;
      if (insertError.code !== "23505") break; // not a duplicate-slug error
    }

    setLoading(false);

    if (!team) {
      setError(lastError?.message || "Something went wrong creating your team.");
      return;
    }

    await stampStepOne(supabase, user.id);
    // Refresh server components + the router cache so a Back navigation (or the
    // dashboard) shows the new team instead of the stale "create a team" screen
    // — that cache staleness is what made coaches think the save didn't take.
    router.refresh();
    setCreated(team);
  }

  async function handleLogo(file) {
    if (!file || !created) return;
    setLogoBusy(true);
    setError(null);
    try {
      const supabase = createClient();
      // Store the private-bucket path; show the signed URL for preview.
      const { path, displayUrl } = await uploadTeamImage(supabase, `${created.id}/logo`, file);
      await supabase.from("teams").update({ logo_url: path }).eq("id", created.id);
      setLogoUrl(displayUrl);
    } catch (err) {
      setError(err.message);
    }
    setLogoBusy(false);
  }

  if (created) {
    const link = `my-teamsports.com/team/${created.slug}`;
    const firstTool = firstToolFor(created);
    return (
      <div className="max-w-xl mx-auto text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h1 className="text-3xl md:text-4xl font-bold mb-2">YOUR TEAM IS LIVE!</h1>
        {/* Coaches who spotted a typo here used to create the team a second
            time to fix it. Show the name and say where it can be changed. */}
        <p className="text-slate-400">
          <span className="text-white font-semibold break-words">{created.name}</span>
          <span className="mx-2 text-slate-600">·</span>
          <Link href={`/dashboard/teams/${created.id}/settings`} className="text-[var(--color-accent-blue)] hover:underline whitespace-nowrap">
            Fix the name or details
          </Link>
        </p>
        {firstTool ? (
          <div className="mt-6 mb-10">
            <Link
              href={firstTool.href}
              className="block w-full bg-[var(--color-accent-green)] text-white font-[family-name:var(--font-oswald)] text-lg font-semibold tracking-wide py-4 rounded-xl hover:bg-green-500 transition-all"
            >
              {firstTool.label}
            </Link>
            <p className="text-sm text-slate-400 mt-3">{firstTool.blurb}</p>
          </div>
        ) : null}
        <p className="text-slate-400 mb-8">
          {`Text this link and passcode to ${audienceFor(ageGroup).yours}. They open it in any browser — no app, no accounts.`}
        </p>
        <div className="bg-white/[0.04] border border-green-500/25 rounded-2xl p-8 mb-8 space-y-5">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Team Link</p>
            <p className="text-lg text-[var(--color-accent-blue)] font-semibold break-all">{link}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-500 mb-1">Passcode</p>
            <p className="text-3xl font-mono font-bold tracking-[0.3em] text-white">{created.passcode}</p>
          </div>
          <button
            onClick={() => {
              navigator.clipboard.writeText(`Join our team site! ${"https://" + link} — Passcode: ${created.passcode}`);
              pingCounter("invite_copied");
            }}
            className="text-sm font-medium text-slate-400 hover:text-white border border-white/10 px-5 py-2.5 rounded-lg transition-colors"
          >
            📋 Copy invite message
          </button>
        </div>
        <div className="mb-8">
          {logoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={logoUrl} alt="Team logo" className="w-20 h-20 rounded-xl object-cover border border-white/10 mx-auto mb-3" />
          )}
          <input ref={fileRef} type="file" accept="image/*" onChange={(e) => handleLogo(e.target.files?.[0])} className="hidden" />
          <input ref={cameraRef} type="file" accept="image/*" capture="environment" onChange={(e) => handleLogo(e.target.files?.[0])} className="hidden" />
          <div className="flex flex-wrap justify-center gap-3">
            <button type="button" onClick={() => cameraRef.current?.click()} disabled={logoBusy}
              className="text-sm font-medium text-slate-400 hover:text-white border border-white/10 px-5 py-2.5 rounded-lg transition-colors disabled:opacity-50">
              📷 Take Photo
            </button>
            <button type="button" onClick={() => fileRef.current?.click()} disabled={logoBusy}
              className="text-sm font-medium text-slate-400 hover:text-white border border-white/10 px-5 py-2.5 rounded-lg transition-colors disabled:opacity-50">
              {logoBusy ? "Uploading..." : logoUrl ? "Change logo" : "🛡️ Add a team logo (optional)"}
            </button>
          </div>
          {error && <p className="text-red-400 text-xs mt-2">{error}</p>}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href={`/team/${created.slug}`}
            onClick={() => pingCounter("team_site_viewed")}
            className="bg-[var(--color-accent-blue)] text-white font-[family-name:var(--font-oswald)] font-semibold tracking-wide px-7 py-3.5 rounded-xl hover:bg-blue-600 transition-all"
          >
            VIEW TEAM SITE
          </Link>
          <Link
            href="/dashboard"
            className="border border-white/10 text-slate-300 font-[family-name:var(--font-oswald)] font-semibold tracking-wide px-7 py-3.5 rounded-xl hover:bg-white/5 transition-all"
          >
            GO TO DASHBOARD
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold mb-2 text-center">CREATE YOUR TEAM</h1>
      <p className="text-slate-400 text-center mb-10">Pick your sport, name your team — you&apos;ll get a shareable link and passcode instantly.</p>

      <form onSubmit={handleSubmit} className="bg-white/[0.03] border border-white/[0.06] rounded-2xl p-8 space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-400 mb-3">Sport</label>
          {/* 3 across under 640 px: four cells left "Flag Football" and "Volleyball" spilling out at 320-375 px. */}
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {SPORTS.map((s) => (
              <button
                key={s.value}
                type="button"
                onClick={() => { sportPicked.current = true; setSport(s.value); }}
                aria-pressed={sport === s.value}
                className={`flex flex-col items-center gap-1 rounded-xl border px-2 py-3 transition-all ${
                  sport === s.value
                    ? "border-[var(--color-accent-blue)] bg-blue-500/10"
                    : "border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.06]"
                }`}
              >
                <span className="text-2xl">{s.emoji}</span>
                <span className="text-xs leading-tight text-center text-slate-300 break-words">{s.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5">Team Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setDupeName(null); }}
            required
            maxLength={60}
            placeholder="Riverside Raptors 12U"
            className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-[var(--color-accent-blue)] transition-colors"
          />
          {name && (
            <p className="text-xs text-slate-500 mt-1.5">
              Your link: my-teamsports.com/team/<span className="text-[var(--color-accent-blue)]">{slugify(name) || "..."}</span>
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5">
            Age group or grade <span className="text-slate-600 font-normal">(optional)</span>
          </label>
          <input
            type="text"
            value={ageGroup}
            onChange={(e) => setAgeGroup(e.target.value)}
            maxLength={40}
            placeholder="10U, 3rd Grade, JV, Adult"
            className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-[var(--color-accent-blue)] transition-colors"
          />
          {/* The box read "Age Group / Division" and coaches typed a league, a
              school or the team name into it (8 of 43 by December 2026). */}
          <p className="text-xs text-slate-500 mt-1.5">How old your players are. Not your league or school name.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-1.5">Season</label>
          <input
            type="text"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            maxLength={40}
            placeholder="Fall 2026, Winter 26-27..."
            className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-[var(--color-accent-blue)] transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-400 mb-3">Team Color</label>
          <ColorPicker value={color} onChange={setColor} />
        </div>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        {dupeName && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
            <p className="text-sm text-amber-200 mb-3">
              You already have a team named <strong>{dupeName}</strong> and it&apos;s
              live. Create another one anyway?
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={(e) => handleSubmit(e, { allowDuplicate: true })}
                disabled={loading}
                className="bg-[var(--color-accent-green)] text-white font-medium px-5 py-2.5 rounded-lg hover:bg-green-500 transition-colors disabled:opacity-50"
              >
                {loading ? "Creating..." : "Yes, create another"}
              </button>
              <button
                type="button"
                onClick={() => setDupeName(null)}
                disabled={loading}
                className="border border-white/10 text-slate-300 font-medium px-5 py-2.5 rounded-lg hover:bg-white/5 transition-colors disabled:opacity-50"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[var(--color-accent-green)] text-white font-[family-name:var(--font-oswald)] text-lg font-semibold tracking-wide py-4 rounded-xl hover:bg-green-500 transition-all disabled:opacity-50"
        >
          {loading ? "Creating..." : "CREATE TEAM"}
        </button>
      </form>
    </div>
  );
}
