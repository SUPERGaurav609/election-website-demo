export interface SocialLinks {
  facebook?: string;
  twitter?: string;
  instagram?: string;
  youtube?: string;
  whatsapp?: string;
  website?: string;
}

export interface ContactInfo {
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  officeAddress?: string;
  mapUrl?: string;
}

export interface LeaderBranding {
  portalName: string;
  portalEnglishName: string;
  leaderName: string;
  subtitle: string;
  party: string;
  constituency: string;
  designation: string;
  tagline: string;
  heroTitle: string;
  heroHighlight: string;
  heroDescription: string;
  logoUrl: string;
  faviconUrl?: string;
  leaderPhotoUrl: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor?: string;
  footerText: string;
  privacyPolicyContent: string;
}

export interface ImpactStat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

export interface BannerSlide {
  id: string;
  title: string;
  subtitle?: string;
  imageUrl: string;
  mobileImageUrl?: string;
  linkUrl?: string;
}

export interface LeaderBio {
  previewParagraphs: string[];
  fullParagraphs: string[];
  visionTitle: string;
  visionText: string;
  highlights: { label: string; value: string }[];
}

export interface AchievementItem {
  id: string;
  year: string;
  title: string;
  description: string;
  imageUrl: string;
  category?: string;
  status?: string;
  location?: string;
}

export interface TimelineItem {
  id: string;
  year: string;
  periodLabel: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  description?: string;
  type: "photo" | "video";
  url: string;
  thumbnailUrl?: string;
  category?: string;
  dateLabel: string;
}

export interface SchemeItem {
  id: string;
  title: string;
  category: string;
  status: "Ongoing" | "Upcoming" | "Completed";
  imageUrl: string;
  summary: string;
  eligibility: string[];
  documents: string[];
  process: string[];
  benefitsAndFees: string;
  officialUrl: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  imageUrl?: string;
  dateLabel: string;
}

export interface EventItem {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl?: string;
  dateLabel: string;
  timeLabel?: string;
  location?: string;
}

export interface WebsiteLayoutTexts {
  navLabels: {
    home: string;
    about: string;
    gallery: string;
    schemes: string;
    social: string;
    connect: string;
  };
  headerCtaLabel: string;
  mobileCtaLabel: string;
  supportBarBadge: string;
  supportBarTitle: string;
  supportBarSubtitle: string;
  supportBarCtaLabel: string;
  exploreHeading: string;
  schemesHeading: string;
  officeContactHeading: string;
  privacyLinkLabel: string;
  supportLinkLabel: string;
  whatsappFloatingEnabled: boolean;
}

export interface WebsiteHomeTexts {
  heroKicker: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutHighlight1Title: string;
  aboutHighlight1Desc: string;
  aboutHighlight2Title: string;
  aboutHighlight2Desc: string;
  aboutCtaLabel: string;
  achievementsKicker: string;
  achievementsTitle: string;
  achievementsSubtitle: string;
  achievementsAllLabel: string;
  newsKicker: string;
  newsTitle: string;
  newsSubtitle: string;
  eventsKicker: string;
  eventsTitle: string;
  eventsSubtitle: string;
  timelineKicker: string;
  timelineTitle: string;
  timelineSubtitle: string;
  galleryKicker: string;
  galleryTitle: string;
  gallerySubtitle: string;
  galleryCtaLabel: string;
  socialKicker: string;
  socialTitle: string;
  socialSubtitle: string;
  socialCtaLabel: string;
  schemesKicker: string;
  schemesTitle: string;
  schemesSubtitle: string;
  schemesCtaLabel: string;
  schemesHelpBadge: string;
  schemesHelpTitle: string;
  schemesHelpDesc: string;
  schemesHelpCta: string;
}

export interface WebsitePagesTexts {
  about: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    bioBadge: string;
    bioHeading: string;
    visionBadge: string;
    milestonesHeading: string;
    schemesBtnLabel: string;
    connectBtnLabel: string;
  };
  gallery: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    allCategoryLabel: string;
    allTypeLabel: string;
    photosTypeLabel: string;
    videosTypeLabel: string;
    emptyMessage: string;
  };
  schemes: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    allCategoryLabel: string;
  };
  social: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    channelsPrompt: string;
    fbFollowLabel: string;
    igFollowLabel: string;
  };
  connect: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    formBadge: string;
    formHeading: string;
    submitLabel: string;
    officeBadge: string;
    officeHeading: string;
    socialHeading: string;
    successMessage: string;
  };
  privacy: {
    bannerKicker: string;
    bannerTitle: string;
    bannerSubtitle: string;
    sections: Array<{ title: string; body: string }>;
  };
}

export interface SiteData {
  tenantSlug?: string;
  enabledFeatures?: string[];
  hasRemoteConfig?: boolean;
  branding: LeaderBranding;
  impactStats: ImpactStat[];
  banners: BannerSlide[];
  bio: LeaderBio;
  achievements: AchievementItem[];
  timeline: TimelineItem[];
  gallery: GalleryItem[];
  schemes: SchemeItem[];
  news: NewsItem[];
  events: EventItem[];
  contact: ContactInfo;
  socialLinks: SocialLinks;
  layout: WebsiteLayoutTexts;
  homeTexts: WebsiteHomeTexts;
  pages: WebsitePagesTexts;
}

export interface ConnectFormPayload {
  name: string;
  subject: string;
  email: string;
  mobile: string;
  message: string;
}
