import React from 'react';
import {
  HiOutlineArrowRight,
  HiOutlineCheck,
  HiOutlinePhone,
  HiOutlineSparkles
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO, getTierPlans } from '../data/platformData';

export default function TierPlansSection({ onOpenDemoModal }) {
  const tierPlans = getTierPlans();

  const getHeaderClass = (style) => {
    if (style === 'navy') return 'bg-[#0c2340] text-white';
    if (style === 'green') return 'bg-[#0a8543] text-white';
    return 'bg-[#f26522] text-white';
  };

  return (
    <div className="space-y-10">
      {/* Clean Section Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#f26522] font-bold text-sm sm:text-base">
          <HiOutlineSparkles className="w-5 h-5" />
          <span>Plans</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340] tracking-tight">
          One Package Per Tier
        </h2>
      </div>

      {/* 4 Minimal, Bold Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {tierPlans.map((plan) => {
          const planLabel = `${plan.tier} — ${plan.title} (${plan.subtitle})`;
          const waText = encodeURIComponent(
            `नमस्ते विकास दर्पण टीम, मुझे *${planLabel}* प्लान की जानकारी चाहिए।`
          );
          const waUrl = `https://wa.me/${CONTACT_INFO.phoneRaw.replace('+', '')}?text=${waText}`;

          return (
            <div
              key={plan.id}
              onClick={() => onOpenDemoModal(planLabel)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onOpenDemoModal(planLabel);
                }
              }}
              className={`rounded-3xl bg-white border transition-all duration-300 ease-out flex flex-col justify-between overflow-hidden cursor-pointer group hover:-translate-y-2 hover:shadow-2xl ${
                plan.popular
                  ? 'border-[#f26522] ring-2 ring-[#f26522]/25 shadow-xl'
                  : 'border-slate-200/90 shadow-md hover:border-[#f26522]/60'
              }`}
            >
              <div>
                {/* Plan Name Header */}
                <div className={`px-4 py-2.5 text-center ${getHeaderClass(plan.headerStyle)}`}>
                  <p className="text-[10px] font-extrabold tracking-widest uppercase opacity-90">
                    {plan.tier}
                  </p>
                  <h3 className="text-xl font-black tracking-tight mt-0">
                    {plan.title}
                  </h3>
                  <p className="text-[11px] font-bold text-white/95 mt-0">
                    {plan.subtitle}
                  </p>
                </div>

                {/* Body: Contact Team Line + Key Points */}
                <div className="p-3 space-y-2.5">
                  <div className="rounded-xl bg-orange-50/80 border border-orange-200 group-hover:bg-orange-100/80 group-hover:border-[#f26522] px-2.5 py-2 text-center transition-all">
                    <p className="text-[11px] font-bold text-slate-500 leading-snug">
                      <span className="mr-1">Regular price</span>
                      <span className="line-through decoration-2">{plan.listPriceLabel}</span>
                    </p>
                    <p className="text-[9px] font-extrabold uppercase tracking-wider text-[#f26522] mt-0.5">Limited-time offer</p>
                    <p className="text-lg font-black text-[#0c2340] leading-snug">
                      {plan.priceLabel}
                    </p>
                    <p className="mt-1.5 rounded-lg border-2 border-amber-500 bg-yellow-300 px-2 py-2 text-[11px] sm:text-xs font-black leading-snug text-amber-950 shadow-md">
                      Offer valid till 31 Dec 2026. Terms and conditions apply.
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-2 border-t border-dashed border-slate-200 text-[13px] font-bold text-slate-800">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <span className="h-5 w-5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0a8543] flex items-center justify-center shrink-0">
                          <HiOutlineCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons: Enquiry + WhatsApp + Call */}
              <div
                className="px-4 pb-4 pt-3 bg-slate-50/70 border-t border-slate-100 space-y-2"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onOpenDemoModal(planLabel)}
                  className={`group/btn w-full py-3 px-4 rounded-xl text-white font-extrabold text-sm shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    plan.popular
                      ? 'bg-[#0c2340] hover:bg-[#16365f]'
                      : 'bg-[#f26522] hover:bg-orange-600'
                  }`}
                >
                  <span>Book Now</span>
                  <HiOutlineArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-2 rounded-xl bg-emerald-50 hover:bg-[#0a8543] text-[#0a8543] hover:text-white border border-emerald-200 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all"
                  >
                    <FaWhatsapp className="w-5 h-5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${CONTACT_INFO.phoneRaw}`}
                    className="py-2.5 px-2 rounded-xl bg-white hover:bg-[#0c2340] text-[#0c2340] hover:text-white border border-slate-200 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition-all"
                  >
                    <HiOutlinePhone className="w-5 h-5 shrink-0" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
