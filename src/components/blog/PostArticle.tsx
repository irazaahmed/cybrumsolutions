import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getAllPosts,
  getAvailableLangs,
  getPostBySlug,
  type Lang,
} from "@/lib/blog";
import { site, contact } from "@/lib/site";
import { getServicePage } from "@/lib/services";
import { Logo } from "@/components/ui/Logo";
import { JsonLd } from "@/components/JsonLd";
import { ScrollProgress } from "@/components/visuals/ScrollProgress";
import { BlogNav } from "@/components/blog/BlogNav";
import { BlogToc } from "@/components/blog/BlogToc";
import { BlogCard } from "@/components/blog/BlogCard";
import { LanguageSwitcher } from "@/components/blog/LanguageSwitcher";
import { DownloadPdfButton } from "@/components/blog/DownloadPdfButton";
import { TimeAgo } from "@/components/blog/TimeAgo";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/visuals/ScrollToTop";

const baseUrl = site.url;

/** Localized UI strings (the article body itself comes from the .md files). */
const T: Record<
  Lang,
  {
    back: string;
    backBottom: string;
    more: string;
    download: string;
    article: string;
    aboutAuthor: string;
    role: string;
    bio: string;
    links: { portfolio: string; whatsapp: string; linkedin: string };
  }
> = {
  en: {
    back: "All insights",
    backBottom: "Back to all insights",
    more: "More insights",
    download: "Download PDF",
    article: "Article",
    aboutAuthor: "About the author",
    role: "Founder & CEO, Cybrum Solutions",
    bio: "AI Solutions Expert and founder of Cybrum Solutions. Ahmed Raza orchestrates an agentic AI workforce to build intelligent automation, AI agents, chatbots, and web systems end to end, with one accountable builder.",
    links: { portfolio: "Portfolio", whatsapp: "WhatsApp", linkedin: "LinkedIn" },
  },
  ro: {
    back: "Sari tehreerain",
    backBottom: "Wapis sari tehreerain",
    more: "Aur tehreerain",
    download: "PDF Download Karein",
    article: "Article",
    aboutAuthor: "Musannif ke baare mein",
    role: "Founder & CEO, Cybrum Solutions",
    bio: "AI Solutions Expert aur Cybrum Solutions ke founder. Ahmed Raza aik agentic AI team ko orchestrate karte hain taake intelligent automation, AI agents, chatbots aur web systems shuru se aakhir tak, aik accountable builder ke saath banaye jaa sakein.",
    links: { portfolio: "Portfolio", whatsapp: "WhatsApp", linkedin: "LinkedIn" },
  },
  ur: {
    back: "تمام تحریریں",
    backBottom: "تمام تحریروں پر واپس",
    more: "مزید تحریریں",
    download: "پی ڈی ایف ڈاؤن لوڈ کریں",
    article: "مضمون",
    aboutAuthor: "مصنف کے بارے میں",
    role: "بانی و سی ای او، سائبرم سلوشنز",
    bio: "اے آئی سلوشنز ایکسپرٹ اور سائبرم سلوشنز کے بانی۔ احمد رضا ایک ایجنٹک اے آئی ٹیم کو منظم کرتے ہیں تاکہ ذہین آٹومیشن، اے آئی ایجنٹس، چیٹ بوٹس اور ویب سسٹمز کو شروع سے آخر تک ایک ذمہ دار بلڈر کے ساتھ تیار کیا جا سکے۔",
    links: { portfolio: "پورٹ فولیو", whatsapp: "واٹس ایپ", linkedin: "لنکڈاِن" },
  },
};

function formatDate(iso: string, lang: Lang): string {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  const locale = lang === "ur" ? "ur-PK" : "en-US";
  return d.toLocaleDateString(locale, { year: "numeric", month: "long", day: "numeric" });
}

/** Path-based language URLs: English is the bare canonical URL; translations
 *  live on their own crawlable paths (/blogs/slug/ur, /blogs/slug/ro). */
export function pathFor(slug: string, lang: Lang): string {
  return lang === "en" ? `/blogs/${slug}` : `/blogs/${slug}/${lang}`;
}

