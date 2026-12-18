"use client";

import React from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Github, MapPin, Send } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { PORTFOLIO_CONFIG } from "@/data/projects-config";
import type { GitHubProfile, LanguageSlice } from "@/types/portfolio";

interface HeroProps {
  profile: GitHubProfile;
  repoCount: number;
  aggregatedLanguages: LanguageSlice[];
  latestPushDate: string;
}

export function Hero({
  profile,
  repoCount,
  aggregatedLanguages,
  latestPushDate,
}: HeroProps) {
  const { t, locale } = usePortfolio();
  const formattedPush = new Intl.DateTimeFormat(
    locale === "ar" ? "ar-EG" : "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  ).format(new Date(latestPushDate));

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-16">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] shadow-[var(--shadow-card)]">
            <span className="h-2 w-2 rounded-full bg-[var(--status-live)]" />
            <span>{t.hero.availability}</span>
          </div>

          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[var(--accent)]">
            {t.hero.greeting}
          </p>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
            {t.hero.name}
          </h1>

          <p className="mt-4 text-lg font-medium leading-relaxed text-[var(--text-primary)] sm:text-xl">
            {t.hero.role}
          </p>

          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            {t.hero.bio}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#FCFBF8] shadow-[var(--shadow-card)] hover:bg-[var(--accent-hover)]"
            >
              <span>{t.hero.ctaPrimary}</span>
              <ArrowDownRight className="h-4 w-4 rtl:rotate-90" />
            </a>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <Github className="h-4 w-4" />
              <span>{t.hero.ctaSecondary}</span>
            </a>

            <a
              href={PORTFOLIO_CONFIG.contact.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <Send className="h-4 w-4" />
              <span>{t.contact.telegram}</span>
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <span>{t.hero.ctaContact}</span>
            </a>
          </div>
        </div>

        <aside className="lg:col-span-5">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-soft)]">
            <div className="mb-5 flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
              <span className="font-mono text-xs font-medium uppercase tracking-wider text-[var(--text-muted)]">
                {t.hero.cardLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-live-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--status-live)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-live)]" />
                Live Sync
              </span>
            </div>

            <div className="flex items-center gap-4">
              <Image
                src={profile.avatar_url}
                alt={profile.name || profile.login}
                width={64}
                height={64}
                className="h-16 w-16 rounded-2xl border border-[var(--border-subtle)] object-cover"
                priority
              />
              <div className="min-w-0">
                <h2 className="font-display truncate text-lg font-bold text-[var(--text-primary)]">
                  {profile.name || "Mohamed Omar"}
                </h2>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  @{profile.login}
                </p>
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-[var(--text-secondary)]">
                  <MapPin className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{profile.location || "Egypt"}</span>
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {t.hero.reposCountLabel}
                </p>
                <p className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                  {repoCount}
                </p>
              </div>
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                <p className="text-xs text-[var(--text-muted)]">
                  {t.hero.lastPushLabel}
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-[var(--text-primary)]">
                  {formattedPush}
                </p>
              </div>
            </div>

            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium text-[var(--text-secondary)]">
                  {t.hero.languagesLabel}
                </span>
                <span className="font-mono text-[var(--text-muted)]">
                  {aggregatedLanguages
                    .slice(0, 3)
                    .map((l) => `${l.name} ${l.percentage}%`)
                    .join(" · ")}
                </span>
              </div>
              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
                {aggregatedLanguages.slice(0, 5).map((lang) => (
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
            </div>

            <a
              href={profile.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>{t.hero.viewOnGithub}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}
