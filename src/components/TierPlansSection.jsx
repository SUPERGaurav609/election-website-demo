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
                <div className={`px-5 py-5 text-center ${getHeaderClass(plan.headerStyle)}`}>
                  <p className="text-xs sm:text-sm font-extrabold tracking-widest uppercase opacity-90">
                    {plan.tier}
                  </p>
                  <h3 className="text-4xl font-black tracking-tight mt-1">
                    {plan.title}
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-white/95 mt-1">
                    {plan.subtitle}
                  </p>
                </div>

                {/* Body: Contact Team Line + 4 Key Points */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="rounded-2xl bg-orange-50/80 border border-orange-200 group-hover:bg-orange-100/80 group-hover:border-[#f26522] px-4 py-4 text-center transition-all">
                    <p className="text-base sm:text-lg font-extrabold text-[#0c2340] leading-snug">
                      {plan.priceLabel}
                    </p>
                  </div>

                  <ul className="space-y-3 pt-2 border-t border-dashed border-slate-200 text-base font-bold text-slate-800">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-2.5">
                        <span className="h-6 w-6 rounded-full bg-emerald-50 border border-emerald-200 text-[#0a8543] flex items-center justify-center shrink-0">
                          <HiOutlineCheck className="w-4 h-4 stroke-[2.5]" />
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons: Enquiry + WhatsApp + Call */}
              <div
                className="px-5 sm:px-6 pb-6 pt-4 bg-slate-50/70 border-t border-slate-100 space-y-2.5"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() => onOpenDemoModal(planLabel)}
                  className={`group/btn w-full py-3.5 px-4 rounded-xl text-white font-extrabold text-base shadow-sm hover:shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    plan.popular
                      ? 'bg-[#0c2340] hover:bg-[#16365f]'
                      : 'bg-[#f26522] hover:bg-orange-600'
                  }`}
                >
                  <span>Enquiry Now</span>
                  <HiOutlineArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-3 px-3 rounded-xl bg-emerald-50 hover:bg-[#0a8543] text-[#0a8543] hover:text-white border border-emerald-200 font-extrabold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all"
                  >
                    <FaWhatsapp className="w-5 h-5 shrink-0" />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={`tel:${CONTACT_INFO.phoneRaw}`}
                    className="py-3 px-3 rounded-xl bg-white hover:bg-[#0c2340] text-[#0c2340] hover:text-white border border-slate-200 font-extrabold text-sm sm:text-base flex items-center justify-center gap-1.5 transition-all"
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