function ogLocale(lang: Lang): string {
  return lang === "ur" ? "ur_PK" : "en_US";
}

/** Shared metadata for a post page in any language. */
/** Clip text to ~155 chars on a word boundary for a meta description. */
function clipDescription(text: string, max = 155): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const at = cut.lastIndexOf(" ");
  return `${cut.slice(0, at > 80 ? at : max).replace(/[,;:.\s]+$/, "")}...`;
}

/**
 * Picks the one service page a post naturally leads to, from the English
 * post's tags (translations share the same slug). Gives every article a
 * contextual internal link into the money pages.
 */
function serviceForTags(tags: string[]) {
  const t = tags.map((x) => x.toLowerCase()).join(" | ");
  let slug: string | null = null;
  if (/local seo|google reviews|reputation|google maps/.test(t)) slug = "local-seo";
  else if (/\bseo\b|\baeo\b|\bgeo\b|ai search|generative engine/.test(t)) slug = "seo";
  else if (/chatbot|assistant/.test(t)) slug = "ai-chatbots";
  else if (/web development|portfolio|order management|website/.test(t)) slug = "web-development";
  else if (/automation|agent|workflow|ai skills|n8n/.test(t)) slug = "ai-automation";
  return slug ? getServicePage(slug) : undefined;
}

