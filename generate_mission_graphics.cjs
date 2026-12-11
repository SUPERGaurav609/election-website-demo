const fs = require('fs');

// 1. Booth & Ward Management graphic
const svgBooth = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="100%" height="100%">
  <defs>
    <linearGradient id="bg1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="glow1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f26522"/>
      <stop offset="100%" stop-color="#f59e0b"/>
    </linearGradient>
    <filter id="shadow1" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000000" flood-opacity="0.5"/>
    </filter>
  </defs>
  <rect width="600" height="360" rx="20" fill="url(#bg1)"/>
  
  <!-- Subtle Grid lines -->
  <path d="M0 60 H600 M0 120 H600 M0 180 H600 M0 240 H600 M0 300 H600" stroke="#334155" stroke-width="1" stroke-dasharray="4 4" opacity="0.3"/>
  <path d="M100 0 V360 M200 0 V360 M300 0 V360 M400 0 V360 M500 0 V360" stroke="#334155" stroke-width="1" stroke-dasharray="4 4" opacity="0.3"/>

  <!-- Network Map Connection Lines -->
  <path d="M 160 120 Q 300 80 440 110" stroke="url(#glow1)" stroke-width="3" fill="none" opacity="0.8" stroke-dasharray="6 6"/>
  <path d="M 160 120 Q 230 220 300 240" stroke="url(#glow1)" stroke-width="3" fill="none" opacity="0.8"/>
  <path d="M 440 110 Q 370 210 300 240" stroke="url(#glow1)" stroke-width="3" fill="none" opacity="0.8"/>
  <path d="M 300 240 L 470 260" stroke="#38bdf8" stroke-width="2.5" fill="none" opacity="0.6" stroke-dasharray="4 4"/>
  <path d="M 160 120 L 110 240" stroke="#38bdf8" stroke-width="2.5" fill="none" opacity="0.6" stroke-dasharray="4 4"/>

  <!-- Center Leader / Core Node -->
  <g transform="translate(300, 240)" filter="url(#shadow1)">
    <circle r="36" fill="#0c2340" stroke="#f26522" stroke-width="3.5"/>
    <circle r="26" fill="#f26522" opacity="0.2"/>
    <path d="M -12 -6 h 24 v 16 h -24 Z" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="0" cy="-10" r="5" fill="none" stroke="#ffffff" stroke-width="2.5"/>
    <circle cx="0" cy="2" r="3" fill="#ffffff"/>
    <rect x="-55" y="42" width="110" height="24" rx="8" fill="#0c2340" stroke="#f26522" stroke-width="1.5"/>
    <text x="0" y="58" fill="#ffffff" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">कमांड सेंटर (एडमिन)</text>
  </g>

  <!-- Node 1: Booth A -->
  <g transform="translate(160, 120)" filter="url(#shadow1)">
    <circle r="28" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
    <text x="0" y="5" fill="#38bdf8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">बूथ 01</text>
    <rect x="-55" y="34" width="110" height="22" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1"/>
    <text x="0" y="49" fill="#94a3b8" font-family="sans-serif" font-size="10" text-anchor="middle">वार्ड 04 • 1,240 मतदाता</text>
  </g>

  <!-- Node 2: Booth B -->
  <g transform="translate(440, 110)" filter="url(#shadow1)">
    <circle r="28" fill="#1e293b" stroke="#10b981" stroke-width="3"/>
    <text x="0" y="5" fill="#10b981" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">बूथ 02</text>
    <rect x="-55" y="34" width="110" height="22" rx="6" fill="#0f172a" stroke="#10b981" stroke-width="1"/>
    <text x="0" y="49" fill="#94a3b8" font-family="sans-serif" font-size="10" text-anchor="middle">वार्ड 09 • 980 मतदाता</text>
  </g>

  <!-- Floating Stats Badge -->
  <g transform="translate(30, 30)" filter="url(#shadow1)">
    <rect width="160" height="46" rx="10" fill="#0c2340" stroke="#334155" stroke-width="1.5"/>
    <circle cx="25" cy="23" r="12" fill="#f26522" opacity="0.2"/>
    <path d="M 20 23 L 24 27 L 31 19" stroke="#f26522" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="46" y="20" fill="#94a3b8" font-family="sans-serif" font-size="9" font-weight="600">बूथ स्तर मैपिंग</text>
    <text x="46" y="36" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">100% सत्यापित डेटा</text>
  </g>

  <!-- Floating Live Status Badge -->
  <g transform="translate(430, 30)" filter="url(#shadow1)">
    <rect width="140" height="42" rx="10" fill="#0c2340" stroke="#10b981" stroke-width="1.5"/>
    <circle cx="22" cy="21" r="5" fill="#10b981"/>
    <circle cx="22" cy="21" r="9" fill="#10b981" opacity="0.3"/>
    <text x="36" y="19" fill="#10b981" font-family="sans-serif" font-size="9" font-weight="bold">लाइव नेटवर्क</text>
    <text x="36" y="33" fill="#ffffff" font-family="sans-serif" font-size="12" font-weight="bold">कार्यकर्ता कनेक्ट</text>
  </g>
