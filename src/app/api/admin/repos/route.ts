import { revalidatePath, revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { getAdminPassword, isAdminAuthenticated } from "@/lib/admin-auth";
import { fetchGitHubPortfolioData, GITHUB_CACHE_TAG } from "@/lib/github";
import {
  hasBlobStorage,
  updateVisibilityConfig,
} from "@/lib/visibility-store";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  const capabilities = {
    hasAdminPassword: Boolean(getAdminPassword()),
    hasStorage: hasBlobStorage() || process.env.NODE_ENV !== "production",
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

  const body = (await request.json().catch(() => ({}))) as {
    repoName?: string;
    visible?: boolean;
    hidden?: boolean;
    featured?: boolean;
  };

  if (!body.repoName) {
    return NextResponse.json({ error: "repoName is required" }, { status: 400 });
  }

  const visible =
    typeof body.visible === "boolean"
      ? body.visible
      : typeof body.hidden === "boolean"
        ? !body.hidden
        : undefined;

  try {
    const config = await updateVisibilityConfig(body.repoName, {
      visible,
      featured: body.featured,
    });
    revalidateTag(GITHUB_CACHE_TAG, "max");
    revalidatePath("/");
    return NextResponse.json({ ok: true, config });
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
  revalidatePath("/");
  return NextResponse.json({
    ok: true,
    revalidated: true,
    timestamp: new Date().toISOString(),
  });
}
