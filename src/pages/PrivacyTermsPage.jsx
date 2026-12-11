import React from 'react';
import { useLocation } from 'react-router-dom';
import { CONTACT_INFO } from '../data/platformData';

const privacySections = [
  {
    title: "1. डेटा सुरक्षा — Data Security",
    content: `Vikas Darpan पर upload किया गया सभी voter data, grievance records, development work details, और worker lists — यह सब संबंधित नेता और उनकी team की 100% private property है। हम यह data किसी third party के साथ share नहीं करते। सभी data AES-256 encryption से सुरक्षित है — rest में भी और transit में भी।`
  },
  {
    title: "2. नागरिक की Privacy — Citizen Privacy & OTP",
    content: `App registration के दौरान नागरिकों द्वारा दिया गया mobile number सिर्फ OTP verification और grievance status updates के लिए उपयोग होता है। इन numbers का उपयोग marketing के लिए नहीं किया जाता और न ही किसी बाहरी party को दिया जाता है।`
  },
  {
    title: "3. हम क्या जानकारी लेते हैं — Information We Collect",
    content: `हम निम्नलिखित जानकारी collect करते हैं:\n(a) नागरिकों का नाम, mobile number, और area/ward\n(b) नागरिकों द्वारा submit की गई grievances — photos और location सहित\n(c) Platform performance सुधारने के लिए usage analytics\n\nहम Aadhaar, PAN, या कोई भी financial information collect नहीं करते।`
  },
  {
    title: "4. Vikas Darpan App — नागरिक ऐप के बारे में",
    content: `Vikas Darpan एक PWA (Progressive Web App) है जो नागरिकों को सीधे अपने नेता से जोड़ती है। नागरिक इस app के माध्यम से:\n• अपनी समस्याएं (grievances) submit कर सकते हैं\n• विकास कार्यों की जानकारी देख सकते हैं\n• नेता के updates और notifications पा सकते हैं\n• अपने area की जानकारी access कर सकते हैं\n\nApp को Play Store और QR Code दोनों से install किया जा सकता है।`
  },
  {
    title: "5. Admin Panel — नेता का Control Center",
    content: `Admin Panel नेता और उनकी team के लिए एक complete digital dashboard है जिसमें:\n• Voter management — ward-wise, area-wise\n• Grievance tracking — status update के साथ\n• Worker management — booth level तक\n• Development work records\n• Push notifications भेजने की सुविधा\n• Analytics और reports\n\nAdmin Panel सिर्फ authorized users के लिए है और login credentials secure रखे जाते हैं।`
  },
  {
    title: "6. Poster Studio — चुनाव प्रचार सामग्री",
    content: `Poster Studio में admin द्वारा upload किए गए templates और बनाए गए posters का उपयोग सिर्फ campaign purposes के लिए होना चाहिए। Election Commission of India के Model Code of Conduct (MCC) का पालन करना अनिवार्य है। Vikas Darpan individual users द्वारा upload किए गए content के लिए जिम्मेदार नहीं है।`
  },
  {
    title: "7. Push Notifications",
    content: `App install करने वाले नागरिकों को platform administrator की तरफ से push notifications मिल सकती हैं। नागरिक कभी भी अपने device settings से notifications बंद कर सकते हैं। हम बिना permission के promotional messages नहीं भेजते।`
  },
  {
    title: "8. Uptime & Technical Support",
    content: `हमारा cloud infrastructure 99.9% uptime maintain करता है। Daily automated backups होते हैं। Election campaign period में 24x7 technical support available है। सभी data Indian cloud servers पर store होता है जो applicable data protection laws के अनुसार compliant हैं।`
  },
  {
    title: "9. Data Deletion — डेटा हटाने का अधिकार",
    content: `Subscription समाप्त होने पर या written request पर, सभी tenant data — citizen records, grievances, और media files — 30 दिनों के अंदर permanently delete कर दिया जाएगा। नागरिक अपना personal data हटवाने के लिए platform administrator से या हमें email करके request कर सकते हैं।`
  },
  {
    title: "10. नियम और शर्तें — Terms of Service",
    content: `Vikas Darpan का उपयोग करके आप इन बातों से सहमत होते हैं:\n(a) Platform का उपयोग सिर्फ lawful purposes के लिए करेंगे\n(b) Defamatory, obscene, या किसी law का उल्लंघन करने वाला content upload नहीं करेंगे\n(c) Platform को reverse-engineer, hack, या misuse करने की कोशिश नहीं करेंगे\n(d) IT Act 2000 और सभी applicable Indian laws का पालन करेंगे\n\nVikas Darpan इन terms का उल्लंघन करने वाले accounts को बिना prior notice के suspend करने का अधिकार रखता है।`
  }
];

