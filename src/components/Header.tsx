import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSiteData } from "@/context/SiteDataContext";
import {
  ArrowRightIcon,
  CloseIcon,
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  XTwitterIcon,
  YouTubeIcon,
} from "./Icons";

// Navigation labels are dynamically sourced from siteData.layout.navLabels

export default function Header() {
  const router = useRouter();
  const { siteData } = useSiteData();
  const { branding, contact, socialLinks, layout } = siteData;

  const navItems = [
    { label: layout.navLabels.home, href: "/" },
    { label: layout.navLabels.about, href: "/about" },
    { label: layout.navLabels.gallery, href: "/gallery" },
    { label: layout.navLabels.schemes, href: "/schemes" },
    { label: layout.navLabels.social, href: "/social" },
    { label: layout.navLabels.connect, href: "/connect" },
  ];

  const [isScrolled, setIsScrolled] = useState(false);
  const [openedAtPath, setOpenedAtPath] = useState<string | null>(null);
  const [failedPhotoUrl, setFailedPhotoUrl] = useState<string | null>(null);

  const mobileMenuOpen = openedAtPath === router.pathname;
  const avatarSrc =
    failedPhotoUrl === branding.leaderPhotoUrl
      ? ""
      : branding.leaderPhotoUrl || "";

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isItemActive = (href: string) => {
    if (href === "/") return router.pathname === "/";
    return router.pathname === href || router.pathname.startsWith(`${href}/`);
  };

  const visibleNavItems = navItems.filter((item) => {
    if (!siteData.hasRemoteConfig || !siteData.enabledFeatures?.length) return true;
    if (item.href === "/gallery" && siteData.gallery.length === 0) {
      return siteData.enabledFeatures.includes("gallery");
    }
    return true;
  });

  return (
    <>
      {/* Clean Solid Theme Primary Top Utility Strip */}
      <div className="hidden lg:block bg-[var(--brand-primary)] text-white/90">
        <div className="site-container h-9 flex items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-2 font-semibold text-white">
              <span className="h-2 w-2 rounded-full bg-[var(--brand-accent)] animate-pulse" />
              {branding.constituency || branding.portalName}
            </span>
          </div>

          <div className="flex items-center gap-5">
            {contact.phone && (
              <a
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <PhoneIcon className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                <span>{contact.phone}</span>
              </a>
            )}
            {contact.email && (
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <MailIcon className="h-3.5 w-3.5 text-[var(--brand-accent)]" />
                <span>{contact.email}</span>
              </a>
            )}
            <div className="flex items-center gap-2.5 pl-3 border-l border-white/15">
              {socialLinks.facebook && (
                <a
                  href={socialLinks.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  <FacebookIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {socialLinks.twitter && (
                <a
                  href={socialLinks.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  <XTwitterIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {socialLinks.youtube && (
                <a
                  href={socialLinks.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  <YouTubeIcon className="h-3.5 w-3.5" />
                </a>
              )}
              {socialLinks.instagram && (
                <a
                  href={socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="text-white/75 hover:text-white transition-colors"
                >
                  <InstagramIcon className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Light Navbar */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-md shadow-slate-900/5 border-b border-slate-200"
            : "bg-white border-b border-slate-100"
        }`}
      >
        <div className="site-container h-16 lg:h-[74px] flex items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-3 min-w-0 group focus:outline-none"
          >
            <div className="h-11 w-11 lg:h-12 lg:w-12 rounded-full p-0.5 bg-[var(--brand-accent-tint)] ring-2 ring-[var(--brand-accent-border)] shrink-0 group-hover:scale-105 transition-transform duration-300">
              {avatarSrc ? (
                <img
                  src={avatarSrc}
                  alt={branding.leaderName}
                  onError={() => setFailedPhotoUrl(branding.leaderPhotoUrl)}
                  className="h-full w-full rounded-full object-cover bg-white"
                />
              ) : (
                <div className="h-full w-full rounded-full bg-[var(--brand-primary)] text-white flex items-center justify-center font-extrabold text-base">
                  {(branding.leaderName || branding.portalName || "P").charAt(0)}
                </div>
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-extrabold text-[var(--brand-primary)] truncate">
                  {branding.leaderName || branding.portalName}
                </span>
                {branding.portalEnglishName && (
                  <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] text-[var(--brand-accent)] text-[10px] font-bold tracking-wide uppercase">
                    {branding.portalEnglishName}
                  </span>
                )}
              </div>
              {branding.subtitle && branding.subtitle !== branding.leaderName && (
                <p className="text-[11px] sm:text-xs font-medium text-slate-500 truncate">
                  {branding.subtitle}
                </p>
              )}
            </div>
          </Link>

          <nav aria-label="Main" className="hidden lg:flex items-center gap-1">
            {visibleNavItems.map((item) => {
              const active = isItemActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                    active
                      ? "bg-[var(--brand-primary)] text-white shadow-sm"
                      : "text-slate-600 hover:text-[var(--brand-primary)] hover:bg-[var(--brand-primary-soft)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/connect"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold tracking-wide shadow-sm hover:bg-[var(--brand-accent-dark)] hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <span>{layout.headerCtaLabel}</span>
              <ArrowRightIcon className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <button
              type="button"
              onClick={() => setOpenedAtPath(router.pathname)}
              aria-label="Open menu"
              className="lg:hidden h-10 w-10 rounded-xl bg-[var(--brand-primary)] text-white flex items-center justify-center hover:bg-[var(--brand-primary-dark)] transition-colors"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-out Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setOpenedAtPath(null)}
          />
          <aside className="relative ml-auto w-76 max-w-[84vw] h-full bg-white shadow-2xl flex flex-col z-10 animate-fade-slide-up">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between bg-[var(--brand-primary)] text-white">
              <div>
                <p className="text-sm font-bold text-white/90">
                  {branding.portalName} • {branding.portalEnglishName}
                </p>
                <p className="text-xs text-white/75 mt-0.5">
                  {branding.leaderName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpenedAtPath(null)}
                aria-label="Close menu"
                className="p-1.5 rounded-lg text-white/80 hover:bg-white/10 hover:text-white"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto py-4 px-3">
              <ul className="space-y-1">
                {visibleNavItems.map((item) => {
                  const active = isItemActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenedAtPath(null)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                          active
                            ? "bg-[var(--brand-primary)] text-white shadow-sm"
                            : "text-slate-700 hover:bg-[var(--brand-primary-soft)] hover:text-[var(--brand-primary)]"
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && (
                          <span className="h-2 w-2 rounded-full bg-[var(--brand-accent)]" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-6 px-1">
                <Link
                  href="/connect"
                  onClick={() => setOpenedAtPath(null)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent-dark)] transition-colors"
                >
                  <span>{layout.mobileCtaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </nav>

            <div className="p-4 border-t border-slate-100 bg-slate-50 text-xs text-slate-500 space-y-1">
              <p className="font-semibold text-[var(--brand-primary)]">
                {branding.constituency}
              </p>
              {contact.phone && <p>{contact.phone}</p>}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
