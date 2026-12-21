"use client";

// Remembers that a coach uses this device, so the installed app opens on the
// coach login (not a team site) after a coach has signed out. It holds no
// identity: just "1" for a year. Read by lib/appStart.js.
import { useEffect } from "react";
import { COACH_DEVICE_COOKIE } from "@/lib/appStart";

export default function CoachDeviceMark() {
  useEffect(() => {
    try {
      const secure = window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${COACH_DEVICE_COOKIE}=1; Max-Age=31536000; Path=/; SameSite=Lax${secure}`;
    } catch {
      // Cookies blocked: the app falls back to its other rules.
    }
  }, []);
  return null;
}
