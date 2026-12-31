"use client";

// A basketball half court for the shot chart, basket at the top, drawn to
// scale from src/lib/shotChart.js (feet). It shows either every shot as a mark
// (circle = made, X = missed, the shooter's number beside it) or the 12 zones
// with makes, attempts and percent. With onTap it reports where the court was
// tapped, in feet; with onPick it reports which mark was tapped.

import { useRef } from "react";
import { COURT, ZONES, pctText } from "@/lib/shotChart";

const U = 10; // drawing units per foot
const W = COURT.width * U;
const D = COURT.depth * U;
const HX = COURT.hoopX * U;
const HY = COURT.hoopY * U;
const PAD = 4;

const THEMES = {
  dark: { floor: "#0e1a31", line: "#8fa0bd", faint: "#51607c", made: "#34d399", miss: "#f87171", text: "#e8eef9", sub: "#9fb0cc", pick: "#60a5fa" },
  print: { floor: "#ffffff", line: "#111111", faint: "#8a8f98", made: "#111111", miss: "#111111", text: "#111111", sub: "#444444", pick: "#111111" },
};

const rad = (deg) => (deg * Math.PI) / 180;

// The dotted lines between zones: from where each ray leaves the lane out to the edge of the court.
function dividers() {
  const out = [];
  for (const side of [-1, 1]) {
    for (const deg of [COURT.baselineAngle, COURT.wingAngle]) {
      const c = Math.cos(rad(deg));
      const s = Math.sin(rad(deg));
      const leaveLane = Math.min(COURT.laneHalf / c, (COURT.laneDepth - COURT.hoopY) / s);
      const reachEdge = Math.min(COURT.hoopX / c, (COURT.depth - COURT.hoopY) / s);
      out.push({
        key: `${side}-${deg}`,
        x1: HX + side * leaveLane * c * U, y1: HY + leaveLane * s * U,
        x2: HX + side * reachEdge * c * U, y2: HY + reachEdge * s * U,
      });
    }
  }
  return out;
}
const DIVIDERS = dividers();

