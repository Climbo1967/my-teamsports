import Link from "next/link";
import { SiteNav, SiteFooter, PageHero } from "@/components/marketing";
import { OG_IMAGES } from "@/lib/seo";
import DoneNotice from "./DoneNotice";

// Public page: how a coach deletes a My-Team Sports account and its data, on
// the website or in the Android app (which opens the website). The app's
// store listing links here, so it names the app and puts the steps first.
// Keep it in step with /api/account/delete and the Privacy page.

const SUPPORT = "support@2bcreations.com";

export const metadata = {
  title: "Delete Your Account",
  description:
    "How to delete a My-Team Sports coach account and its data, on the website or in the My-Team Sports app: the steps, what is deleted, and what is kept.",
  alternates: { canonical: "/delete-account" },
  openGraph: {
    title: "Delete Your Account | My-Team Sports",
    description: "The steps to delete a My-Team Sports account, what is deleted, and what is kept.",
    url: "https://my-teamsports.com/delete-account",
    images: OG_IMAGES,
  },
};

const STEPS = [
  <>Sign in at <Link href="/login" className="text-[var(--color-accent-blue)] hover:underline">my-teamsports.com/login</Link>, or open the My-Team Sports app.</>,
  <>Open the menu and choose <strong className="text-white">Account</strong>.</>,
  <>Choose <strong className="text-white">Delete my account</strong>, type your email address to confirm, and press <strong className="text-white">Delete my account permanently</strong>.</>,
];

const DELETED = [
  "Your account: your name, email address and sign-in.",
  "Every team you own, with its roster, schedule, scores and stats, plays, announcements, notes, RSVPs, photos and game-film links, and the team site parents use.",
  "The photo and logo files of those teams, including photos parents added.",
  "The email addresses and game-day alert sign-ups parents gave to those teams.",
  "Your AI Assistant Coach chat history and your messages to support.",
  "Your assistant-coach access to other coaches' teams.",
];

const KEPT = [
  "Payment records. If you bought a Season Pass or the AI Assistant Coach, we keep the record of the payment (date, amount, product and team name) for tax and accounting. It no longer points to an account. Stripe, which processes card payments, keeps its own record of the payment.",
  "Messages you posted on another coach's team board stay with that team, with nothing that identifies you.",
  "Copies in routine backups, which are overwritten on their normal schedule.",
  "Counts that identify no one, such as how many teams have used the service.",
];

function Bullets({ items, mark }) {
  return (
    <ul className="space-y-2.5 pl-1">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span className="text-[var(--color-accent-green)] mt-1 shrink-0">{mark}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function DeleteAccountPage() {
  return (
    <div className="min-h-screen">
      <SiteNav />
      <PageHero
        title="DELETE YOUR"
        accent="ACCOUNT."
        subtitle="How a coach deletes a My-Team Sports account and its data, on this website or in the My-Team Sports app for Android."
      />

      <div className="px-6 pb-16">
        <DoneNotice />

        <div className="max-w-[760px] mx-auto space-y-12 text-slate-300 leading-relaxed">
          <section className="bg-gradient-to-br from-blue-500/[0.08] to-green-500/[0.05] border border-blue-500/20 rounded-2xl p-7 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Delete it yourself</h2>
            <ol className="space-y-3">
              {STEPS.map((step, i) => (
                <li key={i} className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-[var(--color-accent-blue)] text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5">The account is deleted right away. This cannot be undone.</p>
            <Link
              href="/dashboard/account"
              className="inline-block mt-5 bg-[var(--color-accent-blue)] text-white font-semibold px-6 py-3 rounded-xl hover:bg-blue-600 transition-all"
            >
              Go to Account
            </Link>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Can&apos;t sign in?</h2>
            <p>
              Email{" "}
              <a href={`mailto:${SUPPORT}?subject=Delete%20my%20account`} className="text-[var(--color-accent-blue)] hover:underline break-all">{SUPPORT}</a>{" "}
              from the email address on the account and ask us to delete it. We check that the request comes from the account&apos;s owner, then delete the account and everything listed below, within 30 days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">What is deleted</h2>
            <Bullets items={DELETED} mark="✓" />
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">What we keep</h2>
            <Bullets items={KEPT} mark="▸" />
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Deleting some data, not the account</h2>
            <p className="mb-4">
              A coach can delete a photo, remove a player, or delete a whole team from the dashboard at any time and keep the account. Deleting a team removes its roster, schedule, posts and photos, including the photo files.
            </p>
            <p>
              Parents and players do not have accounts. To have a child&apos;s name or photo removed, ask the team&apos;s coach or email{" "}
              <a href={`mailto:${SUPPORT}`} className="text-[var(--color-accent-blue)] hover:underline break-all">{SUPPORT}</a>. A parent who gave an email address for team announcements can unsubscribe from any of those emails.
            </p>
          </section>

          <p className="text-sm text-slate-500">
            More in our{" "}
            <Link href="/privacy" className="text-[var(--color-accent-blue)] hover:underline">Privacy Policy</Link>{" "}
            and{" "}
            <Link href="/terms" className="text-[var(--color-accent-blue)] hover:underline">Terms of Service</Link>.
          </p>
        </div>
      </div>

      <SiteFooter />
    </div>
  );
}
