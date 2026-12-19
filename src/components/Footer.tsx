import React from "react";
import Link from "next/link";
import { useSiteData } from "@/context/SiteDataContext";
import {
  ArrowRightIcon,
  ChevronRightIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "./Icons";

export default function Footer() {
  const { siteData } = useSiteData();
  const { branding, contact, socialLinks, schemes, layout } = siteData;

  const quickLinks = [
    { label: layout.navLabels.home, href: "/" },
    { label: layout.navLabels.about, href: "/about" },
    { label: layout.navLabels.gallery, href: "/gallery" },
    { label: layout.navLabels.schemes, href: "/schemes" },
    { label: layout.navLabels.social, href: "/social" },
    { label: layout.navLabels.connect, href: "/connect" },
  ];

  const socialButtons = [
    {
      name: "Facebook",
      href: socialLinks.facebook || "",
      icon: <FacebookIcon className="h-4 w-4" />,
    },
    {
      name: "X (Twitter)",
      href: socialLinks.twitter || "",
      icon: <XTwitterIcon className="h-4 w-4" />,
    },
    {
      name: "YouTube",
      href: socialLinks.youtube || "",
      icon: <YouTubeIcon className="h-4 w-4" />,
    },
    {
      name: "Instagram",
      href: socialLinks.instagram || "",
      icon: <InstagramIcon className="h-4 w-4" />,
    },
  ].map((item) => ({ ...item, href: item.href || "/social" }));

  return (
    <footer
      className="bg-slate-900 text-white/90 border-t-4 border-[var(--brand-accent)]"
      style={{
        backgroundColor: "#0F172A",
        borderTopColor: (branding as any)?.primaryColor || (branding as any)?.accentColor || undefined,
      }}
    >
      {/* Clean Pre-Footer Citizen Support Bar */}
      <div className="bg-[var(--brand-primary-soft)] border-b border-[var(--brand-primary-border)]">
        <div className="site-container py-8">
          <div className="rounded-2xl bg-white border border-slate-200/90 shadow-sm p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-block px-3 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] text-[var(--brand-accent)] text-[11px] font-bold uppercase tracking-wider">
                {layout.supportBarBadge}
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-[var(--brand-primary)] mt-2">
                {layout.supportBarTitle}
              </h3>
              <p className="text-sm text-slate-600 mt-1">
                {layout.supportBarSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/connect"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent-dark)] hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <span>{layout.supportBarCtaLabel}</span>
                <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              {contact.phone && (
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] text-sm font-bold border border-[var(--brand-primary-border)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
                >
                  <PhoneIcon className="h-4 w-4" />
                  <span>{contact.phone}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Executive 4-Column Footer */}
      <div className="site-container py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Column 1: Brand Summary */}
          <div className="lg:col-span-4 space-y-4">
            {(branding.portalName || branding.portalEnglishName) && (
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--brand-primary-dark)] border border-white/15 text-white/95 text-xs font-bold">
                {branding.portalName && <span>{branding.portalName}</span>}
                {branding.portalName && branding.portalEnglishName && <span>•</span>}
                {branding.portalEnglishName && <span>{branding.portalEnglishName}</span>}
              </div>
            )}

            <h4 className="text-2xl font-extrabold text-white">
              {branding.leaderName || branding.portalName}
            </h4>
            {branding.subtitle && (
              <p className="text-xs font-semibold text-white/75">
                {branding.subtitle}
              </p>
            )}
            {branding.tagline && (
              <p className="text-sm text-white/85 leading-relaxed max-w-sm">
                {branding.tagline}
              </p>
            )}

            {socialButtons.length > 0 && (
              <div className="flex items-center gap-2.5 pt-2">
                {socialButtons.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className="h-10 w-10 rounded-full bg-[var(--brand-primary-dark)] text-white border border-white/15 flex items-center justify-center hover:bg-slate-600 hover:border-slate-500 hover:-translate-y-1 transition-all duration-200"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 pb-2 border-b border-white/15 inline-block">
              {layout.exploreHeading}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors"
                  >
                    <ChevronRightIcon className="h-3.5 w-3.5 text-[var(--brand-accent)] group-hover:translate-x-1 transition-transform" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Citizen Schemes */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4 pb-2 border-b border-white/15 inline-block">
              {layout.schemesHeading}
            </h4>
            <ul className="space-y-2.5 text-sm">
              {schemes.slice(0, 5).map((scheme) => (
                <li key={scheme.id}>
                  <Link
                    href={`/schemes/${scheme.id}`}
                    className="group inline-flex items-start gap-2 text-white/85 hover:text-white transition-colors"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)] shrink-0 mt-2 group-hover:scale-125 transition-transform" />
                    <span className="line-clamp-1">{scheme.title}</span>
                  </Link>
                </li>
              ))}
              {schemes.length === 0 && (
                <li className="text-xs text-white/70">
                  Citizen welfare updates will appear here.
                </li>
              )}
            </ul>
          </div>

          {/* Column 4: Framed Office Contact Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl bg-[var(--brand-primary-dark)] border border-white/15 p-5 space-y-3.5">
              <h4 className="text-sm font-bold uppercase tracking-wider text-white">
                {layout.officeContactHeading}
              </h4>

              {contact.officeAddress && (
                <div className="flex items-start gap-2.5 text-xs sm:text-sm text-white/90">
                  <MapPinIcon className="h-4 w-4 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{contact.officeAddress}</span>
                </div>
              )}

              {contact.phone && (
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                  <PhoneIcon className="h-4 w-4 text-[var(--brand-accent)] shrink-0" />
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {contact.phone}
                  </a>
                </div>
              )}

              {contact.email && (
                <div className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                  <MailIcon className="h-4 w-4 text-[var(--brand-accent)] shrink-0" />
                  <a
                    href={`mailto:${contact.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {contact.email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="bg-[var(--brand-primary-dark)] border-t border-white/15">
        <div className="site-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/80">
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              {layout.privacyLinkLabel}
            </Link>
            <Link
              href="/connect"
              className="hover:text-white transition-colors"
            >
              {layout.supportLinkLabel}
            </Link>
          </div>
          <p className="text-center sm:text-right">{branding.footerText}</p>
        </div>
      </div>
    </footer>
  );
}
