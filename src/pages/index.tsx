import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSiteData } from "@/context/SiteDataContext";
import Layout from "@/components/Layout";
import HeroBannerCarousel from "@/components/HeroBannerCarousel";
import SectionHeading from "@/components/SectionHeading";
import GalleryLightbox from "@/components/GalleryLightbox";
import SocialMediaFeed from "@/components/SocialMediaFeed";
import { CountUp, Reveal } from "@/components/Motion";
import {
  AchievementCard,
  EventCard,
  GalleryCard,
  NewsCard,
  SchemeCard,
} from "@/components/Cards";
import {
  ArrowRightIcon,
  AwardIcon,
  BuildingIcon,
  CalendarIcon,
  CheckCircleIcon,
  NewspaperIcon,
  PhotoIcon,
  SparklesIcon,
  TimelineIcon,
  UserIcon,
} from "@/components/Icons";

export default function HomePage() {
  const { siteData } = useSiteData();
  const {
    branding,
    impactStats,
    banners,
    bio,
    achievements,
    timeline,
    gallery,
    schemes,
    news,
    events,
    homeTexts,
  } = siteData;

  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);
  const [selectedAchCat, setSelectedAchCat] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const leaderPhotoSrc =
    failedPhotoUrl === branding.leaderPhotoUrl
      ? ""
      : branding.leaderPhotoUrl || "";

  const hasFeature = (key: string) =>
    !siteData.hasRemoteConfig ||
    !siteData.enabledFeatures?.length ||
    siteData.enabledFeatures.includes(key);

  const achCategories = useMemo(() => {
    const set = new Set<string>(["All"]);
    achievements.forEach((a) => {
      if (a.category) set.add(a.category);
    });
    return Array.from(set);
  }, [achievements]);

  const visibleAchievements = useMemo(() => {
    const filtered =
      selectedAchCat === "All"
        ? achievements
        : achievements.filter((a) => a.category === selectedAchCat);
    return filtered.slice(0, 6);
  }, [achievements, selectedAchCat]);

  const bentoGallery = gallery.slice(0, 5);
  const showGallerySection = hasFeature("gallery") && bentoGallery.length > 0;
  const visibleNews = hasFeature("news") ? news.slice(0, 6) : [];
  const visibleEvents = hasFeature("events") ? events.slice(0, 6) : [];
  const roleLabel = [branding.designation, branding.party]
    .filter(Boolean)
    .join(" • ");
  const showAboutSection = Boolean(
    leaderPhotoSrc ||
      bio.previewParagraphs.length > 0 ||
      homeTexts.aboutHighlight1Title ||
      homeTexts.aboutHighlight2Title ||
      homeTexts.aboutTitle
  );

  return (
    <Layout>
      {/* 1. Light & Airy Split Hero Showcase (2 colors, zero gradients) */}
      <section className="relative overflow-hidden bg-[#F8FAFC] border-b border-slate-200/80">
        <div aria-hidden="true" className="absolute inset-0 subtle-dot-bg opacity-65" />
        <div
          aria-hidden="true"
          className="absolute -top-20 -left-16 h-64 w-64 rounded-full bg-[var(--brand-primary-tint)]/70 animate-float-gentle"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 right-8 h-72 w-72 rounded-full bg-[var(--brand-accent-tint)]/70"
        />

        <div className="site-container relative z-10 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Copy & CTAs */}
            <div className="lg:col-span-6 space-y-6 animate-fade-slide-up">
              {homeTexts.heroKicker && (
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] text-xs font-bold text-[var(--brand-accent)]">
                  <SparklesIcon className="h-3.5 w-3.5" />
                  <span>{homeTexts.heroKicker}</span>
                </div>
              )}

              {(branding.heroTitle || branding.heroHighlight || branding.leaderName) && (
                <h1 className="text-3xl sm:text-5xl lg:text-[48px] font-extrabold leading-[1.16] tracking-tight text-[var(--brand-primary)]">
                  {branding.heroTitle || branding.leaderName}{" "}
                  {branding.heroHighlight && (
                    <span className="text-[var(--brand-accent)] underline decoration-[var(--brand-accent-border)] decoration-4 underline-offset-4">
                      {branding.heroHighlight}
                    </span>
                  )}
                </h1>
              )}

              {branding.heroDescription && (
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  {branding.heroDescription}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Link
                  href="/schemes"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent-dark)] hover:-translate-y-0.5 transition-all duration-200 group"
                >
                  <span>{homeTexts.heroPrimaryCta}</span>
                  <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href="/connect"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[var(--brand-primary)] text-sm font-bold border border-[var(--brand-primary-border)] hover:bg-[var(--brand-primary)] hover:text-white hover:border-[var(--brand-primary)] transition-all duration-200"
                >
                  <span>{homeTexts.heroSecondaryCta}</span>
                </Link>
              </div>

              {/* Clean Animated Impact Counter Cards */}
              {impactStats.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-200">
                  {impactStats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-2xl bg-white border border-slate-200/90 px-3.5 py-3 shadow-xs hover:-translate-y-1 hover:border-[var(--brand-accent-border)] hover:shadow-md transition-all duration-300"
                    >
                      <p className="text-lg sm:text-xl font-extrabold text-[var(--brand-primary)]">
                        <CountUp
                          end={stat.value}
                          prefix={stat.prefix}
                          suffix={stat.suffix}
                        />
                      </p>
                      <p className="text-[11px] font-medium text-slate-500 mt-0.5">
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Hero Carousel Frame */}
            <div className="lg:col-span-6 animate-fade-slide-up">
              {banners.length > 0 ? (
                <HeroBannerCarousel banners={banners} />
              ) : (
                <div className="rounded-3xl overflow-hidden border-4 border-white bg-white shadow-xl p-8 text-center">
                  <div className="mx-auto h-36 w-36 rounded-full overflow-hidden bg-[var(--brand-primary-soft)] border-4 border-[var(--brand-accent-border)] flex items-center justify-center mb-4">
                    {leaderPhotoSrc ? (
                      <img
                        src={leaderPhotoSrc}
                        alt={branding.leaderName}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <span className="text-4xl font-extrabold text-[var(--brand-primary)]">
                        {(branding.leaderName || "P").charAt(0)}
                      </span>
                    )}
                  </div>
                  <h2 className="text-2xl font-extrabold text-[var(--brand-primary)]">
                    {branding.leaderName || branding.portalName}
                  </h2>
                  {branding.subtitle && (
                    <p className="text-sm font-semibold text-[var(--brand-accent)] mt-1">
                      {branding.subtitle}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. About & Vision Showcase */}
      {showAboutSection && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <Reveal direction="left" className="lg:col-span-5">
                <div className="relative max-w-md mx-auto group">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-3 rounded-3xl bg-[var(--brand-accent-tint)] -rotate-2 group-hover:rotate-0 transition-transform duration-500"
                  />
                  <div className="relative rounded-3xl overflow-hidden bg-slate-100 border-2 border-white shadow-xl">
                    {leaderPhotoSrc ? (
                      <img
                        src={leaderPhotoSrc}
                        alt={branding.leaderName}
                        onError={() => setFailedPhotoUrl(branding.leaderPhotoUrl)}
                        className="w-full aspect-[4/4.2] object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    ) : (
                      <div className="w-full aspect-[4/4.2] bg-[var(--brand-primary-soft)] flex items-center justify-center">
                        <span className="h-28 w-28 rounded-full bg-[var(--brand-primary)] text-white text-4xl font-extrabold flex items-center justify-center">
                          {(branding.leaderName || branding.portalName || "L").charAt(0)}
                        </span>
                      </div>
                    )}
                    {(branding.leaderName || roleLabel) && (
                      <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 backdrop-blur-md p-4 shadow-lg border border-slate-100">
                        {branding.leaderName && (
                          <p className="text-base font-extrabold text-[var(--brand-primary)]">
                            {branding.leaderName}
                          </p>
                        )}
                        {roleLabel && (
                          <p className="text-xs font-bold text-[var(--brand-accent)] mt-0.5">
                            {roleLabel}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>

              <Reveal direction="right" className="lg:col-span-7 space-y-6">
                <SectionHeading
                  kicker={homeTexts.aboutKicker}
                  title={homeTexts.aboutTitle || branding.leaderName}
                  icon={<UserIcon className="h-3.5 w-3.5" />}
                />

                {bio.previewParagraphs.length > 0 && (
                  <div className="space-y-4 text-slate-600 text-base leading-relaxed -mt-4">
                    {bio.previewParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}

                {(homeTexts.aboutHighlight1Title || homeTexts.aboutHighlight2Title) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    {homeTexts.aboutHighlight1Title && (
                      <div className="rounded-2xl bg-[var(--brand-primary-soft)] p-4 border border-[var(--brand-primary-border)] flex items-start gap-3 hover:-translate-y-1 transition-transform duration-300">
                        <CheckCircleIcon className="h-5 w-5 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-bold text-[var(--brand-primary)]">
                            {homeTexts.aboutHighlight1Title}
                          </p>
                          {homeTexts.aboutHighlight1Desc && (
                            <p className="text-xs text-slate-600 mt-0.5">
                              {homeTexts.aboutHighlight1Desc}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                    {homeTexts.aboutHighlight2Title && (
                      <div className="rounded-2xl bg-[var(--brand-accent-soft)] p-4 border border-[var(--brand-accent-border)] flex items-start gap-3 hover:-translate-y-1 transition-transform duration-300">
                        <CheckCircleIcon className="h-5 w-5 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-bold text-[var(--brand-primary)]">
                            {homeTexts.aboutHighlight2Title}
                          </p>
                          {homeTexts.aboutHighlight2Desc && (
                            <p className="text-xs text-slate-600 mt-0.5">
                              {homeTexts.aboutHighlight2Desc}
                            </p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="pt-2">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[var(--brand-primary)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent)] transition-colors duration-300 group"
                  >
                    <span>{homeTexts.aboutCtaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      {/* 3. Key Achievements Grid with Animated Cards */}
      {visibleAchievements.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#F8FAFC] border-y border-slate-200/70">
          <div className="site-container">
            <Reveal>
              <SectionHeading
                kicker={homeTexts.achievementsKicker}
                title={homeTexts.achievementsTitle}
                subtitle={homeTexts.achievementsSubtitle}
                icon={<AwardIcon className="h-3.5 w-3.5" />}
              />
            </Reveal>

            <div className="flex flex-wrap gap-2 mb-8">
              {achCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedAchCat(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    selectedAchCat === cat
                      ? "bg-[var(--brand-primary)] text-white shadow-sm"
                      : "bg-white text-slate-600 border border-slate-200 hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)]"
                  }`}
                >
                  {cat === "All" ? homeTexts.achievementsAllLabel : cat}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleAchievements.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 75}>
                  <AchievementCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Journey Through Time — Clean Stepped Timeline */}
      {timeline.length > 0 && (
        <section className="py-16 sm:py-20 bg-white">
          <div className="site-container">
            <Reveal>
              <SectionHeading
                kicker={homeTexts.timelineKicker}
                title={homeTexts.timelineTitle}
                subtitle={homeTexts.timelineSubtitle}
                icon={<TimelineIcon className="h-3.5 w-3.5" />}
              />
            </Reveal>

            <div className="relative space-y-6 lg:space-y-8">
              <div
                aria-hidden="true"
                className="hidden md:block absolute left-6 top-6 bottom-6 w-0.5 bg-[var(--brand-primary-border)]"
              />

              {timeline.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 100}>
                  <article className="relative md:pl-16 group">
                    <span className="hidden md:flex absolute left-1.5 top-6 h-10 w-10 rounded-full bg-[var(--brand-primary)] group-hover:bg-[var(--brand-accent)] text-white text-xs font-extrabold items-center justify-center ring-4 ring-white shadow transition-colors duration-300">
                      {item.year}
                    </span>

                    <div className="rounded-2xl bg-[#F8FAFC] group-hover:bg-white border border-slate-200/90 group-hover:border-[var(--brand-accent-border)] group-hover:shadow-xl group-hover:-translate-y-1 transition-all duration-300 overflow-hidden grid grid-cols-1 md:grid-cols-12">
                      {item.imageUrl && (
                        <div className="md:col-span-4 h-48 md:h-auto bg-slate-200 overflow-hidden">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                        </div>
                      )}
                      <div className={`${item.imageUrl ? "md:col-span-8" : "md:col-span-12"} p-6 flex flex-col justify-center`}>
                        {item.periodLabel && (
                          <span className="self-start px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] text-[var(--brand-accent)] text-xs font-bold mb-2.5">
                            {item.periodLabel}
                          </span>
                        )}
                        <h3 className="text-lg sm:text-xl font-bold text-[var(--brand-primary)] group-hover:text-[var(--brand-accent)] transition-colors mb-2">
                          {item.title}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Light & Animated Bento Media Gallery */}
      {showGallerySection && (
        <section className="py-16 sm:py-20 bg-[var(--brand-primary-soft)] border-y border-[var(--brand-primary-border)]">
          <div className="site-container">
            <Reveal>
              <SectionHeading
                kicker={homeTexts.galleryKicker}
                title={homeTexts.galleryTitle}
                subtitle={homeTexts.gallerySubtitle}
                icon={<PhotoIcon className="h-3.5 w-3.5" />}
                action={
                  <Link
                    href="/gallery"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent-dark)] hover:-translate-y-0.5 transition-all group"
                  >
                    <span>{homeTexts.galleryCtaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                }
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {bentoGallery.map((item, idx) => (
                <Reveal
                  key={item.id}
                  direction="scale"
                  delayMs={idx * 85}
                  className={idx === 0 ? "sm:col-span-2 lg:row-span-2" : ""}
                >
                  <GalleryCard
                    item={item}
                    featured={idx === 0}
                    onClick={() => setLightboxIndex(idx)}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Admin Panel News & Citizen Updates */}
      {visibleNews.length > 0 && (
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200/70">
          <div className="site-container">
            <Reveal>
              <SectionHeading
                kicker={homeTexts.newsKicker}
                title={homeTexts.newsTitle}
                subtitle={homeTexts.newsSubtitle}
                icon={<NewspaperIcon className="h-3.5 w-3.5" />}
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleNews.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 75}>
                  <NewsCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Admin Panel Upcoming Events & Karyakram */}
      {visibleEvents.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#F8FAFC] border-b border-slate-200/70">
          <div className="site-container">
            <Reveal>
              <SectionHeading
                kicker={homeTexts.eventsKicker}
                title={homeTexts.eventsTitle}
                subtitle={homeTexts.eventsSubtitle}
                icon={<CalendarIcon className="h-3.5 w-3.5" />}
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleEvents.map((item, idx) => (
                <Reveal key={item.id} delayMs={idx * 75}>
                  <EventCard item={item} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 8. Live Facebook & Instagram Social Media Feed */}
      <SocialMediaFeed initialLimit={6} showFullWallLink />

      {/* 7. Balanced 3x2 Citizen Welfare Schemes Grid */}
      {schemes.length > 0 && (
        <section className="py-16 sm:py-20 bg-[#F8FAFC] border-t border-slate-200/70">
          <div className="site-container">
            <Reveal>
              <SectionHeading
                kicker={homeTexts.schemesKicker}
                title={homeTexts.schemesTitle}
                subtitle={homeTexts.schemesSubtitle}
                icon={<BuildingIcon className="h-3.5 w-3.5" />}
                action={
                  <Link
                    href="/schemes"
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent-dark)] transition-colors group"
                  >
                    <span>{homeTexts.schemesCtaLabel}</span>
                    <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                }
              />
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {schemes.map((scheme, idx) => (
                <Reveal key={scheme.id} delayMs={idx * 70}>
                  <SchemeCard scheme={scheme} />
                </Reveal>
              ))}

              {/* Scheme Help Desk CTA */}
              <Reveal delayMs={350}>
                <div className="rounded-2xl bg-[var(--brand-primary)] text-white p-6 flex flex-col justify-between h-full shadow-sm hover:-translate-y-2 hover:shadow-xl transition-all duration-300 border border-white/15">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold mb-4">
                      {homeTexts.schemesHelpBadge}
                    </span>
                    <h3 className="text-xl font-extrabold leading-snug">
                      {homeTexts.schemesHelpTitle}
                    </h3>
                    <p className="mt-3 text-sm text-white/85 leading-relaxed">
                      {homeTexts.schemesHelpDesc}
                    </p>
                  </div>

                  <Link
                    href="/connect"
                    className="mt-6 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--brand-accent)] text-white text-sm font-bold hover:bg-[var(--brand-accent-dark)] transition-colors group"
                  >
                    <span>{homeTexts.schemesHelpCta}</span>
                    <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      <GalleryLightbox
        items={gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </Layout>
  );
}
