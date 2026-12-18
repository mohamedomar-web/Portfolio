"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  RefreshCw,
  Star,
} from "lucide-react";
import { usePortfolio } from "@/components/PortfolioProvider";
import type { RepoVisibilityInfo } from "@/types/portfolio";

interface Capabilities {
  hasAdminPassword: boolean;
  hasStorage: boolean;
  hasGitHubToken: boolean;
  isAuthenticated: boolean;
}

export function AdminConsole() {
  const { t, locale, toggleLocale, theme, toggleTheme } = usePortfolio();
  const [repos, setRepos] = useState<RepoVisibilityInfo[]>([]);
  const [capabilities, setCapabilities] = useState<Capabilities>({
    hasAdminPassword: false,
    hasStorage: false,
    hasGitHubToken: false,
    isAuthenticated: false,
  });
  const [filter, setFilter] = useState<"all" | "visible" | "hidden">("all");
  const [loading, setLoading] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);
  const [busyRepo, setBusyRepo] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [copiedEnv, setCopiedEnv] = useState(false);

  const loadRepos = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/repos", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as {
          repos: RepoVisibilityInfo[];
          capabilities: Capabilities;
        };
        setRepos(data.repos);
        setCapabilities(data.capabilities);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/repos", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            repos: RepoVisibilityInfo[];
            capabilities: Capabilities;
          } | null
        ) => {
          if (active && data) {
            setRepos(data.repos);
            setCapabilities(data.capabilities);
          }
        }
      )
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setSigningIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (res.ok) {
        setPassword("");
        await loadRepos();
      } else {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setAuthError(data.error || t.admin.invalidCredentials);
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setRepos([]);
    await loadRepos();
  };

  const handleToggleRepo = async (
    repoName: string,
    updates: { visible?: boolean; featured?: boolean }
  ) => {
    setBusyRepo(repoName);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/repos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ repoName, ...updates }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatusMessage(data.error || "Failed to update repository.");
      } else {
        setStatusMessage(
          locale === "ar"
            ? "تم الحفظ وتحديث البورتفوليو فوراً."
            : "Saved & live portfolio updated."
        );
        await loadRepos();
      }
    } finally {
      setBusyRepo(null);
    }
  };

  const handleSync = async () => {
    setSyncing(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/repos", { method: "POST" });
      if (res.ok) {
        setStatusMessage(t.admin.syncedSuccess);
        await loadRepos();
      }
    } finally {
      setSyncing(false);
    }
  };

  const copyEnvSnippet = async () => {
    const hidden = repos
      .filter((r) => !r.isVisible)
      .map((r) => r.name)
      .join(",");
    const featured = repos
      .filter((r) => r.isFeatured)
      .map((r) => r.name)
      .join(",");
    const snippet = `PORTFOLIO_HIDDEN_REPOS=${hidden}\nPORTFOLIO_FEATURED_REPOS=${featured}`;
    await navigator.clipboard.writeText(snippet);
    setCopiedEnv(true);
    setTimeout(() => setCopiedEnv(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-6">
          <div>
            <Link
              href="/"
              className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]"
            >
              <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
              {t.admin.backToPortfolio}
            </Link>
            <h1 className="font-display text-2xl font-bold sm:text-3xl">
              {t.admin.title}
            </h1>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              {t.admin.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleLocale}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              {t.nav.switchLang}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
            >
              {theme === "light" ? "Dark" : "Light"}
            </button>
            {capabilities.isAuthenticated && (
              <>
                <button
                  type="button"
                  onClick={handleSync}
                  disabled={syncing}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[#FCFBF8] hover:bg-[var(--accent-hover)] disabled:opacity-60"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`}
                  />
                  {syncing ? t.admin.syncing : t.admin.syncNow}
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  {t.admin.signOut}
                </button>
              </>
            )}
          </div>
        </div>

        {statusMessage && (
          <div className="mb-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)]">
            {statusMessage}
          </div>
        )}

        {loading ? (
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 text-center text-sm text-[var(--text-muted)]">
            {locale === "ar" ? "جاري التحميل..." : "Loading..."}
          </div>
        ) : !capabilities.isAuthenticated ? (
          <div className="mx-auto max-w-md">
            <form
              onSubmit={handleLogin}
              className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 shadow-[var(--shadow-soft)] sm:p-8"
            >
              <div className="mb-2 flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Lock className="h-4 w-4" />
                </span>
                <h2 className="font-display text-xl font-bold">
                  {t.admin.loginTitle}
                </h2>
              </div>
              <p className="mb-6 text-sm text-[var(--text-secondary)]">
                {t.admin.loginDesc}
              </p>

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-username"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    {t.admin.usernameLabel}
                  </label>
                  <input
                    id="admin-username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="mohamedomar-web"
                    required
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-4 py-2.5 text-sm text-[var(--text-primary)]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-password"
                    className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
                  >
                    {t.admin.passwordLabel}
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      required
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2.5 pe-10 ps-4 text-sm text-[var(--text-primary)]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute inset-y-0 end-0 flex items-center px-3 text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {authError && (
                  <p className="text-xs font-medium text-[var(--accent)]">
                    {authError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={signingIn || !capabilities.hasAdminPassword}
                  className="w-full rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#FCFBF8] hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {t.admin.signIn}
                </button>
              </div>

              {!capabilities.hasAdminPassword && (
                <p className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  {t.admin.envNotConfigured}
                </p>
              )}
            </form>
          </div>
        ) : (
          <>
            {!capabilities.hasStorage && (
              <div className="mb-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-subtle)]/70 p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-2xl">
                    <h2 className="font-display text-base font-bold">
                      {t.admin.setupTitle}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {t.admin.setupDesc}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={copyEnvSnippet}
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    {copiedEnv ? (
                      <Check className="h-3.5 w-3.5 text-[var(--status-live)]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    {copiedEnv ? t.admin.copiedEnv : t.admin.copyEnvSnippet}
                  </button>
                </div>
              </div>
            )}

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                {(["all", "visible", "hidden"] as const).map((key) => {
                  const active = filter === key;
                  const label =
                    key === "all"
                      ? locale === "ar"
                        ? `الكل (${repos.length})`
                        : `All (${repos.length})`
                      : key === "visible"
                        ? locale === "ar"
                          ? `الظاهرة (${repos.filter((r) => r.isVisible).length})`
                          : `Visible (${repos.filter((r) => r.isVisible).length})`
                        : locale === "ar"
                          ? `المخفية (${repos.filter((r) => !r.isVisible).length})`
                          : `Hidden (${repos.filter((r) => !r.isVisible).length})`;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setFilter(key)}
                      className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold ${
                        active
                          ? "bg-[var(--accent)] text-[#FCFBF8]"
                          : "border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-3">
              {repos
                .filter((repo) =>
                  filter === "all"
                    ? true
                    : filter === "visible"
                      ? repo.isVisible
                      : !repo.isVisible
                )
                .map((repo) => {
                  const canEdit =
                    capabilities.isAuthenticated && capabilities.hasStorage;
                  const isBusy = busyRepo === repo.name;
                  return (
                    <div
                      key={repo.id}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-[var(--shadow-card)]"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                            {repo.name}
                          </span>
                          {repo.language && (
                            <span className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-xs text-[var(--text-secondary)]">
                              {repo.language}
                            </span>
                          )}
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${
                              repo.isVisible
                                ? "bg-[var(--status-live-soft)] text-[var(--status-live)]"
                                : "bg-[var(--bg-subtle)] text-[var(--text-muted)]"
                            }`}
                          >
                            {repo.isVisible
                              ? t.admin.visibleLabel
                              : t.admin.hiddenLabel}
                          </span>
                          {repo.isFeatured && (
                            <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent)]">
                              {t.admin.featuredLabel}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-[var(--text-secondary)]">
                          {repo.description || repo.reason}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={!canEdit || isBusy}
                          onClick={() =>
                            handleToggleRepo(repo.name, {
                              visible: !repo.isVisible,
                            })
                          }
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${
                            repo.isVisible
                              ? "border-[var(--status-live)]/40 bg-[var(--status-live-soft)] text-[var(--status-live)] hover:opacity-90"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)]"
                          }`}
                        >
                          {repo.isVisible ? (
                            <EyeOff className="h-3.5 w-3.5" />
                          ) : (
                            <Eye className="h-3.5 w-3.5" />
                          )}
                          {repo.isVisible
                            ? locale === "ar"
                              ? "إخفاء"
                              : "Hide"
                            : locale === "ar"
                              ? "إظهار"
                              : "Show"}
                        </button>
                        <button
                          type="button"
                          disabled={!canEdit || isBusy}
                          onClick={() =>
                            handleToggleRepo(repo.name, {
                              featured: !repo.isFeatured,
                            })
                          }
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Star
                            className={`h-3.5 w-3.5 ${
                              repo.isFeatured
                                ? "fill-[var(--accent)] text-[var(--accent)]"
                                : ""
                            }`}
                          />
                          {repo.isFeatured
                            ? t.admin.standardLabel
                            : t.admin.featuredLabel}
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
