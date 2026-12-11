import React, { useRef, useState, useEffect } from 'react';
import { 
  HiOutlineChevronLeft, 
  HiOutlineChevronRight,
  HiOutlineSparkles,
  HiOutlineArrowRight
} from 'react-icons/hi2';

// 3 New uploaded high-res mission banners + benefit graphic posters
import poster1 from '../assets/features/banner-poster-1.jpg';
import poster2 from '../assets/features/banner-poster-2.jpg';
import poster3 from '../assets/features/banner-poster-3.jpg';
import jantaSampark from '../assets/features/janta-sampark.jpg';
import digitalCommunity from '../assets/features/digital-community.jpg';
import apniPehchan from '../assets/features/apni-pehchan.jpg';
import kaamKiJaankari from '../assets/features/kaam-ki-jaankari.jpg';
import jantaSamasya from '../assets/features/janta-samasya.jpg';
import samayKiBachat from '../assets/features/samay-ki-bachat.jpg';
import jarooriSoochana from '../assets/features/jaroori-soochana.jpg';
import jantaKiRaay from '../assets/features/janta-ki-raay.jpg';
import apniTeam from '../assets/features/apni-team.jpg';
import kaamKaRecord from '../assets/features/kaam-ka-record.jpg';
import gaonWard from '../assets/features/gaon-ward-jaankari.jpg';
import kahinSeBhi from '../assets/features/kahin-se-bhi-kaam.jpg';

const marqueeItems = [
  { id: 1, img: poster1, title: "मिशन 2027 — आज से करें डिजिटल तैयारी" },
  { id: 2, img: poster2, title: "हर गांव, हर वार्ड, हर नागरिक से जुड़ें" },
  { id: 3, img: poster3, title: "आपके काम की जानकारी, सीधे जनता तक" },
  { id: 4, img: jantaSampark, title: "जनता से सीधा संपर्क" },
  { id: 5, img: digitalCommunity, title: "अपना डिजिटल समुदाय" },
  { id: 6, img: apniPehchan, title: "अपनी अलग पहचान" },
  { id: 7, img: kaamKiJaankari, title: "विकास कार्य व योजनाएं" },
  { id: 8, img: jantaSamasya, title: "जनता की समस्याएं व समाधान" },
  { id: 9, img: samayKiBachat, title: "समय की बचत एवं त्वरित कार्य" },
  { id: 10, img: jarooriSoochana, title: "जरूरी सूचना एवं लाइव प्रसारण" },
  { id: 11, img: jantaKiRaay, title: "जनता की राय एवं सर्वे" },
  { id: 12, img: apniTeam, title: "अपनी टीम व कार्यकर्ता संभालें" },
  { id: 13, img: kaamKaRecord, title: "काम का पूरा रिकॉर्ड व रिपोर्ट" },
  { id: 14, img: gaonWard, title: "गांव और वार्ड की जानकारी" },
  { id: 15, img: kahinSeBhi, title: "कहीं से भी काम संभालें" }
];

export default function HeroBannerSlider({ onOpenDemoModal }) {
  const scrollRef = useRef(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  // Smooth continuous marquee auto-scroll when not paused or dragged
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let animId;
    const speed = 1.2; // pixels per frame

    const step = () => {
      if (!isPaused && !isDragging) {
        el.scrollLeft += speed;
        // Infinite wrap around when halfway through duplicated content
        if (el.scrollLeft >= el.scrollWidth / 2) {
          el.scrollLeft = 0;
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isPaused, isDragging]);

  // Manual scroll with Previous / Next buttons
  const scrollByAmount = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // Mouse drag to scroll handlers
  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  // Duplicate items array once for seamless infinite loop
  const displayItems = [...marqueeItems, ...marqueeItems];

  return (
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 my-10 select-none group">
      
      {/* Top Banner Header Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 text-[#f26522] font-extrabold text-sm sm:text-base border border-orange-200 shadow-xs">
            <HiOutlineSparkles className="w-5 h-5 text-[#f26522]" />
            डिजिटल नेतृत्व एवं जनसंपर्क गैलरी
          </span>
          <span className="text-xs sm:text-sm font-semibold text-slate-500 hidden sm:inline">
            (माउस ले जाकर रोकें • ड्रैग या बटन से स्लाइड करें)
          </span>
        </div>

        {/* Manual Navigation Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollByAmount(-340)}
            className="w-10 h-10 rounded-full bg-white border border-slate-300 text-slate-700 hover:text-white hover:bg-[#f26522] hover:border-[#f26522] shadow-sm flex items-center justify-center transition-all cursor-pointer transform active:scale-95"
            aria-label="Scroll left"
          >
            <HiOutlineChevronLeft className="w-5 h-5 stroke-2" />
          </button>
          <button
            onClick={() => scrollByAmount(340)}
            className="w-10 h-10 rounded-full bg-white border border-slate-300 text-slate-700 hover:text-white hover:bg-[#f26522] hover:border-[#f26522] shadow-sm flex items-center justify-center transition-all cursor-pointer transform active:scale-95"
            aria-label="Scroll right"
          >
            <HiOutlineChevronRight className="w-5 h-5 stroke-2" />
          </button>
        </div>
      </div>

      {/* Marquee Container with Compact Height & Vignette Gradient Edges */}
      <div 
        className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200 bg-gradient-to-r from-[#0c2340] via-[#143d70] to-[#0c2340] p-2.5 sm:p-3.5 shadow-xl"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => { setIsPaused(false); setIsDragging(false); }}
      >
        {/* Left / Right Shadow Vignette Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-r from-[#0c2340] to-transparent pointer-events-none z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-16 bg-gradient-to-l from-[#0c2340] to-transparent pointer-events-none z-10"></div>

        {/* Scrollable Track with Snug Padding */}
        <div
          ref={scrollRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          className="flex items-stretch gap-3.5 sm:gap-4 overflow-x-auto scrollbar-none py-1 cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {displayItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              onClick={onOpenDemoModal}
              className="shrink-0 h-[220px] sm:h-[250px] rounded-xl sm:rounded-2xl overflow-hidden bg-slate-900/90 border border-white/15 hover:border-[#f26522] transition-all duration-300 shadow-md hover:shadow-xl hover:scale-101 flex flex-col cursor-pointer group/card"
            >
              {/* Full Image Container - Zero Cropping with auto width */}
              <div className="relative flex-1 bg-black/40 flex items-center justify-center overflow-hidden p-1">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  className="h-full w-auto max-w-[340px] sm:max-w-[420px] object-contain group-hover/card:scale-103 transition-transform duration-500 rounded-lg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity flex items-end p-2 pointer-events-none rounded-lg">
                  <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                    <span>Book Free Demo</span>
                    <HiOutlineArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>

              {/* Title Strip */}
              <div className="px-3 py-1.5 bg-slate-950/95 text-center border-t border-white/10 shrink-0">
                <h4 className="text-xs sm:text-sm font-extrabold text-white truncate max-w-[280px] group-hover/card:text-amber-300 transition-colors">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
