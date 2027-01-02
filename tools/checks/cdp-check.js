// Browser check of every page in headless Chrome: 360px and 1280px, four theme modes.
// Since KJT-SI-004 there is ONE scrolling page (index.html) per published language.
//
// Theme modes (all four are run):
//   pref-light  prefers-color-scheme: light, no data-theme
//   pref-dark   prefers-color-scheme: dark,  no data-theme
//   attr-dark   data-theme="dark"  set on <html> while the system says light
//   attr-light  data-theme="light" set on <html> while the system says dark
//   Each must give the expected page background (dark = dark, light = light).
//
// Checks per page: no horizontal scroll, one h1, images decode, concept ribbon on top (only when
// "showConceptRibbon" is true in tools/strings/languages.json), skip link first, correct theme,
// tap targets, 16px side gutter (360px), phone menu (opens, holds one "on this page" link per
// section, closes on Escape, focus returns to the menu button, language button visible, menu
// targets >= 44px; at 360px it taps ONE jump link, #vush (not all nine): the menu closes and that
// section lands under the header), no <form> left
// (the sample forms were dropped). Jump menu (pref-light, both widths): every "on this page" link
// lands its section's top edge below the sticky header, with the heading on screen (at 360px by the
// same anchor scroll, not by tapping each link).
// Unchecked-translation notice: on every page of a version with "nativeReviewed": false (exactly
// one, visible, first in <main>, right under the header; its link opens the same page in the
// default version, which must exist, with hreflang = the default language) and on no other page.
//
// Language dropdown (pref-light, 360px inside the phone menu and 1280px in the header), with real
// key presses sent through the browser: Enter opens; the list holds one link per version in
// languages.json, exactly one marked current (the page's own language); every link is >= 44px and
// fully on screen; Tab walks the links in order and tabbing past the last one closes the list;
// Space opens; Escape closes and puts focus back on the button (and, in the phone menu, leaves the
// menu open); a click outside closes. In the phone menu the open list must not push the sheet
// sideways (no second column, no sideways scroll). Stress test: the list is padded to 5 more
// entries than languages.json has (at least 12) and must stay on screen and scroll inside itself.
// The language list comes only from tools/strings/languages.json; nothing here names a language.
//
// Tap-target rule (WCAG 2.5.5 / our own bar): every visible link, button, summary, input and
// textarea must be >= 44px in BOTH width and height, in every mode. This includes the skip link.
// EXEMPT (explicitly, per WCAG: "inline" targets in a sentence): a link that is display:inline and
// sits inside a paragraph with other text around it. Links on their own line (for example "Read
// more >") are not inline and must pass.
//
// Map, click-to-load (KJT-SI-004 edit 9, compliance ruling 1): on EVERY page load in every mode and
// width, no request may go to any Google address except fonts.googleapis.com / fonts.gstatic.com
// (row field google=). Then a map pass (pref-light, 360 and 1280, every page): before the click there
// is no iframe, the "Show map" button, the note and the open link are visible, and the page has exactly
// THREE Google Maps links (the "Open in Google Maps" button in #adresa and the address in each #ngjarjet
// tile, Prayer Group and English Club: new tab, accessible name = the visible address + the new-tab note, >= 44px tall); after the
// click the iframe is there with exactly the embed link from tools/contact-links.js, its title
// (map.title), loading="lazy", referrerpolicy="strict-origin-when-cross-origin", no sideways scroll,
// focus on the map.
// A no-JS pass: the button and note stay hidden, the open link is there, nothing loads from Google.
//
// Back to top (KJT-SI-004 item 17): on every page at 360 and 1280, from disk (file:) with scripts on
// and off, and over http: scroll to the bottom, click "Back to top"; window.scrollY must be 0 and the
// address must end in #top. The #top target must not be sticky or fixed (the old bug).
//
// Remembered language (KJT-SI-004 edit 10, compliance ruling 2), two parts:
//   over http: the check starts its own tiny web server (127.0.0.1, random port, serves siteDir
//     read-only) because cookies need a web address. No cookie before a pick; picking a language
//     sets lang=<code> (Path=/, about one year, SameSite=Lax; Secure only on https, so not Secure here); the root page then
//     opens the picked language; picking Tosk writes lang=sq and the root stays; invalid or held
//     values never redirect; the geg/ and en/ pages never redirect; a plain section anchor is carried
//     over (root#adresa with a remembered language opens <folder>/index.html#adresa). Every test
//     value is read back after it is set; a value the browser would not take is a FAIL row ("could
//     not set test value"), never a silent pass.
//   from disk (file:): the same rules with localStorage (pages opened by double-click usually
//     cannot keep cookies). The check clears that storage before and after, so it does not leak
//     into the page runs.
//
// Loop rule: a page that throws or times out is recorded as a FAIL row and the run continues. The
// same holds in every pass: each page (main runs, logo, map, no-JS), each language chain (a failed
// step ends only that language's chain), each test value and each page in the remembered-language
// passes has its own try/catch.
// Exit code: 0 = every run ok, 1 = at least one FAIL (or the check itself could not run).
//
// Run from the repo root:
//   node --experimental-websocket tools/checks/cdp-check.js [siteDir] [outDir] [shots]
//   (Node 22+ has WebSocket built in and needs no flag.)
// siteDir defaults to site/. outDir (Chrome profile + optional screenshots) defaults to a
// folder in the system temp directory, so nothing is written into the repo.
// Chrome path: set CHROME_PATH if Chrome is not at the default Windows location.
'use strict';
if (typeof WebSocket === 'undefined') { console.error('No WebSocket: run with node --experimental-websocket (Node 20) or use Node 22+.'); process.exit(1); }
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');
const os = require('os');
const { fileURLToPath, pathToFileURL } = require('url');
const LINKS = require('../contact-links');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'site'));
const OUTD = path.resolve(process.argv[3] || path.join(os.tmpdir(), 'kjt-cdp-check'));
const LANGS = require('../languages').loadOrExit('cdp-check');
const VERSIONS = LANGS.versions;
const DEFAULT = LANGS.defaultVersion;
const SHOW_RIBBON = LANGS.showConceptRibbon;
const SHOW_HISTORY = LANGS.showHistory;   // "Our Story" (#historia) switch
const shots = process.argv[4] === 'shots';
fs.mkdirSync(OUTD, { recursive: true });
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (!fs.existsSync(CHROME)) { console.error('Chrome not found at ' + CHROME + ' (set CHROME_PATH)'); process.exit(1); }
// Debugging port: 0 = Chrome picks a free one and writes it to <profile>/DevToolsActivePort. A fixed
// port can attach this check to ANOTHER Chrome already using it (seen 2026-11-12: a browser from a
// different run on the old fixed port 9333 navigated pages mid-run).
const PROFILE = path.join(OUTD, 'profile');
const PORT_FILE = path.join(PROFILE, 'DevToolsActivePort');
try { fs.rmSync(PORT_FILE, { force: true }); } catch { }
// The page's sections, in page order (tools/build-site.js SECTIONS; linkcheck checks the same list).
const SECTIONS = ['oraret', 'adresa', 'pastori', ...(SHOW_HISTORY ? ['historia'] : []), 'besimi', 'vush', 'ngjarjet', 'pyetje', 'kontakt'];
const LOAD_TIMEOUT = 10000;   // ms to wait for a page load before it counts as a FAIL
const CALL_TIMEOUT = 20000;   // ms for any single browser call
const proc = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + PROFILE, '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });

function getJSON(u) { return new Promise((res, rej) => http.get(u, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } }); }).on('error', rej)); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
// Windows paths: the drive letter and folder names may differ only in case (c: vs C:).
const samePath = (x, y) => { const n = p => path.resolve(p); return process.platform === 'win32' ? n(x).toLowerCase() === n(y).toLowerCase() : n(x) === n(y); };
const withTimeout = (p, ms, what) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout after ' + ms + 'ms: ' + what)), ms))]);

const MODES = [
  { name: 'pref-light', media: 'light', attr: null, expect: 'light' },
  { name: 'pref-dark', media: 'dark', attr: null, expect: 'dark' },
  { name: 'attr-dark', media: 'light', attr: 'dark', expect: 'dark' },
  { name: 'attr-light', media: 'dark', attr: 'light', expect: 'light' },
];

