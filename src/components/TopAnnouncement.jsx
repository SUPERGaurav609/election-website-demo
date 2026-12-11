import React from 'react';
import { HiOutlineSparkles, HiOutlinePhone, HiOutlineArrowDownTray } from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO } from '../data/platformData';
import brochurePdf from '../assets/meadia/Brochure - Vikas Darpan - Leader Mobile App.pdf';

export default function TopAnnouncement({ onOpenDemoModal }) {
  return (
    <div className="bg-[#0c2340] text-white py-1.5 sm:py-2 px-2.5 sm:px-6 border-b border-white/10 text-center relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-1.5 sm:gap-2 text-[11px] sm:text-base">
        <div className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 mx-auto sm:mx-0 min-w-0 whitespace-nowrap">
          <span className="flex h-2 w-2 sm:h-2.5 sm:w-2.5 relative shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f26522] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-[#f26522]"></span>
          </span>
          <span className="font-bold text-amber-300 flex items-center gap-1 tracking-wide shrink-0">
            <HiOutlineSparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#f26522]" />
            मिशन 2027 —
          </span>
          <span className="font-bold text-white truncate">
            अपना मोबाइल ऐप बनवाएं
          </span>
          <span className="hidden xl:inline font-medium text-slate-200">
            • जनता से सीधा जुड़ाव, डिजिटल नेतृत्व की नई शुरुआत।
          </span>
          <button
            onClick={onOpenDemoModal}
            className="ml-1 sm:ml-2 shrink-0 inline-flex items-center gap-1 px-2.5 sm:px-3 py-0.5 rounded-full bg-[#f26522] hover:bg-orange-600 text-white font-bold text-[10px] sm:text-xs whitespace-nowrap transition-all cursor-pointer"
          >
            <HiOutlineSparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
            Book Free Demo
          </button>
        </div>

        <div className="hidden md:flex items-center gap-2 lg:gap-3 shrink-0">
          <a
            href={brochurePdf}
            download="Brochure-Vikas-Darpan.pdf"
            className="inline-flex items-center gap-1.5 text-white transition-colors bg-sky-600 hover:bg-sky-700 px-2.5 lg:px-3 py-1 rounded-full font-semibold text-xs lg:text-sm whitespace-nowrap shadow-xs"
          >
            <HiOutlineArrowDownTray className="w-3.5 h-3.5 lg:w-4 lg:h-4 shrink-0" />
            <span>Download App Brochure</span>
          </a>
          <a 
            href={`tel:${CONTACT_INFO.phoneRaw}`} 
            className="inline-flex items-center gap-1.5 text-white hover:text-orange-200 transition-colors bg-white/10 hover:bg-white/20 px-2.5 lg:px-3 py-1 rounded-full font-semibold text-xs lg:text-sm whitespace-nowrap"
          >
            <HiOutlinePhone className="w-3.5 h-3.5 lg:w-4 lg:h-4 text-orange-400 shrink-0" />
            <span>कॉल: {CONTACT_INFO.phone}</span>
          </a>
          <a 
            href={CONTACT_INFO.whatsappLink} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white transition-colors bg-[#0a8543] hover:bg-[#086b36] px-2.5 lg:px-3 py-1 rounded-full font-semibold text-xs lg:text-sm whitespace-nowrap shadow-xs"
          >
            <FaWhatsapp className="w-4 h-4" />
            <span>व्हाट्सएप</span>
          </a>
        </div>
      </div>
    </div>
  );
}