export default function ShotCourt({
  shots = [], labelFor = () => "", mode = "marks", zoneTally = null, theme = "dark",
  onTap = null, onPick = null, selectedId = null, pending = null, id = undefined, title = "Shot chart",
  markScale = 1, // bigger marks for the small per-quarter courts on the printed page
}) {
  const ref = useRef(null);
  const c = THEMES[theme] || THEMES.dark;
  const arc = COURT.arc * U;
  const lane = COURT.laneHalf * U;
  const ft = COURT.laneDepth * U;

  function tap(e) {
    if (!onTap || !ref.current) return;
    const ctm = ref.current.getScreenCTM();
    if (!ctm) return;
    const pt = ref.current.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const at = pt.matrixTransform(ctm.inverse());
    const x = at.x / U;
    const y = at.y / U;
    if (x < 0 || x > COURT.width || y < 0 || y > COURT.depth) return;
    onTap(Math.round(x * 10) / 10, Math.round(y * 10) / 10);
  }

  return (
    <svg
      ref={ref} id={id} role="img" aria-label={title}
      viewBox={`${-PAD} ${-PAD} ${W + PAD * 2} ${D + PAD * 2}`}
      onClick={tap}
      style={{ width: "100%", height: "auto", display: "block", touchAction: "manipulation", cursor: onTap ? "crosshair" : "default", userSelect: "none" }}
    >
      {/* the floor and its lines */}
      <rect x="0" y="0" width={W} height={D} fill={c.floor} stroke={c.line} strokeWidth="3" />
      <rect x={HX - lane} y="0" width={lane * 2} height={ft} fill="none" stroke={c.line} strokeWidth="2.5" />
      {/* free-throw circle: solid half toward half court, dashed half inside the lane */}
      <path d={`M ${HX - lane} ${ft} A ${lane} ${lane} 0 0 0 ${HX + lane} ${ft}`} fill="none" stroke={c.line} strokeWidth="2.5" />
      <path d={`M ${HX - lane} ${ft} A ${lane} ${lane} 0 0 1 ${HX + lane} ${ft}`} fill="none" stroke={c.line} strokeWidth="2" strokeDasharray="7 7" />
      {/* three-point line: straight to the level of the basket, then the arc */}
      <path d={`M ${HX - arc} 0 L ${HX - arc} ${HY} A ${arc} ${arc} 0 0 0 ${HX + arc} ${HY} L ${HX + arc} 0`} fill="none" stroke={c.line} strokeWidth="2.5" />
      {/* backboard and rim */}
      <line x1={HX - 30} y1={40} x2={HX + 30} y2={40} stroke={c.line} strokeWidth="4" />
      <circle cx={HX} cy={HY} r="7.5" fill="none" stroke={c.line} strokeWidth="2.5" />
      {/* centre circle at half court */}
      <path d={`M ${HX - 60} ${D} A 60 60 0 0 1 ${HX + 60} ${D}`} fill="none" stroke={c.line} strokeWidth="2.5" />

      {mode === "zones" && (
        <g>
          <circle cx={HX} cy={HY} r={COURT.rim * U} fill="none" stroke={c.faint} strokeWidth="1.6" strokeDasharray="4 5" />
          {DIVIDERS.map((d) => <line key={d.key} x1={d.x1} y1={d.y1} x2={d.x2} y2={d.y2} stroke={c.faint} strokeWidth="1.6" strokeDasharray="4 5" />)}
          {ZONES.map((z) => {
            const t = zoneTally?.get(z.n) || { att: 0, made: 0 };
            const small = z.n === 8 || z.n === 9 || z.n === 1;
            const size = z.n === 1 ? 14 : small ? 15 : 20;
            return (
              <g key={z.n} data-zone={z.n} data-att={t.att} data-made={t.made}>
                <text x={z.at[0] * U} y={z.at[1] * U} textAnchor="middle" fontSize={size} fontWeight="800" fill={t.att ? c.text : c.faint}>{t.made}/{t.att}</text>
                {t.att > 0 && <text x={z.at[0] * U} y={z.at[1] * U + size * 0.95} textAnchor="middle" fontSize={size * 0.72} fontWeight="600" fill={c.sub}>{pctText(t.made, t.att)}</text>}
              </g>
            );
          })}
        </g>
      )}

      {mode === "marks" && shots.map((s) => {
        const x = s.x * U;
        const y = s.y * U;
        const label = labelFor(s);
        const flip = s.x > COURT.width - 5;
        const picked = selectedId === s.id;
        return (
          <g key={s.id} data-shot={s.id} data-made={s.made ? "1" : "0"}>
            {picked && <circle cx={x} cy={y} r="15" fill="none" stroke={c.pick} strokeWidth="2.5" />}
            {s.made
              ? <circle cx={x} cy={y} r={8 * markScale} fill="none" stroke={c.made} strokeWidth={3 * markScale} />
              : (
                <g stroke={c.miss} strokeWidth={3 * markScale} strokeLinecap="round">
                  <line x1={x - 7 * markScale} y1={y - 7 * markScale} x2={x + 7 * markScale} y2={y + 7 * markScale} />
                  <line x1={x - 7 * markScale} y1={y + 7 * markScale} x2={x + 7 * markScale} y2={y - 7 * markScale} />
                </g>
              )}
            {label && <text x={flip ? x - 11 : x + 11} y={y + 5} textAnchor={flip ? "end" : "start"} fontSize="14" fontWeight="700" fill={c.text}>{label}</text>}
            {onPick && (
              <circle
                cx={x} cy={y} r="15" fill="transparent" style={{ cursor: "pointer" }}
                role="button" aria-label={`${s.made ? "Made" : "Missed"} shot${label ? `, number ${label}` : ""}`}
                onClick={(e) => { e.stopPropagation(); onPick(s.id); }}
              />
            )}
          </g>
        );
      })}

      {pending && (
        <g data-pending="1" pointerEvents="none">
          <circle cx={pending.x * U} cy={pending.y * U} r="13" fill="none" stroke={c.pick} strokeWidth="2.5" />
          <circle cx={pending.x * U} cy={pending.y * U} r="4.5" fill={c.pick} />
        </g>
      )}
    </svg>
  );
}
