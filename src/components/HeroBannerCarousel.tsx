import React, { useEffect, useState } from "react";
import type { BannerSlide } from "@/types/cms";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

interface HeroBannerCarouselProps {
  banners: BannerSlide[];
}

export default function HeroBannerCarousel({
  banners,
}: HeroBannerCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = banners.length;
  const safeIndex = count > 0 ? currentIndex % count : 0;

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % count);
    }, 5200);
    return () => clearInterval(timer);
  }, [count, isPaused]);

  if (count === 0) return null;

  const activeSlide = banners[safeIndex] || banners[0];

  return (
    <div
      className="relative rounded-3xl overflow-hidden border-4 border-white bg-white shadow-xl shadow-slate-900/10 group"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl">
        {banners.map((slide, idx) => (
          <img
            key={slide.id}
            src={slide.imageUrl}
            alt={slide.title || "Campaign highlight"}
            className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-out ${
              idx === safeIndex
                ? "opacity-100 scale-100"
                : "opacity-0 scale-105 pointer-events-none"
            }`}
          />
        ))}

        {/* Clean Solid Translucent Caption Card */}
        <div className="absolute inset-x-3 bottom-3 sm:inset-x-5 sm:bottom-5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200/80 p-4 shadow-lg">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] text-[10px] font-bold uppercase tracking-wider">
                Slide {safeIndex + 1} / {count}
              </span>
              <p className="text-sm sm:text-base font-extrabold text-[var(--brand-primary)] truncate mt-1">
                {activeSlide.title}
              </p>
              {activeSlide.subtitle && (
                <p className="text-xs text-slate-600 line-clamp-1 mt-0.5">
                  {activeSlide.subtitle}
                </p>
              )}
            </div>

            {count > 1 && (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIndex((prev) => (prev - 1 + count) % count)
                  }
                  aria-label="Previous highlight"
                  className="h-9 w-9 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setCurrentIndex((prev) => (prev + 1) % count)}
                  aria-label="Next highlight"
                  className="h-9 w-9 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
                >
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {count > 1 && (
            <div className="flex items-center gap-1.5 mt-3">
              {banners.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Slide ${idx + 1}`}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === safeIndex
                      ? "w-7 bg-[var(--brand-accent)]"
                      : "w-2 bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
