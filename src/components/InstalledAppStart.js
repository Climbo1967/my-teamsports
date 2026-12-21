"use client";

// Home-screen apps installed before 2026-12-21 still open on the homepage
// (an iPhone keeps the start page it was installed with). When the homepage
// is the first thing an installed app loads, send it on to /start, which
// picks the right place (lib/appStart.js). A normal browser visit, and a
// later tap on the logo inside the app, are left alone.
import { useEffect } from "react";

const FLAG = "mts_app_started";

export default function InstalledAppStart() {
  useEffect(() => {
    try {
      const installed =
        window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
      if (!installed) return;
      // Only when this page is the document the app launched with.
      const nav = performance.getEntriesByType("navigation")[0];
      const launchedHere = nav ? new URL(nav.name).pathname === "/" : true;
      if (!launchedHere) return;
      if (window.sessionStorage.getItem(FLAG)) return;
      window.sessionStorage.setItem(FLAG, "1");
      window.location.replace("/start");
    } catch {
      // Storage or matchMedia blocked: stay on the homepage.
    }
  }, []);
  return null;
}
