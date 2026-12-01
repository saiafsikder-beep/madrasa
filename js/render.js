/* ================================================================
   কনটেন্ট ইঞ্জিন
   content.js (অথবা Google Sheet) থেকে লেখা নিয়ে পেজে বসিয়ে দেয়।
   সাধারণত এই ফাইল বদলানোর দরকার নেই।
   ================================================================

   HTML এ যেভাবে ব্যবহার হয়:
   data-text="home.hero.title"        → লেখা বসায় ( [ ] গোলাপি, { } কমলা )
   data-attr="placeholder:home.x"     → অ্যাট্রিবিউট বসায় (একাধিক হলে ; দিয়ে)
   data-img="home.about.image1" data-art="painting"
                                      → ছবি থাকলে ছবি, না থাকলে আঁকা ছবি
   data-list="classes" data-limit="3" → <template> কপি করে তালিকা বানায়
     তালিকার ভেতরে:
     data-f="title"        লেখা
     data-f-attr="href:link"
     data-f-img="image" data-f-art="art"   (data-f-art এ ফিল্ডের নাম বা "=নাম")
     data-f-var="c:color"  CSS ভ্যারিয়েবল
     data-f-class="size"   ক্লাস যোগ
     data-f-data="cat:category"
     data-f-list="points"  স্ট্রিং তালিকা থেকে <li>
*/

