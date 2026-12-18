import { revalidateTag } from "next/cache";
import { NextRequest, NextResponse } from "next/server";
import { GITHUB_CACHE_TAG } from "@/lib/github";

export async function POST(request: NextRequest) {
  const configuredSecret = process.env.REVALIDATE_SECRET?.trim();
  if (configuredSecret) {
    const headerSecret = request.headers.get("x-revalidate-secret");
    const querySecret = request.nextUrl.searchParams.get("secret");
    if (headerSecret !== configuredSecret && querySecret !== configuredSecret) {
      return NextResponse.json(
        { revalidated: false, error: "Invalid revalidation secret." },
        { status: 401 }
      );
    }
  }

  revalidateTag(GITHUB_CACHE_TAG, "max");
  return NextResponse.json({
    revalidated: true,
    tag: GITHUB_CACHE_TAG,
    timestamp: new Date().toISOString(),
  });
}
