import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import { site } from "@/lib/site";
import { BlogNav } from "@/components/blog/BlogNav";
import { BlogCard } from "@/components/blog/BlogCard";
import { Footer } from "@/components/layout/Footer";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { ScrollToTop } from "@/components/visuals/ScrollToTop";

const baseUrl = site.url;
const title = "Blog: AI Agents, SEO & Automation Guides";
const description =
  "Practical guides from Cybrum Solutions on AI agents, SEO and Local SEO, business automation, and chatbots that actually run in production. English and Urdu.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: `${title} · ${site.name}`,
    description,
    url: `${baseUrl}/blogs`,
    type: "website",
    images: ["/og.png"],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og.png"] },
};

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${baseUrl}/blogs#blog`,
    name: `${site.name} Insights`,
    description,
    url: `${baseUrl}/blogs`,
    publisher: { "@id": `${baseUrl}/#organization` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.title,
      description: p.excerpt,
      datePublished: p.date,
      url: `${baseUrl}/blogs/${p.slug}`,
    })),
  };

  return (
    <>
      <div aria-hidden className="fixed inset-0 -z-10 overflow-hidden bg-background">
        <div className="absolute inset-0 bg-grid-lines opacity-40" />
        <div className="glow-orb animate-float-slow absolute left-[-10%] top-1/4 h-[32rem] w-[32rem] [--glow:color-mix(in_srgb,var(--color-accent)_13%,transparent)]" />
        <div className="glow-orb animate-float-slower absolute bottom-1/4 right-[-10%] h-[30rem] w-[30rem] [--glow:color-mix(in_srgb,var(--color-accent-dim)_15%,transparent)]" />
      </div>

      <BlogNav />
      <main className="relative z-10 mx-auto max-w-7xl px-5 pb-24 pt-32 sm:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-accent/25 bg-accent/5 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.2em] text-accent-bright">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-bright shadow-[0_0_8px_var(--color-accent)]" />
            Insights
          </span>
          <h1 className="mt-5 max-w-3xl font-heading text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl">
            AI Agents, Automation &amp;{" "}
            <span className="text-gradient">Chatbot Insights</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Practical breakdowns of how AI agents, automation, and real systems are built.
            No theory, only execution.
          </p>
        </Reveal>

        {posts.length === 0 ? (
          <p className="mt-16 text-muted">No posts yet. Check back soon.</p>
        ) : (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.08}>
                <BlogCard post={post} />
              </Reveal>
            ))}
          </div>
        )}
      </main>
      <Footer />
      <ScrollToTop />
      <JsonLd data={jsonLd} />
    </>
  );
}
