export type Locale = "en" | "ar";
export type ThemeMode = "light" | "dark";
export type ProjectCategory = "fullstack" | "wordpress" | "ai";

export interface GitHubProfile {
  login: string;
  name: string;
  bio: string | null;
  location: string | null;
  avatar_url: string;
  html_url: string;
  blog: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
}

export interface GitHubRepoRaw {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  homepage: string | null;
  html_url: string;
  topics: string[];
  fork: boolean;
  archived: boolean;
  pushed_at: string;
  created_at: string;
}

export interface LanguageSlice {
  name: string;
  bytes: number;
  percentage: number;
  color: string;
}

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface CuratedProjectMeta {
  title: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    ar: string[];
  };
  categories: ProjectCategory[];
  liveUrl?: string;
  featured: boolean;
  featuredRank: number;
  stackBadges: string[];
  previewDomain?: string;
  accentHue: "terracotta" | "sage" | "ochre" | "slate";
}

export interface EnrichedProject {
  id: number;
  name: string;
  title: LocalizedText;
  tagline: LocalizedText;
  summary: LocalizedText;
  highlights: {
    en: string[];
    ar: string[];
  };
  categories: ProjectCategory[];
  liveUrl: string | null;
  repoUrl: string;
  primaryLanguage: string | null;
  languages: LanguageSlice[];
  stars: number;
  forks: number;
  topics: string[];
  pushedAt: string;
  createdAt: string;
  featured: boolean;
  featuredRank: number;
  stackBadges: string[];
  previewDomain: string;
  accentHue: "terracotta" | "sage" | "ochre" | "slate";
  isCurated: boolean;
}

export interface RepoVisibilityInfo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  htmlUrl: string;
  homepage: string | null;
  topics: string[];
  pushedAt: string;
  stars: number;
  fork: boolean;
  archived: boolean;
  isVisible: boolean;
  isFeatured: boolean;
  reason: string;
}

export interface PortfolioData {
  profile: GitHubProfile;
  projects: EnrichedProject[];
  featuredProjects: EnrichedProject[];
  aggregatedLanguages: LanguageSlice[];
  allReposWithVisibility: RepoVisibilityInfo[];
  syncedAt: string;
  source: "live" | "fallback";
  cacheSeconds: number;
}
