"use client";

import React, { useMemo, useState } from "react";
import {
  Database,
  ExternalLink,
  GitFork,
  Github,
  Star,
} from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import type { EnrichedProject, LanguageSlice } from "@/types/portfolio";

interface GitHubSectionProps {
  projects: EnrichedProject[];
  aggregatedLanguages: LanguageSlice[];
  source: "live" | "fallback";
}

export function GitHubSection({
  projects,
  aggregatedLanguages,
  source,
}: GitHubSectionProps) {
  const { t, locale } = usePortfolio();
  const [selectedLang, setSelectedLang] = useState<string>("all");

  const availableLanguages = useMemo(() => {
    const langs = new Set<string>();
    for (const p of projects) {
      if (p.primaryLanguage) langs.add(p.primaryLanguage);
    }
    return ["all", ...Array.from(langs)];
  }, [projects]);

  const filteredRepos = useMemo(() => {
    if (selectedLang === "all") return projects;
    return projects.filter((p) => p.primaryLanguage === selectedLang);
  }, [projects, selectedLang]);

  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date(iso));

  return (
    <section
      id="github"
      className="mx-auto max-w-6xl border-t border-[var(--border-subtle)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {t.githubSection.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
            {t.githubSection.heading}
          </h2>
          <p className="mt-2.5 text-base text-[var(--text-secondary)]">
            {t.githubSection.subheading}
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-secondary)]">
          <Database className="h-3.5 w-3.5 text-[var(--status-live)]" />
          {source === "live"
            ? t.githubSection.cacheLive
            : t.githubSection.cacheFallback}
        </span>
      </div>

      {aggregatedLanguages.length > 0 && (
        <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.githubSection.langBarTitle}
            </span>
          </div>
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
            {aggregatedLanguages.map((lang) => (
              <div
                key={lang.name}
                style={{
                  width: `${Math.max(lang.percentage, 1.5)}%`,
                  backgroundColor: lang.color,
                }}
                title={`${lang.name}: ${lang.percentage}%`}
              />
            ))}
          </div>
          <div className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2">
            {aggregatedLanguages.map((lang) => (
              <span
                key={lang.name}
                className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]"
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: lang.color }}
                />
                <span className="font-medium text-[var(--text-primary)]">
                  {lang.name}
                </span>
                <span>{lang.percentage}%</span>
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        {availableLanguages.map((lang) => {
          const active = selectedLang === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => setSelectedLang(lang)}
              className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium ${
                active
                  ? "bg-[var(--text-primary)] text-[var(--bg-canvas)]"
                  : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
              }`}
            >
              {lang === "all" ? t.githubSection.allLanguages : lang}
            </button>
          );
        })}
      </div>

      {filteredRepos.length === 0 ? (
        <p className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
          {t.githubSection.emptyFilter}
        </p>
      ) : (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {filteredRepos.map((repo) => (
            <div
              key={repo.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)] hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    {repo.name}
                  </a>
                  {repo.primaryLanguage && (
                    <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]">
                      {repo.primaryLanguage}
                    </span>
                  )}
                </div>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {repo.summary[locale] || t.githubSection.noDescription}
                </p>

                {repo.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {repo.topics.slice(0, 5).map((topic) => (
                      <span
                        key={topic}
                        className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3.5 text-xs text-[var(--text-muted)]">
                <div className="flex items-center gap-4 font-mono">
                  <span className="inline-flex items-center gap-1">
                    <Star className="h-3.5 w-3.5" />
                    {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="h-3.5 w-3.5" />
                    {repo.forks}
                  </span>
                  <span>
                    {t.githubSection.updated}: {formatDate(repo.pushedAt)}
                  </span>
                </div>

                <div className="flex items-center gap-3 font-medium">
                  {repo.liveUrl && (
                    <a
                      href={repo.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--accent)] hover:text-[var(--accent-hover)]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      {t.githubSection.openDemo}
                    </a>
                  )}
                  <a
                    href={repo.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    <Github className="h-3.5 w-3.5" />
                    {t.githubSection.openRepo}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
