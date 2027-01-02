// Kisha Jeta Triumfale concept site generator.
//
// Builds ONE scrolling page (index.html) per language version (ticket KJT-SI-004: "just the
// information we need"). The versions come ONLY from tools/strings/languages.json (read through
// tools/languages.js); nothing here names a language. Today: Tosk at site/ (the default, first
// entry), Gheg at site/geg/, English at site/en/. Held versions ("published": false) are not built.
// Versions marked "nativeReviewed": false show the unchecked-translation notice at the top of the
// page (function reviewNote).
//
// The page, top to bottom: hero, worship times, address, pastor, history, statement of faith,
// VUSH, Events (Prayer Group, English Club), FAQ, contact. Each is a <section> with an id; the header's "on this page"
// menu jumps to them (SECTIONS below). Where the church has not given text yet, the body is
// lorem ipsum with a small visible flag (function placeholder): never a made-up fact.
//
// Address section map: click-to-load (function mapPanel; links in tools/contact-links.js). Three links open
// Google Maps (MAP_OPEN): the "Open in Google Maps" button in #adresa and the address in each of the two
// #ngjarjet tiles (Prayer Group, English Club).
// Remembered language: <html data-lang-codes / data-lang-redirect>, used by site/assets/site.js, which is
// the first thing in <head> (before the stylesheets) so a redirect does not wait for any CSS.
//
// Search engines: each page's <head> has its canonical address and (where Google supports the language
// code) the hreflang alternates; site/sitemap.xml lists the published versions' pages (KJT-14).
// The public address is SITE_URL below.
//
// Adding a language: one new strings file + one entry in languages.json, then rebuild.
//
// How to run (from the repo root, Node 18 or newer, no packages needed):
//   node tools/build-site.js            -> writes into site/
//   node tools/build-site.js <outDir>   -> writes somewhere else (for a test build)
//
// Where things live:
//   tools/strings/languages.json   the versions (code, folder, own-language name, strings file,
//                                  optional textDir "rtl"), in dropdown order; field list in
//                                  tools/languages.js. Also the "showConceptRibbon" switch (true =
//                                  "Propozim dizajni" strip on every page; the checks read the same flag)
//   tools/strings/<file>.json      one text file per version (keys follow design/copy-deck.md)
// Copy edits go in the JSON files only; then re-run this script.
// The build is all-or-nothing on purpose: every page is rendered in memory first. If ANY published
// strings file is missing a key, every missing key is listed with its file, the exit code is 1 and
// no file is written. (No placeholder fallback: a half-translated page never ships.)
// site/assets/ (style.css, site.js, img/) is hand-maintained and is not written by this script.
//
// Checks (run after a build):
//   node tools/checks/linkcheck.js
//   node --experimental-websocket tools/checks/cdp-check.js   (Node 20; Node 22+ needs no flag)
'use strict';
const fs = require('fs');
const path = require('path');
const REPO = path.resolve(__dirname, '..');
const SITE_DIR = path.join(REPO, 'site');
const OUT = path.resolve(process.argv[2] || SITE_DIR);
// Safety: the build deletes folders and pages inside OUT, so OUT must be this repo's site/ or look
// like a site build root (missing, empty, or already holding a generated index.html). Anything else
// (another project's folder, the repo root, a drive) is refused before a single file is touched.
function looksLikeBuildRoot(d) {
  try {
    if (!fs.existsSync(d)) return true;
    if (!fs.statSync(d).isDirectory()) return false;
    if (fs.readdirSync(d).length === 0) return true;
    const idx = path.join(d, 'index.html');
    if (!fs.existsSync(idx)) return false;
    const head = fs.readFileSync(idx, 'utf8');
    return /^<!doctype html>/i.test(head) && head.includes('<main id="main"');
  } catch (_) { return false; }
}
if (OUT !== SITE_DIR && !looksLikeBuildRoot(OUT)) {
  console.error(`BUILD REFUSED: ${OUT} is not this repo's site/ folder and does not look like a site build root (empty, new, or holding a generated index.html). Nothing was touched.`);
  process.exit(1);
}

// The public address of the site, in this one place: canonical and hreflang tags and sitemap.xml.
// A page's address is its folder form (never index.html).
const SITE_URL = 'https://jeta.church/';
const pageUrl = v => SITE_URL + (v.dir ? v.dir + '/' : '');
// Google reads only ISO 639-1 codes (plus script and region) in hreflang. A private-use tag ("-x-",
// e.g. sq-x-geg) is not one, and a page must list itself in its own set, so such a page gets no
// alternates and is listed in none. It keeps its canonical and its sitemap.xml entry.
const googleCode = code => !/-x-/i.test(code);
const FB = 'https://www.facebook.com/profile.php?id=100082502967281';
// VUSH's own Statement of Faith (one-page PDF on vush.al). Linked, never re-hosted (IP ruling 2, 3.A.6).
const FAITH_PDF = 'https://vush.al/wp-content/uploads/2020/08/Deklarata-e-Besimit-te-VUSH.pdf';
// The first mention of Gjerasim Qiriazi in the VUSH text links here (Rob, edit 5). Same URL in every language.
const QIRIAZI = 'https://sq.wikipedia.org/wiki/Gjerasim_Qiriazi';
const FAITH_ITEMS = [1, 2, 3, 4, 5, 6, 7];   // the 7 articles of the statement, quoted whole (option A)
// Map and contact links (KJT-SI-004 edit 9): kept in ONE place, tools/contact-links.js (the checks read it too).
// MAPS = the open-in-Google-Maps link for the pin the site owner set; MAP_EMBED = Google's keyless embed, loaded only
// after the visitor presses "Show map" (compliance ruling 1: nothing from Google before that click).
const LINKS = require('./contact-links');
const attrUrl = u => u.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const MAPS = attrUrl(LINKS.MAP_OPEN);
const MAP_EMBED = attrUrl(LINKS.MAP_EMBED);
const TEL = attrUrl(LINKS.TEL);
const MAILTO = attrUrl(LINKS.MAILTO);
// Oswald and Cormorant Garamond have no Greek letters. Fira Sans Extra Condensed (next to Oswald) and
// EB Garamond (next to Cormorant) sit second in those font stacks in style.css: the browser uses them
// only for letters the first font lacks (Greek), so Latin and Cyrillic pages never download them.
// Source Sans 3 covers Latin, Greek and Cyrillic itself.

