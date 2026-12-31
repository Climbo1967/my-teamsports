"use client";

// The two views under the Scorekeeper tab for a basketball team: the live
// score and the shot chart. Other sports only have the live score, so they
// never see this.
import Link from "next/link";

const VIEWS = [
  { key: "score", label: "Live score", path: "" },
  { key: "shots", label: "Shot chart", path: "/shot-chart" },
];

export default function ScoreNav({ teamId, current }) {
  const base = `/dashboard/teams/${teamId}/scorekeeper`;
  return (
    <div className="flex flex-wrap gap-2 mb-5" id="score-nav" role="navigation" aria-label="Scorekeeper views">
      {VIEWS.map((v) => (
        <Link
          key={v.key} href={`${base}${v.path}`} aria-current={current === v.key ? "page" : undefined}
          className={`text-sm font-semibold px-4 py-2 rounded-full border no-underline transition-colors ${
            current === v.key
              ? "bg-[var(--color-accent-blue)] border-[var(--color-accent-blue)] text-white"
              : "bg-white/[0.04] border-white/10 text-slate-300 hover:border-white/25"
          }`}
        >
          {v.label}
        </Link>
      ))}
    </div>
  );
}
