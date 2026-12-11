import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  HiOutlineBars3, 
  HiOutlineXMark,
  HiOutlineSparkles,
  HiOutlinePhone,
  HiOutlineArrowDownTray
} from 'react-icons/hi2';
import brochurePdf from '../assets/meadia/Brochure - Vikas Darpan - Leader Mobile App.pdf';
import { FaWhatsapp } from 'react-icons/fa';
import { CONTACT_INFO } from '../data/platformData';
import headerLogoImg from '../assets/header-logo.png';

export default function Navbar({ onOpenDemoModal }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  const navLinks = [
    { id: "home", name: "होम", href: "#home" },
    { id: "citizen-benefits", name: "ऐप के फायदे", href: "#citizen-benefits" },
    { id: "mission-2027", name: "मिशन 2027 चुनाव", href: "#mission-2027" },
    { id: "citizen-features", name: "ऐप की सुविधाएं", href: "#citizen-features" },
    { id: "admin-panel", name: "एडमिन पैनल", href: "#admin-panel" },
    { id: "live-demo", name: "Live Demo", href: "#live-demo", highlight: true },
    { id: "plans", name: "प्लान्स", href: "#plans" },
    { id: "faq", name: "संपर्क करें", href: "#contact-faq" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      const winHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (winHeight > 0) {
        setScrollProgress((scrollY / winHeight) * 100);
      }

      const sectionIds = ['home', 'citizen-intro', 'citizen-benefits', 'mission-2027', 'citizen-features', 'admin-panel', 'live-demo', 'plans', 'contact-faq'];
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 250) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (!isHomePage) {
      navigate('/' + href);
      return;
    }
    setActiveSection(id || href.replace('#', ''));
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs transition-all duration-300">
      {/* Scroll Progress Indicator */}
      <div 
        className="h-1 bg-gradient-to-r from-[#f26522] via-[#0c2340] to-[#0a8543] transition-all duration-150 ease-out origin-left"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className={`flex items-center justify-between gap-4 transition-all duration-300 ${
          isScrolled ? 'h-20' : 'h-22'
        }`}>
          {/* Logo with high brand visibility */}
          <a 
            href="/" 
            onClick={(e) => { e.preventDefault(); navigate('/'); }} 
            className="flex items-center gap-3 shrink-0 py-1"
          >
            <img 
              src={headerLogoImg} 
              alt="मिशन 2027" 
              className="h-14 sm:h-16 md:h-18 w-auto object-contain transition-transform hover:scale-102"
            />
          </a>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href, link.id)}
                  className={`px-3 py-2 rounded-lg font-bold text-lg transition-all duration-200 relative ${
                    link.highlight
                      ? 'text-white bg-gradient-to-r from-emerald-500 to-[#0a8543] hover:from-emerald-600 hover:to-emerald-700 shadow-sm'
                      : isActive 
                        ? 'text-[#f26522] bg-orange-50 font-extrabold' 
                        : 'text-slate-700 hover:text-[#0c2340] hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#f26522] rounded-full" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={onOpenDemoModal}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold text-lg shadow-md hover:shadow-lg hover:shadow-orange-500/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2 cursor-pointer"
            >
              <HiOutlineSparkles className="w-5 h-5" />
              <span>Book Free Demo</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <a
              href="#live-demo-phone"
              onClick={(e) => handleNavClick(e, '#live-demo-phone', 'live-demo')}
              className="px-2.5 py-2 rounded-lg bg-gradient-to-r from-emerald-500 to-[#0a8543] text-white font-bold text-[11px] sm:text-sm whitespace-nowrap shadow-sm"
            >
              Live Demo
            </a>
            <button
              onClick={onOpenDemoModal}
              className="px-2.5 py-2 rounded-lg bg-[#f26522] text-white font-bold text-[11px] sm:text-sm whitespace-nowrap shadow-sm cursor-pointer"
            >
              Book Free Demo
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? (
                <HiOutlineXMark className="w-8 h-8 text-slate-900" />
              ) : (
                <HiOutlineBars3 className="w-8 h-8 text-slate-900" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <div 
        className={`lg:hidden absolute inset-x-0 top-full z-50 bg-white border-b border-slate-200 shadow-xl transition-all duration-300 ease-in-out overflow-y-auto ${
          mobileMenuOpen ? 'max-h-[calc(100vh-120px)] pt-4 pb-24 opacity-100' : 'max-h-0 py-0 opacity-0 pointer-events-none overflow-hidden'
        }`}
      >
        <div className="px-5 space-y-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href, link.id)}
                className={`block px-4 py-3 rounded-xl text-lg font-bold transition-colors ${
                  link.highlight
                    ? 'text-white bg-gradient-to-r from-emerald-500 to-[#0a8543]'
                    : isActive 
                      ? 'text-[#f26522] bg-orange-50 font-extrabold' 
                      : 'text-slate-800 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </a>
            );
          })}

          <div className="pt-4 border-t border-slate-200 space-y-3">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDemoModal();
              }}
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-600 text-white font-bold text-lg shadow-md text-center flex items-center justify-center gap-2"
            >
              <HiOutlineSparkles className="w-5 h-5" />
              <span>Book Free Demo</span>
            </button>

            <a
              href={brochurePdf}
              download="Brochure-Vikas-Darpan.pdf"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 px-4 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-base shadow-sm text-center flex items-center justify-center gap-2"
            >
              <HiOutlineArrowDownTray className="w-5 h-5" />
              <span>Download App Brochure</span>
            </a>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="py-2.5 px-3 rounded-lg bg-slate-100 text-slate-800 font-bold text-sm text-center flex items-center justify-center gap-1.5"
              >
                <HiOutlinePhone className="w-4 h-4 text-[#0c2340]" />
                <span>कॉल करें</span>
              </a>
              <a
                href={CONTACT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-lg bg-emerald-50 text-[#0a8543] border border-emerald-200 font-bold text-sm text-center flex items-center justify-center gap-1.5"
              >
                <FaWhatsapp className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
