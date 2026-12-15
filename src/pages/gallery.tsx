import React, { useMemo, useState } from "react";
import { useSiteData } from "@/context/SiteDataContext";
import Layout from "@/components/Layout";
import InnerBanner from "@/components/InnerBanner";
import GalleryLightbox from "@/components/GalleryLightbox";
import { GalleryCard } from "@/components/Cards";
import { Reveal } from "@/components/Motion";

export default function GalleryPage() {
  const { siteData } = useSiteData();
  const { gallery, pages, layout } = siteData;
  const gPage = pages.gallery;

  const [selectedType, setSelectedType] = useState<"all" | "photo" | "video">(
    "all",
  );
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    gallery.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set);
  }, [gallery]);

  const filteredItems = useMemo(() => {
    return gallery.filter((item) => {
      const matchesType =
        selectedType === "all" || item.type === selectedType;
      const matchesCat =
        selectedCategory === "All" || item.category === selectedCategory;
      return matchesType && matchesCat;
    });
  }, [gallery, selectedType, selectedCategory]);

  return (
    <Layout title="Gallery">
      <InnerBanner
        kicker={gPage.bannerKicker}
        title={gPage.bannerTitle}
        subtitle={gPage.bannerSubtitle}
        breadcrumbs={[{ label: layout.navLabels.home, href: "/" }, { label: layout.navLabels.gallery }]}
      />

      <section className="py-12 sm:py-16 bg-[#F8FAFC]">
        <div className="site-container">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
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
                  {cat === "All" ? gPage.allCategoryLabel : cat}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-full bg-white p-1 border border-slate-200 self-start">
              {(["all", "photo", "video"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setSelectedType(t)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold capitalize transition-colors cursor-pointer ${
                    selectedType === t
                      ? "bg-[var(--brand-accent)] text-white"
                      : "text-slate-600 hover:text-[var(--brand-primary)]"
                  }`}
                >
                  {t === "all" ? gPage.allTypeLabel : t === "photo" ? gPage.photosTypeLabel : gPage.videosTypeLabel}
                </button>
              ))}
            </div>
          </div>

          {filteredItems.length === 0 ? (
            <div className="rounded-2xl bg-white p-12 text-center border border-slate-200">
              <p className="text-slate-500">
                {gPage.emptyMessage}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredItems.map((item, idx) => (
                <Reveal key={item.id} direction="scale" delayMs={idx * 60}>
                  <GalleryCard
                    item={item}
                    onClick={() => setLightboxIndex(idx)}
                  />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <GalleryLightbox
        items={filteredItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </Layout>
  );
}
