"use client";

import { useSyncExternalStore } from "react";

// Shown only to a coach who has just deleted their account (the Account page
// sends them here with ?done=1). Read in the browser so the page itself stays
// a plain static page.
const subscribe = () => () => {};
const isDone = () => new URLSearchParams(window.location.search).get("done") === "1";

export default function DoneNotice() {
  const done = useSyncExternalStore(subscribe, isDone, () => false);
  if (!done) return null;
  return (
    <div role="status" className="max-w-[760px] mx-auto mb-10 bg-green-500/10 border border-green-500/30 rounded-2xl p-6">
      <h2 className="text-xl font-bold text-white mb-1">Your account has been deleted.</h2>
      <p className="text-slate-300">
        Your teams and their pages are gone, and you have been signed out. Thank you for trying My-Team Sports.
      </p>
    </div>
  );
}
