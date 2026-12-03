"use client";

import { useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

// Best-effort counter bump. Write-only for the public — counts can only be read
// back on the admin page. Never throws, never blocks. Keys must be in the
// allowlist inside the bump_counter RPC (see migrations/…_counters_share_clicks.sql).
export function pingCounter(key) {
  try {
    const supabase = createClient();
    supabase.rpc("bump_counter", { p_key: key }).then(
      () => {},
      () => {}
    );
  } catch {
    // Counting must never break the page.
  }
}

// Invisible page-view pinger. Fires once on mount.
// teamSlug (team pages only): also writes one row to the per-team view log
// (team and time, nothing about the viewer) so the admin page can show which
// teams parents are opening and when.
export default function ViewPing({ pageKey, teamSlug = null }) {
  const fired = useRef(false);

  useEffect(() => {
    if (fired.current) return;
    fired.current = true;
    pingCounter(pageKey);
    if (teamSlug) {
      try {
        createClient().rpc("log_team_view", { p_slug: teamSlug }).then(
          () => {},
          () => {}
        );
      } catch {
        // Counting must never break the page.
      }
    }
  }, [pageKey, teamSlug]);

  return null;
}
