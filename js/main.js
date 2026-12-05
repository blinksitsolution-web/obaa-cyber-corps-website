/* Obaa Cyber Corps prototype — vanilla JS (no libraries, no network calls).
   Every animation id from figma-import/14-motion-specs/motion-specs.json that applies to public pages
   is implemented here or in css/styles.css. See MOTION.md for the map. */
(function () {
  'use strict';
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)');
  var reduced = function () { return RM.matches; };
  var mobile = function () { return window.matchMedia('(max-width: 640px)').matches; };
  var hoverable = window.matchMedia('(hover: hover)').matches;
  var EMPH = function (t) { return 1 - Math.pow(1 - t, 4); }; // approximates cubic-bezier(0.16,1,0.3,1)
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------------- Toast (ad-toast, reused for public notices) ---------------- */
  var toastWrap = document.createElement('div');
  toastWrap.className = 'toasts'; toastWrap.setAttribute('aria-live', 'polite'); toastWrap.setAttribute('role', 'status');
  document.body.appendChild(toastWrap);
  function toast(msg, icon) {
    var t = document.createElement('div');
    t.className = 'toast';
    t.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-' + (icon || 'info') + '"></use></svg><span></span><button type="button" aria-label="Dismiss"><svg class="i i-sm" aria-hidden="true"><use href="#i-x"></use></svg></button>';
    t.querySelector('span').textContent = msg;
    toastWrap.appendChild(t);
    document.body.classList.add('has-toast');
    requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add('show'); }); });
    var remaining = 6000, start = Date.now(), timer;
    function close() {
      clearTimeout(timer); t.classList.add('hide');
      setTimeout(function () { t.remove(); if (!toastWrap.children.length) document.body.classList.remove('has-toast'); }, 160);
    }
    function run() { start = Date.now(); timer = setTimeout(close, remaining); }
    t.addEventListener('mouseenter', function () { clearTimeout(timer); remaining -= Date.now() - start; });
    t.addEventListener('mouseleave', run);
    t.addEventListener('focusin', function () { clearTimeout(timer); });
    t.querySelector('button').addEventListener('click', close);
    run();
  }
  window.obaaToast = toast;

  /* ---------------- Page transition (page fade) ---------------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target === '_blank' || a.hasAttribute('download')) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || /^(mailto:|tel:|https?:|javascript:)/i.test(href)) return;
    if (a.getAttribute('aria-disabled') === 'true') return;
    var url = new URL(a.href, location.href);
    if (url.pathname === location.pathname && url.hash) return;
    if (reduced()) return;
    e.preventDefault();
    document.body.classList.add('is-leaving');
    setTimeout(function () { location.href = a.href; }, 150);
  });
  window.addEventListener('pageshow', function () { document.body.classList.remove('is-leaving'); });

  /* ---------------- Disabled "Coming soon" controls ---------------- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[aria-disabled="true"]');
    if (!el) return;
    e.preventDefault();
    toast(el.getAttribute('data-soon') || 'Coming soon. This option is not live yet.', 'clock');
  });

  /* ---------------- Header: scroll-aware (header-scroll) ---------------- */
  var header = $('.header');
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      var anyOpen = $('.nav-item.is-open') || document.documentElement.classList.contains('drawer-open');
      if (!reduced() && !anyOpen && y > 80 && y - lastY > 6) header.classList.add('is-hidden');
      else if (y < lastY - 4 || y <= 80) header.classList.remove('is-hidden');
    }
    if (toTop) toTop.classList.toggle('show', y > 640);
    parallaxTick();
    lastY = y; ticking = false;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });

  /* ---------------- Back to top ---------------- */
  var toTop = document.createElement('button');
  toTop.className = 'to-top'; toTop.type = 'button'; toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-chevron-up"></use></svg>';
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); var s = $('#main'); if (s) s.focus({ preventScroll: true }); });
  document.body.appendChild(toTop);

  /* ---------------- Dropdown menus (nav-dropdown) + indicator (nav-indicator) ---------------- */
  var nav = $('.nav');
  var indicator = nav ? $('.nav-indicator', nav) : null;
  function moveIndicator(link) {
    if (!indicator) return;
    if (!link) { indicator.style.opacity = '0'; return; }
    var nr = nav.getBoundingClientRect(), lr = link.getBoundingClientRect();
    indicator.style.opacity = '1';
    indicator.style.left = (lr.left - nr.left + 12) + 'px';
    indicator.style.width = Math.max(0, lr.width - 24) + 'px';
  }
  var currentLink = nav ? $('.nav-link[aria-current="page"], .nav-link.is-current', nav) : null;
  function restIndicator() { var open = $('.nav-item.is-open > .nav-link'); moveIndicator(open || currentLink); }
  if (nav) {
    document.documentElement.classList.add('has-indicator');
    var items = $$('.nav-item', nav);
    items.forEach(function (item) {
      var btn = $('.nav-link', item), dd = $('.dropdown', item), openT, closeT;
      item.addEventListener('mouseenter', function () { moveIndicator(btn); });
      if (!dd) return;
      function open() { clearTimeout(closeT); items.forEach(function (o) { if (o !== item) close(o); }); item.classList.add('is-open'); btn.setAttribute('aria-expanded', 'true'); header.classList.remove('is-hidden'); moveIndicator(btn); }
      function close(it) { it = it || item; it.classList.remove('is-open'); var b = $('.nav-link', it); if (b) b.setAttribute('aria-expanded', 'false'); }
      item._close = close;
      item.addEventListener('mouseenter', function () { if (!hoverable) return; clearTimeout(closeT); openT = setTimeout(open, 120); });
      item.addEventListener('mouseleave', function () { clearTimeout(openT); closeT = setTimeout(function () { close(); restIndicator(); }, 150); });
      btn.addEventListener('click', function (e) { e.preventDefault(); item.classList.contains('is-open') ? close() : open(); });
      btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown') { e.preventDefault(); open(); var f = $('a', dd); if (f) f.focus(); } });
      item.addEventListener('focusout', function (e) { if (!item.contains(e.relatedTarget)) { close(); restIndicator(); } });
      dd.addEventListener('keydown', function (e) {
        var links = $$('a', dd), i = links.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length].focus(); }
        if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
      });
    });
    nav.addEventListener('mouseleave', function () { setTimeout(restIndicator, 160); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { var o = $('.nav-item.is-open'); if (o) { o._close(); $('.nav-link', o).focus(); restIndicator(); } } });
    document.addEventListener('click', function (e) { if (!e.target.closest('.nav-item')) { items.forEach(function (o) { if (o._close) o._close(); }); restIndicator(); } });
    window.addEventListener('resize', restIndicator);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(restIndicator);
    restIndicator();
  }

  /* ---------------- Height-animated disclosure helper (accordion, drawer groups) ---------------- */
  function setOpen(panel, open) {
    if (reduced()) { panel.style.height = open ? 'auto' : '0px'; return; }
    var h = panel.scrollHeight;
    if (open) {
      panel.style.height = h + 'px';
      var done = function (e) { if (e.propertyName === 'height') { panel.style.height = 'auto'; panel.removeEventListener('transitionend', done); } };
      panel.addEventListener('transitionend', done);
    } else {
      panel.style.height = h + 'px';
      panel.offsetHeight; // reflow
      panel.style.height = '0px';
    }
  }

  /* ---------------- Mobile drawer (nav-drawer) ---------------- */
  var menuBtn = $('.menu-btn'), drawer = $('#drawer'), scrim = $('.drawer-scrim');
  function drawerOpen(open) {
    if (!drawer) return;
    document.documentElement.classList.toggle('drawer-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    if (open) { drawer.inert = false; setTimeout(function () { var f = $('.drawer-close', drawer); if (f) f.focus(); }, 60); }
    else { drawer.inert = true; menuBtn.focus(); }
  }
  if (drawer) {
    drawer.inert = true;
    menuBtn.addEventListener('click', function () { drawerOpen(menuBtn.getAttribute('aria-expanded') !== 'true'); });
    $('.drawer-close', drawer).addEventListener('click', function () { drawerOpen(false); });
    scrim.addEventListener('click', function () { drawerOpen(false); });
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') drawerOpen(false);
      if (e.key === 'Tab') { // focus trap
        var f = $$('a[href],button:not([disabled])', drawer).filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    });
    $$('.drawer-group', drawer).forEach(function (g) {
      var q = $('.drawer-q', g), sub = $('.drawer-sub', g);
      if (!sub) return;
      if (g.classList.contains('is-open')) sub.style.height = 'auto';
      q.addEventListener('click', function () {
        var open = !g.classList.contains('is-open');
        g.classList.toggle('is-open', open); q.setAttribute('aria-expanded', String(open)); setOpen(sub, open);
      });
    });
    $$('[data-dstag]', drawer).forEach(function (el, i) { el.style.setProperty('--i', Math.min(i, 6)); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1024 && document.documentElement.classList.contains('drawer-open')) drawerOpen(false); });
  }

  /* ---------------- Hero text + image reveal (hero-text, hero-image) ---------------- */
  var hero = $('.hero');
  if (hero) {
    var parts = $$('[data-hero]', hero), step = 0;
    parts.forEach(function (p) { p.style.setProperty('--delay', Math.min(step++, 4) * 80 + 'ms'); });
    var img = $('[data-img-reveal]', hero);
    if (img) img.style.setProperty('--delay', '120ms');
    requestAnimationFrame(function () { requestAnimationFrame(function () { hero.classList.add('in'); if (img) img.classList.add('in'); }); });
  }

  /* ---------------- Scroll reveals (section-enter, card-stagger, hero-image for other images) ---------------- */
  $$('[data-stagger]').forEach(function (group) {
    var kids = Array.prototype.slice.call(group.children);
    var per = mobile() ? 40 : 60;
    kids.forEach(function (k, i) {
      if (!k.hasAttribute('data-reveal')) k.setAttribute('data-reveal', '');
      k.style.setProperty('--delay', (Math.min(i, 3) * per) + 'ms');
      if (mobile()) k.style.setProperty('--rise', '16px');
    });
  });
  if (mobile()) $$('[data-reveal]').forEach(function (el) { el.style.setProperty('--rise', '16px'); });
  var revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      if (el.hasAttribute('data-stagger')) { Array.prototype.forEach.call(el.children, function (k) { k.classList.add('in'); }); }
      el.classList.add('in');
      revealIO.unobserve(el);
    });
  }, { threshold: mobile() ? 0.1 : 0.15, rootMargin: '0px 0px -5% 0px' }) : null;
  $$('[data-reveal]:not([data-stagger] > *), [data-stagger], [data-img-reveal]').forEach(function (el) {
    if (el.closest('.hero')) return;
    if (revealIO) revealIO.observe(el); else el.classList.add('in');
  });

  /* ---------------- Counters (counters) ---------------- */
  function fmt(n, sep) { return sep ? n.toLocaleString('en-GB') : String(n); }
  var countIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target; countIO.unobserve(el);
      var target = parseInt(el.getAttribute('data-count'), 10), suffix = el.getAttribute('data-suffix') || '', sep = target >= 1000;
      var finalText = fmt(target, sep) + suffix;
      if (reduced()) { el.querySelector('[aria-hidden]').textContent = finalText; return; }
      var vis = el.querySelector('[aria-hidden]'), t0 = null, dur = 700;
      setTimeout(function () {
        function frame(ts) { if (!t0) t0 = ts; var p = Math.min(1, (ts - t0) / dur); vis.textContent = fmt(Math.round(target * EMPH(p)), sep) + (p === 1 ? suffix : ''); if (p < 1) requestAnimationFrame(frame); }
        requestAnimationFrame(frame);
      }, 250);
    });
  }, { threshold: 0.4 }) : null;
  $$('[data-count]').forEach(function (el) {
    var target = parseInt(el.getAttribute('data-count'), 10), suffix = el.getAttribute('data-suffix') || '';
    var finalText = fmt(target, target >= 1000) + suffix;
    el.setAttribute('aria-label', finalText);
    el.innerHTML = '<span aria-hidden="true">' + (reduced() || !countIO ? finalText : '0') + '</span>';
    if (countIO && !reduced()) countIO.observe(el);
  });

  /* ---------------- Parallax (parallax) — desktop only, off for reduced motion ---------------- */
  var plx = $$('[data-parallax]');
  function parallaxTick() {
    if (!plx.length || reduced() || window.innerWidth < 1025) { plx.forEach(function (el) { el.style.transform = ''; }); return; }
    var vh = window.innerHeight;
    plx.forEach(function (el) {
      var box = el.parentElement.getBoundingClientRect();
      if (box.bottom < 0 || box.top > vh) return;
      var p = (box.top + box.height / 2 - vh / 2) / (vh / 2 + box.height / 2); // -1..1
      var y = Math.max(-20, Math.min(20, -p * 20));
      el.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0) scale(1.08)';
    });
  }
  parallaxTick();
  window.addEventListener('resize', parallaxTick);

  /* ---------------- Ambient hero background (bg-motion) — pauses off-screen / hidden tab ---------------- */
  var blobs = $$('.blob');
  if (blobs.length && blobs[0].animate) {
    var anims = [];
    var startBlobs = function () {
      if (reduced() || mobile() || anims.length) return;
      blobs.forEach(function (b, i) {
        anims.push(b.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + (i ? -24 : 24) + 'px,' + (i ? -16 : 16) + 'px) scale(1.04)' }], { duration: 10000, iterations: Infinity, direction: 'alternate', easing: 'ease-in-out' }));
      });
    };
    startBlobs();
    var setPlay = function (on) { anims.forEach(function (a) { on ? a.play() : a.pause(); }); };
    if ('IntersectionObserver' in window && hero) new IntersectionObserver(function (en) { setPlay(en[0].isIntersecting && !document.hidden); }).observe(hero);
    document.addEventListener('visibilitychange', function () { setPlay(!document.hidden); });
  }

  /* ---------------- Section background cross-fade (section-transition) ---------------- */
  if (!mobile() && !reduced() && 'IntersectionObserver' in window) {
    var secs = $$('main > section, main > div.section');
    secs.forEach(function (s, i) {
      if (!i) return;
      if (s.hasAttribute('hidden') || secs[i - 1].hasAttribute('hidden')) return;
      var own = getComputedStyle(s).backgroundColor, prev = getComputedStyle(secs[i - 1]).backgroundColor;
      if (own === prev || own === 'rgba(0, 0, 0, 0)' || prev === 'rgba(0, 0, 0, 0)' || s.classList.contains('cta-band') || secs[i - 1].classList.contains('cta-band') || s.classList.contains('hero') || secs[i - 1].classList.contains('hero')) return;
      var r = s.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.6) return; // already passed
      s.style.backgroundColor = prev; s.classList.add('section-bg-fade');
      var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { s.style.backgroundColor = own; io.disconnect(); } }, { rootMargin: '0px 0px -40% 0px' });
      io.observe(s);
    });
  }

  /* ---------------- Accordion (accordion, card-icon) ---------------- */
  $$('.acc-item').forEach(function (item) {
    var q = $('.acc-q', item), a = $('.acc-a', item);
    if (item.classList.contains('is-open')) a.style.height = 'auto';
    q.addEventListener('click', function () {
      var open = !item.classList.contains('is-open');
      item.classList.toggle('is-open', open); q.setAttribute('aria-expanded', String(open)); setOpen(a, open);
    });
  });

  /* ---------------- Tabs (tabs) ---------------- */
  $$('[data-tabs]').forEach(function (wrap) {
    var list = $('.tabs', wrap) || wrap, tabs = $$('.tab', list), ind = $('.tab-ind', list);
    function place(t) { if (!ind) return; ind.style.left = t.offsetLeft + 'px'; ind.style.width = t.offsetWidth + 'px'; }
    function select(t, focus) {
      tabs.forEach(function (x) { var on = x === t; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; var p = x.getAttribute('aria-controls'); if (p && document.getElementById(p)) document.getElementById(p).hidden = !on; });
      place(t); if (focus) t.focus();
      if (t.scrollIntoView && mobile()) t.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced() ? 'auto' : 'smooth' });
      var fn = wrap.getAttribute('data-tabs');
      if (fn === 'filter') filterGroup(wrap.getAttribute('data-target'), t.getAttribute('data-filter'));
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight') { e.preventDefault(); select(tabs[(i + 1) % tabs.length], true); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); select(tabs[(i - 1 + tabs.length) % tabs.length], true); }
      });
    });
    var cur = tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0];
    requestAnimationFrame(function () { place(cur); });
    window.addEventListener('resize', function () { place($('.tab[aria-selected="true"]', list)); });
    if (document.fonts) document.fonts.ready.then(function () { place($('.tab[aria-selected="true"]', list)); });
  });

  /* ---------------- Card filtering with FLIP (card-transition) ---------------- */
  function filterGroup(sel, tag, query) {
    var grid = document.querySelector(sel); if (!grid) return;
    var cards = $$('[data-tags]', grid);
    var first = new Map(); cards.forEach(function (c) { first.set(c, c.getBoundingClientRect()); });
    var q = (query || '').trim().toLowerCase();
    var shown = 0;
    cards.forEach(function (c) {
      var okTag = !tag || tag === 'all' || (' ' + c.getAttribute('data-tags') + ' ').indexOf(' ' + tag + ' ') > -1;
      var okQ = !q || c.textContent.toLowerCase().indexOf(q) > -1;
      var show = okTag && okQ; if (show) shown++;
      if (!show && !c.hidden) { if (reduced()) { c.hidden = true; } else { c.classList.add('is-hiding'); setTimeout(function () { c.hidden = true; c.classList.remove('is-hiding'); }, 150); } }
      else if (show && c.hidden) { c.hidden = false; c.style.opacity = '0'; requestAnimationFrame(function () { c.style.transition = 'opacity 240ms cubic-bezier(0.2,0,0,1)'; c.style.opacity = '1'; }); }
    });
    var empty = grid.parentElement.querySelector('.empty-state'); if (empty) empty.hidden = shown !== 0;
    if (reduced() || cards.length > 12) return;
    setTimeout(function () {
      cards.forEach(function (c) {
        if (c.hidden) return; var f = first.get(c), l = c.getBoundingClientRect();
        if (!f || !f.width) return; var dx = f.left - l.left, dy = f.top - l.top; if (!dx && !dy) return;
        c.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'none' }], { duration: 240, easing: 'cubic-bezier(0.2,0,0,1)' });
      });
    }, 160);
  }
  $$('[data-chip-filter]').forEach(function (bar) {
    var target = bar.getAttribute('data-chip-filter');
    var search = document.querySelector(bar.getAttribute('data-search') || '#none');
    var active = 'all';
    $$('button.chip', bar).forEach(function (b) {
      b.addEventListener('click', function () { $$('button.chip', bar).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); active = b.getAttribute('data-filter'); filterGroup(target, active, search ? search.value : ''); });
    });
    if (search) search.addEventListener('input', function () { filterGroup(target, active, search.value); });
  });
  $$('[data-filter-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var target = f.getAttribute('data-filter-form'), sel = $('select[name="topic"], select[name="cat"]', f), loc = $('select[name="loc"]', f), q = $('input[type="search"]', f);
      var tag = (loc && loc.value !== 'all') ? loc.value : (sel ? sel.value : 'all');
      filterGroup(target, tag, q ? q.value : '');
      toast('Filters applied.', 'filter');
    });
  });

  /* ---------------- Gallery carousel + lightbox (modal) ---------------- */
  $$('.carousel').forEach(function (c) {
    var track = $('.car-track', c), dots = $$('.car-dots span', c);
    function update() { var max = track.scrollWidth - track.clientWidth; var p = max ? track.scrollLeft / max : 0; var idx = Math.round(p * (dots.length - 1)); dots.forEach(function (d, i) { d.classList.toggle('on', i === idx); }); }
    $('.car-prev', c).addEventListener('click', function () { track.scrollBy({ left: -track.clientWidth * 0.8, behavior: reduced() ? 'auto' : 'smooth' }); });
    $('.car-next', c).addEventListener('click', function () { track.scrollBy({ left: track.clientWidth * 0.8, behavior: reduced() ? 'auto' : 'smooth' }); });
    track.addEventListener('scroll', function () { requestAnimationFrame(update); }, { passive: true });
    update();
  });
  function openModal(dlg) {
    if (!dlg.showModal) { dlg.setAttribute('open', ''); return; }
    dlg.classList.remove('closing'); dlg.showModal();
    requestAnimationFrame(function () { dlg.classList.add('show'); });
  }
  function closeModal(dlg) {
    dlg.classList.remove('show'); dlg.classList.add('closing');
    setTimeout(function () { dlg.classList.remove('closing'); if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }, reduced() ? 10 : 150);
  }
  $$('dialog.modal').forEach(function (d) {
    d.addEventListener('cancel', function (e) { e.preventDefault(); closeModal(d); });
    d.addEventListener('click', function (e) { if (e.target === d) closeModal(d); });
    $$('[data-close]', d).forEach(function (b) { b.addEventListener('click', function () { closeModal(d); }); });
  });
  var lb = $('#lightbox');
  if (lb) $$('[data-lightbox]').forEach(function (b) {
    b.addEventListener('click', function () { var im = $('img', b); $('img', lb).src = im.src; $('img', lb).alt = im.alt; $('figcaption', lb).textContent = im.alt; openModal(lb); });
  });

  /* ---------------- Guide reader (modal) ---------------- */
  var gm = $('#guide-modal');
  if (gm) $$('[data-guide]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      var tpl = document.getElementById('guide-' + b.getAttribute('data-guide')); if (!tpl) return;
      $('.guide-content', gm).innerHTML = tpl.innerHTML; openModal(gm);
    });
  });
  $$('[data-print]').forEach(function (b) { b.addEventListener('click', function (e) { e.preventDefault(); window.print(); }); });

  /* ---------------- Search palette (palette) ---------------- */
  var pal = $('#palette');
  if (pal) {
    var input = $('input', pal), res = $('.pal-results', pal), data = window.OBAA_SEARCH || [], sel = 0;
    function render() {
      var q = input.value.trim().toLowerCase();
      var hits = data.filter(function (d) { return !q || (d.t + ' ' + d.k).toLowerCase().indexOf(q) > -1; }).slice(0, 10);
      sel = 0;
      res.innerHTML = hits.length ? hits.map(function (h, i) { return '<li><a href="' + h.u + '"' + (i === 0 ? ' class="sel"' : '') + '><svg class="i" aria-hidden="true"><use href="#i-arrow-right"></use></svg><span>' + h.t + '<small>' + h.d + '</small></span></a></li>'; }).join('') : '<li class="pal-empty">No page matches “' + input.value.replace(/[<>&"]/g, '') + '”. Try “scam”, “apply” or “guides”.</li>';
    }
    function openPal() { input.value = ''; render(); openModal(pal); setTimeout(function () { input.focus(); }, 30); }
    $$('[data-open-search]').forEach(function (b) { b.addEventListener('click', openPal); });
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPal(); }
    });
    input.addEventListener('input', render);
    input.addEventListener('keydown', function (e) {
      var links = $$('a', res); if (!links.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); links[sel].classList.remove('sel'); sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length; links[sel].classList.add('sel'); links[sel].scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter') { e.preventDefault(); links[sel].click(); }
    });
  }

  /* ---------------- Timeline (timeline) ---------------- */
  $$('.timeline, .journey').forEach(function (tl) {
    if (tl.classList.contains('timeline')) {
      var today = new Date(), cur = null;
      $$('li[data-date]', tl).forEach(function (li) { if (new Date(li.getAttribute('data-date')) <= today) cur = li; });
      if (cur) cur.classList.add('current');
    }
    if (reduced() || !('IntersectionObserver' in window)) return;
    tl.classList.add('pre');
    var dots = $$('.dot, .jdot', tl);
    dots.forEach(function (d, i) { d.style.transitionDelay = (i * 80 + 120) + 'ms'; });
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { tl.classList.remove('pre'); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(tl);
  });

  /* ---------------- Map (map-entry, map-markers, map-highlight, map-switch) ---------------- */
  $$('.map-card').forEach(function (card) {
    var pins = $$('.pin', card), info = $('.map-info', card);
    var rows = $$('[data-loc]', card.closest('section') || document);
    if (!reduced() && 'IntersectionObserver' in window) {
      card.classList.add('pre');
      var io = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; io.disconnect();
        card.classList.remove('pre');
        pins.forEach(function (p, i) { p.classList.add('drop'); p.style.transitionDelay = (400 + i * 60) + 'ms'; setTimeout(function () { p.style.transitionDelay = ''; p.classList.remove('drop'); p.classList.add('arrived'); }, 800 + i * 60); });
      }, { threshold: 0.3 });
      io.observe(card);
    } else pins.forEach(function (p) { p.classList.add('arrived'); });
    function activate(key) {
      card.classList.toggle('has-active', !!key);
      pins.forEach(function (p) { p.classList.toggle('is-active', !!key && (p.getAttribute('data-loc') === key || (p.getAttribute('data-locs') || '').split(' ').indexOf(key) > -1)); });
      rows.forEach(function (r) { r.classList.toggle('is-active', r.getAttribute('data-loc') === key); r.setAttribute('aria-pressed', String(r.getAttribute('data-loc') === key)); });
      if (info && key) {
        var src = rows.filter(function (r) { return r.getAttribute('data-loc') === key; })[0];
        if (!src) return;
        info.classList.add('swap');
        setTimeout(function () { $('strong', info).textContent = src.getAttribute('data-title'); $('span', info).textContent = src.getAttribute('data-detail'); info.classList.remove('swap'); }, reduced() ? 0 : 150);
      }
    }
    rows.forEach(function (r, i) {
      if (r.tagName === 'BUTTON') {
        r.addEventListener('click', function () { activate(r.getAttribute('data-loc')); });
        r.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); var n = rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length]; n.focus(); activate(n.getAttribute('data-loc')); } });
      }
      r.addEventListener('mouseenter', function () { if (hoverable) activate(r.getAttribute('data-loc')); });
    });
    pins.forEach(function (p) { p.addEventListener('click', function () { var k = p.getAttribute('data-loc'); activate(k); toast((p.getAttribute('aria-label') || 'Ghana') + ': ' + (p.getAttribute('data-detail') || 'In person and online.'), 'map-pin'); }); });
  });

  /* ---------------- Report-a-scam step checklist (live-site feature) ---------------- */
  $$('[data-done]').forEach(function (cb) {
    cb.addEventListener('change', function () {
      cb.closest('.step').classList.toggle('is-done', cb.checked);
      var all = $$('[data-done]'), n = all.filter(function (x) { return x.checked; }).length;
      if (n === all.length) toast('All four steps done. Now report it to the authorities below.', 'shield-check');
    });
  });

  /* ---------------- Forms (field, success) — front end only, nothing is sent ---------------- */
  var SECRET = /(pass(word)?|pin|otp|one[- ]?time|verification code|security code|cvv|cvc)\b[^\n]{0,24}?\b[\w@#$%^&*!]{4,}|\b(?:\d[ -]?){13,19}\b/i;
  function fieldError(field, msg) {
    var wrap = field.closest('.field, .check-field'); if (!wrap) return;
    var err = $('.err', wrap);
    if (msg) { wrap.classList.add('has-error'); field.setAttribute('aria-invalid', 'true'); if (err) $('span', err).textContent = msg; }
    else { wrap.classList.remove('has-error'); field.removeAttribute('aria-invalid'); }
  }
  function validateField(f) {
    var v = (f.type === 'checkbox') ? f.checked : f.value.trim();
    var label = f.getAttribute('data-label') || 'This field';
    if (f.required && !v) return fieldError(f, f.type === 'checkbox' ? (f.getAttribute('data-msg') || 'Please tick this box to continue.') : label + ' is required.'), false;
    if (v && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return fieldError(f, 'Enter an email address like name@example.com.'), false;
    if (v && f.getAttribute('data-kind') === 'contact' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) && !/^\+?[\d\s()-]{9,16}$/.test(v)) return fieldError(f, 'Enter an email address or a phone number.'), false;
    if (v && f.getAttribute('data-kind') === 'phone' && !/^(\+?233|0)?[\s-]?\d{2}[\s-]?\d{3}[\s-]?\d{4}$/.test(v.replace(/\s+/g, ' '))) return fieldError(f, 'Enter a Ghana phone number, e.g. 024 123 4567.'), false;
    if (v && typeof v === 'string' && f.tagName === 'TEXTAREA' && SECRET.test(v)) return fieldError(f, 'This looks like a password, PIN, code or card number. Please remove it: we never need these.'), false;
    if (v && typeof v === 'string' && f.type === 'text' && /\b(?:\d[ -]?){13,19}\b/.test(v)) return fieldError(f, 'Please remove card or account numbers.'), false;
    fieldError(f, null); return true;
  }
  function showSuccess(form) {
    var s = form.parentElement.querySelector('.success');
    form.classList.add('is-hidden');
    if (s) { s.classList.add('show'); s.setAttribute('tabindex', '-1'); requestAnimationFrame(function () { requestAnimationFrame(function () { s.classList.add('animate'); }); }); s.focus({ preventScroll: true }); s.scrollIntoView({ block: 'center', behavior: reduced() ? 'auto' : 'smooth' }); }
  }
  $$('form[data-validate]').forEach(function (form) {
    var fields = $$('input, select, textarea', form).filter(function (f) { return f.type !== 'submit' && f.type !== 'hidden'; });
    fields.forEach(function (f) {
      f.addEventListener('blur', function () { if (f.value || f.closest('.has-error')) validateField(f); });
      f.addEventListener('input', function () { if (f.closest('.has-error')) validateField(f); });
      f.addEventListener('change', function () { if (f.type === 'checkbox' || f.tagName === 'SELECT') validateField(f); });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.hasAttribute('data-stepper')) return;
      var scope = fields;
      var bad = scope.filter(function (f) { return !validateField(f); });
      var sum = $('.err-summary', form);
      if (bad.length) {
        if (sum) { sum.classList.remove('show'); void sum.offsetWidth; $('span', sum).textContent = bad.length === 1 ? 'Please fix 1 field below.' : 'Please fix ' + bad.length + ' fields below.'; sum.classList.add('show'); }
        bad[0].focus();
        return;
      }
      if (sum) sum.classList.remove('show');
      var kind = form.getAttribute('data-validate');
      if (kind === 'newsletter') { form.reset(); toast('Thank you. In the live site you would get a confirmation email. (Prototype: nothing was sent.)', 'mail'); return; }
      showSuccess(form);
      toast('Prototype: your answers were checked but not sent anywhere.', 'check');
    });
  });

  /* ---------------- Application stepper (progress, step-transition) ---------------- */
  var app = $('form[data-stepper]');
  if (app) {
    var steps = $$('.app-step', app), segs = $$('.seg', app), labels = $$('.step-labels span', app), count = $('.step-count', app), idx = 0;
    var titles = ['About you', 'Background', 'Community & time', 'Check & send'];
    var KEY = 'occ-proto-application';
    function go(n, dir) {
      steps[idx].classList.remove('active', 'enter-fwd', 'enter-back');
      idx = n;
      var s = steps[idx]; s.classList.add('active'); s.classList.add(dir < 0 ? 'enter-back' : 'enter-fwd');
      segs.forEach(function (g, i) { g.classList.toggle('done', i <= idx); });
      labels.forEach(function (l, i) { l.classList.toggle('cur', i === idx); });
      count.style.opacity = '0';
      setTimeout(function () { count.textContent = 'Step ' + (idx + 1) + ' of 4 · ' + titles[idx]; count.style.opacity = '1'; }, reduced() ? 0 : 150);
      if (idx === 3) buildReview();
      var h = $('h3', s); if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      if (mobile()) app.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    }
    function stepValid() { var bad = $$('input, select, textarea', steps[idx]).filter(function (f) { return !validateField(f); }); if (bad.length) bad[0].focus(); return !bad.length; }
    function buildReview() {
      var dl = $('.review', app); dl.innerHTML = '';
      $$('[data-review]', app).forEach(function (f) {
        var val = f.tagName === 'SELECT' ? (f.value ? f.options[f.selectedIndex].text : '') : f.value.trim();
        var row = document.createElement('div'); row.innerHTML = '<dt></dt><dd></dd>';
        row.firstChild.textContent = f.getAttribute('data-review'); row.lastChild.textContent = val || '—'; dl.appendChild(row);
      });
    }
    $$('[data-next]', app).forEach(function (b) { b.addEventListener('click', function () { if (stepValid()) go(idx + 1, 1); }); });
    $$('[data-back]', app).forEach(function (b) { b.addEventListener('click', function () { go(idx - 1, -1); }); });
    app.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!stepValid()) return;
      try { sessionStorage.removeItem(KEY); } catch (err) {}
      showSuccess(app);
      toast('Prototype: application checked but not sent.', 'check');
    });
    var saveBtn = $('[data-save]', app);
    if (saveBtn) saveBtn.addEventListener('click', function () {
      var data = {}; $$('input, select, textarea', app).forEach(function (f) { if (f.name && f.type !== 'checkbox') data[f.name] = f.value; });
      try { sessionStorage.setItem(KEY, JSON.stringify(data)); toast('Saved in this browser tab only. Closing the tab clears it.', 'check'); } catch (err) { toast('Could not save on this device.', 'info'); }
    });
    var clearBtn = $('[data-clear]', app);
    if (clearBtn) clearBtn.addEventListener('click', function () { try { sessionStorage.removeItem(KEY); } catch (err) {} app.reset(); toast('Saved answers cleared.', 'check'); });
    try { var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); if (saved) { Object.keys(saved).forEach(function (k) { var f = app.elements[k]; if (f && f.type !== 'checkbox') f.value = saved[k]; }); toast('We restored the answers you saved in this tab.', 'info'); } } catch (err) {}
  }

  /* ---------------- Eligibility checklist (eligibility) ---------------- */
  var elig = $('.elig-check');
  if (elig) {
    var boxes = $$('input[type="checkbox"]', elig), startBtn = $('#start-app'), out = $('.elig-result');
    function upd() {
      var all = boxes.every(function (b) { return b.checked; });
      var was = startBtn.getAttribute('aria-disabled') !== 'true';
      if (all) { startBtn.removeAttribute('aria-disabled'); startBtn.removeAttribute('data-soon'); if (!was) { startBtn.classList.remove('unlocked'); void startBtn.offsetWidth; startBtn.classList.add('unlocked'); } }
      else { startBtn.setAttribute('aria-disabled', 'true'); startBtn.setAttribute('data-soon', 'Tick every item first, or apply anyway and we will check with you.'); }
      out.textContent = all ? 'You meet every requirement. Start your application below.' : (boxes.filter(function (b) { return b.checked; }).length + ' of ' + boxes.length + ' ticked.');
    }
    boxes.forEach(function (b) { b.addEventListener('change', upd); });
    upd();
  }

  /* ---------------- Footer reveal ---------------- */
  var footer = $('.footer');
  if (footer && !reduced() && 'IntersectionObserver' in window) {
    footer.classList.add('pre');
    $$('.f-grid > *', footer).forEach(function (c, i) { c.style.transitionDelay = (i * 60) + 'ms'; });
    var fio = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { footer.classList.remove('pre'); fio.disconnect(); } }, { threshold: 0.12 });
    fio.observe(footer);
  }

  /* ---------------- Copy email buttons ---------------- */
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var txt = b.getAttribute('data-copy');
      if (navigator.clipboard) navigator.clipboard.writeText(txt).then(function () { toast('Copied ' + txt, 'check'); }, function () { toast(txt, 'mail'); });
      else toast(txt, 'mail');
    });
  });
})();

/* marquee + marquee-pause: CSS keyframe loop; hover/focus pause in CSS; button toggles .paused. */
(function () {
  document.querySelectorAll('[data-marquee-toggle]').forEach(function (b) {
    var m = b.closest('section').querySelector('[data-marquee]');
    if (!m) return;
    var icons = b.querySelectorAll('svg');
    b.addEventListener('click', function () {
      var p = m.classList.toggle('paused');
      b.setAttribute('aria-pressed', p ? 'true' : 'false');
      b.querySelector('span').textContent = p ? 'Play photos' : 'Pause photos';
      if (icons.length > 1) { icons[0].hidden = p; icons[1].hidden = !p; }
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { m.classList.toggle('offscreen', !e.isIntersecting); }); }).observe(m);
    }
  });
})();
