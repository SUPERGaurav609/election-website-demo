import { DEFAULT_SITE_DATA } from "@/data/fallbackData";
import type {
  AchievementItem,
  BannerSlide,
  ConnectFormPayload,
  EventItem,
  GalleryItem,
  ImpactStat,
  NewsItem,
  SchemeItem,
  SiteData,
  TimelineItem,
} from "@/types/cms";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://election.digicoders.in";
const DEFAULT_TENANT = (
  process.env.NEXT_PUBLIC_TENANT_SLUG ||
  process.env.NEXT_PUBLIC_DEFAULT_TENANT_SLUG ||
  "digicoders"
).toLowerCase();

const IGNORED_PREVIEW_DOMAINS = [
  "localhost",
  "127.0.0.1",
  "vercel.app",
  "onrender.com",
  "netlify.app",
  "railway.app",
  "fly.dev",
  "herokuapp.com",
  "pages.dev",
  "github.io",
  "firebaseapp.com",
];

const BASE_API_HOSTS = [
  "election.digicoders.in",
  "api.election.digicoders.in",
  "elelection.digicoders.in",
];

const RESERVED_SUBDOMAINS = ["www", "api", "app", "admin", "portal", "dashboard"];

export interface TenantResolutionContext {
  slug?: string;
  domain?: string;
}

export function getTenantRequestParams(): TenantResolutionContext {
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const q =
      params.get("slug") || params.get("tenant") || params.get("tenant_slug");
    if (q && q.trim()) {
      const cleaned = q.trim().toLowerCase();
      try {
        sessionStorage.setItem("demo_website_tenant_slug", cleaned);
        sessionStorage.setItem("demo_website_tenant_default", DEFAULT_TENANT);
      } catch {
        // ignore storage errors
      }
      return { slug: cleaned };
    }

    const host = (window.location.hostname || "").toLowerCase().trim();
    const isBaseApi = BASE_API_HOSTS.includes(host);
    const isIgnored =
      !host ||
      isBaseApi ||
      IGNORED_PREVIEW_DOMAINS.some((d) => host === d || host.endsWith(`.${d}`));

    if (!isIgnored && host.includes(".")) {
      const parts = host.split(".");
      if (parts.length > 2 && !RESERVED_SUBDOMAINS.includes(parts[0])) {
        return { slug: parts[0], domain: host };
      }
      const normalizedDomain = host.replace(/^www\./, "");
      return { domain: normalizedDomain };
    }

    try {
      const savedDefault = sessionStorage.getItem("demo_website_tenant_default");
      const saved = sessionStorage.getItem("demo_website_tenant_slug");
      if (saved && saved.trim() && savedDefault === DEFAULT_TENANT) {
        return { slug: saved.trim().toLowerCase() };
      }
      if (savedDefault !== DEFAULT_TENANT) {
        sessionStorage.removeItem("demo_website_tenant_slug");
        sessionStorage.setItem("demo_website_tenant_default", DEFAULT_TENANT);
      }
    } catch {
      // ignore storage errors
    }
  }

  return { slug: DEFAULT_TENANT };
}

export function getTenantSlug(): string {
  return getTenantRequestParams().slug || DEFAULT_TENANT;
}

export function resolveMediaUrl(rawUrl?: string | null): string {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const trimmed = rawUrl.trim();
  if (!trimmed) return "";

  if (trimmed.startsWith("http://election.digicoders.in")) {
    return trimmed.replace(
      "http://election.digicoders.in",
      "https://election.digicoders.in",
    );
  }
  if (
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }
  if (trimmed.startsWith("/")) {
    return `${API_BASE_URL.replace(/\/$/, "")}${trimmed}`;
  }
  return trimmed;
}

function normalizeHex(raw?: unknown, fallback = ""): string {
  if (typeof raw !== "string") return fallback;
  const trimmed = raw.trim();
  if (/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(trimmed)) {
    return trimmed;
  }
  return fallback;
}

