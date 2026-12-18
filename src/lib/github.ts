import { revalidateTag } from "next/cache";
import {
  FALLBACK_GITHUB_PROFILE,
  FALLBACK_GITHUB_REPOS,
  FALLBACK_REPO_LANGUAGES,
} from "@/data/fallback-github";
import {
  CURATED_PROJECTS,
  LANGUAGE_COLORS,
  PORTFOLIO_CONFIG,
} from "@/data/projects-config";
import {
  readVisibilityConfig,
  type StoredVisibilityConfig,
} from "@/lib/visibility-store";
import type {
  EnrichedProject,
  GitHubProfile,
  GitHubRepoRaw,
  LanguageSlice,
  PortfolioData,
  ProjectCategory,
  RepoVisibilityInfo,
} from "@/types/portfolio";

export const GITHUB_CACHE_TAG = "github-portfolio";
export const GITHUB_REVALIDATE_SECONDS = 3600;

function parseCsvEnv(value: string | undefined): Set<string> {
  if (!value) return new Set();
  return new Set(
    value
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean)
  );
}

export function getGitHubUsername(): string {
  return process.env.GITHUB_USERNAME?.trim() || PORTFOLIO_CONFIG.defaultUsername;
}

export function getGitHubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "mohamed-omar-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

function formatRepoTitle(name: string): string {
  return name
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function inferCategories(
  repo: GitHubRepoRaw,
  languages: LanguageSlice[]
): ProjectCategory[] {
  const topics = new Set(repo.topics.map((t) => t.toLowerCase()));
  const langNames = new Set(languages.map((l) => l.name.toLowerCase()));
  const categories = new Set<ProjectCategory>();

  if (
    topics.has("wordpress") ||
    topics.has("wordpress-theme") ||
    repo.language?.toLowerCase() === "php" ||
    langNames.has("php")
  ) {
    categories.add("wordpress");
  }

  if (
    topics.has("ai") ||
    topics.has("gemini") ||
    topics.has("gemini-ai") ||
    topics.has("openai") ||
    topics.has("llm") ||
    (repo.description?.toLowerCase().includes("gemini") ?? false)
  ) {
    categories.add("ai");
  }

  if (
    topics.has("nextjs") ||
    topics.has("react") ||
    topics.has("typescript") ||
    topics.has("fullstack") ||
    repo.language?.toLowerCase() === "typescript" ||
    categories.size === 0
  ) {
    categories.add("fullstack");
  }

  return Array.from(categories);
}

function toLanguageSlices(langMap: Record<string, number>): LanguageSlice[] {
  const entries = Object.entries(langMap).filter(([, bytes]) => bytes > 0);
  const totalBytes = entries.reduce((acc, [, bytes]) => acc + bytes, 0);
  if (totalBytes === 0) return [];

  return entries
    .sort((a, b) => b[1] - a[1])
    .map(([name, bytes]) => ({
      name,
      bytes,
      percentage: Math.round((bytes / totalBytes) * 1000) / 10,
      color: LANGUAGE_COLORS[name] || LANGUAGE_COLORS.Other,
    }));
}

function evaluateVisibility(
  repo: GitHubRepoRaw,
  storedConfig: StoredVisibilityConfig
): {
  isVisible: boolean;
  isFeatured: boolean;
  reason: string;
} {
  const nameLower = repo.name.toLowerCase();
  const topicsLower = new Set(repo.topics.map((t) => t.toLowerCase()));
  const includedSet = parseCsvEnv(process.env.PORTFOLIO_INCLUDED_REPOS);
  const hiddenSet = parseCsvEnv(process.env.PORTFOLIO_HIDDEN_REPOS);
  const featuredSet = parseCsvEnv(process.env.PORTFOLIO_FEATURED_REPOS);

  const isFeaturedFromStored = storedConfig.unfeaturedRepos.includes(nameLower)
    ? false
    : storedConfig.featuredRepos.includes(nameLower)
      ? true
      : null;

  const isExplicitlyFeatured =
    isFeaturedFromStored !== null
      ? isFeaturedFromStored
      : featuredSet.has(nameLower) ||
        PORTFOLIO_CONFIG.featuredTopics.some((t) => topicsLower.has(t)) ||
        Boolean(CURATED_PROJECTS[repo.name]?.featured);

  if (storedConfig.hiddenRepos.includes(nameLower)) {
    return {
      isVisible: false,
      isFeatured: false,
      reason: "Hidden in Admin Panel",
    };
  }

  if (storedConfig.shownRepos.includes(nameLower)) {
    return {
      isVisible: true,
      isFeatured: isExplicitlyFeatured,
      reason: "Shown in Admin Panel",
    };
  }

  if (includedSet.size > 0) {
    const inAllowlist = includedSet.has(nameLower);
    return {
      isVisible: inAllowlist,
      isFeatured: isExplicitlyFeatured,
      reason: inAllowlist
        ? "Included via PORTFOLIO_INCLUDED_REPOS"
        : "Excluded (not in PORTFOLIO_INCLUDED_REPOS)",
    };
  }

  if (PORTFOLIO_CONFIG.hideTopics.some((t) => topicsLower.has(t))) {
    return {
      isVisible: false,
      isFeatured: false,
      reason: "Hidden via GitHub topic (portfolio-hide)",
    };
  }

  if (hiddenSet.has(nameLower)) {
    return {
      isVisible: false,
      isFeatured: false,
      reason: "Hidden via PORTFOLIO_HIDDEN_REPOS",
    };
  }

  if (
    PORTFOLIO_CONFIG.defaultHiddenRepos.some(
      (r) => r.toLowerCase() === nameLower
    )
  ) {
    return {
      isVisible: false,
      isFeatured: false,
      reason: "Profile README repository",
    };
  }

  if (PORTFOLIO_CONFIG.excludeForks && repo.fork) {
    return {
      isVisible: false,
      isFeatured: false,
      reason: "Forked repository",
    };
  }

  if (PORTFOLIO_CONFIG.excludeArchived && repo.archived) {
    return {
      isVisible: false,
      isFeatured: false,
      reason: "Archived repository",
    };
  }

  return {
    isVisible: true,
    isFeatured: isExplicitlyFeatured,
    reason: isExplicitlyFeatured ? "Featured public repository" : "Public repository",
  };
}

export async function fetchGitHubPortfolioData(
  options: { bypassCache?: boolean } = {}
): Promise<PortfolioData> {
  const username = getGitHubUsername();
  const headers = getGitHubHeaders();
  const fetchInit: RequestInit = options.bypassCache
    ? { headers, cache: "no-store" }
    : {
        headers,
        next: {
          revalidate: GITHUB_REVALIDATE_SECONDS,
          tags: [GITHUB_CACHE_TAG],
        },
      };

  let profile: GitHubProfile = FALLBACK_GITHUB_PROFILE;
  let repos: GitHubRepoRaw[] = FALLBACK_GITHUB_REPOS;
  let source: "live" | "fallback" = "fallback";
  const storedConfig = await readVisibilityConfig();

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, fetchInit),
      fetch(
        `https://api.github.com/users/${username}/repos?sort=pushed&per_page=100`,
        fetchInit
      ),
    ]);

    if (profileRes.ok && reposRes.ok) {
      profile = (await profileRes.json()) as GitHubProfile;
      repos = (await reposRes.json()) as GitHubRepoRaw[];
      source = "live";
    }
  } catch {
    source = "fallback";
  }

  const allReposWithVisibility: RepoVisibilityInfo[] = [];
  const visibleRepos: GitHubRepoRaw[] = [];
  const visibilityMap = new Map<
    string,
    { isVisible: boolean; isFeatured: boolean; reason: string }
  >();

  for (const repo of repos) {
    const vis = evaluateVisibility(repo, storedConfig);
    visibilityMap.set(repo.name, vis);
    allReposWithVisibility.push({
      id: repo.id,
      name: repo.name,
      description: repo.description,
      language: repo.language,
      htmlUrl: repo.html_url,
      homepage: repo.homepage || CURATED_PROJECTS[repo.name]?.liveUrl || null,
      topics: repo.topics || [],
      pushedAt: repo.pushed_at,
      stars: repo.stargazers_count,
      fork: repo.fork,
      archived: repo.archived,
      isVisible: vis.isVisible,
      isFeatured: vis.isFeatured,
      reason: vis.reason,
    });
    if (vis.isVisible) {
      visibleRepos.push(repo);
    }
  }

  const languageEntries = await Promise.all(
    visibleRepos.map(async (repo) => {
      if (source === "live") {
        try {
          const res = await fetch(
            `https://api.github.com/repos/${username}/${repo.name}/languages`,
            fetchInit
          );
          if (res.ok) {
            const data = (await res.json()) as Record<string, number>;
            return [repo.name, data] as const;
          }
        } catch {
          // fallback below
        }
      }
      const fallbackLang =
        FALLBACK_REPO_LANGUAGES[repo.name] ||
        (repo.language ? { [repo.language]: 1000 } : {});
      return [repo.name, fallbackLang] as const;
    })
  );

  const repoLanguagesMap = new Map<string, Record<string, number>>(
    languageEntries
  );

  const aggregatedBytes: Record<string, number> = {};
  const projects: EnrichedProject[] = visibleRepos.map((repo) => {
    const rawLangs = repoLanguagesMap.get(repo.name) || {};
    for (const [lang, bytes] of Object.entries(rawLangs)) {
      aggregatedBytes[lang] = (aggregatedBytes[lang] || 0) + bytes;
    }

    const languages = toLanguageSlices(rawLangs);
    const curated = CURATED_PROJECTS[repo.name];
    const vis = visibilityMap.get(repo.name);
    const liveUrl = curated?.liveUrl || repo.homepage || null;
    const formattedTitle = formatRepoTitle(repo.name);

    return {
      id: repo.id,
      name: repo.name,
      title: curated?.title || {
        en: formattedTitle,
        ar: formattedTitle,
      },
      tagline: curated?.tagline || {
        en: repo.description || "Open-source engineering project on GitHub.",
        ar: repo.description || "مشروع برمجي مفتوح المصدر على GitHub.",
      },
      summary: curated?.summary || {
        en:
          repo.description ||
          "Built and maintained on GitHub with modern web standards.",
        ar:
          repo.description ||
          "مشروع برمجي مطور ومحدث على GitHub بأحدث معايير الويب.",
      },
      highlights: curated?.highlights || {
        en: [
          repo.language
            ? `Primary stack: ${repo.language}`
            : "Modular software architecture",
          liveUrl ? `Deployed live at ${liveUrl}` : "Public source code on GitHub",
        ],
        ar: [
          repo.language
            ? `التقنية الأساسية: ${repo.language}`
            : "بنية برمجية منظمة وقابلة للتطوير",
          liveUrl ? `منشور ويعمل على ${liveUrl}` : "كود مصدري متاح على GitHub",
        ],
      },
      categories: curated?.categories || inferCategories(repo, languages),
      liveUrl,
      repoUrl: repo.html_url,
      primaryLanguage: repo.language || languages[0]?.name || null,
      languages,
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      topics: repo.topics || [],
      pushedAt: repo.pushed_at,
      createdAt: repo.created_at,
      featured: vis?.isFeatured ?? false,
      featuredRank: curated?.featuredRank ?? 99,
      stackBadges:
        curated?.stackBadges ||
        (repo.topics.length > 0
          ? repo.topics.slice(0, 4)
          : repo.language
            ? [repo.language]
            : ["GitHub"]),
      previewDomain:
        curated?.previewDomain ||
        (liveUrl
          ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
          : `github.com/${username}/${repo.name}`),
      accentHue: curated?.accentHue || "terracotta",
      isCurated: Boolean(curated),
    };
  });

  projects.sort((a, b) => {
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    if (a.featuredRank !== b.featuredRank) return a.featuredRank - b.featuredRank;
    return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
  });

  const featuredProjects = projects.filter((p) => p.featured);

  return {
    profile,
    projects,
    featuredProjects:
      featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4),
    aggregatedLanguages: toLanguageSlices(aggregatedBytes),
    allReposWithVisibility,
    syncedAt: new Date().toISOString(),
    source,
    cacheSeconds: GITHUB_REVALIDATE_SECONDS,
  };
}

