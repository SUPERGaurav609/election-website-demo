import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  HiOutlineXMark,
  HiOutlinePhone,
  HiOutlineCheckCircle,
  HiOutlineSparkles,
} from 'react-icons/hi2';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO } from '../data/platformData';
import bannerImg from '../assets/leader-banner.jpg';
import bannerMobileImg from '../assets/leader-banner-mobile.jpg';

export default function WelcomeBannerModal({ onOpenDemoModal }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!open) return null;

  return createPortal(
    <div
      className="fixed inset-0 w-screen h-screen z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
      onClick={() => setOpen(false)}
    >
      <div
        className="relative w-full max-w-3xl rounded-3xl p-[1.5px] bg-gradient-to-br from-amber-400/60 via-sky-400/40 to-emerald-400/50 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-gradient-to-br from-[#081b33] via-[#0d2a4d] to-[#051324] text-white rounded-[22px] p-5 sm:p-6 overflow-hidden">
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close Banner"
            className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <HiOutlineXMark className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
            {/* Left Side: Content */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-4">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/40 text-amber-300 text-xs font-extrabold">
                  <HiOutlineSparkles className="w-3.5 h-3.5 text-[#f26522]" />
                  <span>Mission 2027–28 Election • Vikas Darpan</span>
                </div>

                <h2 className="text-xl sm:text-2xl font-black leading-snug">
                  अब हर <span className="text-amber-300">सांसद, विधायक, अध्यक्ष, पार्षद व प्रधान</span> का होगा अपना Mobile App!
                </h2>

                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  <strong className="text-white">Vikas Darpan</strong> एक ऐसा डिजिटल प्लेटफॉर्म है जिससे आप अपने क्षेत्र की जनता से सीधे जुड़ सकते हैं — शिकायत समाधान, विकास कार्यों का रिकॉर्ड और बूथ टीम सब एक ही ऐप में।
                </p>
              </div>

              <div className="space-y-2 text-xs sm:text-sm text-slate-100">
                <div className="flex items-center gap-2">
                  <HiOutlineCheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>जनता की शिकायतें व लाइव स्टेटस ट्रैकिंग</span>
                </div>
                <div className="flex items-center gap-2">
                  <HiOutlineCheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>विकास कार्यों का Before/After फोटो रिकॉर्ड</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onOpenDemoModal();
                  }}
                  className="py-2.5 px-2 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-[11px] sm:text-sm flex items-center justify-center gap-1 shadow-md cursor-pointer whitespace-nowrap"
                >
                  <HiOutlineSparkles className="w-4 h-4 shrink-0" />
                  <span>Book Free Demo</span>
                </button>

                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="py-2.5 px-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md cursor-pointer whitespace-nowrap"
                >
                  <HiOutlinePhone className="w-4 h-4 shrink-0" />
                  <span>Call Us</span>
                </a>

                <a
                  href={CONTACT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-2 rounded-xl bg-gradient-to-r from-[#25D366] to-[#0a8543] hover:from-emerald-500 hover:to-[#086b36] text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-md cursor-pointer whitespace-nowrap"
                >
                  <FaWhatsapp className="w-4 h-4 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Side: Single Photo matching content height */}
            <div className="flex md:col-span-5 items-center justify-center">
              <div className="w-full h-full rounded-2xl overflow-hidden flex items-center justify-center">
                <img
                  src={bannerMobileImg}
                  alt="Mission 2027-28 Election - Vikas Darpan"
                  className="md:hidden w-auto h-auto max-w-full max-h-[190px] object-contain rounded-2xl"
                />
                <img
                  src={bannerImg}
                  alt="Mission 2027-28 Election - Vikas Darpan"
                  className="hidden md:block w-auto h-auto max-w-full max-h-[340px] object-contain rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
