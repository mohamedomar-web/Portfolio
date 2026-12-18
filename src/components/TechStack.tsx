"use client";

import React from "react";
import { usePortfolio } from "@/components/PortfolioProvider";

export function TechStack() {
  const { t } = usePortfolio();

  return (
    <section
      id="stack"
      className="mx-auto max-w-6xl border-t border-[var(--border-subtle)] px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
          {t.stack.eyebrow}
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
          {t.stack.heading}
        </h2>
        <p className="mt-2.5 text-base text-[var(--text-secondary)]">
          {t.stack.subheading}
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {t.stack.pillars.map((pillar) => (
          <div
            key={pillar.title}
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-card)]"
          >
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {pillar.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
              {pillar.description}
            </p>
            <ul className="mt-4 space-y-2 border-t border-[var(--border-subtle)] pt-4">
              {pillar.items.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
