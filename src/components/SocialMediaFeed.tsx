import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSiteData } from "@/context/SiteDataContext";
import SectionHeading from "@/components/SectionHeading";
import { Reveal } from "@/components/Motion";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
  LayersIcon,
  PlayIcon,
  RefreshIcon,
  ShareIcon,
} from "@/components/Icons";
import {
  fetchSocialMediaPosts,
  type SocialMediaPostItem,
  type SocialPlatformFilter,
} from "@/lib/socialApi";

const AUTO_REFRESH_MS = 30_000;
const CAPTION_COLLAPSE_THRESHOLD = 135;

interface SocialMediaFeedProps {
  initialLimit?: number;
  showFullWallLink?: boolean;
  sectionClassName?: string;
}

function formatPublishedDateTime(value: string): string {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return "";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(parsed);
}

function getPostKey(post: SocialMediaPostItem): string {
  return `${post.platform}:${post.originalPostId}`;
}

function isCaptionExpandable(caption: string): boolean {
  const trimmed = caption.trim();
  if (!trimmed) return false;
  return (
    trimmed.length > CAPTION_COLLAPSE_THRESHOLD ||
    trimmed.split("\n").length > 3
  );
}

function SocialCardSkeleton() {
  return (
    <div
      className="rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm animate-pulse flex flex-col h-full"
      aria-hidden="true"
    >
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-full bg-slate-200" />
          <div className="space-y-1.5">
            <div className="h-3 w-20 rounded bg-slate-200" />
            <div className="h-2.5 w-28 rounded bg-slate-100" />
          </div>
        </div>
        <div className="h-5 w-14 rounded-full bg-slate-100" />
      </div>
      <div className="h-60 sm:h-64 w-full bg-slate-200/80" />
      <div className="p-4 sm:p-5 space-y-2.5 flex-1">
        <div className="h-3 w-full rounded bg-slate-200" />
        <div className="h-3 w-5/6 rounded bg-slate-200" />
        <div className="h-3 w-2/3 rounded bg-slate-100" />
      </div>
      <div className="px-4 py-3.5 border-t border-slate-100 flex items-center justify-between">
        <div className="h-3 w-24 rounded bg-slate-100" />
        <div className="h-8 w-32 rounded-xl bg-slate-200" />
      </div>
    </div>
  );
}

