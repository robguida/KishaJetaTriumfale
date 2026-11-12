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
// Loop rule: a page that throws or times out is recorded as a FAIL row and the run continues.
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
const { fileURLToPath } = require('url');
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'site'));
const OUTD = path.resolve(process.argv[3] || path.join(os.tmpdir(), 'kjt-cdp-check'));
const LANGS = require('../languages').loadOrExit('cdp-check');
const VERSIONS = LANGS.versions;
const DEFAULT = LANGS.defaultVersion;
const SHOW_RIBBON = LANGS.showConceptRibbon;
const shots = process.argv[4] === 'shots';
fs.mkdirSync(OUTD, { recursive: true });
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (!fs.existsSync(CHROME)) { console.error('Chrome not found at ' + CHROME + ' (set CHROME_PATH)'); process.exit(1); }
const PORT = 9333;
// The page's sections, in page order (tools/build-site.js SECTIONS; linkcheck checks the same list).
const SECTIONS = ['oraret', 'adresa', 'pastori', 'historia', 'besimi', 'vush', 'klubi', 'pyetje', 'kontakt'];
const LOAD_TIMEOUT = 10000;   // ms to wait for a page load before it counts as a FAIL
const CALL_TIMEOUT = 20000;   // ms for any single browser call
const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--user-data-dir=' + path.join(OUTD, 'profile'), '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });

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

(async () => {
  let targets;
  for (let i = 0; i < 50; i++) { try { targets = await getJSON(`http://127.0.0.1:${PORT}/json`); break; } catch { await sleep(200); } }
  if (!targets) throw new Error('Chrome did not start (no debugging port)');
  const page = targets.find(t => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise(r => ws.onopen = r);
  let id = 0; const pending = {}; const waiters = [];
  ws.onmessage = ev => { const m = JSON.parse(ev.data); if (m.id && pending[m.id]) { pending[m.id](m); delete pending[m.id]; } else if (m.method) { for (const w of waiters.filter(w => w.m === m.method)) { w.r(m); waiters.splice(waiters.indexOf(w), 1); } } };
  const send = (method, params = {}) => withTimeout(new Promise(r => { const i = ++id; pending[i] = r; ws.send(JSON.stringify({ id: i, method, params })); }), CALL_TIMEOUT, method);
  const once = m => { let w; const p = new Promise(r => { w = { m, r }; waiters.push(w); }); p.cancel = () => { const i = waiters.indexOf(w); if (i >= 0) waiters.splice(i, 1); }; return p; };
  const evalv = async expr => {
    const r = await send('Runtime.evaluate', { returnByValue: true, awaitPromise: true, expression: expr });
    if (r.result && r.result.exceptionDetails) throw new Error('page script error: ' + (r.result.exceptionDetails.exception && r.result.exceptionDetails.exception.description || r.result.exceptionDetails.text));
    return r.result.result.value;
  };
  await send('Page.enable');
  await send('Emulation.setFocusEmulationEnabled', { enabled: true });   // focus and :focus behave as in a visible window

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
  const results = [];
  for (const mode of MODES) {
    await send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: mode.media }] });
    for (const w of [360, 1280]) {
      await send('Emulation.setDeviceMetricsOverride', { width: w, height: 800, deviceScaleFactor: 1, mobile: w < 600 });
      for (const f of files) {
        try {
          const url = 'file:///' + path.join(SITE, f).replace(/\\/g, '/');
          const loaded = once('Page.loadEventFired');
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
          return { forms: document.querySelectorAll('form').length, sw: de.scrollWidth, vw, h1: document.querySelectorAll('h1').length, off: off.slice(0, 8), small: small.slice(0, 10), hasJs: de.classList.contains('js'), badImg, rib: !!rib && ribVisible, ribTxt, skipFirst: firstTab && firstTab.classList.contains('skip'), themeOk, lum: Math.round(lum * 100) / 100, gutter, note };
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
          results.push({ mode: mode.name, w, f, menu, form, lang, jumps, ...v });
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
  let fails = 0;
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
    if (!r.skipFirst) probs.push('skip-not-first');
    if (!r.themeOk) probs.push('theme(lum=' + r.lum + ')');
    if (r.small.length) probs.push('tap-targets');
    if (r.w === 360 && r.gutter < 15.5) probs.push('gutter=' + r.gutter);
    if (r.menu !== '-' && r.menu !== 'ok') probs.push('menu');
    if (r.lang !== '-' && r.lang !== 'ok') probs.push('lang-dropdown');
    if (r.form !== '-') probs.push('form-on-page');
    if (r.jumps !== '-' && r.jumps !== 'ok') probs.push('jump');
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
    console.log(`${bad ? 'FAIL' : 'ok  '} ${r.mode} ${r.w} ${r.f} sw=${r.sw} vw=${r.vw} h1=${r.h1} js=${r.hasJs} ribbon=${SHOW_RIBBON ? r.rib : 'off'} skipFirst=${r.skipFirst} theme=${r.themeOk} gutter=${r.w === 360 ? r.gutter : '-'} menu=${r.menu} lang=${r.lang} jumps=${r.jumps} form=${r.form} notice=${r.noteRes}${bad ? ' [' + probs.join(',') + ']' : ''}${r.badImg.length ? ' BADIMG:' + r.badImg.join(',') : ''}${r.off.length ? ' OFF:' + r.off.join(' | ') : ''}${r.small.length ? ' SMALL:' + r.small.join(' | ') : ''}`);
  }
  console.log(`runs=${results.length} fails=${fails}`);
  if (SHOW_RIBBON) console.log('ribbon text sample:', results.filter(r => r.mode === 'pref-light' && !r.error).map(r => r.w + ' ' + r.f + ': ' + r.ribTxt).join(' || '));
  try { ws.close(); } catch { }
  proc.kill();
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); try { proc.kill(); } catch { } process.exit(1); });