</svg>`;

// 2. Direct Citizen Broadcast graphic
const svgBroadcast = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="100%" height="100%">
  <defs>
    <linearGradient id="bg2" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0c2340"/>
      <stop offset="60%" stop-color="#162e52"/>
      <stop offset="100%" stop-color="#0a8543"/>
    </linearGradient>
    <filter id="shadow2" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000000" flood-opacity="0.4"/>
    </filter>
  </defs>
  <rect width="600" height="360" rx="20" fill="url(#bg2)"/>

  <!-- Broadcast Waves -->
  <circle cx="150" cy="180" r="70" fill="none" stroke="#f26522" stroke-width="1.5" opacity="0.4"/>
  <circle cx="150" cy="180" r="110" fill="none" stroke="#f26522" stroke-width="1.5" stroke-dasharray="6 6" opacity="0.3"/>
  <circle cx="150" cy="180" r="150" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="8 8" opacity="0.2"/>

  <!-- Megaphone Device -->
  <g transform="translate(120, 150)" filter="url(#shadow2)">
    <circle cx="30" cy="30" r="46" fill="#ffffff" opacity="0.1"/>
    <circle cx="30" cy="30" r="36" fill="#f26522"/>
    <path d="M 20 26 L 33 20 L 41 16 V 44 L 33 40 L 20 34 Z" fill="#ffffff"/>
    <path d="M 23 34 V 42 H 28 V 34" fill="#ffffff"/>
    <path d="M 45 23 C 49 26, 49 34, 45 37" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
  </g>

  <!-- Notification Cards on Right -->
  <g transform="translate(300, 45)" filter="url(#shadow2)">
    <rect width="260" height="70" rx="14" fill="#ffffff" fill-opacity="0.95"/>
    <circle cx="32" cy="35" r="16" fill="#f26522"/>
    <text x="32" y="40" fill="#ffffff" font-family="sans-serif" font-size="14" text-anchor="middle">📢</text>
    <text x="60" y="28" fill="#0c2340" font-family="sans-serif" font-size="12" font-weight="bold">सीधा संदेश (पुश नोटिफिकेशन)</text>
    <text x="60" y="45" fill="#475569" font-family="sans-serif" font-size="10.5">हर नागरिक के फोन पर तुरंत सूचना</text>
    <rect x="60" y="51" width="65" height="12" rx="4" fill="#10b981" fill-opacity="0.15"/>
    <text x="92" y="60" fill="#059669" font-family="sans-serif" font-size="8.5" font-weight="bold" text-anchor="middle">100% पहुंच</text>
  </g>

  <g transform="translate(300, 135)" filter="url(#shadow2)">
    <rect width="260" height="70" rx="14" fill="#ffffff" fill-opacity="0.95"/>
    <circle cx="32" cy="35" r="16" fill="#2563eb"/>
    <text x="32" y="40" fill="#ffffff" font-family="sans-serif" font-size="14" text-anchor="middle">💬</text>
    <text x="60" y="28" fill="#0c2340" font-family="sans-serif" font-size="12" font-weight="bold">व्हाट्सएप एवं SMS अलर्ट</text>
    <text x="60" y="45" fill="#475569" font-family="sans-serif" font-size="10.5">त्योहार, बैठक एवं कार्यक्रम संदेश</text>
    <rect x="60" y="51" width="75" height="12" rx="4" fill="#2563eb" fill-opacity="0.15"/>
    <text x="97" y="60" fill="#2563eb" font-family="sans-serif" font-size="8.5" font-weight="bold" text-anchor="middle">ऑटोमेटेड ब्रॉडकास्ट</text>
  </g>

  <g transform="translate(300, 225)" filter="url(#shadow2)">
    <rect width="260" height="70" rx="14" fill="#ffffff" fill-opacity="0.95"/>
    <circle cx="32" cy="35" r="16" fill="#0a8543"/>
    <text x="32" y="40" fill="#ffffff" font-family="sans-serif" font-size="14" text-anchor="middle">📊</text>
    <text x="60" y="28" fill="#0c2340" font-family="sans-serif" font-size="12" font-weight="bold">जनता की राय एवं सर्वे</text>
    <text x="60" y="45" fill="#475569" font-family="sans-serif" font-size="10.5">लाइव पोल और सटीक जनसमर्थन</text>
    <rect x="60" y="51" width="65" height="12" rx="4" fill="#0a8543" fill-opacity="0.15"/>
    <text x="92" y="60" fill="#0a8543" font-family="sans-serif" font-size="8.5" font-weight="bold" text-anchor="middle">लाइव रिजल्ट</text>
  </g>

  <!-- Bottom Left Label -->
  <g transform="translate(30, 290)" filter="url(#shadow2)">
    <rect width="210" height="42" rx="10" fill="#0c2340" stroke="#f26522" stroke-width="1.5"/>
    <text x="15" y="26" fill="#ffffff" font-family="sans-serif" font-size="12" font-weight="bold">⚡ बिना एल्गोरिदम सीधा संपर्क</text>
  </g>
</svg>`;

