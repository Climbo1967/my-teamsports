// The install manifest a team site links (page.js generateMetadata), so a
// parent who adds their team's site to the home screen gets an app that opens
// on that team, not on the homepage. iPhones need the home-screen app for game
// alerts, and an iPhone keeps the start page it was installed with.
//
// It names no team: the app is "My-Team Sports" for everyone, and the address
// is the one the parent is already on. No database read.
import { APP_MANIFEST_BASE } from "@/lib/appManifest";
import { cleanTeamSlug, isTeamSlug } from "@/lib/teamSlug";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const clean = cleanTeamSlug(slug);
  if (!isTeamSlug(clean)) return new Response("Not found", { status: 404 });
  const start = `/team/${clean}`;
  return new Response(JSON.stringify({ ...APP_MANIFEST_BASE, id: start, start_url: start }), {
    headers: {
      "content-type": "application/manifest+json; charset=utf-8",
      "cache-control": "public, max-age=3600",
      "x-robots-tag": "noindex",
    },
  });
}
