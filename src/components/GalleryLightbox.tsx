import React, { useEffect } from "react";
import type { GalleryItem } from "@/types/cms";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./Icons";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export default function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const isOpen =
    activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const currentItem =
    isOpen && activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + items.length) % items.length);
      }
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % items.length);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || !currentItem || activeIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={currentItem.title}
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-3 right-3 z-20 h-10 w-10 rounded-full bg-white/90 text-[var(--brand-primary)] shadow flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={() =>
                onChangeIndex((activeIndex - 1 + items.length) % items.length)
              }
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/90 text-[var(--brand-primary)] shadow flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
            >
              <ChevronLeftIcon className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => onChangeIndex((activeIndex + 1) % items.length)}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 h-10 w-10 rounded-full bg-white/90 text-[var(--brand-primary)] shadow flex items-center justify-center hover:bg-[var(--brand-accent)] hover:text-white transition-colors"
            >
              <ChevronRightIcon className="h-5 w-5" />
            </button>
          </>
        )}

        <div className="bg-slate-950 flex items-center justify-center max-h-[70vh]">
          {currentItem.type === "video" ? (
            <video
              src={currentItem.url}
              controls
              autoPlay
              className="max-h-[70vh] w-full object-contain"
            />
          ) : (
            <img
              src={currentItem.url}
              alt={currentItem.title}
              className="max-h-[70vh] w-full object-contain"
            />
          )}
        </div>

        <div className="bg-white border-t border-slate-100 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <p className="text-base sm:text-lg font-extrabold text-[var(--brand-primary)]">
              {currentItem.title}
            </p>
            {currentItem.description && (
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {currentItem.description}
              </p>
            )}
          </div>
          <span className="inline-block self-start sm:self-center shrink-0 px-3.5 py-1 rounded-full bg-[var(--brand-accent-soft)] border border-[var(--brand-accent-border)] text-[var(--brand-accent)] text-xs font-bold">
            {currentItem.dateLabel}
          </span>
        </div>
      </div>
    </div>
  );
}
