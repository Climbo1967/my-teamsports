import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteNav, SiteFooter, CTASection } from "@/components/marketing";
import { getAllPosts, getPost } from "@/lib/posts";
import { pricingCopy } from "@/lib/pricingCopy";
import fs from "node:fs";
import path from "node:path";
import { OG_IMAGES, TWITTER_IMAGES } from "@/lib/seo";
import pdfPages from "@/lib/pdfPages.json";
import { sheetPitch } from "@/lib/sheetPitch";

const SITE_URL = "https://my-teamsports.com";

// Printable posts get an auto-detected preview image: /downloads/previews/<pdf-basename>.png.
// Generated from page 1 of the PDF. If the PNG is missing, the post simply renders without one.
function previewFor(post) {
  const dl = (post.body || []).find((b) => b && b.download && b.download.href);
  if (!dl) return null;
  const pdfHref = dl.download.href;
  const base = path.basename(pdfHref, ".pdf");
  const rel = `/downloads/previews/${base}.png`;
  try {
    const abs = path.join(process.cwd(), "public", rel);
    if (!fs.existsSync(abs)) return null;
    const head = Buffer.alloc(24);
    const fd = fs.openSync(abs, "r");
    fs.readSync(fd, head, 0, 24, 0);
    fs.closeSync(fd);
    const width = head.readUInt32BE(16);
    const height = head.readUInt32BE(20);
    const plain = post.title.replace(/\s*\([^)]*\)\s*$/, "");
    return {
      src: rel,
      pdfHref,
      width,
      height,
      alt: `${plain} — preview of the free printable PDF from My-Team Sports`,
    };
  } catch {
    return null;
  }
}

// CTASection shows the season price (lib/pricing.js); re-render hourly so it
// rolls over on January 1.
export const revalidate = 3600;

export function generateStaticParams() {
  const posts = getAllPosts();
  // Every PDF a post offers must be listed in lib/pdfPages.json (next.config
  // reads it to point search engines from the PDF to its post). Fail the build
  // here so a new sheet is never shipped without it.
  for (const p of posts) {
    for (const b of p.body || []) {
      const file = b?.download?.href?.startsWith("/downloads/") ? path.basename(b.download.href) : null;
      if (file && !pdfPages[file]) throw new Error(`Add "${file}" to src/lib/pdfPages.json (post: ${p.slug})`);
    }
  }
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post Not Found" };
  const preview = previewFor(post);
  // Posts without a printable preview fall back to the site card; before, the
  // root image was lost in the metadata merge and the card had no picture.
  const ogImages = preview
    ? [{ url: `${SITE_URL}${preview.src}`, width: preview.width, height: preview.height, alt: preview.alt }]
    : OG_IMAGES;
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: `${post.title} | My-Team Sports`,
      description: post.description,
      url: `${SITE_URL}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated || post.date,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: preview ? [`${SITE_URL}${preview.src}`] : TWITTER_IMAGES,
    },
  };
}

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

// The sign-up line directly under the Download button (wording: lib/sheetPitch.js).
// A coach who came for the sheet never scrolls to the box at the end of the
// article, so the offer has to be where the download is. src=blog-sheet lets a
// sign-up from this line be told apart from one from the bottom box (src=blog).
function SheetPitch({ post }) {
  if (!post) return <div className="mb-8" />;
  const pitch = sheetPitch(post.slug, post.tag);
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-3 mb-8 px-5 py-4 rounded-2xl border border-white/10 bg-white/[0.03]">
      <p className="flex-1 min-w-[220px] m-0 text-base leading-snug text-slate-300">
        <strong className="text-white">{pitch.lead}</strong> {pitch.text}
        <span className="block mt-1 text-xs text-slate-500">
          Free for 30 days &middot; No credit card to start &middot; Parents never pay &middot;{" "}
          <Link href="/#how" className="font-semibold text-green-400 underline underline-offset-2 hover:text-green-300">See how it works</Link>
        </span>
      </p>
      <Link
        href="/signup?src=blog-sheet"
        className="shrink-0 no-underline text-sm font-semibold text-white px-5 py-2.5 rounded-xl border border-green-500/50 hover:bg-green-500/10 transition-colors"
      >
        Start your team free
      </Link>
    </div>
  );
}

function Block({ block, post }) {
  if (block.h2) return <h2 className="text-2xl md:text-3xl font-bold text-white mt-10 mb-4">{block.h2}</h2>;
  if (block.h3) return <h3 className="text-xl font-bold text-white mt-8 mb-3">{block.h3}</h3>;
  if (block.p) return <p className="mb-5">{block.p}</p>;
  if (block.ul)
    return (
      <ul className="list-disc pl-6 mb-6 space-y-2 marker:text-[var(--color-accent-blue)]">
        {block.ul.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ul>
    );
  if (block.ol)
    return (
      <ol className="list-decimal pl-6 mb-6 space-y-2 marker:text-[var(--color-accent-blue)] marker:font-semibold">
        {block.ol.map((it, i) => (
          <li key={i}>{it}</li>
        ))}
      </ol>
    );
  if (block.download)
    return (
      <>
        <a
          href={block.download.href}
          download
          className="flex flex-wrap items-center gap-4 mt-8 p-5 rounded-2xl no-underline bg-gradient-to-br from-green-500/[0.08] to-blue-500/[0.06] border border-green-500/20 transition-all hover:border-green-500/40"
        >
          <div className="flex-1 min-w-[200px]">
            <div className="text-lg font-bold text-white">{block.download.label}</div>
            {block.download.note ? (
              <div className="mt-0.5 text-sm text-slate-400">{block.download.note}</div>
            ) : null}
          </div>
          <span className="bg-[var(--color-accent-green)] text-white text-sm font-semibold px-6 py-3 rounded-xl">
            Download PDF
          </span>
        </a>
        <SheetPitch post={post} />
      </>
    );
  if (block.table)
    return (
      <div className="my-6 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-white/[0.04] text-slate-200">
            <tr>
              {block.table.headers.map((h, i) => (
                <th key={i} className="px-4 py-3 font-semibold whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row, ri) => (
              <tr key={ri} className="border-t border-white/5">
                {row.map((cell, ci) => (
                  <td key={ci} className="px-4 py-3 align-top text-slate-300">{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  return null;
}

const SPORT_TAGS = new Set(["Soccer", "Basketball", "Flag Football", "Football", "Baseball", "Softball", "Volleyball", "Hockey"]);

function ArticleCTA({ tag }) {
  const noun = SPORT_TAGS.has(tag) ? `a ${tag.toLowerCase()} team` : "a youth sports team";
  // Price line from lib/pricing so the 65 posts stop saying "2026" on Jan 1.
  const price = pricingCopy();
  const priceLine = `it's ${price.season} per team ${price.coverLabel}`;
  return (
    <aside className="mt-12 rounded-2xl border border-green-500/20 bg-gradient-to-br from-green-500/[0.08] to-blue-500/[0.06] p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-bold text-white mb-2">Coaching {noun} this season?</h2>
      <p className="text-slate-300 mb-5">
        Give it a real home — schedule, roster, live scoring, photo sharing, game-day alerts, and an AI
        assistant coach on one site parents open like an app. No app store, no group-text chaos. Setup
        takes five minutes, and {priceLine}.
      </p>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <Link
          href="/signup?src=blog"
          className="inline-block bg-[var(--color-accent-green)] text-white font-semibold px-7 py-3 rounded-xl hover:bg-green-500 transition-all duration-200 hover:-translate-y-0.5 shadow-lg shadow-green-500/25 no-underline"
        >
          Create your team now
        </Link>
        {/* For the coach who wants to know what this is before signing up. */}
        <Link href="/#how" className="text-sm font-semibold text-green-400 underline underline-offset-4 hover:text-green-300">
          See how it works
        </Link>
      </div>
      <p className="mt-3 text-xs text-slate-500">No credit card to start &middot; Parents never need accounts or apps</p>
    </aside>
  );
}

