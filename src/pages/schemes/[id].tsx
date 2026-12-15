import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useSiteData } from "@/context/SiteDataContext";
import Layout from "@/components/Layout";
import InnerBanner from "@/components/InnerBanner";
import {
  CheckCircleIcon,
  ChevronLeftIcon,
  ExternalLinkIcon,
} from "@/components/Icons";

export default function SchemeDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const { siteData } = useSiteData();
  const { layout, pages } = siteData;

  const scheme =
    siteData.schemes.find((s) => s.id === id) || siteData.schemes[0];

  if (!scheme) {
    return (
      <Layout title={pages.schemes.bannerTitle}>
        <InnerBanner
          kicker={pages.schemes.bannerKicker}
          title={pages.schemes.bannerTitle}
          breadcrumbs={[
            { label: layout.navLabels.home, href: "/" },
            { label: pages.schemes.bannerTitle },
          ]}
        />
        <section className="py-16 bg-[#F8FAFC]">
          <div className="site-container max-w-2xl text-center">
            <div className="rounded-3xl bg-white p-10 border border-slate-200">
              <p className="text-slate-600 mb-5">No scheme details available yet.</p>
              <Link
                href="/schemes"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--brand-primary)] text-white text-sm font-bold"
              >
                <ChevronLeftIcon className="h-4 w-4" />
                <span>Back to Schemes</span>
              </Link>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  return (
    <Layout title={scheme.title}>
      <InnerBanner
        kicker={scheme.category}
        title={scheme.title}
        breadcrumbs={[
          { label: layout.navLabels.home, href: "/" },
          { label: pages.schemes.bannerTitle, href: "/schemes" },
          { label: scheme.title },
        ]}
      />

      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="site-container max-w-5xl">
          <div className="mb-6">
            <Link
              href="/schemes"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--brand-primary)] hover:text-[var(--brand-accent)] transition-colors"
            >
              <ChevronLeftIcon className="h-4 w-4" />
              <span>Back to Government Schemes</span>
            </Link>
          </div>

          <article className="rounded-3xl bg-white shadow-sm border border-slate-200/90 overflow-hidden animate-fade-slide-up">
            {scheme.imageUrl ? (
              <div className="relative h-64 sm:h-80 w-full bg-slate-100">
                <img
                  src={scheme.imageUrl}
                  alt={scheme.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-900/20" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3.5 py-1 rounded-full bg-[var(--brand-primary)] text-white text-xs font-bold uppercase tracking-wide shadow">
                    {scheme.status}
                  </span>
                  <span className="px-3.5 py-1 rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold uppercase tracking-wide shadow">
                    {scheme.category}
                  </span>
                </div>
              </div>
            ) : (
              <div className="px-6 sm:px-8 pt-6 flex flex-wrap gap-2">
                <span className="px-3.5 py-1 rounded-full bg-[var(--brand-primary)] text-white text-xs font-bold uppercase tracking-wide">
                  {scheme.status}
                </span>
                <span className="px-3.5 py-1 rounded-full bg-[var(--brand-accent)] text-white text-xs font-bold uppercase tracking-wide">
                  {scheme.category}
                </span>
              </div>
            )}

            <div className="p-6 sm:p-8 space-y-8">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--brand-primary)]">
                  {scheme.title}
                </h2>
                <p className="mt-3 text-slate-600 leading-relaxed text-base">
                  {scheme.summary}
                </p>
              </div>

              {(scheme.eligibility.length > 0 || scheme.documents.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {scheme.eligibility.length > 0 && (
                    <div className="rounded-2xl bg-[var(--brand-primary-soft)] p-5 border border-[var(--brand-primary-border)]">
                      <h3 className="text-lg font-bold text-[var(--brand-primary)] mb-3">
                        पात्रता (Eligibility)
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        {scheme.eligibility.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircleIcon className="h-4 w-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {scheme.documents.length > 0 && (
                    <div className="rounded-2xl bg-[var(--brand-accent-soft)] p-5 border border-[var(--brand-accent-border)]">
                      <h3 className="text-lg font-bold text-[var(--brand-accent)] mb-3">
                        आवश्यक दस्तावेज (Required Documents)
                      </h3>
                      <ul className="space-y-2.5 text-sm text-slate-700">
                        {scheme.documents.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <CheckCircleIcon className="h-4 w-4 text-[var(--brand-accent)] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {scheme.process.length > 0 && (
                <div className="rounded-2xl bg-[#F8FAFC] p-5 sm:p-6 border border-slate-200/80">
                  <h3 className="text-lg font-bold text-[var(--brand-primary)] mb-3">
                    आवेदन प्रक्रिया (Application Process)
                  </h3>
                  <ol className="space-y-2.5 text-sm text-slate-700 list-decimal list-inside">
                    {scheme.process.map((step, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {scheme.benefitsAndFees && (
                <div className="rounded-2xl bg-[var(--brand-primary-soft)] p-5 border border-[var(--brand-primary-border)]">
                  <h3 className="text-base font-bold text-[var(--brand-primary)] mb-1">
                    लाभ एवं आवेदन शुल्क (Benefits &amp; Fees)
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {scheme.benefitsAndFees}
                  </p>
                </div>
              )}

              <div className="pt-3 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
                {scheme.officialUrl && scheme.officialUrl !== "#" && (
                  <a
                    href={scheme.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[var(--brand-accent)] text-white text-sm font-bold shadow-sm hover:bg-[var(--brand-accent-dark)] transition-colors"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLinkIcon className="h-4 w-4" />
                  </a>
                )}

                <Link
                  href="/connect"
                  className="text-sm font-bold text-[var(--brand-primary)] hover:text-[var(--brand-accent)] transition-colors"
                >
                  सहायता के लिए कार्यालय से संपर्क करें →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>
    </Layout>
  );
}
