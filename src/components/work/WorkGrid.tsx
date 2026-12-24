"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projectTags, type Project, type ProjectTag } from "@/lib/content";

type Filter = "all" | ProjectTag;

/**
 * /work project grid with filter chips (All, AI, SEO, Web). Every project is
 * still in the server-rendered HTML on first load (filter starts at "all"),
 * so crawlers see the full list.
 */
export function WorkGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const shown =
    filter === "all" ? projects : projects.filter((p) => p.tags.includes(filter));

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All projects", count: projects.length },
    ...projectTags.map((t) => ({
      id: t.id as Filter,
      label: t.label,
      count: projects.filter((p) => p.tags.includes(t.id)).length,
    })),
  ];

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mt-10 flex flex-wrap gap-2.5">
        {chips.map((chip) => {
          const active = filter === chip.id;
          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(chip.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ${
                active
                  ? "border-accent bg-accent text-white shadow-[0_0_24px_-8px_var(--color-accent)]"
                  : "border-border bg-surface/60 text-muted hover:border-accent/60 hover:text-foreground"
              }`}
            >
              {chip.label}
              <span
                className={`rounded-full px-1.5 text-xs ${active ? "bg-white/20" : "bg-foreground/10"}`}
              >
                {chip.count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, i) => (
          <Reveal key={`${filter}-${project.title}`} delay={(i % 3) * 0.08} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </>
  );
}
