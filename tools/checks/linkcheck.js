'use strict';
// Static checks for the built site (links, images, a11y basics, every language version).
// Since KJT-SI-004 the site is ONE scrolling page (index.html) per language: the checks below also
// cover its sections, the "on this page" jump menu, the placeholder-text blocks and the pastor
// photo stand-in, and fail if any retired inner page (or any other stray .html) is left behind.
// The language versions come only from tools/strings/languages.json (via tools/languages.js).
// Run from the repo root:  node tools/checks/linkcheck.js [siteDir]   (default: site/)
// Exit code: 0 = no problems, 1 = at least one problem (so scripts and CI can rely on it).
const fs = require('fs'), path = require('path');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'site'));
const LANGS = require('../languages').loadOrExit('linkcheck');
const VERSIONS = LANGS.versions;
const DEFAULT = LANGS.defaultVersion;
const STRINGS = LANGS.strings;
const SHOW_RIBBON = LANGS.showConceptRibbon;
const KNOWN_PAGES = ['index.html'];
// The page's sections, in page order (same ids in every language; tools/build-site.js SECTIONS).
const SECTIONS = ['oraret', 'adresa', 'pastori', 'historia', 'besimi', 'vush', 'klubi', 'pyetje', 'kontakt'];
// Sections that must hold a placeholder block (no real text yet). The rule is property-based: every
// .ph block carries its own flag + screen-reader note, and every ph-text sits inside one.
const PLACEHOLDER_SECTIONS = ['historia', 'besimi', 'vush', 'klubi', 'pyetje'];
const IMGDIR = path.join(SITE, 'assets', 'img');
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (p.endsWith('.html')) files.push(p); } })(SITE);
const ALLOWED = [
  /^https:\/\/fonts\.googleapis\.com(\/|$)/,
  /^https:\/\/fonts\.gstatic\.com$/,
  /^https:\/\/www\.facebook\.com\/profile\.php\?id=100082502967281$/,
  /^https:\/\/www\.google\.com\/maps\/search\/\?api=1&amp;query=Sarand%C3%AB%2C%20Albania$/,
];
let refs = 0, imgs = 0, problems = [];
const ids = {};
for (const f of files) { const s = fs.readFileSync(f, 'utf8'); ids[f] = new Set([...s.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])); }
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  const rel = path.relative(SITE, f);
  for (const m of s.matchAll(/\s(href|src)="([^"]*)"/g)) {
    refs++;
    const v = m[2];
    if (v.startsWith('/')) { problems.push(`${rel}: leading slash ${v}`); continue; }
    if (/^file:/i.test(v)) { problems.push(`${rel}: file: ${v}`); continue; }
    if (/^tel:/i.test(v)) { problems.push(`${rel}: tel: link ${v}`); continue; }
    if (/^mailto:/i.test(v)) { if (!/@example\.com$/i.test(v)) problems.push(`${rel}: mailto not example.com ${v}`); continue; }
    if (/^https?:/i.test(v)) { if (!ALLOWED.some(r => r.test(v))) problems.push(`${rel}: external not allowed ${v}`); continue; }
    if (v === '' || v === '#') { problems.push(`${rel}: empty/# link`); continue; }
    const [p, hash] = v.split('#');
    let target = f;
    if (p) {
      // open-from-disk rule: page links must name a real .html file, never a folder
      if (m[1] === 'href' && !/\.(html|css)$/.test(p)) problems.push(`${rel}: href not an .html/.css file ${v}`);
      target = path.resolve(path.dirname(f), p);
      if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) { problems.push(`${rel}: missing file ${v}`); continue; }
    }
    if (hash !== undefined) {
      const set = ids[target] || new Set([...fs.readFileSync(target, 'utf8').matchAll(/\sid="([^"]+)"/g)].map(x => x[1]));
      if (!set.has(hash)) problems.push(`${rel}: missing anchor ${v}`);
    }
  }
  // every <img>: local file inside assets/img, alt (non-empty), width, height; lazy unless it is the
  // hero (fetchpriority high, above the fold)
  for (const m of s.matchAll(/<img\b([^>]*)>/g)) {
    imgs++;
    const at = m[1];
    const get = n => { const x = at.match(new RegExp('\\s' + n + '="([^"]*)"')); return x ? x[1] : null; };
    const src = get('src');
    if (!src) { problems.push(`${rel}: img without src`); continue; }
    const abs = path.resolve(path.dirname(f), src);
    if (path.dirname(abs) !== IMGDIR) problems.push(`${rel}: img not in assets/img ${src}`);
    if (!fs.existsSync(abs)) problems.push(`${rel}: img missing ${src}`);
    if (!get('alt')) problems.push(`${rel}: img alt missing/empty ${src}`);
    if (!/^\d+$/.test(get('width') || '')) problems.push(`${rel}: img width missing ${src}`);
    if (!/^\d+$/.test(get('height') || '')) problems.push(`${rel}: img height missing ${src}`);
    if (get('decoding') !== 'async') problems.push(`${rel}: img decoding!=async ${src}`);
    const isHero = /fetchpriority="high"/.test(at);
    if (isHero) { if (get('loading') === 'lazy') problems.push(`${rel}: hero img is lazy ${src}`); }
    else if (get('loading') !== 'lazy') problems.push(`${rel}: img not lazy ${src}`);
  }
  for (const m of s.matchAll(/aria-(controls|describedby|labelledby)="([^"]+)"/g)) for (const idv of m[2].split(/\s+/)) if (!ids[f].has(idv)) problems.push(`${rel}: aria-${m[1]} -> missing #${idv}`);
  const all = [...s.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]); const dup = all.filter((x, i) => all.indexOf(x) !== i); if (dup.length) problems.push(`${rel}: duplicate ids ${dup.join(',')}`);
  // skip link must be the first focusable element after <body>
  const afterBody = s.slice(s.indexOf('<body>'));
  const firstFocusable = afterBody.match(/<(a|button|input|textarea|select|summary)\b[^>]*>/);
  if (!firstFocusable || !/class="skip"/.test(firstFocusable[0])) problems.push(`${rel}: skip link is not first focusable`);
  const ribbons = (s.match(/class="concept-ribbon"/g) || []).length;
  if (SHOW_RIBBON && ribbons !== 1) problems.push(`${rel}: ribbon count ${ribbons}, expected 1`);
  if (!SHOW_RIBBON && ribbons !== 0) problems.push(`${rel}: ribbon present but showConceptRibbon is false`);
}
// ---------- every language version in languages.json (the first one at the site root) ----------
const pagesIn = d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.html')).sort() : [];
const rootPages = pagesIn(SITE);
let langChecks = 0, noteChecks = 0;
const attr = (tag, n) => { const x = tag.match(new RegExp('\\s' + n + '="([^"]*)"')); return x ? x[1] : null; };
const decode = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
// orphan check against the full walked list: any .html under site/ that is not a known page in a
// version folder. This catches a retired inner page left behind (rreth-nesh.html ...) and the
// folder of a language removed from languages.json or held with "published": false.
const EXPECTED = new Set(VERSIONS.flatMap(v => KNOWN_PAGES.map(p => path.join(SITE, v.dir, p))));
for (const f of files) if (!EXPECTED.has(f)) problems.push(`${path.relative(SITE, f)}: stale or stray .html (only ${KNOWN_PAGES.join(', ')} is built in each published language folder)`);
for (const v of VERSIONS) {
  const have = pagesIn(path.join(SITE, v.dir));
  const missing = KNOWN_PAGES.filter(f => !have.includes(f));
  if (missing.length) problems.push(`${v.dir || '(root)'}: missing pages ${missing.join(', ')}`);
}
for (const v of VERSIONS) {
  for (const f of rootPages) {
    const file = path.join(SITE, v.dir, f);
    if (!fs.existsSync(file)) continue;
    const s = fs.readFileSync(file, 'utf8');
    const rel = path.relative(SITE, file);
    const expect = w => path.join(SITE, w.dir, f);
    const resolve = href => path.resolve(path.dirname(file), href);
    langChecks++;
    const T = STRINGS[v.code];
    const rtl = LANGS.isRtl(v);
    // <html lang> matches the folder; dir="rtl" exactly when the version says textDir "rtl"
    const htmlTag = (s.match(/<html\b[^>]*>/) || [''])[0];
    if (attr(htmlTag, 'lang') !== v.code) problems.push(`${rel}: html lang="${attr(htmlTag, 'lang')}" expected "${v.code}"`);
    if ((attr(htmlTag, 'dir') === 'rtl') !== rtl) problems.push(`${rel}: html dir="${attr(htmlTag, 'dir')}" but textDir is ${rtl ? 'rtl' : 'ltr'}`);
    // head: one alternate per version + x-default (the root page), relative, pointing at the same page
    const head = s.slice(0, s.indexOf('</head>'));
    const alts = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(m => [m[1], m[2]]);
    const wantAlts = VERSIONS.map(w => [w.code, expect(w)]).concat([['x-default', expect(DEFAULT)]]);
    if (alts.length !== wantAlts.length) problems.push(`${rel}: ${alts.length} hreflang alternates, expected ${wantAlts.length}`);
    for (const [code, target] of wantAlts) {
      const got = alts.find(x => x[0] === code);
      if (!got) { problems.push(`${rel}: no hreflang="${code}" alternate`); continue; }
      if (/^(\/|https?:)/.test(got[1])) problems.push(`${rel}: alternate ${code} not relative: ${got[1]}`);
      if (resolve(got[1]) !== target) problems.push(`${rel}: alternate ${code} -> ${got[1]} (expected ${path.relative(SITE, target)})`);
    }
    // language dropdown: exactly one <details data-lang-menu>, no leftovers of the old switcher
    const boxes = s.match(/<details class="lang" data-lang-menu>[\s\S]*?<\/details>/g) || [];
    if (boxes.length !== 1) problems.push(`${rel}: ${boxes.length} language dropdowns, expected 1`);
    if (/class="lang-short"|class="lang-full"|role="group"/.test(s)) problems.push(`${rel}: old language switcher markup still present`);
    const box = boxes[0] || '';
    // button: the word for "Language" in this version + the current language's own name
    const sum = (box.match(/<summary class="lang-btn">([\s\S]*?)<\/summary>/) || [])[1] || '';
    const word = (sum.match(/<span class="lang-word">([^<]*)</) || [])[1];
    const curTag = (sum.match(/<span class="lang-cur"[^>]*>/) || [''])[0];
    const cur = (sum.match(/<span class="lang-cur"[^>]*>([^<]*)<\/span>/) || [])[1];
    if (!sum) problems.push(`${rel}: dropdown has no <summary class="lang-btn">`);
    else {
      if (word === undefined || decode(word) !== T['lang.label'] + ':') problems.push(`${rel}: dropdown button word "${word}" expected lang.label + colon "${T['lang.label']}:"`);
      if (cur === undefined || decode(cur) !== v.full) problems.push(`${rel}: dropdown button shows "${cur}" expected current language "${v.full}"`);
      if (attr(curTag, 'lang') !== v.code) problems.push(`${rel}: dropdown button current name lang="${attr(curTag, 'lang')}" expected "${v.code}"`);
    }
    // list: label in this version's language, one link per version in languages.json order
    const ul = (box.match(/<ul class="lang-list"[^>]*>/) || [''])[0];
    if (!ul) problems.push(`${rel}: dropdown has no <ul class="lang-list">`);
    else if (decode(attr(ul, 'aria-label') || '') !== T['lang.group_label']) problems.push(`${rel}: dropdown list aria-label "${attr(ul, 'aria-label')}" expected lang.group_label "${T['lang.group_label']}"`);
    const links = [...box.matchAll(/<li>(<a\b[^>]*>)[\s\S]*?<span class="lang-name">([^<]*)<\/span><\/a><\/li>/g)];
    if (links.length !== VERSIONS.length) problems.push(`${rel}: dropdown has ${links.length} links, expected ${VERSIONS.length}`);
    links.forEach((m, i) => {
      const w = VERSIONS[i]; if (!w) return;
      const a = m[1], href = attr(a, 'href');
      if (attr(a, 'lang') !== w.code || attr(a, 'hreflang') !== w.code) problems.push(`${rel}: dropdown link ${i + 1} lang/hreflang ${attr(a, 'lang')}/${attr(a, 'hreflang')} expected ${w.code}`);
      if (decode(m[2]) !== w.full) problems.push(`${rel}: dropdown link ${i + 1} name "${m[2]}" expected "${w.full}"`);
      if ((attr(a, 'dir') === 'rtl') !== LANGS.isRtl(w)) problems.push(`${rel}: dropdown link ${w.code} dir="${attr(a, 'dir')}" does not match its textDir`);
      if (!href || /^(\/|https?:)/.test(href)) problems.push(`${rel}: dropdown link ${w.code} href not relative: ${href}`);
      else if (resolve(href) !== expect(w)) problems.push(`${rel}: dropdown link ${w.code} -> ${href} (expected ${path.relative(SITE, expect(w))})`);
      if ((attr(a, 'aria-current') === 'true') !== (w.code === v.code)) problems.push(`${rel}: aria-current wrong on dropdown link ${w.code}`);
    });
    if (f === 'index.html') onePage(s, rel, T);
    // Unchecked-translation notice: exactly one, first in <main>, on every page of a version with
    // "nativeReviewed": false; none on reviewed versions. Its link goes to the same page in the
    // default version, with hreflang = the default language.
    noteChecks += LANGS.isReviewed(v) ? 0 : 1;
    const notes = s.match(/<div class="review-note"[^>]*>[\s\S]*?<\/p>/g) || [];
    if (LANGS.isReviewed(v)) {
      if (notes.length || /data-review-note/.test(s)) problems.push(`${rel}: unchecked-translation notice on a reviewed version`);
    } else if (notes.length !== 1) problems.push(`${rel}: ${notes.length} unchecked-translation notices, expected 1`);
    else {
      if (!/<main id="main"[^>]*>\s*<div class="review-note"/.test(s)) problems.push(`${rel}: unchecked-translation notice is not first in <main>`);
      const na = (notes[0].match(/<a\b[^>]*>/) || [''])[0];
      const nh = attr(na, 'href');
      if (!nh) problems.push(`${rel}: unchecked-translation notice has no link`);
      else if (resolve(nh) !== expect(DEFAULT)) problems.push(`${rel}: notice link -> ${nh} (expected ${path.relative(SITE, expect(DEFAULT))})`);
      if (attr(na, 'hreflang') !== DEFAULT.code) problems.push(`${rel}: notice link hreflang="${attr(na, 'hreflang')}" expected "${DEFAULT.code}"`);
      const txt = decode(notes[0].replace(/^[\s\S]*<p>/, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
      if (txt !== `${T['review.notice']} ${T['review.link']}`.replace(/\s+/g, ' ').trim()) problems.push(`${rel}: notice text does not match review.notice + review.link`);
    }
    if (/\[(AL needed|MISSING)/.test(s)) problems.push(`${rel}: contains a missing-text placeholder`);
  }
}
// ---------- the one page: sections, jump menu, placeholders, pastor tile, no forms ----------
function onePage(s, rel, T) {
  const P = m => problems.push(`${rel}: ${m}`);
  const main = (s.match(/<main id="main"[^>]*>([\s\S]*)<\/main>/) || [])[1] || '';
  if (!main) { P('no <main id="main">'); return; }
  // sections in <main>: the hero, then exactly SECTIONS in order; each labelled by its own h2
  const secs = [...main.matchAll(/<section\b([^>]*)>/g)].map(m => m[1]);
  const ids = secs.map(x => attr(x, 'id'));
  if (ids[0] !== 'ballina' || attr(secs[0] || '', 'aria-labelledby') !== 'page-title') P('first section is not the hero (#ballina, labelled by the h1)');
  if (ids.slice(1).join(',') !== SECTIONS.join(',')) P(`sections ${ids.slice(1).join(',')} expected ${SECTIONS.join(',')}`);
  secs.slice(1).forEach(x => {
    const id = attr(x, 'id'), lab = attr(x, 'aria-labelledby');
    if (!lab) { P(`section #${id} has no aria-labelledby`); return; }
    if (!new RegExp(`<h2 class="t-h2" id="${lab}">[^<]+</h2>`).test(main)) P(`section #${id}: aria-labelledby="${lab}" is not a non-empty h2`);
  });
  // jump menu: in the header nav (labelled by the visible jump.label), one link per section, same order, in-page anchors only
  const header = (s.match(/<header class="site-header"[\s\S]*?<\/header>/) || [''])[0];
  const nav = (header.match(/<nav class="jump"[^>]*>[\s\S]*?<\/nav>/) || [''])[0];
  if (!nav) P('no jump menu (<nav class="jump">) in the header');
  else {
    const navTag = (nav.match(/<nav\b[^>]*>/) || [''])[0];
    const labId = attr(navTag, 'aria-labelledby');
    const labP = labId ? nav.match(new RegExp('<p\\b([^>]*)\\sid="' + labId + '"([^>]*)>([^<]*)</p>')) : null;
    if (!labP) P(`jump menu: aria-labelledby="${labId}" does not point at a <p> label inside the nav`);
    else {
      if (decode(labP[3]) !== T['jump.label']) P(`jump menu label "${labP[3]}" expected jump.label`);
      if (/aria-hidden/.test(labP[1] + labP[2])) P('jump menu label is aria-hidden but it names the landmark');
    }
    if (attr(navTag, 'aria-label') !== null) P('jump menu has both aria-label and aria-labelledby');
    const links = [...nav.matchAll(/<a href="([^"]*)">([^<]*)<\/a>/g)];
    if (links.map(m => m[1]).join(',') !== SECTIONS.map(x => '#' + x).join(',')) P(`jump links ${links.map(m => m[1]).join(',')} expected ${SECTIONS.map(x => '#' + x).join(',')}`);
    links.forEach(m => { if (!decode(m[2]).trim()) P(`jump link ${m[1]} has no text`); });
    if ((nav.match(/<a\b/g) || []).length !== links.length) P('jump menu holds a link that is not a plain in-page anchor');
  }
  // no page link to any page other than index.html (the retired inner pages), and no forms left
  for (const m of s.matchAll(/\shref="([^"#:]+\.html)(#[^"]*)?"/g)) if (path.basename(m[1]) !== 'index.html') P(`link to a page that is not index.html: ${m[1]}`);
  if (/<form\b/.test(s)) P('a <form> is still on the page (the sample forms were dropped)');
  // placeholder blocks: lorem hidden from screen readers and marked Latin; every placeholder
  // section carries the screen-reader note and the visible flag
  const sectionHtml = id => (main.match(new RegExp(`<section class="sec[^"]*" id="${id}"[\\s\\S]*?</section>`)) || [''])[0];
  // Property-based: every element with class "ph-text" has lang="la" aria-hidden="true" and sits inside
  // a <div class="ph"> block; every .ph block (no nested <div>) carries ITS OWN screen-reader note
  // (ph.sr_note), ITS OWN visible flag (ph.flag) and at least one ph-text. The faith list is one block;
  // each FAQ answer is its own block.
  const phTexts = [...main.matchAll(/<(\w+)\b[^>]*class="ph-text"[^>]*>/g)];
  for (const m of phTexts) if (attr(m[0], 'lang') !== 'la' || attr(m[0], 'aria-hidden') !== 'true') P('placeholder text without lang="la" aria-hidden="true"');
  const phBlocks = [...main.matchAll(/<div class="ph">([\s\S]*?)<\/div>/g)];
  let inBlocks = 0;
  phBlocks.forEach((m, i) => {
    const blk = m[1];
    const ids = [...main.slice(0, m.index).matchAll(/<section class="sec[^"]*" id="([^"]+)"/g)];
    const tag = `placeholder block ${i + 1}` + (ids.length ? ` (#${ids[ids.length - 1][1]})` : '');
    if ((blk.match(/<p class="vh">/g) || []).length !== 1 || !blk.includes(`<p class="vh">${escHtml(T['ph.sr_note'])}</p>`)) P(`${tag}: needs exactly one screen-reader note (ph.sr_note) of its own`);
    if ((blk.match(/class="flag ph-flag"/g) || []).length !== 1 || !blk.includes(`<p class="flag ph-flag" aria-hidden="true">${escHtml(T['ph.flag'])}</p>`)) P(`${tag}: needs exactly one visible flag (ph.flag) of its own`);
    const n = (blk.match(/class="ph-text"/g) || []).length;
    if (!n) P(`${tag}: no placeholder text`);
    inBlocks += n;
  });
  if (inBlocks !== phTexts.length) P(`${phTexts.length - inBlocks} placeholder text element(s) (class ph-text) outside any .ph block, so with no flag or note of their own`);
  if ((main.match(/class="flag ph-flag"/g) || []).length !== phBlocks.length) P('placeholder flag count differs from .ph block count (a flag is missing or sits outside a block)');
  if ((main.match(/<p class="vh">/g) || []).length !== phBlocks.length) P('placeholder note count differs from .ph block count (a note is missing or sits outside a block)');
  for (const id of PLACEHOLDER_SECTIONS) {
    const h = sectionHtml(id);
    if (!h) { P(`section #${id} not found`); continue; }
    if (!/<div class="ph">/.test(h)) P(`#${id}: no placeholder block`);
  }
  if (phBlocks.length !== 8) P(`${phBlocks.length} placeholder blocks, expected 8 (history, faith, VUSH, club, 4 FAQ answers)`);
  // FAQ: q5 first and open with its real answer; q1-q4 with placeholder answers
  const faq = sectionHtml('pyetje');
  const det = [...faq.matchAll(/<details( open)?>\s*<summary>([^<]*)<\/summary>([\s\S]*?)<\/details>/g)];
  if (det.length !== 5) P(`FAQ has ${det.length} questions, expected 5`);
  else {
    if (!det[0][1] || decode(det[0][2]) !== T['pv.faq.q5'] || !det[0][3].includes(escHtml(T['pv.faq.a5']))) P('FAQ: q5 (English translation) is not first, open, with its answer');
    det.slice(1).forEach((d, i) => { if (decode(d[2]) !== T[`pv.faq.q${i + 1}`] || !/class="ph-text"/.test(d[3])) P(`FAQ q${i + 1}: question or placeholder answer wrong`); });
  }
  // pastor: real bio, no placeholder text; photo stand-in is role="img" with pastor.photo.alt and
  // its visible label, and there is no <img> (no church photo may stand in for his face)
  const pas = sectionHtml('pastori');
  const tile = (pas.match(/<div class="pastor-photo"[^>]*>/) || [''])[0];
  if (!tile) P('pastor: no photo stand-in');
  else {
    if (attr(tile, 'role') !== 'img' || decode(attr(tile, 'aria-label') || '') !== T['pastor.photo.alt']) P('pastor: photo stand-in needs role="img" and aria-label = pastor.photo.alt');
    if (!pas.includes(`<span class="pastor-photo-label">${escHtml(T['pastor.photo.label'])}</span>`)) P('pastor: visible pastor.photo.label missing');
  }
  for (const k of ['pastor.name', 'pastor.bio1', 'pastor.bio2', 'pastor.bio3']) if (!decode(pas.replace(/<span lang="[^"]+">([^<]*)<\/span>/g, '$1')).includes(T[k])) P(`pastor: ${k} text missing`);
  if (/<img\b/.test(pas)) P('pastor: an <img> in the pastor section');
  if (/class="ph-text"/.test(pas)) P('pastor: placeholder text in the pastor section (his bio is real)');
  // VUSH: membership line stays plain text with [verify]; no picture in the section (never the VUSH logo)
  const vush = sectionHtml('vush');
  if (!/<p class="member">[\s\S]*?\[verify\]/.test(vush)) P('VUSH: membership line with [verify] missing');
  if (/<img\b/.test(vush) || (vush.match(/<svg\b/g) || []).length !== (vush.match(/<svg class="ic[ "]/g) || []).length) P('VUSH: a picture in the VUSH section (never draw the VUSH logo)');
}
function escHtml(x) { return String(x).replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
console.log(`versions=${VERSIONS.map(v => (v.dir || 'root') + ':' + v.code).join(' ')} pages/version=${rootPages.length} language checks=${langChecks} unchecked-translation notices checked=${noteChecks}`);
console.log(`files=${files.length} href/src checked=${refs} img checked=${imgs} problems=${problems.length}`);
problems.forEach(p => console.log('  ' + p));
process.exitCode = problems.length ? 1 : 0;
