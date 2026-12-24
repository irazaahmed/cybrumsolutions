import Link from "next/link";
import {
  Telescope,
  ScanSearch,
  FileText,
  UserCheck,
  LineChart,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { GlowCard } from "@/components/ui/GlowCard";
import { agenticSeo } from "@/lib/content";

const icons: LucideIcon[] = [Telescope, ScanSearch, FileText, UserCheck, LineChart];

/** The step a person owns, highlighted so "agents do it all" never reads true. */
const HUMAN_STEP = 3;

/**
 * Homepage section that explains the Agentic SEO model: a vertical pipeline
 * of agent steps with the human review step called out, beside a sketch of a
 * search result climbing and the honesty promise.
 */
export function AgenticSeo() {
  return (
    <Section id="agentic-seo" divider>
      <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Left: heading, SERP sketch, promise, links */}
        <div className="flex flex-col">
          <SectionHeading
            align="left"
            eyebrow={agenticSeo.eyebrow}
            title={
              <>
                SEO run by <span className="text-gradient">AI agents</span>,
                checked by a human
              </>
            }
            intro={agenticSeo.intro}
          />

          <Reveal delay={0.1} className="mt-10">
            <SerpSketch />
          </Reveal>

          <Reveal delay={0.15} className="mt-8">
            <div className="flex items-start gap-3 rounded-2xl border border-accent/25 bg-accent/5 p-5">
              <ShieldCheck
                size={20}
                strokeWidth={1.6}
                className="mt-0.5 shrink-0 text-accent-bright"
              />
              <p className="text-sm leading-relaxed text-foreground/85">
                {agenticSeo.promise}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.2} className="mt-8 flex flex-wrap gap-5">
            <Link
              href="/services/seo"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright transition-colors hover:text-foreground"
            >
              SEO services <ArrowRight size={15} />
            </Link>
            <Link
              href="/services/local-seo"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright transition-colors hover:text-foreground"
            >
              Local SEO <ArrowRight size={15} />
            </Link>
          </Reveal>
        </div>

        {/* Right: the agent pipeline */}
        <ol className="relative flex flex-col gap-4">
          <span
            aria-hidden
            className="absolute bottom-8 left-[1.6rem] top-8 w-px bg-gradient-to-b from-accent/50 via-accent/25 to-transparent"
          />
          {agenticSeo.steps.map((step, i) => {
            const Icon = icons[i];
            const human = i === HUMAN_STEP;
            return (
              <Reveal key={step.number} delay={i * 0.08} x={24}>
                <li className="relative">
                  <GlowCard
                    className={`p-5! sm:p-5! ${
                      human ? "border-accent/60! bg-accent/[0.07]!" : ""
                    }`}
                  >
                    <div className="flex items-start gap-4">
                    <span
                      className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${
                        human
                          ? "border-accent bg-accent text-white"
                          : "border-accent/30 bg-card text-accent-bright"
                      }`}
                    >
                      <Icon size={19} strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-heading text-[11px] font-semibold tracking-[0.2em] text-accent-bright">
                          {step.number}
                        </span>
                        <h3 className="text-base font-semibold tracking-tight sm:text-lg">
                          {step.title}
                        </h3>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider ${
                            human
                              ? "bg-accent/20 text-accent-bright"
                              : "border border-border text-muted"
                          }`}
                        >
                          {human ? "Human" : "Agent"}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                    </div>
                  </GlowCard>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}

/** Decorative search-results sketch: your result moving up the page. */
function SerpSketch() {
  return (
    <div
      aria-hidden
      className="relative overflow-hidden rounded-3xl border border-border bg-card/80 p-5 shadow-[0_30px_80px_-40px_var(--color-accent)]"
    >
      <div className="absolute inset-0 bg-grid opacity-40" />
      <div className="relative">
        <div className="flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-2">
          <ScanSearch size={14} className="text-accent-bright" />
          <span className="text-xs text-muted">seo services in karachi</span>
        </div>
        <div className="mt-4 flex flex-col gap-2.5">
          {[0, 1, 2, 3].map((row) => {
            const yours = row === 0;
            return (
              <div
                key={row}
                className={`rounded-xl border p-3 ${
                  yours
                    ? "serp-rise border-accent/60 bg-accent/10"
                    : "border-border bg-surface/50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-1.5 rounded-full ${yours ? "w-24 bg-accent/80" : "w-20 bg-foreground/20"}`}
                  />
                  {yours && (
                    <span className="rounded-full bg-accent/20 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-accent-bright">
                      Your site
                    </span>
                  )}
                </div>
                <span className="mt-2 block h-1.5 w-[85%] rounded-full bg-foreground/10" />
                <span className="mt-1.5 block h-1.5 w-[60%] rounded-full bg-foreground/10" />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
