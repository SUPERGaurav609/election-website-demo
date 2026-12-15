export type SocialPlatform = "facebook" | "instagram";
export type SocialPlatformFilter = "all" | SocialPlatform;

export type SocialMediaType =
  | "IMAGE"
  | "VIDEO"
  | "REEL"
  | "CAROUSEL_ALBUM"
  | "LINK"
  | "TEXT";

export interface SocialCarouselItem {
  id: string;
  mediaType: "IMAGE" | "VIDEO";
  mediaUrl: string;
  thumbnailUrl?: string | null;
}

export interface SocialMediaPostItem {
  _id?: string;
  platform: SocialPlatform;
  originalPostId: string;
  mediaType: SocialMediaType;
  caption: string;
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  carouselItems: SocialCarouselItem[];
  permalink: string;
  publishedAt: string;
  lastSyncedAt: string;
}

export interface SocialMediaFeedResult {
  items: SocialMediaPostItem[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
  lastSyncedAt: string | null;
  tenantSlug?: string;
  configured?: boolean;
}

import { getTenantRequestParams } from "@/lib/cms";

const DEFAULT_API_BASE = "https://election.digicoders.in";

export function getSocialApiBaseUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SOCIAL_API_BASE_URL ||
    process.env.NEXT_PUBLIC_API_BASE_URL ||
    DEFAULT_API_BASE;
  return raw.replace(/\/+$/, "");
}

export async function fetchSocialMediaPosts(params: {
  platform?: SocialPlatformFilter;
  page?: number;
  limit?: number;
  signal?: AbortSignal;
}): Promise<SocialMediaFeedResult> {
  const { platform = "all", page = 1, limit = 6, signal } = params;
  const tenantCtx = getTenantRequestParams();

  const search = new URLSearchParams({
    page: String(page),
    limit: String(limit),
  });

  if (platform !== "all") {
    search.set("platform", platform);
  }
  if (tenantCtx.slug) {
    search.set("tenant", tenantCtx.slug);
  } else if (tenantCtx.domain) {
    search.set("domain", tenantCtx.domain);
  }

  const headers: Record<string, string> = { Accept: "application/json" };
  if (tenantCtx.slug) {
    headers["x-tenant-slug"] = tenantCtx.slug;
    headers["x-tenant"] = tenantCtx.slug;
  }
  if (tenantCtx.domain) {
    headers["x-tenant-domain"] = tenantCtx.domain;
  }

  const url = `${getSocialApiBaseUrl()}/api/social-media/posts?${search.toString()}`;
  const res = await fetch(url, {
    method: "GET",
    headers,
    cache: "no-store",
    signal,
  });

  const payload = await res.json().catch(() => null);
  if (!res.ok) {
    const serverMsg =
      (payload && typeof payload.message === "string" && payload.message) ||
      `Unable to load social media posts (HTTP ${res.status})`;
    throw new Error(serverMsg);
  }

  const data = (payload?.data !== undefined ? payload.data : payload) as
    | Partial<SocialMediaFeedResult>
    | undefined;

  return {
    items: Array.isArray(data?.items) ? data.items : [],
    total: typeof data?.total === "number" ? data.total : 0,
    page: typeof data?.page === "number" ? data.page : page,
    limit: typeof data?.limit === "number" ? data.limit : limit,
    hasMore: Boolean(data?.hasMore),
    lastSyncedAt:
      typeof data?.lastSyncedAt === "string" ? data.lastSyncedAt : null,
    tenantSlug:
      typeof data?.tenantSlug === "string" ? data.tenantSlug : undefined,
    configured:
      typeof data?.configured === "boolean" ? data.configured : undefined,
  };
}
