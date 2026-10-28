// Kisha Jeta Triumfale concept site generator.
//
// Builds 21 static pages: 7 pages x 3 versions.
//   site/        Tosk (standard Albanian), lang="sq"   - the default
//   site/geg/    Gheg,                     lang="sq-x-geg"
//   site/en/     English,                  lang="en"
//
// How to run (from the repo root, Node 18 or newer, no packages needed):
//   node tools/build-site.js            -> writes into site/
//   node tools/build-site.js <outDir>   -> writes somewhere else (for a test build)
//
// Where things live:
//   tools/strings/languages.json   the three versions, their folders and switcher labels,
//                                  and the "showConceptRibbon" switch (true = "Propozim dizajni" strip on every page;
//                                  set false to build without it; the checks read the same flag)
//   tools/strings/sq.json          Tosk text      (keys follow design/copy-deck.md)
//   tools/strings/sq-x-geg.json    Gheg text      (copy deck section 19.3)
//   tools/strings/en.json          English text
// Copy edits go in the JSON files only; then re-run this script.
// The build is all-or-nothing on purpose: every page is rendered in memory first. If any Tosk or
// English key is missing, ALL missing keys are listed, the exit code is 1 and no file is written.
// Gheg keys not supplied yet show as "[AL needed: key]" and are listed at the end (not fatal).
// site/assets/ (style.css, site.js, img/) is hand-maintained and is not written by this script.
//
// Checks (run after a build):
//   node tools/checks/linkcheck.js
//   node --experimental-websocket tools/checks/cdp-check.js   (Node 20; Node 22+ needs no flag)
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '..');
const OUT = path.resolve(process.argv[2] || path.join(REPO, 'site'));
const STR = path.join(__dirname, 'strings');

const FB = 'https://www.facebook.com/profile.php?id=100082502967281';
// General map search for the town only (no pin, no embed, no script). Copy deck 18.4.4.
const MAPS = 'https://www.google.com/maps/search/?api=1&amp;query=Sarand%C3%AB%2C%20Albania';
const FONTS = 'https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=Source+Sans+3:wght@400;600&family=Cormorant+Garamond:ital,wght@1,500&display=swap';

// ---------- Strings: one JSON file per version (keys starting with "_" are notes) ----------
const CONFIG = JSON.parse(fs.readFileSync(path.join(STR, 'languages.json'), 'utf8'));
const VERSIONS = CONFIG.versions;
const SHOW_RIBBON = CONFIG.showConceptRibbon !== false;   // concept ribbon switch (default on)
const STRINGS = {};
for (const v of VERSIONS) STRINGS[v.code] = JSON.parse(fs.readFileSync(path.join(STR, v.strings), 'utf8'));
const TOSK = VERSIONS[0];

// ---------- Photos (copies in site/assets/img; originals in design/ untouched). ----------
// Alt text and captions are strings photoN.alt / photoN.caption (copy deck 18.6 numbering, 19.3.13).
// gifts is always shown cropped (man out of frame), so photo6.alt is the cropped alt text (18.6.6.c).
const IMG = {
  bay: { n: 1, file: 'sarande-bay.jpg', w: 1280, h: 1280 },
  beach: { n: 2, file: 'beach-group.jpg', w: 2048, h: 2048 },
  baptism: { n: 3, file: 'baptism.jpg', w: 2048, h: 2048 },
  meal: { n: 4, file: 'shared-meal.jpg', w: 1200, h: 1600 },
  kids: { n: 5, file: 'kids-group.jpg', w: 1632, h: 753 },
  gifts: { n: 6, file: 'gift-boxes.jpg', w: 2048, h: 1536 },
};

// ---------- Pages ----------
const PAGES = [
  { id: 'home', file: 'index.html', nav: 'nav.home', title: 'title.home', meta: 'meta.home' },
  { id: 'about', file: 'rreth-nesh.html', nav: 'nav.about', title: 'title.about', meta: 'meta.about' },
  { id: 'ministries', file: 'sherbesat.html', nav: 'nav.ministries', title: 'title.ministries', meta: 'meta.ministries' },
  { id: 'sermons', file: 'predikimet.html', nav: 'nav.sermons', title: 'title.sermons', meta: 'meta.sermons' },
  { id: 'events', file: 'ngjarjet.html', nav: 'nav.events', title: 'title.events', meta: 'meta.events' },
  { id: 'contact', file: 'kontakt.html', nav: 'nav.contact', title: 'title.contact', meta: 'meta.contact' },
  { id: 'visit', file: 'planifikoni-viziten.html', nav: null, title: 'title.visit', meta: 'meta.visit' },
];
const NAV = ['home', 'about', 'ministries', 'sermons', 'events', 'contact'].map(id => PAGES.find(p => p.id === id));
const VISIT = PAGES.find(p => p.id === 'visit');

// Gheg keys the deck has not supplied yet are shown as "[AL needed: key]" and listed at the end.
const AL_NEEDED = new Set();
// Missing Tosk / English keys are collected here (never thrown mid-build); see the end of the file.
const MISSING = [];
const RENDERED = [];            // { dir, file, html }: nothing is written until every page rendered cleanly
let CUR_PAGE = '';
function lookup(code, k) {
  const T = STRINGS[code];
  if (typeof T[k] === 'string') return T[k];
  if (code === 'sq-x-geg') { AL_NEEDED.add(k); return `[AL needed: ${k}]`; }
  MISSING.push({ lang: code, key: k, page: CUR_PAGE });
  return `[MISSING: ${k}]`;
}

