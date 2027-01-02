'use strict';
// Static checks for the built site (links, images, a11y basics, every language version).
// Since KJT-SI-004 the site is ONE scrolling page (index.html) per language: the checks below also
// cover its sections, the "on this page" jump menu, the placeholder-text blocks, the pastor photo
// (one local file, no metadata), the three Google Maps links, and fail if any retired inner page (or any
// other stray .html) is left behind.
// KJT-14: also sitemap.xml and each page's canonical / hreflang tags; https://jeta.church is pinned here.
// The language versions come only from tools/strings/languages.json (via tools/languages.js).
// Run from the repo root:  node tools/checks/linkcheck.js [siteDir]   (default: site/)
// Exit code: 0 = no problems, 1 = at least one problem (so scripts and CI can rely on it).
const fs = require('fs'), path = require('path');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'site'));
const { baseLang } = require('../languages');
const LANGS = require('../languages').loadOrExit('linkcheck');
const VERSIONS = LANGS.versions;
const DEFAULT = LANGS.defaultVersion;
const STRINGS = LANGS.strings;
const SHOW_RIBBON = LANGS.showConceptRibbon;
const SHOW_HISTORY = LANGS.showHistory;   // "Our Story" (#historia) switch; off = the section, its menu entry, hero button and photo must be absent
const KNOWN_PAGES = ['index.html'];
// The page's sections, in page order (same ids in every language; tools/build-site.js SECTIONS).
const SECTIONS = ['oraret', 'adresa', 'pastori', ...(SHOW_HISTORY ? ['historia'] : []), 'besimi', 'vush', 'ngjarjet', 'pyetje', 'kontakt'];
// Sections that must hold a placeholder block (no real text yet). The rule is property-based: every
// .ph block carries its own flag + screen-reader note, and every ph-text sits inside one.
const PLACEHOLDER_SECTIONS = SHOW_HISTORY ? ['historia'] : [];
// 1 = history only. The faith section holds VUSH's real statement (phase 2), the Events section's English Club has real
// text (edit 8), and the 4 FAQ answers q1-q4 have real text (pv.faq.a2-a4 plain, edit 12; q1 is the
// structured dress-code answer from pv.faq.a1.*, 2026-12-11).
const PH_BLOCKS = SHOW_HISTORY ? 1 : 0;   // 0 when history is hidden: no placeholder anywhere
// The visually hidden "opens in a new tab" note (a11y.new_tab) at the end of every link to another site.
const NT_RE = /<span class="vh"([^>]*)>([^<]*)<\/span>/g;
const dropNT = x => x.replace(NT_RE, '');
// VUSH's Statement of Faith PDF (linked, never re-hosted) and the Gjerasim Qiriazi article (first mention in #vush).
const FAITH_PDF = 'https://vush.al/wp-content/uploads/2020/08/Deklarata-e-Besimit-te-VUSH.pdf';
const QIRIAZI = 'https://sq.wikipedia.org/wiki/Gjerasim_Qiriazi';
const LOGO_SHA = '8f3c175b5de0dac7eba3589725f9169e571cfcb388934157e7412d878031e52b';   // the untouched official file
const reEsc = x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const IMGDIR = path.join(SITE, 'assets', 'img');
const files = [], allFiles = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else { allFiles.push(p); if (p.endsWith('.html')) files.push(p); } } })(SITE);
// Map and contact links (KJT-SI-004 edit 9): the one source is tools/contact-links.js. In the HTML,
// "&" is written "&amp;". Only these exact Google addresses are allowed (never google.com as a whole).
const LINKS = require('../contact-links');
const attrUrl = u => u.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const MAP_OPEN = attrUrl(LINKS.MAP_OPEN), MAP_EMBED = attrUrl(LINKS.MAP_EMBED);
// The embed must be Google's own keyless "Share > Embed a map" form.
if (!/^https:\/\/www\.google\.com\/maps\/embed\?pb=[^\s"'<>&]+$/.test(LINKS.MAP_EMBED)) { console.error('linkcheck: tools/contact-links.js MAP_EMBED is not a keyless https://www.google.com/maps/embed?pb=... link'); process.exit(1); }
const ALLOWED = [
  /^https:\/\/fonts\.googleapis\.com(\/|$)/,
  /^https:\/\/fonts\.gstatic\.com$/,
  /^https:\/\/vush\.al\/$/,
  /^https:\/\/vush\.al\/wp-content\/uploads\/2020\/08\/Deklarata-e-Besimit-te-VUSH\.pdf$/,
  /^https:\/\/sq\.wikipedia\.org\/wiki\/Gjerasim_Qiriazi$/,
  /^https:\/\/www\.facebook\.com\/profile\.php\?id=100082502967281$/,
  new RegExp('^' + reEsc(MAP_OPEN) + '$'),
];
// Any Google address in a page must be one of these exactly (fonts, the open link, the embed).
const GOOGLE_OK = new Set([MAP_OPEN, MAP_EMBED]);
const isFontUrl = u => /^https:\/\/fonts\.(googleapis|gstatic)\.com(\/|$)/.test(u);
let refs = 0, imgs = 0, problems = [];
// Both map values must carry the exact spot the site owner gave, pinned here once. Checked:
//   MAP_EMBED: the whole address is a dropped pin as Google's "Share > Embed a map" writes it, centred on
//     exactly these digits, and its label (base64 of text like 39°52'38.6"N 20°00'12.9"E) is within
//     0.1 second (about 3 m) of them, because Google rounds the label.
//   MAP_OPEN: the whole address, character for character.
const MAP_LAT = '39.877381', MAP_LNG = '20.003572';
const EMBED_RE = new RegExp(String.raw`^https://www\.google\.com/maps/embed\?pb=!1m17!1m12!1m3!1d\d+(?:\.\d+)?!2d${reEsc(MAP_LNG)}!3d${reEsc(MAP_LAT)}`
  + String.raw`!2m3!1f0!2f0!3f0!3m2!1i\d+!2i\d+!4f\d+(?:\.\d+)?!3m2!1m1!2z([A-Za-z0-9]+)!5e\d!3m2!1s[\w-]+!2s[\w-]*!4v\d+!5m2!1s[\w-]+!2s[\w-]*$`);
const LABEL_RE = /^(\d+)°([0-5]\d)'([0-5]\d\.\d)"N (\d+)°([0-5]\d)'([0-5]\d\.\d)"E$/;
const near = (v, d, m, s) => Math.abs(v * 3600 - (d * 3600 + m * 60 + Number(s))) <= 0.1;
const pin = LINKS.MAP_EMBED.match(EMBED_RE);
if (!pin) problems.push(`map: tools/contact-links.js MAP_EMBED is not Google's "Embed a map" address for a dropped pin centred on ${MAP_LAT}, ${MAP_LNG}`);
else {
  const raw = Buffer.from(pin[1], 'base64');
  const at = raw.toString('base64').replace(/=+$/, '') === pin[1] && raw.toString('utf8').match(LABEL_RE);   // re-encoded, so a stray character fails
  if (!at || !near(MAP_LAT, ...at.slice(1, 4)) || !near(MAP_LNG, ...at.slice(4))) problems.push(`map: tools/contact-links.js MAP_EMBED pin label is damaged or more than 0.1 second off ${MAP_LAT}, ${MAP_LNG}`);
}
if (LINKS.MAP_OPEN !== `https://www.google.com/maps/search/?api=1&query=${MAP_LAT}%2C${MAP_LNG}`) problems.push(`map: tools/contact-links.js MAP_OPEN is not the Google Maps search link for ${MAP_LAT}, ${MAP_LNG}`);
// VUSH logo file: read and hashed ONCE. A missing or unreadable file is one clear problem, not a crash.
const sha = b => require('crypto').createHash('sha256').update(b).digest('hex');
let logoSha = null;
try { logoSha = sha(fs.readFileSync(path.join(IMGDIR, 'vush-logo.jpg'))); }
catch (e) { problems.push(`VUSH: vush-logo.jpg missing (${e.code || e.message})`); }
if (logoSha && logoSha !== LOGO_SHA) problems.push('VUSH: vush-logo.jpg differs from the official file (never alter the logo)');
// Pastor photo (edit 15): the cropped file must carry no EXIF/GPS/XMP (no APP1 segment, no "Exif" bytes).
try {
  const pb = fs.readFileSync(path.join(IMGDIR, 'pastor-elmas-shehu.jpg'));
  if (pb[0] !== 0xFF || pb[1] !== 0xD8) problems.push('pastor: pastor-elmas-shehu.jpg is not a JPEG');
  let app1 = false;
  for (let i = 2; i + 3 < pb.length;) {
    if (pb[i] !== 0xFF) break;
    const mk = pb[i + 1];
    if (mk === 0xDA || mk === 0xD9) break;
    if (mk === 0xE1) app1 = true;
    i += 2 + pb.readUInt16BE(i + 2);
  }
  if (app1 || pb.includes('Exif') || pb.includes('http://ns.adobe.com/xap')) problems.push('pastor: pastor-elmas-shehu.jpg carries EXIF/XMP metadata (re-encode it so no camera/GPS data ships)');
} catch (e) { problems.push(`pastor: pastor-elmas-shehu.jpg missing (${e.code || e.message})`); }
// An image file counts as the logo if it is named vush-logo.* or has the logo's bytes under another name.
const shaCache = new Map();
const isLogoFile = abs => {
  if (/vush-logo\.[a-z]+$/i.test(abs)) return true;
  if (!logoSha) return false;
  if (!shaCache.has(abs)) { try { shaCache.set(abs, sha(fs.readFileSync(abs))); } catch (_) { shaCache.set(abs, null); } }
  return shaCache.get(abs) === logoSha;
};
// The logo is never in the stylesheet or the script (no background image, no icon): IP ruling 2, condition 2.
for (const a of ['style.css', 'site.js']) {
  let t = '';
  try { t = fs.readFileSync(path.join(SITE, 'assets', a), 'utf8'); } catch (_) { continue; }
  if (/vush-logo\.[a-z]+/i.test(t) || /url\([^)]*vush/i.test(t)) problems.push(`assets/${a}: references the VUSH logo file (allowed only as the one <img> in #vush)`);
}
// ---------- Search engines (KJT-14): the public address is pinned HERE, not read from the build ----------
const SITE_URL = 'https://jeta.church/';
const pageUrl = v => SITE_URL + (v.dir ? v.dir + '/' : '');
// Google does not support private-use ("-x-") codes in hreflang: such a page has no alternates and is listed in none.
const googleCode = code => !/-x-/i.test(code);
// The exact head tags a version's page must carry: its canonical first, then the alternates.
const headLinks = v => [`<link rel="canonical" href="${pageUrl(v)}">`].concat(!googleCode(v.code) ? [] :
  VERSIONS.filter(w => googleCode(w.code)).map(w => `<link rel="alternate" hreflang="${w.code}" href="${pageUrl(w)}">`)
    .concat(`<link rel="alternate" hreflang="x-default" href="${pageUrl(DEFAULT)}">`));
// sitemap.xml: exactly the published versions' addresses (line endings aside: git may check out CRLF).
const SITEMAP = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + VERSIONS.map(v => `  <url><loc>${pageUrl(v)}</loc></url>\n`).join('') + '</urlset>\n';
try {
  if (fs.readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8').replace(/\r\n/g, '\n') !== SITEMAP) problems.push(`sitemap.xml: not exactly the expected file (${VERSIONS.map(pageUrl).join(' ')} and nothing else)`);
} catch (e) { problems.push(`sitemap.xml: missing (${e.code || e.message})`); }
for (const f of allFiles) if (/\.xml$/i.test(f) && f !== path.join(SITE, 'sitemap.xml')) problems.push(`${path.relative(SITE, f)}: stray .xml (only sitemap.xml at the site root)`);
const ids = {};
for (const f of files) { const s = fs.readFileSync(f, 'utf8'); ids[f] = new Set([...s.matchAll(/\sid="([^"]+)"/g)].map(m => m[1])); }
for (const f of files) {
  const s = fs.readFileSync(f, 'utf8');
  const rel = path.relative(SITE, f);
  // The page's own canonical / alternate tags are the ONLY place a https://jeta.church address is allowed:
  // each expected tag is set aside once, from the head; any other such address fails below.
  const own = VERSIONS.find(v => path.join(SITE, v.dir, 'index.html') === f);
  const headEnd = s.indexOf('</head>');
  let head = s.slice(0, headEnd);
  for (const tag of own ? headLinks(own) : []) head = head.replace(tag, '');
  for (const m of (head + s.slice(headEnd)).matchAll(/\s(href|src)="([^"]*)"/g)) {
    refs++;
    const v = m[2];
    if (v.startsWith('/')) { problems.push(`${rel}: leading slash ${v}`); continue; }
    if (/^file:/i.test(v)) { problems.push(`${rel}: file: ${v}`); continue; }
    if (/^tel:/i.test(v)) { if (v !== LINKS.TEL) problems.push(`${rel}: tel: link ${v} (only ${LINKS.TEL})`); continue; }
    if (/^mailto:/i.test(v)) { if (v !== LINKS.MAILTO) problems.push(`${rel}: mailto ${v} (only ${LINKS.MAILTO})`); continue; }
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
  const bodyAt = s.search(/<body\b/);
  const afterBody = bodyAt < 0 ? '' : s.slice(bodyAt);
  const firstFocusable = afterBody.match(/<(a|button|input|textarea|select|summary)\b[^>]*>/);
  if (!firstFocusable || !/class="skip"/.test(firstFocusable[0])) problems.push(`${rel}: skip link is not first focusable`);
  const ribbons = (s.match(/class="concept-ribbon"/g) || []).length;
  if (SHOW_RIBBON && ribbons !== 1) problems.push(`${rel}: ribbon count ${ribbons}, expected 1`);
  if (!SHOW_RIBBON && ribbons !== 0) problems.push(`${rel}: ribbon present but showConceptRibbon is false`);
  // No [verify] tag anywhere on any page (Rob, 2026-12-10: all [verify] marks removed), and no mark element.
  if (/\[verify\]/i.test(s) || /class="mark"/.test(s)) problems.push(`${rel}: a [verify] tag (or class="mark" element) is on the page (all [verify] tags were removed)`);
  // Google (compliance ruling 1): every Google address anywhere in the page is a font address or
  // exactly the open link or the embed; no <iframe> in the built page (the map loads only on "Show map").
  for (const m of s.matchAll(/https?:\/\/[^\s"'<>]*(?:google|gstatic|googleapis|googleusercontent|ggpht|doubleclick|youtube)[^\s"'<>]*/gi)) {
    if (!isFontUrl(m[0]) && !GOOGLE_OK.has(m[0])) problems.push(`${rel}: Google address not allowed ${m[0].slice(0, 120)}`);
  }
  if (/<iframe\b/i.test(s)) problems.push(`${rel}: an <iframe> in the built page (the map must load only after "Show map")`);
  if (/AIza[0-9A-Za-z_-]{10,}/.test(s) || /google[^"'\s]*[?&](amp;)?key=/i.test(s)) problems.push(`${rel}: looks like a Google API key`);
}
// No API key in the hand-kept files or the link list either.
for (const f of [path.join(SITE, 'assets', 'site.js'), path.join(SITE, 'assets', 'style.css'), path.join(__dirname, '..', 'contact-links.js')]) {
  let t = ''; try { t = fs.readFileSync(f, 'utf8'); } catch (_) { continue; }
  if (/AIza[0-9A-Za-z_-]{10,}/.test(t) || /google[^"'\s]*[?&]key=/i.test(t)) problems.push(`${path.basename(f)}: looks like a Google API key`);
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
    // Remembered language (KJT-SI-004 edit 10): every page lists exactly the published codes; ONLY the
    // default page carries the redirect table (every other published version -> its own page, which
    // exists). Held languages never appear in either.
    const wantCodes = VERSIONS.map(w => w.code).join(' ');
    if (attr(htmlTag, 'data-lang-codes') !== wantCodes) problems.push(`${rel}: html data-lang-codes="${attr(htmlTag, 'data-lang-codes')}" expected "${wantCodes}"`);
    const redir = attr(htmlTag, 'data-lang-redirect');
    if (v === DEFAULT) {
      const wantRedir = VERSIONS.filter(w => w !== DEFAULT).map(w => `${w.code}=${w.dir}/${f}`).join(' ');
      if (redir !== wantRedir) problems.push(`${rel}: html data-lang-redirect="${redir}" expected "${wantRedir}"`);
      for (const pair of (redir || '').split(/\s+/).filter(Boolean)) {
        const [code, target] = pair.split('=');
        if (!VERSIONS.some(w => w.code === code && w !== DEFAULT)) problems.push(`${rel}: redirect table names "${code}", not a published non-default version`);
        if (!target || !/^[a-z0-9-]+\/index\.html$/.test(target) || !fs.existsSync(path.join(SITE, target))) problems.push(`${rel}: redirect target "${target}" is not an existing folder/index.html`);
      }
    } else if (redir !== null) problems.push(`${rel}: data-lang-redirect on a page that is not the default (only the root page may redirect)`);
    // head: exactly one canonical (the page's own address) and exactly the expected hreflang alternates
    // (none on a "-x-" version). Every <link> anywhere on the page that is either one is counted.
    const head = s.slice(0, s.indexOf('</head>'));
    const linkTags = [...s.matchAll(/<link\b[^>]*>/gi)].map(m => m[0]);
    const canon = linkTags.filter(t => /\brel\s*=\s*["']?canonical\b/i.test(t));
    const alts = linkTags.filter(t => /\bhreflang\s*=|\brel\s*=\s*["']?alternate\b/i.test(t));
    const [wantCanon, ...wantAlts] = headLinks(v);
    if (canon.length !== 1 || canon[0] !== wantCanon || !head.includes(wantCanon)) problems.push(`${rel}: canonical must be exactly one ${wantCanon} in <head>, found ${canon.join(' ') || 'none'}`);
    if ([...alts].sort().join('\n') !== [...wantAlts].sort().join('\n') || wantAlts.some(t => !head.includes(t))) problems.push(`${rel}: hreflang alternates in <head> must be exactly ${wantAlts.join(' ') || 'none (Google does not support this code)'}; found ${alts.join(' ') || 'none'}`);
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
      // site.js remembers a click only on links marked data-lang-pick
      if (!/\sdata-lang-pick(\s|>|=)/.test(a)) problems.push(`${rel}: dropdown link ${w.code} has no data-lang-pick (its pick would not be remembered)`);
    });
    // data-lang-pick only on the dropdown links and the review notice's link (never e.g. the Qiriazi link)
    const pickN = (s.match(/<a\b[^>]*\sdata-lang-pick[\s>=]/g) || []).length;
    const noteN = LANGS.isReviewed(v) ? 0 : 1;
    if (pickN !== VERSIONS.length + noteN) problems.push(`${rel}: ${pickN} links carry data-lang-pick, expected ${VERSIONS.length + noteN} (dropdown links${noteN ? ' + the review notice link' : ''} only)`);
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
      if (!/\sdata-lang-pick(\s|>|=)/.test(na)) problems.push(`${rel}: notice link has no data-lang-pick (a click on it must be remembered like a dropdown pick)`);
      const txt = decode(notes[0].replace(/^[\s\S]*<p>/, '').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
      if (txt !== `${T['review.notice']} ${T['review.link']}`.replace(/\s+/g, ' ').trim()) problems.push(`${rel}: notice text does not match review.notice + review.link`);
    }
    if (/\[(AL needed|MISSING)/.test(s)) problems.push(`${rel}: contains a missing-text placeholder`);
  }
}
// ---------- the one page: sections, jump menu, placeholders, pastor tile, no forms ----------
function onePage(s, rel, T) {
  const P = m => problems.push(`${rel}: ${m}`);
  // Back to top (KJT-SI-004 item 17): the footer link goes to #top, and #top is the <body>, never the
  // sticky header (a sticky target moves the page only by its scroll margin). The browser check clicks it.
  if (!/<body id="top">/.test(s)) P('#top is not the <body> ("Back to top" target)');
  if (/<header\b[^>]*\sid="top"/.test(s)) P('id="top" on the sticky header (Back to top would not reach the top)');
  if (!/<footer\b[\s\S]*<a href="#top" class="to-top">[\s\S]*<\/footer>/.test(s)) P('"Back to top" link to #top missing in the footer');
  // The emblem stand-in and its placeholder note were removed (KJT-SI-004 item 18): they must not come back.
  if (/<symbol id="em"|<use href="#em"|class="em-note"/.test(s)) P('emblem stand-in or its placeholder note is back (removed in KJT-SI-004)');
  const main = (s.match(/<main id="main"[^>]*>([\s\S]*)<\/main>/) || [])[1] || '';
  if (!main) { P('no <main id="main">'); return; }
  // sections in <main>: the hero, then exactly SECTIONS in order; each labelled by its own h2
  const secs = [...main.matchAll(/<section\b([^>]*)>/g)].map(m => m[1]);
  const ids = secs.map(x => attr(x, 'id'));
  if (ids[0] !== 'ballina' || attr(secs[0] || '', 'aria-labelledby') !== 'page-title') P('first section is not the hero (#ballina, labelled by the h1)');
  if (!SHOW_HISTORY) {
    // history hidden: nothing of it may be in the generated page (not merely hidden by CSS)
    if (/id="historia"|href="#historia"|crop-meal\b|shared-meal\.jpg/.test(s)) P('history is switched off but #historia, a link to it, or the shared-meal photo is on the page');
    for (const k of ['about.story.heading', 'jump.history', 'hero.btn_secondary']) if (T[k] && s.includes(escHtml(T[k]))) P(`history is switched off but its text (${k}) is on the page`);
    if (/<div class="btn-row">\s*<a href="#oraret"[^>]*>[^<]*<\/a>\s*<a\b/.test(s)) P('history is switched off but the hero has a second button');
    if (/class="ph"|class="ph-text"|class="flag ph-flag"|\blorem\b|\bipsum\b/i.test(s)) P('history is switched off but placeholder or lorem text is on the page');
  }
  if (ids.slice(1).join(',') !== SECTIONS.join(',')) P(`sections ${ids.slice(1).join(',')} expected ${SECTIONS.join(',')}`);
  // colour bands must alternate: two neighbouring .sec sections never share the same alt state
  secs.slice(1).forEach((x, i, arr) => {
    if (i === 0) return;
    const isAlt = y => /\balt\b/.test(attr(y, 'class') || '');
    if (isAlt(x) === isAlt(arr[i - 1])) P(`sections #${attr(arr[i - 1], 'id')} and #${attr(x, 'id')} have the same background band (bands must alternate)`);
  });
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
  // (ph.sr_note), ITS OWN visible flag (ph.flag) and at least one ph-text.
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
  if (phBlocks.length !== PH_BLOCKS) P(`${phBlocks.length} placeholder blocks, expected ${PH_BLOCKS}${SHOW_HISTORY ? ' (history only)' : ' (history is hidden, so no placeholder at all)'}`);
  // Events (#ngjarjet, KJT-6): the h2 is events.heading, the jump-menu entry is jump.club, and two tiles:
  // first the Prayer Group (name, day, time, place, address link; no placeholder), then the English Club
  // (heading, text, day / time / place, address link). The wording is pinned LITERALLY below (not read from
  // the strings files), so a change to it fails here.
  const EVENTS = {
    sq: { heading: 'Ngjarjet', jump: 'Ngjarjet', prayer: 'Grupi i lutjes', prayerDay: 'E martë', prayerTime: '17:00', prayerPlace: 'Kisha Jeta Triumfale', place: 'Vendndodhja', club: 'Klubi i anglishtes', clubDay: 'E mërkurë', clubTime: '17:30' },
    'sq-x-geg': { heading: 'Ngjarjet', jump: 'Ngjarjet', prayer: 'Grupi i lutjes', prayerDay: 'E martë', prayerTime: '17:00', prayerPlace: 'Kisha Jeta Triumfale', place: 'Vendndodhja', club: 'Klubi i anglishtes', clubDay: 'E mërkurë', clubTime: '17:30' },
    en: { heading: 'Events', jump: 'Events', prayer: 'Prayer Group', prayerDay: 'Tuesday', prayerTime: '5:00 PM', prayerPlace: 'Triumphant Life Church', place: 'Location', club: 'English Club', clubDay: 'Wednesday', clubTime: '5:30 PM' },
  };
  const evVer = VERSIONS.find(x => STRINGS[x.code] === T);
  const pin = evVer && EVENTS[evVer.code];
  if (/id="klubi"|href="#klubi"/.test(s)) P('events: the old id="klubi" or a link to #klubi is still on the page (the section is #ngjarjet)');
  const events = sectionHtml('ngjarjet');
  let club = '', prayer = '';   // each tile's own HTML (used by the address link check below)
  if (!events) P('section #ngjarjet not found');
  else if (!pin) P(`events: no literal pin for version ${evVer ? evVer.code : '?'} (add one to EVENTS in linkcheck.js)`);
  else {
    const h2 = events.match(/<div class="sec-head">\s*<h2 class="t-h2" id="ngjarjet-h">([^<]*)<\/h2>/);
    if (!h2 || decode(h2[1]) !== pin.heading) P(`events: the section h2 is "${h2 ? decode(h2[1]) : '(missing)'}", expected "${pin.heading}" (events.heading, inside <div class="sec-head">)`);
    const jl = s.match(/<a href="#ngjarjet">([^<]*)<\/a>/);
    if (!jl || decode(jl[1]) !== pin.jump || T['jump.club'] !== pin.jump) P(`events: the jump-menu entry for #ngjarjet is "${jl ? decode(jl[1]) : '(missing)'}", expected "${pin.jump}" (jump.club)`);
    if (/class="ph-text"|<div class="ph">|class="flag ph-flag"/.test(events)) P('events: placeholder text or flag in #ngjarjet (it has real text)');
    // the build wraps Albanian names in <span lang="sq"> on non-Albanian pages; compare the text without it
    const tiles = events.split('<div class="times">').slice(1).map(x => x.replace(/<[/]?span[^>]*>/g, ''));
    const raw = events.split('<div class="times">').slice(1);
    const nameOf = x => decode((x.match(/<h3[^>]*>([^<]*)<\/h3>/) || [])[1] || '');
    const names = tiles.map(nameOf);
    const pi = names.indexOf(pin.prayer), ci = names.indexOf(pin.club);
    if (tiles.length !== 2) P(`events: ${tiles.length} event tiles, expected 2 (Prayer Group, English Club)`);
    if (pi < 0) P(`events: no tile named "${pin.prayer}" (found: ${names.join(', ') || 'none'})`);
    if (ci < 0) P(`events: no tile named "${pin.club}" (found: ${names.join(', ') || 'none'})`);
    if (pi >= 0 && ci >= 0 && pi > ci) P(`events: "${pin.prayer}" must come before "${pin.club}"`);
    const rows = x => [...x.matchAll(/<dt>([^<]*)<\/dt>\s*<dd>([^<]*)<\/dd>/g)].map(m => [decode(m[1]), decode(m[2])]);
    if (pi >= 0) {
      prayer = raw[pi];
      const blk = tiles[pi], r = rows(blk);
      const val = k => (r.find(x => x[0] === T[k]) || [])[1];
      if (val('service.label_day') !== pin.prayerDay) P(`events: Prayer Group day is "${val('service.label_day')}", expected "${pin.prayerDay}"`);
      if (val('service.label_time') !== pin.prayerTime) P(`events: Prayer Group time is "${val('service.label_time')}", expected "${pin.prayerTime}"`);
      const prPlace = (r.find(x => x[0] === pin.place) || [])[1];
      if (prPlace === undefined) P(`events: Prayer Group has no place row labelled "${pin.place}" (expected "${pin.prayerPlace}")`);
      else if (prPlace !== pin.prayerPlace) P(`events: Prayer Group place is "${prPlace}", expected "${pin.prayerPlace}"`);
      // the whole tile, element for element, up to the next tile (anything extra, inside or after it, fails).
      // The one address link is swapped for a marker here; its own content is checked below.
      const addrDd = /<dd class="club-addr"><a\b[^>]*>(?:(?!<\/a>)[\s\S])*<\/a><\/dd>/;
      const want = `<h3 class="t-h3">${escHtml(pin.prayer)}</h3><dl><div><dt>${escHtml(T['service.label_day'])}</dt><dd>${escHtml(pin.prayerDay)}</dd></div><div><dt>${escHtml(T['service.label_time'])}</dt><dd>${escHtml(pin.prayerTime)}</dd></div><div class="wide"><dt>${escHtml(pin.place)}</dt><dd>${escHtml(pin.prayerPlace)}</dd>[address link]</div></dl></div>`;
      if (blk.replace(addrDd, '[address link]').replace(/>\s+</g, '><').trim() !== want) P('events: the Prayer Group tile is not exactly name, day, time, place and address link, or something sits between the two tiles');
    }
    if (ci >= 0) {
      club = raw[ci];
      const blk = tiles[ci];
      if (!blk.includes(`<p>${escHtml(T['club.text'])}</p>`)) P('club: club.text paragraph missing from the English Club tile');
      const r = rows(blk);
      const val = k => (r.find(x => x[0] === k) || [])[1];
      if (val(T['service.label_day']) !== pin.clubDay) P(`club: day is "${val(T['service.label_day'])}", expected "${pin.clubDay}"`);
      if (val(T['service.label_time']) !== pin.clubTime) P(`club: time is "${val(T['service.label_time'])}", expected "${pin.clubTime}"`);
      if (val(pin.place) !== T['club.place']) P(`club: no place row labelled "${pin.place}" with club.place "${T['club.place']}"`);
    }
    if (T['club.label_place'] !== pin.place) P(`club: club.label_place is "${T['club.label_place']}", expected "${pin.place}"`);
    const old = events.match(/<dt>(Place|Vendi)<\/dt>/);
    if (old) P(`club: the old place label "${old[1]}" is still in #ngjarjet (expected "${pin.place}")`);
  }
  // lorem anywhere on the page outside a .ph-text element (it would carry no flag and no note)
  const noPh = s.replace(/<(\w+)\b[^>]*class="ph-text"[^>]*>[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  if (/\blorem\b|\bipsum\b|dolor sit amet|consectetur adipiscing/i.test(noPh)) P('lorem text outside a .ph-text element');
  // FAQ: q5 first and open with its real answer; q2-q4 each with its real answer (pv.faq.a2-a4,
  // edit 12) as one plain paragraph. q1 (dress code, 2026-12-11) is a STRUCTURED answer: bold title,
  // 2 paragraphs, a list of exactly 4 items, the principle line (label in <strong>), and the verse in
  // <blockquote class="answer-verse"> with a <footer>&ndash; <cite>ref</cite></footer>. Its text is
  // pinned LITERALLY below (not read from the strings files), so a change to the wording fails here.
  // Gheg quotes the standard Albanian verse, so only the Gheg blockquote carries lang="sq".
  // No placeholder text, flag or note in any answer.
  const FAQ_A1 = {
    sq: {
      title: 'Etika e veshjes',
      p1: 'Në Kishën Jeta Triumfale besojmë se mënyra se si vishemi duhet të pasqyrojë respektin për Perëndinë, për veten dhe për njëri-tjetrin.',
      p2: 'Ne inkurajojmë një veshje të pastër, të rregullt, modeste dhe të përshtatshme për një ambient adhurimi.',
      li: ['Të vishemi me dinjitet dhe thjeshtësi.',
        'Të shmangim veshjet tepër provokuese ose të papërshtatshme për ambientin e kishës.',
        'Të tregojmë respekt ndaj të tjerëve përmes paraqitjes sonë.',
        'Të kujtojmë se modestia dhe karakteri i krishterë janë më të rëndësishëm se pamja e jashtme.'],
      label: 'Parimi ynë:',
      principle: 'Ne nuk e vlerësojmë njeriun nga veshja e tij, por dëshirojmë që gjithçka të bëhet me dinjitet dhe për lavdinë e Perëndisë.',
      verse: '"Zbukurimi juaj të mos jetë i jashtëm..."', ref: '1 Pjetrit 3:3-4', lang: null,
    },
    'sq-x-geg': {
      title: 'Etika e veshjes',
      p1: 'Në Kishën Jeta Triumfale besojmë se mënyra si veshemi duhet me pasqyrue respektin për Perëndinë, për veten dhe për njani-tjetrin.',
      p2: 'Na inkurajojmë nji veshje të pastër, të rregullt, modeste dhe të përshtatshme për nji ambient adhurimi.',
      li: ['Me u veshë me dinjitet dhe thjeshtësi.',
        'Me i shmangë veshjet tepër provokuese ose të papërshtatshme për ambientin e kishës.',
        'Me tregue respekt ndaj të tjerëve përmes paraqitjes sonë.',
        'Me kujtue se modestia dhe karakteri i krishterë janë ma të randësishëm se pamja e jashtme.'],
      label: 'Parimi ynë:',
      principle: 'Na nuk e vlerësojmë njeriun prej veshjes së tij, por duem që gjithçka të bâhet me dinjitet dhe për lavdinë e Perëndisë.',
      verse: '"Zbukurimi juaj të mos jetë i jashtëm..."', ref: '1 Pjetrit 3:3-4', lang: 'sq',
    },
    en: {
      title: 'Dress Etiquette',
      p1: 'At Triumphant Life Church, we believe the way we dress should reflect respect for God, for ourselves, and for one another.',
      p2: 'We encourage clothing that is clean, neat, modest, and appropriate for a place of worship.',
      li: ['Dress with dignity and simplicity.',
        'Avoid clothing that is overly provocative or inappropriate for church.',
        'Show respect for others through the way we present ourselves.',
        'Remember that modesty and Christian character matter more than outward appearance.'],
      label: 'Our principle:',
      principle: 'We do not judge a person by what they wear, but we want everything to be done with dignity and for the glory of God.',
      verse: '"Let your beauty come not from the outward adorning..."', ref: '1 Peter 3:3-4 (WEB)', lang: null,
    },
  };
  const faqVer = VERSIONS.find(x => STRINGS[x.code] === T);
  const checkDressAnswer = html => {
    const pin = faqVer && FAQ_A1[faqVer.code];
    if (!pin) { P(`FAQ a1: no literal pin for version ${faqVer ? faqVer.code : '?'} (add one to FAQ_A1 in linkcheck.js)`); return; }
    const a = html.trim();
    if (!/^<div class="answer">[\s\S]*<\/div>$/.test(a)) { P('FAQ a1: answer is not wrapped in <div class="answer">'); return; }
    const t = a.match(/<p class="answer-title"><strong>([^<]*)<\/strong><\/p>/);
    if (!t || decode(t[1]) !== pin.title) P(`FAQ a1: title is "${t ? decode(t[1]) : '(missing)'}", expected "${pin.title}" in <p class="answer-title"><strong>`);
    const paras = [...a.matchAll(/<p>([^<]*)<\/p>/g)].map(m => decode(m[1]));   // plain <p> only (not the verse, which is inside the blockquote, checked below)
    const bqStart = a.indexOf('<blockquote');
    const parasBefore = [...(bqStart >= 0 ? a.slice(0, bqStart) : a).matchAll(/<p>([^<]*)<\/p>/g)].map(m => decode(m[1]));
    if (parasBefore.length !== 2 || parasBefore[0] !== pin.p1 || parasBefore[1] !== pin.p2) P(`FAQ a1: the two paragraphs are not exactly p1 and p2 (found ${parasBefore.length}: ${JSON.stringify(parasBefore).slice(0, 200)})`);
    const uls = a.match(/<ul>[\s\S]*?<\/ul>/g) || [];
    if (uls.length !== 1) P(`FAQ a1: ${uls.length} lists, expected exactly 1`);
    else {
      const lis = [...uls[0].matchAll(/<li>([^<]*)<\/li>/g)].map(m => decode(m[1]));
      const liTags = (uls[0].match(/<li\b/g) || []).length;
      if (liTags !== 4 || lis.length !== 4) P(`FAQ a1: the list has ${liTags} items, expected exactly 4 plain items`);
      else pin.li.forEach((v, i) => { if (lis[i] !== v) P(`FAQ a1: list item ${i + 1} is "${lis[i]}", expected "${v}"`); });
    }
    const pr = a.match(/<p><strong>([^<]*)<\/strong> ([^<]*)<\/p>/);
    if (!pr || decode(pr[1]) !== pin.label || decode(pr[2]) !== pin.principle) P(`FAQ a1: principle line is not <p><strong>${pin.label}</strong> ${pin.principle.slice(0, 40)}...</p>`);
    const bqs = a.match(/<blockquote\b[^>]*>/g) || [];
    if (bqs.length !== 1) P(`FAQ a1: ${bqs.length} blockquotes in the answer, expected 1 (the verse)`);
    else {
      if (attr(bqs[0], 'class') !== 'answer-verse') P('FAQ a1: the verse blockquote needs class="answer-verse"');
      const bl = attr(bqs[0], 'lang');
      if (pin.lang && bl !== pin.lang) P(`FAQ a1: the verse blockquote needs lang="${pin.lang}" (this page quotes the standard Albanian verse)`);
      if (!pin.lang && bl !== null && bl !== undefined) P(`FAQ a1: the verse blockquote must have no lang attribute on this page (it has lang="${bl}")`);
      const vb = a.match(/<blockquote\b[^>]*>\s*<p>([^<]*)<\/p>\s*<footer>&ndash; <cite>([^<]*)<\/cite><\/footer>\s*<\/blockquote>\s*<\/div>$/);
      if (!vb) P('FAQ a1: the verse blockquote is not <p>verse</p><footer>&ndash; <cite>ref</cite></footer> at the end of the answer');
      else {
        if (decode(vb[1]) !== pin.verse) P(`FAQ a1: verse is "${decode(vb[1])}", expected "${pin.verse}"`);
        if (decode(vb[2]) !== pin.ref) P(`FAQ a1: verse reference is "${decode(vb[2])}", expected "${pin.ref}"`);
      }
    }
    // the whole answer, element for element and in this order (catches anything extra or reordered)
    const want = `<div class="answer"><p class="answer-title"><strong>${escHtml(pin.title)}</strong></p><p>${escHtml(pin.p1)}</p><p>${escHtml(pin.p2)}</p><ul>${pin.li.map(x => `<li>${escHtml(x)}</li>`).join('')}</ul><p><strong>${escHtml(pin.label)}</strong> ${escHtml(pin.principle)}</p><blockquote class="answer-verse"${pin.lang ? ` lang="${pin.lang}"` : ''}><p>${escHtml(pin.verse)}</p><footer>&ndash; <cite>${escHtml(pin.ref)}</cite></footer></blockquote></div>`;
    if (a.replace(/>\s+</g, '><') !== want) P('FAQ a1: the answer does not match the pinned structure exactly (title, p1, p2, 4 list items, principle, verse blockquote, in that order)');
    if (paras.length !== 3) P(`FAQ a1: ${paras.length} plain <p> elements, expected 3 (p1, p2, the verse)`);
  };
  if (T['pv.faq.a1'] !== undefined) P('FAQ a1: the old plain key pv.faq.a1 is still in the strings file (replaced by pv.faq.a1.*)');
  if (/\bundefined\b/.test(main.replace(/<[^>]+>/g, ' '))) P('page text contains "undefined" (a missing string)');
  for (const old of ['Vishuni rehat', 'Veshuni rehat', 'Dress comfortably']) if (s.includes(old)) P(`FAQ a1: old answer text "${old}" is still on the page`);
  const faq = sectionHtml('pyetje');
  const det = [...faq.matchAll(/<details( open)?>\s*<summary>([^<]*)<\/summary>([\s\S]*?)<\/details>/g)];
  if (det.length !== 5) P(`FAQ has ${det.length} questions, expected 5`);
  else {
    if (!det[0][1] || decode(det[0][2]) !== T['pv.faq.q5'] || !det[0][3].includes(escHtml(T['pv.faq.a5']))) P('FAQ: q5 (English translation) is not first, open, with its answer');
    det.slice(1).forEach((d, i) => {
      const n = i + 1;
      if (decode(d[2]) !== T[`pv.faq.q${n}`]) P(`FAQ q${n}: question wrong`);
      if (n === 1) checkDressAnswer(d[3]);
      else if (!T[`pv.faq.a${n}`] || d[3].trim() !== `<div class="answer"><p>${escHtml(T[`pv.faq.a${n}`])}</p></div>`) P(`FAQ a${n}: answer is not pv.faq.a${n} as one plain paragraph`);
      if (/class="ph-text"|<div class="ph">|class="flag ph-flag"/.test(d[3])) P(`FAQ a${n}: placeholder text or flag in the answer (it has real text)`);
    });
    // exactly one blockquote in the FAQ (the q1 verse); the faith quote is counted in #besimi, and the page-wide blockquote count (2) is checked after the faith checks
    const fbq = (faq.match(/<blockquote\b/g) || []).length;
    if (fbq !== 1) P(`FAQ: ${fbq} blockquotes in #pyetje, expected 1 (the dress-code verse)`);
  }
  // pastor (edit 15): real bio, no placeholder text; exactly ONE <img> in #pastori: the local cropped file
  // assets/img/pastor-elmas-shehu.jpg (only him in the file), alt = pastor.photo.alt, inside .pastor-photo.
  // The old stand-in tile (role="img", visible label, pastor.photo.label) is gone.
  const pas = sectionHtml('pastori');
  const pImgs = [...pas.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  if (pImgs.length !== 1) P(`pastor: ${pImgs.length} images in #pastori, expected exactly the one pastor-elmas-shehu.jpg`);
  else {
    if (!/^(\.\.\/)*assets\/img\/pastor-elmas-shehu\.jpg$/.test(attr(pImgs[0], 'src') || '')) P(`pastor: the image is not the local assets/img/pastor-elmas-shehu.jpg (${attr(pImgs[0], 'src')})`);
    if (!(attr(pImgs[0], 'alt') || '').trim() || decode(attr(pImgs[0], 'alt')) !== T['pastor.photo.alt']) P('pastor: photo alt missing or not pastor.photo.alt');
    if (!/<div class="pastor-photo"><img\b/.test(pas)) P('pastor: the photo is not inside div.pastor-photo');
  }
  if (/role="img"|pastor-photo-label/.test(pas)) P('pastor: the old photo stand-in tile is still in #pastori');
  if ('pastor.photo.label' in T) P('pastor: pastor.photo.label is still in the strings file (retired)');
  for (const k of ['pastor.name', 'pastor.bio1', 'pastor.bio2', 'pastor.bio3']) if (!decode(pas.replace(/<span lang="[^"]+">([^<]*)<\/span>/g, '$1')).includes(T[k])) P(`pastor: ${k} text missing`);
  if (/class="ph-text"/.test(pas)) P('pastor: placeholder text in the pastor section (his bio is real)');
  // VUSH: the membership line is plain text (no [verify] tag, see the whole-page check); the section holds exactly one picture, the official VUSH logo (checked below)
  const vush = sectionHtml('vush');
  if (!vush.includes(`<p class="member">`) || !plain0(vush.match(/<p class="member">[\s\S]*?<\/p>/)[0]).includes(T['about.vush'])) P('VUSH: membership line (about.vush) missing');
  if (/class="ph-text"|<div class="ph">/.test(vush)) P('VUSH: placeholder text in the VUSH section (it has real text)');
  // VUSH logo (IP ruling 2026-11-12): exactly one image, the local official file, with alt, inside a link to https://vush.al/; no other picture; no drawn svg
  const vImgs = [...vush.matchAll(/<img\b[^>]*>/g)].map(m => m[0]);
  if (vImgs.length !== 1) P(`VUSH: ${vImgs.length} images in the VUSH section, expected exactly the one vush-logo.jpg`);
  else {
    if (!/^(\.\.\/)*assets\/img\/vush-logo\.jpg$/.test(attr(vImgs[0], 'src') || '')) P('VUSH: the image is not the local assets/img/vush-logo.jpg');
    if (!(attr(vImgs[0], 'alt') || '').trim() || decode(attr(vImgs[0], 'alt')) !== T['vush.logo_alt']) P('VUSH: logo alt missing or not vush.logo_alt');
    if (!/<a href="https:\/\/vush\.al\/"[^>]*>\s*<img\b/.test(vush)) P('VUSH: the logo is not inside a link to https://vush.al/');
  }
  if ((vush.match(/<svg\b/g) || []).length !== (vush.match(/<svg class="ic[ "]/g) || []).length) P('VUSH: a drawn picture (svg) in the VUSH section (never draw the VUSH logo)');
  if (!/<a href="https:\/\/vush\.al\/"[^>]*class="inline-link"[^>]*>[^<]+(<span class="vh"[^>]*>[^<]*<\/span>)?<\/a>/.test(vush)) P('VUSH: text link to https://vush.al/ missing');
  const qRe = new RegExp('<a\\b[^>]*href="' + reEsc(QIRIAZI) + '"[^>]*>([^<]*)(?:<span class="vh"[^>]*>[^<]*</span>)?</a>', 'g');
  const vushPlain = vush.replace(qRe, '$1');
  for (const k of ['vush.text1', 'vush.text2', 'vush.text3', 'vush.text4', 'vush.source', 'vush.link_label']) if (!vushPlain.includes(escHtml(T[k]))) P(`VUSH: ${k} text missing`);
  // Gjerasim Qiriazi link (Rob, edit 5): exactly once on the page, inside #vush, on the FIRST mention of his name
  const qAll = [...s.matchAll(qRe)], qIn = [...vush.matchAll(qRe)];
  if (qAll.length !== 1 || qIn.length !== 1) P(`VUSH: Gjerasim Qiriazi link ${qAll.length} time(s) on the page, ${qIn.length} in #vush; expected exactly 1, in #vush`);
  else {
    if (!/^Gjerasim Qiriazi\p{L}*$/u.test(qIn[0][1])) P(`VUSH: Gjerasim Qiriazi link text is "${qIn[0][1]}"`);
    if (vush.slice(0, qIn[0].index).replace(/<[^>]+>/g, '').includes('Gjerasim Qiriazi')) P('VUSH: the Gjerasim Qiriazi link is not on the first mention of his name');
    // looks like the other links; it opens in a new tab like every external link (rule at the end of onePage)
    if (attr(qIn[0][0], 'class') !== 'inline-link') P('VUSH: Gjerasim Qiriazi link must look like the other links (class inline-link)');
  }
  // Logo placement (IP ruling 2, condition 2): exactly once on the whole page, only inside #vush, after
  // its heading. Never in the header, hero, menu, footer or head (favicon, og:image, twitter:image).
  const pageDir = path.dirname(path.join(SITE, rel));
  const logoRefs = [...s.matchAll(/\s(?:src|href|content|srcset|poster)="([^"]*)"/g)]
    .filter(m => m[1].split(/[\s,]+/).some(u => u && !/^[a-z]+:/i.test(u) && /\.(jpe?g|png|gif|webp|svg|ico|avif)$/i.test(u.split('#')[0]) && isLogoFile(path.resolve(pageDir, u.split('#')[0]))));
  const vStart = s.indexOf(vush), vEnd = vStart + vush.length;
  if (logoRefs.length !== 1) P(`VUSH: the logo is referenced ${logoRefs.length} time(s) on the page, expected exactly 1 (in #vush)`);
  const outside = logoRefs.filter(m => !vush || m.index < vStart || m.index > vEnd);
  if (outside.length) P(`VUSH: the logo is referenced outside #vush (${outside.map(m => m[1]).join(', ')})`);
  const head = s.slice(0, s.indexOf('</head>'));
  if (/vush/i.test(head)) P('VUSH: the page head (favicon, og:image, twitter:image ...) mentions vush');
  if ((s.match(/class="vush-logo"/g) || []).length !== (vush.match(/class="vush-logo"/g) || []).length) P('VUSH: a .vush-logo element outside #vush');
  const hIdx = vush.search(/<h2\b/), lIdx = vush.search(/class="vush-logo"/);
  if (lIdx >= 0 && (hIdx < 0 || lIdx < hIdx)) P('VUSH: the logo comes before the section heading');
  // Statement of Faith (#besimi, IP ruling 2 section 3): VUSH's text in ONE blockquote (cite = the PDF),
  // the credit line and the PDF link directly under it, no [verify] tag, no placeholder.
  const fa = sectionHtml('besimi');
  const bqs = fa.match(/<blockquote\b[^>]*>/g) || [];
  if (bqs.length !== 1) P(`faith: ${bqs.length} blockquotes in #besimi, expected 1`);
  else {
    if (attr(bqs[0], 'cite') !== FAITH_PDF) P('faith: blockquote cite is not the VUSH PDF URL');
    // Albanian pages other than the default (Gheg) quote the standard text, marked with the default lang
    const ver = VERSIONS.find(x => STRINGS[x.code] === T);
    const albanianOther = ver && ver.code !== DEFAULT.code && baseLang(ver.code) === baseLang(DEFAULT.code);
    if (albanianOther && attr(bqs[0], 'lang') !== DEFAULT.code) P(`faith: blockquote needs lang="${DEFAULT.code}" (the quote is the standard Albanian text)`);
    if (albanianOther) for (const k of ['faith.we_believe', ...[1, 2, 3, 4, 5, 6, 7].map(i => 'faith.text' + i)]) if (T[k] !== STRINGS[DEFAULT.code][k]) P(`faith: ${k} differs from the default version (VUSH's text is quoted unchanged)`);
    const other = ver && baseLang(ver.code) !== baseLang(DEFAULT.code);
    const notes = (fa.match(/<p class="faith-note">([^<]*)<\/p>/g) || []);
    if (other && (notes.length !== 1 || !fa.includes(`<p class="faith-note">${escHtml(T['faith.translation_note'] || '')}</p>`))) P('faith: translation note (faith.translation_note) missing on a translated page');
    if (!other && notes.length) P('faith: translation note on an Albanian page');
  }
  if (bqs.some(b => /class="answer-verse"/.test(b))) P('faith: an FAQ verse blockquote (.answer-verse) inside #besimi');
  // page-wide: exactly 2 blockquotes, the faith quote (in #besimi) and the dress-code verse (.answer-verse, in #pyetje)
  const allBq = s.match(/<blockquote\b[^>]*>/g) || [];
  if (allBq.length !== 2) P(`page: ${allBq.length} blockquotes, expected 2 (the faith quote in #besimi and the FAQ verse in #pyetje)`);
  if (allBq.filter(b => /class="answer-verse"/.test(b)).length !== 1 || !/<blockquote class="answer-verse"/.test(sectionHtml('pyetje'))) P('page: the .answer-verse blockquote must be on the page once, inside #pyetje');
  if (!new RegExp('<a href="' + reEsc(FAITH_PDF) + '"[^>]*>[^<]+(<span class="vh"[^>]*>[^<]*</span>)?</a>').test(fa)) P('faith: link to the VUSH PDF missing');
  if (!/<\/blockquote>\s*(<p class="faith-note">[^<]*<\/p>\s*)?<p class="faith-source">[^<]*<\/p>\s*<p class="faith-link"><a\b/.test(fa)) P('faith: credit line and PDF link are not directly under the quote');
  if (!fa.includes(`<p class="faith-source">${escHtml(T['faith.source'])}</p>`)) P('faith: faith.source credit line missing');
  if (/class="ph-text"|<div class="ph">|class="flag ph-flag"/.test(fa)) P('faith: placeholder text or flag in #besimi');
  const faPlain = decode(fa.replace(/<span lang="[^"]+">([^<]*)<\/span>/g, '$1'));
  for (const k of ['faith.lead', 'faith.we_believe', 'faith.link_label', ...[1, 2, 3, 4, 5, 6, 7].flatMap(i => ['about.beliefs.item' + i, 'faith.text' + i])]) if (!faPlain.includes(T[k])) P(`faith: ${k} text missing`);
  // ---- Contact data and map (KJT-SI-004 edit 9) ----
  // Real data now: no example-data note, no old example values, the retired key is gone.
  if (/class="example-note"/.test(s)) P('contact: the example-data note is still on the page');
  if ('contact.example_note' in T) P('contact: contact.example_note is still in the strings file (retired)');
  for (const old of ['example.com', '69 000 0000', 'Lagjja nr. 1', '9701']) if (s.includes(old)) P(`contact: old example value "${old}" still on the page`);
  const footer = (s.match(/<footer class="site-footer[\s\S]*?<\/footer>/) || [''])[0];
  const adr = sectionHtml('adresa'), kon = sectionHtml('kontakt');
  const plain = x => decode(x.replace(/<[^>]+>/g, ''));
  // address (street + city) in #adresa, #kontakt and the footer
  for (const [where, h] of [['#adresa', adr], ['#kontakt', kon], ['footer', footer]]) {
    if (!plain(h).includes(T['loc.address']) || !plain(h).includes(T['loc.city'])) P(`contact: address (loc.address + loc.city) missing in ${where}`);
  }
  // phone and email: in #kontakt and the footer, each a link (tel:+355... / mailto:) showing loc.phone / loc.email
  const telRe = new RegExp('<a href="' + reEsc(LINKS.TEL) + '"[^>]*>' + reEsc(escHtml(T['loc.phone'])) + '</a>');
  const mailRe = new RegExp('<a href="' + reEsc(LINKS.MAILTO) + '"[^>]*>' + reEsc(escHtml(T['loc.email'])) + '</a>');
  for (const [where, h] of [['#kontakt', kon], ['footer', footer]]) {
    if (!telRe.test(h)) P(`contact: phone link ${LINKS.TEL} showing "${T['loc.phone']}" missing in ${where}`);
    if (!mailRe.test(h)) P(`contact: email link ${LINKS.MAILTO} showing "${T['loc.email']}" missing in ${where}`);
  }
  if (!s.includes(`href="${LINKS.TEL}"`)) P(`contact: no ${LINKS.TEL} link on the page`);
  if (!s.includes(`href="${LINKS.MAILTO}"`)) P(`contact: no ${LINKS.MAILTO} link on the page`);
  // ---- Church name, town, Albanian sign name and phone text, per version (Rob, 2026-12-10) ----
  // A version that has its own brand.name / brand.city (English: "Triumphant Life Church" / "Saranda") shows them
  // in the header wordmark and the footer; every other version shows the Albanian name and town, tagged with the
  // default language on a non-Albanian page. A version with loc.sign_name (English) shows the Albanian name exactly
  // once on the whole page: the first line of the address block in #adresa, in lang="sq". The phone text is the
  // international form (+355 69 573 1274) on a non-Albanian page and the local form (069 573 1274) on Albanian pages;
  // the tap link is always LINKS.TEL.
  {
    const bver = VERSIONS.find(x => STRINGS[x.code] === T);
    const bOther = !!bver && baseLang(bver.code) !== baseLang(DEFAULT.code);
    const ownBrand = typeof T['brand.name'] === 'string' && typeof T['brand.city'] === 'string';
    const wantName = ownBrand ? T['brand.name'] : 'Kisha Jeta Triumfale', wantCity = ownBrand ? T['brand.city'] : 'Sarandë';
    const wantLang = bOther && !ownBrand ? DEFAULT.code : null;
    const wm = s.match(/<span class="wm"([^>]*)><span class="wm-a">([^<]*)<\/span><span class="wm-b">([^<]*)<\/span><\/span>/);
    if (!wm) P('brand: header wordmark (span.wm > wm-a + wm-b) missing');
    else if (decode(wm[2]) !== wantName || decode(wm[3]) !== wantCity || attr('<x' + wm[1] + '>', 'lang') !== wantLang) P(`brand: header wordmark is "${wm[2]}" / "${wm[3]}" lang="${attr('<x' + wm[1] + '>', 'lang')}", expected "${wantName}" / "${wantCity}" lang="${wantLang}"`);
    const w1 = footer.match(/<p class="wm1"([^>]*)>([^<]*)<\/p>\s*<p class="wm2"([^>]*)>([^<]*)<\/p>/);
    if (!w1) P('brand: footer wordmark (wm1 + wm2) missing');
    else if (decode(w1[2]) !== wantName || decode(w1[4]) !== wantCity || attr('<x' + w1[1] + '>', 'lang') !== wantLang || attr('<x' + w1[3] + '>', 'lang') !== wantLang) P(`brand: footer wordmark is "${w1[2]}" / "${w1[4]}", expected "${wantName}" / "${wantCity}" lang="${wantLang}"`);
    const signKey = typeof T['loc.sign_name'] === 'string';
    const signRe = /<span class="lbl">[^<]*<\/span><br><span class="sign-name" lang="([^"]*)">([^<]*)<\/span><br>/;
    const sg = adr.match(signRe);
    if (signKey) {
      if (!sg || sg[1] !== DEFAULT.code || decode(sg[2]) !== T['loc.sign_name']) P(`brand: #adresa needs the Albanian name "${T['loc.sign_name']}" as the first line of the address block, lang="${DEFAULT.code}"`);
      if ((s.match(/sign-name/g) || []).length !== 1) P('brand: the Albanian sign name (sign-name) must be on the page exactly once, in #adresa');
      const albCount = (s.match(/Jeta Triumfale/g) || []).length;
      if (albCount !== 1) P(`brand: "Kisha Jeta Triumfale" appears ${albCount} time(s) on this page, expected exactly once (the address line in #adresa)`);
    } else if (/sign-name/.test(s)) P('brand: a sign-name line on a version that has no loc.sign_name');
    if (ownBrand) {
      const sar = (s.match(/Sarand(ë|&euml;|ë)/g) || []).length;
      if (sar) P(`brand: "Sarandë" appears ${sar} time(s) on this page; a version with its own brand.city must use only its own spelling`);
    }
    const wantPhone = bOther ? '+355 69 573 1274' : '069 573 1274';
    if (T['loc.phone'] !== wantPhone) P(`contact: loc.phone is "${T['loc.phone']}", expected "${wantPhone}" (international form on non-Albanian pages, local form on Albanian pages)`);
    // English literal pins (the wording Rob approved on 2026-12-10)
    const PINS = bver && bver.code === 'en' ? {
      'brand.name': 'Triumphant Life Church', 'brand.city': 'Saranda', 'loc.sign_name': 'Kisha Jeta Triumfale', 'loc.city': 'Saranda, Albania',
      'pv.faq.a3': 'Yes! We love having families with us, so we offer a dedicated play area during the service. You are welcome to stay with your little ones there whenever you need to—it’s set up so you can still clearly hear the message while your children play.',
      'pv.faq.a4': 'Absolutely! Whether you are exploring faith for the first time or just visiting Saranda, we would love to welcome you.',
    } : bver && bver.code === 'sq' ? {
      'pv.faq.a3': 'Po! Na gëzon shumë kur familjet janë mes nesh, ndaj gjatë shërbesës kemi një kënd lojërash të posaçëm për fëmijët. Jeni të mirëpritur të qëndroni aty me të vegjlit tuaj sa herë që ju duhet. Këndi është rregulluar që edhe aty ta dëgjoni qartë predikimin, ndërsa fëmijët tuaj luajnë.',
      'pv.faq.a4': 'Patjetër! Qoftë nëse po njiheni me besimin për herë të parë, qoftë nëse thjesht po e vizitoni Sarandën, do të gëzohemi shumë t\'ju mirëpresim.',
    } : bver && bver.code === 'sq-x-geg' ? {
      'pv.faq.a3': 'Po! Na gëzon shumë kur familjet janë mes nesh, ndaj gjatë shërbesës kemi nji kënd lojërash të posaçëm për fëmijët. Jeni të mirëpritun me qëndrue aty me të vegjlit tuej sa herë që ju duhet. Këndi âsht rregullue që edhe aty ta ndigjoni qartë predikimin, ndërsa fëmijët tuej luajnë.',
      'pv.faq.a4': 'Patjetër! Qoftë nëse po njiheni me besimin për herë të parë, qoftë nëse thjesht po e vizitoni Sarandën, kemi me u gëzue shumë me ju mirëpritë.',
    } : {};
    for (const [k, v] of Object.entries(PINS)) if (T[k] !== v) P(`English wording: ${k} is "${T[k]}", expected "${v}"`);
    if (bver && bver.code === 'en' && /translated from Albanian/i.test(T['faith.lead'] || '')) P('faith: the English intro (faith.lead) must not repeat "translated from Albanian" (the bottom note says it)');
  }
  // map panel: exactly one, in #adresa; embed address only in data-map-src (exact); title = map.title;
  // "Show map" button and the note start hidden (no JS = no button); the drawn stand-in inside the frame;
  // the open link = MAP_OPEN, text map.open_link, new tab.
  if ((s.match(/\sdata-map[\s>]/g) || []).length !== 1 || !/\sdata-map[\s>]/.test(adr)) P('map: expected exactly one map panel (data-map), inside #adresa');
  const frameTag = (adr.match(/<div class="map-frame"[^>]*>/) || [''])[0];
  if (!frameTag) P('map: no map frame (div.map-frame) in #adresa');
  else {
    if (attr(frameTag, 'data-map-src') !== MAP_EMBED) P(`map: data-map-src is not the embed link from tools/contact-links.js (${(attr(frameTag, 'data-map-src') || '').slice(0, 80)})`);
    if (decode(attr(frameTag, 'data-map-title') || '') !== T['map.title']) P('map: data-map-title is not map.title');
  }
  if (!/<div class="map-frame"[^>]*>\s*<div class="map-standin" aria-hidden="true">/.test(adr)) P('map: the drawn stand-in is not what the map frame shows on load');
  const showBtn = adr.match(/<button\b([^>]*)\sdata-map-show\b([^>]*)>([\s\S]*?)<\/button>/);
  if (!showBtn) P('map: no "Show map" button (data-map-show)');
  else {
    if (!/\shidden(\s|$)/.test(showBtn[1] + showBtn[2] + ' ')) P('map: the "Show map" button is not hidden in the HTML (it must do nothing without JS)');
    if (plain(showBtn[3]).trim() !== T['map.show_btn']) P('map: button text is not map.show_btn');
    if (!/type="button"/.test(showBtn[1])) P('map: the "Show map" button needs type="button"');
  }
  const note = adr.match(/<p class="map-note"([^>]*)>([\s\S]*?)<\/p>/);
  if (!note) P('map: no map note (map.notice)');
  else {
    if (plain(note[2]).trim() !== T['map.notice']) P('map: note text is not map.notice');
    if (!/\sdata-map-note\b/.test(note[1]) || !/\shidden\b/.test(note[1])) P('map: the note must carry data-map-note and start hidden (shown with the button)');
  }
  // exactly THREE Google Maps links on the page (edit 14, KJT-17): the button (data-directions) in #adresa, text
  // map.open_link, and one address link (data-club-map) in each #ngjarjet tile (Prayer Group, English Club).
  // All MAP_OPEN, new tab, rel noopener noreferrer; no separate link inside the map panel.
  const mapLinks = (s.match(/<a\b[^>]*>/g) || []).filter(x => attr(x, 'href') === MAP_OPEN || /google\.[a-z.]+\/maps/.test(attr(x, 'href') || ''));
  if (mapLinks.length !== 3) P(`map: expected exactly three Google Maps links on the page (#adresa button + the address in both #ngjarjet tiles), found ${mapLinks.length}`);
  if (mapLinks.some(x => attr(x, 'href') !== MAP_OPEN)) P('map: every Google Maps link must go to MAP_OPEN');
  if (mapLinks.filter(x => /\sdata-directions\b/.test(x)).length !== 1 || mapLinks.filter(x => /\sdata-club-map\b/.test(x)).length !== 2) P('map: the three Google Maps links must be the data-directions button and the two data-club-map addresses');
  // address link: in EACH tile of #ngjarjet, one line loc.address + ", " + loc.city (the same keys as #adresa),
  // street in lang="<default>" on non-Albanian pages, a map pin svg (aria-hidden), no aria-label (its
  // name is the visible address, WCAG 2.5.3)
  for (const [who, tile, name] of [['prayer', prayer, 'Prayer Group'], ['club', club, 'English Club']]) {
    const ca = tile.match(/<dd class="club-addr"><a\b([^>]*)>([\s\S]*?)<\/a><\/dd>/);
    if (!ca) { P(`${who}: no address link (dd.club-addr > a) in the ${name} tile of #ngjarjet`); continue; }
    const tag = '<a' + ca[1] + '>';
    if (attr(tag, 'href') !== MAP_OPEN) P(`${who}: address link does not go to MAP_OPEN`);
    if (attr(tag, 'target') !== '_blank') P(`${who}: address link must open in a new tab (target="_blank")`);
    const rl = (attr(tag, 'rel') || '').split(/\s+/);
    if (!rl.includes('noopener') || !rl.includes('noreferrer')) P(`${who}: address link rel must contain noopener and noreferrer`);
    if (!/\sdata-club-map\b/.test(ca[1])) P(`${who}: address link has no data-club-map`);
    if (/\saria-label(ledby)?=/.test(ca[1])) P(`${who}: address link has an aria-label; its name must be the visible address (WCAG 2.5.3)`);
    const shown = plain(dropNT(ca[2])).trim();
    if (shown !== `${T['loc.address']}, ${T['loc.city']}`) P(`${who}: address text is "${shown}", expected loc.address + ", " + loc.city`);
    const svgs = ca[2].match(/<svg\b[^>]*>/g) || [];
    if (svgs.length !== 1 || !/aria-hidden="true"/.test(svgs[0]) || /<use\b/.test(ca[2])) P(`${who}: address link needs exactly one inline pin svg with aria-hidden="true"`);
    const ver = VERSIONS.find(x => STRINGS[x.code] === T);
    if (ver && baseLang(ver.code) !== baseLang(DEFAULT.code) && !ca[2].includes(`<span lang="${DEFAULT.code}">${escHtml(T['loc.address'])}</span>`)) P(`${who}: street name not wrapped in lang="${DEFAULT.code}" on a non-Albanian page`);
  }
  const dir = adr.match(/<a\b([^>]*)\sdata-directions\b([^>]*)>([\s\S]*?)<\/a>/);
  if (!dir) P('map: no directions button (data-directions) in #adresa');
  else {
    const tag = '<a' + dir[1] + ' ' + dir[2] + '>';
    if (attr(tag, 'href') !== MAP_OPEN) P('map: directions button does not link to MAP_OPEN');
    if (attr(tag, 'target') !== '_blank') P('map: directions button must open in a new tab (target="_blank")');
    const rel = (attr(tag, 'rel') || '').split(/\s+/);
    if (!rel.includes('noopener') || !rel.includes('noreferrer')) P('map: directions button rel must contain noopener and noreferrer');
    if (plain(dropNT(dir[3])).trim() !== T['map.open_link']) P('map: directions button text is not map.open_link');
    if (/\sclass="[^"]*\bmap-open\b/.test(tag)) P('map: stray map-open class');
  }
  if (/\bmap-open\b/.test(adr.replace(/<a\b[^>]*data-directions[^>]*>/, ''))) P('map: the separate "Open in Google Maps" link (map-open) is still in the page');
  // ---- New tab for every link to another site (Rob, KJT-SI-004 edit 13) ----
  // Every <a href="http(s)://..."> has target="_blank", rel with noopener AND noreferrer, and ends with
  // ONE visually hidden note: <span class="vh"> + " " + a11y.new_tab, in the page's language (it carries
  // lang="<page>" only when the link itself has another lang, e.g. the Albanian name on the English page).
  // Internal links (#jumps, language menu, other versions), tel: and mailto: have NO target.
  // (This replaces the old "same tab" rules for the Gjerasim Qiriazi, vush.al and Facebook links.)
  const NT = T['a11y.new_tab'];
  if (!NT) P('new tab: a11y.new_tab missing from the strings file');
  const pageLang = attr((s.match(/<html\b[^>]*>/) || [''])[0], 'lang');
  let ext = 0;
  for (const m of s.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)) {
    const tag = '<a' + m[1] + '>', href = attr(tag, 'href') || '';
    if (/^https?:/i.test(href)) {
      ext++;
      const who = 'external link ' + decode(href).slice(0, 70);
      if (attr(tag, 'target') !== '_blank') P(`new tab: ${who} has no target="_blank"`);
      const rel = (attr(tag, 'rel') || '').split(/\s+/);
      if (!rel.includes('noopener') || !rel.includes('noreferrer')) P(`new tab: ${who} rel must contain noopener and noreferrer (rel="${attr(tag, 'rel') || ''}")`);
      const notes = [...m[2].matchAll(NT_RE)];
      if (notes.length !== 1 || !m[2].endsWith(notes[0][0]) || decode(notes[0][2]) !== ' ' + NT) P(`new tab: ${who} needs exactly one hidden a11y.new_tab note at its end`);
      else {
        const nl = attr('<x' + notes[0][1] + '>', 'lang'), want = attr(tag, 'lang') !== null ? pageLang : null;
        if (nl !== want) P(`new tab: ${who} note lang="${nl}" (expected ${want === null ? 'none: it inherits the page' : want})`);
      }
      if (!dropNT(m[2]).replace(/<[^>]+>/g, '').trim() && !/<img\b[^>]*\salt="[^"]+"/.test(m[2])) P(`new tab: ${who} has no visible text or image alt`);
    } else if (attr(tag, 'target') !== null) P(`new tab: internal link ${href} has target="${attr(tag, 'target')}" (internal, tel: and mailto: links open in the same tab)`);
  }
  if (ext < 9) P(`new tab: ${ext} external links on the page, expected at least 9 (directions, prayer address, club address, faith PDF, VUSH logo, Qiriazi, vush.al, Facebook x2)`);
  // the note span is used only inside external links: one per link, nowhere else
  const allNotes = (s.match(NT_RE) || []).length;
  if (allNotes !== ext) P(`new tab: ${allNotes} hidden new-tab notes on the page for ${ext} external links (one each, nowhere else)`);
}
function plain0(x) { return decode(x.replace(/<[^>]+>/g, '')).trim(); }
function escHtml(x) { return String(x).replace(/&(?![a-z#0-9]+;)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
console.log(`versions=${VERSIONS.map(v => (v.dir || 'root') + ':' + v.code).join(' ')} pages/version=${rootPages.length} language checks=${langChecks} unchecked-translation notices checked=${noteChecks}`);
console.log(`files=${files.length} href/src checked=${refs} img checked=${imgs} problems=${problems.length}`);
problems.forEach(p => console.log('  ' + p));
process.exitCode = problems.length ? 1 : 0;
