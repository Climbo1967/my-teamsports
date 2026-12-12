"use client";

import { useEffect, useRef, useState } from "react";

// Quick navigation for the admin page (owner directive, 2026-12-12): one item
// per section of the long page, each jumping to its section.
//
// - Wide windows (1024px and up): a column pinned to the left edge, where the
//   owner's other apps have theirs (moved from the right the day it shipped,
//   at his request). The page content makes room for it (see the padding on
//   AdminDirectory's wrapper).
// - Narrower (phones, small tablets): a "Sections" button in the bottom-right
//   corner that opens the same list.
//
// sections: [{ id, label, icon, to, open?, badge?, badgeLabel? }]. `to` is the
//   id of the element to scroll to; `open` is the saved flag of a collapsed
//   list to open first; `badge` is a small orange count (open support tickets,
//   outreach drafts waiting) and `badgeLabel` the word a screen reader hears
//   after it.
// onGo(section): does the jump (AdminDirectory's goTo, shared with the tiles).

// A section is "current" once its top has passed this line (px from the top
// of the window): just under where a jump lands (scroll-mt-24 = 96px).
const SPY_LINE = 140;

function sectionAtTop(sections) {
  let current = sections[0]?.id || null;
  for (const s of sections) {
    const el = document.getElementById(s.to);
    if (el && el.getBoundingClientRect().top <= SPY_LINE) current = s.id;
  }
  return current;
}

function Items({ sections, active, onPick }) {
  return (
    <ul className="space-y-1">
      {sections.map((s) => {
        const on = s.id === active;
        return (
          <li key={s.id}>
            <button
              type="button"
              onClick={() => onPick(s)}
              aria-current={on ? "true" : undefined}
              className={`w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] leading-tight transition-colors ${
                on
                  ? "bg-[var(--color-accent-blue)] text-white font-semibold"
                  : "text-slate-300 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <span aria-hidden="true" className="shrink-0 w-5 text-center">{s.icon}</span>
              <span className="min-w-0 flex-1">{s.label}</span>
              {s.badge ? (
                <span className="shrink-0 rounded-full bg-orange-500 text-white text-[11px] font-bold px-1.5 py-0.5 leading-none">
                  {s.badge}
                  <span className="sr-only"> {s.badgeLabel || "waiting"}</span>
                </span>
              ) : null}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

export default function AdminSectionNav({ sections, onGo }) {
  const [active, setActive] = useState(sections[0]?.id || null);
  const [open, setOpen] = useState(false); // the small-screen list
  // After a click the page scrolls by itself; until that settles, the clicked
  // item stays lit instead of flickering through the sections on the way.
  const holdUntil = useRef(0);
  const sectionsRef = useRef(sections);
  useEffect(() => { sectionsRef.current = sections; }, [sections]);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (Date.now() < holdUntil.current) return;
      setActive(sectionAtTop(sectionsRef.current));
    };
    const onScroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  // Escape closes the small-screen list.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function pick(section) {
    holdUntil.current = Date.now() + 1200;
    setActive(section.id);
    setOpen(false);
    onGo(section);
  }

  const badgeTotal = sections.reduce((n, s) => n + (Number(s.badge) || 0), 0);

  return (
    <>
      {/* Wide windows: the column on the left. */}
      <nav
        aria-label="Admin sections"
        data-admin-nav="column"
        className="hidden lg:block fixed left-3 top-24 z-30 w-40 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-white/[0.08] bg-[var(--color-navy-mid)] p-2 shadow-xl shadow-black/30"
      >
        <p className="px-2.5 pt-1 pb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">Sections</p>
        <Items sections={sections} active={active} onPick={pick} />
      </nav>

      {/* Phones and small tablets: a button that opens the same list. */}
      <div className="lg:hidden" data-admin-nav="button">
        {open && (
          <button
            type="button"
            aria-label="Close sections"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 cursor-default"
          />
        )}
        {open && (
          <nav
            id="admin-sections-list"
            aria-label="Admin sections"
            className="fixed right-3 bottom-[4.5rem] z-50 w-52 max-w-[calc(100vw-1.5rem)] max-h-[calc(100vh-6rem)] overflow-y-auto rounded-2xl border border-white/[0.08] bg-[var(--color-navy-mid)] p-2 shadow-xl shadow-black/40"
          >
            <p className="px-2.5 pt-1 pb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-500">Sections</p>
            <Items sections={sections} active={active} onPick={pick} />
          </nav>
        )}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="admin-sections-list"
          className="fixed right-3 bottom-4 z-50 flex items-center gap-2 rounded-full border border-white/10 bg-[var(--color-accent-blue)] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/40"
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
          Sections
          {badgeTotal > 0 && !open ? (
            <span className="rounded-full bg-orange-500 text-white text-[11px] font-bold px-1.5 py-0.5 leading-none">
              {badgeTotal}
              <span className="sr-only"> waiting for you</span>
            </span>
          ) : null}
        </button>
      </div>
    </>
  );
}
