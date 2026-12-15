import React from "react";
import { useSiteData } from "@/context/SiteDataContext";
import Layout from "@/components/Layout";
import InnerBanner from "@/components/InnerBanner";
import { Reveal } from "@/components/Motion";

export default function PrivacyPolicyPage() {
  const { siteData } = useSiteData();
  const { branding, contact, pages, layout } = siteData;
  const pPage = pages.privacy;

  const customBlocks = branding.privacyPolicyContent
    ? branding.privacyPolicyContent
        .split(/\n{2,}/)
        .map((b) => b.trim())
        .filter(Boolean)
    : [];

  const defaultSections = [
    {
      title: "1. Introduction & Organization",
      body: `This Privacy Policy governs the ${branding.portalEnglishName} (${branding.portalName}) public portal operated for ${branding.leaderName}${branding.constituency ? ` (${branding.constituency})` : ""}. We respect your privacy and are committed to safeguarding personal information shared through our portal.`,
    },
    {
      title: "2. Information We Collect",
      body: "When you submit an inquiry, suggestion, or grievance on the Connect page or interact with public services, we may collect your Name, Email Address, Mobile Number, Constituency/Ward details, and message content solely to respond to your request.",
    },
    {
      title: "3. How We Use Information",
      body: "Your contact details are used exclusively to address citizen grievances, coordinate public outreach programs, share verified updates on government schemes, and improve community services. We never sell or rent user data to third parties.",
    },
    {
      title: "4. Security & Authentication",
      body: "We apply industry-standard encryption and secure API access controls. Authentication workflows use time-bound OTP verification and strict role-based administrative permissions.",
    },
    {
      title: "5. User Rights & Child Safety",
      body: "Citizens may request correction or deletion of their submitted inquiry records at any time. This portal is intended for users aged 13 years and above.",
    },
    {
      title: "6. Data Protection Contact",
      body: `For any privacy-related concerns, please reach out to our office${contact.officeAddress ? ` at ${contact.officeAddress}` : ""}${contact.email ? `, Email: ${contact.email}` : ""}${contact.phone ? `, Phone: ${contact.phone}` : ""}.`,
    },
  ];

  const activeSections =
    pPage.sections && pPage.sections.length > 0 ? pPage.sections : defaultSections;

  return (
    <Layout title={pPage.bannerTitle}>
      <InnerBanner
        kicker={pPage.bannerKicker}
        title={pPage.bannerTitle}
        subtitle={pPage.bannerSubtitle || undefined}
        breadcrumbs={[
          { label: layout.navLabels.home, href: "/" },
          { label: pPage.bannerTitle },
        ]}
      />

      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="site-container max-w-4xl space-y-5">
          {customBlocks.length > 0
            ? customBlocks.map((block, idx) => (
                <Reveal key={idx} delayMs={Math.min(idx, 6) * 40}>
                  <article className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/90 hover:-translate-y-0.5 transition-transform">
                    <p className="text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
                      {block}
                    </p>
                  </article>
                </Reveal>
              ))
            : activeSections.map((sec, idx) => (
                <Reveal key={sec.title} delayMs={idx * 50}>
                  <article className="rounded-2xl bg-white p-6 shadow-sm border border-slate-200/90 hover:-translate-y-0.5 transition-transform">
                    <h2 className="text-lg sm:text-xl font-bold text-[var(--brand-primary)] mb-2">
                      {sec.title}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                      {sec.body}
                    </p>
                  </article>
                </Reveal>
              ))}
        </div>
      </section>
    </Layout>
  );
}
