import React from "react";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export default function SectionHeading({
  kicker,
  title,
  subtitle,
  icon,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 sm:mb-10">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-[var(--brand-accent-border)] bg-[var(--brand-accent-soft)] text-[var(--brand-accent)]">
          {icon && <span className="shrink-0">{icon}</span>}
          <span>{kicker}</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight text-[var(--brand-primary)]">
          {title}
        </h2>

        {subtitle && (
          <p className="mt-2 text-sm sm:text-base leading-relaxed text-slate-600">
            {subtitle}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
