"use client";

import { useState } from "react";

// The delete-account control. Closed by default; opening it shows what goes,
// and the button stays off until the coach has typed the account's email.
// The server checks the same thing again (/api/account/delete).
export default function DeleteAccount({ email, teams }) {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);

  const matches = typed.trim().toLowerCase() === String(email || "").trim().toLowerCase();

  async function remove(e) {
    e.preventDefault();
    if (!matches || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/account/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ confirmEmail: typed.trim() }),
      });
      // A platform timeout answers with an HTML page, not JSON.
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Your account was not deleted. Try again.");
      // A full page load, so nothing of the old session stays on screen.
      window.location.assign("/delete-account?done=1");
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  if (!open) {
    return (
      <div>
        <p className="text-sm text-slate-400 mb-4">
          Permanently removes your account and every team you own. This cannot be undone.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="font-semibold text-sm px-4 py-2.5 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-all"
        >
          Delete my account...
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={remove}>
      <p className="text-sm text-slate-300 mb-3">This permanently deletes, right now:</p>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-400 mb-4">
        <li>Your account: your name, email address and sign-in.</li>
        {teams.length > 0 ? (
          <li>
            {teams.length === 1 ? "Your team" : `Your ${teams.length} teams`}, with roster, schedule, stats, plays, posts, photos and the team site parents use:
            <ul className="mt-1.5 space-y-1">
              {teams.map((t) => (
                <li key={t.id} className="text-slate-300 break-words">
                  {t.name}
                  <span className="text-slate-500">
                    {" "}({t.players} {t.players === 1 ? "player" : "players"}
                    {t.otherCoaches > 0 ? `, ${t.otherCoaches} other ${t.otherCoaches === 1 ? "coach loses" : "coaches lose"} access` : ""})
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ) : (
          <li>You have no teams of your own, so only the account goes.</li>
        )}
        <li>Your AI Assistant Coach chat history, your support messages, and any assistant-coach access you have to other teams.</li>
        {teams.length > 0 ? <li>Any Season Pass or AI Assistant Coach on {teams.length === 1 ? "this team ends with it" : "these teams ends with them"}.</li> : null}
      </ul>
      <p className="text-sm text-slate-400 mb-4">
        We keep the record of any payment (date, amount, product and team name) for tax and accounting. It no longer points to an account.
      </p>

      <label htmlFor="delete-confirm-email" className="block text-sm font-medium text-slate-300 mb-1.5">
        Type <span className="font-semibold text-white break-all">{email}</span> to confirm
      </label>
      <input
        id="delete-confirm-email"
        type="email"
        value={typed}
        onChange={(e) => setTyped(e.target.value)}
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
        className="w-full bg-white/[0.05] border border-white/[0.1] rounded-lg px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-red-400 transition-colors"
      />
      {error ? <p className="text-red-400 text-sm mt-3">{error}</p> : null}
      <div className="flex flex-wrap gap-3 mt-4">
        <button
          type="submit"
          disabled={!matches || busy}
          className="font-semibold text-sm px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {busy ? "Deleting..." : "Delete my account permanently"}
        </button>
        <button
          type="button"
          onClick={() => { setOpen(false); setTyped(""); setError(null); }}
          disabled={busy}
          className="font-semibold text-sm px-4 py-2.5 rounded-lg border border-white/10 text-slate-300 hover:bg-white/5 transition-all disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
