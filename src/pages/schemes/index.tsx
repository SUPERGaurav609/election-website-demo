import React, { useMemo, useState } from "react";
import { useSiteData } from "@/context/SiteDataContext";
import Layout from "@/components/Layout";
import InnerBanner from "@/components/InnerBanner";
import { SchemeCard } from "@/components/Cards";
import { Reveal } from "@/components/Motion";

export default function SchemesPage() {
  const { siteData } = useSiteData();
  const { schemes, pages, layout } = siteData;
  const sPage = pages.schemes;

  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    schemes.forEach((s) => set.add(s.category));
    return Array.from(set);
  }, [schemes]);

  const filteredSchemes = useMemo(() => {
    if (selectedCategory === "All") return schemes;
    return schemes.filter((s) => s.category === selectedCategory);
  }, [schemes, selectedCategory]);

  return (
    <Layout title={sPage.bannerTitle}>
      <InnerBanner
        kicker={sPage.bannerKicker}
        title={sPage.bannerTitle}
        subtitle={sPage.bannerSubtitle}
        breadcrumbs={[
          { label: layout.navLabels.home, href: "/" },
          { label: sPage.bannerTitle },
        ]}
      />

      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="site-container">
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[var(--brand-primary)] text-white shadow-sm"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-[var(--brand-accent)] hover:text-[var(--brand-accent)]"
                }`}
              >
                {cat === "All" ? sPage.allCategoryLabel : cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSchemes.map((scheme, idx) => (
              <Reveal key={scheme.id} delayMs={idx * 65}>
                <SchemeCard scheme={scheme} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
