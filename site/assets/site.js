/* Kisha Jeta Triumfale: concept site script.
   1. Phone menu (aria-expanded, Escape closes, page behind is inert).
   2. Sample forms: check the fields, then show the "sample only" notice.
      Nothing is ever sent, and no "sent" message is ever shown.
   Theme follows the system setting through CSS; no toggle here. */
(function () {
  var root = document.documentElement;
  root.className += (root.className ? ' ' : '') + 'js';

  function ready(fn) {
    if (document.readyState !== 'loading') { fn(); } else { document.addEventListener('DOMContentLoaded', fn); }
  }

  ready(function () {
    initMenu();
    initForms();
  });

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
      if (!open && returnFocus) { btn.focus(); }
    }

    btn.addEventListener('click', function () {
      setOpen(btn.getAttribute('aria-expanded') !== 'true', false);
    });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Escape' || e.key === 'Esc') && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false, true);
      }
    });
    if (wide) {
      var onChange = function () { if (wide.matches) { setOpen(false, false); } };
      if (wide.addEventListener) { wide.addEventListener('change', onChange); } else if (wide.addListener) { wide.addListener(onChange); }
    }
  }

  /* ---------- 2. Sample forms ---------- */
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function initForms() {
    var forms = document.querySelectorAll('form[data-sample-form]');
    for (var i = 0; i < forms.length; i++) { setupForm(forms[i]); }
  }

  function setupForm(form) {
    var errEmpty = form.getAttribute('data-err-empty') || '';
    var errEmail = form.getAttribute('data-err-email') || '';
    var status = form.querySelector('.form-status');
    var submit = form.querySelector('[type="submit"]');

    var fields = form.querySelectorAll('input, textarea');
    for (var f = 0; f < fields.length; f++) {
      fields[f].addEventListener('input', function () {
        if (this.getAttribute('aria-invalid') === 'true') { check(this); }
      });
    }

    function check(input) {
      var err = document.getElementById(input.id + '-err');
      var value = (input.value || '').trim();
      var msg = '';
      if (input.required && !value) { msg = errEmpty; }
      else if (input.type === 'number' && input.getAttribute('min') && value && !(Number(value) >= Number(input.getAttribute('min')) && Number(value) % 1 === 0)) { msg = input.getAttribute('data-err-min') || errEmpty; }
      else if (value && input.type === 'email' && !EMAIL_RE.test(value)) { msg = errEmail; }
      if (err) {
        err.textContent = msg;
        err.hidden = !msg;
      }
      if (msg) { input.setAttribute('aria-invalid', 'true'); } else { input.removeAttribute('aria-invalid'); }
      return !msg;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstBad = null;
      for (var j = 0; j < fields.length; j++) {
        if (!check(fields[j]) && !firstBad) { firstBad = fields[j]; }
      }
      if (status) { status.textContent = ""; }
      if (firstBad) { firstBad.focus(); return; }
      /* Valid: say plainly that this is a sample. Never claim it was sent. */
      if (status) {
        var note = form.getAttribute('data-notice') || '';
        setTimeout(function () { status.textContent = note; }, 50);
      }
    });
    /* The submit button ships disabled, so without JS nothing can be sent.
       Enable it only after the handler is attached. */
    if (submit) { submit.disabled = false; }
  }
})();