function build(version) {
  const lang = version.code;
  const S = STRINGS[lang];
  const EN = lang === 'en';
  const GEG = lang === 'sq-x-geg';
  const DIR = version.dir;          // '' for the root (Tosk) version
  const UP = DIR ? '../' : '';      // from this version's folder back to site/
  const raw = k => lookup(lang, k);
  // a(): plain text for attributes.  h(): body HTML (church name tagged lang="sq" on EN pages).
  const esc = s => s.replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const a = k => esc(raw(k));
  const h = k => {
    let s = raw(k).replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    if (EN) s = s.replace(/Kisha Jeta Triumfale/g, '<span lang="sq">Kisha Jeta Triumfale</span>');
    return s;
  };
  const assets = UP + 'assets/';
  // Relative link from this version's folder to the same page in version v (opens from disk).
  const hrefFor = (v, page) => v.dir === DIR ? page.file : UP + (v.dir ? v.dir + '/' : '') + page.file;
  const ARROW = '<span aria-hidden="true">→</span>';
  const flag = () => `<p class="flag">${h('flag.confirm')}</p>`;
  const verify = '<span class="mark" lang="en">[verify]</span>';   // always English, even inside a lang="sq" line
  const ic = (name, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
  const linkTo = id => PAGES.find(p => p.id === id).file;
  // Example street: Albanian on both languages (18.4.1.c)
  const street = () => EN ? `<span lang="sq">${h('loc.address')}</span>` : h('loc.address');

  // <img>: local copy only, alt from the deck, intrinsic width/height.
  //   eager: home hero (fetchpriority high).  banner: inner-page banner, above the fold (loading="eager").
  //   Everything else is lazy.
  function img(key, { cls = '', eager = false, banner = false } = {}) {
    const p = IMG[key];
    const load = eager ? ' fetchpriority="high"' : banner ? ' loading="eager"' : ' loading="lazy"';
    return `<img src="${assets}img/${p.file}" alt="${a('photo' + p.n + '.alt')}" width="${p.w}" height="${p.h}"${load} decoding="async"${cls ? ` class="${cls}"` : ''}>`;
  }
  // Treatment C (natural): fixed-ratio frame, CSS crop box per photo, caption below.
  function photo(key, crop) {
    const capKey = 'photo' + IMG[key].n + '.caption';
    return `<figure class="photo">
            <div class="photo-frame crop-${crop}">${img(key)}</div>
            <figcaption class="cap">${h(capKey)}</figcaption>
          </figure>`;
  }

  function sprite() {
    return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <!-- Emblem stand-in: hand-built placeholder (dove, cross, open book). Not the church's original art. -->
    <symbol id="em" viewBox="0 0 100 120">
      <rect width="100" height="120" rx="8" style="fill:var(--sign-black)"/>
      <g transform="translate(2 4) scale(0.85)" style="fill:var(--sign-white)">
        <path d="M28 26 C34 18 44 15 53 19 L67 11 C63 21 59 25 53 27 C46 31 37 31 28 26 Z"/>
        <path d="M42 21 L49 6 L56 19 Z"/>
        <path d="M28 26 L20 22 L22 30 Z"/>
      </g>
      <g style="fill:var(--cross-red)">
        <rect x="46" y="36" width="8" height="58"/>
        <rect x="35" y="48" width="30" height="8"/>
      </g>
      <g style="fill:var(--book-rust)">
        <path d="M49 88 Q32 81 12 85 L12 108 Q32 104 49 111 Z"/>
        <path d="M51 88 Q68 81 88 85 L88 108 Q68 104 51 111 Z"/>
      </g>
    </symbol>
    <symbol id="i-hand" viewBox="0 0 32 32"><path d="M10 18V8.5a1.75 1.75 0 0 1 3.5 0V15M13.5 15V6.5a1.75 1.75 0 0 1 3.5 0V15M17 15V7.5a1.75 1.75 0 0 1 3.5 0V16M20.5 16v-4.5a1.75 1.75 0 0 1 3.5 0V20c0 5.5-3.5 9-8.5 9h-1c-3 0-5-1.5-6.5-4l-3.6-6.2a1.8 1.8 0 0 1 3-2L10 19.5"/></symbol>
    <symbol id="i-music" viewBox="0 0 32 32"><path d="M12 23V8l14-3v15"/><circle cx="9" cy="23" r="3"/><circle cx="23" cy="20" r="3"/></symbol>
    <symbol id="i-smile" viewBox="0 0 32 32"><circle cx="16" cy="16" r="11"/><path d="M12 13v1M20 13v1M11 19c1.5 2.5 3 3.5 5 3.5s3.5-1 5-3.5"/></symbol>
    <symbol id="i-people" viewBox="0 0 32 32"><circle cx="12" cy="11" r="4"/><path d="M5 26c0-4.5 3-7.5 7-7.5s7 3 7 7.5"/><circle cx="22" cy="12" r="3.5"/><path d="M19.5 18.6c.8-.4 1.6-.6 2.5-.6 3.5 0 6 2.7 6 7"/></symbol>
    <symbol id="i-star" viewBox="0 0 32 32"><path d="M16 4l3.5 8 8.5.8-6.5 5.7 2 8.5-7.5-4.5-7.5 4.5 2-8.5L4 12.8l8.5-.8z"/></symbol>
    <symbol id="i-heart" viewBox="0 0 32 32"><path d="M16 27s-10-6.2-10-13a5.5 5.5 0 0 1 10-3.2A5.5 5.5 0 0 1 26 14c0 6.8-10 13-10 13z"/></symbol>
    <symbol id="i-book" viewBox="0 0 32 32"><path d="M16 9c-3-2-7-2.5-11-2v17c4-.5 8 0 11 2 3-2 7-2.5 11-2V7c-4-.5-8 0-11 2zM16 9v17"/></symbol>
    <symbol id="i-calendar" viewBox="0 0 32 32"><path d="M6 8h20v18H6zM6 13h20M11 5v5M21 5v5"/></symbol>
    <symbol id="i-clock" viewBox="0 0 32 32"><circle cx="16" cy="16" r="11"/><path d="M16 10v6l4 3"/></symbol>
    <symbol id="i-pin" viewBox="0 0 32 32"><path d="M16 28s-8-8.5-8-14a8 8 0 0 1 16 0c0 5.5-8 14-8 14z"/><circle cx="16" cy="14" r="3"/></symbol>
    <symbol id="i-phone" viewBox="0 0 32 32"><path d="M9 5h5l2 6-3 2a14 14 0 0 0 6 6l2-3 6 2v5a2 2 0 0 1-2 2C14 25 7 18 7 7a2 2 0 0 1 2-2z"/></symbol>
    <symbol id="i-mail" viewBox="0 0 32 32"><path d="M5 8h22v16H5zM5 9l11 8 11-8"/></symbol>
    <symbol id="i-info" viewBox="0 0 32 32"><circle cx="16" cy="16" r="11"/><path d="M16 15v7M16 10.5v.5"/></symbol>
    <symbol id="i-up" viewBox="0 0 32 32"><path d="M16 26V7M8 15l8-8 8 8"/></symbol>
    <symbol id="i-globe" viewBox="0 0 32 32"><circle cx="16" cy="16" r="11"/><path d="M5 16h22M16 5c3 3.2 4.5 7 4.5 11S19 23.8 16 27M16 5c-3 3.2-4.5 7-4.5 11S13 23.8 16 27"/></symbol>
    <symbol id="i-play" viewBox="0 0 32 32"><circle cx="16" cy="16" r="12"/><path d="M13 10.5v11l9-5.5z"/></symbol>
    <symbol id="i-cross" viewBox="0 0 32 32"><path d="M16 4v24M9 11h14"/></symbol>
  </defs>
</svg>`;
  }

  // Concept ribbon: everything behind the one class .concept-ribbon.
  // Switch it off with "showConceptRibbon": false in tools/strings/languages.json, then rebuild.
  function ribbon() {
    if (!SHOW_RIBBON) return '';
    return `<section class="concept-ribbon" aria-label="${a('ribbon.aria')}">
    <p><span class="cr-long"><strong>${h('ribbon.label')}</strong> · ${h('ribbon.rest')}</span><span class="cr-short" aria-hidden="true"><strong>${h('ribbon.label')}</strong> · ${h('ribbon.short_rest')}</span></p>
  </section>`;
  }

  // Switcher (copy deck 19.2): TOSK · GEG · EN, same order on every version. Short label visible in
  // the header; full label (in its own language) shown in the phone menu and read by screen readers.
  // Every link goes to the SAME page in the other version.
  function langSwitch(page) {
    // The accessible name starts with the visible label (WCAG 2.5.3): "TOSK, Shqip · toskërisht".
    const links = VERSIONS.map(v => `<a href="${hrefFor(v, page)}" lang="${v.code}" hreflang="${v.code}" aria-label="${esc(v.short + ', ' + v.full)}"${v.code === lang ? ' aria-current="true"' : ''}><span class="lang-short" aria-hidden="true">${v.short}</span><span class="lang-full">${esc(v.full)}</span></a>`);
    return `<div class="lang" role="group" aria-label="${a('lang.group_label')}">
            ${links.join('\n            <span class="sep" aria-hidden="true">·</span>\n            ')}
          </div>`;
  }

  function header(page) {
    const items = NAV.map(p => `<li><a href="${p.file}"${p.id === page.id ? ' aria-current="page"' : ''}>${h(p.nav)}</a></li>`).join('\n              ');
    return `<header class="site-header" id="top">
    <div class="bar">
      <a href="index.html" class="brand"><svg class="em" width="37" height="44" viewBox="0 0 100 120" aria-hidden="true" focusable="false"><use href="#em"/></svg><span class="wm"${EN ? ' lang="sq"' : ''}><span class="wm-a">Kisha Jeta Triumfale</span><span class="wm-b">Sarandë</span></span></a>
      <button type="button" class="menu-btn" aria-expanded="false" aria-controls="site-menu" aria-label="${a('header.menu_btn')}">
        <svg class="i-open" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" focusable="false"><path d="M3 7h20M3 13h20M3 19h20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>
        <svg class="i-close" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" focusable="false"><path d="M6 6l14 14M20 6L6 20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>
      </button>
      <div class="site-menu" id="site-menu">
        <nav aria-label="${a('nav.aria_main')}">
          <ul class="nav-list">
              ${items}
          </ul>
        </nav>
        <div class="bar-end">
          ${langSwitch(page)}
          <a href="${VISIT.file}" class="btn btn-primary btn-sm"${page.id === 'visit' ? ' aria-current="page"' : ''}>${h('header.btn')}</a>
        </div>
      </div>
    </div>
  </header>`;
  }

  function footer() {
    const links = NAV.concat([VISIT]).map(p => `<li><a href="${p.file}">${h(p.nav || 'header.btn')}</a></li>`).join('\n            ');
    return `<footer class="site-footer on-black">
    <div class="wrap">
      <div class="foot-brand">
        <svg class="em" width="53" height="64" viewBox="0 0 100 120" aria-hidden="true" focusable="false"><use href="#em"/></svg>
        <div class="txt">
          <p class="wm1"${EN ? ' lang="sq"' : ''}>Kisha Jeta Triumfale</p>
          <p class="wm2"${EN ? ' lang="sq"' : ''}>Sarandë</p>
          <p class="tagline">${h('footer.tagline')}</p>
        </div>
      </div>
      <div class="foot-cols">
        <div>
          <h2>${h('footer.col_about')}</h2>
          <p>${h('footer.about_text')}</p>
        </div>
        <div>
          <h2>${h('footer.col_times')}</h2>
          <p class="foot-time">${h('footer.times_line')}</p>
          <p class="foot-trans">${ic('globe', 'ic ic-sm')}<span>${h('trans.short')}</span></p>
        </div>
        <nav aria-label="${a('nav.aria_footer')}">
          <h2>${h('footer.col_links')}</h2>
          <ul>
            ${links}
          </ul>
        </nav>
        <div>
          <h2>${h('footer.col_contact')}</h2>
          <address>
            <p>${h('loc.label_address')}: ${street()}<br>${h('loc.city')}</p>
            <p>${h('loc.label_phone')}: ${h('loc.phone')}</p>
            <p>${h('loc.label_email')}: ${h('loc.email')}</p>
          </address>
        </div>
        <div>
          <h2>${h('footer.col_follow')}</h2>
          <ul>
            <li><a href="${FB}">${h('loc.btn_facebook')}</a></li>
          </ul>
        </div>
      </div>
      <div class="foot-bottom">
        <p>${h('footer.copyright')}</p>
        <a href="#top" class="to-top">${h('top.link')} ${ic('up', 'ic ic-sm')}</a>
        <p class="em-note">${h('emblem.placeholder')} · ${h('emblem.note')}</p>
      </div>
    </div>
  </footer>`;
  }

  // Inner-page banner: Treatment A (grayscale photo + dark shade of 65% or more under the text).
  function banner(titleKey, subKey, photoKey, pos) {
    return `<section class="page-banner on-black" aria-labelledby="page-title">
      <div class="banner-media fx-a-photo">${img(photoKey, { cls: 'pos-' + pos, banner: true })}</div>
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="banner-inner">
        <nav class="crumb" aria-label="${a('crumb.aria')}">
          <ol>
            <li><a href="index.html">${h('crumb.home')}</a><span aria-hidden="true">/</span></li>
            <li><span aria-current="page">${h(titleKey)}</span></li>
          </ol>
        </nav>
        <h1 id="page-title">${h(titleKey)}</h1>
        <div class="rule" aria-hidden="true"></div>
        <p class="subline">${h(subKey)}</p>
      </div>
    </section>`;
  }

  function cta(headKey, textKey, btnKey, href) {
    return `<section class="cta-band on-black" aria-labelledby="cta-h">
      <div class="wrap">
        <h2 class="t-h2" id="cta-h">${h(headKey)}</h2>
        <p>${h(textKey)}</p>
        <a href="${href}" class="btn btn-primary">${h(btnKey)}</a>
      </div>
    </section>`;
  }

  function timesCard() {
    return `<div class="times">
          <p class="t-h3">${h('service.name')}</p>
          <dl>
            <div><dt>${h('service.label_day')}</dt><dd>${h('service.day')}</dd></div>
            <div><dt>${h('service.label_time')}</dt><dd>${h('service.time')}</dd></div>
            <div class="wide"><dt>${h('service.label_lang')}</dt><dd>${h('service.lang')}</dd></div>
          </dl>
        </div>`;
  }

  // Translation callout: AL pages pv.trans.*, EN pages en.trans.* (copy deck 18.2)
  function transCallout(id) {
    return `<aside class="trans-callout" aria-labelledby="${id}">
          ${ic('globe', 'ic ic-lg')}
          <div>
            <h3 class="t-h3" id="${id}">${h('trans.callout.heading')}</h3>
            <p>${h('trans.callout.text')}</p>
          </div>
        </aside>`;
  }

  function visitCards(headingTag) {
    const cards = [['hand', 1], ['music', 2], ['smile', 3]];
    return `<div class="cards">
${cards.map(([icn, i]) => `          <article class="card">
            ${ic(icn)}
            <${headingTag} class="t-h3">${h(`visit.card${i}.title`)}</${headingTag}>
            <p>${h(`visit.card${i}.text`)}</p>${i === 3 ? '\n            ' + flag() : ''}
          </article>`).join('\n')}
        </div>`;
  }

  function contactInfoList() {
    return `<ul class="info">
            <li>${ic('pin')}<div class="val"><span class="lbl">${h('loc.label_address')}</span><br>${street()}<br>${h('loc.city')}</div></li>
            <li>${ic('phone')}<div class="val"><span class="lbl">${h('loc.label_phone')}</span><br>${h('loc.phone')}</div></li>
            <li>${ic('mail')}<div class="val"><span class="lbl">${h('loc.label_email')}</span><br>${h('loc.email')}</div></li>
          </ul>`;
  }

  const directionsBtns = () => `<div class="btn-row">
            <a href="${MAPS}" class="btn btn-primary">${ic('pin', 'ic ic-sm')}${h('loc.btn_directions')}</a>
            <a href="${FB}" class="btn btn-secondary">${h('loc.btn_facebook')}</a>
          </div>`;

  // Static map stand-in: drawn shapes only, no map script, no embed, no pin on a real place.
  function mapStandIn() {
    return `<div class="map-standin" aria-hidden="true">
          <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" focusable="false">
            <rect width="400" height="300" class="m-land"/>
            <path class="m-sea" d="M0 170 C40 160 70 190 110 200 C150 210 170 250 210 262 C260 276 320 260 400 270 L400 300 L0 300 Z"/>
            <path class="m-sea" d="M0 0 L0 120 C30 112 52 92 60 60 C66 34 58 14 48 0 Z"/>
            <path class="m-road" d="M20 150 C90 140 150 160 220 150 S340 120 390 128 M140 20 C150 80 160 120 180 156 S210 220 228 262 M260 30 C255 80 262 120 290 140"/>
            <path class="m-road m-road-sm" d="M80 110 C120 104 170 112 200 100 M240 200 C280 196 330 210 380 200 M300 60 L330 150"/>
          </svg>
          <svg class="m-pin" viewBox="0 0 32 32" focusable="false"><path d="M16 30s-10-10.5-10-17a10 10 0 0 1 20 0c0 6.5-10 17-10 17z"/><circle cx="16" cy="13" r="4"/></svg>
          <span class="map-tag">${h('img.map')}</span>
          <span class="map-city">${h('loc.city')}</span>
        </div>`;
  }

  function eventCard(headTag = 'h3') {
    return `<article class="card event">
              <div class="date-tile"><span class="d">${h('service.day')}</span><span class="t">${h('service.time')}</span></div>
              <div>
                <${headTag} class="t-h3">${h('events.sunday.name')}</${headTag}>
                <ul class="info">
                  <li>${ic('calendar')}<span class="val">${h('events.sunday.date')}</span></li>
                  <li>${ic('clock')}<span class="val">${h('events.sunday.time')}</span></li>
                  <li>${ic('pin')}<span class="val">${h('events.sunday.place')}</span></li>
                </ul>
                <p class="ev-text">${h('events.sunday.text')}</p>
                <div class="btn-row" style="margin-top:16px">
                  <a href="${VISIT.file}" class="btn btn-secondary btn-sm">${h('events.btn_details')}</a>
                </div>
              </div>
            </article>`;
  }
  const eventsEmpty = () => `<div class="empty-note">
            <p>${h('events.empty')}</p>
            <p><a href="${FB}" class="inline-link">${h('events.empty_more')}</a></p>
          </div>`;

  function latestMessage(headId) {
    return `<div class="wrap grid-2">
        <div class="media-tile" aria-hidden="true">${ic('play', 'ic ic-xl')}</div>
        <div>
          <h2 class="t-h2" id="${headId}">${h('msg.heading')}</h2>
          <p class="t-lead">${h('sermons.empty')}</p>
          <p class="stream-note">${h('sermons.stream_note')}</p>
          <p style="margin-top:12px"><a href="${FB}" class="tlink">${h('sermons.facebook')} ${ARROW}</a></p>
        </div>
      </div>`;
  }

  // Leader / ministry "sign tile" (no person photo: no names or faces are claimed)
  const signTile = icon => `<div class="sign-tile" aria-hidden="true">${ic(icon, 'ic ic-xl')}</div>`;

  const MIN = [
    { id: 'femijet', icon: 'smile', photo: ['kids', 'kids'] },
    { id: 'te-rinjte', icon: 'star' },
    { id: 'grate', icon: 'heart' },
    { id: 'burrat', icon: 'people' },
    { id: 'lutja', icon: 'hand' },
    { id: 'studimi-biblik', icon: 'book' },
  ];

  // ---------- page bodies ----------
  const body = {};

  body.home = () => `<section class="hero on-black" aria-labelledby="page-title">
      <div class="hero-media fx-a-photo">${img('bay', { cls: 'pos-bay', eager: true })}</div>
      <div class="hero-overlay" aria-hidden="true"></div>
      <div class="hero-inner">
        <div class="hero-copy">
          <p class="t-eyebrow">${h('hero.eyebrow')}</p>
          <h1 class="t-h1" id="page-title">${h('hero.headline')}</h1>
          <div class="rule" aria-hidden="true"></div>
          <p class="subline">${h('hero.subline')}</p>
          <p class="time">${h('hero.time_line')}</p>
          <p class="trans-line">${ic('globe', 'ic ic-sm')}<span>${h('trans.short')}</span></p>
          <div class="btn-row">
            <a href="${VISIT.file}" class="btn btn-primary">${h('hero.btn_primary')}</a>
            <a href="${linkTo('about')}" class="btn btn-secondary">${h('hero.btn_secondary')}</a>
          </div>
        </div>
      </div>
    </section>
${EN ? `
    <div class="en-band">
      <div class="wrap">
        ${ic('globe', 'ic ic-lg')}
        <p><strong>${h('en.trans.banner.lead')}</strong> ${h('en.trans.banner.rest')}</p>
        <a href="${VISIT.file}" class="tlink">${h('visit.btn')} ${ARROW}</a>
      </div>
    </div>
` : ''}
    <div class="tagline-band">
      <div class="wrap">
        <div class="rule" aria-hidden="true"></div>
        <p class="line" lang="sq">${esc(lookup(TOSK.code, 'sign.tagline'))} ${verify}</p>${EN ? `\n        <p class="trans">${h('sign.tagline')}</p>` : ''}
      </div>
    </div>

    <section class="sec" aria-labelledby="welcome-h">
      <div class="wrap grid-2 center">
        <div>
          <h2 class="t-h2" id="welcome-h">${h('welcome.heading')}</h2>
          <p class="t-body" style="margin-top:24px">${h('welcome.body')}</p>
          <p style="margin-top:12px"><a href="${linkTo('about')}" class="tlink">${h('welcome.link')} ${ARROW}</a></p>
          <blockquote class="verse"${GEG ? ' lang="sq"' : ''} style="margin-top:32px">
            <p class="t-verse">${h('verse.welcome')}</p>
            <cite class="t-ref">${h('verse.welcome.ref')}</cite>
          </blockquote>
        </div>
        ${photo('beach', 'beach')}
      </div>
    </section>

    <section class="sec alt" aria-labelledby="times-h">
      <div class="wrap grid-2">
        <div>
          <h2 class="t-h2" id="times-h">${h('service.heading')}</h2>
          <p class="t-lead when">${h('service.when_text')}</p>
          <p class="t-body" style="margin-top:12px">${h('trans.full')}</p>
        </div>
        ${timesCard()}
      </div>
    </section>

    <section class="sec" aria-labelledby="visit-h">
      <div class="wrap">
        <div class="sec-head">
          <p class="t-eyebrow">${h('visit.subheading')}</p>
          <h2 class="t-h2" id="visit-h">${h('visit.heading')}</h2>
        </div>
        ${visitCards('h3')}
        <div class="sec-foot"><a href="${VISIT.file}" class="btn btn-primary">${h('visit.btn')}</a></div>
      </div>
    </section>

    <section class="sec alt" aria-labelledby="min-h">
      <div class="wrap">
        <div class="sec-head">
          <h2 class="t-h2" id="min-h">${h('min.heading')}</h2>
          <p class="t-lead">${h('min.subheading')}</p>
        </div>
        <div class="cards">
${MIN.slice(0, 4).map((m, i) => `          <article class="card">
            ${ic(m.icon)}
            <h3 class="t-h3" id="hm-${m.id}">${h(`min.p.card${i + 1}.title`)}</h3>
            <p>${h(`min.p.card${i + 1}.text`)}</p>
            ${flag()}
            <div class="card-end"><a href="${linkTo('ministries')}#${m.id}" class="tlink" aria-describedby="hm-${m.id}">${h('min.link')} ${ARROW}</a></div>
          </article>`).join('\n')}
        </div>
        <div class="sec-foot"><a href="${linkTo('ministries')}" class="btn btn-secondary">${h('home.min.link_all')}</a></div>
      </div>
    </section>

    <section class="sec" aria-labelledby="msg-h">
      ${latestMessage('msg-h')}
      <div class="wrap"><p class="sec-foot"><a href="${linkTo('sermons')}" class="tlink">${h('msg.link_all')} ${ARROW}</a></p></div>
    </section>

    <section class="sec alt" aria-labelledby="events-h">
      <div class="wrap">
        <div class="read wide">
          <div class="sec-head">
            <h2 class="t-h2" id="events-h">${h('events.heading')}</h2>
          </div>
          ${eventCard()}
          ${eventsEmpty()}
          <p class="sec-foot"><a href="${linkTo('events')}" class="tlink">${h('events.link_all')} ${ARROW}</a></p>
        </div>
      </div>
    </section>

    <section class="sec" aria-labelledby="loc-h">
      <div class="wrap grid-2">
        <div>
          <h2 class="t-h2" id="loc-h">${h('loc.heading')}</h2>
          <div style="margin-top:28px">
          ${contactInfoList()}
          </div>
          <div style="margin-top:28px">
          ${directionsBtns()}
          </div>
        </div>
        ${mapStandIn()}
      </div>
    </section>`;

  body.about = () => `${banner('about.title', 'about.subtitle', 'baptism', 'baptism')}

    <section class="sec" aria-labelledby="story-h">
      <div class="wrap grid-2 center">
        <div class="prose">
          <h2 class="t-h2" id="story-h">${h('about.story.heading')}</h2>
          <p class="t-body">${h('about.story.text')}</p>
          ${flag()}
          <h2 class="t-h2" id="mission-h" style="margin-top:48px">${h('about.mission.heading')}</h2>
          <p class="t-body">${h('about.mission.text')}</p>
          ${flag()}
          <p class="member">${ic('cross', 'ic ic-sm')}<span>${h('about.vush')} ${verify}</span></p>
        </div>
        ${photo('meal', 'meal')}
      </div>
    </section>

    <section class="sec alt" aria-labelledby="beliefs-h">
      <div class="wrap">
        <div class="read">
          <div class="sec-head">
            <h2 class="t-h2" id="beliefs-h">${h('about.beliefs.heading')}</h2>
            <p class="t-lead">${h('about.beliefs.intro')}</p>
          </div>
          <ol class="beliefs">
${[1, 2, 3, 4].map(i => `            <li><h3 class="t-h3">${h(`about.beliefs.item${i}`)}</h3><div><p>${h('about.beliefs.item_text')}</p>${flag()}</div></li>`).join('\n')}
          </ol>
        </div>
      </div>
    </section>

    <section class="sec" aria-labelledby="leaders-h">
      <div class="wrap">
        <div class="sec-head">
          <h2 class="t-h2" id="leaders-h">${h('about.leaders.heading')}</h2>
          <p class="t-lead">${h('about.leaders.intro')}</p>
        </div>
        <div class="cards">
${[['book', 1], ['music', 2], ['smile', 3]].map(([icn, i]) => `          <article class="card leader">
            ${signTile(icn)}
            <h3 class="t-h3">${h(`about.leader${i}.name`)}</h3>
            <p class="role">${h(`about.leader${i}.role`)}</p>${i === 3 ? '\n            ' + flag() : ''}
          </article>`).join('\n')}
        </div>
      </div>
    </section>

    ${cta('about.cta.heading', 'about.cta.text', 'about.cta.btn', VISIT.file)}`;

  body.ministries = () => `${banner('min.page.title', 'min.page.subtitle', 'kids', 'kids')}

    <section class="sec tight" aria-labelledby="min-list-h">
      <div class="wrap">
        <div class="sec-head">
          <h2 class="vh" id="min-list-h">${h('min.heading')}</h2>
          <p class="t-lead" style="margin-top:0">${h('min.page.intro')}</p>
          <p class="t-small" style="margin-top:8px">${h('min.page.sample_note')}</p>
        </div>
        <div class="cards three">
${MIN.map((m, i) => `          <article class="card" id="${m.id}">
            ${m.photo ? `<div class="photo-frame crop-${m.photo[1]} card-media">${img(m.photo[0])}</div>` : signTile(m.icon)}
            <h3 class="t-h3">${h(`min.p.card${i + 1}.title`)}</h3>
            <p>${h(`min.p.card${i + 1}.text`)}</p>
            <ul class="info when-row"><li>${ic('clock')}<span class="val">${h('min.p.when')}</span></li></ul>
            ${flag()}
          </article>`).join('\n')}
        </div>
        <div class="callout-row">
        ${transCallout('trans-h')}
        </div>
      </div>
    </section>

    ${cta('min.cta.heading', 'min.cta.text', 'min.cta.btn', linkTo('contact'))}`;

  body.sermons = () => `${banner('sermons.title', 'sermons.subtitle', 'bay', 'bay')}

    <section class="sec tight" aria-labelledby="featured-h">
      ${latestMessage('featured-h')}
    </section>

    ${cta('service.heading', 'service.when_text', 'header.btn', VISIT.file)}`;

  body.events = () => `${banner('events.title', 'events.subtitle', 'baptism', 'baptism')}

    <section class="sec tight" aria-labelledby="ev-h">
      <div class="wrap">
        <div class="read wide">
          <div class="sec-head">
            <h2 class="t-h2" id="ev-h">${h('events.heading')}</h2>
          </div>
          ${eventCard()}
          ${eventsEmpty()}
        </div>
        <div class="photo-row">
          ${photo('beach', 'beach')}
          ${photo('gifts', 'gifts')}
          ${photo('meal', 'meal')}
        </div>
      </div>
    </section>`;

  function field(id, labelKey, type, opts = {}) {
    const req = !!opts.required;
    const tag = type === 'textarea' ? 'textarea' : 'input';
    const attrs = [`id="${id}"`, `name="${opts.name || id}"`];
    if (tag === 'input') attrs.push(`type="${type}"`);
    if (opts.autocomplete) attrs.push(`autocomplete="${opts.autocomplete}"`);
    if (opts.extra) attrs.push(opts.extra);
    if (req) attrs.push('required');
    attrs.push(`aria-describedby="${id}-err"`);
    const el = tag === 'textarea' ? `<textarea ${attrs.join(' ')} rows="5"></textarea>` : `<input ${attrs.join(' ')}>`;
    return `<div class="field">
              <label for="${id}">${h(labelKey)}${req ? '<span class="req" aria-hidden="true">*</span>' : ''}</label>
              ${el}
              <p class="field-error" id="${id}-err" hidden></p>
            </div>`;
  }

  function formOpen(id, headingId) {
    return `<form class="form" id="${id}" aria-labelledby="${headingId}" novalidate data-sample-form data-err-empty="${a('contact.form.err_empty')}" data-err-email="${a('contact.form.err_email')}" data-notice="${a('notice.form')}">`;
  }

  body.contact = () => `${banner('contact.title', 'contact.subtitle', 'bay', 'bay')}

    <section class="sec tight" aria-label="${a('contact.title')}">
      <div class="wrap grid-2">
        <div>
          <h2 class="t-h2" id="info-h">${h('footer.col_contact')}</h2>
          <div style="margin-top:28px">
          ${contactInfoList()}
          </div>
          <p class="example-note">${ic('info', 'ic ic-sm')}<span>${h('contact.example_note')}</span></p>
          <div id="harta" style="margin-top:28px">
          ${mapStandIn()}
          </div>
          <div style="margin-top:20px">
          ${directionsBtns()}
          </div>
        </div>
        <div>
          <h2 class="t-h2" id="form-h">${h('contact.form.heading')}</h2>
          <div class="notice form-note" role="note" style="margin-top:28px">${ic('info')}<p>${h('notice.form')}</p></div>
          ${formOpen('contact-form', 'form-h')}
            <p class="req-note">${h('contact.form.required')}</p>
            <div class="row">
            ${field('c-first', 'contact.form.first', 'text', { required: true, autocomplete: 'given-name', name: 'first' })}
            ${field('c-last', 'contact.form.last', 'text', { required: true, autocomplete: 'family-name', name: 'last' })}
            </div>
            ${field('c-email', 'contact.form.email', 'email', { required: true, autocomplete: 'email', name: 'email' })}
            ${field('c-phone', 'contact.form.phone', 'tel', { autocomplete: 'tel', name: 'phone' })}
            ${field('c-message', 'contact.form.message', 'textarea', { required: true, name: 'message' })}
            <p class="privacy">${h('contact.form.privacy')} ${verify}</p>
            <div><button type="submit" class="btn btn-primary" disabled>${h('contact.form.submit')}</button></div>
            <p class="form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>`;

  body.visit = () => `${banner('pv.title', 'pv.subtitle', 'kids', 'kids')}

    <section class="sec tight" aria-labelledby="expect-h">
      <div class="wrap">
        <div class="sec-head">
          <p class="t-eyebrow">${h('visit.subheading')}</p>
          <h2 class="t-h2" id="expect-h">${h('visit.heading')}</h2>
        </div>
        ${visitCards('h3')}
      </div>
    </section>

    <section class="sec alt" aria-labelledby="times-h">
      <div class="wrap grid-2">
        <div>
          <h2 class="t-h2" id="times-h">${h('service.heading')}</h2>
          <p class="t-lead when">${h('service.when_text')}</p>
        </div>
        ${timesCard()}
      </div>
      <div class="wrap callout-row">
        ${transCallout('trans-h')}
      </div>
    </section>

    <section class="sec" aria-labelledby="where-h">
      <div class="wrap grid-2">
        <div>
          <h2 class="t-h2" id="where-h">${h('loc.heading')}</h2>
          <ul class="info" style="margin-top:28px">
            <li>${ic('pin')}<div class="val"><span class="lbl">${h('loc.label_address')}</span><br>${street()}, ${h('loc.city')}</div></li>
          </ul>
          <div class="cards" style="margin-top:32px">
            <article class="card">
              <h3 class="t-h3">${h('pv.parking.heading')}</h3>
              <p>${h('pv.parking.text')}</p>
              ${flag()}
            </article>
            <article class="card">
              <h3 class="t-h3">${h('pv.kids.heading')}</h3>
              <p>${h('pv.kids.text')}</p>
              ${flag()}
            </article>
          </div>
        </div>
        <div>
          ${mapStandIn()}
          <div style="margin-top:20px">
          ${directionsBtns()}
          </div>
        </div>
      </div>
    </section>

    <section class="sec alt" aria-labelledby="faq-h">
      <div class="wrap">
        <div class="read">
          <div class="sec-head">
            <h2 class="t-h2" id="faq-h">${h('pv.faq.heading')}</h2>
          </div>
          <div class="faq">
            <details open>
              <summary>${h('pv.faq.q5')}</summary>
              <div class="answer"><p>${h('pv.faq.a5')}</p></div>
            </details>
${[1, 2, 3, 4].map(i => `            <details>
              <summary>${h(`pv.faq.q${i}`)}</summary>
              <div class="answer"><p>${h('pv.faq.answer')}</p>${flag()}</div>
            </details>`).join('\n')}
          </div>
        </div>
      </div>
    </section>

    <section class="sec" aria-labelledby="pvform-h">
      <div class="wrap">
        <div class="read">
          <div class="sec-head">
            <h2 class="t-h2" id="pvform-h">${h('pv.form.heading')}</h2>
            <p class="t-lead">${h('pv.form.intro')}</p>
          </div>
          <div class="notice form-note" role="note">${ic('info')}<p>${h('notice.form')}</p></div>
          ${formOpen('visit-form', 'pvform-h')}
            <p class="req-note">${h('contact.form.required')}</p>
            ${field('v-name', 'pv.form.name', 'text', { required: true, autocomplete: 'name', name: 'name' })}
            ${field('v-email', 'pv.form.email', 'email', { required: true, autocomplete: 'email', name: 'email' })}
            <div class="row">
            ${field('v-date', 'pv.form.date', 'date', { required: true, name: 'date' })}
            ${field('v-people', 'pv.form.people', 'number', { required: true, name: 'people', extra: `min="1" inputmode="numeric" data-err-min="${a('contact.form.err_min')}"` })}
            </div>
            ${field('v-message', 'pv.form.message', 'textarea', { name: 'message' })}
            <div><button type="submit" class="btn btn-primary" disabled>${h('pv.form.submit')}</button></div>
            <p class="form-status" role="status" aria-live="polite"></p>
          </form>
        </div>
      </div>
    </section>`;

  // ---------- page shell ----------
  for (const page of PAGES) {
    CUR_PAGE = page.file;
    // Four alternates on every page (copy deck 19.1.3.d): sq, sq-x-geg, en, and x-default -> the root (Tosk) page.
    const alternates = VERSIONS.map(v => `<link rel="alternate" hreflang="${v.code}" href="${hrefFor(v, page)}">`)
      .concat(`<link rel="alternate" hreflang="x-default" href="${hrefFor(TOSK, page)}">`).join('\n');
    const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${a(page.title)}</title>
<meta name="description" content="${a(page.meta)}">
${alternates}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${assets}style.css">
<script src="${assets}site.js"></script>
</head>
<body>
  <a class="skip" href="#main">${h('skip.link')}</a>
  ${sprite()}

  ${ribbon()}

  ${header(page)}

  <main id="main" tabindex="-1">
    ${body[page.id]()}
  </main>

  ${footer()}
</body>
</html>
`;
    RENDERED.push({ dir: DIR ? path.join(OUT, DIR) : OUT, file: page.file, html });
  }
}

for (const v of VERSIONS) build(v);

// All-or-nothing: any missing Tosk / English key stops the build before a single file is written.
if (MISSING.length) {
  const seen = new Set();
  const keys = new Set(MISSING.map(m => m.lang + '|' + m.key));
  console.error(`BUILD FAILED: ${keys.size} keys missing (${MISSING.length} uses). Nothing was written.`);
  for (const m of MISSING) {
    const line = `  [${m.lang}] ${m.key}  (page ${m.page})`;
    if (!seen.has(line)) { seen.add(line); console.error(line); }
  }
  if (AL_NEEDED.size) console.error('[AL needed] Gheg keys still missing:', [...AL_NEEDED].join(', '));
  process.exit(1);
}
// Write phase. Loop rule: every file gets its own try/catch and the loop carries on.
// Atomic swap: each page is written to <name>.tmp first; the renames happen only if EVERY temp write
// succeeded, so a failed run leaves the old site whole (temp files are removed).
const FAILED = [];
const TEMPS = [];
for (const r of RENDERED) {
  const target = path.join(r.dir, r.file);
  const tmp = target + '.tmp';
  try {
    fs.mkdirSync(r.dir, { recursive: true });
    fs.writeFileSync(tmp, r.html, 'utf8');
    TEMPS.push({ tmp, target });
  } catch (e) {
    FAILED.push({ target, error: String(e && e.message || e) });
    try { fs.rmSync(tmp, { force: true }); } catch (_) { /* nothing more to do */ }
  }
}
if (!FAILED.length) {
  for (const t of TEMPS) {
    try { fs.renameSync(t.tmp, t.target); t.done = true; }
    catch (e) { FAILED.push({ target: t.target, error: 'rename failed: ' + String(e && e.message || e) }); }
  }
}
for (const t of TEMPS) { if (!t.done) { try { fs.rmSync(t.tmp, { force: true }); } catch (_) { /* ignore */ } } }
if (FAILED.length) {
  console.error(`BUILD FAILED: ${FAILED.length} of ${RENDERED.length} page(s) could not be written. Nothing was swapped in.`);
  for (const f of FAILED) console.error(`  ${f.target}: ${f.error}`);
  process.exit(1);
}
const WRITTEN = TEMPS.filter(t => t.done).length;
console.log(`built ${WRITTEN} pages (${PAGES.length} x ${VERSIONS.map(v => v.code).join(', ')}) into`, OUT);
if (AL_NEEDED.size) console.log('[AL needed] Gheg keys still missing:', [...AL_NEEDED].join(', '));
else console.log('[AL needed] none: every Gheg key is filled.');
