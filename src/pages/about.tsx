import React, { useState } from "react";
import Link from "next/link";
import { useSiteData } from "@/context/SiteDataContext";
import Layout from "@/components/Layout";
import InnerBanner from "@/components/InnerBanner";
import { Reveal } from "@/components/Motion";
import { ArrowRightIcon } from "@/components/Icons";

export default function AboutPage() {
  const { siteData } = useSiteData();
  const { branding, bio, timeline, pages, layout } = siteData;
  const aboutPage = pages.about;

  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);
  const photoSrc =
    failedPhotoUrl === branding.leaderPhotoUrl
      ? ""
      : branding.leaderPhotoUrl || "";

  return (
    <Layout title="About">
      <InnerBanner
        kicker={aboutPage.bannerKicker}
        title={aboutPage.bannerTitle || branding.leaderName}
        subtitle={aboutPage.bannerSubtitle || branding.subtitle}
        breadcrumbs={[{ label: layout.navLabels.home, href: "/" }, { label: layout.navLabels.about }]}
      />

      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="rounded-3xl bg-white border border-slate-200/90 p-6 shadow-sm">
                <div className="aspect-[4/4.2] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 mb-5 flex items-center justify-center">
                  {photoSrc ? (
                    <img
                      src={photoSrc}
                      alt={branding.leaderName}
                      onError={() => setFailedPhotoUrl(branding.leaderPhotoUrl)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="h-24 w-24 rounded-full bg-[var(--brand-primary)] text-white text-3xl font-extrabold flex items-center justify-center">
                      {(branding.leaderName || "L").charAt(0)}
                    </span>
                  )}
                </div>

                <h2 className="text-2xl font-extrabold text-[var(--brand-primary)]">
                  {branding.leaderName}
                </h2>
                <p className="text-sm font-bold text-[var(--brand-accent)] mt-1">
                  {branding.designation}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {branding.party}{branding.constituency ? ` • ${branding.constituency}` : ""}
                </p>

                <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                  {branding.tagline}
                </p>

                {bio.highlights.length > 0 && (
                  <div className="grid grid-cols-2 gap-3 mt-5">
                    {bio.highlights.map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-xl bg-[var(--brand-primary-soft)] p-3 border border-[var(--brand-primary-border)] text-center hover:-translate-y-0.5 transition-transform"
                      >
                        <p className="text-base font-extrabold text-[var(--brand-primary)]">
                          {stat.value}
                        </p>
                        <p className="text-[11px] font-medium text-slate-600 mt-0.5">
                          {stat.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </aside>

                <div className="lg:col-span-8 space-y-8 min-w-0">
              {bio.fullParagraphs.length > 0 && (
                <Reveal>
                  <div className="rounded-3xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-8">
                    <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] text-[var(--brand-accent)] text-xs font-bold uppercase tracking-wider mb-3">
                      {aboutPage.bioBadge}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--brand-primary)] mb-5">
                      {aboutPage.bioHeading}
                    </h2>

                    <div className="space-y-4 text-slate-600 text-base leading-relaxed break-words">
                      {bio.fullParagraphs.map((paragraph, idx) => (
                        <p key={idx}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {bio.visionText && (
                <Reveal delayMs={80}>
                  <div className="rounded-3xl bg-[var(--brand-primary)] text-white p-6 sm:p-8 shadow-sm">
                    <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold uppercase tracking-wider mb-3">
                      {aboutPage.visionBadge}
                    </span>
                    {bio.visionTitle && (
                      <h3 className="text-xl sm:text-2xl font-extrabold mb-3">
                        {bio.visionTitle}
                      </h3>
                    )}
                    <p className="text-white/90 leading-relaxed break-words">
                      {bio.visionText}
                    </p>
                  </div>
                </Reveal>
              )}

              <Reveal delayMs={120}>
                <div className="rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 shadow-sm">
                  {timeline.length > 0 && (
                    <>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--brand-primary)] mb-5">
                        {aboutPage.milestonesHeading}
                      </h3>
                      <div className="space-y-4">
                        {timeline.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-2xl bg-[#F8FAFC] p-4 border border-slate-200/80 hover:border-[var(--brand-accent-border)] hover:-translate-y-0.5 transition-all flex flex-col sm:flex-row sm:items-center gap-4"
                          >
                            <span className="self-start shrink-0 px-3.5 py-1 rounded-full bg-[var(--brand-primary)] text-white text-xs font-bold">
                              {item.periodLabel}
                            </span>
                            <div className="min-w-0">
                              <h4 className="font-bold text-[var(--brand-primary)]">
                                {item.title}
                              </h4>
                              <p className="text-sm text-slate-600 mt-1">
                                {item.description}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  )}

                  <div className={`${timeline.length > 0 ? "mt-7" : ""} flex flex-wrap gap-3`}>
                    <Link
                      href="/schemes"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--brand-primary)] text-white text-sm font-bold hover:bg-[var(--brand-primary-dark)] transition-colors"
                    >
                      <span>{aboutPage.schemesBtnLabel}</span>
                    </Link>
                    <Link
                      href="/connect"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent-dark)] transition-colors group"
                    >
                      <span>{aboutPage.connectBtnLabel}</span>
                      <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
