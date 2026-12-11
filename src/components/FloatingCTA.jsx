import React, { useState, useEffect } from 'react';
import { 
  HiOutlinePhone, 
  HiOutlineArrowUp,
  HiOutlineSparkles
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO } from '../data/platformData';

export default function FloatingCTA({ onOpenDemoModal }) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* 1. Desktop Floating Buttons (WhatsApp & Call Only) */}
      <div className="hidden sm:flex fixed bottom-6 right-6 z-50 flex-col items-center gap-3.5 pointer-events-auto">
        {/* Back to Top */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            title="ऊपर जाएं"
            className="group relative w-12 h-12 rounded-full bg-slate-800/90 hover:bg-slate-900 text-white backdrop-blur-md shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 border border-slate-700"
            aria-label="Back to Top"
          >
            <HiOutlineArrowUp className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" />
            <span className="absolute right-14 bg-slate-900 text-white text-xs font-bold py-1 px-3 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md pointer-events-none border border-slate-700">
              ऊपर जाएं
            </span>
          </button>
        )}

        {/* WhatsApp Chat */}
        <a
          href={CONTACT_INFO.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp पर बात करें"
          className="group relative w-14 h-14 rounded-full bg-[#0a8543] hover:bg-[#086b36] text-white shadow-xl hover:shadow-emerald-500/40 transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white ring-4 ring-emerald-500/20 flex items-center justify-center"
        >
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-4 w-4 bg-[#f26522] text-[8px] font-bold items-center justify-center text-white">1</span>
          </span>
          <FaWhatsapp className="w-7 h-7 group-hover:scale-110 transition-transform" />

          {/* Tooltip on Left */}
          <span className="absolute right-16 bg-[#0c2340] text-white text-xs font-bold py-1.5 px-3 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl pointer-events-none border border-white/20">
            WhatsApp पर बात करें 💬
          </span>
        </a>

        {/* Call Us */}
        <a
          href={`tel:${CONTACT_INFO.phoneRaw}`}
          title="हमें कॉल करें"
          className="group relative w-13 h-13 rounded-full bg-[#0c2340] hover:bg-[#16365f] text-white shadow-xl hover:shadow-blue-900/40 transition-all duration-300 hover:scale-110 active:scale-95 border-2 border-white ring-4 ring-blue-900/20 flex items-center justify-center"
        >
          <HiOutlinePhone className="w-6 h-6 text-orange-400 group-hover:rotate-12 transition-transform" />

          {/* Tooltip on Left */}
          <span className="absolute right-15 bg-[#0c2340] text-white text-xs font-bold py-1.5 px-3 rounded-xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl pointer-events-none border border-white/20">
            हमें कॉल करें 📞
          </span>
        </a>
      </div>

      {/* 2. Mobile Bottom Fixed Navigation Bar (Book Demo, Call & WhatsApp) */}
      <div className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200 px-2 py-2 shadow-2xl">
        <div className="grid grid-cols-3 gap-1.5">
          {/* Book Free Demo */}
          <button
            onClick={onOpenDemoModal}
            className="flex items-center justify-center gap-1 py-2.5 px-1.5 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 text-white font-bold text-[11px] whitespace-nowrap active:scale-95 transition-all shadow-sm cursor-pointer animate-[cta-shake_3s_ease-in-out_infinite]"
          >
            <HiOutlineSparkles className="w-3.5 h-3.5 shrink-0" />
            <span>Book Free Demo</span>
          </button>
          <a
            href={`tel:${CONTACT_INFO.phoneRaw}`}
            className="flex items-center justify-center gap-2 py-2.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0c2340] font-bold text-xs active:scale-95 transition-all text-center animate-[cta-shake_3s_ease-in-out_infinite_0.25s]"
          >
            <HiOutlinePhone className="w-5 h-5 text-[#f26522]" />
            <span>कॉल करें</span>
          </a>

          {/* WhatsApp */}
          <a
            href={CONTACT_INFO.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 py-2.5 px-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-md active:scale-95 transition-all text-center animate-[cta-shake_3s_ease-in-out_infinite_0.5s]"
          >
            <FaWhatsapp className="w-5 h-5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </>
  );
}
