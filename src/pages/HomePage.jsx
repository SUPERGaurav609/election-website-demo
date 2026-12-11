import React, { useState } from 'react';
import WelcomeBannerModal from '../components/WelcomeBannerModal';
import {
  HiOutlineSparkles,
  HiOutlinePhone,
  HiOutlineArrowRight,
  HiOutlineShieldCheck,
  HiOutlineCheckCircle,
  HiOutlineDevicePhoneMobile,
  HiOutlineComputerDesktop,
  HiOutlineUserGroup,
  HiOutlineMapPin,
  HiOutlineBuildingLibrary,
  HiOutlineUser,
  HiOutlineCheckBadge,
  HiOutlineCheck,
  HiOutlineDocumentCheck,
  HiOutlineDocumentText,
  HiOutlineChatBubbleLeftRight,
  HiOutlineWrenchScrewdriver,
  HiOutlineCalendarDays,
  HiOutlinePhoto,
  HiOutlineVideoCamera,
  HiOutlineNewspaper,
  HiOutlineBellAlert,
  HiOutlineLanguage,
  HiOutlineMagnifyingGlass,
  HiOutlineArrowDownTray,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlineQrCode,
  HiOutlineCog6Tooth,
  HiOutlineShare,
  HiOutlineGlobeAlt,
  HiOutlineLockClosed,
  HiOutlineArrowTopRightOnSquare,
  HiOutlineQuestionMarkCircle,
  HiOutlineIdentification,
  HiOutlineChartBar,
  HiOutlineInboxStack,
  HiOutlineFingerPrint,
  HiOutlineMegaphone
} from 'react-icons/hi2';
import {
  FaWhatsapp,
  FaAndroid,
  FaGooglePlay,
  FaApple
} from 'react-icons/fa';
import confetti from 'canvas-confetti';
import { CONTACT_INFO } from '../data/platformData';
import HeroBannerSlider from '../components/HeroBannerSlider';
import DeferredVideo from '../components/DeferredVideo';
import TierPlansSection from '../components/TierPlansSection';
import citizenPromoVideo from '../assets/meadia/citizen-app-promo.mp4';
import adminPromoVideo from '../assets/meadia/admin-panel-promo.mp4';
import jantaSamparkImg from '../assets/features/janta-sampark.jpg';
import digitalCommunityImg from '../assets/features/digital-community.jpg';
import apniPehchanImg from '../assets/features/apni-pehchan.jpg';
import kaamKiJaankariImg from '../assets/features/kaam-ki-jaankari.jpg';
import jantaSamasyaImg from '../assets/features/janta-samasya.jpg';
import samayKiBachatImg from '../assets/features/samay-ki-bachat.jpg';
import jarooriSoochanaImg from '../assets/features/jaroori-soochana.jpg';
import jantaKiRaayImg from '../assets/features/janta-ki-raay.jpg';
import apniTeamImg from '../assets/features/apni-team.jpg';
import kaamKaRecordImg from '../assets/features/kaam-ka-record.jpg';
import gaonWardJaankariImg from '../assets/features/gaon-ward-jaankari.jpg';
import kahinSeBhiKaamImg from '../assets/features/kahin-se-bhi-kaam.jpg';
import mission2027BannerImg from '../assets/features/mission-2027-banner.jpg';
import pwaHomeScreenshot from '../assets/pwa-home-screenshot.png';
import pwaAboutScreenshot from '../assets/pwa-about-screenshot.png';
import pwaWorksScreenshot from '../assets/pwa-works-screenshot.png';
import pwaEventsScreenshot from '../assets/pwa-events-screenshot.png';
import pwaPollsScreenshot from '../assets/pwa-polls-screenshot.png';
import pwaComplaintsScreenshot from '../assets/pwa-complaints-screenshot.png';
import pwaMembershipScreenshot from '../assets/pwa-membership-screenshot.png';
import pwaGalleryScreenshot from '../assets/pwa-gallery-screenshot.png';
import pwaNewsScreenshot from '../assets/pwa-news-screenshot.png';
import pwaMenuScreenshot from '../assets/pwa-menu-screenshot.png';
import pwaManifestoScreenshot from '../assets/pwa-manifesto-screenshot.png';
import pwaPosterScreenshot from '../assets/pwa-poster-screenshot.png';
import pwaVideoScreenshot from '../assets/pwa-video-screenshot.png';
import pwaNotificationsScreenshot from '../assets/pwa-notifications-screenshot.png';
import pwaPrivacyScreenshot from '../assets/pwa-privacy-screenshot.png';
import pwaTermsScreenshot from '../assets/pwa-terms-screenshot.png';

// Dynamically load images from assets
const citizenAppImages = import.meta.glob('../assets/citizen-app images/*.{jpeg,jpg,png,webp}', { eager: true, query: '?url', import: 'default' });
const adminAppImages = import.meta.glob('../assets/admin-app images/*.{jpeg,jpg,png,webp}', { eager: true, query: '?url', import: 'default' });
const featureImages = import.meta.glob('../assets/features/*.svg', { eager: true, query: '?url', import: 'default' });

const citizenScreenshots = Object.values(citizenAppImages);
const adminScreenshots = Object.values(adminAppImages);

