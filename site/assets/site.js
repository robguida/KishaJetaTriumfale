/* Kisha Jeta Triumfale: concept site script.
   1. Phone menu (aria-expanded, Escape closes, page behind is inert). Tapping an
      "on this page" link in the open menu closes the menu, then the page jumps there.
   2. Language dropdown (<details data-lang-menu>): works without JS; this adds
      Escape (closes, focus back on the button), click outside and tabbing out (close).
   3. Remembered language (KJT-SI-004 edit 10): a pick in the language dropdown (or the review
      notice's link) is saved; the default (root) page sends a returning visitor to the language they
      picked last, keeping a plain section anchor such as #adresa.
   4. Map (KJT-SI-004 edit 9): "Show map" swaps the drawn stand-in for Google's map. Nothing is
      loaded from Google before that click.
   Theme follows the system setting through CSS; no toggle here. */
(function () {
  var root = document.documentElement;

  /* ---------- 3. Remembered language ----------
     Runs first, while the page head is still loading, so a redirect happens before anything shows.
     Saved value: exactly one code from data-lang-codes on <html> (written by the build from the
     PUBLISHED languages only), never anything else.
     Where it is kept: a cookie on the web (lang=<code>, whole site, one year). Pages opened from disk
     (file:) usually cannot keep cookies, so there, and only there, localStorage holds the same value.
     Redirect: ONLY the default page carries data-lang-redirect ("code=folder/index.html ..."; the
     default language itself is not in it). A saved code found in that table sends the visitor to its
     page; anything else (no pick, the default language, an unknown or held code) stays put. The other
     pages never redirect, so every page opens by direct link and nothing can loop. No guessing from the
     browser's language. A section anchor (#adresa) is carried over only when it is plain
     (lower-case letters, digits, dashes); anything else is dropped. */
  var onDisk = location.protocol === 'file:';
  function readPick() {
    try {
      if (onDisk) { return window.localStorage ? window.localStorage.getItem('lang') : null; }
      var m = document.cookie.match(/(?:^|;\s*)lang=([^;]*)/);
      return m ? m[1] : null;
    } catch (e) { return null; }
  }
  function savePick(code) {
    try {
      if (onDisk) { window.localStorage.setItem('lang', code); return; }
      /* "; Secure" on https (go-live item G-3). Plain http (a local test server) cannot keep a Secure cookie, so it stays off there. */
      document.cookie = 'lang=' + code + '; Path=/; Max-Age=31536000; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    } catch (e) { /* storage blocked: the pick is simply not remembered */ }
  }
  var redirect = root.getAttribute('data-lang-redirect');
  if (redirect) {
    var pick = readPick();
    var pairs = redirect.split(/\s+/);
    for (var p = 0; pick && p < pairs.length; p++) {
      var kv = pairs[p].split('=');
      /* the target is always a relative "folder/index.html" from the build's table */
      if (kv.length === 2 && kv[0] === pick && /^[a-z0-9-]+\/index\.html$/.test(kv[1])) {
        location.replace(kv[1] + (/^#[a-z0-9-]+$/.test(location.hash) ? location.hash : ''));
        return;
      }
    }
  }

  root.className += (root.className ? ' ' : '') + 'js';

  function ready(fn) {
    if (document.readyState !== 'loading') { fn(); } else { document.addEventListener('DOMContentLoaded', fn); }
  }

  ready(function () {
    initLang();
    initLangMemory();
    initMenu();
    initMap();
  });

  /* ---------- 3. Remembered language: save the visitor's pick ----------
     Only links the build marks data-lang-pick count (the dropdown links and the review notice's link).
     Other links with hreflang (e.g. the Gjerasim Qiriazi article) are never saved. */
  function initLangMemory() {
    var codes = (root.getAttribute('data-lang-codes') || '').split(/\s+/);
    document.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[data-lang-pick][hreflang]') : null;
      if (!a) { return; }
      var code = a.getAttribute('hreflang');
      for (var i = 0; i < codes.length; i++) {
        if (codes[i] && codes[i] === code) { savePick(codes[i]); return; }
      }
    });
  }

  /* ---------- 4. Map: click-to-load ----------
     The page holds the drawn stand-in, a hidden "Show map" button and a hidden one-line note.
     With JS they are shown; the button swaps in Google's iframe (only a https://www.google.com/maps/embed
     address is accepted). Not remembered: each page view starts with the stand-in. */
  function initMap() {
    var panels = document.querySelectorAll('[data-map]');
    for (var i = 0; i < panels.length; i++) { setupMap(panels[i]); }
  }

  function setupMap(panel) {
    var frame = panel.querySelector('[data-map-frame]');
    var btn = panel.querySelector('[data-map-show]');
    var note = panel.querySelector('[data-map-note]');
    var src = frame ? (frame.getAttribute('data-map-src') || '') : '';
    if (!btn || src.indexOf('https://www.google.com/maps/embed?') !== 0) { return; }
    btn.hidden = false;
    if (note) { note.hidden = false; }
    btn.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.title = frame.getAttribute('data-map-title') || '';
      f.setAttribute('loading', 'lazy');
      /* compliance ruling (updated 2026-11-12): Google gets only this site's origin, never the page path */
      f.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      f.src = src;
      while (frame.firstChild) { frame.removeChild(frame.firstChild); }
      frame.appendChild(f);
      btn.hidden = true;
      /* the button is gone: keep keyboard focus at the map */
      f.focus();
    });
  }

  /* ---------- 2. Language dropdown ---------- */
  function initLang() {
    var all = document.querySelectorAll('details[data-lang-menu]');
    for (var i = 0; i < all.length; i++) { setupLang(all[i]); }
  }

  function setupLang(box) {
    var btn = box.querySelector('summary');
    var list = box.querySelector('.lang-list');
    var narrow = window.matchMedia ? window.matchMedia('(max-width: 1099px)') : null;

    function close(returnFocus) {
      if (!box.open) { return; }
      box.open = false;
      if (returnFocus && btn) { btn.focus(); }
    }

    /* In the phone menu the list opens inside the scrolling sheet: bring it into view. */
    box.addEventListener('toggle', function () {
      if (box.open && list && narrow && narrow.matches && list.scrollIntoView) {
        list.scrollIntoView({ block: 'nearest' });
      }
    });
    /* Capture phase, so this runs before the phone menu's own Escape handler:
       the first Escape closes only the language list, the next one closes the menu. */
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && box.open) {
        e.preventDefault();
        close(true);
      }
    }, true);
    document.addEventListener('click', function (e) {
      if (box.open && !box.contains(e.target)) { close(false); }
    });
    /* Tab past the last language (or Shift+Tab before the button): close. */
    box.addEventListener('focusout', function (e) {
      var to = e.relatedTarget;
      if (box.open && to && !box.contains(to)) { close(false); }
    });
  }

  /* ---------- 1. Phone menu ---------- */
  function initMenu() {
    var btn = document.querySelector('.menu-btn[aria-controls]');
    if (!btn) { return; }
    var menu = document.getElementById(btn.getAttribute('aria-controls'));
    if (!menu) { return; }
    var behind = document.querySelectorAll('main, footer');
    var wide = window.matchMedia ? window.matchMedia('(min-width: 1100px)') : null;

    var header = btn.closest ? btn.closest('header') : null;

    function setOpen(open, returnFocus) {
      /* The sheet starts at the header's bottom edge, wherever the header sits
         (for example below the concept ribbon at the top of the page). */
      if (open && header) {
        var bottom = Math.max(0, Math.round(header.getBoundingClientRect().bottom));
        root.style.setProperty('--menu-top', bottom + 'px');
      }
      btn.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('is-open', open);
      document.body.classList.toggle('menu-open', open);
      for (var i = 0; i < behind.length; i++) {
        if (open) { behind[i].setAttribute('inert', ''); } else { behind[i].removeAttribute('inert'); }
      }
      if (!open) {
        var langs = menu.querySelectorAll('details[data-lang-menu]');
        for (var j = 0; j < langs.length; j++) { langs[j].open = false; }
      }
      if (!open && returnFocus) { btn.focus(); }
    }

    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true', false);
    });
    /* An in-page link in the open sheet: close the sheet first (the page behind stops being
       inert and can scroll), then the browser follows the link to the section. */
    menu.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (a && btn.getAttribute('aria-expanded') === 'true') { setOpen(false, false); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.defaultPrevented) { return; }   /* the language list handled this Escape */
      if ((e.key === 'Escape' || e.key === 'Esc') && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false, true);
      }
    });
    if (wide) {
      var onChange = function () { if (wide.matches) { setOpen(false, false); } };
      if (wide.addEventListener) { wide.addEventListener('change', onChange); } else if (wide.addListener) { wide.addListener(onChange); }
    }
  }
})();
