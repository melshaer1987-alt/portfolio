/* Mohamed Mahmoud — Portfolio 2026
   Vanilla JS, no dependencies. */
(function () {
  'use strict';

  var doc = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return (c || doc).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || doc).querySelectorAll(s)); };

  /* ---------- year ---------- */
  var yr = $('#year');
  if (yr) { yr.textContent = String(new Date().getFullYear()); }

  /* ---------- ticker: duplicate for a seamless loop ---------- */
  var ticker = $('#ticker');
  if (ticker) {
    ticker.innerHTML += ticker.innerHTML;
  }

  /* ---------- sticky header ---------- */
  var bar = $('#bar');
  var onScroll = function () {
    if (bar) { bar.classList.toggle('is-stuck', window.scrollY > 12); }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile menu ---------- */
  var burger = $('#burger');
  var nav = $('#nav');
  var closeMenu = function () {
    if (!nav || !burger) { return; }
    nav.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  };
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
  }

  /* ---------- active section in the nav ---------- */
  var secLinks = $$('.nav a[data-sec]');
  if (secLinks.length && 'IntersectionObserver' in window) {
    var byId = {};
    secLinks.forEach(function (a) { byId[a.getAttribute('data-sec')] = a; });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var link = byId[e.target.id];
        if (link) { link.classList.toggle('is-on', e.isIntersecting); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = doc.getElementById(id);
      if (el) { spy.observe(el); }
    });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = $$('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- work filters ---------- */
  var chips = $$('.chip');
  var cards = $$('#grid .card');
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var f = chip.getAttribute('data-filter');
      chips.forEach(function (c) { c.classList.toggle('is-on', c === chip); });
      cards.forEach(function (card) {
        var show = f === 'all' || card.getAttribute('data-cat') === f;
        card.classList.toggle('is-hidden', !show);
        if (show) { card.classList.add('in'); }
      });
    });
  });

  /* ---------- toast ---------- */
  var toastEl = $('#toast');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) { return; }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2200);
  }

  /* ---------- copy to clipboard ---------- */
  $$('[data-copy]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () { toast('Copied ' + text); };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
      function fallback() {
        var t = doc.createElement('textarea');
        t.value = text;
        t.setAttribute('readonly', '');
        t.style.position = 'fixed';
        t.style.opacity = '0';
        doc.body.appendChild(t);
        t.select();
        try { doc.execCommand('copy'); done(); } catch (e) { toast('Copy failed, select it manually'); }
        t.remove();
      }
    });
  });

  /* ---------- project modal ---------- */
  var modal = $('#modal');
  var modalBody = $('#modal-body');
  var lastFocus = null;
  var openProject = null;

  function focusables(root) {
    return $$('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])', root)
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function openModal(id, trigger) {
    var tpl = doc.getElementById('tpl-' + id);
    if (!tpl || !modal || !modalBody) { return; }
    openProject = id;
    lastFocus = trigger || doc.activeElement;
    modalBody.innerHTML = '';
    modalBody.appendChild(tpl.content.cloneNode(true));
    var title = $('.pj-title', modalBody);
    if (title) { title.id = 'modal-title'; }
    modal.hidden = false;
    doc.body.classList.add('lock');
    var box = modal.querySelector('.modal-box');
    box.scrollTop = 0;
    if (box.focus) { box.focus({ preventScroll: true }); }
    bindGallery();
  }

  function closeModal() {
    if (!modal || modal.hidden) { return; }
    modal.hidden = true;
    modalBody.innerHTML = '';
    doc.body.classList.remove('lock');
    openProject = null;
    if (lastFocus && lastFocus.focus) { lastFocus.focus(); }
  }

  $$('.card-open').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.getAttribute('data-project'), btn);
    });
  });

  $$('[data-close]', modal || doc.createElement('div')).forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  /* ---------- lightbox ---------- */
  var lb = $('#lb');
  var lbImg = $('#lb-img');
  var lbCap = $('#lb-cap');
  var lbCount = $('#lb-count');
  var shots = [];
  var shotIndex = 0;
  var lbLastFocus = null;

  function bindGallery() {
    shots = $$('.pj-gallery img', modalBody);
    shots.forEach(function (img, i) {
      img.setAttribute('tabindex', '0');
      img.addEventListener('click', function () { openLb(i); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); }
      });
    });
  }

  function openLb(i) {
    if (!lb || !shots.length) { return; }
    lbLastFocus = doc.activeElement;
    shotIndex = i;
    lb.hidden = false;
    paintLb();
    var x = $('.lb-x', lb);
    if (x) { x.focus(); }  }

  function paintLb() {
    var img = shots[shotIndex];
    if (!img) { return; }
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
    var fig = img.closest('figure');
    var cap = fig ? $('figcaption', fig) : null;
    lbCap.textContent = cap ? cap.textContent : '';
    lbCount.textContent = (shotIndex + 1) + ' / ' + shots.length;
  }

  function stepLb(d) {
    if (!shots.length) { return; }
    shotIndex = (shotIndex + d + shots.length) % shots.length;
    paintLb();
  }

  function closeLb() {
    if (!lb || lb.hidden) { return; }
    lb.hidden = true;
    lbImg.src = '';
    if (lbLastFocus && lbLastFocus.focus) { lbLastFocus.focus(); }
  }

  if (lb) {
    $$('[data-lb-close]', lb).forEach(function (b) { b.addEventListener('click', closeLb); });
    $$('[data-lb-prev]', lb).forEach(function (b) { b.addEventListener('click', function () { stepLb(-1); }); });
    $$('[data-lb-next]', lb).forEach(function (b) { b.addEventListener('click', function () { stepLb(1); }); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb) { closeLb(); }
    });
    var tx = 0;
    lb.addEventListener('touchstart', function (e) { tx = e.changedTouches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 45) { stepLb(dx > 0 ? -1 : 1); }
    }, { passive: true });
  }

  /* ---------- keyboard ---------- */
  doc.addEventListener('keydown', function (e) {
    if (lb && !lb.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeLb(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); stepLb(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); stepLb(1); }
      return;
    }
    if (modal && !modal.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeModal(); return; }
      if (e.key === 'Tab') {
        var f = focusables(modal);
        if (!f.length) { return; }
        var first = f[0];
        var last = f[f.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
  });

})();
