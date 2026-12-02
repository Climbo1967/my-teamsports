import { NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";

// Session refresh for server-rendered pages (bug sweep 2026-10-03, #21).
//
// Server components can read cookies but not write them, so when a coach's
// access token expired, every dashboard page refreshed it and then threw the
// new cookies away; the next page refreshed again. One signed-in session did
// 2,041 refreshes in a day. This runs before those pages, refreshes once, and
// writes the new cookies to both the forwarded request and the response.
// (Next 16 calls this file "proxy"; it is what used to be middleware.)
//
// Only for requests that carry a Supabase auth cookie: parents on /team/<slug>
// and logged-out visitors never pay for it.

const AUTH_COOKIE = /^sb-.*-auth-token/;

// A logged-out visit to a dashboard page is almost always a link in one of our
// emails ("add your next game", Support). Send it to the login page and carry
// the destination along, so the coach lands on that page after logging in
// instead of on the dashboard home. Plain /dashboard needs no destination.
//
// Campaign tags on that address ride along too. The Play Store app opens
// /dashboard?utm_source=play_store, and the attribution script in the root
// layout only reads the address of the first page it runs on, which after
// this redirect is the login page. Without this a coach who signs up from the
// app is not counted as a Play sign-up.
const ATTR_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "src"];

function loginRedirect(request) {
  const { pathname, search, searchParams } = request.nextUrl;
  const url = request.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  if (pathname !== "/dashboard") url.searchParams.set("next", pathname + search);
  for (const key of ATTR_PARAMS) {
    const value = searchParams.get(key);
    if (value) url.searchParams.set(key, value.slice(0, 200));
  }
  return NextResponse.redirect(url);
}

export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const dashboardPage =
    request.method === "GET" && (pathname === "/dashboard" || pathname.startsWith("/dashboard/"));

  const hasSession = request.cookies.getAll().some((c) => AUTH_COOKIE.test(c.name));
  if (!hasSession) return dashboardPage ? loginRedirect(request) : NextResponse.next();

  let response = NextResponse.next({ request });
  try {
    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            // The page about to render reads from the request; the browser
            // reads from the response. Both get the refreshed cookies.
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
            response = NextResponse.next({ request });
            cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
          },
        },
      }
    );
    // Reads the session from the cookie and refreshes it only when the
    // access token has expired, which is what triggers setAll above. The
    // result is not used or trusted here: each page still runs its own
    // getUser(), so this costs nothing extra while the token is valid.
    const { data, error } = await supabase.auth.getSession();
    // A cookie that holds no session at all (signed out elsewhere, or junk):
    // same treatment as no cookie. A refresh that failed is left to the page.
    if (dashboardPage && !error && !data?.session) {
      const redirect = loginRedirect(request);
      response.cookies.getAll().forEach((c) => redirect.cookies.set(c));
      return redirect;
    }
  } catch {
    // Never block a page over a refresh problem (missing env, Supabase down,
    // malformed cookie); the page's own auth check still decides what the
    // coach sees.
  }
  return response;
}

export const config = {
  matcher: ["/dashboard/:path*", "/team/:path*"],
};