// VUSH logo check, run inside the page (IP ruling 2, condition 2; code review MINOR 2 and 3):
//   - exactly one logo image on the page, inside #vush, after the section heading
//   - rendered image (getBoundingClientRect) at most 180 x 90 px; the white tile at most 210 px wide
//     (measured at 360 and 1280 in every mode, and at 375 in a separate pass)
//   - untouched: on the image AND every ancestor up to <html>: filter none, opacity 1, mix-blend-mode normal
//   - loaded, on a light, fully opaque tile (background alpha 1)
// Returns { bad: '' or the reasons, size: 'WxH' }.
const LOGO_JS = `() => {
  const all = [...document.images].filter(i => /vush-logo\\./.test(i.getAttribute('src') || ''));
  const vl = document.querySelector('#vush .vush-logo img');
  if (!vl) return { bad: 'no-logo', size: '' };
  const bad = [];
  if (all.length !== 1 || all[0] !== vl) bad.push('logo-images=' + all.length);
  const hd = document.querySelector('#vush h2');
  if (!hd || !(hd.compareDocumentPosition(vl) & Node.DOCUMENT_POSITION_FOLLOWING)) bad.push('not-after-heading');
  for (let el = vl; el; el = el.parentElement) {
    const c = getComputedStyle(el), who = el.tagName.toLowerCase() + (typeof el.className === 'string' && el.className ? '.' + el.className.split(' ')[0] : '');
    if (c.filter !== 'none') bad.push(who + ':filter=' + c.filter);
    if (c.opacity !== '1') bad.push(who + ':opacity=' + c.opacity);
    if (c.mixBlendMode !== 'normal') bad.push(who + ':blend=' + c.mixBlendMode);
  }
  const t = (getComputedStyle(vl.parentElement).backgroundColor.match(/[\\d.]+/g) || []).map(Number);
  if (t.length < 3 || t[0] < 240 || t[1] < 240 || t[2] < 240) bad.push('tile-not-light');
  if (t.length > 3 && t[3] !== 1) bad.push('tile-alpha=' + t[3]);
  if (!vl.naturalWidth) bad.push('not-loaded');
  const r = vl.getBoundingClientRect(), tr = vl.parentElement.getBoundingClientRect();
  const size = Math.round(r.width * 10) / 10 + 'x' + Math.round(r.height * 10) / 10;
  if (r.width > 180.5 || r.height > 90.5) bad.push('size=' + size + '(max 180x90)');
  if (tr.width > 210.5) bad.push('tile-width=' + Math.round(tr.width) + '(max 210)');
  return { bad: bad.join(' '), size };
}`;