function formatShortDate(dateValue?: string | null): string {
  if (!dateValue) return "";
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function strOr(val: unknown, fallback = ""): string {
  return typeof val === "string" && val.trim() ? val.trim() : fallback;
}

function asObj(val: unknown): Record<string, unknown> {
  return val && typeof val === "object" && !Array.isArray(val)
    ? (val as Record<string, unknown>)
    : {};
}

function extractList(raw: unknown): Array<Record<string, unknown>> {
  if (Array.isArray(raw)) return raw as Array<Record<string, unknown>>;
  const obj = asObj(raw);
  if (Array.isArray(obj.data)) return obj.data as Array<Record<string, unknown>>;
  if (Array.isArray(obj.items)) return obj.items as Array<Record<string, unknown>>;
  return [];
}

async function fetchJson<T>(
  endpoint: string,
  ctx: TenantResolutionContext,
): Promise<T | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const sep = endpoint.includes("?") ? "&" : "?";
    const qs = ctx.slug
      ? `tenant=${encodeURIComponent(ctx.slug)}`
      : ctx.domain
        ? `domain=${encodeURIComponent(ctx.domain)}`
        : `tenant=${encodeURIComponent(DEFAULT_TENANT)}`;

    const url = `${API_BASE_URL.replace(/\/$/, "")}${endpoint}${sep}${qs}`;
    const headers: Record<string, string> = { Accept: "application/json" };
    if (ctx.slug) {
      headers["x-tenant-slug"] = ctx.slug;
      headers["x-tenant"] = ctx.slug;
    }
    if (ctx.domain) {
      headers["x-tenant-domain"] = ctx.domain;
    }

    const res = await fetch(url, {
      headers,
      cache: "no-store",
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const json = await res.json();
    return (json?.data !== undefined ? json.data : json) as T;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchSiteData(explicitSlug?: string): Promise<SiteData> {
  const ctx: TenantResolutionContext = explicitSlug
    ? { slug: explicitSlug.toLowerCase().trim() }
    : getTenantRequestParams();

  const configRes = await fetchJson<Record<string, unknown>>("/config", ctx);

  const hasUnifiedConfig = Boolean(configRes && "websiteConfig" in configRes);
  const enabledFeatureKeys = Array.isArray(configRes?.enabledFeatures)
    ? (configRes.enabledFeatures as Array<{ key?: string }>)
        .map((f) => String(f?.key || "").trim().toLowerCase())
        .filter(Boolean)
    : [];

  let aboutRes: Record<string, unknown> | null = null;
  let bannersRes: Array<Record<string, unknown>> | null = null;
  let galleryRes: Record<string, unknown> | Array<Record<string, unknown>> | null = null;
  let worksRes: Record<string, unknown> | Array<Record<string, unknown>> | null = null;
  let newsRes: Record<string, unknown> | Array<Record<string, unknown>> | null = null;
  let eventsRes: Record<string, unknown> | Array<Record<string, unknown>> | null = null;
  let manifestoRes: Record<string, unknown> | Array<Record<string, unknown>> | null = null;

  if (!hasUnifiedConfig) {
    const canFetchGallery = !configRes || enabledFeatureKeys.includes("gallery");
    const canFetchWorks = !configRes || enabledFeatureKeys.includes("works");
    const canFetchNews = !configRes || enabledFeatureKeys.includes("news");
    const canFetchEvents = !configRes || enabledFeatureKeys.includes("events");
    const canFetchManifesto = !configRes || enabledFeatureKeys.includes("manifesto");

    [aboutRes, bannersRes, galleryRes, worksRes, newsRes, eventsRes, manifestoRes] =
      await Promise.all([
        fetchJson<Record<string, unknown>>("/about-leader", ctx),
        fetchJson<Array<Record<string, unknown>>>("/banners", ctx),
        canFetchGallery ? fetchJson<Record<string, unknown>>("/gallery", ctx) : Promise.resolve(null),
        canFetchWorks ? fetchJson<Record<string, unknown>>("/works", ctx) : Promise.resolve(null),
        canFetchNews ? fetchJson<Record<string, unknown>>("/news", ctx) : Promise.resolve(null),
        canFetchEvents ? fetchJson<Record<string, unknown>>("/events", ctx) : Promise.resolve(null),
        canFetchManifesto ? fetchJson<Record<string, unknown>>("/manifesto", ctx) : Promise.resolve(null),
      ]);
  }

  const tenantObj = asObj(configRes?.tenant);
  const resolvedSlug = String(
    tenantObj.slug || ctx.slug || DEFAULT_TENANT,
  ).toLowerCase();

  const rawBranding = asObj(configRes?.branding);
  const wc = asObj(configRes?.websiteConfig);
  const wcIdentity = asObj(wc.identity);
  const wcLayout = asObj(wc.layout);
  const wcNavLabels = asObj(wcLayout.navLabels);
  const wcHome = asObj(wc.home);
  const wcAbout = asObj(wc.aboutPage);
  const wcGallery = asObj(wc.galleryPage);
  const wcSchemes = asObj(wc.schemesPage);
  const wcSocial = asObj(wc.socialPage);
  const wcConnect = asObj(wc.connectPage);
  const wcPrivacy = asObj(wc.privacyPage);
  const wcContact = asObj(wc.contact);
  const wcSocialLinks = asObj(wc.socialLinks);

  const about = asObj(aboutRes || configRes?.aboutLeader);

  const portalName =
    strOr(wcIdentity.portalName) ||
    strOr(rawBranding.platformName) ||
    strOr(rawBranding.title) ||
    strOr(tenantObj.title) ||
    strOr(tenantObj.name) ||
    "Citizen Connect";

  const portalEnglishName =
    strOr(wcIdentity.portalEnglishName) ||
    strOr(rawBranding.platformName) ||
    strOr(tenantObj.title) ||
    strOr(tenantObj.name) ||
    "Portal";

  const leaderName =
    strOr(rawBranding.leaderName) ||
    strOr(tenantObj.leaderName) ||
    strOr(wcIdentity.leaderName) ||
    strOr(about.fullName) ||
    strOr(tenantObj.name) ||
    portalName;

  const designation =
    strOr(about.designation) || strOr(wcIdentity.designation);
  const party =
    strOr(about.party) || strOr(wcIdentity.party);
  const constituency =
    strOr(about.constituency) || strOr(wcIdentity.constituency);

  const subtitle =
    strOr(wcIdentity.subtitle) ||
    [designation, party, constituency].filter(Boolean).join(" • ") ||
    portalName;

  const leaderPhotoUrl =
    resolveMediaUrl(about.profileImageUrl as string) ||
    resolveMediaUrl(rawBranding.leaderPhotoUrl as string) ||
    resolveMediaUrl(rawBranding.logoUrl as string);

  const logoUrl =
    resolveMediaUrl(rawBranding.logoUrl as string) ||
    resolveMediaUrl(rawBranding.logo as string) ||
    leaderPhotoUrl;

  const faviconUrl = resolveMediaUrl(rawBranding.faviconUrl as string) || logoUrl;

  const primaryColor = normalizeHex(rawBranding.primaryColor, "#1E3A8A");
  const secondaryColor = normalizeHex(
    rawBranding.secondaryColor || rawBranding.accentColor,
    "#EA580C",
  );

  const tagline = strOr(wcIdentity.tagline) || strOr(rawBranding.tagline);

  const heroTitle =
    strOr(wcHome.heroTitle) ||
    strOr(rawBranding.heroTitle) ||
    portalName;

  const heroHighlight =
    strOr(wcHome.heroHighlight) ||
    strOr(rawBranding.heroHighlight) ||
    (heroTitle !== leaderName ? leaderName : "");

  const heroDescription =
    strOr(wcHome.heroDescription) ||
    strOr(rawBranding.heroDescription) ||
    strOr(about.message) ||
    tagline;

  // 1. Banners — ONLY from MongoDB (Admin Panel OR Superadmin)
  const rawBannerSource =
    Array.isArray(bannersRes) && bannersRes.length > 0
      ? bannersRes
      : extractList(configRes?.banners);

  const banners: BannerSlide[] = rawBannerSource
    .filter((b) => b && b.isActive !== false)
    .map((b, idx) => ({
      id: String(b._id || b.id || `banner-${idx}`),
      title: strOr(b.title, `${portalName}${leaderName ? ` — ${leaderName}` : ""}`),
      subtitle: strOr(b.subtitle, tagline),
      imageUrl:
        resolveMediaUrl(b.fullImageUrl as string) ||
        resolveMediaUrl(b.imageUrl as string),
      mobileImageUrl:
        resolveMediaUrl(b.fullMobileImageUrl as string) ||
        resolveMediaUrl(b.mobileImageUrl as string),
      linkUrl: strOr(b.linkUrl) || undefined,
    }))
    .filter((b) => Boolean(b.imageUrl));

  // 2. Leader Bio & Vision — ONLY from MongoDB AboutLeader + Website CMS
  const apiBio = strOr(about.bio);
  const apiMessage = strOr(about.message);

  const previewParagraphs = apiBio
    ? apiBio.split(/\n{2,}/).filter(Boolean).slice(0, 2)
    : Array.isArray(wcAbout.previewParagraphs)
      ? wcAbout.previewParagraphs.map(String).filter(Boolean)
      : [];

  const fullParagraphs = apiBio
    ? apiBio.split(/\n{2,}/).filter(Boolean)
    : Array.isArray(wcAbout.fullParagraphs)
      ? wcAbout.fullParagraphs.map(String).filter(Boolean)
      : [];

  // 3. Gallery — ONLY from MongoDB GalleryItem (Admin Panel OR Superadmin)
  const rawGalleryList =
    galleryRes ? extractList(galleryRes) : extractList(configRes?.gallery);

  const gallery: GalleryItem[] = rawGalleryList
    .filter((item) => item && item.isPublished !== false && item.url)
    .map((item, idx) => ({
      id: String(item._id || item.id || `gal-${idx}`),
      title: String(item.title || portalName),
      description:
        typeof item.description === "string" ? item.description : undefined,
      type: item.type === "video" ? "video" : "photo",
      url: resolveMediaUrl(item.url as string),
      thumbnailUrl: resolveMediaUrl(item.thumbnailUrl as string) || undefined,
      category: strOr(item.category, "Gallery"),
      dateLabel: formatShortDate(item.createdAt as string),
    }));

  // 4. Works & Achievements — Admin Panel Works + Website Achievements + AboutLeader.achievements[]
  const rawWorksList =
    worksRes ? extractList(worksRes) : extractList(configRes?.works);

  const worksAchievements: AchievementItem[] = rawWorksList
    .filter((w) => w && w.title && w.isPublished !== false)
    .map((w, idx) => ({
      id: String(w._id || w.id || `work-${idx}`),
      year: w.createdAt ? String(new Date(String(w.createdAt)).getFullYear()) : "",
      title: String(w.title),
      description: String(w.description || ""),
      imageUrl:
        Array.isArray(w.images) && w.images[0]
          ? resolveMediaUrl(String(w.images[0]))
          : "",
      category: strOr(w.category, "Development"),
      status: strOr(w.status) || undefined,
      location: strOr(w.location) || undefined,
    }));

  const configAchievementsRaw = Array.isArray(wcHome.achievements)
    ? (wcHome.achievements as Array<Record<string, unknown>>)
    : [];
  const configAchievements: AchievementItem[] = configAchievementsRaw
    .filter((a) => a && a.title)
    .map((a, idx) => ({
      id: String(a.id || `cfg-ach-${idx}`),
      year: strOr(a.year, ""),
      title: String(a.title),
      description: String(a.description || ""),
      imageUrl: resolveMediaUrl(a.imageUrl as string),
      category: strOr(a.category, "Achievement"),
    }));

  const aboutStringAchievements: AchievementItem[] = Array.isArray(about.achievements)
    ? (about.achievements as unknown[])
        .filter((x): x is string => typeof x === "string" && x.trim().length > 0)
        .map((txt, idx) => ({
          id: `about-ach-${idx}`,
          year: "",
          title: txt.trim(),
          description: "",
          imageUrl: "",
          category: "Milestone",
        }))
    : [];

  const achievements = [
    ...worksAchievements,
    ...configAchievements,
    ...(worksAchievements.length === 0 && configAchievements.length === 0
      ? aboutStringAchievements
      : []),
  ];

  // 5. Timeline — ONLY from DB AboutLeader.timeline
  const apiTimelineRaw = Array.isArray(about.timeline)
    ? (about.timeline as Array<Record<string, unknown>>)
    : [];
  const timeline: TimelineItem[] = apiTimelineRaw
    .filter((t) => t && (t.title || t.description))
    .map((t, idx) => ({
      id: `api-tl-${idx}`,
      year: String(t.year || ""),
      periodLabel: strOr(t.periodLabel) || String(t.year || ""),
      title: String(t.title || "Milestone"),
      description: String(t.description || ""),
      imageUrl: resolveMediaUrl(t.imageUrl as string),
    }));

  // 6. Impact Stats — ONLY from DB branding / websiteConfig
  const apiStatsRaw = Array.isArray(wcHome.impactStats)
    ? (wcHome.impactStats as Array<Record<string, unknown>>)
    : Array.isArray(rawBranding.impactStats)
      ? (rawBranding.impactStats as Array<Record<string, unknown>>)
      : [];
  const impactStats: ImpactStat[] = apiStatsRaw
    .filter((s) => s && typeof s.label === "string" && s.label.trim())
    .map((s) => ({
      value: Number(s.value || 0),
      prefix: typeof s.prefix === "string" ? s.prefix : undefined,
      suffix: typeof s.suffix === "string" ? s.suffix : undefined,
      label: String(s.label),
    }));

  // 7. Schemes & Admin Panel Manifesto Commitments — ONLY from DB
  const apiSchemesRaw = Array.isArray(wcHome.schemes)
    ? (wcHome.schemes as Array<Record<string, unknown>>)
    : Array.isArray(rawBranding.schemes)
      ? (rawBranding.schemes as Array<Record<string, unknown>>)
      : [];

  const cmsSchemes: SchemeItem[] = apiSchemesRaw
    .filter((s) => s && typeof s.title === "string" && s.title.trim())
    .map((s, idx) => ({
      id: String(s.id || `scheme-${idx + 1}`),
      title: String(s.title),
      category: String(s.category || "Welfare"),
      status:
        s.status === "Upcoming" || s.status === "Completed"
          ? s.status
          : "Ongoing",
      imageUrl: resolveMediaUrl(s.imageUrl as string),
      summary: String(s.summary || ""),
      eligibility: Array.isArray(s.eligibility) ? s.eligibility.map(String) : [],
      documents: Array.isArray(s.documents) ? s.documents.map(String) : [],
      process: Array.isArray(s.process) ? s.process.map(String) : [],
      benefitsAndFees: String(s.benefitsAndFees || ""),
      officialUrl: String(s.officialUrl || "#"),
    }));

  const rawManifestoList =
    manifestoRes ? extractList(manifestoRes) : extractList(configRes?.manifesto);
  const manifestoAsSchemes: SchemeItem[] = rawManifestoList
    .filter((m) => m && m.title)
    .map((m, idx) => ({
      id: String(m._id || m.id || `manifesto-${idx + 1}`),
      title: String(m.title),
      category: strOr(m.category, "Manifesto"),
      status: "Ongoing" as const,
      imageUrl:
        resolveMediaUrl(m.coverImageUrl as string) ||
        (Array.isArray(m.images) && m.images[0] ? resolveMediaUrl(String(m.images[0])) : ""),
      summary: String(m.description || ""),
      eligibility: Array.isArray(m.points) ? m.points.map(String) : [],
      documents: [],
      process: [],
      benefitsAndFees: "",
      officialUrl:
        resolveMediaUrl(m.pdfUrl as string) ||
        resolveMediaUrl(m.fileUrl as string) ||
        "#",
    }));

  const schemes = [...cmsSchemes, ...manifestoAsSchemes];

  // 8. Admin Panel News & Upcoming Events — ONLY from DB
  const rawNewsList = newsRes ? extractList(newsRes) : extractList(configRes?.news);
  const news: NewsItem[] = rawNewsList
    .filter((n) => n && n.title)
    .map((n, idx) => ({
      id: String(n._id || n.id || `news-${idx}`),
      title: String(n.title),
      category: strOr(n.category, "News"),
      summary: strOr(n.shortDescription) || strOr(n.content),
      imageUrl:
        resolveMediaUrl(n.coverImageUrl as string) ||
        resolveMediaUrl(n.imageUrl as string) ||
        undefined,
      dateLabel: formatShortDate((n.publishDate || n.createdAt) as string),
    }));

  const rawEventsList = eventsRes ? extractList(eventsRes) : extractList(configRes?.events);
  const events: EventItem[] = rawEventsList
    .filter((ev) => ev && ev.title)
    .map((ev, idx) => ({
      id: String(ev._id || ev.id || `event-${idx}`),
      title: String(ev.title),
      category: strOr(ev.category, "Event"),
      description: String(ev.description || ""),
      imageUrl:
        resolveMediaUrl(ev.bannerUrl as string) ||
        (Array.isArray(ev.images) && ev.images[0]
          ? resolveMediaUrl(String(ev.images[0]))
          : "") ||
        undefined,
      dateLabel: formatShortDate((ev.startDate || ev.createdAt) as string),
      timeLabel: strOr(ev.startTime) || undefined,
      location: strOr(ev.location) || undefined,
    }));

  // 9. Office Contact & Social Links — ONLY from DB
  const apiContact = (about.contactInfo || {}) as Record<string, string>;
  const brandingSocial = (rawBranding.socialLinks || {}) as Record<string, string>;
  const aboutSocial = (about.socialLinks || {}) as Record<string, string>;

  const contact = {
    officeAddress:
      strOr(wcContact.officeAddress) ||
      apiContact.officeAddress?.trim() ||
      apiContact.address?.trim() ||
      constituency,
    phone:
      strOr(wcContact.phone) ||
      apiContact.phone?.trim() ||
      strOr(tenantObj.mobileNumber),
    whatsapp:
      strOr(wcContact.whatsapp) ||
      strOr(wcSocialLinks.whatsapp) ||
      brandingSocial.whatsapp?.trim() ||
      aboutSocial.whatsapp?.trim() ||
      apiContact.phone?.trim(),
    email:
      strOr(wcContact.email) ||
      apiContact.email?.trim() ||
      strOr(tenantObj.email),
    mapUrl: strOr(wcContact.mapUrl),
  };

  const socialLinks = {
    facebook:
      strOr(wcSocialLinks.facebook) ||
      brandingSocial.facebook?.trim() ||
      aboutSocial.facebook?.trim(),
    twitter:
      strOr(wcSocialLinks.twitter) ||
      brandingSocial.twitter?.trim() ||
      aboutSocial.twitter?.trim(),
    youtube:
      strOr(wcSocialLinks.youtube) ||
      brandingSocial.youtube?.trim() ||
      aboutSocial.youtube?.trim(),
    instagram:
      strOr(wcSocialLinks.instagram) ||
      brandingSocial.instagram?.trim() ||
      aboutSocial.instagram?.trim(),
    whatsapp:
      strOr(wcSocialLinks.whatsapp) ||
      brandingSocial.whatsapp?.trim() ||
      aboutSocial.whatsapp?.trim(),
    website: strOr(wcSocialLinks.website) || undefined,
  };

  const enabledFeatures = Array.isArray(configRes?.enabledFeatures)
    ? (configRes.enabledFeatures as Array<{ key?: string }>)
        .map((f) => String(f?.key || "").trim().toLowerCase())
        .filter(Boolean)
    : undefined;

  const dLayout = DEFAULT_SITE_DATA.layout;
  const dHome = DEFAULT_SITE_DATA.homeTexts;
  const dPages = DEFAULT_SITE_DATA.pages;

  const layout = {
    navLabels: {
      home: strOr(wcNavLabels.home, dLayout.navLabels.home),
      about: strOr(wcNavLabels.about, dLayout.navLabels.about),
      gallery: strOr(wcNavLabels.gallery, dLayout.navLabels.gallery),
      schemes: strOr(wcNavLabels.schemes, dLayout.navLabels.schemes),
      social: strOr(wcNavLabels.social, dLayout.navLabels.social),
      connect: strOr(wcNavLabels.connect, dLayout.navLabels.connect),
    },
    headerCtaLabel: strOr(wcLayout.headerCtaLabel, dLayout.headerCtaLabel),
    mobileCtaLabel: strOr(wcLayout.mobileCtaLabel, dLayout.mobileCtaLabel),
    supportBarBadge: strOr(
      wcLayout.supportBarBadge,
      portalEnglishName ? `${portalEnglishName} Desk` : dLayout.supportBarBadge,
    ),
    supportBarTitle: strOr(wcLayout.supportBarTitle, dLayout.supportBarTitle),
    supportBarSubtitle: strOr(wcLayout.supportBarSubtitle, dLayout.supportBarSubtitle),
    supportBarCtaLabel: strOr(wcLayout.supportBarCtaLabel, dLayout.supportBarCtaLabel),
    exploreHeading: strOr(wcLayout.exploreHeading, dLayout.exploreHeading),
    schemesHeading: strOr(wcLayout.schemesHeading, dLayout.schemesHeading),
    officeContactHeading: strOr(wcLayout.officeContactHeading, dLayout.officeContactHeading),
    privacyLinkLabel: strOr(wcLayout.privacyLinkLabel, dLayout.privacyLinkLabel),
    supportLinkLabel: strOr(wcLayout.supportLinkLabel, dLayout.supportLinkLabel),
    whatsappFloatingEnabled: wcLayout.whatsappFloatingEnabled !== false,
  };

  const homeTexts = {
    heroKicker: strOr(
      wcHome.heroKicker,
      [portalName, constituency].filter(Boolean).join(" • "),
    ),
    heroPrimaryCta: strOr(wcHome.heroPrimaryCta, dHome.heroPrimaryCta),
    heroSecondaryCta: strOr(wcHome.heroSecondaryCta, dHome.heroSecondaryCta),
    aboutKicker: strOr(wcHome.aboutKicker, dHome.aboutKicker),
    aboutTitle: strOr(
      wcHome.aboutTitle,
      leaderName || portalName || dHome.aboutTitle,
    ),
    aboutHighlight1Title: strOr(wcHome.aboutHighlight1Title),
    aboutHighlight1Desc: strOr(wcHome.aboutHighlight1Desc),
    aboutHighlight2Title: strOr(wcHome.aboutHighlight2Title),
    aboutHighlight2Desc: strOr(wcHome.aboutHighlight2Desc),
    aboutCtaLabel: strOr(wcHome.aboutCtaLabel, dHome.aboutCtaLabel),
    achievementsKicker: strOr(wcHome.achievementsKicker, dHome.achievementsKicker),
    achievementsTitle: strOr(wcHome.achievementsTitle, dHome.achievementsTitle),
    achievementsSubtitle: strOr(wcHome.achievementsSubtitle),
    achievementsAllLabel: strOr(wcHome.achievementsAllLabel, dHome.achievementsAllLabel),
    newsKicker: strOr(wcHome.newsKicker, dHome.newsKicker),
    newsTitle: strOr(wcHome.newsTitle, dHome.newsTitle),
    newsSubtitle: strOr(wcHome.newsSubtitle),
    eventsKicker: strOr(wcHome.eventsKicker, dHome.eventsKicker),
    eventsTitle: strOr(wcHome.eventsTitle, dHome.eventsTitle),
    eventsSubtitle: strOr(wcHome.eventsSubtitle),
    timelineKicker: strOr(wcHome.timelineKicker, dHome.timelineKicker),
    timelineTitle: strOr(wcHome.timelineTitle, dHome.timelineTitle),
    timelineSubtitle: strOr(wcHome.timelineSubtitle),
    galleryKicker: strOr(wcHome.galleryKicker, dHome.galleryKicker),
    galleryTitle: strOr(wcHome.galleryTitle, dHome.galleryTitle),
    gallerySubtitle: strOr(wcHome.gallerySubtitle),
    galleryCtaLabel: strOr(wcHome.galleryCtaLabel, dHome.galleryCtaLabel),
    socialKicker: strOr(wcHome.socialKicker, dHome.socialKicker),
    socialTitle: strOr(wcHome.socialTitle, dHome.socialTitle),
    socialSubtitle: strOr(wcHome.socialSubtitle, dHome.socialSubtitle),
    socialCtaLabel: strOr(wcHome.socialCtaLabel, dHome.socialCtaLabel),
    schemesKicker: strOr(wcHome.schemesKicker, dHome.schemesKicker),
    schemesTitle: strOr(wcHome.schemesTitle, dHome.schemesTitle),
    schemesSubtitle: strOr(wcHome.schemesSubtitle),
    schemesCtaLabel: strOr(wcHome.schemesCtaLabel, dHome.schemesCtaLabel),
    schemesHelpBadge: strOr(wcHome.schemesHelpBadge, dHome.schemesHelpBadge),
    schemesHelpTitle: strOr(wcHome.schemesHelpTitle, dHome.schemesHelpTitle),
    schemesHelpDesc: strOr(wcHome.schemesHelpDesc),
    schemesHelpCta: strOr(wcHome.schemesHelpCta, dHome.schemesHelpCta),
  };

  const pages = {
    about: {
      bannerKicker: strOr(wcAbout.bannerKicker, dPages.about.bannerKicker),
      bannerTitle: strOr(wcAbout.bannerTitle, leaderName),
      bannerSubtitle: strOr(wcAbout.bannerSubtitle, subtitle),
      bioBadge: strOr(wcAbout.bioBadge, dPages.about.bioBadge),
      bioHeading: strOr(wcAbout.bioHeading, dPages.about.bioHeading),
      visionBadge: strOr(wcAbout.visionBadge, dPages.about.visionBadge),
      milestonesHeading: strOr(wcAbout.milestonesHeading, dPages.about.milestonesHeading),
      schemesBtnLabel: strOr(wcAbout.schemesBtnLabel, dPages.about.schemesBtnLabel),
      connectBtnLabel: strOr(wcAbout.connectBtnLabel, dPages.about.connectBtnLabel),
    },
    gallery: {
      bannerKicker: strOr(wcGallery.bannerKicker, dPages.gallery.bannerKicker),
      bannerTitle: strOr(wcGallery.bannerTitle, dPages.gallery.bannerTitle),
      bannerSubtitle: strOr(wcGallery.bannerSubtitle),
      allCategoryLabel: strOr(wcGallery.allCategoryLabel, dPages.gallery.allCategoryLabel),
      allTypeLabel: strOr(wcGallery.allTypeLabel, dPages.gallery.allTypeLabel),
      photosTypeLabel: strOr(wcGallery.photosTypeLabel, dPages.gallery.photosTypeLabel),
      videosTypeLabel: strOr(wcGallery.videosTypeLabel, dPages.gallery.videosTypeLabel),
      emptyMessage: strOr(wcGallery.emptyMessage, dPages.gallery.emptyMessage),
    },
    schemes: {
      bannerKicker: strOr(wcSchemes.bannerKicker, dPages.schemes.bannerKicker),
      bannerTitle: strOr(wcSchemes.bannerTitle, dPages.schemes.bannerTitle),
      bannerSubtitle: strOr(wcSchemes.bannerSubtitle),
      allCategoryLabel: strOr(wcSchemes.allCategoryLabel, dPages.schemes.allCategoryLabel),
    },
    social: {
      bannerKicker: strOr(wcSocial.bannerKicker, dPages.social.bannerKicker),
      bannerTitle: strOr(wcSocial.bannerTitle, dPages.social.bannerTitle),
      bannerSubtitle: strOr(wcSocial.bannerSubtitle),
      channelsPrompt: strOr(wcSocial.channelsPrompt, dPages.social.channelsPrompt),
      fbFollowLabel: strOr(wcSocial.fbFollowLabel, dPages.social.fbFollowLabel),
      igFollowLabel: strOr(wcSocial.igFollowLabel, dPages.social.igFollowLabel),
    },
    connect: {
      bannerKicker: strOr(wcConnect.bannerKicker, dPages.connect.bannerKicker),
      bannerTitle: strOr(wcConnect.bannerTitle, dPages.connect.bannerTitle),
      bannerSubtitle: strOr(wcConnect.bannerSubtitle),
      formBadge: strOr(wcConnect.formBadge, dPages.connect.formBadge),
      formHeading: strOr(wcConnect.formHeading, dPages.connect.formHeading),
      submitLabel: strOr(wcConnect.submitLabel, dPages.connect.submitLabel),
      officeBadge: strOr(wcConnect.officeBadge, dPages.connect.officeBadge),
      officeHeading: strOr(wcConnect.officeHeading, dPages.connect.officeHeading),
      socialHeading: strOr(wcConnect.socialHeading, dPages.connect.socialHeading),
      successMessage: strOr(wcConnect.successMessage, dPages.connect.successMessage),
    },
    privacy: {
      bannerKicker: strOr(wcPrivacy.bannerKicker, dPages.privacy.bannerKicker),
      bannerTitle: strOr(wcPrivacy.bannerTitle, dPages.privacy.bannerTitle),
      bannerSubtitle: strOr(wcPrivacy.bannerSubtitle),
      sections: Array.isArray(wcPrivacy.sections)
        ? (wcPrivacy.sections as Array<{ title: string; body: string }>)
        : [],
    },
  };

  const bioHighlights = Array.isArray(wcAbout.highlights)
    ? (wcAbout.highlights as Array<{ label: string; value: string }>)
    : [];

  return {
    tenantSlug: resolvedSlug,
    enabledFeatures,
    hasRemoteConfig: Boolean(configRes),
    branding: {
      portalName,
      portalEnglishName,
      leaderName,
      subtitle,
      party,
      constituency,
      designation,
      tagline,
      heroTitle,
      heroHighlight,
      heroDescription,
      logoUrl,
      faviconUrl,
      leaderPhotoUrl,
      primaryColor,
      secondaryColor,
      accentColor: secondaryColor,
      footerText:
        strOr(wcIdentity.footerText) ||
        strOr(rawBranding.footerText) ||
        `© ${new Date().getFullYear()} ${portalName}${leaderName ? ` — ${leaderName}` : ""}. All rights reserved.`,
      privacyPolicyContent: strOr(rawBranding.privacyPolicyContent),
    },
    impactStats,
    banners,
    bio: {
      previewParagraphs,
      fullParagraphs,
      visionTitle: strOr(wcAbout.visionTitle),
      visionText: apiMessage || strOr(wcAbout.visionText),
      highlights: bioHighlights,
    },
    achievements,
    timeline,
    gallery,
    schemes,
    news,
    events,
    contact,
    socialLinks,
    layout,
    homeTexts,
    pages,
  };
}

export async function submitConnectInquiry(
  payload: ConnectFormPayload,
  constituency?: string,
  successFallback?: string,
): Promise<{ ok: boolean; message: string }> {
  const ctx = getTenantRequestParams();
  const qs = ctx.slug
    ? `tenant=${encodeURIComponent(ctx.slug)}`
    : ctx.domain
      ? `domain=${encodeURIComponent(ctx.domain)}`
      : `tenant=${encodeURIComponent(DEFAULT_TENANT)}`;

  const url = `${API_BASE_URL.replace(/\/$/, "")}/public/inquiries?${qs}`;

  const formattedMessage = payload.subject.trim()
    ? `[${payload.subject.trim()}] ${payload.message.trim()}`
    : payload.message.trim();

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (ctx.slug) headers["x-tenant-slug"] = ctx.slug;
  if (ctx.domain) headers["x-tenant-domain"] = ctx.domain;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: payload.name.trim(),
        phone: payload.mobile.trim() || "Not provided",
        email: payload.email.trim(),
        constituency: constituency || undefined,
        message: formattedMessage,
        source: "demo-website",
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      return {
        ok: false,
        message:
          data?.message ||
          "Unable to send your message. Please try again.",
      };
    }

    return {
      ok: true,
      message:
        successFallback ||
        "Your message has been submitted successfully.",
    };
  } catch {
    return {
      ok: false,
      message:
        "Network connection error. Please try again.",
    };
  }
}
