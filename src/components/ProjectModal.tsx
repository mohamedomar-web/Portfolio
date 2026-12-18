"use client";

import React, { useEffect } from "react";
import { CheckCircle2, ExternalLink, Github, X } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import type { EnrichedProject } from "@/types/portfolio";

interface ProjectModalProps {
  project: EnrichedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t, locale } = usePortfolio();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#171614]/65 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
          <div>
            <p className="font-mono text-xs text-[var(--accent)]">
              {project.previewDomain}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]"
            >
              {project.title[locale]}
            </h3>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {project.tagline[locale]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.projects.modal.close}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {project.summary[locale]}
        </p>

        <div className="mt-6">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            {t.projects.modal.highlightsTitle}
          </h4>
          <ul className="space-y-2.5">
            {project.highlights[locale].map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-live)]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {project.languages.length > 0 && (
          <div className="mt-6">
            <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              {t.projects.modal.languagesTitle}
            </h4>
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
              {project.languages.map((lang) => (
                <div
                  key={lang.name}
                  style={{
                    width: `${Math.max(lang.percentage, 2)}%`,
                    backgroundColor: lang.color,
                  }}
                />
              ))}
            </div>
            <div className="mt-2.5 flex flex-wrap gap-3">
              {project.languages.map((lang) => (
                <span
                  key={lang.name}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]"
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                  {lang.name} {lang.percentage}%
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#FCFBF8] hover:bg-[var(--accent-hover)]"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{t.projects.modal.visitLive}</span>
            </a>
          )}
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
          >
            <Github className="h-4 w-4" />
            <span>{t.projects.modal.viewSource}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
