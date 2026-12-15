import React from "react";
import Link from "next/link";
import { useSiteData } from "@/context/SiteDataContext";
import { ChevronRightIcon } from "./Icons";

interface Crumb {
  label: string;
  href?: string;
}

interface InnerBannerProps {
  kicker?: string;
  title: string;
  subtitle?: string;
  breadcrumbs: Crumb[];
}

export default function InnerBanner({
  kicker,
  title,
  subtitle,
  breadcrumbs,
}: InnerBannerProps) {
  const { siteData } = useSiteData();
  const resolvedKicker = kicker || siteData.branding.portalEnglishName;

  return (
    <section>
      <div className="relative overflow-hidden bg-[var(--brand-primary-soft)] border-b border-[var(--brand-primary-border)] py-12 sm:py-16">
        <div aria-hidden="true" className="absolute inset-0 subtle-dot-bg opacity-60" />
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-12 h-56 w-56 rounded-full bg-[var(--brand-primary-tint)] opacity-70 animate-float-gentle"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-20 left-8 h-44 w-44 rounded-full bg-[var(--brand-accent-tint)] opacity-70"
        />

        <div className="site-container relative z-10 animate-fade-slide-up">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] text-[var(--brand-accent)] text-xs font-bold uppercase tracking-wider mb-3">
            {resolvedKicker}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[var(--brand-primary)]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <div className="bg-white border-b border-slate-200/80">
        <div className="site-container py-3">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-500"
          >
            {breadcrumbs.map((crumb, index) => {
              const isLast = index === breadcrumbs.length - 1;
              return (
                <React.Fragment key={`${crumb.label}-${index}`}>
                  {index > 0 && (
                    <ChevronRightIcon className="h-4 w-4 text-slate-400 shrink-0" />
                  )}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="font-medium text-slate-600 hover:text-[var(--brand-accent)] transition-colors"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="font-bold text-[var(--brand-primary)] truncate max-w-[260px] sm:max-w-lg">
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        </div>
      </div>
    </section>
  );
}