export function buildPostMetadata(slug: string, lang: Lang): Metadata {
  const post = getPostBySlug(slug, lang);
  if (!post) return { title: "Post not found" };

  // hreflang alternates so Google serves the right language version. Roman
  // Urdu has no language code of its own in BCP 47 — bare "ro" is already
  // Romanian, so reusing it here would misdeclare the page's language
  // entirely. "ur-Latn" (Urdu, Latin script) is the correct tag for a
  // romanized-script variant of an existing language, per BCP 47's own
  // script-subtag mechanism (the same pattern as "sr-Latn" for Serbian).
  const languages: Record<string, string> = {};
  for (const l of getAvailableLangs(slug)) {
    const hreflang = l === "ro" ? "ur-Latn" : l;
    languages[hreflang] = `${baseUrl}${pathFor(slug, l)}`;
  }
  languages["x-default"] = `${baseUrl}${pathFor(slug, "en")}`;
  // Self-canonical for every language, including 'ro': Roman Urdu content is
  // the product's actual SEO wedge, so it must be indexable as its own page
  // rather than folded into the English canonical.
  const canonicalLang: Lang = post.lang;

  // SERP title and description: Google cuts titles past ~60 characters and
  // descriptions past ~160, so posts carry a short `seoTitle`/`description`
  // in frontmatter. Without them, fall back to the headline and a clipped
  // excerpt. The H1 on the page stays the full headline either way.
  const metaTitle = { absolute: post.seoTitle ?? post.title };
  const metaDescription = post.description ?? clipDescription(post.excerpt);

  return {
    title: metaTitle,
    description: metaDescription,
    keywords: post.tags,
    alternates: { canonical: pathFor(slug, canonicalLang), languages },
    openGraph: {
      title: post.seoTitle ?? post.title,
      description: metaDescription,
      url: `${baseUrl}${pathFor(slug, post.lang)}`,
      type: "article",
      publishedTime: post.date,
      authors: [site.founder],
      locale: ogLocale(post.lang),
      // English pages get the branded per-post image from the file-based
      // opengraph-image.tsx in the [slug] segment. That file does not cascade
      // into the nested [lang] segment, so translations point at the same
      // generated image route explicitly.
      ...(lang !== "en"
        ? {
            images: [
              {
                url: `${baseUrl}/blogs/${slug}/opengraph-image`,
                width: 1200,
                height: 630,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle ?? post.title,
      description: metaDescription,
    },
  };
}

/** Full article page body, shared by the English route and the /[lang] route. */
export function PostArticle({ slug, lang }: { slug: string; lang: Lang }) {
  const post = getPostBySlug(slug, lang);
  if (!post) notFound();

  const available = getAvailableLangs(slug);
  const isUrdu = post.lang === "ur";
  const t = T[post.lang];

  // Up to three other English posts for the "related" rail: keeps articles
  // internally linked instead of orphaned at the bottom of each post.
  const enTags = getAllPosts().find((p) => p.slug === slug)?.tags ?? post.tags;
  const relatedService = serviceForTags(enTags);
  const related = getAllPosts()
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        inLanguage: post.lang === "ur" ? "ur" : "en",
        datePublished: post.date,
        dateModified: post.updated || post.date,
        keywords: post.tags.join(", "),
        image: `${baseUrl}/og.png`,
        author: { "@id": `${baseUrl}/#ahmed-raza` },
        publisher: { "@id": `${baseUrl}/#organization` },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `${baseUrl}${pathFor(slug, post.lang)}`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: baseUrl },
          { "@type": "ListItem", position: 2, name: "Insights", item: `${baseUrl}/blogs` },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: `${baseUrl}${pathFor(slug, post.lang)}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <div aria-hidden className="no-print fixed inset-0 -z-10 overflow-hidden bg-background">
        <div className="absolute inset-0 bg-grid-lines opacity-30" />
        <div className="glow-orb animate-float-slow absolute left-[-10%] top-1/4 h-[30rem] w-[30rem] [--glow:color-mix(in_srgb,var(--color-accent)_13%,transparent)]" />
      </div>

      <div className="no-print">
        <ScrollProgress />
        <BlogNav />
      </div>

      <main id="pdf-main" className="relative z-10 mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8">
        <Link
          href="/blogs"
          className="no-print inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright transition-colors hover:text-accent"
        >
          <ArrowLeft size={16} />
          {t.back}
        </Link>

        <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex-1">
            <LanguageSwitcher slug={slug} current={post.lang} available={available} />
          </div>
          <DownloadPdfButton label={t.download} isUrdu={isUrdu} />
        </div>

        <div className="mt-8">
          <BlogToc items={post.toc} lang={post.lang} />
        </div>

        <div id="pdf-root" className="mt-6">
          {/* Cover page: shown only in the printed PDF (hidden on screen). */}
          <div className="pdf-cover print-only" aria-hidden>
            <div className="pdf-cover-logo">
              <Logo size={56} priority />
            </div>
            <div className="pdf-cover-watermark">Cybrum Solutions</div>
            <div className="pdf-cover-top">
              <div className="pdf-cover-brand">CYBRUM SOLUTIONS</div>
              <div className="pdf-cover-role">AI-Native Company</div>
            </div>
            <div className="pdf-cover-main">
              <div className="pdf-cover-kicker">{t.article}</div>
              <div className="pdf-cover-rule" />
              <div className={`pdf-cover-title ${isUrdu ? "urdu-heading" : ""}`}>
                {post.title}
              </div>
              <div className="pdf-cover-rule" />
              <div className="pdf-cover-meta">
                {formatDate(post.date, post.lang)} &middot; {post.readingTime}
              </div>
              {post.tags.length > 0 && (
                <div className="pdf-cover-tags">{post.tags.join("    •    ")}</div>
              )}
            </div>
            <div className="pdf-cover-foot">www.cybrumsolutions.dev</div>
          </div>

          {/* Content pages. The table's thead/tfoot reprint on every PDF page
              as the running header/footer (both are hidden on screen). */}
          <table className="pdf-doc">
            <thead>
              <tr>
                <td>
                  <div className="pdf-rhead">
                    <span className="pdf-rhead-l">Cybrum Solutions</span>
                    <span className="pdf-rhead-r">AI-Native Company</span>
                  </div>
                </td>
              </tr>
            </thead>
            <tfoot>
              <tr>
                <td>
                  <div className="pdf-rfoot">
                    <span className="pdf-rfoot-l">www.cybrumsolutions.dev</span>
                    <span className="pdf-rfoot-r">One element. Every solution.</span>
                  </div>
                </td>
              </tr>
            </tfoot>
            <tbody>
              <tr>
                <td>
                  <article dir={isUrdu ? "rtl" : "ltr"} lang={post.lang === "ur" ? "ur" : "en"}>
                    <header className="mb-10 border-b border-border pb-8">
                      <div
                        className={`flex flex-wrap items-center gap-2 text-xs text-muted ${
                          isUrdu ? "justify-end" : ""
                        }`}
                      >
                        <time dateTime={post.date}>{formatDate(post.date, post.lang)}</time>
                        <span aria-hidden>·</span>
                        <span>{post.readingTime}</span>
                        <span aria-hidden>·</span>
                        <TimeAgo iso={post.date} />
                      </div>
                      <h1
                        className={
                          isUrdu
                            ? "urdu-heading mt-3 text-4xl font-semibold leading-tight sm:text-5xl"
                            : "mt-3 font-heading text-3xl font-semibold leading-tight tracking-tight sm:text-4xl"
                        }
                      >
                        {post.title}
                      </h1>
                      {post.tags.length > 0 && (
                        <div className={`mt-5 flex flex-wrap gap-2 ${isUrdu ? "justify-end" : ""}`}>
                          {post.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`rounded-full border border-accent/25 bg-accent/5 px-3 py-1 text-xs font-medium text-accent-bright ${
                                isUrdu ? "urdu-heading text-base" : ""
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </header>

                    <div
                      className={isUrdu ? "prose-blog prose-urdu" : "prose-blog"}
                      dangerouslySetInnerHTML={{ __html: post.html }}
                    />
                  </article>
                </td>
              </tr>
            </tbody>
          </table>

          {/* Founder page: print-only clean final page (its own header/footer,
              outside the running-header table so no stray trailing page). */}
          <section className="pdf-author print-only" aria-hidden>
            <div className="pdf-author-top">
              <div className={`pdf-author-kicker ${isUrdu ? "urdu-heading" : ""}`}>
                {t.aboutAuthor}
              </div>
            </div>
            <div className="pdf-author-main">
              <Image
                src="/ahmed.webp"
                alt={site.founder}
                width={180}
                height={180}
                priority
                className="pdf-author-photo"
              />
              <a href={contact.linkedinFounder} className="pdf-author-name">
                {site.founder}
              </a>
              <div className={`pdf-author-role ${isUrdu ? "urdu-heading" : ""}`}>{t.role}</div>
              <p className={`pdf-author-bio ${isUrdu ? "urdu-heading" : ""}`} dir={isUrdu ? "rtl" : "ltr"}>
                {t.bio}
              </p>
              <div className="pdf-author-links">
                <div className="pdf-author-link">
                  <span className="pdf-author-link-label">{t.links.portfolio}</span>
                  <a href={contact.portfolio}>irazaahmed.me</a>
                </div>
                <div className="pdf-author-link">
                  <span className="pdf-author-link-label">{t.links.whatsapp}</span>
                  <a href={contact.whatsappLink}>{contact.phoneDisplay}</a>
                </div>
                <div className="pdf-author-link">
                  <span className="pdf-author-link-label">{t.links.linkedin}</span>
                  <a href={contact.linkedinFounder}>linkedin.com/in/irazaahmed</a>
                </div>
              </div>
            </div>
            <div className="pdf-author-foot">www.cybrumsolutions.dev</div>
          </section>
        </div>

        {relatedService && (
          <aside className="no-print mt-14 rounded-3xl border border-accent/25 bg-gradient-to-b from-accent/10 to-transparent p-6 sm:p-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-accent-bright">
              Related service
            </p>
            <h2 className="mt-2 font-heading text-xl font-semibold tracking-tight sm:text-2xl">
              {relatedService.name}
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              {relatedService.metaDescription}
            </p>
            <Link
              href={`/services/${relatedService.slug}`}
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright transition-colors hover:text-foreground"
            >
              See {relatedService.name.toLowerCase()} <ArrowRight size={15} />
            </Link>
          </aside>
        )}

        {related.length > 0 && (
          <div className="no-print mt-16 border-t border-border pt-10">
            <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
              {t.more}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <BlogCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        )}

        <div className="no-print mt-14 border-t border-border pt-8">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright transition-colors hover:text-accent"
          >
            <ArrowLeft size={16} />
            {t.backBottom}
          </Link>
        </div>
      </main>

      <div className="no-print">
        <Footer />
        <ScrollToTop />
      </div>

      <JsonLd data={jsonLd} />
    </>
  );
}
