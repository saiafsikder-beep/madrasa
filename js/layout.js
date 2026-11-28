/* ================================================================
   সব পেজের কমন অংশ: উপরের বার, মেনু, ফুটার, পপআপ, ফানুস বাটন
   আর মাদরাসার নকশার অ্যানিমেশন (ফানুস, চাঁদ-তারা, আরবি হরফ...)
   কোনো প্রাণী বা মানুষের প্রতিকৃতি ব্যবহার করা হয়নি।
   লেখা বদলাতে content.js ফাইল দেখুন, এখানে নয়।
   ================================================================ */

const Layout = (() => {
  const S = () => window.SITE.site;
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const star = (cx, cy, r, fill, extra) => window.STAR8(cx, cy, r, fill, extra);

  /* ---------- আইকন ---------- */
  const ICON = {
    facebook: '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>',
    twitter: '<svg viewBox="0 0 24 24"><path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1-1.6-1.7-4.4-1.8-6.1-.1-1.1 1-1.5 2.6-1.2 4C8.2 9 5.3 7.5 3.4 5.1c-1.1 1.8-.5 4.2 1.2 5.4-.6 0-1.3-.2-1.8-.5 0 1.9 1.3 3.5 3.2 3.9-.6.2-1.2.2-1.8.1.5 1.6 2 2.7 3.7 2.8-1.7 1.3-3.8 2-5.9 1.7 1.9 1.2 4 1.8 6.2 1.8 7.5 0 11.6-6.2 11.6-11.6v-.5c.9-.6 1.6-1.4 2.2-2.3z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24"><path d="M23 7.2c-.3-1-1-1.8-2-2C19.2 4.8 12 4.8 12 4.8s-7.2 0-9 .4c-1 .2-1.7 1-2 2C.6 9 .6 12 .6 12s0 3 .4 4.8c.3 1 1 1.8 2 2 1.8.4 9 .4 9 .4s7.2 0 9-.4c1-.2 1.7-1 2-2 .4-1.8.4-4.8.4-4.8s0-3-.4-4.8zM9.7 15.1V8.9l6 3.1-6 3.1z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7c-.1-1.6-.4-3-1.6-4.2S17.6 1.2 16 1.1C14.4 1 9.6 1 8 1.1 6.4 1.2 5 1.5 3.8 2.7S2.2 5.4 2.1 7C2 8.6 2 13.4 2.1 15c.1 1.6.4 3 1.6 4.2S6.4 20.8 8 20.9c1.6.1 6.4.1 8 0 1.6-.1 3-.4 4.2-1.6s1.5-2.6 1.6-4.2c.1-1.6.1-6.4.1-8z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/></svg>',
    mail: '<svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M20 20l-4-4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
  };
  const socialLinks = (cls) => {
    const s = S().social || {};
    return `<div class="social ${cls}">${Object.keys(s).filter((k) => s[k] && ICON[k])
      .map((k) => `<a href="${esc(s[k])}" target="_blank" rel="noopener" aria-label="${k}">${ICON[k]}</a>`).join('')}</div>`;
  };

  /* ---------- লোগো: আট কোণা তারা + চাঁদ + খোলা কুরআন ---------- */
  // content.js এ site.logo দেওয়া থাকলে আসল লোগোর প্রতীক অংশটা দেখায়
  const logoMark = () => (S().logo
    ? `<span class="logo__mark logo__img" style="background-image:url('${esc(S().logo)}')" role="img" aria-label="লোগো"></span>`
    : logoSVG());
  const logoSVG = () => `<svg viewBox="0 0 100 100" class="logo__mark" aria-hidden="true">
    <g class="logo-star">${star(50, 50, 48, '#1d4b5e')}${star(50, 50, 40, 'none', 'stroke="#f0b450" stroke-width="2"')}</g>
    <circle cx="50" cy="50" r="27" fill="#fffaf0"/>
    <path d="M50 58 Q40 52 30 55 L30 68 Q40 65 50 71z M50 58 Q60 52 70 55 L70 68 Q60 65 50 71z" fill="#1d4b5e"/>
    <path d="M55 30 a10 10 0 1 0 8 15 a8 8 0 1 1 -8 -15z" fill="#d4891a"/>
  </svg>`;

  const lanternSVG = `<svg viewBox="0 0 40 110" aria-hidden="true"><path d="M20 0 V40" stroke="#d4891a" stroke-width="2"/><path d="M12 40 h16 l2 4 h-20z" fill="#a8650f"/><path d="M10 44 h20 l5 9 v28 l-5 9 h-20 l-5 -9 v-28z" fill="#f0b450" stroke="#a8650f" stroke-width="2"/><rect x="12" y="54" width="16" height="26" rx="4" fill="#fff6d5" class="lantern-light"/><path d="M20 54 v26 M12 67 h16" stroke="#e9a43c" stroke-width="1.2"/><path d="M14 90 h12 l-6 10z" fill="#a8650f"/><circle cx="20" cy="104" r="3" fill="#d4891a"/></svg>`;
  const moonSVG = `<svg viewBox="0 0 80 80" aria-hidden="true"><path d="M44 6 a34 34 0 1 0 28 52 a27 27 0 1 1 -28 -52z" fill="#f0b450"/></svg>`;
  const cloudSVG = `<svg viewBox="0 0 120 60" aria-hidden="true"><path d="M30 50 h65 a20 20 0 0 0 0-40 a28 28 0 0 0-52 6 a17 17 0 0 0-13 34z" fill="#fff"/></svg>`;
  const sunSVG = `<svg viewBox="0 0 120 120" aria-hidden="true"><g class="sun-rays" stroke="#f0b450" stroke-width="6" stroke-linecap="round"><path d="M60 6v14M60 100v14M6 60h14M100 60h14M22 22l10 10M88 88l10 10M98 22l-10 10M32 88l-10 10"/></g><circle cx="60" cy="60" r="28" fill="#f0b450"/><circle cx="60" cy="60" r="20" fill="#f6c878"/></svg>`;
  const rocketSVG = `<svg viewBox="0 0 60 100" aria-hidden="true"><path d="M30 4 C44 16 48 40 44 62 L16 62 C12 40 16 16 30 4Z" fill="#eef2f5"/><path d="M30 4 C36 9 40 15 42 22 L18 22 C20 15 24 9 30 4Z" fill="#1d4b5e"/><circle cx="30" cy="36" r="7" fill="#1d4b5e" stroke="#a9d3dc" stroke-width="2"/><path d="M16 46 L6 64 L16 64Z" fill="#f0b450"/><path d="M44 46 L54 64 L44 64Z" fill="#f0b450"/><path d="M20 64 L30 92 L40 64Z" fill="#ff8a3d" class="flame"/><path d="M25 64 L30 80 L35 64Z" fill="#ffd25a" class="flame"/></svg>`;

  /* ---------- মেঘ বানানোর যন্ত্র (গোল গোল বৃত্ত দিয়ে) ---------- */
  // গোল গোল ফোলা মেঘ: base = মেঘের নিচের রেখা, minR/maxR = বৃত্তের আকার, big = বড় মেঘের গুচ্ছ [x, আকার]
  const cloudLayer = (fill, cls, base, minR, maxR, seed, big = []) => {
    let s = seed * 7919 + 13;
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    const puff = (x, r, lift) => `<circle cx="${x.toFixed(0)}" cy="${(base - r * 0.42 - lift).toFixed(0)}" r="${r.toFixed(0)}"/>`;
    let x = -80, out = '';
    while (x < 1540) {
      const r = minR + rnd() * (maxR - minR);
      out += puff(x, r, rnd() * r * 0.35);
      x += r * (0.75 + rnd() * 0.45);
    }
    // বড় মেঘের গুচ্ছ (রেফারেন্সের মতো উঁচু মেঘ)
    big.forEach(([bx, br]) => {
      out += puff(bx, br, br * 0.45) + puff(bx - br * 0.95, br * 0.7, br * 0.1) + puff(bx + br * 0.95, br * 0.75, br * 0.15)
        + puff(bx - br * 0.4, br * 0.8, br * 0.35) + puff(bx + br * 0.45, br * 0.85, br * 0.4);
    });
    return `<g class="${cls}" fill="${fill}">${out}<rect x="-100" y="${base - 2}" width="1640" height="400"/></g>`;
  };
  // হিরো/ব্যানারের নিচের মেঘ। slice = মেঘ কখনো চ্যাপ্টা হবে না, ছোট পর্দায় দুই পাশ কেটে যাবে
  const cloudDivider = (front = '#ffffff') => `<div class="cloud-divider" aria-hidden="true"><svg viewBox="0 0 1440 270" preserveAspectRatio="xMidYMax slice">
      ${cloudLayer('rgba(214,232,238,.55)', 'cl-back', 200, 46, 92, 3, [[230, 95], [1250, 100]])}
      ${cloudLayer('rgba(220,235,239,.9)', 'cl-mid', 236, 36, 70, 5, [[620, 74], [900, 70]])}
      ${cloudLayer(front, 'cl-front', 262, 32, 66, 1, [[90, 88], [430, 72], [760, 64], [1060, 76], [1380, 90]])}
    </svg></div>`;

  /* ---------- SVG ক্লিপ শেপ (ব্লব আর হেলানো কার্ড) ---------- */
  const clipDefs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
    <clipPath id="blobClip" clipPathUnits="objectBoundingBox"><path d="M0.5,0.14 C0.62,0.03 0.86,0.0 0.95,0.2 C1.03,0.38 0.92,0.55 0.83,0.7 C0.72,0.9 0.6,1.0 0.42,0.98 C0.2,0.96 0.02,0.82 0.02,0.58 C0.02,0.36 0.12,0.15 0.3,0.11 C0.4,0.09 0.45,0.17 0.5,0.14Z"/></clipPath>
    <clipPath id="tiltClip" clipPathUnits="objectBoundingBox"><path d="M0.05,0.07 Q0.5,-0.03 0.95,0.03 Q1.0,0.5 0.97,0.96 Q0.5,1.0 0.0,0.98 Q0.02,0.5 0.05,0.07Z"/></clipPath>
    <clipPath id="tiltClip2" clipPathUnits="objectBoundingBox"><path d="M0.05,0.03 Q0.5,-0.03 0.95,0.07 Q0.98,0.5 1.0,0.98 Q0.5,1.0 0.03,0.96 Q0.0,0.5 0.05,0.03Z"/></clipPath>
    <clipPath id="tiltImgClip" clipPathUnits="objectBoundingBox"><path d="M0,0.1 Q0.5,-0.06 1,0.1 L1,0.9 Q0.5,1.04 0,0.9Z"/></clipPath>
  </defs></svg>`;

  /* ---------- হেলানো কার্ডের লাইন আইকন ---------- */
  const LINE_ICON = {
    quran: '<svg viewBox="0 0 64 64"><path d="M8 18 Q20 12 32 18 Q44 12 56 18 V50 Q44 44 32 50 Q20 44 8 50z"/><path d="M32 18 V50 M14 24 h12 M14 30 h12 M14 36 h10 M38 24 h12 M38 30 h12 M38 36 h10"/></svg>',
    rehal: '<svg viewBox="0 0 64 64"><path d="M12 56 L32 38 L52 56 M14 38 L50 56 M50 38 L14 56"/><path d="M32 30 Q22 24 12 27 V36 Q22 34 32 38 Q42 34 52 36 V27 Q42 24 32 30z"/></svg>',
    letters: '<svg viewBox="0 0 64 64"><rect x="6" y="20" width="24" height="24" rx="5"/><rect x="34" y="20" width="24" height="24" rx="5"/><path d="M18 26 v12 M42 34 q4 4 8 0 M46 30 h0.1"/></svg>',
    classroom: '<svg viewBox="0 0 64 64"><rect x="8" y="10" width="48" height="32" rx="3"/><path d="M14 20 h16 M14 28 h24 M32 42 V54 M22 54 h20"/></svg>'
  };

  /* ================================================================
     সাজসজ্জা লাইব্রেরি
     HTML এ কোনো সেকশনে data-decor="lanterns stars" লিখলেই যোগ হয়
     ================================================================ */
  const DECOR = {
    lanterns: () => `<div class="dc dc-lanterns">${[1, 2, 3, 4].map((n) => `<span class="lantern ln${n}">${lanternSVG}</span>`).join('')}</div>`,
    moon: () => `<div class="dc dc-moon"><span class="moon">${moonSVG}</span></div>`,
    stars: () => `<div class="dc dc-stars">${Array.from({ length: 8 }, (_, i) => `<span class="twinkle tw${i + 1}">✦</span>`).join('')}</div>`,
    letters: () => {
      const items = [['ا', '#f0b450'], ['ب', '#ffd79a'], ['ت', '#ffffff'], ['ث', '#f0b450'], ['ج', '#ffd79a'], ['ق', '#ffffff']];
      return `<div class="dc dc-letters">${items.map(([t, c], i) => `<span class="float-letter fl${i + 1}" style="color:${c}">${t}</span>`).join('')}</div>`;
    },
    lettersDark: () => {
      const items = [['ا', '#1d4b5e'], ['ب', '#d4891a'], ['ت', '#2a7f8f'], ['ث', '#1d4b5e'], ['ج', '#d4891a'], ['ق', '#2a7f8f']];
      return `<div class="dc dc-letters">${items.map(([t, c], i) => `<span class="float-letter fl${i + 1}" style="color:${c}">${t}</span>`).join('')}</div>`;
    },
    geo: () => `<div class="dc dc-geo"><svg class="geo g1" viewBox="0 0 200 200">${star(100, 100, 98, 'none', 'stroke="#d4891a" stroke-width="2"')}${star(100, 100, 74, 'none', 'stroke="#d4891a" stroke-width="2"')}${star(100, 100, 50, 'none', 'stroke="#d4891a" stroke-width="2"')}</svg><svg class="geo g2" viewBox="0 0 200 200">${star(100, 100, 98, 'none', 'stroke="#1d4b5e" stroke-width="2"')}${star(100, 100, 70, 'none', 'stroke="#1d4b5e" stroke-width="2"')}</svg></div>`,
    rocket: () => `<div class="dc dc-rocket">${rocketSVG}</div>`,
    clouds: () => `<div class="dc dc-clouds"><span class="cloud c1">${cloudSVG}</span><span class="cloud c2">${cloudSVG}</span><span class="cloud c3">${cloudSVG}</span></div>`,
    bunting: () => {
      const letters = ['ا', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س'];
      const colors = ['#1d4b5e', '#d4891a', '#2a7f8f', '#0f2c38', '#2a7f8f', '#e0a82e'];
      return `<div class="dc dc-bunting"><svg viewBox="0 0 1200 90" preserveAspectRatio="none" class="bunting-rope"><path d="M0 10 Q600 60 1200 10" fill="none" stroke="#8a5a2b" stroke-width="2"/></svg>
        <div class="bunting-flags">${letters.map((l, i) => `<span class="flag" style="--c:${colors[i % 6]};--d:${(i % 5) * 0.2}s;--y:${Math.round(Math.sin((i + 0.5) / letters.length * Math.PI) * 40)}px">${l}</span>`).join('')}</div></div>`;
    },
    clouddivider: () => cloudDivider(),
    clouddividerCream: () => cloudDivider('#fbf6ea')
  };

  const addDecor = () => {
    document.querySelectorAll('[data-decor]').forEach((el) => {
      const html = el.dataset.decor.split(/\s+/).map((n) => (DECOR[n] ? DECOR[n]() : '')).join('');
      el.insertAdjacentHTML('afterbegin', html);
    });
    // হেলানো কার্ডের আইকন
    document.querySelectorAll('[data-line-icon]').forEach((el) => {
      el.innerHTML = LINE_ICON[el.dataset.lineIcon] || LINE_ICON.quran;
    });
  };

  /* ---------- মসজিদের দৃশ্য ---------- */
  const skyline = () => {
    const palm = `<svg viewBox="0 0 100 160"><path d="M50 160 Q46 110 52 60" stroke="#8a5a2b" stroke-width="8" fill="none"/><g fill="#2a7f8f"><path d="M52 60 Q20 40 2 56 Q26 46 52 62z"/><path d="M52 60 Q84 40 98 56 Q74 46 52 62z"/><path d="M52 60 Q30 20 8 22 Q34 30 52 62z"/><path d="M52 60 Q74 20 94 22 Q70 30 52 62z"/><path d="M52 60 Q52 26 46 8 Q60 30 52 62z"/></g><g fill="#a36d3a"><circle cx="46" cy="66" r="4"/><circle cx="56" cy="67" r="4"/><circle cx="51" cy="72" r="4"/></g></svg>`;
    return `
      <div class="lantern-row">${Array.from({ length: 7 }, () => `<span class="lantern">${lanternSVG}</span>`).join('')}</div>
      <span class="skyline__moon">${moonSVG}</span>
      <span class="skyline__palm p1">${palm}</span><span class="skyline__palm p2">${palm}</span>
      <svg class="skyline__svg" viewBox="0 0 1440 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="#d3e3e8">
          <rect x="140" y="90" width="16" height="140"/><path d="M136 90 h24 l-12 -34z"/>
          <path d="M220 230 V150 Q220 100 280 92 Q340 100 340 150 V230z"/>
          <rect x="1270" y="80" width="16" height="150"/><path d="M1266 80 h24 l-12 -34z"/>
          <path d="M1100 230 V160 Q1100 116 1150 110 Q1200 116 1200 160 V230z"/>
        </g>
        <g fill="#1d4b5e">
          <rect x="560" y="60" width="22" height="170"/><path d="M555 60 h32 l-16 -46z"/>
          <rect x="858" y="60" width="22" height="170"/><path d="M853 60 h32 l-16 -46z"/>
          <path d="M600 230 V140 h240 V230z"/>
          <path d="M620 140 Q620 50 720 36 Q820 50 820 140z"/>
          <path d="M720 36 v-26" stroke="#1d4b5e" stroke-width="4"/>
          <path d="M714 2 a8 8 0 1 0 10 12 a6 6 0 1 1 -10 -12z" fill="#d4891a"/>
          <path d="M440 230 V170 Q440 130 490 124 Q540 130 540 170 V230z"/>
          <path d="M900 230 V170 Q900 130 950 124 Q1000 130 1000 170 V230z"/>
        </g>
        <g fill="#f0b450" opacity=".9">
          <path d="M700 230 V196 Q720 176 740 196 V230z"/>
          <path d="M640 190 Q650 176 660 190 V212 H640z M780 190 Q790 176 800 190 V212 H780z"/>
        </g>
        <rect x="0" y="222" width="1440" height="10" fill="#0f2c38"/>
      </svg>`;
  };

  /* ---------- কোন পেজে আছি ---------- */
  const currentFile = () => {
    const f = location.pathname.split('/').pop();
    return f && f.includes('.') ? f : 'index.html';
  };

  /* ---------- পুরো লেআউট বানানো ---------- */
  const build = () => {
    const s = S();
    const set = window.SITE.settings || {};
    const here = currentFile();
    const fmt = Content.format;

    document.body.insertAdjacentHTML('afterbegin', clipDefs + `
      <div class="preloader" id="preloader">
        <div class="preloader__logo">
          <svg viewBox="0 0 100 100" class="preloader__star">${star(50, 50, 48, 'none', 'stroke="#f0b450" stroke-width="2"')}</svg>
          ${s.logo ? `<span class="preloader__img" style="background-image:url('${esc(s.logo)}')"></span>` : ''}
        </div>
        <p>${esc(s.loadingText)}</p>
      </div>`);

    // উপরের বার + মেনু
    const headerHTML = `
      <div class="topbar">
        <div class="container topbar__inner">
          <div class="topbar__info">
            <a href="tel:${esc(s.phoneLink)}">${ICON.phone} ${esc(s.phone)}</a>
            ${s.email ? `<a href="mailto:${esc(s.email)}">${ICON.mail} ${esc(s.email)}</a>` : ''}
            <span class="topbar__slogan">✦ ${esc(s.slogan)}</span>
          </div>
          ${socialLinks('social--small')}
        </div>
      </div>
      <header class="header" id="header">
        <div class="container header__inner">
          <a href="index.html" class="logo" aria-label="${esc(s.fullName)}">${logoMark()}
            <span class="logo__text"><b>${esc(s.nameTop)}</b><span>${esc(s.nameBottom)}</span></span></a>
          <nav class="nav" id="nav"><ul>
            ${s.menu.map((m) => `<li><a href="${esc(m.link)}" class="${m.link === here ? 'active' : ''}"><span class="nav__icon">✦</span>${esc(m.label)}</a></li>`).join('')}
          </ul></nav>
          <div class="header__actions">
            <button class="icon-btn" id="searchBtn" aria-label="খুঁজুন">${ICON.search}</button>
            <a href="${esc(s.admissionButton.link)}" class="btn btn--pink btn--sm header__cta"><span class="cta-dot"></span>${esc(s.admissionButton.label)}</a>
            <button class="burger" id="burger" aria-label="মেনু"><span></span><span></span><span></span></button>
          </div>
        </div>
        <div class="search-bar" id="searchBar"><div class="container"><input type="search" placeholder="${esc(s.searchPlaceholder)}" /></div></div>
      </header>`;
    const hHolder = document.querySelector('#site-header');
    if (hHolder) { hHolder.insertAdjacentHTML('afterend', headerHTML); hHolder.remove(); }

    // ফুটার (উপরে মেঘের আকার)
    const f = s.footer;
    const footerHTML = `
      <div class="footer-wrap">
        <div class="footer-clouds" aria-hidden="true"><svg viewBox="0 0 1440 320" preserveAspectRatio="xMidYMax slice">
          ${cloudLayer('#efe6cf', 'fc-back', 250, 60, 120, 4, [[300, 120], [1150, 130]])}
          ${cloudLayer('#0f2c38', 'fc-front', 318, 50, 110, 2, [[120, 130], [760, 120], [1360, 125]])}
        </svg></div>
        <footer class="footer">
          <span class="footer__sun">${sunSVG}</span>
          <span class="footer__cloud fc1">${cloudSVG}</span><span class="footer__cloud fc2">${cloudSVG}</span>
          ${DECOR.stars()}
          <div class="container footer__grid">
            <div class="footer__col footer__about">
              <a href="index.html" class="logo logo--light">${logoMark()}<span class="logo__text"><b>${esc(s.nameTop)}</b><span>${esc(s.nameBottom)}</span></span></a>
              <p>${fmt(f.about)}</p>
              ${socialLinks('social--round')}
            </div>
            <div class="footer__col"><h4>${esc(f.pagesTitle)}</h4><ul>${s.menu.map((m) => `<li><a href="${esc(m.link)}">${esc(m.label)}</a></li>`).join('')}</ul></div>
            <div class="footer__col"><h4>${esc(f.helpTitle)}</h4><ul>${f.helpLinks.map((m) => `<li><a href="${esc(m.link)}">${esc(m.label)}</a></li>`).join('')}</ul></div>
            <div class="footer__col"><h4>${esc(f.contactTitle)}</h4><ul class="footer__contact">
              <li>📍 ${esc(s.address)}</li>
              ${(s.contacts && s.contacts.length ? s.contacts : [{ name: '', phone: s.phone, link: s.phoneLink }]).map((c) => `<li>📞 <a href="tel:${esc(c.link)}">${esc(c.phone)}</a>${c.name ? `<small> – ${esc(c.name)}</small>` : ''}</li>`).join('')}
              ${s.email ? `<li>✉️ <a href="mailto:${esc(s.email)}">${esc(s.email)}</a></li>` : ''}
              ${s.hours ? `<li>🕘 ${esc(s.hours)}</li>` : ''}</ul></div>
          </div>
          <div class="container"><div class="footer__wave"></div></div>
          <div class="footer__bottom"><div class="container">
            <div class="footer__lanterns">${Array.from({ length: 5 }, () => `<span class="lantern">${lanternSVG}</span>`).join('')}</div>
            <p>${esc(f.copyright)}</p></div></div>
        </footer>
      </div>`;
    const fHolder = document.querySelector('#site-footer');
    if (fHolder) { fHolder.insertAdjacentHTML('afterend', footerHTML); fHolder.remove(); }

    // মসজিদের দৃশ্য
    document.querySelectorAll('[data-skyline]').forEach((el) => { el.innerHTML = skyline(); });

    // পপআপ, ফানুস বাটন, ভিডিও
    const p = s.popup;
    document.body.insertAdjacentHTML('beforeend', `
      ${set.showPopup ? `<div class="popup" id="popup" aria-hidden="true">
        <div class="popup__overlay" data-close-popup></div>
        <div class="popup__box">
          <span class="popup__lantern left">${lanternSVG}</span><span class="popup__lantern right">${lanternSVG}</span>
          <button class="popup__close" data-close-popup aria-label="বন্ধ করুন">&times;</button>
          <div class="popup__arabic">${esc(p.arabic)}</div>
          <h2>${fmt(p.title)}</h2><p>${fmt(p.text)}</p>
          <a href="${esc(p.link)}" class="btn btn--orange">${esc(p.button)}</a>
        </div>
      </div>` : ''}
      <button class="lantern-top" id="rocketTop" aria-label="উপরে যান">${lanternSVG}</button>
      <div class="video-modal" id="videoModal"><div class="video-modal__box">
        <button class="popup__close" id="videoClose" aria-label="বন্ধ করুন">&times;</button>
        <div class="video-modal__placeholder">🎬<p>content.js ফাইলে videoUrl এর জায়গায় YouTube লিংক বসান</p></div>
      </div></div>`);
  };

  // লেখা বসানোর পরে সাজসজ্জা যোগ করা হয় (render.js থেকে ডাকা হয়)
  return { build, decorate: addDecor, DECOR, cloudDivider, LINE_ICON };
})();