function PreviewFigure({ preview }) {
  if (!preview) return null;
  return (
    <figure className="mb-10">
      <a
        href={preview.pdfHref}
        download
        className="block overflow-hidden rounded-xl border border-white/10 bg-white transition-all hover:border-green-500/40"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview.src}
          alt={preview.alt}
          width={preview.width}
          height={preview.height}
          className="w-full h-auto"
        />
      </a>
      <figcaption className="mt-2 text-sm text-slate-500">
        Preview of the free printable PDF — the download button is below.
      </figcaption>
    </figure>
  );
}

function RelatedLinks({ items }) {
  if (!items || !items.length) return null;
  return (
    <div className="mt-14">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Related coaching tools</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {items.map((it, i) => (
          <Link
            key={i}
            href={it.href}
            className="block rounded-xl border border-white/[0.08] bg-white/[0.02] p-4 no-underline transition-all hover:border-blue-500/30"
          >
            <div className="font-semibold text-white">{it.label}</div>
            {it.note ? <div className="text-sm text-slate-400 mt-0.5">{it.note}</div> : null}
          </Link>
        ))}
      </div>
    </div>
  );
}

function FaqSection({ faqs }) {
  if (!faqs || !faqs.length) return null;
  return (
    <div className="mt-14">
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Frequently asked questions</h2>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details key={i} className="rounded-xl border border-white/[0.08] bg-white/[0.02] p-5">
            <summary className="cursor-pointer font-semibold text-white list-none">{f.q}</summary>
            <p className="mt-3 text-slate-300">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const preview = previewFor(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated || post.date,
    author: { "@type": "Organization", name: "My-Team Sports", url: SITE_URL },
    publisher: { "@type": "Organization", name: "My-Team Sports", url: SITE_URL },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE_URL}/blog/${post.slug}` },
    image: preview ? [`${SITE_URL}${preview.src}`] : undefined,
    keywords: post.keywords.join(", "),
  };

  const faqLd =
    post.faqs && post.faqs.length
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: post.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <div className="min-h-screen">
      <SiteNav />
      <article className="px-6 pt-32 pb-16">
        <div className="max-w-[720px] mx-auto">
          <Link href="/blog" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">
            &larr; All posts
          </Link>
          <div className="flex items-center gap-3 mt-6 mb-4 text-xs font-semibold uppercase tracking-widest text-[var(--color-accent-blue)]">
            <span>{post.tag}</span>
            <span className="text-slate-600">&bull;</span>
            <span className="text-slate-500">{post.readingTime}</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight tracking-tight mb-4">{post.title}</h1>
          <p className="text-slate-500 text-sm mb-10">{formatDate(post.date)}</p>
          <PreviewFigure preview={preview} />
          <div className="text-slate-300 text-lg leading-relaxed">
            {post.body.map((b, i) => (
              <Block key={i} block={b} post={post} />
            ))}
          </div>
          <ArticleCTA tag={post.tag} />
          <RelatedLinks items={post.related} />
          <FaqSection faqs={post.faqs} />
        </div>
      </article>
      <CTASection how />
      <SiteFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {faqLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      ) : null}
    </div>
  );
}
