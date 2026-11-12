/* Kisha Jeta Triumfale: concept site script.
   1. Phone menu (aria-expanded, Escape closes, page behind is inert). Tapping an
      "on this page" link in the open menu closes the menu, then the page jumps there.
   2. Language dropdown (<details data-lang-menu>): works without JS; this adds
      Escape (closes, focus back on the button), click outside and tabbing out (close).
   Theme follows the system setting through CSS; no toggle here. */
(function () {
  var root = document.documentElement;
  root.className += (root.className ? ' ' : '') + 'js';

  function ready(fn) {
    if (document.readyState !== 'loading') { fn(); } else { document.addEventListener('DOMContentLoaded', fn); }
  }

  ready(function () {
    initLang();
    initMenu();
  });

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
