import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  HiOutlinePhone, 
  HiOutlineMapPin, 
  HiOutlineSparkles,
  HiOutlineEnvelope,
  HiOutlineGlobeAlt
} from 'react-icons/hi2';
import { FaWhatsapp, FaFacebook, FaInstagram, FaYoutube, FaLinkedin } from 'react-icons/fa';
import { CONTACT_INFO, SOCIAL_LINKS } from '../data/platformData';
import headerLogoImg from '../assets/header-logo.png';

export default function Footer() {
  const navigate = useNavigate();
  const quickLinks = [
    { name: "होम", href: "#home" },
    { name: "ऐप के फायदे", href: "#citizen-benefits" },
    { name: "मिशन 2027 चुनाव", href: "#mission-2027" },
    { name: "ऐप की सुविधाएं", href: "#citizen-features" },
    { name: "एडमिन पैनल", href: "#admin-panel" },
    { name: "लाइव डेमो", href: "#live-demo" },
    { name: "प्लान्स", href: "#plans" },
    { name: "संपर्क करें", href: "#contact-faq" }
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    if (href.startsWith('#')) {
      navigate('/' + href);
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-700 relative overflow-hidden pb-24 md:pb-0">
      {/* Top Accent Strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#f26522] via-[#0c2340] to-[#0a8543]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          
          {/* Col 1: Brand Info & Description */}
          <div className="space-y-4 lg:col-span-1">
            <a href="/" onClick={(e) => { e.preventDefault(); navigate('/'); }} className="inline-block">
              <img 
                src={headerLogoImg} 
                alt="मिशन 2027" 
                className="h-16 w-auto object-contain"
              />
            </a>

            {/* Official DigiCoders Product Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold border border-slate-700 shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>An Official Flagship Product of</span>
              <a 
                href="https://digicoders.in" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-amber-400 hover:text-amber-300 underline font-extrabold"
              >
                DigiCoders
              </a>
            </div>
            
            <p className="text-base font-medium text-slate-600 leading-relaxed">
              <strong>मिशन 2027</strong> एवं <strong>विकास दर्पण</strong> — यह संपूर्ण डिजिटल इलेक्शन व जनसंवाद प्लेटफॉर्म <a href="https://digicoders.in" target="_blank" rel="noopener noreferrer" className="text-[#f26522] font-bold hover:underline">DigiCoders Technologies (digicoders.in)</a> द्वारा विकसित एवं संचालित किया गया है।
            </p>

            <div className="pt-1 flex items-center gap-3">
              <a 
                href={SOCIAL_LINKS.whatsappChannel} 
                target="_blank" 
                rel="noopener noreferrer" 
                title="WhatsApp Channel" 
                className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#0a8543] hover:bg-[#0a8543] hover:text-white transition-all shadow-xs"
              >
                <FaWhatsapp className="w-4 h-4" />
              </a>
              <a 
                href={SOCIAL_LINKS.instagram} 
                target="_blank" 
                rel="noopener noreferrer" 
                title="Instagram" 
                className="w-9 h-9 rounded-xl bg-pink-50 border border-pink-200 flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-all shadow-xs"
              >
                <FaInstagram className="w-4 h-4" />
              </a>
              <a 
                href={SOCIAL_LINKS.facebook} 
                target="_blank" 
                rel="noopener noreferrer" 
                title="Facebook" 
                className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-xs"
              >
                <FaFacebook className="w-4 h-4" />
              </a>
              <a 
                href={SOCIAL_LINKS.youtube} 
                target="_blank" 
                rel="noopener noreferrer" 
                title="YouTube" 
                className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 hover:bg-rose-600 hover:text-white transition-all shadow-xs"
              >
                <FaYoutube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: जरूरी लिंक */}
          <div className="space-y-4">
            <h4 className="text-xl font-extrabold text-[#0c2340]">
              जरूरी लिंक
            </h4>
            <ul className="space-y-2 text-base font-semibold">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-slate-600 hover:text-[#f26522] transition-colors flex items-center gap-1.5"
                  >
                    <span>•</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: अन्य जानकारी */}
          <div className="space-y-4">
            <h4 className="text-xl font-extrabold text-[#0c2340]">
              अन्य जानकारी
            </h4>
            <ul className="space-y-2.5 text-base font-semibold text-slate-600">
              <li>
                <Link to="/privacy" className="hover:text-[#f26522] transition-colors">
                  गोपनीयता नीति (Privacy Policy)
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#f26522] transition-colors">
                  नियम और शर्तें (Terms & Conditions)
                </Link>
              </li>
              <li>
                <span className="text-slate-500 font-normal text-sm">
                  सुरक्षित क्लाउड होस्टिंग एवं डेटा एन्क्रिप्शन
                </span>
              </li>
              <li>
                <span className="text-slate-500 font-normal text-sm">
                  24x7 निरंतर तकनीकी सहायता
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: संपर्क */}
          <div className="space-y-4">
            <h4 className="text-xl font-extrabold text-[#0c2340]">
              संपर्क
            </h4>
            <div className="space-y-3 text-base font-medium text-slate-600">
              <a 
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="flex items-center gap-2.5 hover:text-[#f26522] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-50 text-[#f26522] flex items-center justify-center shrink-0">
                  <HiOutlinePhone className="w-4 h-4" />
                </div>
                <span className="font-bold text-slate-900">{CONTACT_INFO.phone}</span>
              </a>

              <a 
                href={CONTACT_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#0a8543] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-[#0a8543] flex items-center justify-center shrink-0">
                  <FaWhatsapp className="w-4 h-4" />
                </div>
                <span>WhatsApp: <strong className="text-slate-900">{CONTACT_INFO.phone}</strong></span>
              </a>

              <a 
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-2.5 hover:text-[#0c2340] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                  <HiOutlineEnvelope className="w-4 h-4" />
                </div>
                <span>{CONTACT_INFO.email}</span>
              </a>

              <a 
                href="https://digicoders.in"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-[#f26522] transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <HiOutlineGlobeAlt className="w-4 h-4" />
                </div>
                <span className="font-bold text-slate-800 hover:text-[#f26522]">www.digicoders.in</span>
              </a>

              <div className="flex items-start gap-2.5 text-sm text-slate-500 pt-1">
                <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
                  <HiOutlineMapPin className="w-4 h-4" />
                </div>
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-slate-500 font-medium">
          <div>
            © {new Date().getFullYear()} मिशन 2027. सर्वाधिकार सुरक्षित | Developed & Managed by{' '}
            <a 
              href="https://digicoders.in" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="font-bold text-[#f26522] hover:underline"
            >
              DigiCoders Technologies (digicoders.in)
            </a>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <a 
              href="https://digicoders.in" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-slate-600 hover:text-[#f26522] font-semibold"
            >
              digicoders.in
            </a>
            <span>•</span>
            <span>गोपनीयता सुरक्षित</span>
            <span>•</span>
            <span>Made in India 🇮🇳</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