// 3. Vikas Karya & Development Proof graphic
const svgVikas = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="100%" height="100%">
  <defs>
    <linearGradient id="bg3" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="100%" stop-color="#1e3a5f"/>
    </linearGradient>
    <filter id="shadow3" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000000" flood-opacity="0.4"/>
    </filter>
  </defs>
  <rect width="600" height="360" rx="20" fill="url(#bg3)"/>

  <!-- Top Header Bar inside SVG -->
  <rect x="25" y="25" width="550" height="42" rx="10" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.15"/>
  <circle cx="50" cy="46" r="12" fill="#10b981"/>
  <path d="M 45 46 L 49 50 L 56 42" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>
  <text x="75" y="50" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">विकास कार्य - डिजिटल साक्ष्य व प्रगति रिकॉर्ड</text>
  <rect x="450" y="34" width="105" height="24" rx="6" fill="#f26522"/>
  <text x="502" y="50" fill="#ffffff" font-family="sans-serif" font-size="10.5" font-weight="bold" text-anchor="middle">100% पारदर्शी</text>

  <!-- Project 1 Card: Road Construction -->
  <g transform="translate(25, 80)" filter="url(#shadow3)">
    <rect width="260" height="150" rx="12" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
    <rect width="260" height="65" rx="12" fill="#334155"/>
    <path d="M 70 65 L 115 15 L 140 15 L 185 65 Z" fill="#475569"/>
    <path d="M 127 20 V 30 M 127 38 V 48 M 127 55 V 65" stroke="#f59e0b" stroke-width="2" stroke-dasharray="3 3"/>
    <rect x="12" y="10" width="55" height="18" rx="4" fill="#10b981"/>
    <text x="39" y="22" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">✓ पूर्ण कार्य</text>
    
    <text x="14" y="90" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">मुख्य संपर्क मार्ग निर्माण</text>
    <text x="14" y="108" fill="#94a3b8" font-family="sans-serif" font-size="10">ग्राम पंचायत • वार्ड संख्या 03</text>
    <text x="14" y="132" fill="#38bdf8" font-family="sans-serif" font-size="11" font-weight="bold">स्वीकृत बजट: ₹ 14.50 लाख</text>
  </g>

  <!-- Project 2 Card: Solar Street Lights -->
  <g transform="translate(315, 80)" filter="url(#shadow3)">
    <rect width="260" height="150" rx="12" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
    <rect width="260" height="65" rx="12" fill="#1e3a5f"/>
    <circle cx="130" cy="32" r="20" fill="#f59e0b" opacity="0.2"/>
    <circle cx="130" cy="32" r="12" fill="#f59e0b"/>
    <path d="M 130 14 V 8 M 130 50 V 56 M 112 32 H 106 M 148 32 H 154" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>
    <rect x="12" y="10" width="55" height="18" rx="4" fill="#3b82f6"/>
    <text x="39" y="22" fill="#ffffff" font-family="sans-serif" font-size="9" font-weight="bold" text-anchor="middle">⚙️ प्रगति पर</text>

    <text x="14" y="90" fill="#ffffff" font-family="sans-serif" font-size="13" font-weight="bold">सोलर स्ट्रीट लाइट स्थापना</text>
    <text x="14" y="108" fill="#94a3b8" font-family="sans-serif" font-size="10">50 सोलर लाइट्स • वार्ड 01 से 05</text>
    <text x="14" y="132" fill="#38bdf8" font-family="sans-serif" font-size="11" font-weight="bold">स्वीकृत बजट: ₹ 8.20 लाख</text>
  </g>

  <!-- Bottom Analytics Bar -->
  <g transform="translate(25, 250)" filter="url(#shadow3)">
    <rect width="550" height="85" rx="12" fill="#0c2340" stroke="#f26522" stroke-width="1.5"/>
    <g transform="translate(25, 20)">
      <text x="0" y="14" fill="#94a3b8" font-family="sans-serif" font-size="10.5">कुल स्वीकृत कार्य</text>
      <text x="0" y="42" fill="#ffffff" font-family="sans-serif" font-size="20" font-weight="extrabold">148+</text>
    </g>
    <line x1="160" y1="15" x2="160" y2="70" stroke="#334155" stroke-width="1"/>
    <g transform="translate(190, 20)">
      <text x="0" y="14" fill="#94a3b8" font-family="sans-serif" font-size="10.5">पूर्ण कार्य प्रतिशत</text>
      <text x="0" y="42" fill="#10b981" font-family="sans-serif" font-size="20" font-weight="extrabold">94.2%</text>
    </g>
    <line x1="340" y1="15" x2="340" y2="70" stroke="#334155" stroke-width="1"/>
    <g transform="translate(370, 20)">
      <text x="0" y="14" fill="#94a3b8" font-family="sans-serif" font-size="10.5">जनता संतुष्टि स्कोर</text>
      <text x="0" y="42" fill="#f59e0b" font-family="sans-serif" font-size="20" font-weight="extrabold">★ 4.9/5</text>
    </g>
  </g>
