const fs = require('fs');
const path = require('path');

const featuresDir = path.join(__dirname, 'src', 'assets', 'features');
if (!fs.existsSync(featuresDir)) {
  fs.mkdirSync(featuresDir, { recursive: true });
}

const featureDesigns = [
  {
    name: 'feature-1.svg',
    title: 'Mobile OTP Verification',
    sub: 'Secure Instant Access',
    color1: '#f26522',
    color2: '#ff9800',
    iconBg: '#fff3e0',
    content: `
      <rect x="80" y="30" width="240" height="42" rx="10" fill="#ffffff" stroke="#f26522" stroke-width="2"/>
      <text x="100" y="56" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0c2340">+91 98765 43210</text>
      <circle cx="290" cy="51" r="10" fill="#f26522"/>
      <path d="M286 51l3 3 6-6" stroke="#ffffff" stroke-width="2" fill="none"/>
      
      <g transform="translate(90, 88)">
        <rect x="0" y="0" width="45" height="45" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="18" y="28" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0c2340">5</text>
        
        <rect x="55" y="0" width="45" height="45" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="73" y="28" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0c2340">2</text>
        
        <rect x="110" y="0" width="45" height="45" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
        <text x="128" y="28" font-family="sans-serif" font-size="18" font-weight="bold" fill="#0c2340">9</text>
        
        <rect x="165" y="0" width="45" height="45" rx="8" fill="#ffffff" stroke="#f26522" stroke-width="2"/>
        <text x="183" y="28" font-family="sans-serif" font-size="18" font-weight="bold" fill="#f26522">4</text>
      </g>
      <rect x="110" y="148" width="180" height="30" rx="8" fill="#0c2340"/>
      <text x="150" y="168" font-family="sans-serif" font-size="12" font-weight="bold" fill="#ffffff">सत्यापित करें (Verify)</text>
    `
  },
  {
    name: 'feature-2.svg',
    title: 'Public Leadership Profile',
    sub: 'Biography & Vision',
    color1: '#0c2340',
    color2: '#1e3a8a',
    iconBg: '#eff6ff',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <circle cx="85" cy="70" r="28" fill="#0c2340"/>
      <path d="M72 88c0-8 6-12 13-12s13 4 13 12" fill="#ffffff"/>
      <circle cx="85" cy="62" r="10" fill="#ffffff"/>
      <text x="125" y="58" font-family="sans-serif" font-size="15" font-weight="bold" fill="#0c2340">डिजिटल पब्लिक प्रोफाइल</text>
      <text x="125" y="78" font-family="sans-serif" font-size="12" fill="#64748b">जनसेवा एवं विकास की संकल्पना</text>
      <rect x="125" y="90" width="80" height="20" rx="4" fill="#f26522"/>
      <text x="135" y="104" font-family="sans-serif" font-size="10" font-weight="bold" fill="#ffffff">★ जनसेवक</text>
      
      <line x1="55" y1="125" x2="345" y2="125" stroke="#f1f5f9" stroke-width="1.5"/>
      <text x="60" y="148" font-family="sans-serif" font-size="11" fill="#0a8543" font-weight="bold">✓ 100% पारदर्शी कार्यशैली</text>
      <text x="210" y="148" font-family="sans-serif" font-size="11" fill="#0284c7" font-weight="bold">✓ 24×7 जनता से संवाद</text>
    `
  },
  {
    name: 'feature-3.svg',
    title: 'Online Membership Form',
    sub: 'Digital Registration',
    color1: '#0a8543',
    color2: '#10b981',
    iconBg: '#ecfdf5',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="52" font-family="sans-serif" font-size="14" font-weight="bold" fill="#0c2340">डिजिटल सदस्यता आवेदन</text>
      
      <rect x="60" y="65" width="135" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="70" y="85" font-family="sans-serif" font-size="11" fill="#475569">नाम: राहुल शर्मा</text>
      
      <rect x="205" y="65" width="135" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="215" y="85" font-family="sans-serif" font-size="11" fill="#475569">वार्ड / ग्राम: वार्ड 12</text>
      
      <rect x="60" y="105" width="280" height="32" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="70" y="125" font-family="sans-serif" font-size="11" fill="#475569">ब्लॉक / विधानसभा क्षेत्र: सदर</text>
      
      <rect x="60" y="145" width="280" height="22" rx="6" fill="#0a8543"/>
      <text x="140" y="160" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">सदस्य बनें (Submit)</text>
    `
  },
  {
    name: 'feature-4.svg',
    title: 'Digital Identity Card',
    sub: 'QR Enabled ID',
    color1: '#0284c7',
    color2: '#38bdf8',
    iconBg: '#f0f9ff',
    content: `
      <rect x="60" y="25" width="280" height="150" rx="14" fill="#0c2340" stroke="#f26522" stroke-width="2"/>
      <rect x="75" y="40" width="50" height="55" rx="8" fill="#ffffff"/>
      <circle cx="100" cy="62" r="14" fill="#cbd5e1"/>
      <path d="M85 85c0-7 7-10 15-10s15 3 15 10" fill="#94a3b8"/>
      
      <text x="135" y="55" font-family="sans-serif" font-size="12" font-weight="bold" fill="#f26522">डिजिटल पहचान पत्र</text>
      <text x="135" y="72" font-family="sans-serif" font-size="13" font-weight="bold" fill="#ffffff">अमित कुमार</text>
      <text x="135" y="88" font-family="sans-serif" font-size="10" fill="#94a3b8">आईडी: VD-2027-8942</text>
      
      <line x1="75" y1="105" x2="325" y2="105" stroke="#334155" stroke-width="1"/>
      <rect x="75" y="115" width="45" height="45" rx="4" fill="#ffffff"/>
      <rect x="80" y="120" width="10" height="10" fill="#0c2340"/>
      <rect x="105" y="120" width="10" height="10" fill="#0c2340"/>
      <rect x="80" y="145" width="10" height="10" fill="#0c2340"/>
      <rect x="95" y="132" width="10" height="10" fill="#0c2340"/>
      
      <text x="135" y="130" font-family="sans-serif" font-size="10" font-weight="bold" fill="#38bdf8">वार्ड: 05, सदर ब्लॉक</text>
      <text x="135" y="148" font-family="sans-serif" font-size="9" fill="#10b981">✓ अधिकृत डिजिटल सदस्य</text>
    `
  },
  {
    name: 'feature-5.svg',
    title: 'Grievance Registration',
    sub: 'Photo & GPS Issue Filing',
    color1: '#f59e0b',
    color2: '#fbbf24',
    iconBg: '#fffbeb',
    content: `
      <rect x="50" y="25" width="300" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="70" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">जन समस्या पंजीकरण</text>
      <rect x="70" y="62" width="120" height="60" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-dasharray="4"/>
      <text x="85" y="95" font-family="sans-serif" font-size="11" fill="#64748b">📸 फोटो जोड़ें</text>
      
      <rect x="200" y="62" width="130" height="60" rx="8" fill="#eff6ff" stroke="#bfdbfe"/>
      <text x="210" y="85" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1d4ed8">📍 GPS लोकेशन</text>
      <text x="210" y="102" font-family="sans-serif" font-size="9" fill="#3b82f6">वार्ड नं. 4, मुख्य मार्ग</text>
      
      <rect x="70" y="130" width="260" height="30" rx="6" fill="#f26522"/>
      <text x="130" y="150" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">समस्या दर्ज करें (Submit)</text>
    `
  },
  {
    name: 'feature-6.svg',
    title: 'Grievance Status Tracker',
    sub: 'Real-Time Resolution Flow',
    color1: '#10b981',
    color2: '#059669',
    iconBg: '#ecfdf5',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">समस्या स्थिति ट्रैकिंग (#SAM-789)</text>
      
      <g transform="translate(60, 75)">
        <line x1="20" y1="20" x2="260" y2="20" stroke="#e2e8f0" stroke-width="4"/>
        <line x1="20" y1="20" x2="140" y2="20" stroke="#10b981" stroke-width="4"/>
        
        <circle cx="20" cy="20" r="14" fill="#10b981"/>
        <path d="M15 20l4 4 6-7" stroke="#ffffff" stroke-width="2" fill="none"/>
        <text x="0" y="48" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0c2340">दर्ज हुई</text>
        
        <circle cx="140" cy="20" r="14" fill="#10b981"/>
        <path d="M135 20l4 4 6-7" stroke="#ffffff" stroke-width="2" fill="none"/>
        <text x="115" y="48" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0c2340">प्रगति पर</text>
        
        <circle cx="260" cy="20" r="14" fill="#e2e8f0"/>
        <circle cx="260" cy="20" r="6" fill="#94a3b8"/>
        <text x="240" y="48" font-family="sans-serif" font-size="10" font-weight="bold" fill="#64748b">निस्तारित</text>
      </g>
      <rect x="60" y="145" width="280" height="20" rx="4" fill="#f0fdf4"/>
      <text x="70" y="159" font-family="sans-serif" font-size="10" font-weight="bold" fill="#166534">अधिकारी: श्री वर्मा (कनिष्ठ अभियंता को कार्य सौंपा गया)</text>
    `
  },
  {
    name: 'feature-7.svg',
    title: 'Public Works Progress',
    sub: 'Ongoing & Done Works',
    color1: '#f97316',
    color2: '#ea580c',
    iconBg: '#fff7ed',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">क्षेत्रीय विकास कार्य प्रगति</text>
      
      <rect x="60" y="65" width="280" height="40" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="75" y="85" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0c2340">इंटरलाकिंग सड़क व नाली निर्माण</text>
      <text x="75" y="98" font-family="sans-serif" font-size="9" fill="#64748b">स्वीकृत बजट: ₹18.5 लाख | प्रगति: 85%</text>
      <rect x="275" y="75" width="50" height="20" rx="4" fill="#dcfce7"/>
      <text x="285" y="89" font-family="sans-serif" font-size="9" font-weight="bold" fill="#166534">चालू</text>
      
      <rect x="60" y="115" width="280" height="40" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="75" y="135" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0c2340">सोलर स्ट्रीट लाइट स्थापना (50 पोल)</text>
      <text x="75" y="148" font-family="sans-serif" font-size="9" fill="#64748b">स्वीकृत बजट: ₹8.2 लाख | स्थिति: पूर्ण</text>
      <rect x="275" y="125" width="50" height="20" rx="4" fill="#e0f2fe"/>
      <text x="285" y="139" font-family="sans-serif" font-size="9" font-weight="bold" fill="#0369a1">पूर्ण</text>
    `
  },
  {
    name: 'feature-8.svg',
    title: 'Ward & Panchayat Works',
    sub: 'Micro-Local Filter',
    color1: '#2563eb',
    color2: '#1d4ed8',
    iconBg: '#eff6ff',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">मेरे क्षेत्र के काम (वार्ड/पंचायत)</text>
      
      <rect x="60" y="65" width="85" height="25" rx="6" fill="#f26522"/>
      <text x="72" y="81" font-family="sans-serif" font-size="10" font-weight="bold" fill="#ffffff">वार्ड नं. 08</text>
      
      <rect x="155" y="65" width="85" height="25" rx="6" fill="#f1f5f9"/>
      <text x="170" y="81" font-family="sans-serif" font-size="10" fill="#475569">ग्राम पंचायत</text>
      
      <rect x="250" y="65" width="85" height="25" rx="6" fill="#f1f5f9"/>
      <text x="265" y="81" font-family="sans-serif" font-size="10" fill="#475569">ब्लॉक स्तर</text>
      
      <rect x="60" y="100" width="280" height="60" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="75" y="120" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0c2340">वार्ड 08 में कुल 6 विकास योजनाएं सक्रिय</text>
      <text x="75" y="136" font-family="sans-serif" font-size="10" fill="#16a34a">✓ 4 कार्य सफलतापूर्वक पूर्ण</text>
      <text x="75" y="150" font-family="sans-serif" font-size="10" fill="#f59e0b">⏳ 2 कार्य वर्तमान में प्रगति पर</text>
    `
  },
  {
    name: 'feature-9.svg',
    title: 'Public Events & Meetings',
    sub: 'Upcoming Schedule',
    color1: '#7c3aed',
    color2: '#6d28d9',
    iconBg: '#f5f3ff',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">आगामी सार्वजनिक कार्यक्रम</text>
      
      <rect x="60" y="65" width="55" height="55" rx="10" fill="#f5f3ff" stroke="#ddd6fe"/>
      <text x="72" y="88" font-family="sans-serif" font-size="16" font-weight="extrabold" fill="#7c3aed">15</text>
      <text x="70" y="105" font-family="sans-serif" font-size="10" font-weight="bold" fill="#7c3aed">अक्टूबर</text>
      
      <text x="125" y="80" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0c2340">भव्य जनसंवाद व सम्मान समारोह</text>
      <text x="125" y="98" font-family="sans-serif" font-size="10" fill="#64748b">📍 स्थान: ब्लॉक सभागार | ⏰ प्रातः 11:00 बजे</text>
      
      <rect x="60" y="130" width="280" height="30" rx="6" fill="#7c3aed"/>
      <text x="125" y="150" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">कार्यक्रम का विवरण देखें (Details)</text>
    `
  },
  {
    name: 'feature-10.svg',
    title: 'Event RSVP Confirmation',
    sub: 'Join & Attend',
    color1: '#0d9488',
    color2: '#0f766e',
    iconBg: '#f0fdfa',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">कार्यक्रम में शामिल होने की पुष्टि (RSVP)</text>
      
      <rect x="60" y="68" width="130" height="38" rx="8" fill="#dcfce7" stroke="#86efac"/>
      <text x="75" y="92" font-family="sans-serif" font-size="12" font-weight="bold" fill="#15803d">✓ मैं शामिल होऊंगा</text>
      
      <rect x="205" y="68" width="130" height="38" rx="8" fill="#f1f5f9"/>
      <text x="230" y="92" font-family="sans-serif" font-size="12" fill="#64748b">शायद (May be)</text>
      
      <rect x="60" y="120" width="280" height="40" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="75" y="140" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0c2340">अब तक 1,420 नागरिकों ने पुष्टि की</text>
      <text x="75" y="152" font-family="sans-serif" font-size="9" fill="#0d9488">🔔 कार्यक्रम से 1 घंटे पहले रिमाइंडर मिलेगा</text>
    `
  },
  {
    name: 'feature-11.svg',
    title: 'Public Opinion Polls',
    sub: 'Interactive Citizen Feedback',
    color1: '#6366f1',
    color2: '#4f46e5',
    iconBg: '#eef2ff',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="48" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0c2340">जनता की राय: क्षेत्र में सबसे जरूरी कार्य क्या है?</text>
      
      <rect x="60" y="60" width="280" height="26" rx="6" fill="#f1f5f9"/>
      <rect x="60" y="60" width="190" height="26" rx="6" fill="#e0e7ff"/>
      <text x="70" y="77" font-family="sans-serif" font-size="10" font-weight="bold" fill="#312e81">सड़क व जल निकासी (68%)</text>
      
      <rect x="60" y="92" width="280" height="26" rx="6" fill="#f1f5f9"/>
      <rect x="60" y="92" width="70" height="26" rx="6" fill="#e0e7ff"/>
      <text x="70" y="109" font-family="sans-serif" font-size="10" fill="#312e81">स्वास्थ्य केंद्र व एम्बुलेंस (24%)</text>
      
      <rect x="60" y="124" width="280" height="26" rx="6" fill="#f1f5f9"/>
      <rect x="60" y="124" width="30" height="26" rx="6" fill="#e0e7ff"/>
      <text x="70" y="141" font-family="sans-serif" font-size="10" fill="#312e81">पार्क व खेल मैदान (8%)</text>
      
      <text x="60" y="165" font-family="sans-serif" font-size="9" fill="#64748b">कुल मत: 3,850 • लाइव जनमत सर्वेक्षण</text>
    `
  },
  {
    name: 'feature-12.svg',
    title: 'Vision & Sankalp Patra',
    sub: 'Manifesto & Scheme PDF',
    color1: '#e11d48',
    color2: '#be123c',
    iconBg: '#ffe4e6',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="50" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">संकल्प पत्र एवं विकास योजनाएं</text>
      
      <rect x="60" y="65" width="40" height="50" rx="6" fill="#fee2e2" stroke="#fca5a5"/>
      <text x="68" y="95" font-family="sans-serif" font-size="12" font-weight="bold" fill="#dc2626">PDF</text>
      
      <text x="110" y="80" font-family="sans-serif" font-size="12" font-weight="bold" fill="#0c2340">क्षेत्रीय विकास संकल्प पत्र 2027</text>
      <text x="110" y="98" font-family="sans-serif" font-size="10" fill="#64748b">12 पृष्ठ • पूर्ण विज़न डॉक्यूमेंट</text>
      
      <rect x="60" y="125" width="280" height="32" rx="6" fill="#e11d48"/>
      <text x="130" y="146" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">डाउनलोड करें (Download PDF)</text>
    `
  },
  {
    name: 'feature-13.svg',
    title: 'HD Photo Gallery',
    sub: 'Events & Inspections',
    color1: '#0891b2',
    color2: '#0e7490',
    iconBg: '#ecfeff',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="48" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">फोटो गैलरी (कार्यक्रम व निरीक्षण)</text>
      
      <rect x="60" y="60" width="85" height="65" rx="8" fill="#e0f2fe"/>
      <circle cx="85" cy="85" r="12" fill="#38bdf8"/>
      <path d="M65 115l25-20 25 15 25-25v30H65z" fill="#0284c7"/>
      
      <rect x="155" y="60" width="85" height="65" rx="8" fill="#f0fdf4"/>
      <circle cx="180" cy="85" r="12" fill="#4ade80"/>
      <path d="M160 115l25-18 25 12 25-20v26h-75z" fill="#16a34a"/>
      
      <rect x="250" y="60" width="85" height="65" rx="8" fill="#fef3c7"/>
      <circle cx="275" cy="85" r="12" fill="#facc15"/>
      <path d="M255 115l25-15 25 10 25-18v23h-75z" fill="#d97706"/>
      
      <text x="60" y="152" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0891b2">📷 500+ हाई-रेजोल्यूशन तस्वीरें उपलब्ध</text>
    `
  },
  {
    name: 'feature-14.svg',
    title: 'Video Gallery',
    sub: 'Speeches & Field Action',
    color1: '#d97706',
    color2: '#b45309',
    iconBg: '#fffbeb',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="48" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">वीडियो गैलरी (जनसंवाद व भाषण)</text>
      
      <rect x="60" y="60" width="280" height="75" rx="10" fill="#0c2340"/>
      <circle cx="200" cy="97" r="18" fill="#f26522"/>
      <polygon points="196,90 208,97 196,104" fill="#ffffff"/>
      
      <text x="70" y="125" font-family="sans-serif" font-size="9" fill="#ffffff">सदर विधानसभा जनसंवाद सभा live</text>
      <text x="60" y="155" font-family="sans-serif" font-size="10" font-weight="bold" fill="#d97706">▶ HD वीडियो स्ट्रीमिंग सपोर्ट</text>
    `
  },
  {
    name: 'feature-15.svg',
    title: 'Dynamic Poster Studio',
    sub: '1-Click Festival Greetings',
    color1: '#f26522',
    color2: '#ea580c',
    iconBg: '#fff7ed',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="48" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">अपना पोस्टर बनाएं (पोस्टर स्टूडियो)</text>
      
      <rect x="60" y="60" width="90" height="95" rx="8" fill="#fff7ed" stroke="#fed7aa"/>
      <rect x="70" y="68" width="70" height="40" rx="4" fill="#f26522"/>
      <text x="76" y="92" font-family="sans-serif" font-size="9" font-weight="bold" fill="#ffffff">दीपावली बधाई</text>
      <circle cx="105" cy="122" r="10" fill="#0c2340"/>
      <text x="75" y="145" font-family="sans-serif" font-size="8" fill="#475569">शुभचिंतक नाम</text>
      
      <g transform="translate(165, 65)">
        <text x="0" y="15" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0c2340">1. फोटो व नाम डालें</text>
        <text x="0" y="35" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0c2340">2. ऑटो पोस्टर तैयार</text>
        <rect x="0" y="50" width="160" height="28" rx="6" fill="#16a34a"/>
        <text x="15" y="68" font-family="sans-serif" font-size="10" font-weight="bold" fill="#ffffff">📲 WhatsApp पर भेजें</text>
      </g>
    `
  },
  {
    name: 'feature-16.svg',
    title: 'Latest News & Bulletins',
    sub: 'Official Press Releases',
    color1: '#334155',
    color2: '#1e293b',
    iconBg: '#f8fafc',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="48" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">क्षेत्रीय समाचार व बुलेटिन</text>
      
      <rect x="60" y="60" width="280" height="42" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="75" y="78" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0c2340">सदर ब्लॉक में 10 नए स्वास्थ्य उपकेंद्र स्वीकृत</text>
      <text x="75" y="92" font-family="sans-serif" font-size="9" fill="#64748b">आज दोपहर 02:30 बजे • आधिकारिक विज्ञप्ति</text>
      
      <rect x="60" y="110" width="280" height="42" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
      <text x="75" y="128" font-family="sans-serif" font-size="11" font-weight="bold" fill="#0c2340">पेंशन व छात्रवृत्ति शिविर आगामी शनिवार को</text>
      <text x="75" y="142" font-family="sans-serif" font-size="9" fill="#64748b">कल • जनहित सूचना</text>
    `
  },
  {
    name: 'feature-17.svg',
    title: 'Push Notifications',
    sub: 'Direct Lock Screen Alerts',
    color1: '#059669',
    color2: '#047857',
    iconBg: '#ecfdf5',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="48" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">मोबाइल पर महत्वपूर्ण सूचना (Push Alerts)</text>
      
      <rect x="60" y="62" width="280" height="60" rx="10" fill="#0c2340" stroke="#f26522" stroke-width="1.5"/>
      <circle cx="85" cy="85" r="12" fill="#f26522"/>
      <text x="81" y="90" font-family="sans-serif" font-size="12" fill="#ffffff">🔔</text>
      
      <text x="105" y="80" font-family="sans-serif" font-size="11" font-weight="bold" fill="#ffffff">जनहित सूचना: विद्युत आपूर्ति में सुधार कार्य</text>
      <text x="105" y="96" font-family="sans-serif" font-size="9" fill="#cbd5e1">कल प्रातः 10 से 1 बजे तक कार्य चलेगा।</text>
      <text x="105" y="110" font-family="sans-serif" font-size="8" fill="#94a3b8">अभी-अभी • 100% नागरिकों तक सीधा अलर्ट</text>
      
      <text x="60" y="150" font-family="sans-serif" font-size="10" font-weight="bold" fill="#059669">✓ 1-क्लिक में पूरे क्षेत्र के फोन पर नोटिफिकेशन</text>
    `
  },
  {
    name: 'feature-18.svg',
    title: 'Profile Settings',
    sub: 'Easy Info Update',
    color1: '#0c2340',
    color2: '#334155',
    iconBg: '#f1f5f9',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="48" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">अपनी जानकारी बदलें (Profile)</text>
      
      <rect x="60" y="60" width="135" height="30" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="70" y="80" font-family="sans-serif" font-size="10" fill="#475569">नाम: आनंद वर्मा</text>
      
      <rect x="205" y="60" width="135" height="30" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="215" y="80" font-family="sans-serif" font-size="10" fill="#475569">फोन: 9876543210</text>
      
      <rect x="60" y="100" width="280" height="30" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="70" y="120" font-family="sans-serif" font-size="10" fill="#475569">पता: ग्राम रामपुर, वार्ड नं. 03</text>
      
      <rect x="110" y="140" width="180" height="24" rx="6" fill="#0c2340"/>
      <text x="145" y="156" font-family="sans-serif" font-size="10" font-weight="bold" fill="#ffffff">सुरक्षित करें (Save)</text>
    `
  },
  {
    name: 'feature-19.svg',
    title: 'Language Preference',
    sub: 'Hindi & Multilingual',
    color1: '#2563eb',
    color2: '#1e40af',
    iconBg: '#eff6ff',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="60" y="48" font-family="sans-serif" font-size="13" font-weight="bold" fill="#0c2340">अपनी भाषा चुनें (Choose Language)</text>
      
      <rect x="60" y="65" width="130" height="40" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="75" y="90" font-family="sans-serif" font-size="13" font-weight="bold" fill="#1e40af">हिन्दी (Hindi)</text>
      <circle cx="170" cy="85" r="7" fill="#2563eb"/>
      
      <rect x="205" y="65" width="130" height="40" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
      <text x="220" y="90" font-family="sans-serif" font-size="13" fill="#475569">English</text>
      <circle cx="315" cy="85" r="7" fill="#ffffff" stroke="#cbd5e1"/>
      
      <rect x="60" y="120" width="280" height="35" rx="8" fill="#f0fdf4"/>
      <text x="75" y="142" font-family="sans-serif" font-size="11" font-weight="bold" fill="#166534">✓ ग्रामीण व शहरी दोनों के लिए सरल भाषा</text>
    `
  },
  {
    name: 'feature-20.svg',
    title: 'Smart Search & Filter',
    sub: 'Instant Directory Access',
    color1: '#0a8543',
    color2: '#16a34a',
    iconBg: '#f0fdf4',
    content: `
      <rect x="40" y="25" width="320" height="150" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.5"/>
      <rect x="60" y="42" width="280" height="38" rx="10" fill="#f8fafc" stroke="#0a8543" stroke-width="2"/>
      <text x="75" y="66" font-family="sans-serif" font-size="12" fill="#1e293b">🔍 विकास कार्य, योजना या खबर खोजें...</text>
      
      <g transform="translate(60, 95)">
        <rect x="0" y="0" width="85" height="26" rx="13" fill="#f0fdf4" stroke="#86efac"/>
        <text x="12" y="17" font-family="sans-serif" font-size="10" font-weight="bold" fill="#166534">सड़क कार्य</text>
        
        <rect x="95" y="0" width="85" height="26" rx="13" fill="#eff6ff" stroke="#93c5fd"/>
        <text x="107" y="17" font-family="sans-serif" font-size="10" font-weight="bold" fill="#1e40af">बिजली/पानी</text>
        
        <rect x="190" y="0" width="90" height="26" rx="13" fill="#fff7ed" stroke="#fed7aa"/>
        <text x="202" y="17" font-family="sans-serif" font-size="10" font-weight="bold" fill="#c2410c">जनसमस्या</text>
      </g>
      
      <text x="60" y="152" font-family="sans-serif" font-size="10" font-weight="bold" fill="#0a8543">⚡ तीव्र खोज परिणाम • 1 सेकंड में सटीक जानकारी</text>
    `
  }
];

featureDesigns.forEach(item => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200" width="100%" height="100%">
  <defs>
    <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${item.color1}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="${item.color2}" stop-opacity="0.04"/>
    </linearGradient>
  </defs>
  <rect width="400" height="200" fill="url(#grad)" rx="16"/>
  ${item.content}
</svg>`;
  fs.writeFileSync(path.join(featuresDir, item.name), svg.trim());
});

console.log('Successfully generated 20 feature SVG images in src/assets/features');
