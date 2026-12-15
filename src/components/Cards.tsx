import React from "react";
import Link from "next/link";
import type {
  AchievementItem,
  EventItem,
  GalleryItem,
  NewsItem,
  SchemeItem,
} from "@/types/cms";
import {
  ArrowRightIcon,
  AwardIcon,
  BuildingIcon,
  CalendarIcon,
  ExpandIcon,
  MapPinIcon,
  PlayIcon,
  SparklesIcon,
} from "./Icons";

export function AchievementCard({ item }: { item: AchievementItem }) {
  return (
    <article className="group rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[var(--brand-accent-border)] hover:-translate-y-2 transition-all duration-300 ease-out overflow-hidden flex flex-col h-full">
      {item.imageUrl ? (
        <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-slate-900/15 group-hover:bg-slate-900/30 transition-colors duration-300" />
          <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[var(--brand-primary)] group-hover:bg-[var(--brand-accent)] group-hover:scale-105 text-white text-xs font-bold shadow transition-all duration-300">
            {item.year}
          </span>
          {item.category && (
            <span className="absolute bottom-3 left-3 px-3 py-0.5 rounded-full bg-white/95 text-[var(--brand-primary)] text-[11px] font-bold shadow-xs">
              {item.category}
            </span>
          )}
        </div>
      ) : (
        <div className="px-5 pt-5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] text-xs font-bold">
            <AwardIcon className="h-3.5 w-3.5" />
            <span>{item.category || "Work"}</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] text-xs font-bold">
            {item.year}
          </span>
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="text-base font-bold text-[var(--brand-primary)] line-clamp-2 leading-snug mb-2 group-hover:text-[var(--brand-accent)] transition-colors duration-300">
            {item.title}
          </h3>
          {item.description && (
            <p className="text-sm text-slate-600 line-clamp-3 leading-relaxed">
              {item.description}
            </p>
          )}
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div className="h-1 w-10 rounded-full bg-[var(--brand-accent)] group-hover:w-20 transition-all duration-500 ease-out" />
          {item.location && (
            <span className="text-[11px] font-semibold text-slate-400 truncate max-w-[160px]">
              {item.location}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="group rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[var(--brand-accent-border)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {item.imageUrl && (
        <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      )}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] text-[11px] font-bold">
              <SparklesIcon className="h-3 w-3" />
              <span>{item.category || "Update"}</span>
            </span>
            <span className="text-[11px] font-semibold text-slate-400">
              {item.dateLabel}
            </span>
          </div>
          <h3 className="text-base font-bold text-[var(--brand-primary)] line-clamp-2 leading-snug">
            {item.title}
          </h3>
          {item.summary && (
            <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3 leading-relaxed">
              {item.summary}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export function EventCard({ item }: { item: EventItem }) {
  return (
    <article className="group rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[var(--brand-accent-border)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full">
      {item.imageUrl && (
        <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
          />
        </div>
      )}
      <div className="p-5 flex-1 flex flex-col justify-between gap-3">
        <div>
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] text-[11px] font-bold mb-2">
            {item.category || "Event"}
          </span>
          <h3 className="text-base font-bold text-[var(--brand-primary)] line-clamp-2 leading-snug">
            {item.title}
          </h3>
          {item.description && (
            <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
              {item.description}
            </p>
          )}
        </div>
        <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs text-slate-600">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--brand-primary)]">
            <CalendarIcon className="h-3.5 w-3.5 text-[var(--brand-accent)] shrink-0" />
            <span>
              {item.dateLabel}
              {item.timeLabel ? ` • ${item.timeLabel}` : ""}
            </span>
          </div>
          {item.location && (
            <div className="flex items-center gap-1.5">
              <MapPinIcon className="h-3.5 w-3.5 text-[var(--brand-accent)] shrink-0" />
              <span className="truncate">{item.location}</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export function GalleryCard({
  item,
  onClick,
  featured = false,
}: {
  item: GalleryItem;
  onClick: () => void;
  featured?: boolean;
}) {
  const previewSrc =
    item.type === "video" ? item.thumbnailUrl || item.url : item.url;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-left w-full rounded-2xl bg-white p-2 border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[var(--brand-accent-border)] hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col group focus:outline-none focus:ring-2 focus:ring-[var(--brand-accent)] cursor-pointer ${
        featured ? "h-full min-h-[340px]" : "h-full"
      }`}
    >
      <div
        className={`relative w-full overflow-hidden rounded-xl bg-slate-100 ${
          featured ? "flex-1 min-h-[240px]" : "h-48 sm:h-52"
        }`}
      >
        {item.type === "video" && !item.thumbnailUrl ? (
          <video
            src={item.url}
            muted
            playsInline
            preload="metadata"
            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        ) : (
          <img
            src={previewSrc}
            alt={item.title}
            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
        )}

        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/35 transition-colors duration-300" />

        {item.type === "video" && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="h-12 w-12 rounded-full bg-[var(--brand-accent)] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
              <PlayIcon className="h-6 w-6 ml-0.5" />
            </span>
          </span>
        )}

        {item.category && (
          <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[var(--brand-primary)] text-[11px] font-bold shadow-xs group-hover:-translate-y-0.5 transition-transform duration-300">
            {item.category}
          </span>
        )}

        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--brand-accent)] text-white text-[11px] font-bold shadow opacity-0 translate-y-2 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-300">
          <ExpandIcon className="h-3 w-3" />
          <span>View</span>
        </span>
      </div>

      <div className="px-2.5 pt-3 pb-2 transition-transform duration-300 group-hover:translate-x-0.5">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[11px] font-bold text-[var(--brand-accent)]">
            {item.dateLabel}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-primary)]/30 group-hover:bg-[var(--brand-accent)] group-hover:scale-125 transition-all duration-300" />
        </div>
        <h3
          className={`font-bold text-[var(--brand-primary)] group-hover:text-[var(--brand-accent)] leading-snug line-clamp-2 transition-colors duration-300 ${
            featured ? "text-base sm:text-lg" : "text-sm sm:text-base"
          }`}
        >
          {item.title}
        </h3>
        <div className="mt-2 h-0.5 w-0 bg-[var(--brand-accent)] rounded-full group-hover:w-16 transition-all duration-500 ease-out" />
      </div>
    </button>
  );
}

export function SchemeCard({ scheme }: { scheme: SchemeItem }) {
  return (
    <Link
      href={`/schemes/${scheme.id}`}
      className="group rounded-2xl bg-white overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-[var(--brand-accent-border)] hover:-translate-y-2 transition-all duration-300 ease-out flex flex-col h-full"
    >
      {scheme.imageUrl ? (
        <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
          <img
            src={scheme.imageUrl}
            alt={scheme.title}
            className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/35 transition-colors duration-300" />
          <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--brand-primary)] text-white text-[11px] font-bold shadow">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-accent)] animate-pulse" />
            {scheme.status}
          </span>
          <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full bg-white/95 text-[var(--brand-primary)] text-[11px] font-bold shadow-xs">
            {scheme.category}
          </span>
        </div>
      ) : (
        <div className="px-5 pt-5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] text-[11px] font-bold">
            <BuildingIcon className="h-3.5 w-3.5" />
            <span>{scheme.category}</span>
          </span>
          <span className="px-2.5 py-0.5 rounded-full bg-[var(--brand-accent-soft)] text-[var(--brand-accent)] text-[11px] font-bold">
            {scheme.status}
          </span>
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-[var(--brand-primary)] line-clamp-2 leading-snug group-hover:text-[var(--brand-accent)] transition-colors duration-300">
            {scheme.title}
          </h3>
          {scheme.summary && (
            <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-2 leading-relaxed">
              {scheme.summary}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-accent)]">
            <span>View Details</span>
            <ArrowRightIcon className="h-3.5 w-3.5 group-hover:translate-x-1.5 transition-transform duration-300" />
          </span>
          <span className="h-1.5 w-6 rounded-full bg-[var(--brand-primary-soft)] group-hover:bg-[var(--brand-accent)] group-hover:w-10 transition-all duration-300" />
        </div>
      </div>
    </Link>
  );
}
