import React from "react";
import { useSiteData } from "@/context/SiteDataContext";
import Layout from "@/components/Layout";
import InnerBanner from "@/components/InnerBanner";
import SocialMediaFeed from "@/components/SocialMediaFeed";
import {
  ExternalLinkIcon,
  FacebookIcon,
  InstagramIcon,
} from "@/components/Icons";

export default function SocialPage() {
  const { siteData } = useSiteData();
  const { socialLinks, pages, layout } = siteData;
  const socPage = pages.social;

  return (
    <Layout title={socPage.bannerTitle}>
      <InnerBanner
        kicker={socPage.bannerKicker}
        title={socPage.bannerTitle}
        subtitle={socPage.bannerSubtitle}
        breadcrumbs={[{ label: layout.navLabels.home, href: "/" }, { label: layout.navLabels.social }]}
      />

      {/* Official Handles Quick Links */}
      {(socialLinks.facebook || socialLinks.instagram) && (
        <section className="py-5 bg-[#F8FAFC] border-b border-slate-200/80">
          <div className="site-container flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-bold text-[var(--brand-primary)]">
              {socPage.channelsPrompt}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--brand-primary)] text-white text-xs sm:text-sm font-bold hover:bg-[var(--brand-primary-dark)] transition-colors"
                >
                  <FacebookIcon className="h-4 w-4" />
                  <span>{socPage.fbFollowLabel}</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              )}

              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--brand-accent)] text-white text-xs sm:text-sm font-bold hover:bg-[var(--brand-accent-dark)] transition-colors"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{socPage.igFollowLabel}</span>
                  <ExternalLinkIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </section>
      )}

      <SocialMediaFeed
        initialLimit={9}
        sectionClassName="py-12 sm:py-16 bg-white"
      />
    </Layout>
  );
}