function SocialPostCard({ post }: { post: SocialMediaPostItem }) {
  const [expanded, setExpanded] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [mediaFailed, setMediaFailed] = useState(false);

  const isFacebook = post.platform === "facebook";
  const carouselItems =
    post.mediaType === "CAROUSEL_ALBUM" && post.carouselItems?.length > 0
      ? post.carouselItems
      : [];
  const safeSlideIndex =
    carouselItems.length > 0 ? slideIndex % carouselItems.length : 0;
  const activeSlide =
    carouselItems.length > 0 ? carouselItems[safeSlideIndex] : null;

  const captionText = (post.caption || "").trim();
  const canExpand = isCaptionExpandable(captionText);
  const publishedLabel = formatPublishedDateTime(post.publishedAt);

  const badgeLabel =
    post.mediaType === "CAROUSEL_ALBUM"
      ? "Carousel"
      : post.mediaType === "REEL"
        ? "Reel"
        : post.mediaType === "VIDEO"
          ? "Video"
          : post.mediaType === "IMAGE"
            ? "Photo"
            : post.mediaType === "LINK"
              ? "Shared Post"
              : "Update";

  const renderMedia = () => {
    // 1. Carousel slider
    if (carouselItems.length > 0 && activeSlide) {
      return (
        <div className="relative h-60 sm:h-64 w-full bg-slate-950 overflow-hidden">
          {activeSlide.mediaType === "VIDEO" ? (
            <video
              key={activeSlide.mediaUrl}
              src={activeSlide.mediaUrl}
              poster={activeSlide.thumbnailUrl || undefined}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-contain bg-slate-950"
            />
          ) : (
            <img
              key={activeSlide.mediaUrl}
              src={activeSlide.mediaUrl}
              alt={captionText || `${post.platform} carousel slide`}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}

          {carouselItems.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous media slide"
                onClick={() =>
                  setSlideIndex(
                    (prev) =>
                      (prev - 1 + carouselItems.length) % carouselItems.length,
                  )
                }
                className="absolute left-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/95 text-[var(--brand-primary)] shadow-md hover:bg-[var(--brand-accent)] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronLeftIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                aria-label="Next media slide"
                onClick={() =>
                  setSlideIndex((prev) => (prev + 1) % carouselItems.length)
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full bg-white/95 text-[var(--brand-primary)] shadow-md hover:bg-[var(--brand-accent)] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
              >
                <ChevronRightIcon className="h-4 w-4" />
              </button>

              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/75">
                {carouselItems.map((item, idx) => (
                  <button
                    key={item.id || idx}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setSlideIndex(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      idx === safeSlideIndex
                        ? "w-4 bg-[var(--brand-accent)]"
                        : "w-1.5 bg-white/60 hover:bg-white"
                    }`}
                  />
                ))}
              </div>

              <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-slate-900/80 text-white text-[11px] font-bold">
                {safeSlideIndex + 1} / {carouselItems.length}
              </span>
            </>
          )}

          <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--brand-primary)] text-white text-[11px] font-bold">
            <LayersIcon className="h-3 w-3" />
            <span>{badgeLabel}</span>
          </span>
        </div>
      );
    }

    // 2. Native Video / Reel playback
    if (
      (post.mediaType === "VIDEO" || post.mediaType === "REEL") &&
      post.mediaUrl &&
      !mediaFailed
    ) {
      return (
        <div className="relative h-60 sm:h-64 w-full bg-slate-950 overflow-hidden">
          <video
            src={post.mediaUrl}
            poster={post.thumbnailUrl || undefined}
            controls
            playsInline
            preload="metadata"
            onError={() => setMediaFailed(true)}
            className="h-full w-full object-contain bg-slate-950"
          />
          <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--brand-accent)] text-white text-[11px] font-bold shadow">
            <PlayIcon className="h-3 w-3" />
            <span>{badgeLabel}</span>
          </span>
        </div>
      );
    }

    // 3. Single image or fallback video poster thumbnail
    const imgSrc = post.mediaUrl && !mediaFailed ? post.mediaUrl : post.thumbnailUrl;
    if (imgSrc && !mediaFailed) {
      return (
        <div className="relative h-60 sm:h-64 w-full bg-slate-100 overflow-hidden">
          <img
            src={imgSrc}
            alt={captionText || `${post.platform} post`}
            loading="lazy"
            onError={() => setMediaFailed(true)}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          {(post.mediaType === "VIDEO" || post.mediaType === "REEL") && (
            <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--brand-accent)] text-white text-[11px] font-bold shadow">
              <PlayIcon className="h-3 w-3" />
              <span>{badgeLabel}</span>
            </span>
          )}
        </div>
      );
    }

    // 4. Clean text/link update header (no broken image placeholder)
    return (
      <div
        className={`px-5 py-6 border-b border-slate-100 flex items-center justify-between ${
          isFacebook ? "bg-[var(--brand-primary-soft)]" : "bg-[var(--brand-accent-soft)]"
        }`}
      >
        <div className="flex items-center gap-3">
          <span
            className={`h-10 w-10 rounded-xl flex items-center justify-center text-white ${
              isFacebook ? "bg-[var(--brand-primary)]" : "bg-[var(--brand-accent)]"
            }`}
          >
            {isFacebook ? (
              <FacebookIcon className="h-5 w-5" />
            ) : (
              <InstagramIcon className="h-5 w-5" />
            )}
          </span>
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--brand-primary)]">
              {isFacebook ? "Facebook Status" : "Instagram Post"}
            </p>
            <p className="text-xs text-slate-600">
              Verified official page update
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <article className="group rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[var(--brand-accent-border)] hover:-translate-y-1.5 transition-all duration-300 ease-out overflow-hidden flex flex-col h-full">
      {/* Platform & Date Header */}
      <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2 bg-white">
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className={`h-8 w-8 shrink-0 rounded-full text-white flex items-center justify-center transition-colors duration-300 ${
              isFacebook
                ? "bg-[var(--brand-primary)] group-hover:bg-[var(--brand-accent)]"
                : "bg-[var(--brand-accent)] group-hover:bg-[var(--brand-primary)]"
            }`}
          >
            {isFacebook ? (
              <FacebookIcon className="h-4 w-4" />
            ) : (
              <InstagramIcon className="h-4 w-4" />
            )}
          </span>
          <div className="min-w-0">
            <p className="text-xs sm:text-sm font-bold text-[var(--brand-primary)] capitalize truncate">
              {post.platform}
            </p>
            {publishedLabel && (
              <p className="inline-flex items-center gap-1 text-[11px] text-slate-500 truncate">
                <ClockIcon className="h-3 w-3 shrink-0 text-[var(--brand-accent)]" />
                <span>{publishedLabel}</span>
              </p>
            )}
          </div>
        </div>

        <span
          className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
            isFacebook
              ? "bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] border-[var(--brand-primary-border)]"
              : "bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] border-[var(--brand-accent-border)]"
          }`}
        >
          {badgeLabel}
        </span>
      </div>

      {/* Media Container */}
      {renderMedia()}

      {/* Caption & Read More / Read Less */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          {captionText ? (
            <>
              <p
                className={`text-sm text-slate-700 leading-relaxed whitespace-pre-line ${
                  expanded ? "" : "line-clamp-3"
                }`}
              >
                {captionText}
              </p>
              {canExpand && (
                <button
                  type="button"
                  onClick={() => setExpanded((prev) => !prev)}
                  className="mt-1.5 text-xs font-bold text-[var(--brand-accent)] hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                >
                  {expanded ? "Read Less" : "Read More"}
                </button>
              )}
            </>
          ) : (
            <p className="text-sm text-slate-500 italic">
              Official {isFacebook ? "Facebook" : "Instagram"} media update.
            </p>
          )}
        </div>

        {/* Card Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold text-slate-500">
            {isFacebook ? "Meta Page" : "Instagram Business"}
          </span>

          <a
            href={post.permalink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-accent)] transition-colors shadow-xs"
          >
            <span>View Original Post</span>
            <ExternalLinkIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}

export default function SocialMediaFeed({
  initialLimit = 6,
  showFullWallLink = false,
  sectionClassName = "py-16 sm:py-20 bg-white",
}: SocialMediaFeedProps) {
  const { siteData } = useSiteData();
  const { homeTexts } = siteData;
  const activeTenantSlug = siteData.tenantSlug || "";
  const [platform, setPlatform] = useState<SocialPlatformFilter>("all");
  const [posts, setPosts] = useState<SocialMediaPostItem[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [hasMore, setHasMore] = useState(false);
  const [lastSyncedAt, setLastSyncedAt] = useState<string | null>(null);
  const [isConfigured, setIsConfigured] = useState<boolean | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const requestIdRef = useRef(0);
  const platformRef = useRef<SocialPlatformFilter>(platform);
  const pageRef = useRef(page);

  useEffect(() => {
    platformRef.current = platform;
  }, [platform]);

  useEffect(() => {
    pageRef.current = page;
  }, [page]);

  const performRefresh = useCallback(
    async (
      targetPlatform: SocialPlatformFilter,
      options?: { silent?: boolean },
    ) => {
      const requestId = ++requestIdRef.current;
      const silent = Boolean(options?.silent);

      if (silent) {
        setRefreshing(true);
      } else {
        setLoading(true);
        setError(null);
      }

      try {
        const currentDepth = silent
          ? Math.min(50, Math.max(initialLimit, pageRef.current * initialLimit))
          : initialLimit;

        const result = await fetchSocialMediaPosts({
          platform: targetPlatform,
          page: 1,
          limit: currentDepth,
        });

        if (requestId !== requestIdRef.current) return;

        setPosts(result.items);
        setTotal(result.total);
        setIsConfigured(result.configured);
        if (!silent) {
          setPage(1);
          setHasMore(result.hasMore);
        } else {
          setHasMore(result.items.length < result.total);
        }
        setLastSyncedAt(result.lastSyncedAt);
        setError(null);
      } catch (err) {
        if ((err as Error)?.name === "AbortError") return;
        if (requestId !== requestIdRef.current) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load social media posts right now.",
        );
      } finally {
        if (requestId === requestIdRef.current) {
          setLoading(false);
          setRefreshing(false);
        }
      }
    },
    [initialLimit],
  );

  // Initial load & reload on platform filter change
  useEffect(() => {
    const controller = new AbortController();
    const requestId = ++requestIdRef.current;

    fetchSocialMediaPosts({
      platform,
      page: 1,
      limit: initialLimit,
      signal: controller.signal,
    })
      .then((result) => {
        if (requestId !== requestIdRef.current) return;
        setPosts(result.items);
        setTotal(result.total);
        setIsConfigured(result.configured);
        setPage(1);
        setHasMore(result.hasMore);
        setLastSyncedAt(result.lastSyncedAt);
        setError(null);
        setLoading(false);
      })
      .catch((err) => {
        if ((err as Error)?.name === "AbortError") return;
        if (requestId !== requestIdRef.current) return;
        setError(
          err instanceof Error
            ? err.message
            : "Unable to load social media posts right now.",
        );
        setLoading(false);
      });

    return () => controller.abort();
  }, [platform, initialLimit, activeTenantSlug]);

  // Automatic silent refresh every 30 seconds without reloading the page
  useEffect(() => {
    const timer = setInterval(() => {
      void performRefresh(platformRef.current, { silent: true });
    }, AUTO_REFRESH_MS);

    return () => clearInterval(timer);
  }, [performRefresh]);

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    const nextPage = page + 1;
    setLoadingMore(true);

    try {
      const result = await fetchSocialMediaPosts({
        platform,
        page: nextPage,
        limit: initialLimit,
      });

      setPosts((prev) => {
        const seen = new Set(prev.map(getPostKey));
        const merged = [...prev];
        for (const item of result.items) {
          const key = getPostKey(item);
          if (!seen.has(key)) {
            seen.add(key);
            merged.push(item);
          }
        }
        return merged;
      });
      setPage(nextPage);
      setTotal(result.total);
      setHasMore(result.hasMore);
      if (result.lastSyncedAt) {
        setLastSyncedAt(result.lastSyncedAt);
      }
      setError(null);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to load more posts.",
      );
    } finally {
      setLoadingMore(false);
    }
  };

  const handlePlatformChange = (next: SocialPlatformFilter) => {
    if (next === platform) return;
    setLoading(true);
    setError(null);
    setPosts([]);
    setPage(1);
    setHasMore(false);
    setPlatform(next);
  };

  const formattedSyncTime = lastSyncedAt
    ? formatPublishedDateTime(lastSyncedAt)
    : null;

  if (showFullWallLink && !loading && !error && isConfigured === false && posts.length === 0) {
    return null;
  }

  return (
    <section className={sectionClassName}>
      <div className="site-container">
        <Reveal>
          <SectionHeading
            kicker={homeTexts.socialKicker}
            title={homeTexts.socialTitle}
            subtitle={homeTexts.socialSubtitle}
            icon={<ShareIcon className="h-3.5 w-3.5" />}
            action={
              showFullWallLink ? (
                <Link
                  href="/social"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-bold hover:bg-[var(--brand-accent)] transition-colors group"
                >
                  <span>{homeTexts.socialCtaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : undefined
            }
          />
        </Reveal>

        {/* Filter Tabs + Live Auto-Refresh Status */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div
            role="tablist"
            aria-label="Filter social media posts by platform"
            className="inline-flex flex-wrap gap-2 p-1.5 rounded-2xl bg-[#F8FAFC] border border-slate-200 self-start"
          >
            <button
              type="button"
              role="tab"
              aria-selected={platform === "all"}
              onClick={() => handlePlatformChange("all")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                platform === "all"
                  ? "bg-[var(--brand-primary)] text-white shadow-sm"
                  : "text-slate-600 hover:text-[var(--brand-primary)]"
              }`}
            >
              <ShareIcon className="h-4 w-4" />
              <span>All</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={platform === "facebook"}
              onClick={() => handlePlatformChange("facebook")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                platform === "facebook"
                  ? "bg-[var(--brand-primary)] text-white shadow-sm"
                  : "text-slate-600 hover:text-[var(--brand-primary)]"
              }`}
            >
              <FacebookIcon className="h-4 w-4" />
              <span>Facebook</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={platform === "instagram"}
              onClick={() => handlePlatformChange("instagram")}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                platform === "instagram"
                  ? "bg-[var(--brand-accent)] text-white shadow-sm"
                  : "text-slate-600 hover:text-[var(--brand-accent)]"
              }`}
            >
              <InstagramIcon className="h-4 w-4" />
              <span>Instagram</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
            {formattedSyncTime && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] font-semibold">
                <span
                  className={`h-2 w-2 rounded-full ${
                    refreshing ? "bg-[var(--brand-accent)] animate-ping" : "bg-[var(--brand-accent)]"
                  }`}
                />
                <span>Last synced: {formattedSyncTime}</span>
              </span>
            )}

            <button
              type="button"
              onClick={() =>
                void performRefresh(platform, { silent: posts.length > 0 })
              }
              disabled={loading || refreshing}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-slate-200 bg-white text-slate-700 font-bold hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshIcon
                className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`}
              />
              <span>{refreshing ? "Refreshing..." : "Refresh"}</span>
            </button>
          </div>
        </div>

        {/* Non-blocking warning banner when cached posts exist and refresh fails */}
        {error && posts.length > 0 && (
          <div className="mb-6 rounded-2xl border border-[var(--brand-accent-border)] bg-[var(--brand-accent-soft)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[var(--brand-primary)]">
            <div className="flex items-center gap-2">
              <AlertCircleIcon className="h-4 w-4 text-[var(--brand-accent)] shrink-0" />
              <span>
                Live refresh temporarily unavailable ({error}). Showing cached
                updates.
              </span>
            </div>
            <button
              type="button"
              onClick={() => void performRefresh(platform)}
              className="px-3 py-1.5 rounded-lg bg-[var(--brand-accent)] text-white text-xs font-bold hover:bg-[var(--brand-accent-dark)] transition-colors cursor-pointer"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {loading && posts.length === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: Math.min(initialLimit, 6) }).map((_, i) => (
              <SocialCardSkeleton key={i} />
            ))}
          </div>
        )}

        {/* Full Error State when no posts could be loaded */}
        {!loading && error && posts.length === 0 && (
          <div className="rounded-2xl bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] p-8 text-center max-w-xl mx-auto">
            <div className="mx-auto h-12 w-12 rounded-full bg-[var(--brand-accent)] text-white flex items-center justify-center mb-4">
              <AlertCircleIcon className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-extrabold text-[var(--brand-primary)]">
              Unable to Load Social Updates
            </h3>
            <p className="mt-2 text-sm text-slate-600">{error}</p>
            <button
              type="button"
              onClick={() => void performRefresh(platform)}
              className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-bold hover:bg-[var(--brand-accent)] transition-colors cursor-pointer"
            >
              <RefreshIcon className="h-4 w-4" />
              <span>Try Again</span>
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && posts.length === 0 && (
          <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200 p-10 text-center max-w-xl mx-auto">
            <div className="mx-auto h-12 w-12 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center mb-4">
              {platform === "facebook" ? (
                <FacebookIcon className="h-6 w-6" />
              ) : platform === "instagram" ? (
                <InstagramIcon className="h-6 w-6" />
              ) : (
                <ShareIcon className="h-6 w-6" />
              )}
            </div>
            <h3 className="text-lg font-extrabold text-[var(--brand-primary)]">
              {isConfigured === false ? "Social Feed Not Connected" : "No Social Media Posts Found"}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {isConfigured === false
                ? "Official Facebook Page and Instagram Business feed is currently disabled or not configured for this portal."
                : platform === "all"
                  ? "New posts published on our official Facebook and Instagram accounts will appear here automatically."
                  : `No posts are currently available for ${platform}. Try switching tabs or check back shortly.`}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {platform !== "all" && (
                <button
                  type="button"
                  onClick={() => handlePlatformChange("all")}
                  className="px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:bg-[var(--brand-accent)] transition-colors cursor-pointer"
                >
                  Show All Platforms
                </button>
              )}
              <button
                type="button"
                onClick={() => void performRefresh(platform)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 bg-white text-slate-700 text-xs font-bold hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)] transition-colors cursor-pointer"
              >
                <RefreshIcon className="h-3.5 w-3.5" />
                <span>Check Now</span>
              </button>
            </div>
          </div>
        )}

        {/* Responsive Cards Grid */}
        {posts.length > 0 && (
          <>
            <div
              key={platform}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-slide-up"
            >
              {posts.map((post, idx) => (
                <Reveal key={getPostKey(post)} delayMs={Math.min(idx, 5) * 60}>
                  <SocialPostCard post={post} />
                </Reveal>
              ))}
            </div>

            {/* Pagination / Load More */}
            <div className="mt-10 flex flex-col items-center gap-3">
              <p className="text-xs font-semibold text-slate-500">
                Showing {posts.length} of {total} posts
              </p>

              {hasMore && (
                <button
                  type="button"
                  onClick={() => void handleLoadMore()}
                  disabled={loadingMore}
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-primary)] transition-colors cursor-pointer disabled:opacity-60"
                >
                  <span>{loadingMore ? "Loading..." : "Load More"}</span>
                  {!loadingMore && <ArrowRightIcon className="h-4 w-4" />}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