// ---------- Versions and strings: one JSON file per version (keys starting with "_" are notes) ----------
const { loadOrExit, baseLang } = require('./languages');
const LANGS = loadOrExit('BUILD FAILED');
const VERSIONS = LANGS.versions;
const SHOW_RIBBON = LANGS.showConceptRibbon;               // concept ribbon switch (default on)
const SHOW_HISTORY = LANGS.showHistory;                    // "Our Story" (#historia) switch (default on); off = section, menu entry, hero button and its photo are not built
const STRINGS = LANGS.strings;
// Fallback font families are requested only when a published version needs them: EB Garamond for Greek,
// Fira Sans Extra Condensed for Greek and Cyrillic (Serbian is Latin script here, so only mk).
const needs = c => VERSIONS.some(v => baseLang(v.code) === c);
const FONTS = 'https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700'
  + (needs('el') || needs('mk') ? '&family=Fira+Sans+Extra+Condensed:wght@500;600;700' : '')
  + '&family=Source+Sans+3:wght@400;600&family=Cormorant+Garamond:ital,wght@1,500'
  + (needs('el') ? '&family=EB+Garamond:ital,wght@1,500' : '')
  + '&display=swap';
const DEFAULT = LANGS.defaultVersion;                      // first entry, built at the site root
const BYCODE = Object.fromEntries(VERSIONS.map(v => [v.code, v]));
const rtlAttr = v => LANGS.isRtl(v) ? ' dir="rtl"' : '';

// ---------- Photos (copies in site/assets/img; originals in design/ untouched). ----------
// Alt text and captions are strings photoN.alt / photoN.caption (copy deck 18.6 numbering, 19.3.13).
// The one-page site uses two: the bay (hero banner) and the shared meal (beside the history text, only when showHistory is on).
// The other four stay listed (files, crops and reviewed alt text kept) so one can be swapped in.
const IMG = {
  bay: { n: 1, file: 'sarande-bay.jpg', w: 1280, h: 1280 },
  beach: { n: 2, file: 'beach-group.jpg', w: 2048, h: 2048 },
  baptism: { n: 3, file: 'baptism.jpg', w: 2048, h: 2048 },
  meal: { n: 4, file: 'shared-meal.jpg', w: 1200, h: 1600 },
  kids: { n: 5, file: 'kids-group.jpg', w: 1632, h: 753 },
  gifts: { n: 6, file: 'gift-boxes.jpg', w: 2048, h: 1536 },
};

// ---------- The page ----------
// One page per version. Its sections, in page order, with the "on this page" menu label for each.
// The ids are the anchor names (#oraret ...): the same in every language. The checks list the same ids.
const PAGE = { file: 'index.html', title: 'title.home', meta: 'meta.home' };
const SECTIONS = [
  { id: 'oraret', jump: 'jump.times' },
  { id: 'adresa', jump: 'jump.where' },
  { id: 'pastori', jump: 'jump.pastor' },
  ...(SHOW_HISTORY ? [{ id: 'historia', jump: 'jump.history' }] : []),
  { id: 'besimi', jump: 'jump.faith' },
  { id: 'vush', jump: 'jump.vush' },
  { id: 'ngjarjet', jump: 'jump.club' },
  { id: 'pyetje', jump: 'jump.faq' },
  { id: 'kontakt', jump: 'jump.contact' },
];
// Pages retired by KJT-SI-004. After a good build these exact files are deleted from every
// PUBLISHED version folder, so no stale inner page is left behind. Only these names; nothing else.
const RETIRED = ['rreth-nesh.html', 'sherbesat.html', 'predikimet.html', 'ngjarjet.html', 'kontakt.html', 'planifikoni-viziten.html'];

// Missing keys (any version) are collected here, never thrown mid-build; see the end of the file.
const MISSING = [];
const RENDERED = [];            // { dir, file, html }: the pages and sitemap.xml; nothing is written until every page rendered cleanly
function lookup(code, k) {
  const T = STRINGS[code];
  if (typeof T[k] === 'string') return T[k];
  MISSING.push({ lang: code, file: BYCODE[code].strings, key: k });
  return `[MISSING: ${k}]`;
}

