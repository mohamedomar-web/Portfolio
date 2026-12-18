import { get, put } from "@vercel/blob";
import { promises as fs } from "fs";
import path from "path";

export interface StoredVisibilityConfig {
  hiddenRepos: string[];
  shownRepos: string[];
  featuredRepos: string[];
  unfeaturedRepos: string[];
  updatedAt: string;
}

const BLOB_PATHNAME = "portfolio-visibility.json";
const LOCAL_CONFIG_PATH = path.join(
  process.cwd(),
  ".portfolio-visibility.local.json"
);

function emptyConfig(): StoredVisibilityConfig {
  return {
    hiddenRepos: [],
    shownRepos: [],
    featuredRepos: [],
    unfeaturedRepos: [],
    updatedAt: "",
  };
}

function normalizeList(list: unknown): string[] {
  if (!Array.isArray(list)) return [];
  return Array.from(
    new Set(
      list
        .filter((item): item is string => typeof item === "string")
        .map((item) => item.trim().toLowerCase())
        .filter(Boolean)
    )
  );
}

function normalizeConfig(raw: unknown): StoredVisibilityConfig {
  if (!raw || typeof raw !== "object") return emptyConfig();
  const obj = raw as Record<string, unknown>;
  return {
    hiddenRepos: normalizeList(obj.hiddenRepos),
    shownRepos: normalizeList(obj.shownRepos),
    featuredRepos: normalizeList(obj.featuredRepos),
    unfeaturedRepos: normalizeList(obj.unfeaturedRepos),
    updatedAt: typeof obj.updatedAt === "string" ? obj.updatedAt : "",
  };
}

export function hasBlobStorage(): boolean {
  return Boolean(
    process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID
  );
}

export async function readVisibilityConfig(): Promise<StoredVisibilityConfig> {
  if (hasBlobStorage()) {
    try {
      const res = await get(BLOB_PATHNAME, {
        access: "private",
        useCache: false,
      });
      if (res?.statusCode === 200 && res.stream) {
        const text = await new Response(res.stream).text();
        return normalizeConfig(JSON.parse(text));
      }
    } catch {
      // If blob does not exist yet or fails, return empty defaults
    }
    return emptyConfig();
  }

  if (process.env.NODE_ENV !== "production") {
    try {
      const text = await fs.readFile(LOCAL_CONFIG_PATH, "utf8");
      return normalizeConfig(JSON.parse(text));
    } catch {
      return emptyConfig();
    }
  }

  return emptyConfig();
}

export async function updateVisibilityConfig(
  repoName: string,
  updates: { visible?: boolean; featured?: boolean }
): Promise<StoredVisibilityConfig> {
  const key = repoName.trim().toLowerCase();
  const current = await readVisibilityConfig();

  const hiddenSet = new Set(current.hiddenRepos);
  const shownSet = new Set(current.shownRepos);
  const featuredSet = new Set(current.featuredRepos);
  const unfeaturedSet = new Set(current.unfeaturedRepos);

  if (typeof updates.visible === "boolean") {
    if (updates.visible) {
      shownSet.add(key);
      hiddenSet.delete(key);
    } else {
      hiddenSet.add(key);
      shownSet.delete(key);
    }
  }

  if (typeof updates.featured === "boolean") {
    if (updates.featured) {
      featuredSet.add(key);
      unfeaturedSet.delete(key);
    } else {
      unfeaturedSet.add(key);
      featuredSet.delete(key);
    }
  }

  const nextConfig: StoredVisibilityConfig = {
    hiddenRepos: Array.from(hiddenSet),
    shownRepos: Array.from(shownSet),
    featuredRepos: Array.from(featuredSet),
    unfeaturedRepos: Array.from(unfeaturedSet),
    updatedAt: new Date().toISOString(),
  };

  const payload = JSON.stringify(nextConfig, null, 2);

  if (hasBlobStorage()) {
    await put(BLOB_PATHNAME, payload, {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return nextConfig;
  }

  if (process.env.NODE_ENV !== "production") {
    await fs.writeFile(LOCAL_CONFIG_PATH, payload, "utf8");
    return nextConfig;
  }

  throw new Error("Vercel Blob storage is not connected to this project.");
}