export default function HomePage({ onOpenDemoModal }) {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (idx) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const handleScrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  // Section 2: Citizen App Benefits — reordered by priority, minimal detail
  const citizenBenefits = [
    { id: 1,  title: "जनता से सीधा संपर्क",      icon: <HiOutlinePhone className="w-10 h-10 text-[#f26522]" />,           svgBg: "from-orange-500/10 via-amber-500/5 to-transparent",   img: jantaSamparkImg },
    { id: 3,  title: "अपनी अलग पहचान",           icon: <HiOutlineSparkles className="w-10 h-10 text-[#0a8543]" />,         svgBg: "from-emerald-500/10 via-teal-500/5 to-transparent",   img: apniPehchanImg },
    { id: 4,  title: "अपने काम की जानकारी",      icon: <HiOutlineWrenchScrewdriver className="w-10 h-10 text-sky-600" />,  svgBg: "from-sky-500/10 via-cyan-500/5 to-transparent",       img: kaamKiJaankariImg },
    { id: 5,  title: "जनता की समस्याएं जानें",   icon: <HiOutlineChatBubbleLeftRight className="w-10 h-10 text-amber-500" />, svgBg: "from-amber-500/10 via-yellow-500/5 to-transparent",  img: jantaSamasyaImg },
    { id: 7,  title: "जरूरी सूचना पहुंचाएं",     icon: <HiOutlineBellAlert className="w-10 h-10 text-rose-500" />,          svgBg: "from-rose-500/10 via-pink-500/5 to-transparent",      img: jarooriSoochanaImg },
    { id: 8,  title: "जनता की राय जानें",         icon: <HiOutlineCheckCircle className="w-10 h-10 text-indigo-500" />,      svgBg: "from-indigo-500/10 via-violet-500/5 to-transparent",  img: jantaKiRaayImg },
    { id: 9,  title: "अपनी टीम संभालें",          icon: <HiOutlineUser className="w-10 h-10 text-teal-600" />,              svgBg: "from-teal-500/10 via-emerald-500/5 to-transparent",   img: apniTeamImg },
    { id: 10, title: "काम का पूरा रिकॉर्ड",       icon: <HiOutlineDocumentCheck className="w-10 h-10 text-blue-600" />,     svgBg: "from-blue-500/10 via-sky-500/5 to-transparent",       img: kaamKaRecordImg },
    { id: 2,  title: "अपना डिजिटल समुदाय",       icon: <HiOutlineUserGroup className="w-10 h-10 text-[#0c2340]" />,        svgBg: "from-blue-500/10 via-indigo-500/5 to-transparent",    img: digitalCommunityImg },
    { id: 6,  title: "समय की बचत",               icon: <HiOutlineCheckBadge className="w-10 h-10 text-emerald-600" />,     svgBg: "from-emerald-500/10 via-green-500/5 to-transparent",  img: samayKiBachatImg },
    { id: 11, title: "गांव और वार्ड की जानकारी",  icon: <HiOutlineMapPin className="w-10 h-10 text-orange-600" />,          svgBg: "from-orange-500/10 via-amber-500/5 to-transparent",   img: gaonWardJaankariImg },
    { id: 12, title: "कहीं से भी काम संभालें",    icon: <HiOutlineComputerDesktop className="w-10 h-10 text-[#0c2340]" />, svgBg: "from-slate-500/10 via-slate-400/5 to-transparent",    img: kahinSeBhiKaamImg },
  ];

  // Section: 20 Complete Citizen App Features with Neutral Theme Images (No Political Faces/Logos)
  const citizenFeatures = [
    {
      num: 1,
      title: "आसान रजिस्ट्रेशन",
      desc: "मोबाइल नंबर और OTP से आसानी से ऐप पर जुड़ें।",
      icon: <HiOutlineDevicePhoneMobile className="w-8 h-8 text-[#f26522]" />,
      tag: "सुरक्षित लॉगिन",
      uiPreview: "📱 OTP Verification • Zero Password Hassle"
    },
    {
      num: 2,
      title: "आपका परिचय",
      desc: "आपके बारे में, आपके अनुभव और आपके कार्यों की जानकारी देखें।",
      icon: <HiOutlineUser className="w-8 h-8 text-[#0c2340]" />,
      tag: "डिजिटल प्रोफाइल",
      uiPreview: "👤 विज़न, संदेश एवं सामाजिक उपलब्धियां"
    },
    {
      num: 3,
      title: "ऑनलाइन सदस्यता",
      desc: "घर बैठे सदस्यता के लिए आवेदन करें।",
      icon: <HiOutlineUserGroup className="w-8 h-8 text-[#0a8543]" />,
      tag: "सदस्य अभियान",
      uiPreview: "📝 डिजिटल सदस्यता फॉर्म एवं ऑटो वेरिफिकेशन"
    },
    {
      num: 4,
      title: "डिजिटल पहचान पत्र",
      desc: "सदस्यता मंजूर होने के बाद अपना डिजिटल पहचान पत्र प्राप्त करें।",
      icon: <HiOutlineIdentification className="w-8 h-8 text-sky-600" />,
      tag: "आईडी कार्ड",
      uiPreview: "🪪 QR कोड युक्त डिजिटल मेंबरशिप कार्ड"
    },
    {
      num: 5,
      title: "जन समस्या",
      desc: "अपनी समस्या फोटो और जानकारी के साथ भेजें।",
      icon: <HiOutlineChatBubbleLeftRight className="w-8 h-8 text-amber-500" />,
      tag: "शिकायत दर्ज",
      uiPreview: "📸 फोटो अपलोड + लोकेशन टैग + विवरण"
    },
    {
      num: 6,
      title: "समस्या की स्थिति",
      desc: "देखें कि आपकी समस्या पर काम शुरू हुआ है या उसका समाधान हो गया है।",
      icon: <HiOutlineCheckBadge className="w-8 h-8 text-emerald-600" />,
      tag: "लाइव ट्रैकिंग",
      uiPreview: "⏳ लंबित ➔ ⚙️ प्रगति पर ➔ ✅ निस्तारित"
    },
    {
      num: 7,
      title: "विकास कार्य",
      desc: "अपने क्षेत्र में चल रहे और पूरे हो चुके विकास कार्य देखें।",
      icon: <HiOutlineWrenchScrewdriver className="w-8 h-8 text-orange-500" />,
      tag: "विकास ट्रैकर",
      uiPreview: "🏗️ स्वीकृत बजट, कार्य प्रगति व फोटो विवरण"
    },
    {
      num: 8,
      title: "मेरे क्षेत्र के काम",
      desc: "अपने गांव, वार्ड और पंचायत के विकास कार्यों की जानकारी प्राप्त करें।",
      icon: <HiOutlineMapPin className="w-8 h-8 text-blue-600" />,
      tag: "स्थानीय सूची",
      uiPreview: "📍 ब्लॉक, ग्राम पंचायत व वार्ड अनुसार फिल्टर"
    },
    {
      num: 9,
      title: "कार्यक्रम",
      desc: "आने वाले कार्यक्रमों और बैठकों की जानकारी देखें।",
      icon: <HiOutlineCalendarDays className="w-8 h-8 text-purple-600" />,
      tag: "जनसंपर्क कैलेंडर",
      uiPreview: "📅 बैठक, जनसंवाद व जनसभा का समय व स्थल"
    },
    {
      num: 10,
      title: "कार्यक्रम में शामिल हों",
      desc: "कार्यक्रम की जानकारी देखें और शामिल होने की पुष्टि करें।",
      icon: <HiOutlineCheckCircle className="w-8 h-8 text-teal-600" />,
      tag: "उपस्थिति पुष्टि",
      uiPreview: "✅ RSVP पुष्टि + रिमाइंडर नोटिफिकेशन"
    },
    {
      num: 11,
      title: "जनता की राय",
      desc: "अलग-अलग विषयों पर अपनी राय और सुझाव दें।",
      icon: <HiOutlineDocumentCheck className="w-8 h-8 text-indigo-500" />,
      tag: "पब्लिक पोल",
      uiPreview: "📊 1-क्लिक वोटिंग एवं जनभावना विश्लेषण"
    },
    {
      num: 12,
      title: "संकल्प पत्र",
      desc: "योजनाओं और संकल्प पत्र की जानकारी देखें और डाउनलोड करें।",
      icon: <HiOutlineShieldCheck className="w-8 h-8 text-rose-500" />,
      tag: "विजन डॉक्यूमेंट",
      uiPreview: "📄 पीडीएफ डाउनलोड + प्रमुख संकल्प सूची"
    },
    {
      num: 13,
      title: "फोटो गैलरी",
      desc: "कार्यक्रमों और विकास कार्यों की फोटो देखें।",
      icon: <HiOutlinePhoto className="w-8 h-8 text-cyan-600" />,
      tag: "एचडी फोटो",
      uiPreview: "🖼️ कार्यक्रमों व निरीक्षण की हाई-क्वालिटी फोटो"
    },
    {
      num: 14,
      title: "वीडियो गैलरी",
      desc: "महत्वपूर्ण कार्यक्रमों और गतिविधियों के वीडियो देखें।",
      icon: <HiOutlineVideoCamera className="w-8 h-8 text-amber-600" />,
      tag: "वीडियो हब",
      uiPreview: "🎥 जनसंवाद व भाषणों के सीधे वीडियो"
    },
    {
      num: 15,
      title: "अपना पोस्टर बनाएं",
      desc: "उपलब्ध डिजाइन में अपना नाम और फोटो लगाकर पोस्टर बनाएं।",
      icon: <HiOutlineSparkles className="w-8 h-8 text-[#f26522]" />,
      tag: "पोस्टर स्टूडियो",
      uiPreview: "🎨 त्योहार व बधाई पोस्टर सीधे WhatsApp पर शेयर"
    },
    {
      num: 16,
      title: "नई खबरें",
      desc: "अपने क्षेत्र की जरूरी खबरें और जानकारी प्राप्त करें।",
      icon: <HiOutlineNewspaper className="w-8 h-8 text-slate-700" />,
      tag: "समाचार बुलेटिन",
      uiPreview: "📰 स्थानीय प्रेस विज्ञप्ति एवं दैनिक अपडेट्स"
    },
    {
      num: 17,
      title: "मोबाइल पर सूचना",
      desc: "महत्वपूर्ण सूचनाएं और घोषणाएं मोबाइल पर प्राप्त करें।",
      icon: <HiOutlineBellAlert className="w-8 h-8 text-emerald-600" />,
      tag: "पुश नोटिफिकेशन",
      uiPreview: "🔔 सीधे मोबाइल स्क्रीन पर जरूरी संदेश"
    },
    {
      num: 18,
      title: "अपनी जानकारी बदलें",
      desc: "अपने प्रोफाइल की जानकारी आसानी से अपडेट करें।",
      icon: <HiOutlineCog6Tooth className="w-8 h-8 text-[#0c2340]" />,
      tag: "प्रोफाइल सेटिंग",
      uiPreview: "⚙️ नाम, पता, वार्ड व मोबाइल नंबर संपादन"
    },
    {
      num: 19,
      title: "अपनी भाषा चुनें",
      desc: "उपलब्ध भाषाओं में अपनी पसंद की भाषा चुनें।",
      icon: <HiOutlineLanguage className="w-8 h-8 text-blue-500" />,
      tag: "बहुभाषी",
      uiPreview: "🌐 हिंदी व अन्य क्षेत्रीय भाषाओं का समर्थन"
    },
    {
      num: 20,
      title: "जानकारी खोजें",
      desc: "ऐप में खबरें, कार्यक्रम और विकास कार्य आसानी से खोजें।",
      icon: <HiOutlineMagnifyingGlass className="w-8 h-8 text-[#0a8543]" />,
      tag: "स्मार्ट सर्च",
      uiPreview: "🔍 कीवर्ड द्वारा किसी भी कार्य या खबर की खोज"
    }
  ];

  // Admin Features (22 items with rich icons, tags and color styles)
  const adminFeatures = [
    { num: 1, title: "ऐप होम स्क्रीन व संपूर्ण रिकॉर्ड", desc: "नागरिक मोबाइल ऐप का मुख्य डैशबोर्ड—जहाँ विकास कार्य श्रेणियां, मुख्य सेवाएं, लाइव पोल, कार्यक्रम और ताज़ा अपडेट्स का पूरा रिकॉर्ड एक ही जगह दिखता है।", icon: <HiOutlineDevicePhoneMobile className="w-6 h-6 text-orange-500" />, tag: "मोबाइल होम पेज", color: "from-orange-500/10 to-transparent" },
    { num: 2, title: "जनप्रतिनिधि परिचय व विजन", desc: "माननीय जनप्रतिनिधि का संक्षिप्त परिचय, पद व विधानसभा क्षेत्र, जीवन का सफरनामा, पार्टी विचार और 24x7 संपर्क व सोशल मीडिया विवरण।", icon: <HiOutlineUser className="w-6 h-6 text-blue-600" />, tag: "नेता परिचय", color: "from-blue-500/10 to-transparent" },
    { num: 3, title: "क्षेत्रीय विकास कार्य व प्रगति", desc: "विधानसभा क्षेत्र में चल रहे, पूर्ण हुए एवं स्वीकृत विकास कार्यों (सड़क, बिजली, पानी, स्कूल, स्वास्थ्य) की पूरी सूची, बजट व स्थिति ट्रैकिंग।", icon: <HiOutlineWrenchScrewdriver className="w-6 h-6 text-emerald-600" />, tag: "विकास कार्य", color: "from-emerald-500/10 to-transparent" },
    { num: 4, title: "कार्यक्रम एवं जनसभाएं", desc: "आगामी जनसंवाद, रैलियां, कार्यकर्ता बैठकें और जनसभाओं की तारीख, समय व स्थान की पूरी जानकारी, लाइव आरएसवीपी (I Going) व शेयरिंग सुविधा।", icon: <HiOutlineCalendarDays className="w-6 h-6 text-purple-600" />, tag: "इवेंट कैलेंडर", color: "from-purple-500/10 to-transparent" },
    { num: 5, title: "जनमत सर्वेक्षण (Polls) व सीधी राय", desc: "क्षेत्रीय मुद्दों, प्राथमिकताओं और सरकारी योजनाओं पर जनता की राय जानने हेतु लाइव डिजिटल वोटिंग व जनमत सर्वेक्षण, तुरंत वोटिंग परिणाम।", icon: <HiOutlineDocumentCheck className="w-6 h-6 text-indigo-500" />, tag: "पब्लिक पोल", color: "from-indigo-500/10 to-transparent" },
    { num: 6, title: "जन समस्या एवं शिकायत दर्ज करें", desc: "नागरिक अपनी क्षेत्र सम्बन्धी समस्याएं, फोटो व विवरण के साथ सीधे दर्ज कर सकते हैं; पेंडिंग, इन-प्रोग्रेस व हल हुई शिकायतों का पूरा ट्रैकिंग सिस्टम।", icon: <HiOutlineChatBubbleLeftRight className="w-6 h-6 text-rose-500" />, tag: "शिकायत निवारण", color: "from-rose-500/10 to-transparent" },
    { num: 7, title: "डिजिटल सदस्यता आवेदन (Membership)", desc: "नागरिक घर बैठे सीधे मोबाइल से आधिकारिक सदस्य बनने हेतु ऑनलाइन आवेदन कर सकते हैं, डिजिटल सदस्यता कार्ड व विशेष अधिकार प्राप्त करें।", icon: <HiOutlineUserGroup className="w-6 h-6 text-emerald-600" />, tag: "सदस्यता अभियान", color: "from-emerald-500/10 to-transparent" },
    { num: 8, title: "फोटो गैलरी एवं मीडिया हब", desc: "क्षेत्रीय सम्मेलनों, पर्यावरण संरक्षण, चिकित्सा शिविर व विकास कार्यों की हाई-क्वालिटी तस्वीरों का व्यवस्थित एवं श्रेणीवार संग्रह।", icon: <HiOutlinePhoto className="w-6 h-6 text-cyan-600" />, tag: "फोटो गैलरी", color: "from-cyan-500/10 to-transparent" },
    { num: 9, title: "ताज़ा अपडेट्स एवं समाचार (Latest Updates)", desc: "शिक्षा, किसान कल्याण, डिजिटल पहल व विकास कार्यों से जुड़ी दैनिक खबरें, प्रेस विज्ञप्तियां और क्षेत्रीय अपडेट्स 1-क्लिक शेयरिंग के साथ।", icon: <HiOutlineNewspaper className="w-6 h-6 text-sky-600" />, tag: "न्यूज पब्लिश", color: "from-sky-500/10 to-transparent" },
    { num: 10, title: "मेनू एवं नागरिक सेवाएं (Menu & Services)", desc: "नागरिक प्रोफ़ाइल, पार्टी सदस्यता कार्ड, क्षेत्र व विकास कार्य, शिकायतें और जनमत पोल सहित सभी सुविधाओं का संपूर्ण 360° नेविगेशन मेनू।", icon: <HiOutlineInboxStack className="w-6 h-6 text-teal-600" />, tag: "नागरिक सेवाएं", color: "from-teal-500/10 to-transparent" },
    { num: 11, title: "संकल्प पत्र व विजन (Manifesto)", desc: "शिक्षा, स्वास्थ्य, किसान समृद्धि व महिला सुरक्षा हेतु 10 प्रमुख स्तंभों वाला आधिकारिक संकल्प पत्र, पीडीएफ डाउनलोड व 1-क्लिक शेयरिंग सुविधा।", icon: <HiOutlineBuildingLibrary className="w-6 h-6 text-emerald-600" />, tag: "संकल्प डॉक्यूमेंट", color: "from-emerald-500/10 to-transparent" },
    { num: 12, title: "पोस्टर व शुभकामना मेकर (Poster Studio)", desc: "त्योहारों, राष्ट्रीय दिवसों व बधाई संदेशों के लिए 1:1, 4:5, 9:16 साइज में फोटो व नाम युक्त ब्रांडेड पोस्टर बनाएं व सीधा WhatsApp पर शेयर करें।", icon: <HiOutlineSparkles className="w-6 h-6 text-amber-500" />, tag: "डिजिटल ब्रांडिंग", color: "from-amber-500/10 to-transparent" },
    { num: 13, title: "वीडियो गैलरी (Video Gallery)", desc: "माननीय जनप्रतिनिधि के आधिकारिक भाषण, जनसंवाद, रैलियों और विकास कार्यों के लाइव वीडियो सीधे नागरिक ऐप पर देखें।", icon: <HiOutlineVideoCamera className="w-6 h-6 text-violet-600" />, tag: "वीडियो हब", color: "from-violet-500/10 to-transparent" },
    { num: 14, title: "पुश नोटिफिकेशन व अलर्ट (Notifications)", desc: "महत्वपूर्ण घोषणाएं, शिकायतों की स्थिति व आगामी कार्यक्रमों के संदेश नागरिकों के मोबाइल पर सीधे रियल-टाइम पुश नोटिफिकेशन द्वारा भेजें।", icon: <HiOutlineBellAlert className="w-6 h-6 text-orange-600" />, tag: "डायरेक्ट ब्रॉडकास्ट", color: "from-orange-500/10 to-transparent" },
    { num: 15, title: "गोपनीयता नीति एवं डेटा सुरक्षा (Privacy Policy)", desc: "नागरिकों और मतदाताओं के व्यक्तिगत डेटा की सुरक्षा, एन्क्रिप्शन और प्राइवेसी अनुपालन से जुड़ी आधिकारिक गोपनीयता नीति।", icon: <HiOutlineShieldCheck className="w-6 h-6 text-rose-600" />, tag: "डेटा सुरक्षा", color: "from-rose-500/10 to-transparent" },
    { num: 16, title: "नियम एवं शर्तें (Terms & Conditions)", desc: "प्लेटफ़ॉर्म उपयोग के नियम, नागरिक आचार संहिता और कानूनी दिशा-निर्देशों का विस्तृत एवं स्पष्ट दस्तावेज़।", icon: <HiOutlineDocumentText className="w-6 h-6 text-indigo-600" />, tag: "कानूनी नियम", color: "from-indigo-500/10 to-transparent" }
  ];

  // Admin Benefits (8 items)
  const adminBenefits = [
    { title: "सारी जानकारी एक जगह", desc: "नागरिकों, विकास कार्यों और कार्यकर्ताओं का केंद्रीकृत रिकॉर्ड।" },
    { title: "टीम का आसान प्रबंधन", desc: "अपनी कोर टीम और स्वयंसेवकों को काम और अधिकार सौंपें।" },
    { title: "समय और मेहनत की बचत", desc: "कागजी झंझट खत्म, सारा प्रबंधन मोबाइल और लैपटॉप से।" },
    { title: "समस्याओं की स्थिति की जानकारी", desc: "कौन सी समस्या हल हुई और किस पर काम जारी है, तुरंत जानें।" },
    { title: "विकास कार्यों का पूरा रिकॉर्ड", desc: "फोटो, बजट और स्थिति के साथ पूरा ब्यौरा सुरक्षित रखें।" },
    { title: "कार्यक्रमों का आसान प्रबंधन", desc: "बैठकों और जनसंपर्क कार्यक्रमों का सुगम आयोजन।" },
    { title: "जरूरी रिपोर्ट तुरंत देखें", desc: "दैनिक, साप्ताहिक और मासिक प्रगति का स्पष्ट अवलोकन।" },
    { title: "कहीं से भी ऐप संभालें", desc: "कार्यालय में हों या क्षेत्र में, सुरक्षित क्लाउड एडमिन पैनल।" }
  ];

  // FAQs
  const faqs = [
    {
      q: "क्या ऐप मेरे नाम से बन सकता है?",
      a: "हां, ऐप को आपके नाम, फोटो, लोगो और जरूरत के अनुसार पूरी तरह से कस्टमाइज करके तैयार किया जा सकता है।"
    },
    {
      q: "क्या लोग मोबाइल नंबर से जुड़ सकते हैं?",
      a: "हां, नागरिक अपने मोबाइल नंबर और त्वरित OTP के माध्यम से बड़ी आसानी से ऐप पर जुड़ सकते हैं।"
    },
    {
      q: "क्या मैं अपने विकास कार्य दिखा सकता हूं?",
      a: "हां, आप अपने द्वारा कराए गए सभी विकास कार्यों की फोटो, पूरा विवरण, लागत और स्थिति ऐप पर जनता को दिखा सकते हैं।"
    },
    {
      q: "क्या जनता अपनी समस्या भेज सकती है?",
      a: "हां, नागरिक ऐप के माध्यम से अपनी समस्या फोटो और विवरण के साथ भेज सकते हैं और बाद में उसकी स्थिति भी ट्रैक कर सकते हैं।"
    },
    {
      q: "क्या मैं अपनी टीम को ऐप संभालने का काम दे सकता हूं?",
      a: "हां, एडमिन पैनल से आप अपनी टीम के सदस्यों को अलग-अलग जिम्मेदारियां और एक्सेस अधिकार (Roles & Permissions) दे सकते हैं।"
    },
    {
      q: "क्या ऐप की सुविधाएं बदली जा सकती हैं?",
      a: "बिल्कुल, उपलब्ध सभी सुविधाओं को आप अपनी सुविधा और आवश्यकता अनुसार कभी भी चालू या बंद कर सकते हैं।"
    },
    {
      q: "क्या पहले डेमो देख सकते हैं?",
      a: "हां, आप मोबाइल ऐप और एडमिन पैनल दोनों का लाइव डेमो निशुल्क देख और चलाकर परख सकते हैं।"
    },
    {
      q: "ऐप बनवाने का खर्च कितना होगा?",
      a: "खर्च आपकी आवश्यकता, क्षेत्र के विस्तार और चुनी गई सुविधाओं के अनुसार तय होता है। विस्तृत जानकारी के लिए हमारी टीम से संपर्क करें।"
    }
  ];

  return (
    <div className="space-y-16 sm:space-y-24 pb-20 bg-slate-50 text-slate-800">
      <WelcomeBannerModal onOpenDemoModal={onOpenDemoModal} />

      {/* ========================================================
          1. MAIN HERO SECTION WITH DUAL DEVICE PREVIEW (LAPTOP + PHONE)
      ======================================================== */}
      <section id="home" className="relative overflow-hidden bg-gradient-to-br from-[#0c2340] via-[#102e52] to-[#06162a] text-white pt-5 pb-16 sm:pt-6 sm:pb-20 border-b border-slate-700/50">
        <div className="absolute inset-0 bg-[radial-gradient(#f26522_1px,transparent_1px)] [background-size:28px_28px] opacity-10 pointer-events-none"></div>
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-[#f26522]/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 -right-24 w-96 h-96 bg-[#0a8543]/15 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

            {/* Left Column: Heading & CTA Buttons */}
            <div className="lg:col-span-5 space-y-5 text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500/20 via-amber-500/15 to-transparent backdrop-blur-md border border-orange-400/30 text-amber-300 font-bold text-sm sm:text-base shadow-sm">
                <HiOutlineSparkles className="w-4 h-4 text-[#f26522] shrink-0" />
                <span>अपना मोबाइल ऐप बनवाएं</span>
              </div>

              <div className="space-y-2">
                <h1 className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-3xl sm:text-4xl lg:text-[1.85rem] xl:text-[2.25rem] font-black text-white tracking-tight leading-[1.2]">
                  <span className="text-amber-300">Vikas Darpan</span>
                  <span>के साथ</span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-[#f26522] to-amber-500 text-white shadow-md shadow-orange-500/30 whitespace-nowrap">Election 2027</span>
                  <span>की तैयारी</span>
                </h1>
               
                <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed pt-1">
                  <span className="text-amber-300 font-bold">Vikas Darpan क्या है?</span> सांसद, विधायक, नगर पंचायत अध्यक्ष, पार्षद, ग्राम प्रधान व भावी प्रत्याशियों के लिए <span className="text-sky-300 font-bold">Election 2027</span> की तैयारी का आपका अपना डिजिटल ऐप — जहाँ जनता की शिकायतें, विकास कार्यों का पूरा हिसाब और बूथ टीम एक साथ जुड़ती है, ताकि आपका काम हर वोटर तक दिखे।
                </p>
                <div className="flex flex-wrap gap-1.5 sm:gap-2 pt-1">
                  <span className="text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-emerald-300">✓ आपके नाम व फोटो से ऐप</span>
                  <span className="text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-sky-300">✓ शिकायत व विकास कार्य ट्रैकिंग</span>
                  <span className="text-[11px] sm:text-xs font-bold px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-amber-300">✓ फ्री लाइव डेमो</span>
                </div>
              </div>

              {/* Hero CTA Buttons: Call, Book Free Demo, WhatsApp in distinct colors */}
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 pt-2 pb-6 lg:pb-0">
                <a
                  href={`tel:${CONTACT_INFO.phoneRaw}`}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 text-white font-extrabold text-xs sm:text-base whitespace-nowrap shadow-lg shadow-blue-500/25 border border-sky-400/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <HiOutlinePhone className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                  <span>Call Us</span>
                </a>

                <button
                  type="button"
                  onClick={onOpenDemoModal}
                  className="inline-flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-[11px] sm:text-base whitespace-nowrap shadow-lg shadow-orange-500/30 border border-orange-300/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <HiOutlineSparkles className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0" />
                  <span>Book Free Demo</span>
                </button>

                <a
                  href={CONTACT_INFO.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2.5 sm:py-3 rounded-xl bg-gradient-to-r from-[#25D366] to-[#0a8543] hover:from-emerald-500 hover:to-[#086b36] text-white font-extrabold text-xs sm:text-base whitespace-nowrap shadow-lg shadow-emerald-500/25 border border-emerald-300/30 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                >
                  <FaWhatsapp className="w-5 h-5 shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Combined Dual Device Mockup (Tilted/Jhuka hua by default, Straightens on Hover - TALLER DISPLAY) */}
            <div className="lg:col-span-7 flex justify-center items-center relative py-2 lg:py-0 w-full group/devices">
              {/* Vibrant Ambient Glows */}
              <div className="absolute w-[98%] h-[98%] bg-gradient-to-tr from-[#f26522]/20 via-amber-500/15 to-emerald-500/15 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative w-full max-w-[800px] flex items-end justify-start">

                {/* 1. LAPTOP MOCKUP (Admin Panel Screen Recording - TALLER ASPECT RATIO 16/10.8) */}
                <div className="w-[83%] sm:w-[82%] flex flex-col items-center relative z-10 transform -rotate-1.5 -skew-y-0.5 group-hover/devices:rotate-0 group-hover/devices:skew-y-0 transition-all duration-500 ease-out">
                  {/* Laptop Display Lid */}
                  <div className="w-full rounded-t-2xl sm:rounded-t-3xl bg-[#1a202c] p-2.5 sm:p-3 border-2 border-slate-600/90 shadow-2xl relative">
                    {/* Camera Dot */}
                    <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center">
                      <span className="w-0.5 h-0.5 rounded-full bg-sky-400"></span>
                    </div>

                    {/* Browser Bar */}
                    <div className="bg-slate-900 rounded-t-lg px-3 py-1.5 flex items-center justify-between border-b border-slate-800 text-xs">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
                        <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
                      </div>
                      <span className="text-slate-200 font-bold px-3 py-0.5 bg-slate-800/90 rounded text-xs sm:text-sm border border-slate-700/60 shadow-xs">
                        विकास दर्पण • Admin Control Panel
                      </span>
                      <span className="text-[10px] sm:text-xs font-bold text-emerald-400 flex items-center gap-1 bg-emerald-950/70 border border-emerald-500/30 px-2 py-0.5 rounded">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        लाइव
                      </span>
                    </div>

                    {/* Admin Video Screen (Taller Aspect 16/10.8) */}
                    <div className="aspect-[16/10.8] bg-black overflow-hidden relative rounded-b-lg">
                      <DeferredVideo src={adminPromoVideo} className="w-full h-full object-cover" />
                      <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-black/85 backdrop-blur-xs text-amber-300 text-xs font-bold border border-white/10 flex items-center gap-1.5 shadow-md">
                        <HiOutlineComputerDesktop className="w-4 h-4 text-[#f26522]" />
                        <span>एडमिन डैशबोर्ड रिकॉर्डिंग</span>
                      </div>
                    </div>
                  </div>

                  {/* Laptop Base */}
                  <div className="w-[104%] h-3.5 sm:h-5 bg-gradient-to-b from-[#2d3748] to-[#1a202c] rounded-b-xl border-t border-slate-600 shadow-2xl relative flex justify-center">
                    <div className="w-20 h-1.5 bg-[#1a202c] rounded-b-md"></div>
                  </div>
                  {/* Laptop Shadow */}
                  <div className="w-[92%] h-3 bg-black/70 blur-md rounded-full mt-0.5"></div>
                </div>

                {/* 2. SMARTPHONE MOCKUP (Citizen App - TALLER & BIGGER DISPLAY) */}
                <div className="absolute right-0 bottom-1 w-[160px] sm:w-[200px] md:w-[235px] z-20 transform rotate-2 group-hover/devices:rotate-0 group-hover/devices:scale-104 transition-all duration-500 ease-out drop-shadow-2xl">
                  <div className="rounded-[2.4rem] sm:rounded-[2.8rem] p-2 sm:p-2.5 bg-gradient-to-b from-slate-700 via-slate-800 to-slate-900 border-2 sm:border-[3.5px] border-slate-500/90 shadow-2xl relative">
                    
                    {/* Notch / Speaker */}
                    <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-black rounded-full z-40 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-slate-800 mr-1.5"></div>
                      <div className="w-6 h-0.5 rounded-full bg-slate-700"></div>
                    </div>

                    {/* Status Bar */}
                    <div className="absolute top-2 left-2 right-2 h-4.5 bg-black/95 z-30 flex items-center justify-between px-3 text-white text-[8.5px] sm:text-[9.5px] font-bold rounded-t-[1.8rem] pointer-events-none select-none">
                      <span>9:41</span>
                      <div className="flex items-center gap-1 text-[8px] sm:text-[8.5px] text-slate-300">
                        <span>5G</span>
                        <span>100%</span>
                      </div>
                    </div>

                    {/* Mobile Screen with Citizen App Video (Taller Aspect 9/19.5) */}
                    <div className="relative rounded-[1.8rem] sm:rounded-[2.2rem] overflow-hidden bg-black aspect-[9/19.5] border border-slate-800 shadow-inner">
                      <DeferredVideo src={citizenPromoVideo} className="w-full h-full object-cover" />

                      {/* Floating Badge */}
                      <div className="absolute bottom-2.5 left-1.5 right-1.5 px-2.5 py-1 rounded-lg bg-black/85 backdrop-blur-xs text-white text-[9.5px] sm:text-[10.5px] font-extrabold border border-white/15 flex items-center justify-center gap-1 shadow-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span className="text-amber-300">नागरिक ऐप</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          2. CITIZEN APP BENEFITS SECTION (DIRECTLY AFTER HERO)
      ======================================================== */}
      <section id="citizen-benefits" className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#f26522] font-bold text-base">
            <HiOutlineSparkles className="w-5 h-5" />
            <span>सीधे जनता तक पहुंच</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
            अपना ऐप बनवाने से आपको क्या फायदा होगा?
          </h2>

          <p className="text-lg sm:text-xl text-slate-600 font-medium">
            डिजिटल माध्यम से जनसंपर्क को सुव्यवस्थित करें और अपने क्षेत्र के हर नागरिक से सीधा संपर्क बनाएं।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {citizenBenefits.map((b) => (
            <div
              key={b.id}
              className="premium-card p-5 flex flex-col space-y-4 relative overflow-hidden group hover:border-[#f26522] transition-all bg-white"
            >
              <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-bl ${b.svgBg} rounded-bl-full pointer-events-none`}></div>

              <div className="w-full h-44 rounded-2xl overflow-hidden border border-slate-200 shadow-sm group-hover:scale-102 transition-transform duration-300">
                <img src={b.img} alt={b.title} className="w-full h-full object-cover object-center" />
              </div>

              <div className="flex items-center gap-3 relative z-10">
                <div className="w-11 h-11 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs shrink-0">
                  {b.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-[#0c2340]">{b.title}</h3>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100 relative z-10">
                <button
                  onClick={onOpenDemoModal}
                  className="text-sm font-bold text-[#f26522] hover:underline cursor-pointer flex items-center gap-1"
                >
                  <HiOutlineSparkles className="w-4 h-4" />
                  Book Free Demo
                </button>
                <span className="flex items-center gap-1 text-emerald-600 text-sm font-bold">
                  <HiOutlineCheckCircle className="w-5 h-5" />
                  सक्रिय
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Demo CTA between sections */}
        <div className="text-center pt-8">
          <button
            onClick={onOpenDemoModal}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xl shadow-lg transition-all transform hover:scale-103 cursor-pointer"
          >
            Book Free Demo
          </button>
        </div>
      </section>

      {/* ========================================================
          3. MISSION 2027 ELECTION TARGET SECTION
      ======================================================== */}
      <section id="mission-2027" className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="rounded-3xl shadow-2xl overflow-hidden border border-slate-200/60 bg-white group">
          {/* Main Visual Banner */}
          <div className="w-full relative overflow-hidden">
            <img
              src={mission2027BannerImg}
              alt="2027 चुनावों के लिए आज से ही करें डिजिटल तैयारी"
              className="w-full h-auto object-cover block"
            />
          </div>

          {/* Bottom Action Strip with Direct Interactive Buttons */}
          <div className="p-4 sm:p-6 bg-gradient-to-r from-[#0c2340] via-[#163a69] to-[#0a8543] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-white">
              <span className="w-3 h-3 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="font-extrabold text-base sm:text-lg">
                Mission 2027 — Election Digital Management Platform
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={onOpenDemoModal}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-base sm:text-lg shadow-md transition-all flex items-center gap-2 transform hover:scale-102"
              >
                <HiOutlineSparkles className="w-5 h-5" />
                <span>Mission 2027 की तैयारी शुरू करें →</span>
              </button>

              <a
                href={`tel:${CONTACT_INFO.phoneRaw}`}
                className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#0c2340] font-extrabold text-base sm:text-lg shadow-md transition-all flex items-center gap-2"
              >
                <HiOutlinePhone className="w-5 h-5 text-[#f26522]" />
                <span>हमारी टीम से संपर्क करें</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          4. MARQUEE BANNER SLIDER GALLERY
      ======================================================== */}
      <section className="relative z-10">
        <HeroBannerSlider onOpenDemoModal={onOpenDemoModal} />
      </section>

      {/* ========================================================
          5. HOW CITIZENS CONNECT (4 Easy Steps)
      ======================================================== */}
      <section id="citizen-features" className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-sky-700 font-bold text-base">
            <HiOutlineQrCode className="w-5 h-5" />
            <span>Simple Process</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
            सिर्फ 4 आसान Steps में जुड़ें।
          </h2>

          <p className="text-lg sm:text-xl text-slate-600 font-medium">
            नागरिकों के लिए App से जुड़ना बेहद आसान और Secure है।
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { step: "Step 1", title: "QR Code या Play Store", desc: "QR स्कैन करें या Play Store से ऐप डाउनलोड करें।", icon: <HiOutlineQrCode className="w-10 h-10 text-[#f26522]" /> },
            { step: "Step 2", title: "अपना Area चुनें", desc: "अपना गांव, वार्ड या पंचायत सेलेक्ट करें।", icon: <HiOutlineMapPin className="w-10 h-10 text-[#0c2340]" /> },
            { step: "Step 3", title: "Number डालें", desc: "मोबाइल नंबर डालें और OTP से वेरीफाई करें।", icon: <HiOutlineDevicePhoneMobile className="w-10 h-10 text-[#0a8543]" /> },
            { step: "Step 4", title: "App से जुड़ जाएं", desc: "सभी सुविधाओं का लाभ लें — बिल्कुल मुफ्त।", icon: <HiOutlineCheckBadge className="w-10 h-10 text-amber-500" /> }
          ].map((s, idx) => (
            <div key={idx} className="premium-card p-6 sm:p-8 text-center space-y-4 relative bg-white hover:border-[#f26522] transition-all group">
              <span className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-[#f26522] to-amber-500 text-white font-extrabold text-sm shadow-sm">
                {s.step}
              </span>
              <div className="w-20 h-20 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto shadow-xs group-hover:bg-orange-50 transition-colors">
                {s.icon}
              </div>
              <h3 className="text-xl font-extrabold text-[#0c2340]">
                {s.title}
              </h3>
              <p className="text-base text-slate-600 font-medium">
                {s.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center pt-8">
          <button
            onClick={onOpenDemoModal}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-xl shadow-lg transition-all flex items-center gap-3 mx-auto transform hover:scale-103 cursor-pointer"
          >
            <HiOutlineSparkles className="w-6 h-6" />
            <span>Book Free Demo</span>
          </button>
        </div>
      </section>

      {/* ========================================================
          7. DIGITAL COMMUNITY SECTION
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <div className="rounded-3xl bg-white border border-slate-200 p-8 sm:p-14 shadow-xl">
          <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#f26522] font-bold text-base">
              <HiOutlineUserGroup className="w-5 h-5" />
              <span>Digital Community Network</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
              अपने क्षेत्र के लोगों को एक ही App पर जोड़ें।
            </h2>

            <p className="text-lg sm:text-2xl text-slate-600 font-medium">
              अपने क्षेत्र के लोगों की जानकारी और activities का Record एक ही Digital Platform पर संभालें।
            </p>
          </div>

          <div className="relative py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 text-center">
              {[
                { name: "नागरिक", color: "border-orange-500 bg-orange-50 text-[#f26522]" },
                { name: "सदस्य", color: "border-blue-500 bg-blue-50 text-blue-700" },
                { name: "स्वयंसेवक", color: "border-emerald-500 bg-emerald-50 text-[#0a8543]" },
                { name: "टीम", color: "border-purple-500 bg-purple-50 text-purple-700" },
                { name: "गांव", color: "border-amber-500 bg-amber-50 text-amber-700" },
                { name: "वार्ड", color: "border-sky-500 bg-sky-50 text-sky-700" },
                { name: "पंचायत", color: "border-teal-500 bg-teal-50 text-teal-700" },
                { name: "ब्लॉक", color: "border-indigo-500 bg-indigo-50 text-indigo-700" }
              ].map((item, idx) => (
                <div
                  key={idx}
                  className={`p-6 rounded-2xl border-2 ${item.color} shadow-sm font-extrabold text-xl sm:text-2xl transition-all duration-300 hover:scale-105`}
                >
                  {item.name}
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-gradient-to-r from-[#f26522] to-amber-500 rounded-2xl text-center">
              <button
                onClick={onOpenDemoModal}
                className="text-white font-extrabold text-lg sm:text-xl cursor-pointer hover:underline flex items-center gap-2 mx-auto"
              >
                <HiOutlineSparkles className="w-6 h-6" />
                Book Free Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================
          8. ADMIN PANEL SECTION
      ======================================================== */}
      <section id="admin-panel" className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900 text-white font-bold text-base">
            <HiOutlineComputerDesktop className="w-5 h-5 text-amber-400" />
            <span>Admin Control Panel</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
            पूरा App संभालें, एक ही जगह से।
          </h2>

          <div className="text-xl sm:text-2xl font-bold text-[#f26522]">
            आपका App, आपका Control, आपकी अपनी Team।
          </div>

          <p className="text-lg sm:text-xl text-slate-600 font-medium leading-relaxed">
            अपने Mobile App की सारी जानकारी, नागरिकों का Record, विकास कार्य, Complaints, Events और जरूरी Notifications एक ही Admin Panel से संभालें।
          </p>
        </div>

        {/* Admin Panel Screens — Marquee Scroll with Mobile Frame */}
        <div
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0c2340] via-[#143d70] to-[#0c2340] p-3 sm:p-4 border border-slate-700"
          onMouseEnter={(e) => e.currentTarget.querySelector('.marquee-inner').style.animationPlayState = 'paused'}
          onMouseLeave={(e) => e.currentTarget.querySelector('.marquee-inner').style.animationPlayState = 'running'}
        >
          {/* Vignette edges */}
          <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-[#0c2340] to-transparent pointer-events-none z-10"></div>
          <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0c2340] to-transparent pointer-events-none z-10"></div>

          <div
            className="marquee-inner flex gap-5 w-max"
            style={{ animation: 'marqueeScroll 40s linear infinite' }}
          >
            {[...[
              { img: pwaHomeScreenshot, title: adminFeatures[0].title },
              { img: pwaAboutScreenshot, title: adminFeatures[1].title },
              { img: pwaWorksScreenshot, title: adminFeatures[2].title },
              { img: pwaEventsScreenshot, title: adminFeatures[3].title },
              { img: pwaPollsScreenshot, title: adminFeatures[4].title },
              { img: pwaComplaintsScreenshot, title: adminFeatures[5].title },
              { img: pwaMembershipScreenshot, title: adminFeatures[6].title },
              { img: pwaGalleryScreenshot, title: adminFeatures[7].title },
              { img: pwaNewsScreenshot, title: adminFeatures[8].title },
              { img: pwaMenuScreenshot, title: adminFeatures[9].title },
              { img: pwaManifestoScreenshot, title: adminFeatures[10].title },
              { img: pwaPosterScreenshot, title: adminFeatures[11].title },
              { img: pwaVideoScreenshot, title: adminFeatures[12].title },
              { img: pwaNotificationsScreenshot, title: adminFeatures[13].title },
              { img: pwaPrivacyScreenshot, title: adminFeatures[14].title },
              { img: pwaTermsScreenshot, title: adminFeatures[15].title },
            ], ...[
              { img: pwaHomeScreenshot, title: adminFeatures[0].title },
              { img: pwaAboutScreenshot, title: adminFeatures[1].title },
              { img: pwaWorksScreenshot, title: adminFeatures[2].title },
              { img: pwaEventsScreenshot, title: adminFeatures[3].title },
              { img: pwaPollsScreenshot, title: adminFeatures[4].title },
              { img: pwaComplaintsScreenshot, title: adminFeatures[5].title },
              { img: pwaMembershipScreenshot, title: adminFeatures[6].title },
              { img: pwaGalleryScreenshot, title: adminFeatures[7].title },
            ]].map((item, idx) => (
              <div
                key={idx}
                onClick={onOpenDemoModal}
                className="shrink-0 cursor-pointer group/card"
              >
                {/* Mobile Frame */}
                <div className="w-[130px] sm:w-[150px] bg-slate-900 rounded-[2rem] p-2 border-2 border-slate-600 shadow-xl">
                  <div className="w-full aspect-[9/19] rounded-[1.5rem] overflow-hidden bg-black relative">
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover/card:scale-105 transition-transform duration-300"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover/card:bg-black/40 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover/card:opacity-100 transition-opacity text-white text-xs font-bold bg-[#f26522] px-2 py-1 rounded-full">
                        Enquire Now
                      </span>
                    </div>
                  </div>
                </div>
                <p className="text-center text-white text-[10px] sm:text-xs font-bold mt-2 max-w-[130px] sm:max-w-[150px] truncate">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`@keyframes marqueeScroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }`}</style>
      </section>

      {/* ========================================================
          9. LIVE DEMO SECTION (Zigzag Video Recordings & Features)
      ======================================================== */}
      <section id="live-demo" className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10 scroll-mt-24">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-[#0a8543] font-bold text-base shadow-xs">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>100% Live Demo — Transparent Product</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340] tracking-tight">
            पहले App चलाकर देखें, फिर Decision लें।
          </h2>

          <p className="text-lg sm:text-2xl text-slate-600 font-medium">
            हमारे तीनों माध्यमों का Live Demo अभी देखें — Transparent और Real Product।
          </p>
        </div>

        {/* ZIG-ZAG SHOWCASE 1: Citizen Mobile App Recording (Phone Left, Features Right) */}
        <div className="bg-gradient-to-br from-orange-50/50 via-white to-amber-50/30 rounded-3xl p-6 sm:p-10 border border-orange-100 shadow-xl mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left: Smartphone Recording Frame */}
            <div id="live-demo-phone" className="lg:col-span-5 flex justify-center scroll-mt-24">
              <div className="relative w-[280px] sm:w-[310px] h-[580px] sm:h-[620px] bg-slate-900 rounded-[44px] p-3 shadow-2xl border-4 border-slate-700/80 ring-1 ring-slate-900/10">
                {/* Phone Speaker & Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-5 bg-slate-900 rounded-b-2xl z-20 flex items-center justify-center">
                  <div className="w-10 h-1 bg-slate-700 rounded-full"></div>
                </div>

                {/* Video Container */}
                <div className="w-full h-full rounded-[34px] overflow-hidden bg-black relative">
                  <DeferredVideo src={citizenPromoVideo} className="w-full h-full object-cover" />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-amber-300 text-xs font-bold border border-white/20 whitespace-nowrap">
                    📱 सिटिजन मोबाइल ऐप लाइव स्क्रीन
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Citizen App Info & Top Features */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-orange-100 text-[#f26522] font-bold text-sm border border-orange-200">
                <HiOutlineDevicePhoneMobile className="w-4 h-4" />
                Citizen Mobile App
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-[#0c2340] leading-tight">
                जनता से सीधा जुड़ाव — आपके नाम का Branded Mobile App
              </h3>

              <p className="text-lg text-slate-600 font-medium leading-relaxed">
                नागरिकों को किसी दफ्तर के चक्कर नहीं लगाने पड़ेंगे। एक Click में वे अपनी Problems दर्ज कर सकते हैं, विकास कार्यों की Progress देख सकते हैं और सीधे आपके साथ जुड़ सकते हैं।
              </p>

              {/* 4 Key Features Pill Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  { title: "आसान OTP Registration", desc: "बिना Password झंझट, Mobile Number से 1-Click Login" },
                  { title: "Photo सहित समस्या दर्ज", desc: "Location व Photo के साथ त्वरित Complaint निवारण" },
                  { title: "विकास कार्य व Schemes", desc: "क्षेत्र में चल रहे सभी कार्यों की Photo व Budget विवरण" },
                  { title: "Digital पहचान पत्र (ID Card)", desc: "QR Code युक्त Member ID Card सीधे Mobile में" }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-start gap-3">
                    <HiOutlineCheckCircle className="w-5 h-5 text-[#f26522] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-extrabold text-[#0c2340]">{item.title}</h4>
                      <p className="text-xs text-slate-500 font-medium mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  onClick={onOpenDemoModal}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-lg shadow-lg hover:shadow-orange-500/30 transition-all flex items-center gap-2 transform hover:scale-102 cursor-pointer"
                >
                  <HiOutlineSparkles className="w-5 h-5" />
                  <span>Book Free Demo</span>
                </button>

                <a
                  href="https://play.google.com/store/apps/details?id=digi.coders.drrkpatel&hl=en_IN"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-[#0c2340] font-extrabold text-base shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <FaGooglePlay className="w-5 h-5 text-[#0a8543]" />
                  <span>Play Store App देखें</span>
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-slate-400" />
                </a>

                <a
                  href="https://demouser.vikasdarpan.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 text-[#0a8543] font-extrabold text-base shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <HiOutlineGlobeAlt className="w-5 h-5 text-[#0a8543]" />
                  <span>Live App देखें</span>
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-emerald-400" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* ZIG-ZAG SHOWCASE 2: Admin Panel Recording (Features Left, Laptop Right) */}
        <div className="bg-gradient-to-br from-slate-900 via-[#0c2340] to-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl text-white">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

            {/* Left: Admin Panel Info & Key Features */}
            <div className="lg:col-span-7 space-y-6 text-left order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 text-amber-300 font-bold text-sm border border-white/20">
                <HiOutlineComputerDesktop className="w-4 h-4 text-[#f26522]" />
                Control Admin Panel
              </div>

              <h3 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                संपूर्ण Election व Organizational Control — एक Central Admin Dashboard
              </h3>

              <p className="text-lg text-slate-200 font-medium leading-relaxed">
                अपने पूरे क्षेत्र की Activities को Computer या Mobile से आसानी से Monitor करें। Workers को काम सौंपें, Complaints की Live Status देखें और Data-based Strategy बनाएं।
              </p>

              {/* 4 Key Features Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  { title: "Booth एवं Ward Management", desc: "हर Booth Level पर Workers और Voters का Secure Database" },
                  { title: "Live Complaint SLA Tracker", desc: "नागरिक Complaints को Team को सौंपना व 24 घंटे में Solution" },
                  { title: "विकास कार्य Upload व Tracking", desc: "Approved Budget, कार्य Progress और Photo सीधे Portal पर जोड़ें" },
                  { title: "Direct Broadcast व Survey", desc: "एक Click में सभी नागरिकों को Push Notification व WhatsApp Alert" }
                ].map((item, idx) => (
                  <div key={idx} className="p-3.5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 flex items-start gap-3">
                    <HiOutlineCheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-extrabold text-white">{item.title}</h4>
                      <p className="text-xs text-slate-300 font-medium mt-0.5">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  onClick={onOpenDemoModal}
                  className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-lg shadow-lg hover:shadow-orange-500/30 transition-all flex items-center gap-2 transform hover:scale-102 cursor-pointer"
                >
                  <HiOutlineSparkles className="w-5 h-5" />
                  <span>Book Free Demo</span>
                </button>

                <a
                  href="https://demo.vikasdarpan.com/login"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-extrabold text-base shadow-sm transition-all flex items-center gap-2 cursor-pointer"
                >
                  <HiOutlineComputerDesktop className="w-5 h-5 text-amber-300" />
                  <span>Admin Control Panel Login</span>
                  <HiOutlineArrowTopRightOnSquare className="w-4 h-4 text-slate-400" />
                </a>
              </div>
            </div>

            {/* Right: Realistic Apple/Modern Laptop Device Mockup with Admin Video Recording */}
            <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
              <div className="w-full max-w-[540px] flex flex-col items-center">

                {/* Laptop Display Lid */}
                <div className="w-full rounded-t-2xl sm:rounded-t-[20px] bg-[#1a202c] p-2.5 sm:p-3 border-2 border-slate-700 shadow-2xl relative">
                  {/* Web Camera Dot */}
                  <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-slate-800 border border-slate-600 flex items-center justify-center">
                    <span className="w-0.5 h-0.5 rounded-full bg-sky-400"></span>
                  </div>

                  {/* Browser Window Header */}
                  <div className="bg-slate-900 rounded-t-lg px-3 py-1.5 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]"></span>
                    </div>
                    <div className="bg-slate-800/80 px-4 py-0.5 rounded-md text-[11px] font-medium text-slate-300 border border-slate-700/60 max-w-[200px] truncate">

                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-1.5 py-0.5 rounded">
                      लाइव रिकॉर्डिंग
                    </span>
                  </div>

                  {/* Screen Display Frame */}
                  <div className="aspect-[16/10] bg-black overflow-hidden relative rounded-b-lg">
                    <DeferredVideo src={adminPromoVideo} className="w-full h-full object-cover" />
                    <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md text-amber-300 text-[11px] font-bold border border-white/10 flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                      <span>Admin Panel Screen Recording</span>
                    </div>
                  </div>
                </div>

                {/* Laptop Base / Keyboard Hinge Bottom */}
                <div className="w-[106%] h-3.5 sm:h-4.5 bg-gradient-to-b from-[#2d3748] to-[#1a202c] rounded-b-xl border-t border-slate-600/70 shadow-2xl relative flex justify-center">
                  {/* Laptop Opening Notch */}
                  <div className="w-16 h-1 bg-[#1a202c] rounded-b-md"></div>
                </div>
                {/* Bottom Shadow Footprint */}
                <div className="w-[88%] h-3 bg-black/60 blur-md rounded-full mt-0.5"></div>

              </div>
            </div>

          </div>
        </div>

      </section>

      {/* ========================================================
          9B. TIER PLANS SECTION (MP / MLA / Cllr. / Pradhan)
      ======================================================== */}
      <section id="plans" className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 scroll-mt-24">
        <TierPlansSection onOpenDemoModal={onOpenDemoModal} />
      </section>

      {/* ========================================================
          10. FREQUENTLY ASKED QUESTIONS (FAQ Accordion)
      ======================================================== */}
      <section id="contact-faq" className="max-w-4xl mx-auto px-4 sm:px-6 pt-10">
        <div className="text-center space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-[#f26522] font-bold text-base">
            <HiOutlineQuestionMarkCircle className="w-5 h-5" />
            <span>FAQ — अक्सर पूछे जाने वाले सवाल</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0c2340]">
            आपके सवाल, हमारे जवाब।
          </h2>

          <p className="text-lg sm:text-xl text-slate-600 font-medium">
            Platform से related अक्सर पूछे जाने वाले जरूरी Questions।
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="premium-card overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 font-extrabold text-xl sm:text-2xl text-[#0c2340] hover:text-[#f26522] transition-colors"
                >
                  <span>{faq.q}</span>
                  <div className={`p-2 rounded-full bg-slate-100 transition-transform duration-300 shrink-0 ${isOpen ? 'rotate-180 bg-orange-100 text-[#f26522]' : 'text-slate-600'}`}>
                    <HiOutlineChevronDown className="w-5 h-5" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-6 sm:px-6 text-lg sm:text-xl text-slate-600 font-medium border-t border-slate-100 pt-4 leading-relaxed animate-fadeIn">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* ========================================================
          11. FINAL CTA SECTION (Mission 2027)
      ======================================================== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10">
        <div className="rounded-3xl bg-gradient-to-br from-[#0c2340] via-[#103058] to-[#040f1c] text-white p-8 sm:p-16 shadow-2xl relative overflow-hidden text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md text-amber-300 font-bold text-base border border-white/15">
            <HiOutlineSparkles className="w-5 h-5 text-[#f26522]" />
            <span>मिशन 2027</span>
          </div>

          <h2 className="text-4xl sm:text-6xl font-extrabold text-white">
            Leadership आपका, Technology हमारी।
          </h2>

          <div className="text-2xl sm:text-3xl font-extrabold text-amber-300">
            जनता से सीधा जुड़ाव, Digital Leadership की नई शुरुआत।
          </div>

          <div className="inline-block px-5 py-2 rounded-xl bg-white/10 border border-white/20 text-orange-200 font-bold text-base sm:text-lg">
            Your Leadership. Your Community. Your Digital Platform.
          </div>

          <p className="text-lg sm:text-2xl text-slate-200 font-medium max-w-3xl mx-auto leading-relaxed">
            अपने क्षेत्र की जानकारी, जनता की Problems, विकास कार्य और Public Notifications — सब कुछ एक ही Digital Platform पर।
          </p>

          <div className="flex items-center justify-center flex-wrap gap-3 pt-4">
            <button
              onClick={onOpenDemoModal}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#f26522] to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-extrabold text-base shadow-lg transition-all cursor-pointer flex items-center gap-2"
            >
              <HiOutlineSparkles className="w-5 h-5" />
              Book Free Demo
            </button>
            <a
              href={`tel:${CONTACT_INFO.phoneRaw}`}
              className="px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#0c2340] font-extrabold text-base shadow-lg transition-all flex items-center gap-2"
            >
              <HiOutlinePhone className="w-5 h-5 text-[#f26522]" />
              <span>हमारी Team से बात करें</span>
            </a>
            <a
              href="https://demouser.vikasdarpan.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-extrabold text-base border border-white/20 transition-all flex items-center gap-2"
            >
              <HiOutlineGlobeAlt className="w-5 h-5 text-emerald-400" />
              <span>Live App देखें</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