function build(version) {
  const lang = version.code;
  // OTHER: this version is not in the default version's language (English today; any later
  // non-Albanian language too). Albanian names on its pages are tagged with the default lang, and
  // the Albanian church name and address on the page are tagged with the default lang (no translation band).
  const OTHER = baseLang(lang) !== baseLang(DEFAULT.code);
  const DLANG = DEFAULT.code;
  const DIR = version.dir;          // '' for the root (default) version
  const UP = DIR ? '../' : '';      // from this version's folder back to site/
  const raw = k => lookup(lang, k);
  // a(): plain text for attributes.  h(): body HTML (church name tagged with the default lang on OTHER pages).
  const esc = s => s.replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const a = k => esc(raw(k));
  const h = k => {
    let s = raw(k).replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    if (OTHER) s = s.replace(/Kisha Jeta Triumfale/g, `<span lang="${DLANG}">Kisha Jeta Triumfale</span>`)
      .replace(/(?<!Kisha )Jeta Triumfale/g, `<span lang="${DLANG}">Jeta Triumfale</span>`);
    return s;
  };
  const assets = UP + 'assets/';
  // Relative link from this version's folder to the page in version v (opens from disk).
  const hrefFor = v => v.dir === DIR ? PAGE.file : UP + (v.dir ? v.dir + '/' : '') + PAGE.file;
  // Church name and town in the header and footer. A version may give its own (keys brand.name / brand.city,
  // today English: 'Triumphant Life Church' / 'Saranda'). Versions without those keys show the Albanian name and
  // town, tagged with the default language on a non-Albanian page (the old behaviour, unchanged).
  const own = k => typeof STRINGS[lang][k] === 'string';
  const BRAND_OWN = own('brand.name') && own('brand.city');
  const brandName = BRAND_OWN ? esc(raw('brand.name')) : 'Kisha Jeta Triumfale';
  const brandCity = BRAND_OWN ? esc(raw('brand.city')) : 'Sarandë';
  const brandLang = OTHER && !BRAND_OWN ? ` lang="${DLANG}"` : '';
  // The Albanian name as written on the church sign: only a version that has loc.sign_name shows it, once,
  // as the first line of the address block in #adresa, marked with the default (Albanian) language.
  const signName = () => own('loc.sign_name') ? `<span class="sign-name" lang="${DLANG}">${esc(raw('loc.sign_name'))}</span><br>` : '';
  const ic = (name, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;
  // Street name: Albanian in every version (18.4.1.c)
  const street = () => OTHER ? `<span lang="${DLANG}">${h('loc.address')}</span>` : h('loc.address');
  // Tap-to-call and email links (shown text from the strings; link targets from tools/contact-links.js)
  const phoneLink = () => `<a href="${TEL}" class="contact-link">${h('loc.phone')}</a>`;
  const emailLink = () => `<a href="${MAILTO}" class="contact-link">${h('loc.email')}</a>`;
  // Every link to another site goes through extLink (Rob, KJT-SI-004 edit 13): it opens in a new tab
  // (target="_blank" rel="noopener noreferrer") and ends with a visually hidden a11y.new_tab note so a
  // screen reader says so. `attrs` = extra attributes (class, hreflang, lang, data-*). If the link has
  // its own lang (e.g. the Albanian name on the English page), the note is marked with the page's lang.
  // Internal links (#jumps, language menu, other versions), tel: and mailto: never use it.
  const extLink = (href, inner, attrs = '') => {
    const noteLang = /\slang="/.test(attrs) ? ` lang="${lang}"` : '';
    return `<a href="${href}"${attrs} target="_blank" rel="noopener noreferrer">${inner}<span class="vh"${noteLang}> ${h('a11y.new_tab')}</span></a>`;
  };

  // <img>: local copy only, alt from the deck, intrinsic width/height.
  //   eager: the hero (fetchpriority high). Everything else is lazy.
  function img(key, { cls = '', eager = false } = {}) {
    const p = IMG[key];
    const load = eager ? ' fetchpriority="high"' : ' loading="lazy"';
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

  // Pastor photo (Rob, KJT-SI-004 edit 15; photo replaced in edit 19): a REAL cropped file, not a CSS
  // crop. Source since edit 19: design/elmas.jpg (untouched), which also shows another person's hand and
  // forearm; the file is cropped (source box x86 y28 432x540) so only Pastor Elmas Shehu is in it.
  // Re-encoded through a browser canvas, so it carries no EXIF/GPS. alt = pastor.photo.alt.
  const PASTOR = { file: 'pastor-elmas-shehu.jpg', w: 432, h: 540 };
  const pastorImg = () => `<img src="${assets}img/${PASTOR.file}" alt="${a('pastor.photo.alt')}" width="${PASTOR.w}" height="${PASTOR.h}" loading="lazy" decoding="async">`;

  // Event tile address (Rob, KJT-SI-004 edit 14: English Club; KJT-17: Prayer Group too): one line under the place, loc.address + ", " +
  // loc.city (the same keys as #adresa), with a small map pin. Pin + address are ONE link to MAP_OPEN in a
  // new tab (extLink). Its accessible name is the visible address (+ the hidden new-tab note); the pin is
  // aria-hidden and there is no aria-label (WCAG 2.5.3). Inline SVG in currentColor: works in light and dark.
  const pinSvg = '<svg class="club-pin" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path d="M12 21.5s-7-7.2-7-12a7 7 0 0 1 14 0c0 4.8-7 12-7 12z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5" fill="currentColor"/></svg>';
  const clubAddr = () => extLink(MAPS, `${pinSvg}<span class="club-addr-text">${street()}, ${h('loc.city')}</span>`, ' class="club-addr-link" data-club-map');

  // Placeholder text (no real text yet). The lorem is hidden from screen readers (an Albanian voice
  // reading Latin is noise); they hear ph.sr_note instead. Sighted readers see the lorem plus the
  // small ph.flag, so nobody takes it for church fact. Lorem never names people, dates or places.
  function placeholder(keys = ['ph.lorem1', 'ph.lorem2']) {
    return `<div class="ph">
          <p class="vh">${h('ph.sr_note')}</p>
${keys.map(k => `          <p class="ph-text" lang="la" aria-hidden="true">${h(k)}</p>`).join('\n')}
          <p class="flag ph-flag" aria-hidden="true">${h('ph.flag')}</p>
        </div>`;
  }

  function sprite() {
    return `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="i-pin" viewBox="0 0 32 32"><path d="M16 28s-8-8.5-8-14a8 8 0 0 1 16 0c0 5.5-8 14-8 14z"/><circle cx="16" cy="14" r="3"/></symbol>
    <symbol id="i-phone" viewBox="0 0 32 32"><path d="M9 5h5l2 6-3 2a14 14 0 0 0 6 6l2-3 6 2v5a2 2 0 0 1-2 2C14 25 7 18 7 7a2 2 0 0 1 2-2z"/></symbol>
    <symbol id="i-mail" viewBox="0 0 32 32"><path d="M5 8h22v16H5zM5 9l11 8 11-8"/></symbol>
    <symbol id="i-info" viewBox="0 0 32 32"><circle cx="16" cy="16" r="11"/><path d="M16 15v7M16 10.5v.5"/></symbol>
    <symbol id="i-up" viewBox="0 0 32 32"><path d="M16 26V7M8 15l8-8 8 8"/></symbol>
    <symbol id="i-globe" viewBox="0 0 32 32"><circle cx="16" cy="16" r="11"/><path d="M5 16h22M16 5c3 3.2 4.5 7 4.5 11S19 23.8 16 27M16 5c-3 3.2-4.5 7-4.5 11S13 23.8 16 27"/></symbol>
    <symbol id="i-cross" viewBox="0 0 32 32"><path d="M16 4v24M9 11h14"/></symbol>
  </defs>
</svg>`;
  }

  // Concept ribbon: everything behind the one class .concept-ribbon.
  // Switch it off with "showConceptRibbon": false in tools/strings/languages.json, then rebuild.
  function ribbon() {
    if (!SHOW_RIBBON) return '';
    return `  <section class="concept-ribbon" aria-label="${a('ribbon.aria')}">
    <p><span class="cr-long"><strong>${h('ribbon.label')}</strong> · ${h('ribbon.rest')}</span><span class="cr-short" aria-hidden="true"><strong>${h('ribbon.label')}</strong> · ${h('ribbon.short_rest')}</span></p>
  </section>

`;
  }

  // Unchecked-translation notice (KJT-GL-003): only on versions with "nativeReviewed": false in
  // languages.json. First thing in <main>. Strings review.notice + review.link (required only in
  // those versions' files). The link goes to the page in the default version; hreflang names the
  // default language. (No lang="" on the link: its words are in this page's language.) data-lang-pick: a
  // click on it is remembered like a dropdown pick (site.js), so the root page does not send the visitor back.
  function reviewNote() {
    if (LANGS.isReviewed(version)) return '';
    return `<div class="review-note" role="note" data-review-note>
      <div class="wrap">
        ${ic('info', 'ic ic-sm')}
        <p>${h('review.notice')} <a href="${hrefFor(DEFAULT)}" hreflang="${DLANG}" class="inline-link" data-lang-pick>${h('review.link')}</a></p>
      </div>
    </div>
`;
  }

  // Language dropdown (KJT-GL-003): one <details> disclosure, the same in every version.
  //   - Button (summary): globe, the word for "Language" (visible in the phone menu, visually hidden
  //     in the wide header) and the current language's own name. Accessible name, e.g.
  //     "Gjuha: Shqip · toskërisht" / "Language: English"; it contains the visible text (WCAG 2.5.3).
  //   - List: one real link per version, in languages.json order, each to that version's page,
  //     named in its own language (lang + hreflang, dir="rtl" if needed). The current one
  //     has aria-current="true" and a visible check mark. data-lang-pick marks the links whose click
  //     site.js remembers (these and the review notice's link; never any other link with hreflang).
  //   - Works with no JS (native <details>). site.js adds: Escape closes and returns focus to the
  //     button, a click outside closes, tabbing out of the list closes.
  function langSwitch() {
    const items = VERSIONS.map(v => `<li><a href="${hrefFor(v)}" lang="${v.code}" hreflang="${v.code}" data-lang-pick${rtlAttr(v)}${v.code === lang ? ' aria-current="true"' : ''}><svg class="lang-check" viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3 8.5l3.2 3.2L13 4.5"/></svg><span class="lang-name">${esc(v.full)}</span></a></li>`);
    return `<details class="lang" data-lang-menu>
            <summary class="lang-btn">${ic('globe', 'ic lang-globe')}<span class="lang-word">${h('lang.label')}:</span> <span class="lang-cur" lang="${lang}"${rtlAttr(version)}>${esc(version.full)}</span><svg class="lang-caret" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2 4l4 4 4-4"/></svg></summary>
            <ul class="lang-list" id="lang-list" aria-label="${a('lang.group_label')}">
              ${items.join('\n              ')}
            </ul>
          </details>`;
  }

  // Header: church name, language dropdown, and the "on this page" jump menu (in-page anchors).
  // Wide screens: name + language on the first row, the jump menu on a second row.
  // Below 1100px the language button and then the jump menu sit in the sheet behind the menu button.
  // The language dropdown comes BEFORE the jump menu in the source: that is the visual order on
  // wide screens, and in the phone sheet tabbing past the last language lands on a jump link
  // (the page behind the open sheet is inert, so nothing after the sheet can take focus).
  function header() {
    const items = SECTIONS.map(s => `<li><a href="#${s.id}">${h(s.jump)}</a></li>`).join('\n              ');
    return `<header class="site-header">
    <div class="bar">
      <a href="${PAGE.file}" class="brand"><span class="wm"${brandLang}><span class="wm-a">${brandName}</span><span class="wm-b">${brandCity}</span></span></a>
      <button type="button" class="menu-btn" aria-expanded="false" aria-controls="site-menu" aria-label="${a('header.menu_btn')}">
        <svg class="i-open" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" focusable="false"><path d="M3 7h20M3 13h20M3 19h20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>
        <svg class="i-close" width="26" height="26" viewBox="0 0 26 26" aria-hidden="true" focusable="false"><path d="M6 6l14 14M20 6L6 20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none"/></svg>
      </button>
      <div class="site-menu" id="site-menu">
        <div class="bar-end">
          ${langSwitch()}
        </div>
        <nav class="jump" aria-labelledby="jump-label">
          <p class="jump-label" id="jump-label">${h('jump.label')}</p>
          <ul class="nav-list">
              ${items}
          </ul>
        </nav>
      </div>
    </div>
  </header>`;
  }

  // Footer, kept short: service time, contact data, Facebook.
  // "Back to top" links to #top, which is the <body> (KJT-SI-004 item 17). Never put id="top" on the
  // sticky header: a sticky element always sits at the top of the screen, so the browser thinks it is
  // already in view and moves the page only by the scroll margin (76px phone, 148px wide). Works without JS.
  function footer() {
    return `<footer class="site-footer on-black">
    <div class="wrap">
      <div class="foot-brand">
        <div class="txt">
          <p class="wm1"${brandLang}>${brandName}</p>
          <p class="wm2"${brandLang}>${brandCity}</p>
          <p class="tagline">${h('footer.tagline')}</p>
        </div>
      </div>
      <div class="foot-cols">
        <div>
          <h2>${h('footer.col_times')}</h2>
          <p class="foot-time">${h('footer.times_line')}</p>
          <p class="foot-trans">${ic('globe', 'ic ic-sm')}<span>${h('trans.short')}</span></p>
        </div>
        <div>
          <h2>${h('footer.col_contact')}</h2>
          <address>
            <p>${h('loc.label_address')}: ${street()}<br>${h('loc.city')}</p>
            <p>${h('loc.label_phone')}: ${phoneLink()}</p>
            <p>${h('loc.label_email')}: ${emailLink()}</p>
          </address>
        </div>
        <div>
          <h2>${h('footer.col_follow')}</h2>
          <ul>
            <li>${extLink(FB, h('loc.btn_facebook'))}</li>
          </ul>
        </div>
      </div>
      <div class="foot-bottom">
        <p>${h('footer.copyright')}</p>
        <a href="#top" class="to-top">${h('top.link')} ${ic('up', 'ic ic-sm')}</a>
      </div>
    </div>
  </footer>`;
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

  // Map panel, click-to-load (KJT-SI-004 edit 9, compliance ruling 1). On load the page shows only the
  // drawn stand-in below: NOTHING is requested from Google. Under it: the "Show map" button with the
  // one-line note (map.notice) (the "Open in Google Maps" button sits in the left column, outside this panel).
  // site.js un-hides the button and the note; pressing the button swaps the stand-in for Google's
  // iframe (src = data-map-src, title = data-map-title, loading lazy). Not remembered: every page view
  // starts with the stand-in again. Without JS the button and note stay hidden.
  function mapPanel() {
    return `<div class="map-panel" data-map>
          <div class="map-frame" data-map-frame data-map-src="${MAP_EMBED}" data-map-title="${a('map.title')}">
            ${mapStandIn()}
          </div>
          <div class="map-actions">
            <button type="button" class="btn btn-secondary map-show" data-map-show hidden>${ic('pin', 'ic ic-sm')}${h('map.show_btn')}</button>
          </div>
          <p class="map-note" data-map-note hidden>${ic('info', 'ic ic-sm')}<span>${h('map.notice')}</span></p>
        </div>`;
  }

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

  // A labelled section: <section id> + its h2 (aria-labelledby). The warm background (alt) comes from the
  // position among the sections actually built (1st, 3rd, ... are warm), so the bands keep alternating
  // when an optional section (history) is switched off.
  let secN = 0;
  const sec = (id, inner) => `<section class="sec${secN++ % 2 === 0 ? ' alt' : ''}" id="${id}" aria-labelledby="${id}-h">
${inner}
    </section>`;
  // FAQ question 1 (dress code): a structured answer from plain-text keys pv.faq.a1.*. Every value goes through h()
  // (escaped); a missing key is collected in MISSING by lookup() and fails the build loudly, never "undefined".
  // The title is a bold paragraph, not a heading, so the jump menu and heading outline stay as they are.
  const faqDressAnswer = () => {
    const verseLang = own('pv.faq.a1.verse_lang') ? raw('pv.faq.a1.verse_lang') : '';
    const vAttr = verseLang && verseLang !== lang ? ` lang="${esc(verseLang)}"` : '';
    return `<div class="answer">
                <p class="answer-title"><strong>${h('pv.faq.a1.title')}</strong></p>
                <p>${h('pv.faq.a1.p1')}</p>
                <p>${h('pv.faq.a1.p2')}</p>
                <ul>
                  <li>${h('pv.faq.a1.li1')}</li>
                  <li>${h('pv.faq.a1.li2')}</li>
                  <li>${h('pv.faq.a1.li3')}</li>
                  <li>${h('pv.faq.a1.li4')}</li>
                </ul>
                <p><strong>${h('pv.faq.a1.principle_label')}</strong> ${h('pv.faq.a1.principle')}</p>
                <blockquote class="answer-verse"${vAttr}>
                  <p>${h('pv.faq.a1.verse')}</p>
                  <footer>&ndash; <cite>${h('pv.faq.a1.verse_ref')}</cite></footer>
                </blockquote>
              </div>`;
  };
  const h2 = (id, key) => `<h2 class="t-h2" id="${id}-h">${h(key)}</h2>`;

  // VUSH text: the strings stay plain; the build links the FIRST mention of Gjerasim Qiriazi (any word
  // form, e.g. Gheg "Gjerasim Qiriazit": the whole word is the link text) to his sq.wikipedia page.
  // New tab (extLink), same look as the vush.al link. A text with no mention at all fails the build.
  let qiriaziLinked = false;
  const vushP = k => {
    let s = h(k);
    if (!qiriaziLinked) s = s.replace(/Gjerasim Qiriazi\p{L}*/u, m => {
      qiriaziLinked = true;
      return extLink(QIRIAZI, m, ` hreflang="${DLANG}"${OTHER ? ` lang="${DLANG}"` : ''} class="inline-link"`);
    });
    return s;
  };
  const vushText = [1, 2, 3, 4].map(i => `          <p>${vushP('vush.text' + i)}</p>`).join('\n');
  if (!qiriaziLinked) MISSING.push({ lang, file: version.strings, key: 'vush.text1-4 (no "Gjerasim Qiriazi" to link)' });

  // Statement of Faith: VUSH's own text, quoted word for word in ONE <blockquote> (cite = the PDF),
  // with the credit line and the PDF link right under it. The topic labels and numbers are ours and
  // are styled as small labels, not as quoted text. Albanian pages that are not the default (Gheg)
  // show the standard Albanian quote unchanged, marked lang="sq" (their labels keep the page language).
  // Non-Albanian pages (English) show the translation plus faith.translation_note.
  const quoteLang = (!OTHER && lang !== DLANG) ? ` lang="${DLANG}"` : '';
  const topicLang = quoteLang ? ` lang="${lang}"` : '';

  // ---------- page body ----------
  const body = () => `<section class="hero on-black" id="ballina" aria-labelledby="page-title">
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
            <a href="#oraret" class="btn btn-primary">${h('hero.btn_primary')}</a>
${SHOW_HISTORY ? `            <a href="#historia" class="btn btn-secondary">${h('hero.btn_secondary')}</a>
` : ''}          </div>
        </div>
      </div>
    </section>
    ${sec('oraret', `      <div class="wrap grid-2">
        <div>
          ${h2('oraret', 'service.heading')}
        </div>
        ${timesCard()}
      </div>`)}

    ${sec('adresa', `      <div class="wrap grid-2">
        <div>
          ${h2('adresa', 'loc.heading')}
          <ul class="info" style="margin-top:28px">
            <li>${ic('pin')}<div class="val"><span class="lbl">${h('loc.label_address')}</span><br>${signName()}${street()}<br>${h('loc.city')}</div></li>
          </ul>
          <div class="btn-row" style="margin-top:28px">
            ${extLink(MAPS, `${ic('pin', 'ic ic-sm')}${h('map.open_link')}`, ' class="btn btn-primary" data-directions')}
          </div>
        </div>
        ${mapPanel()}
      </div>`)}

    ${sec('pastori', `      <div class="wrap">
        ${h2('pastori', 'pastor.heading')}
        <div class="pastor">
          <div class="pastor-photo">${pastorImg()}</div>
          <div class="pastor-text">
            <h3 class="t-h3 pastor-name">${h('pastor.name')}</h3>
            <p class="pastor-title">${h('pastor.title')}</p>
            <p class="t-body">${h('pastor.bio1')}</p>
            <p class="t-body">${h('pastor.bio2')}</p>
            <p class="t-body">${h('pastor.bio3')}</p>
          </div>
        </div>
      </div>`)}${!SHOW_HISTORY ? '' : `

    ${sec('historia', `      <div class="wrap grid-2 center">
        <div class="prose">
          ${h2('historia', 'about.story.heading')}
          ${placeholder()}
        </div>
        ${photo('meal', 'meal')}
      </div>`)}`}

    ${sec('besimi', `      <div class="wrap">
        <div class="read">
          <div class="sec-head">
            ${h2('besimi', 'faith.heading')}
            <p class="t-lead">${h('faith.lead')}</p>
          </div>
          <blockquote class="faith-quote" cite="${FAITH_PDF}"${quoteLang}>
            <p class="faith-intro">${h('faith.we_believe')}</p>
            <ol class="beliefs">
${FAITH_ITEMS.map(i => `              <li><p class="faith-topic"${topicLang}>${h(`about.beliefs.item${i}`)}</p><p class="faith-text">${h(`faith.text${i}`)}</p></li>`).join('\n')}
            </ol>
          </blockquote>
${OTHER ? `          <p class="faith-note">${h('faith.translation_note')}</p>\n` : ''}          <p class="faith-source">${h('faith.source')}</p>
          <p class="faith-link">${extLink(FAITH_PDF, h('faith.link_label'), ' class="inline-link"')}</p>
        </div>
      </div>`)}

    ${sec('vush', `      <div class="wrap">
        <div class="read prose">
          ${h2('vush', 'vush.heading')}
          ${extLink('https://vush.al/', `<img src="${assets}img/vush-logo.jpg" width="1411" height="656" decoding="async" alt="${a('vush.logo_alt')}" loading="lazy">`, ' class="vush-logo"')}
${vushText}
          <p class="vush-link">${extLink('https://vush.al/', h('vush.link_label'), ' class="inline-link"')}</p>
          <p class="vush-source">${h('vush.source')}</p>
          <p class="member">${ic('cross', 'ic ic-sm')}<span>${h('about.vush')}</span></p>
        </div>
      </div>`)}

    ${sec('ngjarjet', `      <div class="wrap">
        <div class="sec-head">
          ${h2('ngjarjet', 'events.heading')}
        </div>
        <div class="grid-2">
          <div class="times">
            <h3 class="t-h3">${h('events.prayer.name')}</h3>
            <dl>
              <div><dt>${h('service.label_day')}</dt><dd>${h('events.prayer.day')}</dd></div>
              <div><dt>${h('service.label_time')}</dt><dd>${h('events.prayer.time')}</dd></div>
              <div class="wide"><dt>${h('club.label_place')}</dt><dd>${h('club.place')}</dd><dd class="club-addr">${clubAddr()}</dd></div>
            </dl>
          </div>
          <div class="times">
            <h3 class="t-h3">${h('club.heading')}</h3>
            <p>${h('club.text')}</p>
            <dl>
              <div><dt>${h('service.label_day')}</dt><dd>${h('club.day')}</dd></div>
              <div><dt>${h('service.label_time')}</dt><dd>${h('club.time')}</dd></div>
              <div class="wide"><dt>${h('club.label_place')}</dt><dd>${h('club.place')}</dd><dd class="club-addr">${clubAddr()}</dd></div>
            </dl>
          </div>
        </div>
      </div>`)}

    ${sec('pyetje', `      <div class="wrap">
        <div class="read">
          <div class="sec-head">
            ${h2('pyetje', 'pv.faq.heading')}
          </div>
          <div class="faq">
            <details open>
              <summary>${h('pv.faq.q5')}</summary>
              <div class="answer"><p>${h('pv.faq.a5')}</p></div>
            </details>
${[1, 2, 3, 4].map(i => `            <details>
              <summary>${h(`pv.faq.q${i}`)}</summary>
              ${i === 1 ? faqDressAnswer() : `<div class="answer"><p>${h(`pv.faq.a${i}`)}</p></div>`}
            </details>`).join('\n')}
          </div>
        </div>
      </div>`)}

    ${sec('kontakt', `      <div class="wrap grid-2">
        <div>
          ${h2('kontakt', 'footer.col_contact')}
          <p class="t-lead">${h('contact.subtitle')}</p>
        </div>
        <div>
          <ul class="info">
            <li>${ic('pin')}<div class="val"><span class="lbl">${h('loc.label_address')}</span><br>${street()}<br>${h('loc.city')}</div></li>
            <li>${ic('phone')}<div class="val"><span class="lbl">${h('loc.label_phone')}</span><br>${phoneLink()}</div></li>
            <li>${ic('mail')}<div class="val"><span class="lbl">${h('loc.label_email')}</span><br>${emailLink()}</div></li>
          </ul>
          <div class="btn-row" style="margin-top:28px">
            ${extLink(FB, h('loc.btn_facebook'), ' class="btn btn-secondary"')}
          </div>
        </div>
      </div>`)}`;

  // ---------- page shell ----------
  // The page's canonical address, then one alternate per version with a Google-supported code plus
  // x-default -> the root (default) page (copy deck 19.1.3.d). All absolute. See googleCode above.
  const alternate = (code, v) => `<link rel="alternate" hreflang="${code}" href="${pageUrl(v)}">`;
  const headLinks = [`<link rel="canonical" href="${pageUrl(version)}">`]
    .concat(googleCode(lang) ? VERSIONS.filter(v => googleCode(v.code)).map(v => alternate(v.code, v))
      .concat(alternate('x-default', DEFAULT)) : []).join('\n');
  // Remembered language (KJT-SI-004 edit 10, compliance ruling 2). Fixed tables written by the build
  // from the PUBLISHED versions only (held languages can never appear), read by site.js:
  //   data-lang-codes     every page: the codes a dropdown pick may store (the stored value comes
  //                       from this list, never from anything else)
  //   data-lang-redirect  the default (root) page ONLY: code=relative page for every other version.
  //                       site.js sends a visitor whose stored pick is one of these codes to that
  //                       page. No other page redirects, so every page stays reachable by direct link.
  const langCodes = ` data-lang-codes="${VERSIONS.map(v => v.code).join(' ')}"`;
  const langRedirect = version === DEFAULT
    ? ` data-lang-redirect="${VERSIONS.filter(v => v !== DEFAULT).map(v => `${v.code}=${v.dir}/${PAGE.file}`).join(' ')}"` : '';
  const html = `<!doctype html>
<html lang="${lang}"${rtlAttr(version)}${langCodes}${langRedirect}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${a(PAGE.title)}</title>
<meta name="description" content="${a(PAGE.meta)}">
${headLinks}
<script src="${assets}site.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${FONTS}">
<link rel="stylesheet" href="${assets}style.css">
</head>
<body id="top">
  <a class="skip" href="#main">${h('skip.link')}</a>
  ${sprite()}

${ribbon()}  ${header()}

  <main id="main" tabindex="-1">
    ${reviewNote()}${body()}
  </main>

  ${footer()}
</body>
</html>
`;
  RENDERED.push({ dir: DIR ? path.join(OUT, DIR) : OUT, file: PAGE.file, html });
}

for (const v of VERSIONS) build(v);

// All-or-nothing: any missing key in any published strings file stops the build before a single file is written.
if (MISSING.length) {
  const byFile = new Map();
  for (const m of MISSING) {
    if (!byFile.has(m.file)) byFile.set(m.file, { lang: m.lang, keys: new Set() });
    byFile.get(m.file).keys.add(m.key);
  }
  const total = [...byFile.values()].reduce((n, x) => n + x.keys.size, 0);
  console.error(`BUILD FAILED: ${total} key(s) missing in ${byFile.size} strings file(s). Nothing was written.`);
  for (const [file, x] of byFile) console.error(`  tools/strings/${file} (${x.lang}): ${[...x.keys].join(', ')}`);
  process.exit(1);
}
// sitemap.xml: one <url> per published version, in languages.json order. No lastmod/changefreq/priority.
RENDERED.push({ dir: OUT, file: 'sitemap.xml', html: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${VERSIONS.map(v => `  <url><loc>${pageUrl(v)}</loc></url>`).join('\n')}
</urlset>
` });

// Write phase. Loop rule: every file gets its own try/catch and the loop carries on.
// Atomic swap: each file is written to <name>.tmp first; the renames happen only if EVERY temp write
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
  const swapped = TEMPS.filter(t => t.done).length;
  console.error(`BUILD FAILED: ${FAILED.length} of ${RENDERED.length} file(s) could not be written. ${swapped === 0 ? 'Nothing was swapped in.' : `${swapped} of ${TEMPS.length} file(s) WERE already swapped in (site is now mixed old/new); fix the listed files and rebuild.`}`);
  for (const f of FAILED) console.error(`  ${f.target}: ${f.error}`);
  process.exit(1);
}
// Unpublished versions: remove any generated folder they left in site/ (only folders named by an
// unpublished entry in languages.json, and only when no published version uses the same folder).
const LIVE_DIRS = new Set(VERSIONS.map(v => v.dir));
const REMOVED = [];
let dirFails = 0;
for (const v of LANGS.allVersions) {
  if (!v.dir || LIVE_DIRS.has(v.dir) || VERSIONS.includes(v)) continue;
  const d = path.join(OUT, v.dir);
  try {
    if (fs.existsSync(d)) {
      // Only a folder holding nothing but generated pages is removed; anything else is left and reported.
      const stray = fs.readdirSync(d).filter(n => n !== PAGE.file && !RETIRED.includes(n));
      if (stray.length) throw new Error('holds files this build did not generate (' + stray.slice(0, 3).join(', ') + '), left in place');
      fs.rmSync(d, { recursive: true, force: true }); REMOVED.push(v.dir);
    }
  }
  catch (e) { dirFails++; console.error('could not remove unpublished folder ' + d + ': ' + e.message); }
}
if (REMOVED.length) console.log('removed unpublished version folders: ' + REMOVED.join(', '));
// Retired inner pages: delete only the RETIRED file names, only inside published version folders.
// Loop rule: one failed delete is reported and the rest carry on.
const STALE = [];
let staleFails = 0;
for (const v of VERSIONS) {
  for (const name of RETIRED) {
    const f = path.join(OUT, v.dir, name);
    try { if (fs.existsSync(f)) { fs.rmSync(f, { force: true }); STALE.push(path.relative(OUT, f).replace(/\\/g, '/')); } }
    catch (e) { staleFails++; console.error('could not remove retired page ' + f + ': ' + e.message); }
  }
}
if (STALE.length) console.log(`removed ${STALE.length} retired page(s): ${STALE.join(', ')}`);

const WRITTEN = TEMPS.filter(t => t.done && t.target.endsWith('.html')).length;
console.log(`built ${WRITTEN} pages (1 page x ${VERSIONS.length} versions: ${VERSIONS.map(v => (v.dir || 'root') + '=' + v.code).join(', ')}) and sitemap.xml into`, OUT);
console.log('strings: every key the page uses is present in every published strings file.');
if (staleFails || dirFails) { console.error(`BUILD INCOMPLETE: ${staleFails} retired page(s) and ${dirFails} unpublished folder(s) could not be removed (see above).`); process.exit(1); }
