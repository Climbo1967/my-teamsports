"use client";

// The two views under the Depth Chart tab: who backs up whom (the depth
// chart) and who plays when (the rotation plan).
import Link from "next/link";

const VIEWS = [
  { key: "chart", label: "Depth chart", path: "" },
  { key: "rotation", label: "Rotation plan", path: "/rotation" },
];

export default function DepthNav({ teamId, current }) {
  const base = `/dashboard/teams/${teamId}/depth-chart`;
  return (
    <div className="flex flex-wrap gap-2 mb-5" id="depth-nav" role="navigation" aria-label="Depth chart views">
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