export async function updateRepoVisibilityTopics(
  repoName: string,
  updates: { hidden?: boolean; featured?: boolean }
): Promise<{ topics: string[] }> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    throw new Error("GITHUB_TOKEN is not configured.");
  }

  const username = getGitHubUsername();
  const headers = getGitHubHeaders();

  const repoRes = await fetch(
    `https://api.github.com/repos/${username}/${repoName}`,
    { headers, cache: "no-store" }
  );

  if (!repoRes.ok) {
    throw new Error(`Failed to fetch repository ${repoName} (${repoRes.status})`);
  }

  const repoData = (await repoRes.json()) as GitHubRepoRaw;
  const topicSet = new Set(
    (repoData.topics || []).map((t) => t.toLowerCase())
  );

  if (typeof updates.hidden === "boolean") {
    if (updates.hidden) {
      topicSet.add("portfolio-hide");
    } else {
      topicSet.delete("portfolio-hide");
      topicSet.delete("hide-portfolio");
    }
  }

  if (typeof updates.featured === "boolean") {
    if (updates.featured) {
      topicSet.add("portfolio-featured");
    } else {
      topicSet.delete("portfolio-featured");
      topicSet.delete("featured");
    }
  }

  const nextTopics = Array.from(topicSet);
  const putRes = await fetch(
    `https://api.github.com/repos/${username}/${repoName}/topics`,
    {
      method: "PUT",
      headers: {
        ...headers,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ names: nextTopics }),
      cache: "no-store",
    }
  );

  if (!putRes.ok) {
    const errText = await putRes.text();
    throw new Error(`GitHub topics update failed (${putRes.status}): ${errText}`);
  }

  revalidateTag(GITHUB_CACHE_TAG, "max");
  return { topics: nextTopics };
}