const termsSections = [
  {
    title: "1. Platform का उपयोग — Acceptable Use",
    content: `Vikas Darpan एक B2B SaaS platform है जो political leaders और public representatives के लिए बनाया गया है। Platform का उपयोग सिर्फ legitimate political communication, voter management, और public service delivery के लिए किया जाना चाहिए। किसी भी प्रकार का illegal, defamatory, या misleading content strictly prohibited है।`
  },
  {
    title: "2. Subscription & Payment",
    content: `Vikas Darpan subscription-based model पर काम करता है। Subscription fees non-refundable हैं जब तक कि platform की technical failure की वजह से service deliver न हो पाए। Payment Razorpay के through secure gateway से होती है। Subscription renew न होने पर data 30 दिन तक retain किया जाता है।`
  },
  {
    title: "3. Content Responsibility — सामग्री की जिम्मेदारी",
    content: `Platform पर upload किया गया सभी content — posters, voter data, grievance responses — की जिम्मेदारी संबंधित admin/leader की है। DigiCoders Technologies user-generated content के लिए liable नहीं है। Election Commission guidelines और Model Code of Conduct का पालन करना user की जिम्मेदारी है।`
  },
  {
    title: "4. Intellectual Property — बौद्धिक संपदा",
    content: `Vikas Darpan platform, इसका design, code, और features DigiCoders Technologies की intellectual property हैं। Users को platform को copy, modify, या redistribute करने का अधिकार नहीं है। Users द्वारा upload किया गया data उनकी अपनी property है।`
  },
  {
    title: "5. Service Availability & Limitations",
    content: `हम 99.9% uptime की guarantee देते हैं, लेकिन scheduled maintenance, force majeure events, या third-party service failures के कारण temporary downtime हो सकता है। ऐसी स्थिति में हम advance notice देने की कोशिश करेंगे। Critical election periods में priority support available है।`
  },
  {
    title: "6. Dispute Resolution — विवाद समाधान",
    content: `किसी भी विवाद की स्थिति में पहले हमसे direct contact करें। अगर 30 दिनों में समाधान न हो, तो Lucknow, Uttar Pradesh की courts में jurisdiction होगी। यह agreement Indian law के अनुसार governed होगी। DPDPA 2023 और IT Act 2000 के provisions applicable हैं।`
  }
];

export default function PrivacyTermsPage() {
  const { pathname } = useLocation();
  const isTerms = pathname === '/terms';
  const sections = isTerms ? termsSections : privacySections;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">

      {/* Header */}
      <div className="text-center space-y-3 mb-10">
        <span className="inline-block text-sky-900 text-xs font-extrabold uppercase tracking-widest bg-sky-100 border border-sky-300 px-3 py-1 rounded-full">
          {isTerms ? 'Legal & Terms' : 'Data Privacy & Legal'}
        </span>
        <h1 className="font-black text-2xl sm:text-4xl text-slate-950">
          {isTerms ? 'नियम और शर्तें — Terms & Conditions' : 'गोपनीयता नीति — Privacy Policy'}
        </h1>
        <p className="text-sm text-slate-500">
          Last Updated: March 2026 &nbsp;|&nbsp; Vikas Darpan — A Product by DigiCoders Technologies
        </p>
        <p className="text-sm text-slate-600 max-w-xl mx-auto">
          {isTerms
            ? 'Platform का उपयोग करके आप इन terms से सहमत होते हैं। कृपया ध्यान से पढ़ें।'
            : 'DPDPA 2023 और IT Act 2000 के अनुसार compliant। आपका data safe, private, और कभी sell नहीं किया जाता।'}
        </p>

        {/* Tab Switch */}
        <div className="flex justify-center gap-3 pt-2">
          <a href="/privacy" className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${!isTerms ? 'bg-[#0c2340] text-white border-[#0c2340]' : 'bg-white text-slate-600 border-slate-300 hover:border-[#f26522] hover:text-[#f26522]'}`}>
            Privacy Policy
          </a>
          <a href="/terms" className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${isTerms ? 'bg-[#0c2340] text-white border-[#0c2340]' : 'bg-white text-slate-600 border-slate-300 hover:border-[#f26522] hover:text-[#f26522]'}`}>
            Terms & Conditions
          </a>
        </div>
      </div>

      {/* Article Sections */}
      <div className="space-y-8">
        {sections.map((sec, idx) => (
          <div key={idx}>
            <h2 className="text-lg sm:text-xl font-extrabold text-[#0c2340] mb-2 pb-2 border-b-2 border-orange-200">
              {sec.title}
            </h2>
            <p className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line">
              {sec.content}
            </p>
          </div>
        ))}
      </div>

      {/* Contact Strip */}
      <div className="mt-12 rounded-2xl bg-gradient-to-r from-[#0c2340] to-[#0a8543] p-6 text-white text-center space-y-2">
        <p className="font-extrabold text-lg">कोई सवाल है? हमसे संपर्क करें</p>
        <p className="text-sm text-slate-200">
          Email: <a href={`mailto:${CONTACT_INFO.email}`} className="underline font-bold text-amber-300">{CONTACT_INFO.email}</a>
          &nbsp;|&nbsp;
          Call/WhatsApp: <a href={`tel:${CONTACT_INFO.phoneRaw}`} className="underline font-bold text-amber-300">{CONTACT_INFO.phone}</a>
        </p>
        <p className="text-xs text-slate-300">हम 72 घंटों के अंदर आपके request का जवाब देंगे।</p>
      </div>
    </div>
  );
}
