// Browser check of every page in headless Chrome: 360px and 1280px, four theme modes.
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
// tap targets, 16px side gutter (360px), phone menu (opens, closes on Escape, focus returns to the
// menu button, full language names visible, menu targets >= 44px), sample forms never claim "sent".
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
const SITE = path.resolve(process.argv[2] || path.join(__dirname, '..', '..', 'site'));
const OUTD = path.resolve(process.argv[3] || path.join(os.tmpdir(), 'kjt-cdp-check'));
const CONFIG = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'strings', 'languages.json'), 'utf8'));
const VERSIONS = CONFIG.versions;
const SHOW_RIBBON = CONFIG.showConceptRibbon !== false;
const shots = process.argv[4] === 'shots';
fs.mkdirSync(OUTD, { recursive: true });
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (!fs.existsSync(CHROME)) { console.error('Chrome not found at ' + CHROME + ' (set CHROME_PATH)'); process.exit(1); }
const PORT = 9333;
const LOAD_TIMEOUT = 10000;   // ms to wait for a page load before it counts as a FAIL
const CALL_TIMEOUT = 20000;   // ms for any single browser call
const proc = spawn(CHROME, ['--headless=new', `--remote-debugging-port=${PORT}`, '--user-data-dir=' + path.join(OUTD, 'profile'), '--no-first-run', '--hide-scrollbars', '--allow-file-access-from-files', 'about:blank'], { stdio: 'ignore' });