</svg>`;

// 4. Grievance Redressal & Resolution Flow
const svgGrievance = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 360" width="100%" height="100%">
  <defs>
    <linearGradient id="bg4" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="60%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#0c2340"/>
    </linearGradient>
    <filter id="shadow4" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000000" flood-opacity="0.4"/>
    </filter>
  </defs>
  <rect width="600" height="360" rx="20" fill="url(#bg4)"/>

  <!-- Top Title -->
  <text x="300" y="45" fill="#ffffff" font-family="sans-serif" font-size="16" font-weight="bold" text-anchor="middle">3-स्तरीय त्वरित जनसमस्या समाधान प्रक्रिया</text>
  <text x="300" y="66" fill="#94a3b8" font-family="sans-serif" font-size="11" text-anchor="middle">शिकायत दर्ज होने से लेकर समाधान तक 100% पारदर्शिता</text>

  <!-- Flow Line connecting 3 steps -->
  <path d="M 120 165 H 480" stroke="#334155" stroke-width="4"/>
  <path d="M 120 165 H 340" stroke="#f26522" stroke-width="4"/>

  <!-- Step 1: Citizen Registers -->
  <g transform="translate(90, 120)" filter="url(#shadow4)">
    <circle cx="30" cy="45" r="32" fill="#0c2340" stroke="#f26522" stroke-width="3"/>
    <text x="30" y="52" fill="#ffffff" font-family="sans-serif" font-size="18" text-anchor="middle">📝</text>
    <rect x="-30" y="90" width="120" height="48" rx="8" fill="#1e293b" stroke="#f26522" stroke-width="1"/>
    <text x="30" y="108" fill="#ffffff" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">1. समस्या दर्ज</text>
    <text x="30" y="124" fill="#94a3b8" font-family="sans-serif" font-size="9.5" text-anchor="middle">फोटो + लोकेशन टैग</text>
  </g>

  <!-- Step 2: Auto Assignment -->
  <g transform="translate(270, 120)" filter="url(#shadow4)">
    <circle cx="30" cy="45" r="32" fill="#0c2340" stroke="#f59e0b" stroke-width="3"/>
    <text x="30" y="52" fill="#ffffff" font-family="sans-serif" font-size="18" text-anchor="middle">⚙️</text>
    <rect x="-30" y="90" width="120" height="48" rx="8" fill="#1e293b" stroke="#f59e0b" stroke-width="1"/>
    <text x="30" y="108" fill="#ffffff" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">2. टीम को आवंटन</text>
    <text x="30" y="124" fill="#94a3b8" font-family="sans-serif" font-size="9.5" text-anchor="middle">वार्ड प्रभारी को टास्क</text>
  </g>

  <!-- Step 3: Resolution & Citizen Feedback -->
  <g transform="translate(450, 120)" filter="url(#shadow4)">
    <circle cx="30" cy="45" r="32" fill="#0c2340" stroke="#10b981" stroke-width="3"/>
    <text x="30" y="52" fill="#ffffff" font-family="sans-serif" font-size="18" text-anchor="middle">✅</text>
    <rect x="-30" y="90" width="120" height="48" rx="8" fill="#1e293b" stroke="#10b981" stroke-width="1"/>
    <text x="30" y="108" fill="#ffffff" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="middle">3. समाधान व पुष्टि</text>
    <text x="30" y="124" fill="#10b981" font-family="sans-serif" font-size="9.5" text-anchor="middle">नागरिक को अलर्ट</text>
  </g>

  <!-- Resolution Metric -->
  <g transform="translate(40, 290)" filter="url(#shadow4)">
    <rect width="520" height="44" rx="10" fill="#10b981" fill-opacity="0.15" stroke="#10b981" stroke-width="1.5"/>
    <text x="260" y="27" fill="#34d399" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">औसत समाधान समय: 24 से 48 घंटे • 98% नागरिक संतुष्टि दर</text>
  </g>
</svg>`;

const outDir = 'd:/DigiCoders Projects/election-demo/website/src/assets/features';
fs.writeFileSync(outDir + '/mission-booth-ward.svg', svgBooth);
fs.writeFileSync(outDir + '/mission-broadcast.svg', svgBroadcast);
fs.writeFileSync(outDir + '/mission-vikas.svg', svgVikas);
fs.writeFileSync(outDir + '/mission-grievance.svg', svgGrievance);

console.log('Successfully created all 4 Mission 2027 visual graphics!');
