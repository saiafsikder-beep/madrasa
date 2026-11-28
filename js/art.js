/* ================================================================
   সাইটের নিজস্ব নকশা (SVG) – কোনো প্রাণী বা মানুষের প্রতিকৃতি নেই
   content.js এ ছবির ঘর ফাঁকা থাকলে এগুলো দেখায়।
   ================================================================ */

// আট কোণা ইসলামিক তারা (যেকোনো জায়গায় ব্যবহারযোগ্য)
const STAR8 = (cx, cy, r, fill, extra = '') => {
  const pts = [];
  for (let i = 0; i < 16; i++) {
    const rad = i % 2 === 0 ? r : r * 0.72;
    const a = (Math.PI / 8) * i - Math.PI / 2;
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" ${extra}/>`;
};

window.ART = {

  /* হিরো: মিহরাবের ভেতরে রেহালে খোলা কুরআন */
  quranRehal: `<svg viewBox="0 0 400 440" class="art-hero" aria-hidden="true">
    <defs>
      <radialGradient id="glow" cx="50%" cy="55%" r="50%"><stop offset="0" stop-color="#fff6d5"/><stop offset="1" stop-color="#fff6d5" stop-opacity="0"/></radialGradient>
      <linearGradient id="archBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d4b5e"/><stop offset="1" stop-color="#0f2c38"/></linearGradient>
    </defs>
    <path d="M40 440 V190 Q40 60 200 20 Q360 60 360 190 V440z" fill="rgba(255,255,255,.08)" stroke="#efb85a" stroke-width="5"/>
    <path d="M62 440 V196 Q62 82 200 44 Q338 82 338 196 V440z" fill="none" stroke="#efb85a" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>
    <g class="art-rotate" style="transform-origin:200px 170px" opacity=".22">
      ${STAR8(200, 170, 120, 'none', 'stroke="#efb85a" stroke-width="2"')}
      ${STAR8(200, 170, 90, 'none', 'stroke="#efb85a" stroke-width="2"')}
      ${STAR8(200, 170, 60, 'none', 'stroke="#efb85a" stroke-width="2"')}
    </g>
    <circle cx="200" cy="250" r="150" fill="url(#glow)" class="art-glow"/>
    <g class="art-rays" style="transform-origin:200px 250px" stroke="#ffe9a8" stroke-width="3" stroke-linecap="round" opacity=".7">
      <path d="M200 120v-26M140 140l-14-20M260 140l14-20M100 190l-24-8M300 190l24-8"/>
    </g>
    <path d="M276 70 a30 30 0 1 0 22 50 a24 24 0 1 1 -22 -50z" fill="#f0b450" class="art-moon"/>
    <g class="art-twinkle">${STAR8(120, 90, 8, '#f0b450')}${STAR8(300, 170, 6, '#f0b450')}${STAR8(96, 250, 5, '#f0b450')}</g>
    <!-- রেহাল -->
    <path d="M120 400 L200 330 L280 400" fill="none" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/>
    <path d="M128 330 L272 400 M272 330 L128 400" stroke="#a36d3a" stroke-width="10" stroke-linecap="round"/>
    <!-- কুরআন -->
    <g class="art-book">
      <path d="M200 300 Q150 280 98 292 L98 352 Q150 340 200 360z" fill="#fffaf0" stroke="#d4891a" stroke-width="3"/>
      <path d="M200 300 Q250 280 302 292 L302 352 Q250 340 200 360z" fill="#fffaf0" stroke="#d4891a" stroke-width="3"/>
      <path d="M200 300 V360" stroke="#d4891a" stroke-width="3"/>
      <g stroke="#1d4b5e" stroke-width="2.4" stroke-linecap="round" opacity=".75">
        <path d="M112 304 q20 -4 76 2 M112 316 q30 -4 76 2 M112 328 q30 -4 76 2 M112 340 q30 -3 60 1"/>
        <path d="M212 306 q46 -6 76 -2 M212 318 q46 -6 76 -2 M212 330 q46 -6 76 -2 M228 342 q30 -4 60 -2"/>
      </g>
      <path d="M200 296 Q150 272 92 286 L92 296 Q150 284 200 304 Q250 284 308 296 L308 286 Q250 272 200 296z" fill="#1d4b5e"/>
    </g>
    <!-- ঝুলন্ত ফানুস -->
    <g class="art-lantern l1" style="transform-origin:110px 40px">
      <path d="M110 40 V96" stroke="#d4891a" stroke-width="2"/>
      <path d="M98 96 h24 l6 10 v30 l-6 10 h-24 l-6 -10 v-30z" fill="#f0b450" stroke="#a8650f" stroke-width="2"/>
      <rect x="100" y="108" width="20" height="26" rx="4" fill="#fff3c4" class="lantern-light"/>
      <path d="M104 146 h12 l-6 10z" fill="#a8650f"/>
    </g>
    <g class="art-lantern l2" style="transform-origin:296px 40px">
      <path d="M296 40 V210" stroke="#d4891a" stroke-width="2"/>
      <path d="M286 210 h20 l5 8 v24 l-5 8 h-20 l-5 -8 v-24z" fill="#f0b450" stroke="#a8650f" stroke-width="2"/>
      <rect x="288" y="220" width="16" height="20" rx="3" fill="#fff3c4" class="lantern-light"/>
    </g>
  </svg>`,

  /* বন্ধ কুরআন শরীফ */
  quran: `<svg viewBox="0 0 300 200" aria-hidden="true">
    <rect width="300" height="200" fill="#e6f0f2"/>
    <g class="art-float">
      <rect x="95" y="30" width="110" height="140" rx="8" fill="#1d4b5e"/>
      <rect x="103" y="38" width="94" height="124" rx="4" fill="none" stroke="#efb85a" stroke-width="3"/>
      ${STAR8(150, 100, 30, '#efb85a')}
      ${STAR8(150, 100, 18, '#1d4b5e')}
      <rect x="200" y="34" width="8" height="132" rx="3" fill="#fffaf0"/>
    </g>
    <g class="art-twinkle">${STAR8(60, 50, 7, '#d4891a')}${STAR8(245, 150, 6, '#d4891a')}</g>
  </svg>`,

  /* রেহালে খোলা কুরআন (ছোট) */
  rehal: `<svg viewBox="0 0 300 200" aria-hidden="true">
    <rect width="300" height="200" fill="#fbefdc"/>
    <path d="M90 180 L150 130 L210 180" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round"/>
    <path d="M96 130 L204 180 M204 130 L96 180" stroke="#a36d3a" stroke-width="8" stroke-linecap="round"/>
    <g class="art-float">
      <path d="M150 90 Q110 74 70 84 L70 130 Q110 120 150 136z" fill="#fff" stroke="#d4891a" stroke-width="2.5"/>
      <path d="M150 90 Q190 74 230 84 L230 130 Q190 120 150 136z" fill="#fff" stroke="#d4891a" stroke-width="2.5"/>
      <path d="M150 90 V136" stroke="#d4891a" stroke-width="2.5"/>
      <g stroke="#1d4b5e" stroke-width="2" stroke-linecap="round" opacity=".7"><path d="M80 94 h60 M80 104 h60 M80 114 h50 M160 94 h60 M160 104 h60 M170 114 h50"/></g>
    </g>
    <circle cx="150" cy="60" r="10" fill="#f0b450" class="art-glow"/>
  </svg>`,

  /* আরবি হরফ */
  letters: `<svg viewBox="0 0 300 200" aria-hidden="true">
    <rect width="300" height="200" fill="#dfeef2"/>
    <g font-family="Amiri, serif" font-weight="700" font-size="54" text-anchor="middle">
      <g class="art-tile t1"><rect x="30" y="60" width="70" height="70" rx="14" fill="#1d4b5e"/><text x="65" y="112" fill="#fff">ا</text></g>
      <g class="art-tile t2"><rect x="115" y="60" width="70" height="70" rx="14" fill="#d4891a"/><text x="150" y="110" fill="#fff">ب</text></g>
      <g class="art-tile t3"><rect x="200" y="60" width="70" height="70" rx="14" fill="#2a7f8f"/><text x="235" y="110" fill="#fff">ت</text></g>
    </g>
    <g class="art-twinkle">${STAR8(150, 30, 8, '#d4891a')}${STAR8(40, 170, 6, '#1d4b5e')}${STAR8(262, 168, 6, '#1d4b5e')}</g>
  </svg>`,

  /* ক্লাসরুমের বোর্ড */
  classroom: `<svg viewBox="0 0 300 200" aria-hidden="true"><rect width="300" height="200" fill="#fbefdc"/><rect x="40" y="34" width="220" height="116" rx="8" fill="#8a5a2b"/><rect x="50" y="44" width="200" height="96" rx="4" fill="#0f2c38"/><text x="70" y="88" font-family="Hind Siliguri" font-size="28" font-weight="700" fill="#fff">অ আ</text><text x="240" y="88" font-family="Amiri" font-size="30" font-weight="700" fill="#f0b450" text-anchor="end">ا ب</text><text x="150" y="126" font-family="Hind Siliguri" font-size="26" font-weight="700" fill="#a9d3dc" text-anchor="middle">১ + ২ = ৩</text><rect x="20" y="160" width="260" height="12" rx="4" fill="#c58b5c"/><g class="art-twinkle">${STAR8(150, 24, 7, '#d4891a')}</g></svg>`,

  /* মসজিদ */
  mosque: `<svg viewBox="0 0 300 300" aria-hidden="true">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2c38"/><stop offset="1" stop-color="#2a6f88"/></linearGradient></defs>
    <rect width="300" height="300" fill="url(#sky)"/>
    <path d="M222 50 a22 22 0 1 0 16 36 a17 17 0 1 1 -16 -36z" fill="#f0b450" class="art-moon"/>
    <g class="art-twinkle">${STAR8(60, 50, 5, '#fff')}${STAR8(110, 30, 4, '#fff')}${STAR8(170, 70, 4, '#fff')}${STAR8(270, 120, 4, '#fff')}</g>
    <rect x="40" y="110" width="18" height="150" fill="#f3ead2"/><path d="M36 110 h26 l-13 -30z" fill="#d4891a"/>
    <rect x="242" y="110" width="18" height="150" fill="#f3ead2"/><path d="M238 110 h26 l-13 -30z" fill="#d4891a"/>
    <path d="M80 260 V170 h140 V260z" fill="#fffaf0"/>
    <path d="M90 170 Q90 100 150 90 Q210 100 210 170z" fill="#efb85a"/>
    <path d="M150 90 v-22" stroke="#d4891a" stroke-width="3"/><path d="M146 62 a6 6 0 1 0 8 8 a5 5 0 1 1 -8 -8z" fill="#d4891a"/>
    <path d="M132 260 V218 Q150 196 168 218 V260z" fill="#1d4b5e"/>
    <path d="M96 210 Q104 198 112 210 V232 H96z M188 210 Q196 198 204 210 V232 H188z" fill="#1d4b5e"/>
    <rect x="0" y="260" width="300" height="40" fill="#1d4b5e"/>
  </svg>`,

  /* লাইব্রেরি */
  library: `<svg viewBox="0 0 200 200" aria-hidden="true">
    <rect width="200" height="200" fill="#fbefdc"/>
    <rect x="24" y="30" width="152" height="150" rx="6" fill="#8a5a2b"/>
    <rect x="32" y="38" width="136" height="40" fill="#fffaf0"/><rect x="32" y="86" width="136" height="40" fill="#fffaf0"/><rect x="32" y="134" width="136" height="38" fill="#fffaf0"/>
    <g><rect x="38" y="44" width="12" height="34" fill="#1d4b5e"/><rect x="52" y="48" width="10" height="30" fill="#d4891a"/><rect x="64" y="42" width="14" height="36" fill="#2a7f8f"/><rect x="80" y="46" width="10" height="32" fill="#0f2c38"/><rect x="104" y="44" width="12" height="34" fill="#d4891a"/><rect x="118" y="48" width="12" height="30" fill="#1d4b5e"/></g>
    <g><rect x="38" y="92" width="14" height="34" fill="#d4891a"/><rect x="54" y="96" width="10" height="30" fill="#1d4b5e"/><rect x="66" y="90" width="12" height="36" fill="#0f2c38"/><rect x="100" y="94" width="12" height="32" fill="#2a7f8f"/><rect x="114" y="92" width="14" height="34" fill="#d4891a"/><rect x="130" y="96" width="10" height="30" fill="#1d4b5e"/></g>
    <g><rect x="40" y="140" width="12" height="32" fill="#2a7f8f"/><rect x="54" y="144" width="12" height="28" fill="#d4891a"/><rect x="90" y="140" width="14" height="32" fill="#1d4b5e"/><rect x="106" y="144" width="10" height="28" fill="#0f2c38"/></g>
    <g class="art-float"><rect x="140" y="138" width="22" height="30" rx="2" fill="#1d4b5e"/>${STAR8(151, 153, 7, '#efb85a')}</g>
  </svg>`,

  bus: `<svg viewBox="0 0 300 200" aria-hidden="true"><g class="art-bus"><rect x="30" y="60" width="230" height="90" rx="18" fill="#f0b450"/><rect x="50" y="76" width="40" height="34" rx="5" fill="#e6f0f2"/><rect x="100" y="76" width="40" height="34" rx="5" fill="#e6f0f2"/><rect x="150" y="76" width="40" height="34" rx="5" fill="#e6f0f2"/><rect x="200" y="76" width="44" height="60" rx="5" fill="#e6f0f2"/><rect x="30" y="122" width="230" height="8" fill="#1d4b5e"/></g><g class="art-wheel" style="transform-origin:85px 152px"><circle cx="85" cy="152" r="18" fill="#333"/><circle cx="85" cy="152" r="7" fill="#ccc"/><path d="M85 136v32M69 152h32" stroke="#666" stroke-width="2"/></g><g class="art-wheel" style="transform-origin:210px 152px"><circle cx="210" cy="152" r="18" fill="#333"/><circle cx="210" cy="152" r="7" fill="#ccc"/><path d="M210 136v32M194 152h32" stroke="#666" stroke-width="2"/></g></svg>`
};

// শিক্ষকের ছবি না থাকলে নামের অক্ষর দিয়ে নকশা
window.initialBadge = (letter) => `<svg viewBox="0 0 200 200" class="initial-badge" aria-hidden="true">
  <rect width="200" height="200" fill="#1d4b5e"/>
  <g class="art-rotate" style="transform-origin:100px 100px" opacity=".25">${STAR8(100, 100, 92, 'none', 'stroke="#efb85a" stroke-width="2"')}${STAR8(100, 100, 70, 'none', 'stroke="#efb85a" stroke-width="2"')}</g>
  ${STAR8(100, 100, 56, '#efb85a')}
  <text x="100" y="118" text-anchor="middle" font-family="Hind Siliguri" font-weight="700" font-size="52" fill="#0f2c38">${String(letter || '').replace(/[<&"]/g, '')}</text>
</svg>`;
window.STAR8 = STAR8;
