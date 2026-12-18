"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Copy, Github, Mail, Send, Settings2 } from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import { PORTFOLIO_CONFIG } from "@/data/projects-config";

export function ContactFooter() {
  const { t } = usePortfolio();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <>
      <section
        id="contact"
        className="mx-auto max-w-6xl border-t border-[var(--border-subtle)] px-4 py-16 sm:px-6 sm:py-20"
      >
        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-[var(--shadow-soft)] sm:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {t.contact.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl">
              {t.contact.heading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.contact.subheading}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.contact.email}?subject=${encodeURIComponent(t.contact.emailSubject)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#FCFBF8] hover:bg-[var(--accent-hover)]"
            >
              <Mail className="h-4 w-4" />
              <span>{t.contact.sendEmail}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              {copied ? (
                <Check className="h-4 w-4 text-[var(--status-live)]" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copied ? t.contact.copied : t.contact.copyEmail}</span>
            </button>

            <a
              href={PORTFOLIO_CONFIG.contact.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
            >
              <Send className="h-4 w-4" />
              <span>{t.contact.telegram}</span>
            </a>

            <a
              href={PORTFOLIO_CONFIG.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              <Github className="h-4 w-4" />
              <span>{t.contact.githubProfile}</span>
            </a>
          </div>

          <p className="mt-5 font-mono text-xs text-[var(--text-muted)]">
            {PORTFOLIO_CONFIG.contact.email} · {PORTFOLIO_CONFIG.contact.telegramHandle}
          </p>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-[var(--text-muted)] sm:px-6">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-mono">{t.footer.builtWith}</span>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--text-secondary)] hover:text-[var(--accent)]"
            >
              <Settings2 className="h-3.5 w-3.5" />
              <span>{t.footer.manageProjects}</span>
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
