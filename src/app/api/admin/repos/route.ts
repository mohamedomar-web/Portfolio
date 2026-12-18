import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminPassword, isAdminAuthenticated } from "@/lib/admin-auth";
import {
  fetchGitHubPortfolioData,
  GITHUB_CACHE_TAG,
  updateRepoVisibilityTopics,
} from "@/lib/github";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  const capabilities = {
    hasAdminPassword: Boolean(getAdminPassword()),
    hasGitHubToken: Boolean(process.env.GITHUB_TOKEN),
    isAuthenticated: authenticated,
  };

  if (!authenticated) {
    return NextResponse.json({
      repos: [],
      source: "live",
      syncedAt: new Date().toISOString(),
      capabilities,
    });
  }

  const data = await fetchGitHubPortfolioData({ bypassCache: true });

  return NextResponse.json({
    repos: data.allReposWithVisibility,
    source: data.source,
    syncedAt: data.syncedAt,
    capabilities,
  });
}

export async function PATCH(request: NextRequest) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!process.env.GITHUB_TOKEN) {
    return NextResponse.json(
      {
        error:
          "GITHUB_TOKEN is not configured. Add a GitHub PAT with repo scope in Vercel Environment Variables to toggle topics directly.",
      },
      { status: 422 }
    );
  }

  const body = (await request.json().catch(() => ({}))) as {
    repoName?: string;
    hidden?: boolean;
    featured?: boolean;
  };

  if (!body.repoName) {
    return NextResponse.json({ error: "repoName is required" }, { status: 400 });
  }

  try {
    const result = await updateRepoVisibilityTopics(body.repoName, {
      hidden: body.hidden,
      featured: body.featured,
    });
    return NextResponse.json({ ok: true, topics: result.topics });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Update failed" },
      { status: 500 }
    );
  }
}

export async function POST() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidateTag(GITHUB_CACHE_TAG, "max");
  return NextResponse.json({
    ok: true,
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