const Content = (() => {
  const escapeHTML = (s) => String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // [শব্দ] → গোলাপি, {শব্দ} → কমলা
  const format = (value) => escapeHTML(value ?? '')
    .replace(/\[([^\]]+)\]/g, '<span class="hl-pink">$1</span>')
    .replace(/\{([^}]+)\}/g, '<span class="hl-orange">$1</span>')
    .replace(/\n/g, '<br>');

  const get = (obj, path) => {
    if (path === '.' ) return obj;
    return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
  };

  const set = (obj, path, value) => {
    const keys = path.split('.');
    let o = obj;
    keys.forEach((k, i) => {
      const last = i === keys.length - 1;
      const nextIsIndex = !last && /^\d+$/.test(keys[i + 1]);
      if (last) { o[k] = value; return; }
      if (o[k] == null || typeof o[k] !== 'object') o[k] = nextIsIndex ? [] : {};
      o = o[k];
    });
  };

  // Google Drive এর শেয়ার লিংককে সরাসরি ছবির লিংকে বদলে দেয়
  const fixImageUrl = (src) => {
    if (!src) return src;
    const m = String(src).match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([\w-]+)/);
    return m ? `https://lh3.googleusercontent.com/d/${m[1]}=w800` : src;
  };
  const imgTag = (src, alt) => `<img src="${escapeHTML(fixImageUrl(src))}" alt="${escapeHTML(alt || '')}" loading="lazy">`;

  // একটা এলিমেন্টে ছবি বা আঁকা ছবি বসানো
  const fillImage = (el, src, artName, alt) => {
    if (src) el.innerHTML = imgTag(src, alt);
    else if (artName && window.ART && ART[artName]) el.innerHTML = ART[artName];
  };

  const applyAttr = (el, spec, source) => {
    spec.split(';').forEach((pair) => {
      const [attr, path] = pair.split(':').map((s) => s.trim());
      const v = get(source, path);
      if (attr && v != null) el.setAttribute(attr, v);
    });
  };

  // তালিকার একটা আইটেম পূরণ করা
  const fillItem = (root, item, index) => {
    const all = [root, ...root.querySelectorAll('*')];
    all.forEach((el) => {
      if (el.dataset.f) {
        const v = el.dataset.f === '.' ? item : get(item, el.dataset.f);
        el.innerHTML = format(v);
      }
      if (el.dataset.fAttr) applyAttr(el, el.dataset.fAttr, item);
      if (el.dataset.fVar) {
        el.dataset.fVar.split(';').forEach((pair) => {
          const [name, field] = pair.split(':');
          const v = get(item, field);
          if (v) el.style.setProperty('--' + name, v);
        });
      }
      if (el.dataset.fClass) {
        const v = get(item, el.dataset.fClass);
        if (v) el.classList.add(v);
      }
      if (el.dataset.fData) {
        el.dataset.fData.split(';').forEach((pair) => {
          const [name, field] = pair.split(':');
          el.dataset[name] = get(item, field) ?? '';
        });
      }
      if (el.dataset.fImg !== undefined) {
        const src = get(item, el.dataset.fImg);
        const artSpec = el.dataset.fArt || '';
        const art = artSpec.startsWith('=') ? artSpec.slice(1) : get(item, artSpec);
        if (src) el.innerHTML = imgTag(src, item.title || item.name);
        else if (art && window.ART && ART[art]) el.innerHTML = ART[art];
        else if (item.emoji && !src) el.innerHTML = `<span class="emoji-art">${item.emoji}</span>`;
      }
      if (el.dataset.fList) {
        const list = get(item, el.dataset.fList) || [];
        el.innerHTML = list.map((t) => `<li>${format(t)}</li>`).join('');
      }
      if (el.dataset.fIndex !== undefined) el.textContent = toBangla(index + 1);
    });
  };

  const toBangla = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

  // পুরো পেজ পূরণ করা
  const render = (scope = document, data = window.SITE) => {
    // তালিকা আগে (যাতে template এর ভেতরের data-text বাদ যায়)
    scope.querySelectorAll('[data-list]').forEach((wrap) => {
      const tpl = wrap.querySelector('template');
      if (!tpl) return;
      let list = get(data, wrap.dataset.list) || [];
      if (wrap.dataset.limit) list = list.slice(0, parseInt(wrap.dataset.limit, 10));
      wrap.querySelectorAll('[data-rendered]').forEach((n) => n.remove());
      list.forEach((item, i) => {
        const frag = tpl.content.cloneNode(true);
        [...frag.children].forEach((child) => {
          child.setAttribute('data-rendered', '');
          fillItem(child, item, i);
          // অ্যানিমেশনে একটু একটু দেরি
          if (child.classList.contains('reveal') && !child.dataset.delay) child.dataset.delay = String((i % 4) * 120);
        });
        wrap.appendChild(frag);
      });
    });

    scope.querySelectorAll('[data-text]').forEach((el) => {
      const v = get(data, el.dataset.text);
      if (v != null) el.innerHTML = format(v);
    });
    scope.querySelectorAll('[data-attr]').forEach((el) => applyAttr(el, el.dataset.attr, data));
    scope.querySelectorAll('[data-img]').forEach((el) => {
      fillImage(el, get(data, el.dataset.img), el.dataset.art, el.getAttribute('aria-label'));
    });
  };

  /* ---------- Google Sheet থেকে লেখা আনা ---------- */
  // শিটে দুইটা কলাম থাকবে: key এবং value
  const parseCSV = (text) => {
    const rows = [];
    let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
        else if (c === '"') q = false;
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell || row.length) { row.push(cell); rows.push(row); }
    return rows;
  };

  const fetchCSV = async (url) => {
    // ক্যাশ এড়াতে সময় যোগ করা হলো, যাতে শিট বদলালেই নতুন লেখা আসে
    const res = await fetch(url + (url.includes('?') ? '&' : '?') + 't=' + Date.now());
    if (!res.ok) throw new Error(res.status);
    return parseCSV(await res.text());
  };

  // শিট ১: key | value  (যেকোনো লেখা বদলানো)
  const loadContentSheet = async (url) => {
    try {
      const rows = await fetchCSV(url);
      rows.forEach(([key, value], i) => {
        if (!key || (i === 0 && key.trim().toLowerCase() === 'key')) return;
        key = key.trim();
        if (key.startsWith('#')) return;
        set(window.SITE, key, value ?? '');
      });
    } catch (e) {
      console.warn('Google Sheet লোড হয়নি, content.js এর লেখা দেখানো হচ্ছে।', e);
    }
  };

  // শিট ২: শিক্ষকদের তালিকা (প্রথম সারিতে কলামের নাম, প্রতি সারিতে একজন শিক্ষক)
  // কলামের নাম ইংরেজি বা বাংলা দুটোই চলবে
  const TEACHER_COLS = {
    name: ['name', 'নাম'], role: ['role', 'পদবি', 'পদ'], department: ['department', 'বিভাগ'],
    subjects: ['subjects', 'বিষয়'], classes: ['classes', 'ক্লাস'], qualification: ['qualification', 'যোগ্যতা', 'শিক্ষাগত যোগ্যতা'],
    experience: ['experience', 'অভিজ্ঞতা'], joined: ['joined', 'যোগদান'], about: ['about', 'পরিচিতি'],
    photo: ['photo', 'ছবি', 'ছবির লিংক'], phone: ['phone', 'ফোন', 'মোবাইল'], initial: ['initial', 'অক্ষর'],
    id: ['id', 'আইডি'], crop: ['crop', 'পোস্টার'], badges: ['badges', 'ব্যাজ'], institution: ['institution', 'প্রতিষ্ঠান'],
    education: ['education', 'শিক্ষা জীবন'], skills: ['skills', 'দক্ষতা'], languages: ['languages', 'ভাষা'],
    achievements: ['achievements', 'অর্জন'], quote: ['quote', 'বাণী'], message: ['message', 'বার্তা'],
    whatsapp: ['whatsapp', 'হোয়াটসঅ্যাপ'], email: ['email', 'ইমেইল'], facebook: ['facebook', 'ফেসবুক']
  };
  const LIST_COLS = ['subjects', 'classes', 'qualification', 'badges', 'education', 'skills', 'languages', 'achievements'];
  const loadTeachersSheet = async (url) => {
    try {
      const rows = (await fetchCSV(url)).filter((r) => r.some((c) => c.trim()));
      if (rows.length < 2) return;
      const header = rows[0].map((h) => h.trim().toLowerCase());
      const colIndex = {};
      Object.entries(TEACHER_COLS).forEach(([field, names]) => {
        const idx = header.findIndex((h) => names.some((n) => h.includes(n.toLowerCase())));
        if (idx > -1) colIndex[field] = idx;
      });
      const list = rows.slice(1).map((r) => {
        const t = {};
        Object.entries(colIndex).forEach(([field, idx]) => {
          const v = (r[idx] || '').trim();
          t[field] = LIST_COLS.includes(field) ? v.split(/[,،|\n]/).map((s) => s.trim()).filter(Boolean) : v;
        });
        if (!t.initial && t.name) t.initial = t.name.replace(/^(মাওলানা|হাফেজ|ক্বারী|মুফতি|মোঃ|মোছাঃ|ড\.)\s*/, '').trim().slice(0, 1);
        return t;
      }).filter((t) => t.name);
      if (list.length) window.SITE.teachers = list;
    } catch (e) {
      console.warn('শিক্ষকদের Google Sheet লোড হয়নি, content.js এর তালিকা দেখানো হচ্ছে।', e);
    }
  };

  const loadSheet = async () => {
    const s = window.SITE?.settings || {};
    const jobs = [];
    if (s.googleSheetCsvUrl) jobs.push(loadContentSheet(s.googleSheetCsvUrl));
    if (s.teachersSheetCsvUrl) jobs.push(loadTeachersSheet(s.teachersSheetCsvUrl));
    await Promise.all(jobs);
  };

  /* ---------- সব লেখা CSV আকারে ডাউনলোড (Google Sheet বানাতে) ---------- */
  // ব্রাউজারে সাইট খুলে ঠিকানার শেষে ?export=csv লিখে এন্টার চাপুন
  const flatten = (obj, prefix = '', out = []) => {
    if (Array.isArray(obj) || (obj && typeof obj === 'object')) {
      Object.keys(obj).forEach((k) => flatten(obj[k], prefix ? `${prefix}.${k}` : k, out));
    } else out.push([prefix, obj]);
    return out;
  };
  const exportCSV = () => {
    const rows = [['key', 'value'], ...flatten(window.SITE)];
    const csv = rows.map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(',')).join('\r\n');
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'website-content.csv';
    a.click();
  };

  return { render, format, get, loadSheet, exportCSV, toBangla, fillImage, imgTag, fixImageUrl, escapeHTML };
})();

/* ---------- সাইট চালু করা ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  await Content.loadSheet();
  const hasLayout = typeof Layout !== 'undefined';
  if (hasLayout) Layout.build();
  Content.render();
  if (hasLayout) Layout.decorate();
  const page = document.body.dataset.page;
  const title = page && Content.get(window.SITE, page + '.pageTitle');
  if (title) document.title = title;
  if (typeof Main !== 'undefined') Main.init();
  if (new URLSearchParams(location.search).get('export') === 'csv') Content.exportCSV();
});
