"use client";

import React, { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Github, Sparkles } from "lucide-react";
import { ProjectModal } from "@/components/ProjectModal";
import { usePortfolio } from "@/components/PortfolioProvider";
import type { EnrichedProject, ProjectCategory } from "@/types/portfolio";

interface FeaturedProjectsProps {
  projects: EnrichedProject[];
}

type FilterKey = "all" | ProjectCategory;

const ACCENT_SURFACE: Record<EnrichedProject["accentHue"], string> = {
  terracotta: "from-[#B85D3B]/15 via-[#B85D3B]/5 to-transparent",
  ochre: "from-[#C88A36]/15 via-[#C88A36]/5 to-transparent",
  sage: "from-[#2F7D57]/15 via-[#2F7D57]/5 to-transparent",
  slate: "from-[#5B7DB1]/15 via-[#5B7DB1]/5 to-transparent",
};

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const { t, locale } = usePortfolio();
  const [filter, setFilter] = useState<FilterKey>("all");
  const [selectedProject, setSelectedProject] =
    useState<EnrichedProject | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return projects;
    return projects.filter((p) => p.categories.includes(filter));
  }, [projects, filter]);

  const filterTabs: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.projects.filters.all },
    { key: "fullstack", label: t.projects.filters.fullstack },
    { key: "wordpress", label: t.projects.filters.wordpress },
    { key: "ai", label: t.projects.filters.ai },
  ];

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl border-t border-[var(--border-subtle)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {t.projects.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {t.projects.heading}
          </h2>
          <p className="mt-2.5 text-base text-[var(--text-secondary)]">
            {t.projects.subheading}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {filterTabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setFilter(tab.key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-[var(--accent)] text-[#FCFBF8]"
                    : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] hover:border-[var(--border-strong)]"
          >
            <div>
              <div
                className={`border-b border-[var(--border-subtle)] bg-gradient-to-br ${ACCENT_SURFACE[project.accentHue]} px-6 py-4`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="truncate rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)]/90 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]">
                    {project.previewDomain}
                  </span>
                  {project.featured && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent)]">
                      <Sparkles className="h-3 w-3" />
                      {t.projects.featuredBadge}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                  {project.title[locale]}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[var(--accent)]">
                  {project.tagline[locale]}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary[locale]}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stackBadges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-lg bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-canvas)]/60 px-6 py-4">
              {project.languages.length > 0 && (
                <div className="mb-3.5 flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                  {project.languages.slice(0, 4).map((lang) => (
                    <div
                      key={lang.name}
                      style={{
                        width: `${Math.max(lang.percentage, 3)}%`,
                        backgroundColor: lang.color,
                      }}
                      title={`${lang.name}: ${lang.percentage}%`}
                    />
                  ))}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-[#FCFBF8] hover:bg-[var(--accent-hover)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>{t.projects.liveDemo}</span>
                    </a>
                  )}
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>{t.projects.sourceCode}</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)]"
                >
                  <span>{t.projects.details}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