(async () => {
  let targets;
  let PORT = 0;
  for (let i = 0; i < 50 && !PORT; i++) { try { PORT = parseInt(fs.readFileSync(PORT_FILE, 'utf8').split(/\r?\n/)[0], 10) || 0; } catch { } if (!PORT) await sleep(200); }
  if (!PORT) throw new Error('Chrome did not start (no DevToolsActivePort file in ' + PROFILE + ')');
  for (let i = 0; i < 50; i++) { try { targets = await getJSON(`http://127.0.0.1:${PORT}/json`); break; } catch { await sleep(200); } }
  if (!targets) throw new Error('Chrome did not start (no debugging port)');
  const page = targets.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = {}; const waiters = [];
  // Every request the page makes (reset before each page load): used for the "nothing from Google
  // before Show map" rule.
  let netLog = [];
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.method === 'Network.requestWillBeSent') netLog.push(m.params.request.url); if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; } else if (m.method) { for (const w of waiters.filter(w => w.m === m.method)) { w.r(m); waiters.splice(waiters.indexOf(w), 1); } } };
  const send = (method, params = {}) => withTimeout(new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); }), CALL_TIMEOUT, method);
  const once = m => { let w; const p = new Promise(r => { w = { m, r }; waiters.push(w); }); p.cancel = () => { const i = waiters.indexOf(w); if (i >= 0) waiters.splice(i, 1); }; return p; };
  const evalv = async expr => {
    const r = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: expr });
    if (r.result && r.result.exceptionDetails) throw new Error('page script error: ' + (r.result.exceptionDetails.exception && r.result.exceptionDetails.exception.description || r.result.exceptionDetails.text));
    return r.result.result.value;
  };
  await send('Page.enable');
  await send('Network.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });   // focus and :focus behave as in a visible window
  // Google addresses other than the two font hosts (compliance ruling 1).
  const googleHits = urls => urls.filter(u => { let host = ''; try { host = new URL(u).hostname; } catch { return false; }
    if (host === 'fonts.googleapis.com' || host === 'fonts.gstatic.com') return false;
    return /(^|\.)(google|googleapis|gstatic|googleusercontent|ggpht|doubleclick|youtube|googletagmanager|google-analytics)\.[a-z.]+$/.test(host) || /(^|\.)google\.[a-z.]+$/.test(host); });
  const fileUrl = rel => pathToFileURL(path.join(SITE, rel)).href;
  // A clean start: no remembered language from an earlier run (cookies, and localStorage of file: pages;
  // only the default page redirects, so any other version's page is a safe place to clear it).
  const clearPicks = async () => {
    await send('Network.clearBrowserCookies');
    const other = VERSIONS.find(v => v !== DEFAULT);
    if (!other) return;
    const loaded = once('Page.loadEventFired');
    await send('Page.navigate', { url: fileUrl(path.join(other.dir, 'index.html')) });
    try { await withTimeout(loaded, LOAD_TIMEOUT, 'clear picks'); } catch { } finally { loaded.cancel(); }
    await evalv(`(() => { try { localStorage.removeItem('lang'); } catch (e) { } return 1; })()`);
  };
  await clearPicks();

  // Real key presses (the browser's own input path, not synthetic DOM events).
  const KEYS = {
    Enter: { key: 'Enter', code: 'Enter', windowsVirtualKeyCode: 13, text: '\r' },
    Space: { key: ' ', code: 'Space', windowsVirtualKeyCode: 32, text: ' ' },
    Tab: { key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 },
    Escape: { key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 },
  };
  const press = async name => {
    const k = KEYS[name];
    await send('Input.dispatchKeyEvent', Object.assign({ type: k.text ? 'keyDown' : 'rawKeyDown' }, k));
    await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k.key, code: k.code, windowsVirtualKeyCode: k.windowsVirtualKeyCode });
    await sleep(80);
  };
  // Accessible name of the dropdown button, as the browser's accessibility tree computes it.
  const axName = async selector => {
    const doc = await send('DOM.getDocument', { depth: 0 });
    const q = await send('DOM.querySelector', { nodeId: doc.result.root.nodeId, selector });
    if (!q.result || !q.result.nodeId) return null;
    const ax = await send('Accessibility.getPartialAXTree', { nodeId: q.result.nodeId, fetchRelatives: false });
    const n = ax.result && ax.result.nodes && ax.result.nodes[0];
    return n && n.name ? String(n.name.value) : null;
  };
  await send('DOM.enable');
  await send('Accessibility.enable');

  // Language dropdown check (see the header). Returns 'ok' or 'BAD <reasons>'.
  async function langCheck(w) {
    const bad = [];
    const N = VERSIONS.length;
    const STRESS_N = Math.max(12, N + 5);
    const setup = await evalv(`(() => {
      const box = document.querySelector('details[data-lang-menu]');
      if (!box) return { err: 'no dropdown' };
      const g = window.__lg = { box, sum: box.querySelector('summary'), list: box.querySelector('.lang-list'), menuBtn: document.querySelector('.menu-btn') };
      g.phone = !!g.menuBtn && getComputedStyle(g.menuBtn).display !== 'none';
      if (g.phone && g.menuBtn.getAttribute('aria-expanded') !== 'true') g.menuBtn.click();
      box.open = false;
      g.sum.focus();
      return { focused: document.activeElement === g.sum, phone: g.phone, html: document.documentElement.lang };
    })()`);
    if (setup.err) return 'BAD ' + setup.err;
    if (!setup.focused) bad.push('button-not-focusable');
    const ver = VERSIONS.find(v => v.code === setup.html);
    if (!ver) return 'BAD html lang ' + setup.html + ' not in languages.json';
    // accessible name: the word for "Language" in this version + the current language's own name
    const name = await axName('details[data-lang-menu] > summary');
    const word = LANGS.strings[ver.code]['lang.label'];
    if (!name || !name.includes(word) || !name.includes(ver.full)) bad.push(`name="${name}"`);
    // Enter opens
    await press('Enter');
    const geo = await evalv(`(() => {
      const g = window.__lg, vw = document.documentElement.clientWidth, vh = window.innerHeight;
      if (!g.box.open) return { err: 'Enter did not open' };
      const links = [...g.list.querySelectorAll('a')];
      const cur = links.filter(a => a.getAttribute('aria-current') === 'true');
      const out = [];
      links.forEach(a => { const b = a.getBoundingClientRect(); if (b.width < 43.5 || b.height < 43.5) out.push('small:' + a.lang + ' ' + Math.round(b.width) + 'x' + Math.round(b.height)); if (b.left < -0.5 || b.right > vw + 0.5) out.push('offscreen-x:' + a.lang); });
      const lr = g.list.getBoundingClientRect();
      if (lr.top < -0.5 || lr.bottom > vh + 0.5) out.push('list-offscreen top=' + Math.round(lr.top) + ' bottom=' + Math.round(lr.bottom));
      if (document.documentElement.scrollWidth > vw) out.push('hscroll');
      // phone menu sheet: the open list must not push anything sideways (no second column, no sideways scroll)
      if (g.phone) { const sm = document.getElementById('site-menu'), nl = sm.querySelector('.nav-list').getBoundingClientRect(); if (sm.scrollWidth > sm.clientWidth + 1 || sm.scrollLeft) out.push('menu-sheet-hscroll'); if (nl.left < -0.5 || nl.right > vw + 0.5) out.push('menu-nav-offscreen'); }
      const mark = cur[0] && cur[0].querySelector('.lang-check');
      return { n: links.length, cur: cur.map(a => a.getAttribute('hreflang')), order: links.map(a => a.getAttribute('hreflang')), markVis: !!mark && getComputedStyle(mark).visibility === 'visible', out };
    })()`);
    if (geo.err) return 'BAD ' + [...bad, geo.err].join(' ');
    if (geo.n !== N) bad.push(`links=${geo.n} expected ${N}`);
    if (geo.order.join(',') !== VERSIONS.map(v => v.code).join(',')) bad.push('order=' + geo.order.join(','));
    if (geo.cur.length !== 1 || geo.cur[0] !== ver.code) bad.push('current=' + geo.cur.join(','));
    if (!geo.markVis) bad.push('current-not-visibly-marked');
    bad.push(...geo.out);
    // Tab walks the links in order; one more Tab leaves the list and closes it
    for (let i = 0; i < geo.n; i++) {
      await press('Tab');
      const at = await evalv(`[...window.__lg.list.querySelectorAll('a')].indexOf(document.activeElement)`);
      if (at !== i) { bad.push(`tab${i + 1}->${at}`); break; }
    }
    await press('Tab');
    const tabOut = await evalv(`!window.__lg.box.open && !window.__lg.box.contains(document.activeElement)`);
    if (!tabOut) bad.push('tab-out-did-not-close');
    // Space opens; Escape closes, focus back on the button, phone menu stays open
    await evalv(`window.__lg.sum.focus(), 1`);
    await press('Space');
    if (!await evalv(`window.__lg.box.open`)) bad.push('space-did-not-open');
    await press('Escape');
    const esc = await evalv(`(() => { const g = window.__lg; return { closed: !g.box.open, focus: document.activeElement === g.sum, menu: !g.phone || g.menuBtn.getAttribute('aria-expanded') === 'true' }; })()`);
    if (!esc.closed) bad.push('esc-did-not-close');
    if (!esc.focus) bad.push('esc-focus-not-on-button');
    if (!esc.menu) bad.push('esc-closed-the-phone-menu-too');
    // click outside closes
    const outside = await evalv(`(async () => { const g = window.__lg; g.box.open = true; await new Promise(r => setTimeout(r, 60));
      const away = document.querySelector('.site-menu nav') || document.body; away.click(); await new Promise(r => setTimeout(r, 60)); return !g.box.open; })()`);
    if (!outside) bad.push('click-outside-did-not-close');
    // stress: STRESS_N entries (languages + 5, at least 12) must stay on screen and scroll inside the list
    const stress = await evalv(`(async () => {
      const g = window.__lg, vw = document.documentElement.clientWidth, vh = window.innerHeight;
      const first = g.list.querySelector('li'); const added = [];
      for (let i = g.list.children.length; i < ${STRESS_N}; i++) { const c = first.cloneNode(true); c.querySelector('a').removeAttribute('aria-current'); g.list.appendChild(c); added.push(c); }
      g.box.open = true; await new Promise(r => setTimeout(r, 150));
      const lr = g.list.getBoundingClientRect(); const out = [];
      if (lr.top < -0.5 || lr.bottom > vh + 0.5) out.push('top=' + Math.round(lr.top) + ' bottom=' + Math.round(lr.bottom) + ' vh=' + vh);
      if (lr.left < -0.5 || lr.right > vw + 0.5) out.push('x ' + Math.round(lr.left) + '-' + Math.round(lr.right));
      if (!(g.list.scrollHeight > g.list.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(g.list).overflowY))) out.push('does-not-scroll-inside');
      if (document.documentElement.scrollWidth > vw) out.push('hscroll');
      // phone menu sheet: the open list must not push anything sideways (no second column, no sideways scroll)
      if (g.phone) { const sm = document.getElementById('site-menu'), nl = sm.querySelector('.nav-list').getBoundingClientRect(); if (sm.scrollWidth > sm.clientWidth + 1 || sm.scrollLeft) out.push('menu-sheet-hscroll'); if (nl.left < -0.5 || nl.right > vw + 0.5) out.push('menu-nav-offscreen'); }
      g.box.open = false; added.forEach(c => c.remove());
      return out.join(' ');
    })()`);
    if (stress) bad.push(STRESS_N + '-entries: ' + stress);
    return bad.length ? 'BAD ' + bad.join(' ') : 'ok';
  }

  const files = [];
  // loop rule: a missing or unreadable version folder is a FAIL row, not an abort
  const folderFails = [];
  for (const v of VERSIONS) {
    try { for (const f of fs.readdirSync(path.join(SITE, v.dir))) if (f.endsWith('.html')) files.push((v.dir ? v.dir + '/' : '') + f); }
    catch (e) { folderFails.push({ dir: v.dir || '(root)', error: String(e && e.message || e) }); }
  }
  const results = [], logoRuns = [], logoSizes = [];
  for (const mode of MODES) {
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: mode.media }] });
    for (const w of [360, 1280]) {
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 600 });
      for (const f of files) {
        try {
          const url = 'file:///' + path.join(SITE, f).replace(/\\/g, '/');
          const loaded = once('Page.loadEventFired');
          netLog = [];
          await send('Page.navigate', { url });
          try { await withTimeout(loaded, LOAD_TIMEOUT, 'page load ' + f); } finally { loaded.cancel(); }
          await sleep(300);
          if (mode.attr) { await evalv(`document.documentElement.setAttribute('data-theme', ${JSON.stringify(mode.attr)}), 1`); await sleep(100); }
          const v = await evalv(`(async () => {
          // force lazy images to load so we can check they decode
          const imgs = [...document.images];
          imgs.forEach(i => i.loading = 'eager');
          await Promise.all(imgs.map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
          const de = document.documentElement; const vw = de.clientWidth;
          const off = [];
          document.querySelectorAll('body *').forEach(el => { if (el.closest('.photo-frame,.hero-media')) return; const b = el.getBoundingClientRect(); if (b.width && b.right > vw + 0.5 && !el.closest('.vh') && getComputedStyle(el).position !== 'fixed') off.push((typeof el.className === 'string' ? el.tagName.toLowerCase() + '.' + el.className : el.tagName.toLowerCase()) + ' r=' + Math.round(b.right)); });
          // tap targets: >= 44 in width AND height. Exempt only inline links inside a sentence (see header).
          const small = [];
          document.querySelectorAll('a,button,summary,input,textarea').forEach(el => {
            const b = el.getBoundingClientRect(); const cs = getComputedStyle(el);
            if (!(b.width && b.height) || cs.visibility === 'hidden' || el.closest('.vh')) return;
            if (el.tagName === 'A' && cs.display === 'inline' && el.parentElement && el.parentElement.textContent.trim() !== el.textContent.trim()) return;
            if (b.height < 43.5 || b.width < 43.5) small.push(el.tagName.toLowerCase() + ':' + (el.textContent || el.id).trim().slice(0, 30) + ' ' + Math.round(b.width) + 'x' + Math.round(b.height));
          });
          const badImg = imgs.filter(i => !i.naturalWidth).map(i => i.getAttribute('src'));
          const rib = document.querySelector('.concept-ribbon');
          const ribVisible = rib ? (() => { const b = rib.getBoundingClientRect(); return b.top === 0 && b.height > 0; })() : false;
          const ribTxt = rib ? rib.innerText.trim() : '';
          const firstTab = document.querySelector('a[href],button,input,textarea,summary');
          // theme: the page background must match the mode
          const m = getComputedStyle(document.body).backgroundColor.match(/[\\d.]+/g).map(Number);
          const lum = (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255;
          // VUSH logo (IP ruling 2, condition 2): see LOGO_JS at the top of this file
          const logo = (${LOGO_JS})();
          const themeOk = ${JSON.stringify(mode.expect)} === 'dark' ? lum < 0.25 : lum > 0.75;
          // gutter (phone): every page-width container keeps >= 16px of side padding
          // .bar is the exception on phones by design: its right padding is 6px because the 48px menu
          // button supplies the rest, so there we measure the visible icon's distance from the edge instead.
          const gut = [...document.querySelectorAll('.wrap,.hero-inner')].map(e => { const c = getComputedStyle(e); return Math.min(parseFloat(c.paddingLeft), parseFloat(c.paddingRight)); });
          const bar = document.querySelector('.bar'); const ico = document.querySelector('.menu-btn .i-open');
          if (bar) gut.push(parseFloat(getComputedStyle(bar).paddingLeft));
          if (ico && ico.getBoundingClientRect().width) gut.push(vw - ico.getBoundingClientRect().right);
          const gutter = gut.length ? Math.round(Math.min(...gut) * 10) / 10 : -1;
          // unchecked-translation notice: count, visible, first in <main>, right under the header, link target
          const notes = document.querySelectorAll('[data-review-note]'); const ne = notes[0];
          const note = { n: notes.length };
          if (ne) {
            const nb = ne.getBoundingClientRect(), hb = document.querySelector('.site-header').getBoundingClientRect().bottom;
            const na = ne.querySelector('a[href]');
            Object.assign(note, { visible: nb.width > 0 && nb.height > 0 && getComputedStyle(ne).visibility !== 'hidden' && ne.innerText.trim().length > 20,
              first: document.querySelector('main').firstElementChild === ne, underHeader: Math.abs(nb.top - hb) < 1.5,
              href: na ? na.href : null, hreflang: na ? na.getAttribute('hreflang') : null, linkText: na ? na.innerText.trim() : '' });
          }
          return { iframes: document.querySelectorAll('iframe').length, url: location.href, forms: document.querySelectorAll('form').length, sw: de.scrollWidth, vw, h1: document.querySelectorAll('h1').length, off: off.slice(0, 8), small: small.slice(0, 10), hasJs: de.classList.contains('js'), badImg, rib: !!rib && ribVisible, ribTxt, verifyTag: /\\[verify\\]/i.test(document.body.innerText) || !!document.querySelector('.mark'), skipFirst: firstTab && firstTab.classList.contains('skip'), themeOk, logoBad: logo.bad, logoSize: logo.size, lum: Math.round(lum * 100) / 100, gutter, note };
        })()`);
          // menu check (phone width only): open, sheet under header, one jump link per section, targets >= 44,
          // Escape closes AND returns focus to the button; then tapping a jump link closes the menu and lands on its section
          let menu = '-';
          if (w === 360) {
            menu = await evalv(`(async () => {
            const btn = document.querySelector('.menu-btn'); const sheet = document.getElementById('site-menu');
            const hb = document.querySelector('.site-header').getBoundingClientRect().bottom;
            btn.click(); await new Promise(r => setTimeout(r, 60));
            const open = btn.getAttribute('aria-expanded') === 'true' && getComputedStyle(sheet).display !== 'none';
            const top = sheet.getBoundingClientRect().top;
            const links = sheet.querySelectorAll('.nav-list a').length;
            const inert = document.querySelector('main').hasAttribute('inert');
            const lb = sheet.querySelector('details[data-lang-menu] > summary');
            const lr = lb ? lb.getBoundingClientRect() : null;
            const langOk = !!lr && lr.width > 20 && lr.left >= 0 && lr.right <= document.documentElement.clientWidth && !!lb.querySelector('.lang-cur').textContent.trim();
            const tgt = [...sheet.querySelectorAll('a,button,summary')].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.height; }).filter(e => { const b = e.getBoundingClientRect(); return b.width < 43.5 || b.height < 43.5; }).map(e => (e.textContent || '').trim().slice(0, 20) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height));
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            await new Promise(r => setTimeout(r, 60));
            const closed = btn.getAttribute('aria-expanded') === 'false' && getComputedStyle(sheet).display === 'none';
            const focusBack = document.activeElement === btn;
            // tap a jump link in the open sheet (#vush, mid-page): menu closes, page no longer inert, section lands under the header
            btn.click(); await new Promise(r => setTimeout(r, 60));
            const jl = sheet.querySelector('.nav-list a[href="#vush"]');
            let jump = 'no-#vush-link';
            if (jl) {
              jl.click(); await new Promise(r => setTimeout(r, 150));
              const t = document.getElementById('vush').getBoundingClientRect().top, hb2 = document.querySelector('.site-header').getBoundingClientRect().bottom;
              const shut = btn.getAttribute('aria-expanded') === 'false' && getComputedStyle(sheet).display === 'none' && !document.querySelector('main').hasAttribute('inert');
              jump = (shut && location.hash === '#vush' && t >= hb2 - 1 && t < window.innerHeight / 2) ? 'ok' : ('shut=' + shut + ' hash=' + location.hash + ' top=' + Math.round(t) + ' hb=' + Math.round(hb2));
              history.replaceState(null, '', location.pathname); window.scrollTo(0, 0);
            }
            return (open && closed && links === ${SECTIONS.length} && inert && langOk && !tgt.length && focusBack && Math.abs(top - hb) < 1.5 && jump === 'ok') ? 'ok' : ('BAD open=' + open + ' closed=' + closed + ' links=' + links + ' inert=' + inert + ' langBtn=' + langOk + ' small=[' + tgt.join('|') + '] escFocusOnButton=' + focusBack + ' top=' + top + ' hb=' + hb + ' jump=' + jump);
          })()`);
          }
          // language dropdown check (see header). Runs once per page and width, in pref-light.
          let lang = '-';
          if (mode.name === 'pref-light') lang = await langCheck(w);
          // jump check (pref-light, both widths): each section, reached through its jump link's anchor,
          // starts below the sticky header and its heading is on screen. Wide: a real click on each
          // header link. Phone (links sit in the closed sheet): the same anchor scroll, scrollIntoView.
          let jumps = '-';
          if (mode.name === 'pref-light') {
            jumps = await evalv(`(async () => {
            const btn = document.querySelector('.menu-btn');
            if (btn && btn.getAttribute('aria-expanded') === 'true') { btn.click(); await new Promise(r => setTimeout(r, 60)); }
            const want = ${JSON.stringify(SECTIONS)}, out = [];
            const links = [...document.querySelectorAll('.site-header .nav-list a')];
            if (links.map(a => a.getAttribute('href')).join(',') !== want.map(x => '#' + x).join(',')) out.push('links=' + links.map(a => a.getAttribute('href')).join(','));
            const wide = getComputedStyle(btn).display === 'none';
            for (const id of want) {
              const el = document.getElementById(id); if (!el) { out.push('no#' + id); continue; }
              window.scrollTo(0, 0);
              const a = links.find(x => x.getAttribute('href') === '#' + id);
              if (wide && a) a.click(); else el.scrollIntoView({ block: 'start' });
              await new Promise(r => setTimeout(r, 60));
              const hb = document.querySelector('.site-header').getBoundingClientRect().bottom;
              const t = el.getBoundingClientRect().top, hd = el.querySelector('h2'), ht = hd ? hd.getBoundingClientRect() : null;
              if (t < hb - 1) out.push(id + ':under-header(' + Math.round(t) + '<' + Math.round(hb) + ')');
              if (!ht || ht.top < hb - 1 || ht.bottom > window.innerHeight) out.push(id + ':heading-off-screen');
            }
            history.replaceState(null, '', location.pathname); window.scrollTo(0, 0);
            return out.length ? 'BAD ' + out.join(' ') : 'ok';
          })()`);
          }
          const form = v.forms ? 'BAD forms=' + v.forms : '-';
          // Nothing from Google (fonts aside) during the whole row: nobody pressed "Show map". No iframe
          // on load, and the page is still the one asked for (no remembered-language redirect).
          const gHits = googleHits(netLog);
          const google = (gHits.length || v.iframes) ? 'BAD ' + (v.iframes ? 'iframes=' + v.iframes + ' ' : '') + gHits.slice(0, 3).join(' ') : 'ok';
          const stayed = samePath(fileURLToPath(v.url.split('#')[0]), path.join(SITE, f));
          results.push({ mode: mode.name, w, f, menu, form, lang, jumps, google, stayed, ...v });
          if (shots && (mode.name === 'pref-light' || f.endsWith('index.html'))) {
            const m = await send('Page.getLayoutMetrics');
            const hgt = Math.min(Math.ceil(m.result.cssContentSize.height), 12000);
            await send('Emulation.setDeviceMetricsOverride', { width: w, height: hgt, deviceScaleFactor: 1, mobile: w < 600 });
            await sleep(300);
            const s = await send('Page.captureScreenshot', { format: 'png' });
            fs.writeFileSync(path.join(OUTD, `${mode.name}-${w}-${f.replace('/', '_').replace('.html', '')}.png`), Buffer.from(s.result.data, 'base64'));
            await send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 600 });
          }
        } catch (e) {
          // loop rule: record the failure for this page and carry on with the rest
          results.push({ mode: mode.name, w, f, error: String(e && e.message || e) });
        }
      }
    }
  }
  // Logo size pass at 375px (the main runs already measure 360 and 1280): light and dark, every page.
  for (const mode of MODES.slice(0, 2)) {
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: mode.media }] });
    await send('Emulation.setDeviceMetricsOverride', { width: 375, height: 800, deviceScaleFactor: 1, mobile: true });
    for (const f of files) {
      try {
        const loaded = once('Page.loadEventFired');
        await send('Page.navigate', { url: 'file:///' + path.join(SITE, f).replace(/\\/g, '/') });
        try { await withTimeout(loaded, LOAD_TIMEOUT, 'page load ' + f); } finally { loaded.cancel(); }
        await sleep(300);
        const logo = await evalv(`(async () => { const i = document.querySelector('#vush .vush-logo img'); if (i) { i.loading = 'eager'; if (!i.complete) await new Promise(r => { i.onload = i.onerror = r; }); } return (${LOGO_JS})(); })()`);
        logoRuns.push({ mode: mode.name, w: 375, f, ...logo });
      } catch (e) { logoRuns.push({ mode: mode.name, w: 375, f, bad: 'ERROR ' + String(e && e.message || e) }); }
    }
  }
  // ---------- Map pass (KJT-SI-004 edit 9): click-to-load, pref-light, 360 and 1280, every page ----------
  const extra = [];   // { what, bad } rows: map, no-JS, remembered language
  const row = (what, bad) => extra.push({ what, bad: bad || '' });
  await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  for (const w of [360, 1280]) {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 600 });
    for (const f of files) {
      try {
        const ver = VERSIONS.find(v => (v.dir ? v.dir + '/' : '') + path.basename(f) === f);
        const T = LANGS.strings[ver.code];
        const loaded = once('Page.loadEventFired');
        netLog = [];
        await send('Page.navigate', { url: fileUrl(f) });
        try { await withTimeout(loaded, LOAD_TIMEOUT, 'page load ' + f); } finally { loaded.cancel(); }
        await sleep(600);
        const bad = [];
        const before = await evalv(`(() => {
          const p = document.querySelector('#adresa [data-map]'); if (!p) return { err: 'no map panel in #adresa' };
          const btn = p.querySelector('[data-map-show]'), note = p.querySelector('[data-map-note]'), dir = document.querySelector('#adresa a[data-directions]');
          const vis = el => !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
          return { iframes: document.querySelectorAll('iframe').length, btn: vis(btn), btnText: btn ? btn.textContent.trim() : '', note: vis(note), noteText: note ? note.textContent.trim() : '',
            dir: vis(dir), dirHref: dir ? dir.href : '', dirTarget: dir ? dir.getAttribute('target') : null, dirRel: dir ? (dir.getAttribute('rel') || '') : '', dirText: dir ? [...dir.childNodes].filter(n => !(n.nodeType === 1 && n.classList.contains('vh'))).map(n => n.textContent).join('').trim() : '', dirNote: dir ? ((dir.querySelector('.vh') || {}).textContent || '') : '', extBad: [...document.querySelectorAll('a[href]')].filter(a => { const ext = /^https?:/i.test(a.getAttribute('href')), rel = (a.getAttribute('rel') || '').split(' '); return ext ? (a.getAttribute('target') !== '_blank' || !rel.includes('noopener') || !rel.includes('noreferrer') || !a.querySelector(':scope > .vh:last-child')) : a.hasAttribute('target'); }).map(a => a.getAttribute('href').slice(0, 40)), mapLinks: document.querySelectorAll('a[href*="google.com/maps"], a.map-open').length, addr: [...document.querySelectorAll('#ngjarjet .times')].map(t => { const c = t.querySelector('a[data-club-map]'); if (!c) return null; const b = c.getBoundingClientRect(), pin = c.querySelector('svg');
            return { vis: vis(c), href: c.href, target: c.getAttribute('target'), rel: c.getAttribute('rel') || '', ariaLabel: c.getAttribute('aria-label'), w: Math.round(b.width), h: Math.round(b.height), pinHidden: !!pin && pin.getAttribute('aria-hidden') === 'true',
              text: [...c.childNodes].filter(n => !(n.nodeType === 1 && n.classList.contains('vh'))).map(n => n.textContent).join('').replace(/\\s+/g, ' ').trim(), note: (c.querySelector('.vh') || {}).textContent || '' }; }), noteBesideBtn: (() => { const a = btn && btn.getBoundingClientRect(), b = note && note.getBoundingClientRect(); return !!(a && b && a.height && b.height && Math.abs(b.top - a.bottom) < 40 && b.left < a.right + 400); })(), standin: !!p.querySelector('.map-frame > .map-standin') };
        })()`);
        if (before.err) { row(`map ${w} ${f}`, before.err); continue; }
        const gBefore = googleHits(netLog);
        if (gBefore.length) bad.push('google-before-click: ' + gBefore.slice(0, 3).join(' '));
        if (before.iframes) bad.push('iframe-before-click');
        if (!before.standin) bad.push('no-stand-in-on-load');
        if (!before.btn || before.btnText !== T['map.show_btn']) bad.push('show-button(' + before.btn + ' "' + before.btnText + '")');
        if (!before.note || before.noteText !== T['map.notice']) bad.push('note(' + before.note + ')');
        if (!before.dir || before.dirHref !== LINKS.MAP_OPEN || before.dirTarget !== '_blank' || !/noopener/.test(before.dirRel) || !/noreferrer/.test(before.dirRel) || before.dirText !== T['map.open_link'] || before.dirNote.trim() !== T['a11y.new_tab']) bad.push('directions-link(' + before.dirText + '|' + before.dirHref + ' target=' + before.dirTarget + ' rel=' + before.dirRel + ')');
        // exactly three Google Maps links: the button above and one address per event tile (edit 14, KJT-17)
        if (before.mapLinks !== 3) bad.push('map-links=' + before.mapLinks + ' (expected 3)');
        const wantAddr = T['loc.address'] + ', ' + T['loc.city'];
        for (const [i, who] of ['prayer', 'club'].entries()) {   // tile order: Prayer Group, English Club
          const cl = before.addr[i];
          if (!cl) { bad.push('no-' + who + '-address-link'); continue; }
          if (!cl.vis || cl.href !== LINKS.MAP_OPEN || cl.target !== '_blank' || !/noopener/.test(cl.rel) || !/noreferrer/.test(cl.rel) || cl.text !== wantAddr || cl.note.trim() !== T['a11y.new_tab'] || cl.ariaLabel) bad.push(who + '-address-link(' + cl.text + '|' + cl.href + ' target=' + cl.target + ' rel=' + cl.rel + ' aria-label=' + cl.ariaLabel + ')');
          if (cl.h < 43.5 || cl.w < 43.5) bad.push(who + '-address-link-size=' + cl.w + 'x' + cl.h);
          if (!cl.pinHidden) bad.push(who + '-pin-not-aria-hidden');
          // accessible name (browser's accessibility tree) = the visible address + the new-tab note (WCAG 2.5.3)
          const nm = ((await axName('#ngjarjet .times:nth-child(' + (i + 1) + ') a[data-club-map]')) || '').replace(/\s+/g, ' ').trim();
          if (nm !== (wantAddr + ' ' + T['a11y.new_tab']).replace(/\s+/g, ' ').trim()) bad.push(who + '-link-name="' + nm + '"');
        }
        // Events (KJT-6), as rendered: h2, jump-menu entry, Prayer Group (name, day, time, place, address link) before
        // the English Club (with its place label and address link); no #klubi left.
        const ev = await evalv(`(() => {
          const t = el => el ? el.textContent.replace(/\\s+/g, ' ').trim() : '';
          const sec = document.querySelector('section#ngjarjet'); if (!sec) return null;
          const tiles = [...sec.querySelectorAll('.times')];
          return { h2: t(sec.querySelector('h2')), jump: t(document.querySelector('.jump a[href="#ngjarjet"]')), old: document.querySelectorAll('#klubi, a[href="#klubi"]').length,
            tiles: tiles.map(x => { const b = x.getBoundingClientRect(); return { name: t(x.querySelector('h3')), dt: [...x.querySelectorAll('dt')].map(t), dd: [...x.querySelectorAll('dd')].map(t), links: x.querySelectorAll('a').length, text: t(x), top: b.top, h: b.height }; }) };
        })()`);
        if (!ev) bad.push('no-events-section');
        else {
          if (ev.h2 !== T['events.heading']) bad.push('events-h2="' + ev.h2 + '"');
          if (ev.jump !== T['jump.club']) bad.push('events-jump="' + ev.jump + '"');
          if (ev.old) bad.push('old-klubi-id-or-link');
          const [pr, ec] = ev.tiles;
          if (ev.tiles.length !== 2) bad.push('event-tiles=' + ev.tiles.length);
          else {
            const norm = x => x.replace(/\s+/g, ' ').trim();
            const prWant = [T['events.prayer.name'], T['service.label_day'], T['events.prayer.day'], T['service.label_time'], T['events.prayer.time'], T['club.label_place'], T['club.place']];
            const prGot = [pr.name, pr.dt[0], pr.dd[0], pr.dt[1], pr.dd[1], pr.dt[2], pr.dd[2]];
            if (prGot.join('|') !== prWant.map(norm).join('|') || pr.dt.length !== 3 || pr.dd.length !== 4) bad.push('prayer-tile(' + prGot.join('|') + ')');
            // exactly one link (the address), and no text beyond the rows above, the address and its new-tab note
            const prText = prWant.join('') + T['loc.address'] + ', ' + T['loc.city'] + T['a11y.new_tab'];
            if (pr.links !== 1 || pr.text.replace(/\s+/g, '') !== prText.replace(/\s+/g, '')) bad.push('prayer-tile-extra-content(links=' + pr.links + ')');
            if (ec.name !== T['club.heading']) bad.push('second-tile="' + ec.name + '"');
            if (ec.dt.join('|') !== [T['service.label_day'], T['service.label_time'], T['club.label_place']].join('|')) bad.push('club-labels=' + ec.dt.join('|'));
            if (ec.dd[0] !== T['club.day'] || ec.dd[1] !== T['club.time'] || ec.dd[2] !== T['club.place']) bad.push('club-values=' + ec.dd.slice(0, 3).join('|'));
            if (!pr.h || !ec.h || pr.top > ec.top + 1) bad.push('events-order-or-hidden');
          }
        }
        // every link to another site opens in a new tab with the hidden a11y.new_tab note; internal links have no target (edit 13)
        if (before.extBad.length) bad.push('new-tab-rule(' + before.extBad.join(' ') + ')');
        if (!before.noteBesideBtn) bad.push('note-not-next-to-button');
        // press "Show map" (a real mouse click at the button's centre)
        const pos = await evalv(`(() => { const b = document.querySelector('#adresa [data-map-show]'); b.scrollIntoView({ block: 'center' }); const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
        await sleep(100);
        await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pos.x, y: pos.y, button: 'left', clickCount: 1 });
        await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pos.x, y: pos.y, button: 'left', clickCount: 1 });
        await sleep(1500);
        const after = await evalv(`(() => {
          const p = document.querySelector('#adresa [data-map]'), fr = p.querySelectorAll('.map-frame > iframe'), f = fr[0];
          const vw = document.documentElement.clientWidth, r = f ? f.getBoundingClientRect() : null;
          return { n: document.querySelectorAll('iframe').length, inFrame: fr.length, src: f ? f.getAttribute('src') : null, title: f ? f.getAttribute('title') : null,
            loading: f ? f.getAttribute('loading') : null, ref: f ? f.getAttribute('referrerpolicy') : null, allow: f ? (f.hasAttribute('allow') || f.hasAttribute('allowfullscreen')) : false,
            w: r ? Math.round(r.width) : 0, h: r ? Math.round(r.height) : 0, left: r ? r.left : 0, right: r ? r.right : 0, vw, sw: document.documentElement.scrollWidth,
            btnGone: !p.querySelector('[data-map-show]').getClientRects().length, focus: document.activeElement === f, standin: !!p.querySelector('.map-standin') };
        })()`);
        if (after.n !== 1 || after.inFrame !== 1) bad.push('iframe-count=' + after.n);
        if (after.src !== LINKS.MAP_EMBED) bad.push('iframe-src=' + String(after.src).slice(0, 60));
        if (after.title !== T['map.title']) bad.push('iframe-title="' + after.title + '"');
        if (after.loading !== 'lazy') bad.push('loading=' + after.loading);
        if (after.ref !== 'strict-origin-when-cross-origin') bad.push('referrerpolicy=' + after.ref);
        if (after.allow) bad.push('allow-attribute');
        if (after.sw > after.vw) bad.push('hscroll');
        if (after.w < 200 || after.h < 150) bad.push('iframe-size=' + after.w + 'x' + after.h);
        if (w === 360 && (after.left < 15.5 || after.right > after.vw - 15.5)) bad.push('gutter l=' + Math.round(after.left) + ' r=' + Math.round(after.vw - after.right));
        if (!after.btnGone) bad.push('button-still-shown');
        if (!after.focus) bad.push('focus-not-on-map');
        if (after.standin) bad.push('stand-in-still-there');
        row(`map ${w} ${f} iframe=${after.w}x${after.h}`, bad.join(' '));
      } catch (e) { row(`map ${w} ${f}`, 'ERROR ' + String(e && e.message || e)); }
    }
  }
  // ---------- No-JS pass: the button and note stay hidden, the directions link works, nothing from Google ----------
  // Loop rule: each page has its own try/catch (a FAIL row, then the next page); scripts are switched
  // back on in the outer finally whatever happens.
  try {
    await send('Emulation.setScriptExecutionDisabled', { value: true });
    await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 1, mobile: true });
    for (const f of files) {
      try {
        const loaded = once('Page.loadEventFired');
        netLog = [];
        await send('Page.navigate', { url: fileUrl(f) });
        try { await withTimeout(loaded, LOAD_TIMEOUT, 'page load ' + f); } finally { loaded.cancel(); }
        await sleep(400);
        // With scripts off, Runtime.evaluate still runs (it is the check's own code, not the page's).
        const nj = await evalv(`(() => { const p = document.querySelector('#adresa [data-map]'); const vis = el => !!el && el.getClientRects().length > 0;
          return { btn: vis(p.querySelector('[data-map-show]')), note: vis(p.querySelector('[data-map-note]')), open: vis(document.querySelector('#adresa a[data-directions]')), tgt: (document.querySelector('#adresa a[data-directions]') || {getAttribute(){return null}}).getAttribute('target'), addrTargets: [...document.querySelectorAll('#ngjarjet a[data-club-map]')].map(a => a.getAttribute('target')).join(' '), iframes: document.querySelectorAll('iframe').length, js: document.documentElement.classList.contains('js') }; })()`);
        const g = googleHits(netLog);
        const bad = [];
        if (nj.js) bad.push('scripts-were-not-off');
        if (nj.btn) bad.push('show-button-visible-without-js');
        if (nj.note) bad.push('note-visible-without-js');
        if (!nj.open) bad.push('directions-link-missing');
        if (nj.tgt !== '_blank') bad.push('directions-link-not-new-tab');
        if (nj.addrTargets !== '_blank _blank') bad.push('event-address-links-not-two-new-tab(' + nj.addrTargets + ')');
        if (nj.iframes || g.length) bad.push('google-loaded');
        row(`no-js map 360 ${f}`, bad.join(' '));
      } catch (e) { row(`no-js map 360 ${f}`, 'ERROR ' + String(e && e.message || e)); }
    }
  } catch (e) { row('no-js map (setup)', 'ERROR ' + String(e && e.message || e)); }
  finally { try { await send('Emulation.setScriptExecutionDisabled', { value: false }); } catch (e) { row('no-js map: switch scripts back on', 'ERROR ' + String(e && e.message || e)); } }

  // ---------- Back to top (KJT-SI-004 item 17): every page, 360 and 1280, scripts on and off ----------
  // Scroll to the bottom, click "Back to top" with a real mouse click, then the page must be back at
  // the very top: window.scrollY === 0, address ends in #top, and the #top target is not sticky or
  // fixed (a sticky target is the old bug: the page moved only by the scroll margin, 76px / 148px).
  // From disk (file:) here; over http in the remembered-language pass below. Loop rule: one row per
  // page/width/mode, each with its own try/catch.
  const backToTop = async (url, label) => {
    try {
      const loaded = once('Page.loadEventFired');
      await send('Page.navigate', { url });
      try { await withTimeout(loaded, LOAD_TIMEOUT, 'page load ' + label); } finally { loaded.cancel(); }
      await sleep(400);
      // Runtime.evaluate runs even with the page's scripts off; no timers inside (they may not fire then).
      const pre = await evalv(`(() => { const de = document.documentElement; window.scrollTo(0, de.scrollHeight);
        const a = document.querySelector('.site-footer a.to-top[href="#top"]'), t = document.getElementById('top');
        if (!a) return { err: 'no "Back to top" link to #top in the footer' };
        if (!t) return { err: 'no element with id="top"' };
        const pos = getComputedStyle(t).position;
        a.scrollIntoView({ block: 'center' }); const r = a.getBoundingClientRect();
        return { y: Math.round(window.scrollY), x: r.left + r.width / 2, cy: r.top + r.height / 2, pos, tag: t.tagName.toLowerCase() }; })()`);
      if (pre.err) { row('back-to-top ' + label, pre.err); return; }
      if (pre.y < 200) { row('back-to-top ' + label, 'could not scroll down first (scrollY=' + pre.y + ')'); return; }
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: pre.x, y: pre.cy, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: pre.x, y: pre.cy, button: 'left', clickCount: 1 });
      let post = null;
      for (let i = 0; i < 20; i++) { await sleep(100); post = await evalv(`({ y: window.scrollY, hash: location.hash })`); if (post.y === 0) break; }
      const bad = [];
      if (post.y !== 0) bad.push('scrollY=' + Math.round(post.y) + ' after click (from ' + pre.y + ')');
      if (post.hash !== '#top') bad.push('hash=' + post.hash);
      if (pre.pos === 'sticky' || pre.pos === 'fixed') bad.push('#top is ' + pre.pos + ' (<' + pre.tag + '>)');
      row('back-to-top ' + label, bad.join(' '));
    } catch (e) { row('back-to-top ' + label, 'ERROR ' + String(e && e.message || e)); }
  };
  for (const js of [true, false]) {
    try {
      await send('Emulation.setScriptExecutionDisabled', { value: !js });
      for (const w of [360, 1280]) {
        await send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 600 });
        for (const f of files) await backToTop(fileUrl(f), `file ${js ? 'js' : 'no-js'} ${w} ${f}`);
      }
    } catch (e) { row('back-to-top (setup ' + (js ? 'js' : 'no-js') + ')', 'ERROR ' + String(e && e.message || e)); }
    finally { if (!js) { try { await send('Emulation.setScriptExecutionDisabled', { value: false }); } catch (e) { row('back-to-top: switch scripts back on', 'ERROR ' + String(e && e.message || e)); } } }
  }
  // ---------- Remembered language (KJT-SI-004 edit 10) ----------
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false });
  // Settle after a navigation (a redirect may replace the first page): wait, then read the final address.
  // Addresses are compared in lower case (Windows file: paths may differ only in case).
  const lc = u => u == null ? u : String(u).toLowerCase();
  const here = rel => lc(fileUrl(rel));
  const hrefNow = async () => { for (let i = 0; i < 40; i++) { try { const r = await evalv(`document.readyState === 'complete' ? location.href : ''`); if (r) return lc(r); } catch { } await sleep(100); } return null; };
  const go = async u => { const l = once('Page.loadEventFired'); await send('Page.navigate', { url: u }); try { await withTimeout(l, LOAD_TIMEOUT, 'load ' + u); } catch { } finally { l.cancel(); } await sleep(800); return hrefNow(); };
  // Pick a language in the dropdown the way a visitor does: open it, click the link.
  const pick = async code => { const l = once('Page.loadEventFired');
    const ok = await evalv(`(() => { const b = document.querySelector('details[data-lang-menu]'); if (!b) return false; b.open = true; const a = b.querySelector('.lang-list a[hreflang="${code}"]'); if (!a) return false; a.click(); return true; })()`);
    if (!ok) { l.cancel(); return null; }
    try { await withTimeout(l, LOAD_TIMEOUT, 'pick ' + code); } catch { } finally { l.cancel(); } await sleep(800); return hrefNow(); };
  const others = VERSIONS.filter(v => v !== DEFAULT);
  const held = LANGS.allVersions.filter(v => !VERSIONS.includes(v)).map(v => v.code);
  const target = (v, base) => base + (v.dir ? v.dir + '/' : '') + 'index.html';
  const errText = e => 'ERROR ' + String(e && e.message || e);
  // A test value the browser would not store would make a "stays put" row pass for the wrong reason:
  // every negative test reads its value back first.
  class NotSet extends Error { }
  // (a) over http, with cookies. A tiny read-only web server for siteDir, on 127.0.0.1 only.
  const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
  const server = http.createServer((req, res) => {
    try {
      let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (p.endsWith('/')) p += 'index.html';
      const abs = path.resolve(SITE, '.' + p);
      if (!abs.startsWith(SITE + path.sep) || !fs.existsSync(abs) || !fs.statSync(abs).isFile()) { res.writeHead(404); res.end('not found'); return; }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(abs).toLowerCase()] || 'application/octet-stream' });
      res.end(fs.readFileSync(abs));
    } catch (e) { res.writeHead(500); res.end(); }
  });
  try {
    await new Promise(r => server.listen(0, '127.0.0.1', r));
    const BASE = `http://127.0.0.1:${server.address().port}/`;
    // back to top over http (no cookie yet, so the root page stays put), 360 and 1280
    try {
      await send('Network.clearBrowserCookies');
      for (const w of [360, 1280]) {
        await send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 600 });
        for (const f of files) await backToTop(BASE + f, `http js ${w} ${f}`);
      }
    } catch (e) { row('back-to-top http (setup)', 'ERROR ' + String(e && e.message || e)); }
    finally { try { await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false }); } catch { } }
    const cookieNow = async () => { const r = await send('Network.getCookies', { urls: [BASE] }); return (r.result.cookies || []).find(c => c.name === 'lang') || null; };
    const setCookie = async value => { await send('Network.clearBrowserCookies'); if (value !== null) await send('Network.setCookie', { name: 'lang', value, url: BASE, path: '/' }); };
    // set the test cookie and read it back; anything but the exact value -> NotSet
    const setCookieChecked = async value => {
      await setCookie(value);
      const c = await cookieNow();
      if (!c || c.value !== value) throw new NotSet('could not set test value ' + JSON.stringify(value) + ' (browser holds ' + (c ? JSON.stringify(c.value) : 'no cookie') + ')');
    };
    let at;
    try {
      await setCookie(null);
      at = await go(BASE + 'index.html');
      const c0 = await cookieNow();
      row('http: no cookie before any pick, root stays', c0 ? 'cookie already set: ' + c0.value : (at !== BASE + 'index.html' ? 'moved to ' + at : ''));
    } catch (e) { row('http: no cookie before any pick, root stays', errText(e)); }
    // One chain per language. Loop rule: a failed step ends only that language's chain (FAIL row), and
    // the next language starts clean.
    for (const v of others) {
      let step = `http: pick ${v.code} sets lang=${v.code} (Path=/, 1 year, Lax, not Secure on http)`;
      try {
        await setCookie(null);
        await go(BASE + 'index.html');
        at = await pick(v.code);
        const c = await cookieNow();
        const bad = [];
        if (at !== target(v, BASE)) bad.push('pick landed on ' + at);
        if (!c || c.value !== v.code) bad.push('cookie=' + (c && c.value));
        else {
          if (c.path !== '/') bad.push('path=' + c.path);
          if (c.sameSite !== 'Lax') bad.push('samesite=' + c.sameSite);
          if (c.secure) bad.push('secure on plain http (Secure is added only on https)');
          if (c.httpOnly) bad.push('httponly');
          const days = (c.expires * 1000 - Date.now()) / 864e5;
          if (c.session || days < 364 || days > 366) bad.push('expires in ' + Math.round(days) + ' days');
        }
        row(step, bad.join(' '));
        step = `http: root with lang=${v.code} opens ${v.dir}/index.html`;
        at = await go(BASE + 'index.html');
        row(step, at === target(v, BASE) ? '' : 'landed on ' + at);
        step = `http: site address "/" with lang=${v.code} opens ${v.dir}/index.html`;
        at = await go(BASE);
        row(step, at === target(v, BASE) ? '' : 'landed on ' + at);
        // a plain section anchor rides along with the redirect (code review MINOR 2)
        step = `http: root#adresa with lang=${v.code} -> ${v.dir}/index.html#adresa`;
        at = await go(BASE + 'index.html#adresa');
        row(step, at === target(v, BASE) + '#adresa' ? '' : 'landed on ' + at);
        // back to the default language from this page
        step = `http: pick ${DEFAULT.code} from ${v.dir}/ writes lang=${DEFAULT.code}, root stays`;
        at = await pick(DEFAULT.code);
        const c2 = await cookieNow();
        row(step, (at === BASE + 'index.html' && c2 && c2.value === DEFAULT.code) ? '' : 'at ' + at + ' cookie=' + (c2 && c2.value));
        await sleep(700);
        at = await hrefNow();
        if (at !== BASE + 'index.html') row(`http: root stays after picking ${DEFAULT.code}`, 'moved to ' + at);
      } catch (e) { row(step + ' (chain for ' + v.code + ' stopped here)', errText(e)); }
    }
    // invalid, held and look-alike values never redirect (each value read back first). '%20en' is the
    // space look-alike: a raw ' en' can never be stored (browsers trim cookie values; the read-back
    // showed Chrome refuses it), so the old ' en' row passed without testing anything.
    for (const val of ['xx', 'EN', '%20en', 'en/index.html', 'https://example.com', '..%2Fevil', DEFAULT.code, ...held]) {
      const what = `http: cookie lang=${JSON.stringify(val)} -> root stays`;
      try {
        await setCookieChecked(val);
        at = await go(BASE + 'index.html');
        row(what, at === BASE + 'index.html' ? '' : 'moved to ' + at);
      } catch (e) { row(what, e instanceof NotSet ? e.message : errText(e)); }
    }
    // the other pages never redirect, whatever the cookie says (no loops)
    for (const v of others) for (const c of VERSIONS.map(x => x.code)) {
      const what = `http: ${v.dir}/index.html with lang=${c} stays`;
      try {
        await setCookieChecked(c);
        at = await go(target(v, BASE));
        row(what, at === target(v, BASE) ? '' : 'moved to ' + at);
      } catch (e) { row(what, e instanceof NotSet ? e.message : errText(e)); }
    }
  } catch (e) { row('http language memory (setup)', errText(e)); }
  finally { try { server.close(); } catch { } try { await send('Network.clearBrowserCookies'); } catch { } }
  // (b) from disk (file:), with localStorage. Same loop rule: per language chain, per value, per page.
  try {
    await clearPicks();
    const rootNav = fileUrl('index.html'), root = lc(rootNav);
    const ls = async () => evalv(`(() => { try { return localStorage.getItem('lang'); } catch (e) { return 'ERR'; } })()`);
    // store the test value and read it back; anything but the exact value -> NotSet
    const setLsChecked = async val => {
      const got = await evalv(`(() => { try { localStorage.setItem('lang', ${JSON.stringify(val)}); return localStorage.getItem('lang'); } catch (e) { return { err: String(e) }; } })()`);
      if (got !== val) throw new NotSet('could not set test value ' + JSON.stringify(val) + ' (storage holds ' + JSON.stringify(got) + ')');
    };
    let at;
    try {
      at = await go(rootNav);
      const s0 = await ls();
      row('file: nothing stored before any pick, root stays', s0 !== null ? 'stored ' + s0 : (at !== root ? 'moved to ' + at : ''));
    } catch (e) { row('file: nothing stored before any pick, root stays', errText(e)); }
    for (const v of others) {
      let step = `file: pick ${v.code} stores ${v.code} in localStorage`;
      try {
        await go(rootNav);
        at = await pick(v.code);
        const bad = [];
        if (at !== here(path.join(v.dir, 'index.html'))) bad.push('pick landed on ' + at);
        const st = await ls();
        if (st !== v.code) bad.push('stored=' + st);
        const ck = await evalv('document.cookie');
        if (ck) bad.push('cookie on a file: page: ' + ck);
        row(step, bad.join(' '));
        step = `file: root with stored ${v.code} opens ${v.dir}/index.html`;
        at = await go(rootNav);
        row(step, at === here(path.join(v.dir, 'index.html')) ? '' : 'landed on ' + at);
        step = `file: pick ${DEFAULT.code} stores ${DEFAULT.code}, root stays`;
        at = await pick(DEFAULT.code);
        await sleep(500);
        at = await hrefNow();
        const st2 = await ls();
        row(step, (at === root && st2 === DEFAULT.code) ? '' : 'at ' + at + ' stored=' + st2);
      } catch (e) { row(step + ' (chain for ' + v.code + ' stopped here)', errText(e)); }
    }
    for (const val of ['xx', DEFAULT.code, ...held]) {
      const what = `file: stored ${JSON.stringify(val)} -> root stays`;
      try {
        await go(rootNav);
        await setLsChecked(val);
        at = await go(rootNav);
        row(what, at === root ? '' : 'moved to ' + at);
      } catch (e) { row(what, e instanceof NotSet ? e.message : errText(e)); }
    }
    for (const v of others) {
      for (const w2 of others) {
        const what = `file: ${w2.dir}/index.html with stored ${v.code} stays`;
        try {
          // set on a page that never redirects (w2's own page), read back, then reload it
          at = await go(fileUrl(path.join(w2.dir, 'index.html')));
          await setLsChecked(v.code);
          at = await go(fileUrl(path.join(w2.dir, 'index.html')));
          row(what, at === here(path.join(w2.dir, 'index.html')) ? '' : 'moved to ' + at);
        } catch (e) { row(what, e instanceof NotSet ? e.message : errText(e)); }
      }
    }
  } catch (e) { row('file language memory (setup)', errText(e)); }
  finally { try { await clearPicks(); } catch { } }

  let fails = 0;
  for (const r of extra) { if (r.bad) fails++; console.log(`${r.bad ? 'FAIL' : 'ok  '} ${r.what}${r.bad ? ' [' + r.bad + ']' : ''}`); }
  for (const r of logoRuns) { if (r.bad) fails++; console.log(`${r.bad ? 'FAIL' : 'ok  '} logo ${r.mode} ${r.w} ${r.f} size=${r.size || '-'}${r.bad ? ' [vush-logo(' + r.bad + ')]' : ''}`); }
  for (const ff of folderFails) { fails++; console.log(`FAIL version folder ${ff.dir} ERROR: ${ff.error}`); }
  for (const r of results) {
    if (r.error) { fails++; console.log(`FAIL ${r.mode} ${r.w} ${r.f} ERROR: ${r.error}`); continue; }
    const probs = [];
    if (r.sw > r.vw) probs.push('hscroll');
    if (r.h1 !== 1) probs.push('h1=' + r.h1);
    if (r.off.length) probs.push('offscreen');
    if (r.badImg.length) probs.push('badimg');
    if (SHOW_RIBBON && !r.rib) probs.push('ribbon');
    if (!SHOW_RIBBON && r.ribTxt) probs.push('ribbon-present-but-switched-off');
    if (r.verifyTag) probs.push('verify-tag-on-page');
    if (!r.skipFirst) probs.push('skip-not-first');
    if (r.logoBad) probs.push('vush-logo(' + r.logoBad + ')');
    else if (r.mode === 'pref-light') logoSizes.push(r.w + ' ' + r.f + ' ' + r.logoSize);
    if (!r.themeOk) probs.push('theme(lum=' + r.lum + ')');
    if (r.small.length) probs.push('tap-targets');
    if (r.w === 360 && r.gutter < 15.5) probs.push('gutter=' + r.gutter);
    if (r.menu !== '-' && r.menu !== 'ok') probs.push('menu');
    if (r.lang !== '-' && r.lang !== 'ok') probs.push('lang-dropdown');
    if (r.form !== '-') probs.push('form-on-page');
    if (r.jumps !== '-' && r.jumps !== 'ok') probs.push('jump');
    if (r.google !== 'ok') probs.push('google-before-click(' + r.google + ')');
    if (!r.stayed) probs.push('redirected-to ' + r.url);
    // notice on every page of an unreviewed version, on no page of a reviewed one; its link opens
    // the same page in the default version (a file that exists)
    const ver = VERSIONS.find(v => (v.dir ? v.dir + '/' : '') + path.basename(r.f) === r.f);
    const wantNote = ver && !LANGS.isReviewed(ver);
    r.noteRes = '-';
    if (!wantNote) { if (r.note.n) { probs.push('notice-on-reviewed-page'); r.noteRes = 'BAD'; } }
    else {
      const nbad = [];
      if (r.note.n !== 1) nbad.push('count=' + r.note.n);
      else {
        if (!r.note.visible) nbad.push('not-visible');
        if (!r.note.first) nbad.push('not-first-in-main');
        if (!r.note.underHeader) nbad.push('not-under-header');
        const want = path.join(SITE, DEFAULT.dir, path.basename(r.f));
        let got = null; try { got = fileURLToPath(r.note.href); } catch { }
        if (!got || !samePath(got, want) || !fs.existsSync(got)) nbad.push('link=' + r.note.href);
        if (r.note.hreflang !== DEFAULT.code) nbad.push('hreflang=' + r.note.hreflang);
        if (!r.note.linkText) nbad.push('empty-link');
      }
      r.noteRes = nbad.length ? 'BAD ' + nbad.join(' ') : 'ok';
      if (nbad.length) probs.push('notice');
    }
    const bad = probs.length > 0;
    if (bad) fails++;
    console.log(`${bad ? 'FAIL' : 'ok  '} ${r.mode} ${r.w} ${r.f} sw=${r.sw} vw=${r.vw} h1=${r.h1} js=${r.hasJs} ribbon=${SHOW_RIBBON ? r.rib : 'off'} skipFirst=${r.skipFirst} theme=${r.themeOk} gutter=${r.w === 360 ? r.gutter : '-'} menu=${r.menu} lang=${r.lang} jumps=${r.jumps} form=${r.form} notice=${r.noteRes} google=${r.google}${bad ? ' [' + probs.join(',') + ']' : ''}${r.badImg.length ? ' BADIMG:' + r.badImg.join(',') : ''}${r.off.length ? ' OFF:' + r.off.join(' | ') : ''}${r.small.length ? ' SMALL:' + r.small.join(' | ') : ''}`);
  }
  console.log('vush logo img size (max 180x90):', logoSizes.concat(logoRuns.filter(r => r.mode === 'pref-light' && !r.bad).map(r => '375 ' + r.f + ' ' + r.size)).join(' | '));
  console.log(`runs=${results.length + logoRuns.length + extra.length} fails=${fails}`);
  if (SHOW_RIBBON) console.log('ribbon text sample:', results.filter(r => r.mode === 'pref-light' && !r.error).map(r => r.w + ' ' + r.f + ': ' + r.ribTxt).join(' || '));
  try { ws.close(); } catch { }
  proc.kill();
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); try { proc.kill(); } catch { } process.exit(1); });
