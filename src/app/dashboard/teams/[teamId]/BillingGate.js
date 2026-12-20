"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { fmtUsd, passOffer, priceFor } from "@/lib/pricing";
import { useAudience } from "@/components/Audience";

/**
 * Pay gate for locked teams. Lock model: coach dashboard only —
 * the public team site never locks. The billing tab stays reachable
 * so the coach can actually pay.
 *
 * Two wordings. `trialOnly` is a team that has never had a Season Pass: its
 * free trial ended, so nothing "expired" and there is nothing to "renew".
 * That card states the offer itself (price, what it covers, and the price
 * change on January 1 when there is one) instead of leaving it a click away.
 * A team that did pay and lapsed keeps the expired / renew wording.
 */
export default function BillingGate({ teamId, expired, trialOnly = false, children }) {
  const pathname = usePathname();
  const who = useAudience();
  // Billing stays open so the coach can pay; Support stays open so a locked
  // coach can reach Ron about it (it used to be blurred with everything else).
  const base = `/dashboard/teams/${teamId}`;
  const reachable = pathname.startsWith(`${base}/billing`) || pathname.startsWith(`${base}/support`);

  if (!expired || reachable) return children;

  // Same rule the Billing page and the checkout route use (UTC, so the
  // server render and the browser agree).
  const offer = passOffer();
  const price = priceFor("season", offer.priceYear);
  const nextPrice = priceFor("season", offer.priceYear + 1);
  const covers = offer.lateYear
    ? `covers the rest of ${offer.priceYear} and all of ${offer.passYear}`
    : `covers you through Dec 31, ${offer.passYear}`;

  return (
    // Both layers share one grid cell, so the gate is as tall as whichever is
    // taller. (The card used to be absolutely positioned and ran past the
    // bottom of a short page on a phone.)
    <div className="grid grid-cols-1">
      <div className="col-start-1 row-start-1 min-w-0 pointer-events-none select-none blur-sm opacity-40" aria-hidden="true">
        {children}
      </div>
      <div className="relative col-start-1 row-start-1 min-w-0 flex items-start justify-center pt-10 pb-2">
        <div className="bg-[var(--color-navy-mid,#101d33)] border border-white/[0.12] rounded-2xl p-6 sm:p-8 max-w-md text-center shadow-2xl">
          <div className="text-4xl mb-3">🔒</div>
          {trialOnly ? (
            <>
              <h2 className="text-xl font-bold mb-2">YOUR FREE TRIAL HAS ENDED</h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-3">
                Your team site is still live for {who.many} — nothing was taken down. The Season
                Pass unlocks your coaching tools: roster, schedule, scoring, playbook, and alerts.
              </p>
              <p className="text-sm text-slate-200 leading-relaxed mb-5">
                <span className="font-semibold text-white">{fmtUsd(price)}</span> {covers}. One
                payment, not a subscription.
                {nextPrice > price && <> The price is {fmtUsd(nextPrice)} from January 1.</>}
              </p>
              <Link
                href={`${base}/billing`}
                className="inline-block bg-[var(--color-accent-blue)] text-white font-[family-name:var(--font-oswald)] text-lg font-semibold tracking-wide px-6 sm:px-8 py-3 rounded-xl hover:bg-blue-600 transition-all"
              >
                GET THE SEASON PASS — {fmtUsd(price)} →
              </Link>
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold mb-2">SEASON PASS EXPIRED</h2>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">
                Your team site is still live for {who.many} — nothing was taken down. Renew the Season
                Pass to unlock coaching tools: roster, schedule, scoring, playbook, and alerts.
              </p>
              <Link
                href={`${base}/billing`}
                className="inline-block bg-[var(--color-accent-blue)] text-white font-[family-name:var(--font-oswald)] text-lg font-semibold tracking-wide px-6 sm:px-8 py-3 rounded-xl hover:bg-blue-600 transition-all"
              >
                RENEW SEASON PASS →
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
