/* ================================================================
   সাইটের সব নড়াচড়া আর কাজ (অ্যানিমেশন, স্লাইডার, ফর্ম, শিক্ষক প্রোফাইল...)
   সাধারণত এই ফাইল বদলানোর দরকার নেই।
   ================================================================ */

const Main = (() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => Content.escapeHTML(s ?? '');
  const bn = (n) => Content.toBangla(n);

  /* ---------- লোডার ---------- */
  const preloader = () => {
    const hide = () => $('#preloader')?.classList.add('hide');
    if (location.search.includes('shot')) return hide();
    if (document.readyState === 'complete') setTimeout(hide, 300);
    else window.addEventListener('load', () => setTimeout(hide, 300));
    setTimeout(hide, 2500);
  };

  /* ---------- ভর্তির পপআপ (প্রতি সেশনে একবার) ---------- */
  const popup = () => {
    const el = $('#popup');
    if (!el) return;
    const close = () => el.classList.remove('show');
    if (!sessionStorage.getItem('popupSeen') && !location.search.includes('shot')) {
      setTimeout(() => { el.classList.add('show'); sessionStorage.setItem('popupSeen', '1'); }, 3000);
    }
    $$('[data-close-popup]').forEach((b) => b.addEventListener('click', close));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  };

  /* ---------- হেডার, মেনু, খোঁজার বার, উপরে যাওয়ার ফানুস ---------- */
  const header = () => {
    const h = $('#header'), top = $('#rocketTop');
    const onScroll = () => {
      h?.classList.toggle('scrolled', scrollY > 40);
      if (top && !top.classList.contains('launch')) top.classList.toggle('show', scrollY > 500);
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    const burger = $('#burger'), nav = $('#nav');
    burger?.addEventListener('click', () => { burger.classList.toggle('open'); nav.classList.toggle('open'); });
    $('#searchBtn')?.addEventListener('click', () => {
      const bar = $('#searchBar');
      bar.classList.toggle('open');
      if (bar.classList.contains('open')) bar.querySelector('input').focus();
    });
    // খোঁজা: পেজের লেখায় শব্দ খুঁজে সেখানে নিয়ে যায়
    $('#searchBar input')?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' || !e.target.value.trim()) return;
      const q = e.target.value.trim();
      const hit = $$('main h1, main h2, main h3, main p, main li').find((el) => el.textContent.includes(q));
      if (hit) { hit.scrollIntoView({ behavior: 'smooth', block: 'center' }); hit.style.background = '#fff3c4'; setTimeout(() => (hit.style.background = ''), 2500); }
    });
    top?.addEventListener('click', () => {
      top.classList.add('launch');
      scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => top.classList.remove('launch', 'show'), 1100);
    });
  };

  /* ---------- স্ক্রল করলে ভেসে ওঠা ---------- */
  let revealObs;
  const reveal = (scope = document) => {
    if (!revealObs) {
      revealObs = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          setTimeout(() => en.target.classList.add('visible'), parseInt(en.target.dataset.delay || 0, 10));
          revealObs.unobserve(en.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    }
    $$('.reveal:not(.visible)', scope).forEach((el) => revealObs.observe(el));
  };

  /* ---------- সংখ্যা গোনা (বাংলা অঙ্কে) ---------- */
  const counters = () => {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = parseInt(String(el.dataset.target || el.textContent).replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d)), 10) || 0;
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min((now - start) / 2000, 1);
          el.textContent = bn(Math.floor((1 - Math.pow(1 - p, 3)) * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.5 });
    $$('.counter').forEach((el) => obs.observe(el));
  };

  /* ---------- চলমান পট্টি ---------- */
  const marquee = () => {
    $$('.marquee__track').forEach((t) => { t.innerHTML += t.innerHTML; });
  };

  /* ---------- মতামতের স্লাইডার ---------- */
  const slider = () => {
    const s = $('#slider');
    if (!s) return;
    const track = $('.slider__track', s), slides = $$('.slide', track), dots = $('#sliderDots');
    if (!slides.length) return;
    let i = 0, timer;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      $$('button', dots).forEach((d, k) => d.classList.toggle('active', k === i));
    };
    const restart = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 5000); };
    slides.forEach((_, k) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', `স্লাইড ${bn(k + 1)}`);
      b.addEventListener('click', () => { go(k); restart(); });
      dots.appendChild(b);
    });
    let sx = 0;
    track.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) { go(i + (d < 0 ? 1 : -1)); restart(); } });
    go(0); restart();
  };

  /* ---------- ভিডিও ---------- */
  // ফেসবুক/YouTube এর লিংক বা পুরো <iframe> কোড থেকে ভিডিওর ঠিকানা বের করে
  const videoInfo = (input = window.SITE.settings.videoUrl) => {
    let raw = String(input || '').trim();
    const srcMatch = raw.match(/src=["']([^"']+)["']/i);
    if (srcMatch) raw = srcMatch[1];
    raw = raw.replace(/&amp;/g, '&');
    if (!raw) return null;
    const fb = /facebook\.com/i.test(raw);
    let src = raw;
    if (fb && !/plugins\/video\.php/i.test(raw)) src = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(raw)}&show_text=false`;
    const yt = raw.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{6,})/i);
    if (yt) src = `https://www.youtube.com/embed/${yt[1]}`;
    if (yt) src = `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&modestbranding=1&playsinline=1`;
    // সাইটে রাখা ভিডিও ফাইল (যেমন videos/madrasa.mp4) – কোনো ব্রাউজারে আটকায় না
    const file = !fb && !yt && /\.(mp4|webm|ogg|mov)(\?|$)/i.test(raw);
    const vertical = (fb && /reel|height=476|width=476/i.test(raw)) || (yt && /shorts\//i.test(raw));
    return { src, fb, file, vertical, ytId: yt ? yt[1] : '' };
  };
  const withAutoplay = (v) => (v.file ? v.src : v.src + (v.src.includes('?') ? '&' : '?') + (v.fb ? 'autoplay=true' : 'autoplay=1'));
  const mediaTag = (v, autoplay = false) => (v.file
    ? `<video src="${esc(v.src)}" controls playsinline preload="metadata" ${autoplay ? 'autoplay' : ''}></video>`
    : `<iframe src="${esc(autoplay ? withAutoplay(v) : v.src)}" scrolling="no" frameborder="0" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen" allowfullscreen></iframe>`);

  const video = () => {
    const m = $('#videoModal'), v = videoInfo();
    // হোম পেজের ভিডিও সেকশন
    $$('[data-video-embed]').forEach((box) => {
      if (!v) { box.closest('section')?.remove(); return; }
      box.classList.toggle('is-vertical', v.vertical);
      box.innerHTML = mediaTag(v);
    });
    // যেকোনো ভিডিও বড় করে চালানো
    const openVideo = (vid) => {
      $$('iframe, video', m).forEach((x) => x.remove());
      if (vid) {
        $('.video-modal__placeholder', m)?.remove();
        $('.video-modal__box', m).classList.toggle('is-vertical', vid.vertical);
        $('.video-modal__box', m).insertAdjacentHTML('beforeend', mediaTag(vid, true));
      }
      m.classList.add('show');
    };
    $$('[data-video]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); openVideo(v); }));

    // ভিডিও গ্যালারি (content.js এর videos তালিকা)
    const list = (window.SITE.videos || []).map((x) => ({ ...x, info: videoInfo(x.url) })).filter((x) => x.info);
    const fbIcon = '<svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/></svg>';
    const ytIcon = '<svg viewBox="0 0 24 24"><path d="M23 7.2c-.3-1-1-1.8-2-2C19.2 4.8 12 4.8 12 4.8s-7.2 0-9 .4c-1 .2-1.7 1-2 2C.6 9 .6 12 .6 12s0 3 .4 4.8c.3 1 1 1.8 2 2 1.8.4 9 .4 9 .4s7.2 0 9-.4c1-.2 1.7-1 2-2 .4-1.8.4-4.8.4-4.8s0-3-.4-4.8zM9.7 15.1V8.9l6 3.1-6 3.1z"/></svg>';
    const playLabel = window.SITE.galleryPage?.playLabel || 'ভিডিও দেখুন';
    $$('[data-video-list]').forEach((wrap) => {
      const limit = parseInt(wrap.dataset.limit || 0, 10);
      const items = limit ? list.slice(0, limit) : list;
      if (!items.length) { wrap.closest('section')?.remove(); return; }
      wrap.innerHTML = items.map((x, i) => `
        <button type="button" class="v-card reveal" data-anim="up" data-delay="${(i % 3) * 120}" data-vindex="${list.indexOf(x)}">
          <span class="v-card__thumb ${x.info.ytId ? '' : 'v-card__thumb--fb'}" ${x.info.ytId ? `style="background-image:url('https://img.youtube.com/vi/${esc(x.info.ytId)}/hqdefault.jpg')"` : ''}>
            <span class="v-card__src">${x.info.fb ? fbIcon : ytIcon}</span>
            <span class="v-card__play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>
          </span>
          <span class="v-card__body"><b>${esc(x.title || '')}</b><small>▶ ${esc(playLabel)}</small></span>
        </button>`).join('');
      reveal(wrap);
      wrap.addEventListener('click', (e) => {
        const c = e.target.closest('.v-card');
        if (c) openVideo(list[parseInt(c.dataset.vindex, 10)].info);
      });
    });
    const close = () => { m.classList.remove('show'); $$('iframe, video', m).forEach((x) => x.remove()); };
    $('#videoClose')?.addEventListener('click', close);
    m?.addEventListener('click', (e) => { if (e.target === m) close(); });
  };

  /* ---------- প্রশ্ন-উত্তর ---------- */
  const accordion = () => {
    $$('.faq-item__q').forEach((q) => q.addEventListener('click', () => {
      const item = q.parentElement, a = q.nextElementSibling, open = item.classList.contains('open');
      $$('.faq-item.open').forEach((o) => { o.classList.remove('open'); o.querySelector('.faq-item__a').style.maxHeight = null; });
      if (!open) { item.classList.add('open'); a.style.maxHeight = a.scrollHeight + 'px'; }
    }));
    const first = $('.faq-item__q');
    if (first) first.click();
  };

  /* ---------- গ্যালারি: ছাঁকনি আর বড় করে দেখা ---------- */
  const gallery = () => {
    const grid = $('.gallery-grid');
    if (!grid) return;
    $$('.filter-btn').forEach((b, k) => {
      if (k === 0) b.classList.add('active');
      b.addEventListener('click', () => {
        $$('.filter-btn').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        const f = b.dataset.filter;
        $$('.g-item', grid).forEach((it) => {
          const show = f === 'all' || it.dataset.cat === f;
          it.classList.toggle('hidden', !show);
          if (show) { it.style.animation = 'none'; void it.offsetWidth; it.style.animation = ''; }
        });
      });
    });
    document.body.insertAdjacentHTML('beforeend', `<div class="lightbox" id="lightbox">
      <button class="popup__close" aria-label="বন্ধ করুন">&times;</button>
      <button class="lightbox__nav lightbox__prev" aria-label="আগের">‹</button>
      <div class="lightbox__box"><div class="lightbox__art"></div><div class="lightbox__caption"></div></div>
      <button class="lightbox__nav lightbox__next" aria-label="পরের">›</button></div>`);
    const lb = $('#lightbox');
    let idx = 0;
    const visible = () => $$('.g-item:not(.hidden)', grid);
    const show = (n) => {
      const items = visible();
      idx = (n + items.length) % items.length;
      const it = items[idx];
      $('.lightbox__art', lb).style.background = getComputedStyle($('.g-item__art', it)).backgroundColor;
      $('.lightbox__art', lb).innerHTML = $('.g-item__art', it).innerHTML;
      $('.lightbox__caption', lb).textContent = $('h4', it).textContent;
      lb.classList.add('show');
    };
    grid.addEventListener('click', (e) => { const it = e.target.closest('.g-item'); if (it) show(visible().indexOf(it)); });
    $('.lightbox__prev', lb).addEventListener('click', () => show(idx - 1));
    $('.lightbox__next', lb).addEventListener('click', () => show(idx + 1));
    $('.popup__close', lb).addEventListener('click', () => lb.classList.remove('show'));
    lb.addEventListener('click', (e) => { if (e.target === lb) lb.classList.remove('show'); });
    document.addEventListener('keydown', (e) => {
      if (!lb.classList.contains('show')) return;
      if (e.key === 'Escape') lb.classList.remove('show');
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  };

  /* ================================================================
     শিক্ষকমণ্ডলী: কার্ড + বিভাগ ছাঁকনি + অ্যানিমেটেড প্রোফাইল
     ================================================================ */
  // ছবি না পেলে পরের ধরন (.jpg → .jpeg → .png → .webp) চেষ্টা করে, শেষে নামের অক্ষর দেখায়
  const EXTS = ['.jpg', '.jpeg', '.png', '.webp'];
  window.photoFallback = (img) => {
    const tries = (img.dataset.tries || '').split('|').filter(Boolean);
    if (tries.length) { img.dataset.tries = tries.slice(1).join('|'); img.src = tries[0]; return; }
    const box = img.closest('.photo-box');
    if (box) box.outerHTML = window.initialBadge(img.dataset.initial || '');
  };
  const teacherPhoto = (t) => {
    const initial = t.initial || (t.name || '').slice(0, 1);
    if (!t.photo) return window.initialBadge(initial);
    const src = Content.fixImageUrl(t.photo);
    const hasExt = /\.(jpe?g|png|webp|gif)(\?|$)/i.test(src) || /^https?:/.test(src);
    const first = hasExt ? src : src + EXTS[0];
    const tries = hasExt ? [] : EXTS.slice(1).map((e) => src + e);
    return `<span class="photo-box ${t.crop === 'poster' ? 'photo-poster' : ''}"><img src="${esc(first)}" alt="${esc(t.name)}" loading="lazy" data-initial="${esc(initial)}" data-tries="${esc(tries.join('|'))}" onerror="photoFallback(this)"></span>`;
  };
  const chips = (list, cls = '') => (list || []).map((x, k) => `<span class="chip ${cls}" style="animation-delay:${0.3 + k * 0.08}s">${esc(x)}</span>`).join('');

  const teachers = () => {
    const list = window.SITE.teachers || [];
    const L = window.SITE.teachersPage || {};
    $$('[data-teachers]').forEach((wrap) => {
      const limit = parseInt(wrap.dataset.limit || 0, 10);
      const exclude = wrap.dataset.exclude;
      const plain = wrap.hasAttribute('data-plain');
      let items = exclude ? list.filter((t) => t.id !== exclude) : list;
      items = limit ? items.slice(0, limit) : items;
      const view = esc(L.viewProfile || 'প্রোফাইল দেখুন');
      const qual = (t) => (t.qualification || []).join(', ');
      // প্রথম জন বড় কার্ডে (প্রধান), বাকিরা সাধারণ কার্ডে
      wrap.innerHTML = items.map((t, i) => (i === 0 && !plain ? `
        <article class="t-card t-feature reveal" data-anim="up" data-index="${list.indexOf(t)}" data-dept="${esc(t.department)}" tabindex="0">
          <div class="t-feature__photo">${teacherPhoto(t)}</div>
          <div class="t-feature__body">
            <div class="chips"><span class="chip chip--dark">${esc(t.role)}</span>${t.department ? `<span class="chip chip--gold">${esc(t.department)}</span>` : ''}</div>
            <h3>${esc(t.name)}</h3>
            <span class="t-feature__role">${esc(t.role)}</span>
            ${qual(t) ? `<p class="t-feature__qual">🎓 <span>${esc(qual(t))}</span></p>` : ''}
            <div class="t-feature__foot">
              <span>${t.phone ? `📞 <b>${esc(t.phone)}</b>` : `<b>${esc(t.department || '')}</b>`}</span>
              <span class="btn btn--pink btn--sm">${view} →</span>
            </div>
          </div>
        </article>` : `
        <article class="t-card reveal" data-anim="up" data-delay="${(i % 3) * 120}" data-index="${list.indexOf(t)}" data-dept="${esc(t.department)}" tabindex="0">
          <div class="t-card__top">
            <div class="t-card__thumb">${teacherPhoto(t)}</div>
            <div>
              ${t.department ? `<span class="chip chip--gold">${esc(t.department)}</span>` : ''}
              <h3>${esc(t.name)}</h3>
              <span class="t-card__role">${esc(t.role)}</span>
            </div>
          </div>
          ${qual(t) ? `<p class="t-card__qual">🎓 ${esc(qual(t))}</p>` : ''}
          <div class="t-card__foot"><span>${t.phone ? `📞 ${esc(t.phone)}` : ''}</span><span class="go">${view} →</span></div>
        </article>`)).join('');
    });

    // বিভাগ অনুযায়ী ছাঁকনি
    const fwrap = $('[data-teacher-filters]');
    if (fwrap) {
      const depts = [...new Set(list.map((t) => t.department).filter(Boolean))];
      fwrap.innerHTML = [`<button class="filter-btn active" data-dept="all">${esc(L.allLabel || 'সব')}</button>`, ...depts.map((d) => `<button class="filter-btn" data-dept="${esc(d)}">${esc(d)}</button>`)].join('');
      fwrap.addEventListener('click', (e) => {
        const b = e.target.closest('.filter-btn');
        if (!b) return;
        $$('.filter-btn', fwrap).forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        $$('.t-card').forEach((c) => {
          const show = b.dataset.dept === 'all' || c.dataset.dept === b.dataset.dept;
          c.style.display = show ? '' : 'none';
          if (show) { c.classList.remove('visible'); void c.offsetWidth; c.classList.add('visible'); }
        });
      });
    }

    if (!$('.t-card')) return;

    // প্রোফাইল মডাল
    document.body.insertAdjacentHTML('beforeend', '<div class="profile-modal" id="profileModal"><div class="profile" role="dialog" aria-modal="true"></div></div>');
    const modal = $('#profileModal'), box = $('.profile', modal);
    const lab = L.labels || {};
    let cur = 0;
    const open = (i) => {
      cur = (i + list.length) % list.length;
      const t = list[cur];
      const rows = [
        ['department', t.department && `<span class="chip chip--gold">${esc(t.department)}</span>`],
        ['subjects', t.subjects?.length && chips(t.subjects)],
        ['classes', t.classes?.length && chips(t.classes, 'chip--gold')],
        ['qualification', t.qualification?.length && `<ul class="qual">${t.qualification.map((q) => `<li>${esc(q)}</li>`).join('')}</ul>`],
        ['about', t.about && `<p>${esc(t.about)}</p>`],
        ['phone', t.phone && `<p><a href="tel:${esc(t.phone)}" class="link-more">📞 ${esc(t.phone)}</a></p>`]
      ].filter((r) => r[1]);
      box.innerHTML = `
        <div class="profile__nav">
          <button type="button" data-p="prev" aria-label="আগের">‹</button>
          <button type="button" data-p="next" aria-label="পরের">›</button>
          <button type="button" data-p="close" aria-label="বন্ধ করুন">&times;</button>
        </div>
        <div class="profile__side">
          <div class="profile__photo">${teacherPhoto(t)}</div>
          <h3>${esc(t.name)}</h3>
          <div class="profile__role">${esc(t.role)}</div>
          <div class="profile__exp">
            ${t.experience ? `<div><b>${esc(t.experience)}</b><small>${esc(lab.experience || 'অভিজ্ঞতা')}</small></div>` : ''}
            ${t.joined ? `<div><b>${esc(t.joined)}</b><small>${esc(lab.joined || 'যোগদান')}</small></div>` : ''}
          </div>
        </div>
        <div class="profile__main">
          ${rows.map(([k, html], n) => `<div class="profile__row" style="animation-delay:${0.15 + n * 0.1}s"><h4>${esc(lab[k] || k)}</h4>${html}</div>`).join('')}
        </div>`;
      // অ্যানিমেশন আবার চালানো
      modal.classList.remove('show'); void modal.offsetWidth; modal.classList.add('show');
      document.body.style.overflow = 'hidden';
    };
    const close = () => { modal.classList.remove('show'); document.body.style.overflow = ''; };
    document.addEventListener('click', (e) => {
      // কার্ডে ক্লিক করলে শিক্ষকের আলাদা প্রোফাইল পেজ খোলে
      const card = e.target.closest('.t-card');
      if (card) { const t = list[parseInt(card.dataset.index, 10)]; location.href = 'teacher.html?t=' + encodeURIComponent(t.id || card.dataset.index); return; }
      const b = e.target.closest('[data-p]');
      if (b) { if (b.dataset.p === 'close') close(); else open(cur + (b.dataset.p === 'next' ? 1 : -1)); }
    });
    $$('.t-card').forEach((c) => c.addEventListener('keydown', (e) => { if (e.key === 'Enter') c.click(); }));
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
    // সরাসরি লিংক: teachers.html#t-1 খুললে প্রথম শিক্ষকের প্রোফাইল খুলবে
    const m = location.hash.match(/^#t-(\d+)$/);
    if (m && list[m[1] - 1]) setTimeout(() => open(m[1] - 1), 400);
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('show')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') open(cur + 1);
      if (e.key === 'ArrowLeft') open(cur - 1);
    });
  };

  /* ---------- যোগাযোগ ফর্ম ---------- */
  const contactForm = () => {
    const form = $('#contactForm');
    if (!form) return;
    const F = window.SITE.contactPage.form;
    const msg = $('.form-msg', form);
    $$('select[data-options]', form).forEach((sel) => {
      const opts = Content.get(window.SITE, sel.dataset.options) || [];
      sel.innerHTML = opts.map((o) => `<option>${esc(o)}</option>`).join('');
    });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let ok = true;
      $$('.field', form).forEach((f) => {
        const input = $('input, textarea, select', f);
        let err = '';
        if (input.required && !input.value.trim()) err = F.required;
        else if (input.type === 'email' && input.value && !/^\S+@\S+\.\S+$/.test(input.value)) err = F.invalidEmail;
        f.classList.toggle('error', !!err);
        const small = $('small', f);
        if (small) small.textContent = err;
        if (err) ok = false;
      });
      if (!ok) return;
      const btn = $('button[type="submit"]', form);
      btn.disabled = true;
      msg.className = 'form-msg';
      const data = new FormData(form);
      data.append('time', new Date().toLocaleString('bn-BD'));
      const val = (k) => (data.get(k) || '').toString().trim();

      // ১. WhatsApp: তথ্যগুলো লেখা অবস্থায় মাদরাসার নম্বরে WhatsApp খোলে
      //    (ক্লিকের সাথে সাথেই খুলতে হয়, নইলে ব্রাউজার আটকে দেয়)
      const wa = String(F.whatsappNumber || '').replace(/\D/g, '');
      if (wa) {
        const text = [
          F.whatsappTitle || 'ওয়েবসাইট থেকে নতুন বার্তা',
          `${F.nameLabel}: ${val('name')}`,
          `${F.phoneLabel}: ${val('phone')}`,
          val('email') ? `${F.emailLabel}: ${val('email')}` : '',
          `${F.classLabel}: ${val('department')}`,
          `${F.messageLabel}: ${val('message')}`
        ].filter(Boolean).join('\n');
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(text)}`, '_blank');
      }

      // ২. Google Sheet / ইমেইল (দেওয়া থাকলে) পেছনে পাঠানো হয়
      let saved = false;
      try {
        const jobs = [];
        if (F.googleSheetUrl) jobs.push(fetch(F.googleSheetUrl, { method: 'POST', mode: 'no-cors', body: data }));
        if (F.formspreeUrl) jobs.push(fetch(F.formspreeUrl, { method: 'POST', body: data, headers: { Accept: 'application/json' } }).then((r) => { if (!r.ok) throw new Error(); }));
        if (jobs.length) { await Promise.all(jobs); saved = true; }
        if (!wa && !jobs.length) throw new Error('no target');
        msg.textContent = wa ? F.success : (saved ? F.successSaved || F.success : F.success);
        msg.className = 'form-msg ok';
        form.reset();
      } catch {
        if (wa) { msg.textContent = F.success; msg.className = 'form-msg ok'; form.reset(); }
        else { msg.textContent = F.error; msg.className = 'form-msg err'; }
      }
      btn.disabled = false;
    });
  };

  /* ---------- নামাজের সময় (প্রতিদিন ইন্টারনেট থেকে নিজে আনে) ---------- */
  // হিসাব পদ্ধতি: University of Islamic Sciences, Karachi (বাংলাদেশে প্রচলিত), আসর হানাফি
  const prayerTimes = async () => {
    const cards = $$('.prayer-time');
    const set = window.SITE.settings || {};
    if (!cards.length) return;
    const to12 = (hhmm) => {
      let [h, m] = hhmm.split(':').map(Number);
      h = h % 12 || 12;
      return bn(`${h}:${String(m).padStart(2, '0')}`);
    };
    const markNext = (list) => {
      const now = new Date(), mins = now.getHours() * 60 + now.getMinutes();
      const idx = list.findIndex((t) => t && t > mins);
      cards.forEach((c, i) => c.classList.toggle('next', i === (idx === -1 ? 0 : idx)));
    };
    if (!set.autoPrayerTimes) return;
    try {
      const d = new Date();
      const date = `${String(d.getDate()).padStart(2, '0')}-${String(d.getMonth() + 1).padStart(2, '0')}-${d.getFullYear()}`;
      const lat = set.prayerLatitude || 25.42, lng = set.prayerLongitude || 89.78;
      const url = `https://api.aladhan.com/v1/timings/${date}?latitude=${lat}&longitude=${lng}&method=1&school=1&timezonestring=Asia/Dhaka`;
      const res = await fetch(url);
      const json = await res.json();
      const t = json?.data?.timings;
      if (!t) return;
      const keys = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
      const minutes = [];
      keys.forEach((k, i) => {
        const v = (t[k] || '').slice(0, 5);
        if (!v || !cards[i]) return;
        $('b', cards[i]).textContent = to12(v);
        const [h, m] = v.split(':').map(Number);
        minutes[i] = h * 60 + m;
      });
      markNext(minutes);
    } catch (e) {
      console.warn('নামাজের সময় আনা যায়নি, content.js এর সময় দেখানো হচ্ছে।', e);
    }
  };

  /* ---------- হিরোর আরবি হরফ মাউসের সাথে নড়ে ---------- */
  const parallax = () => {
    const hero = $('.hero');
    if (!hero || matchMedia('(pointer: coarse)').matches) return;
    hero.addEventListener('mousemove', (e) => {
      const x = (e.clientX / innerWidth - 0.5), y = (e.clientY / innerHeight - 0.5);
      $$('.float-letter', hero).forEach((el, i) => { el.style.translate = `${x * (i % 3 + 1) * 18}px ${y * (i % 3 + 1) * 18}px`; });
    });
  };

  /* ---------- ক্লিক করলে সোনালি তারা ---------- */
  const sparks = () => {
    document.addEventListener('click', (e) => {
      if (e.target.closest('input, textarea, select')) return;
      for (let k = 0; k < 6; k++) {
        const s = document.createElement('span');
        s.className = 'spark';
        s.textContent = '✦';
        const a = (Math.PI * 2 * k) / 6;
        s.style.left = e.clientX - 8 + 'px';
        s.style.top = e.clientY - 8 + 'px';
        s.style.setProperty('--x', Math.cos(a) * 46 + 'px');
        s.style.setProperty('--y', Math.sin(a) * 46 + 'px');
        document.body.appendChild(s);
        setTimeout(() => s.remove(), 800);
      }
    });
  };

  /* ================================================================
     শিক্ষকের আলাদা প্রোফাইল পেজ (teacher.html?t=id)
     ================================================================ */
  const teacherProfile = () => {
    const root = $('#teacher-profile');
    if (!root) return;
    const list = window.SITE.teachers || [];
    const L = window.SITE.teachersPage || {};
    const P = L.profile || {};
    const key = new URLSearchParams(location.search).get('t') || '';
    let idx = list.findIndex((t) => t.id === key);
    if (idx < 0 && /^\d+$/.test(key)) idx = parseInt(key, 10);
    if (idx < 0 || !list[idx]) idx = 0;
    const t = list[idx];
    if (!t) return;
    document.title = `${t.name} – ${window.SITE.site.fullName}`;
    const arr = (x) => (Array.isArray(x) ? x.filter(Boolean) : (x ? [x] : []));
    const chips = (x, cls = '') => arr(x).map((c) => `<span class="chip ${cls}">${esc(c)}</span>`).join('');
    const card = (title, icon, body, n) => (body ? `<div class="tp-box reveal" data-anim="up" data-delay="${n * 80}"><h3><span class="tp-box__icon">${icon}</span>${esc(title)}</h3>${body}</div>` : '');
    let n = 0;
    const edu = arr(t.education).map((e) => (typeof e === 'string' ? { degree: e } : e)).filter((e) => e.degree || e.institution);
    const prev = list[(idx - 1 + list.length) % list.length], next = list[(idx + 1) % list.length];
    const wa = String(t.whatsapp || '').replace(/\D/g, '');
    const facts = [[P.experience || 'অভিজ্ঞতা', t.experience], [P.joined || 'যোগদান', t.joined], [P.department || 'বিভাগ', t.department]].filter((f) => f[1]);

    root.innerHTML = `
      <div class="tp">
        <aside class="tp-card reveal" data-anim="up">
          <div class="tp-card__photo">${teacherPhoto(t)}</div>
          <div class="tp-card__body">
            ${arr(t.badges).length ? `<div class="chips">${chips(t.badges, 'chip--dark')}</div>` : ''}
            <h1>${esc(t.name)}</h1>
            <div class="tp-card__role">${esc(t.role)}</div>
            ${t.institution ? `<div class="tp-card__inst">🏛️ ${esc(t.institution)}</div>` : ''}
            ${facts.length ? `<div class="tp-facts">${facts.map((f) => `<div><small>${esc(f[0])}</small><b>${esc(f[1])}</b></div>`).join('')}</div>` : ''}
            <div class="tp-contact">
              ${t.phone ? `<a class="btn btn--pink" href="tel:${esc(String(t.phone).replace(/[^\d+০-৯]/g, '').replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d)))}">📞 ${esc(t.phone)}</a>` : ''}
              ${wa ? `<a class="btn btn--orange" href="https://wa.me/${wa}" target="_blank" rel="noopener">WhatsApp</a>` : ''}
              ${t.email ? `<a class="btn btn--light" href="mailto:${esc(t.email)}">✉️ ইমেইল</a>` : ''}
              ${t.facebook ? `<a class="btn btn--light" href="${esc(t.facebook)}" target="_blank" rel="noopener">Facebook</a>` : ''}
              ${!t.phone && !wa && !t.email && !t.facebook ? `<a class="btn btn--light" href="contact.html">${esc(P.contactOffice || 'অফিসে যোগাযোগ করুন')}</a>` : ''}
            </div>
          </div>
        </aside>
        <div class="tp-main">
          ${t.quote ? `<blockquote class="tp-quote reveal" data-anim="up">“${esc(t.quote)}”</blockquote>` : ''}
          ${card(P.about || 'পরিচিতি', '👤', t.about ? `<p>${esc(t.about)}</p>` : '', n++)}
          ${card(P.qualification || 'শিক্ষাগত যোগ্যতা', '🎓', arr(t.qualification).length ? `<ul class="tp-list">${arr(t.qualification).map((q) => `<li>${esc(q)}</li>`).join('')}</ul>` : '', n++)}
          ${card(P.education || 'শিক্ষা জীবন', '📜', edu.length ? `<ul class="tp-timeline">${edu.map((e) => `<li><b>${esc(e.degree || '')}</b>${e.institution ? `<span>${esc(e.institution)}</span>` : ''}${e.year ? `<em>${esc(e.year)}</em>` : ''}</li>`).join('')}</ul>` : '', n++)}
          ${card(P.subjects || 'যেসব বিষয় পড়ান', '📖', arr(t.subjects).length ? `<div class="chips">${chips(t.subjects)}</div>` : '', n++)}
          ${card(P.classes || 'যেসব ক্লাসে পড়ান', '🏫', arr(t.classes).length ? `<div class="chips">${chips(t.classes, 'chip--gold')}</div>` : '', n++)}
          ${card(P.skills || 'বিশেষ দক্ষতা', '⭐', arr(t.skills).length ? `<div class="chips">${chips(t.skills)}</div>` : '', n++)}
          ${card(P.languages || 'ভাষা', '🌐', arr(t.languages).length ? `<div class="chips">${chips(t.languages, 'chip--gold')}</div>` : '', n++)}
          ${card(P.achievements || 'অর্জন ও সম্মাননা', '🏆', arr(t.achievements).length ? `<ul class="tp-list tp-list--award">${arr(t.achievements).map((q) => `<li>${esc(q)}</li>`).join('')}</ul>` : '', n++)}
          ${card(P.message || 'অভিভাবকদের উদ্দেশে বার্তা', '💬', t.message ? `<p>${esc(t.message).replace(/\n/g, '<br>')}</p>` : '', n++)}
          <div class="tp-nav reveal" data-anim="up">
            <a href="teacher.html?t=${encodeURIComponent(prev.id || '')}"><small>← ${esc(P.prev || 'আগের শিক্ষক')}</small><b>${esc(prev.name)}</b></a>
            <a href="teacher.html?t=${encodeURIComponent(next.id || '')}" class="next"><small>${esc(P.next || 'পরের শিক্ষক')} →</small><b>${esc(next.name)}</b></a>
          </div>
        </div>
      </div>`;
    $$('[data-teacher-name]').forEach((el) => { el.textContent = t.name; });
    $$('[data-teachers][data-exclude-current]').forEach((w) => { w.dataset.exclude = t.id || ''; });
  };

  const init = () => {
    preloader(); popup(); header(); marquee(); teacherProfile(); teachers();
    reveal(); counters(); slider(); video(); accordion(); gallery(); contactForm(); prayerTimes(); parallax(); sparks();
  };

  return { init };
})();
