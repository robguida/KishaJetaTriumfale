'use strict';
// Static checks for the built site (links, images, a11y basics, the three language versions).
// Run from the repo root:  node tools/checks/linkcheck.js [siteDir]   (default: site/)
// Exit code: 0 = no problems, 1 = at least one problem (so scripts and CI can rely on it).
const fs = require('fs'), path = require('path');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'site'));
const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'strings', 'languages.json'), 'utf8'));
const VERSIONS = CONFIG.versions;
const SHOW_RIBBON = CONFIG.showConceptRibbon !== false;
const KNOWN_PAGES = ['index.html', 'rreth-nesh.html', 'sherbesat.html', 'predikimet.html', 'ngjarjet.html', 'kontakt.html', 'planifikoni-viziten.html'];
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
  // every <img>: local file inside assets/img, alt (non-empty), width, height; lazy unless above the fold
  // (home hero: fetchpriority high; inner-page banner: loading="eager")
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
    const isBanner = /class="banner-media[^"]*">\s*$/.test(s.slice(Math.max(0, m.index - 80), m.index));
    if (isHero) { if (get('loading') === 'lazy') problems.push(`${rel}: hero img is lazy ${src}`); }
    else if (isBanner) { if (get('loading') !== 'eager') problems.push(`${rel}: banner img (above the fold) is not loading="eager" ${src}`); }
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
// ---------- three versions: Tosk (root), Gheg (geg/), English (en/) ----------
const pagesIn = d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => f.endsWith('.html')).sort() : [];
const rootPages = pagesIn(SITE);
let langChecks = 0;
// orphan check against the full walked list: any .html under site/ outside root, geg/ and en/ pages
const EXPECTED = new Set(VERSIONS.flatMap(v => KNOWN_PAGES.map(p => path.join(SITE, v.dir, p))));
for (const f of files) if (!EXPECTED.has(f)) problems.push(`${path.relative(SITE, f)}: orphan .html, not one of the ${KNOWN_PAGES.length} pages in a language folder`);
for (const v of VERSIONS) {
  const have = pagesIn(path.join(SITE, v.dir));
  const missing = KNOWN_PAGES.filter(f => !have.includes(f)), extra = have.filter(f => !KNOWN_PAGES.includes(f));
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
    // <html lang> matches the folder
    const hl = (s.match(/<html lang="([^"]+)"/) || [])[1];
    if (hl !== v.code) problems.push(`${rel}: html lang="${hl}" expected "${v.code}"`);
    // head: exactly the four alternates, relative, pointing at the same page
    const head = s.slice(0, s.indexOf('</head>'));
    const alts = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(m => [m[1], m[2]]);
    const wantAlts = VERSIONS.map(w => [w.code, expect(w)]).concat([['x-default', expect(VERSIONS[0])]]);
    if (alts.length !== 4) problems.push(`${rel}: ${alts.length} hreflang alternates, expected 4`);
    for (const [code, target] of wantAlts) {
      const got = alts.find(x => x[0] === code);
      if (!got) { problems.push(`${rel}: no hreflang="${code}" alternate`); continue; }
      if (/^(\/|https?:)/.test(got[1])) problems.push(`${rel}: alternate ${code} not relative: ${got[1]}`);
      if (resolve(got[1]) !== target) problems.push(`${rel}: alternate ${code} -> ${got[1]} (expected ${path.relative(SITE, target)})`);
    }
    // switcher: TOSK, GEG, EN in that order, each to the same page in its version, current one marked
    const sw = (s.match(/<div class="lang" role="group" aria-label="[^"]+">([\s\S]*?)<\/div>/) || [])[1] || '';
    const links = [...sw.matchAll(/<a href="([^"]+)" lang="([^"]+)" hreflang="([^"]+)" aria-label="([^"]+)"( aria-current="true")?><span class="lang-short" aria-hidden="true">([^<]+)<\/span><span class="lang-full">([^<]+)<\/span><\/a>/g)];
    if (links.length !== VERSIONS.length) problems.push(`${rel}: switcher has ${links.length} links, expected ${VERSIONS.length}`);
    links.forEach((m, i) => {
      const w = VERSIONS[i]; if (!w) return;
      if (m[2] !== w.code || m[3] !== w.code) problems.push(`${rel}: switcher link ${i + 1} lang/hreflang ${m[2]}/${m[3]} expected ${w.code}`);
      if (m[6] !== w.short) problems.push(`${rel}: switcher short label "${m[6]}" expected "${w.short}"`);
      if (m[7] !== w.full) problems.push(`${rel}: switcher full label "${m[7]}" expected "${w.full}"`);
      // WCAG 2.5.3: the accessible name must contain the visible label
      if (!m[4].startsWith(w.short)) problems.push(`${rel}: switcher aria-label "${m[4]}" must start with the visible label "${w.short}"`);
      if (resolve(m[1]) !== expect(w)) problems.push(`${rel}: switcher ${w.short} -> ${m[1]} (expected ${path.relative(SITE, expect(w))})`);
      if (!!m[5] !== (w.code === v.code)) problems.push(`${rel}: aria-current wrong on ${w.short}`);
    });
    // Gheg pages: the Bible verse and the sign tagline stay marked lang="sq" (copy deck 19.1.3.e)
    if (v.code === 'sq-x-geg' && f === 'index.html') {
      if (!/<blockquote class="verse" lang="sq"/.test(s)) problems.push(`${rel}: verse not marked lang="sq"`);
      if (!/<p class="line" lang="sq">/.test(s)) problems.push(`${rel}: sign tagline not marked lang="sq"`);
    }
    if (/\[AL needed/.test(s)) problems.push(`${rel}: contains [AL needed]`);
  }
}
console.log(`versions=${VERSIONS.map(v => (v.dir || 'root') + ':' + v.code).join(' ')} pages/version=${rootPages.length} language checks=${langChecks}`);
console.log(`files=${files.length} href/src checked=${refs} img checked=${imgs} problems=${problems.length}`);
problems.forEach(p => console.log('  ' + p));
process.exitCode = problems.length ? 1 : 0;