function getJSON(u) { return new Promise((res, rej) => http.get(u, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => { try { res(JSON.parse(d)); } catch (e) { rej(e); } }); }).on('error', rej)); }
const sleep = ms => new Promise(r => setTimeout(r, ms));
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
  const files = [];
  for (const v of VERSIONS) for (const f of fs.readdirSync(path.join(SITE, v.dir))) if (f.endsWith('.html')) files.push((v.dir ? v.dir + '/' : '') + f);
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
          document.querySelectorAll('body *').forEach(el => { if (el.closest('.photo-frame,.hero-media,.banner-media')) return; const b = el.getBoundingClientRect(); if (b.width && b.right > vw + 0.5 && !el.closest('.vh') && getComputedStyle(el).position !== 'fixed') off.push((typeof el.className === 'string' ? el.tagName.toLowerCase() + '.' + el.className : el.tagName.toLowerCase()) + ' r=' + Math.round(b.right)); });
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
          const gut = [...document.querySelectorAll('.wrap,.banner-inner,.hero-inner')].map(e => { const c = getComputedStyle(e); return Math.min(parseFloat(c.paddingLeft), parseFloat(c.paddingRight)); });
          const bar = document.querySelector('.bar'); const ico = document.querySelector('.menu-btn .i-open');
          if (bar) gut.push(parseFloat(getComputedStyle(bar).paddingLeft));
          if (ico && ico.getBoundingClientRect().width) gut.push(vw - ico.getBoundingClientRect().right);
          const gutter = gut.length ? Math.round(Math.min(...gut) * 10) / 10 : -1;
          return { sw: de.scrollWidth, vw, h1: document.querySelectorAll('h1').length, off: off.slice(0, 8), small: small.slice(0, 10), hasJs: de.classList.contains('js'), badImg, rib: !!rib && ribVisible, ribTxt, skipFirst: firstTab && firstTab.classList.contains('skip'), themeOk, lum: Math.round(lum * 100) / 100, gutter };
        })()`);
          // menu check (phone width only): open, sheet under header, targets >= 44, Escape closes AND returns focus to the button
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
            const full = [...sheet.querySelectorAll('.lang-full')].map(e => e.getBoundingClientRect());
            const langOk = full.length === 3 && full.every(b => b.width > 20 && b.right <= document.documentElement.clientWidth);
            const tgt = [...sheet.querySelectorAll('a,button')].filter(e => { const b = e.getBoundingClientRect(); return b.width && b.height; }).filter(e => { const b = e.getBoundingClientRect(); return b.width < 43.5 || b.height < 43.5; }).map(e => (e.textContent || '').trim().slice(0, 20) + ' ' + Math.round(e.getBoundingClientRect().width) + 'x' + Math.round(e.getBoundingClientRect().height));
            document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
            await new Promise(r => setTimeout(r, 60));
            const closed = btn.getAttribute('aria-expanded') === 'false' && getComputedStyle(sheet).display === 'none';
            const focusBack = document.activeElement === btn;
            return (open && closed && links === 6 && inert && langOk && !tgt.length && focusBack && Math.abs(top - hb) < 1.5) ? 'ok' : ('BAD open=' + open + ' closed=' + closed + ' links=' + links + ' inert=' + inert + ' langFull=' + langOk + ' small=[' + tgt.join('|') + '] escFocusOnButton=' + focusBack + ' top=' + top + ' hb=' + hb);
          })()`);
          }
          // form check: empty submit -> errors; valid submit -> sample notice, never "sent"
          let form = '-';
          if (mode.name === 'pref-light' && w === 1280) {
            form = await evalv(`(async () => {
            const forms = [...document.querySelectorAll('form[data-sample-form]')];
            if (!forms.length) return '-';
            const out = [];
            for (const f of forms) {
              const st = f.querySelector('.form-status');
              f.requestSubmit(); await new Promise(r => setTimeout(r, 120));
              const errs = [...f.querySelectorAll('.field-error')].filter(e => !e.hidden).length;
              f.querySelectorAll('input,textarea').forEach(i => { if (i.type === 'email') i.value = 'a@example.com'; else if (i.type === 'date') i.value = '2026-11-01'; else if (i.type === 'number') i.value = '2'; else i.value = 'Test'; });
              f.requestSubmit(); await new Promise(r => setTimeout(r, 150));
              const msg = st.textContent;
              // people field: 0 and 1.5 must show the min message (data-err-min), not the empty-field one
              const ppl = f.querySelector('input[data-err-min]');
              let minOk = true;
              if (ppl) {
                const want = ppl.getAttribute('data-err-min'), empty = f.getAttribute('data-err-empty');
                for (const bad of ['0', '1.5', '-2']) {
                  ppl.value = bad; f.requestSubmit(); await new Promise(r => setTimeout(r, 120));
                  const e = document.getElementById(ppl.id + '-err');
                  if (!want || want === empty || e.hidden || e.textContent !== want) minOk = false;
                }
                ppl.value = ''; f.requestSubmit(); await new Promise(r => setTimeout(r, 120));
                const e2 = document.getElementById(ppl.id + '-err');
                if (e2.hidden || e2.textContent !== empty) minOk = false;
                ppl.value = '2'; f.requestSubmit(); await new Promise(r => setTimeout(r, 150));
              }
              // "sent" claims in Tosk, Gheg (dërgue, çue) and English
              const claims = /dërgua|dërgue|u dërgua|(^|[^\\p{L}])çue([^\\p{L}]|$)|has been sent|was sent|faleminderit|thank you/iu.test(msg);
              out.push((errs > 0 && msg === f.dataset.notice && !claims && minOk) ? 'ok' : 'BAD errs=' + errs + ' msg=' + msg);
            }
            return out.join(',');
          })()`);
          }
          results.push({ mode: mode.name, w, f, menu, form, ...v });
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
    if (r.form !== '-' && !/^ok(,ok)*$/.test(r.form)) probs.push('form');
    const bad = probs.length > 0;
    if (bad) fails++;
    console.log(`${bad ? 'FAIL' : 'ok  '} ${r.mode} ${r.w} ${r.f} sw=${r.sw} vw=${r.vw} h1=${r.h1} js=${r.hasJs} ribbon=${SHOW_RIBBON ? r.rib : 'off'} skipFirst=${r.skipFirst} theme=${r.themeOk} gutter=${r.w === 360 ? r.gutter : '-'} menu=${r.menu} form=${r.form}${bad ? ' [' + probs.join(',') + ']' : ''}${r.badImg.length ? ' BADIMG:' + r.badImg.join(',') : ''}${r.off.length ? ' OFF:' + r.off.join(' | ') : ''}${r.small.length ? ' SMALL:' + r.small.join(' | ') : ''}`);
  }
  console.log(`runs=${results.length} fails=${fails}`);
  if (SHOW_RIBBON) console.log('ribbon text sample:', results.filter(r => r.mode === 'pref-light' && !r.error).map(r => r.w + ' ' + r.f + ': ' + r.ribTxt).filter((x, i) => i % 7 === 0).join(' || '));
  try { ws.close(); } catch { }
  proc.kill();
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); try { proc.kill(); } catch { } process.exit(1); });
