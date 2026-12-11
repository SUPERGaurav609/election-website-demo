import React, { useState, useEffect } from 'react';
import { 
  HiOutlineSparkles, 
  HiOutlineXMark,
  HiOutlineArrowRight,
  HiOutlineDevicePhoneMobile
} from 'react-icons/hi2';

export default function BottomDemoToast({ onOpenDemoModal }) {
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    // Appear gently after 3.5 seconds
    const showTimer = setTimeout(() => {
      if (!isDismissed) {
        setIsVisible(true);
      }
    }, 3500);

    return () => clearTimeout(showTimer);
  }, [isDismissed]);

  const handleDismiss = (e) => {
    e.stopPropagation();
    setIsVisible(false);
    setIsDismissed(true);
    // Can reappear after 45 seconds if user stays on site
    setTimeout(() => {
      setIsDismissed(false);
    }, 45000);
  };

  const handleCardClick = () => {
    onOpenDemoModal();
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <aside 
      aria-label="Demo Notification"
      className="fixed bottom-6 left-4 sm:left-6 z-40 max-w-sm w-[calc(100vw-32px)] sm:w-auto animate-slideUp cursor-pointer transition-all duration-300"
      onClick={handleCardClick}
    >
      <div className="relative bg-white/95 backdrop-blur-md border-2 border-orange-200/90 hover:border-[#f26522] rounded-2xl p-4 shadow-2xl flex items-center gap-3.5 group hover:-translate-y-1 transition-all">
        
        {/* Glow indicator */}
        <div className="relative shrink-0">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f26522] to-amber-500 text-white flex items-center justify-center shadow-md">
            <HiOutlineDevicePhoneMobile className="w-6 h-6 animate-pulse" />
          </div>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white animate-ping"></span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-white"></span>
        </div>

        {/* Text Details */}
        <div className="flex-1 min-w-0 pr-4">
          <div className="flex items-center gap-1.5 text-xs font-bold text-[#f26522] uppercase tracking-wider">
            <HiOutlineSparkles className="w-3.5 h-3.5" />
            <span>लाइव डेमो उपलब्ध</span>
          </div>
          <h4 className="text-sm font-extrabold text-[#0c2340] leading-snug truncate">
            मिशन 2027 ऐप डेमो देखें
          </h4>
          <p className="text-xs text-slate-500 font-medium line-clamp-1">
            1 क्लिक में Book Free Demo
          </p>
        </div>

        {/* Action arrow */}
        <div className="w-8 h-8 rounded-full bg-orange-50 text-[#f26522] group-hover:bg-[#f26522] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
          <HiOutlineArrowRight className="w-4 h-4 stroke-2" />
        </div>

        {/* Dismiss / Cut button */}
        <button
          onClick={handleDismiss}
          className="absolute -top-2.5 -right-2.5 w-6 h-6 rounded-full bg-slate-800 text-white hover:bg-rose-600 flex items-center justify-center shadow-md transition-colors cursor-pointer"
          aria-label="Close notification"
        >
          <HiOutlineXMark className="w-3.5 h-3.5 stroke-2" />
        </button>
      </div>
    </aside>
  );
}
