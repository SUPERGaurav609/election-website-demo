import React from "react";
import Head from "next/head";
import { useSiteData } from "@/context/SiteDataContext";
import Header from "./Header";
import Footer from "./Footer";
import { WhatsAppIcon } from "./Icons";

interface LayoutProps {
  title?: string;
  description?: string;
  children: React.ReactNode;
}

export default function Layout({ title, description, children }: LayoutProps) {
  const { siteData } = useSiteData();
  const { branding, socialLinks } = siteData;

  const fullTitle = title
    ? `${title} | ${branding.portalEnglishName} — ${branding.leaderName}`
    : `${branding.portalName} (${branding.portalEnglishName}) — ${branding.leaderName}`;

  return (
    <>
      <Head>
        <title>{fullTitle}</title>
        <meta name="description" content={description || branding.tagline} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <div className="min-h-screen flex flex-col bg-white text-slate-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />

        {siteData.layout.whatsappFloatingEnabled && socialLinks.whatsapp && (
          <a
            href={socialLinks.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp Citizen Support"
            className="fixed bottom-5 right-5 z-30 h-12 w-12 rounded-full bg-[var(--brand-accent)] text-white shadow-lg flex items-center justify-center hover:scale-110 hover:bg-[var(--brand-primary)] transition-all duration-300"
          >
            <WhatsAppIcon className="h-6 w-6" />
          </a>
        )}
      </div>
    </>
  );
}
