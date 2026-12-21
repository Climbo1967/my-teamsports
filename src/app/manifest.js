import { APP_MANIFEST_BASE } from "@/lib/appManifest";

export default function manifest() {
  return {
    ...APP_MANIFEST_BASE,
    // `id` keeps this the same app for devices that already installed it (it
    // used to default to the old start page, "/"), so they pick up the new
    // start page. The app opens on /start, which sends a coach to the
    // dashboard or login and a parent to their team (lib/appStart.js).
    id: "/",
    start_url: "/start",
  };
}
