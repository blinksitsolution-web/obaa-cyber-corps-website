/* Applies localStorage overrides on the home page. With no saved demo data, the HTML stands. */
(function () {
  'use strict';
  var CMS = window.OBAA_CMS;
  if (!CMS) return;
  var data;
  try { data = CMS.load(); } catch (e) { return; }
  if (!data) return;

  function safeAsset(src) {
    if (typeof src !== 'string') return '';
    if (src.indexOf('..') !== -1) return '';
    if (!/^assets\/[a-z0-9_./-]+$/i.test(src)) return '';
    return src;
  }
  function safeHref(href, fallback) {
    if (typeof href !== 'string' || href.indexOf('..') !== -1) return fallback;
    if (!/^[a-z0-9./#_-]+$/i.test(href)) return fallback;
    return href;
  }
  function field(name) { return document.querySelector('[data-field="' + name + '"]'); }
  function text(name, value) {
    var el = field(name);
    if (el && typeof value === 'string') el.textContent = value;
  }

  try {
    var hero = data.hero || {};
    text('hero.pill', hero.pill);
    text('hero.line1', hero.line1);
    text('hero.line2', hero.line2);
    text('hero.line3', hero.line3);
    text('hero.line4', hero.line4);
    text('hero.lead', hero.lead);
    text('hero.note', hero.note);
    var primary = document.querySelector('[data-cta="primary"]');
    if (primary) {
      if (hero.primaryLabel && primary.querySelector('span')) primary.querySelector('span').textContent = hero.primaryLabel;
      if (hero.primaryHref) primary.setAttribute('href', safeHref(hero.primaryHref, 'join-the-corps.html'));
    }
    var secondary = document.querySelector('[data-cta="secondary"]');
    if (secondary) {
      if (hero.secondaryLabel && secondary.querySelector('span')) secondary.querySelector('span').textContent = hero.secondaryLabel;
      if (hero.secondaryHref) secondary.setAttribute('href', safeHref(hero.secondaryHref, 'free-safety-guides.html'));
    }
    var img = document.querySelector('.hero-media img');
    var src = safeAsset(hero.image);
    if (img && src) {
      img.src = src;
      if (typeof hero.imageAlt === 'string') img.alt = hero.imageAlt;
    }

    var main = document.getElementById('main');
    (data.sections || []).forEach(function (section) {
      if (!section || !section.id || !main) return;
      var el = main.querySelector('[data-section="' + section.id + '"]');
      if (!el) return;
      el.hidden = section.visible === false;
      main.appendChild(el);
    });

    var prog = (data.programmes || []).filter(function (item) { return item && item.visible !== false; })[0];
    var heading = field('programme.heading');
    if (prog && heading) {
      heading.textContent = '';
      heading.appendChild(document.createTextNode((prog.ctaBefore || 'Join the Corps') + ' — '));
      var em = document.createElement('em');
      em.textContent = prog.ctaEm || 'Apply Now';
      heading.appendChild(em);
      text('programme.body', prog.ctaBody || '');
      var apply = document.querySelector('[data-cta="apply"]');
      if (apply) {
        if (prog.button && apply.querySelector('span')) apply.querySelector('span').textContent = prog.button;
        if (prog.href) apply.setAttribute('href', safeHref(prog.href, 'join-the-corps.html'));
      }
    }

    function setChip(chip, label) {
      var svg = chip.querySelector('svg');
      chip.textContent = '';
      if (svg) chip.appendChild(svg);
      chip.appendChild(document.createTextNode(label));
    }
    function sync(selector, items, paint) {
      var box = document.querySelector(selector);
      if (!box) return;
      if (!box._tpl && box.children[0]) box._tpl = box.children[0].cloneNode(true);
      var visible = (items || []).filter(function (item) { return item && item.visible !== false; });
      if (!visible.length) {
        box.textContent = '';
        var empty = document.createElement('p');
        empty.className = 'empty-state';
        empty.textContent = 'Nothing in this block is set to show.';
        box.appendChild(empty);
        return;
      }
      box.textContent = '';
      visible.forEach(function (item) {
        var node = box._tpl ? box._tpl.cloneNode(true) : document.createElement('div');
        paint(node, item);
        box.appendChild(node);
      });
    }
    function badge(parent, on) {
      var existing = parent.querySelector(':scope > .badge');
      if (!on) { if (existing) existing.remove(); return; }
      if (existing) return;
      var mark = document.createElement('span');
      mark.className = 'badge';
      mark.textContent = 'Placeholder';
      parent.appendChild(mark);
    }

    sync('[data-list="events"]', data.events, function (node, item) {
      var image = node.querySelector('img');
      var asset = safeAsset(item.image);
      if (image && asset) {
        image.src = asset;
        image.alt = item.alt || '';
      }
      var labels = [item.place, item.when].filter(function (label) { return !!label; });
      var chips = node.querySelectorAll('.chip');
      labels.forEach(function (label, i) {
        var chip = chips[i] || (chips[0] && chips[0].cloneNode(true));
        if (!chip) return;
        if (!chips[i] && chips[0]) chips[0].parentNode.appendChild(chip);
        setChip(chip, label);
        chip.hidden = false;
      });
      node.querySelectorAll('.chip').forEach(function (chip, i) { if (i >= labels.length) chip.hidden = true; });
      var title = node.querySelector('h3');
      var summary = node.querySelector('.body p, p');
      if (title) title.textContent = item.title || '';
      if (summary) summary.textContent = item.summary || '';
      var body = node.querySelector('.body') || node;
      badge(body, !!item.placeholder);
    });

    sync('[data-list="guides"]', data.guides, function (node, item) {
      var title = node.querySelector('h3');
      var summary = node.querySelector('p');
      if (title) title.textContent = item.title || '';
      if (summary) summary.textContent = item.summary || '';
      if (node.tagName === 'A' && item.href) node.setAttribute('href', safeHref(item.href, 'free-safety-guides.html'));
      badge(node, !!item.placeholder);
    });

    var faqBox = document.querySelector('[data-list="faqs"]');
    if (faqBox && Array.isArray(data.faqs)) {
      faqBox.textContent = '';
      data.faqs.filter(function (item) { return item && item.visible !== false; }).forEach(function (item) {
        var wrap = document.createElement('div');
        wrap.className = 'acc-item';
        var h3 = document.createElement('h3');
        h3.style.margin = '0';
        h3.style.fontSize = 'inherit';
        var button = document.createElement('button');
        button.className = 'acc-q';
        button.type = 'button';
        button.setAttribute('aria-expanded', 'false');
        var span = document.createElement('span');
        span.textContent = item.q || '';
        var icon = document.createElement('span');
        icon.className = 'acc-icon';
        icon.innerHTML = '<svg class="i i-chevron-down i-sm" aria-hidden="true" focusable="false"><use href="#i-chevron-down"></use></svg>';
        button.appendChild(span);
        button.appendChild(icon);
        h3.appendChild(button);
        var answer = document.createElement('div');
        answer.className = 'acc-a';
        answer.setAttribute('role', 'region');
        var inner = document.createElement('div');
        inner.textContent = item.a || '';
        answer.appendChild(inner);
        wrap.appendChild(h3);
        wrap.appendChild(answer);
        faqBox.appendChild(wrap);
      });
      if (!faqBox.children.length) {
        var emptyFaq = document.createElement('p');
        emptyFaq.className = 'empty-state';
        emptyFaq.textContent = 'No questions are set to show.';
        faqBox.appendChild(emptyFaq);
      }
    }

    var partnerBox = document.querySelector('[data-list="partners"]');
    if (partnerBox && Array.isArray(data.partners)) {
      partnerBox.textContent = '';
      data.partners.filter(function (item) { return item && item.visible !== false; }).forEach(function (item) {
        var slot = document.createElement('div');
        slot.className = 'logo-slot';
        var strong = document.createElement('strong');
        strong.textContent = item.label || 'Logo needed';
        var note = document.createElement('span');
        note.textContent = 'Placeholder — not a confirmed partner';
        slot.appendChild(strong);
        slot.appendChild(note);
        partnerBox.appendChild(slot);
      });
    }

    var settings = data.settings || {};
    if (settings.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.email)) {
      document.querySelectorAll('[data-field="settings.email"]').forEach(function (link) {
        link.textContent = settings.email;
        link.href = 'mailto:' + settings.email;
      });
    }
    text('settings.hours', settings.hours);
    var socials = settings.socials || {};
    Object.keys(socials).forEach(function (key) {
      var href = socials[key];
      if (typeof href !== 'string' || !/^https:\/\//i.test(href)) return;
      document.querySelectorAll('[data-social="' + key + '"]').forEach(function (link) { link.href = href; });
    });

    var ribbon = document.querySelector('.prototype-ribbon');
    if (ribbon && !document.querySelector('.cms-ribbon')) {
      var note = document.createElement('div');
      note.className = 'prototype-ribbon cms-ribbon';
      note.textContent = 'Showing edits saved in this browser. Reset them from the admin demo.';
      ribbon.insertAdjacentElement('afterend', note);
    }
  } catch (err) {
    if (window.console && console.error) console.error(err);
  }
})();
