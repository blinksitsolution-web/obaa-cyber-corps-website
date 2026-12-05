/* Demo admin. Sign-in accepts anything and stores no password.
   Content edits stay in localStorage under obaa-cms-v1. */
(function () {
  'use strict';
  var CMS = window.OBAA_CMS;
  if (!CMS) return;
  var page = document.body.getAttribute('data-page') || 'signin';

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (key) {
      if (key === 'class') node.className = attrs[key];
      else if (key === 'text') node.textContent = attrs[key];
      else if (key === 'html') node.innerHTML = attrs[key];
      else if (attrs[key] === false || attrs[key] == null) return;
      else node.setAttribute(key, attrs[key]);
    });
    (children || []).forEach(function (child) {
      if (child == null) return;
      node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
    });
    return node;
  }
  function icon(path) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '"/></svg>';
  }
  var ICONS = {
    house: 'M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z',
    image: 'M4 5h16v14H4zM4 15l4-4 3 3 3-4 6 6',
    list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
    book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 0-3 3zM5 4v16',
    calendar: 'M5 5h14v15H5zM5 9h14M8 3v4M16 3v4',
    guide: 'M6 4h9l3 3v13H6zM15 4v4h4',
    help: 'M12 18h.01M9.5 9a2.5 2.5 0 1 1 3.2 2.4c-.8.3-1.2.8-1.2 1.6V14',
    users: 'M16 20v-1.5A3.5 3.5 0 0 0 12.5 15h-5A3.5 3.5 0 0 0 4 18.5V20M10 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6M19 20v-1.2A3 3 0 0 0 17 16',
    inbox: 'M3 13l2-8h14l2 8v5H3zM3 13h5l1 2h6l1-2h5',
    mail: 'M4 6h16v12H4zM4 7l8 6 8-6',
    settings: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 12h2M18 12h2M12 4v2M12 18v2',
    shield: 'M12 3l7 3v6c0 4.5-3 7-7 9-4-2-7-4.5-7-9V6z',
    search: 'M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16M21 21l-4.3-4.3'
  };
  function toast(message) {
    var old = document.querySelector('.toast');
    if (old) old.remove();
    var node = el('div', { class: 'toast', role: 'status' }, [message]);
    document.body.appendChild(node);
    setTimeout(function () { if (node.parentNode) node.remove(); }, 4000);
  }
  function session() {
    try { return JSON.parse(sessionStorage.getItem(CMS.SESSION) || 'null'); }
    catch (e) { return null; }
  }
  function uid(prefix) { return prefix + '-' + Date.now().toString(36) + Math.floor(Math.random() * 1000).toString(36); }
  function themeName() { return document.body.getAttribute('data-theme') || 'light'; }
  function initials(name) {
    var parts = String(name || '').trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return 'DU';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
  }
  function readActivity() {
    try { return JSON.parse(localStorage.getItem('obaa-cms-activity') || '[]') || []; }
    catch (e) { return []; }
  }
  function logActivity(message) {
    var list = readActivity();
    list.unshift({ t: Date.now(), page: page, message: message });
    try { localStorage.setItem('obaa-cms-activity', JSON.stringify(list.slice(0, 8))); } catch (e) {}
  }
  function themeFile() {
    var file = (location.pathname.split('/').pop() || 'index.html').split('?')[0];
    return file.indexOf('.') === -1 ? 'index.html' : file;
  }
  function switcher() {
    var file = themeFile();
    var current = themeName();
    var box = el('nav', { class: 'switcher', 'aria-label': 'Switch design' });
    [['../admin/' + file, 'Light', 'light'], ['../admin-glass/' + file, 'Glass', 'glass'], ['../admin-dark/' + file, 'Dark', 'dark']].forEach(function (item) {
      var link = el('a', { href: item[0], text: item[1] });
      if (item[2] === current) link.setAttribute('aria-current', 'true');
      box.appendChild(link);
    });
    box.appendChild(el('a', { class: 'switch-compare', href: '../compare.html', text: 'Compare' }));
    return box;
  }
  document.body.classList.add('theme-' + themeName());

  var NAV = [
    { group: 'Content', items: [
      ['dashboard.html', 'dashboard', 'Overview', 'house'],
      ['hero.html', 'hero', 'Hero', 'image'],
      ['sections.html', 'sections', 'Sections', 'list'],
      ['programmes.html', 'programmes', 'Programmes', 'book'],
      ['outreach.html', 'outreach', 'Outreach events', 'calendar'],
      ['guides.html', 'guides', 'Guides', 'guide'],
      ['faqs.html', 'faqs', 'FAQs', 'help'],
      ['partners.html', 'partners', 'Partners', 'users'],
      ['media.html', 'media', 'Media library', 'image']
    ]},
    { group: 'Inboxes', items: [
      ['scam-inbox.html', 'scam', 'Scam reports', 'shield'],
      ['messages.html', 'messages', 'Messages', 'mail'],
      ['volunteers.html', 'volunteers', 'Volunteers', 'users']
    ]},
    { group: 'System', items: [
      ['settings.html', 'settings', 'Site settings', 'settings'],
      ['users.html', 'users', 'Users and roles', 'users']
    ]}
  ];

  if (page === 'signin') { renderSignin(); return; }
  if (!session()) { location.replace('index.html'); return; }
  renderApp();

  function renderSignin() {
    var names = { light: 'v1 Light', glass: 'v2 Glass', dark: 'v3 Dark' };
    document.title = 'Sign in · Admin ' + (names[themeName()] || 'demo');
    var card = el('form', { class: 'signin-card', autocomplete: 'off', novalidate: 'novalidate' });
    card.appendChild(el('img', { src: '../assets/logos/obaa-cyber-corps-logo-mark-180.png', alt: '', width: '64', height: '64' }));
    card.appendChild(el('h1', { text: 'Admin demo' }));
    card.appendChild(el('p', { class: 'callout', text: 'Demo sign-in only. Any name and any password are accepted. The password is not stored, not checked, and not sent anywhere.' }));
    var name = el('input', { id: 'display-name', type: 'text', autocomplete: 'off', maxlength: '80' });
    var password = el('input', { id: 'demo-password', type: 'password', autocomplete: 'off' });
    card.appendChild(el('label', { for: 'display-name', text: 'Display name (optional)' }, [name]));
    card.appendChild(el('label', { for: 'demo-password', text: 'Password (ignored)' }, [password]));
    card.appendChild(el('button', { class: 'btn', type: 'submit', text: 'Enter demo' }));
    card.appendChild(el('p', { class: 'hint', text: 'Edits you make afterwards stay in this browser only. Reset them any time from the top bar.' }));
    card.appendChild(switcher());
    card.appendChild(el('a', { href: '../index.html', text: 'Back to the public site' }));
    card.addEventListener('submit', function (event) {
      event.preventDefault();
      var label = name.value.trim() || 'Demo user';
      password.value = '';
      sessionStorage.setItem(CMS.SESSION, JSON.stringify({ demo: true, label: label }));
      location.href = 'dashboard.html';
    });
    document.body.appendChild(el('main', { class: 'signin', id: 'content' }, [card]));
  }

  function renderApp() {
    var who = session();
    var shell = el('div', { class: 'shell' });
    var side = el('aside', { class: 'side', id: 'nav' });
    var brandRow = el('div', { class: 'brand-row' });
    brandRow.appendChild(el('a', { class: 'brand', href: 'dashboard.html' }, [
      el('img', { src: '../assets/logos/obaa-cyber-corps-logo-mark-180.png', alt: '', width: '36', height: '36' }),
      el('span', {}, ['Obaa admin', el('small', { text: 'Demo · not live' })])
    ]));
    var compactBtn = el('button', { class: 'icon-round compact-btn', type: 'button', 'aria-pressed': 'false', 'aria-label': 'Collapse sidebar' });
    compactBtn.innerHTML = icon('M15 6l-6 6 6 6');
    brandRow.appendChild(compactBtn);
    side.appendChild(brandRow);
    var searchWrap = el('label', { class: 'nav-search', for: 'nav-filter' });
    var search = el('input', { id: 'nav-filter', type: 'search', placeholder: 'Search pages', autocomplete: 'off' });
    searchWrap.appendChild(el('span', { class: 'sr-only', text: 'Filter admin pages' }));
    searchWrap.appendChild(search);
    searchWrap.insertAdjacentHTML('afterbegin', icon(ICONS.search));
    side.appendChild(searchWrap);
    var nav = el('nav', { 'aria-label': 'Admin' });
    NAV.forEach(function (group) {
      nav.appendChild(el('h2', { text: group.group }));
      group.items.forEach(function (item) {
        var link = el('a', { href: item[0], title: item[2] });
        link.insertAdjacentHTML('afterbegin', icon(ICONS[item[3]] || ICONS.list));
        link.appendChild(el('span', { class: 'label', text: item[2] }));
        if (item[1] === page) link.setAttribute('aria-current', 'page');
        nav.appendChild(link);
      });
    });
    search.addEventListener('input', function () {
      var q = search.value.trim().toLowerCase();
      nav.querySelectorAll('a').forEach(function (link) {
        var label = link.querySelector('.label').textContent.toLowerCase();
        link.hidden = !!q && label.indexOf(q) === -1;
      });
      nav.querySelectorAll('h2').forEach(function (heading) {
        var sib = heading.nextElementSibling;
        var any = false;
        while (sib && sib.tagName !== 'H2') {
          if (sib.tagName === 'A' && !sib.hidden) any = true;
          sib = sib.nextElementSibling;
        }
        heading.hidden = !!q && !any;
      });
    });
    side.appendChild(nav);
    var displayName = who && who.label ? who.label : 'Demo user';
    var userMenu = el('div', { class: 'user-menu' });
    userMenu.appendChild(el('span', { class: 'initials', 'aria-hidden': 'true', text: initials(displayName) }));
    userMenu.appendChild(el('div', { class: 'user-copy' }, [
      el('strong', { text: displayName }),
      el('span', { text: 'Demo session' })
    ]));
    var account = el('details', { class: 'account' });
    account.appendChild(el('summary', { 'aria-label': 'Account menu', text: 'Menu' }));
    var accountList = el('div', { class: 'account-list' });
    accountList.appendChild(el('a', { href: '../index.html', text: 'Preview site' }));
    accountList.appendChild(el('button', { type: 'button', id: 'reset-demo', text: 'Reset demo data' }));
    accountList.appendChild(el('button', { type: 'button', id: 'sign-out', text: 'Sign out' }));
    account.appendChild(accountList);
    userMenu.appendChild(account);
    side.appendChild(el('div', { class: 'side-foot' }, [userMenu]));
    var main = el('div', { class: 'main' });
    var top = el('header', { class: 'top' });
    var menu = el('button', { class: 'btn ghost menu-btn', type: 'button', id: 'open-nav', 'aria-expanded': 'false', 'aria-controls': 'nav', text: 'Menu' });
    var title = el('p', { class: 'crumb', id: 'page-title', text: 'Admin' });
    var spacer = el('div', { class: 'spacer' });
    spacer.appendChild(switcher());
    top.appendChild(menu);
    top.appendChild(title);
    top.appendChild(spacer);
    var bar = null;
    if (sessionStorage.getItem('obaa-demo-banner') !== 'off') {
      bar = el('div', { class: 'demo-bar' });
      bar.appendChild(el('p', { text: 'Demo only. Nothing you type is sent to a server. Inbox rows are sample placeholders.' }));
      var dismiss = el('button', { type: 'button', text: 'Dismiss' });
      dismiss.addEventListener('click', function () {
        sessionStorage.setItem('obaa-demo-banner', 'off');
        bar.remove();
      });
      bar.appendChild(dismiss);
    }
    var content = el('div', { class: 'content', id: 'content', tabindex: '-1' });
    main.appendChild(top);
    if (bar) main.appendChild(bar);
    main.appendChild(content);
    shell.appendChild(side);
    shell.appendChild(el('div', { class: 'scrim', id: 'scrim' }));
    shell.appendChild(main);
    document.body.appendChild(shell);

    function closeNav() { shell.classList.remove('nav-open'); menu.setAttribute('aria-expanded', 'false'); }
    menu.addEventListener('click', function () {
      var open = !shell.classList.contains('nav-open');
      shell.classList.toggle('nav-open', open);
      menu.setAttribute('aria-expanded', String(open));
    });
    document.getElementById('scrim').addEventListener('click', closeNav);
    document.getElementById('sign-out').addEventListener('click', function () {
      sessionStorage.removeItem(CMS.SESSION);
      location.href = 'index.html';
    });
    if (sessionStorage.getItem('obaa-admin-compact') === '1') {
      shell.classList.add('compact');
      compactBtn.setAttribute('aria-pressed', 'true');
      compactBtn.setAttribute('aria-label', 'Expand sidebar');
    }
    compactBtn.addEventListener('click', function () {
      var on = shell.classList.toggle('compact');
      compactBtn.setAttribute('aria-pressed', String(on));
      compactBtn.setAttribute('aria-label', on ? 'Expand sidebar' : 'Collapse sidebar');
      sessionStorage.setItem('obaa-admin-compact', on ? '1' : '0');
    });
    document.getElementById('reset-demo').addEventListener('click', function () {
      var dlg = document.getElementById('reset-dialog');
      if (!dlg) {
        dlg = el('dialog', { id: 'reset-dialog', class: 'modal' });
        dlg.appendChild(el('h2', { text: 'Reset demo data?' }));
        dlg.appendChild(el('p', { text: 'This clears landing-page edits stored in this browser. The published HTML shows again. Nothing is sent to a server.' }));
        var actions = el('div', { class: 'row' });
        var cancel = el('button', { class: 'btn ghost', type: 'button', text: 'Cancel' });
        var ok = el('button', { class: 'btn warn', type: 'button', text: 'Reset demo data' });
        cancel.addEventListener('click', function () { dlg.close(); });
        ok.addEventListener('click', function () {
          CMS.reset();
          try { localStorage.removeItem('obaa-cms-activity'); } catch (e) {}
          dlg.close();
          toast('Demo content reset. The landing page is back to the published HTML.');
          renderView();
        });
        actions.appendChild(cancel);
        actions.appendChild(ok);
        dlg.appendChild(actions);
        document.body.appendChild(dlg);
      }
      if (dlg.showModal) dlg.showModal();
      else {
        CMS.reset();
        toast('Demo content reset. The landing page is back to the published HTML.');
        renderView();
      }
    });

    function renderView() {
      var data = CMS.current();
      content.textContent = '';
      var views = {
        dashboard: viewDashboard,
        hero: viewHero,
        sections: viewSections,
        programmes: function () { viewRecords(data, 'programmes', programmeFields(), 'Programme', blankProgramme); },
        outreach: function () { viewRecords(data, 'events', eventFields(), 'Event', blankEvent); },
        guides: function () { viewRecords(data, 'guides', guideFields(), 'Guide', blankGuide); },
        faqs: function () { viewRecords(data, 'faqs', faqFields(), 'Question', blankFaq); },
        partners: viewPartners,
        media: viewMedia,
        scam: function () { viewInbox(data, 'scamReports', 'Scam reports', scamFields(), blankScam); },
        messages: function () { viewInbox(data, 'messages', 'Messages', messageFields(), blankMessage); },
        volunteers: function () { viewInbox(data, 'volunteers', 'Volunteer applications', volunteerFields(), blankVolunteer); },
        settings: viewSettings,
        users: viewUsers
      };
      var titles = {
        dashboard: 'Overview', hero: 'Hero', sections: 'Sections', programmes: 'Programmes',
        outreach: 'Outreach events', guides: 'Guides and resources', faqs: 'FAQs',
        partners: 'Partners and logos', media: 'Media library', scam: 'Report-a-scam inbox',
        messages: 'Messages', volunteers: 'Volunteers', settings: 'Site settings', users: 'Users and roles'
      };
      title.textContent = titles[page] || 'Admin';
      document.title = (titles[page] || 'Admin') + ' · Obaa admin demo';
      (views[page] || viewDashboard)(data);
    }
    renderView();

    function save(next, message) {
      CMS.save(next);
      logActivity(message || 'Saved');
      toast(message || 'Saved in this browser.');
    }
    function pageHead(heading, subtitle, primaryHref, primaryLabel) {
      var head = el('header', { class: 'page-head' });
      var copy = el('div', {}, [el('h1', { text: heading })]);
      if (subtitle) copy.appendChild(el('p', { text: subtitle }));
      head.appendChild(copy);
      if (primaryHref) head.appendChild(el('a', { class: 'btn', href: primaryHref, text: primaryLabel }));
      content.appendChild(head);
      title.textContent = heading;
    }
    function saveBar(label) {
      return el('div', { class: 'save-bar' }, [el('button', { class: 'btn', type: 'submit', text: label })]);
    }
    function introFor(key) {
      if (key === 'programmes') return 'The first visible programme updates the Join the Corps band on the homepage.';
      if (key === 'events') return 'Shown rows appear in the homepage outreach block.';
      if (key === 'guides') return 'Shown rows appear in the homepage guides block.';
      if (key === 'faqs') return 'Shown questions appear in the homepage FAQ block.';
      return 'Edits stay in this browser until you reset demo data.';
    }
    function errorSummary(form, problems) {
      var old = form.querySelector('.summary');
      if (old) old.remove();
      if (!problems.length) return true;
      var box = el('div', { class: 'summary', role: 'alert', tabindex: '-1' });
      box.appendChild(el('h2', { id: 'error-title', text: 'There is a problem' }));
      problems.forEach(function (problem) {
        box.appendChild(el('a', { href: '#' + problem.id, text: problem.message }));
      });
      box.setAttribute('aria-labelledby', 'error-title');
      form.insertBefore(box, form.firstChild);
      box.focus();
      return false;
    }

    function viewDashboard(data) {
      var editorName = (session() && session().label) || 'Demo user';
      var activity = readActivity();
      function newest(list) { return (list || []).filter(function (item) { return item && item.status === 'New'; }).length; }
      var visibleSections = (data.sections || []).filter(function (item) { return item.visible !== false; }).length;
      var inboxNew = newest(data.scamReports) + newest(data.messages) + newest(data.volunteers);
      var gaps = attentionItems(data);
      pageHead('Overview', 'Homepage content for this browser. Figures here are demo records, not organisation totals.', 'hero.html', 'Edit homepage');
      var stats = el('div', { class: 'stats' });
      [
        [String(visibleSections), 'Sections live', 'of ' + (data.sections || []).length + ' homepage blocks'],
        [String(inboxNew), 'Inbox new', 'sample rows marked new'],
        [String(gaps.length), 'Open gaps', 'known content still missing'],
        [activity.length ? String(activity.length) : '0', 'Saves here', activity.length ? 'in this browser' : 'none yet']
      ].forEach(function (item) {
        stats.appendChild(el('article', { class: 'stat' }, [
          el('span', { text: item[1] }),
          el('strong', { text: item[0] }),
          el('small', { text: item[2] })
        ]));
      });
      content.appendChild(stats);
      var layout = el('div', { class: 'dash-grid' });
      var tableWrap = el('div', { class: 'table-wrap' });
      var table = el('table');
      var head = el('tr');
      ['Section', 'Status', 'Last edit', 'Editor', ''].forEach(function (label) { head.appendChild(el('th', { text: label, scope: 'col' })); });
      table.appendChild(el('thead', {}, [head]));
      var body = el('tbody');
      (data.sections || []).forEach(function (section) {
        var status = sectionStatus(section, data);
        var last = activity.filter(function (entry) { return entry.page === sectionPage(section.id); })[0];
        body.appendChild(el('tr', {}, [
          el('td', { text: section.label || section.id }),
          el('td', {}, [el('span', { class: 'pill pill-' + status.toLowerCase(), text: status })]),
          el('td', { text: last ? formatWhen(last.t) : 'Not edited here' }),
          el('td', { text: last ? editorName : '—' }),
          el('td', {}, [el('a', { href: sectionPage(section.id) + '.html', text: 'Edit' })])
        ]));
      });
      table.appendChild(body);
      tableWrap.appendChild(table);
      var statusPanel = el('section', { class: 'panel' }, [
        el('h2', { text: 'Content status' }),
        tableWrap
      ]);
      var attention = el('section', { class: 'panel' });
      attention.appendChild(el('h2', { text: 'Needs attention' }));
      var list = el('ul', { class: 'attention' });
      if (!gaps.length) list.appendChild(el('li', { text: 'No known content gaps in this demo store.' }));
      gaps.forEach(function (gap) {
        var item = el('li');
        item.appendChild(el('a', { href: gap.href, text: gap.title }));
        item.appendChild(el('span', { text: gap.detail }));
        list.appendChild(item);
      });
      attention.appendChild(list);
      layout.appendChild(statusPanel);
      layout.appendChild(attention);
      content.appendChild(layout);
      var inboxes = el('div', { class: 'inbox-row' });
      [
        ['Scam reports', newest(data.scamReports), 'scam-inbox.html'],
        ['Messages', newest(data.messages), 'messages.html'],
        ['Applications', newest(data.volunteers), 'volunteers.html']
      ].forEach(function (box) {
        inboxes.appendChild(el('a', { class: 'inbox-card', href: box[2] }, [
          el('span', { text: box[0] }),
          el('strong', { text: String(box[1]) }),
          el('small', { text: box[1] === 1 ? 'marked new' : 'marked new' })
        ]));
      });
      content.appendChild(inboxes);
      var lower = el('div', { class: 'dash-grid' });
      var feed = el('section', { class: 'panel' });
      feed.appendChild(el('h2', { text: 'Recent activity' }));
      var feedList = el('ul', { class: 'feed' });
      if (!activity.length) feedList.appendChild(el('li', { class: 'empty-state', text: 'No saves in this browser yet.' }));
      activity.forEach(function (entry) {
        var li = el('li');
        li.appendChild(el('strong', { text: entry.message || 'Saved' }));
        li.appendChild(el('span', { text: formatWhen(entry.t) }));
        feedList.appendChild(li);
      });
      feed.appendChild(feedList);
      var quick = el('section', { class: 'panel' });
      quick.appendChild(el('h2', { text: 'Quick actions' }));
      var actions = el('div', { class: 'quick' });
      [['hero.html', 'Edit homepage'], ['sections.html', 'Reorder sections'], ['scam-inbox.html', 'Review scam inbox'], ['settings.html', 'Site settings']].forEach(function (action) {
        actions.appendChild(el('a', { href: action[0], text: action[1] }));
      });
      quick.appendChild(actions);
      lower.appendChild(feed);
      lower.appendChild(quick);
      content.appendChild(lower);
    }
    function sectionPage(id) {
      var map = { hero: 'hero', stats: 'sections', paths: 'sections', name: 'sections', why: 'sections', how: 'sections', where: 'sections', outreach: 'outreach', recognition: 'sections', guides: 'guides', faq: 'faqs', partners: 'partners', cta: 'programmes', support: 'settings' };
      return map[id] || 'sections';
    }
    function sectionStatus(section, data) {
      if (section.visible === false) return 'Hidden';
      if (section.id === 'partners') return 'Draft';
      if (section.id === 'outreach' && (data.events || []).some(function (event) { return event.visible !== false && /tbc/i.test(event.when || ''); })) return 'Draft';
      return 'Published';
    }
    function attentionItems(data) {
      var items = [
        { title: 'Women trained', detail: 'Homepage still says count in progress.', href: 'sections.html' },
        { title: 'Communities engaged', detail: 'Homepage still says count in progress.', href: 'sections.html' },
        { title: 'Partner logos', detail: 'Logo slots are placeholders, not confirmed partners.', href: 'partners.html' },
        { title: 'Phone or WhatsApp', detail: 'Settings store email and hours, not a phone number.', href: 'settings.html' },
        { title: 'Safeguarding lead', detail: 'The public page names safe@ only, not a person.', href: '../safeguarding.html' }
      ];
      if ((data.events || []).some(function (event) { return /tbc/i.test(event.when || ''); })) {
        items.push({ title: 'Akoase date', detail: 'The outreach card is still Date TBC.', href: 'outreach.html' });
      }
      items.push({ title: 'Donate', detail: 'The public donate page is still coming soon.', href: '../donate.html' });
      return items;
    }
    function formatWhen(ts) {
      try { return new Date(ts).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); }
      catch (e) { return ''; }
    }

    function viewHero(data) {
      pageHead('Hero', 'This updates the homepage hero only. Keep claims that are already published.', '../index.html', 'Preview site');
      var hero = CMS.clone(data.hero);
      var form = el('form', { class: 'panel editor', novalidate: 'novalidate' });
      var fields = [
        ['pill', 'Eyebrow', 'text'],
        ['line1', 'Headline line 1', 'text'],
        ['line2', 'Headline line 2', 'text'],
        ['line3', 'Headline line 3', 'text'],
        ['line4', 'Headline emphasis', 'text'],
        ['lead', 'Supporting paragraph', 'textarea'],
        ['note', 'Short note under the paragraph', 'text'],
        ['primaryLabel', 'Primary button label', 'text'],
        ['primaryHref', 'Primary button link', 'text'],
        ['secondaryLabel', 'Secondary button label', 'text'],
        ['secondaryHref', 'Secondary button link', 'text'],
        ['image', 'Image path', 'text'],
        ['imageAlt', 'Image description', 'text']
      ];
      var inputs = {};
      var grid = el('div', { class: 'fields' });
      fields.forEach(function (spec) {
        var id = 'hero-' + spec[0];
        var control = spec[2] === 'textarea'
          ? el('textarea', { id: id, rows: '4' })
          : el('input', { id: id, type: 'text' });
        control.value = hero[spec[0]] || '';
        inputs[spec[0]] = control;
        var label = el('label', { for: id, class: spec[2] === 'textarea' || spec[0] === 'imageAlt' ? 'wide' : '', text: spec[1] }, [control]);
        grid.appendChild(label);
      });
      var preview = el('img', { alt: '', width: '320', height: '180', style: 'width:100%;max-width:420px;height:180px;object-fit:cover;border-radius:12px;background:#EAF3EC' });
      function paintPreview() {
        var src = inputs.image.value.trim();
        if (/^assets\//.test(src) && src.indexOf('..') === -1) preview.src = '../' + src;
        preview.alt = inputs.imageAlt.value;
      }
      paintPreview();
      inputs.image.addEventListener('input', paintPreview);
      form.appendChild(grid);
      form.appendChild(preview);
      form.appendChild(saveBar('Save hero'));
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var problems = [];
        ['line1', 'lead', 'primaryLabel'].forEach(function (key) {
          if (!inputs[key].value.trim()) problems.push({ id: 'hero-' + key, message: 'Fill in ' + key });
        });
        if (!errorSummary(form, problems)) return;
        var next = CMS.current();
        next.hero = {};
        Object.keys(inputs).forEach(function (key) { next.hero[key] = inputs[key].value.trim(); });
        save(next, 'Hero saved in this browser.');
      });
      content.appendChild(form);
    }

    function viewSections(data) {
      pageHead('Sections', 'Reorder or hide homepage blocks. Hidden blocks stay in the page and can be turned back on.', '../index.html', 'Preview site');
      var items = CMS.clone(data.sections || []);
      var form = el('form', { class: 'panel editor', novalidate: 'novalidate' });
      var list = el('div', { class: 'editor' });
      function paint() {
        list.textContent = '';
        items.forEach(function (item, index) {
          var box = el('article', { class: 'item' });
          var show = el('input', { type: 'checkbox', id: 'sec-' + item.id });
          show.checked = item.visible !== false;
          show.addEventListener('change', function () { item.visible = show.checked; });
          box.appendChild(el('header', {}, [
            el('label', { class: 'check', for: 'sec-' + item.id, text: item.label || item.id }, [show]),
            el('div', { class: 'row' }, [
              el('button', { class: 'btn ghost', type: 'button', text: 'Up', disabled: index === 0 ? 'disabled' : null }),
              el('button', { class: 'btn ghost', type: 'button', text: 'Down', disabled: index === items.length - 1 ? 'disabled' : null })
            ])
          ]));
          var buttons = box.querySelectorAll('button');
          buttons[0].addEventListener('click', function () { swap(index, index - 1); });
          buttons[1].addEventListener('click', function () { swap(index, index + 1); });
          list.appendChild(box);
        });
      }
      function swap(a, b) {
        if (b < 0 || b >= items.length) return;
        var hold = items[a]; items[a] = items[b]; items[b] = hold;
        paint();
      }
      paint();
      form.appendChild(list);
      form.appendChild(saveBar('Save section order'));
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var next = CMS.current();
        next.sections = items;
        save(next, 'Section order saved in this browser.');
      });
      content.appendChild(form);
    }

    function programmeFields() {
      return [
        ['name', 'Name', 'text'], ['summary', 'Summary', 'textarea'], ['window', 'Dates', 'text'],
        ['ctaBefore', 'Band text before the emphasis', 'text'], ['ctaEm', 'Emphasised words', 'text'],
        ['ctaBody', 'Band paragraph', 'textarea'], ['button', 'Button label', 'text'], ['href', 'Button link', 'text']
      ];
    }
    function blankProgramme() {
      return { id: uid('prog'), name: 'Placeholder programme', summary: 'Placeholder — not a confirmed programme.', window: 'Date TBC', ctaBefore: 'Join the Corps', ctaEm: 'Apply Now', ctaBody: 'Placeholder text.', button: 'Apply now', href: 'join-the-corps.html', visible: false, placeholder: true };
    }
    function eventFields() {
      return [
        ['title', 'Title', 'text'], ['summary', 'Summary', 'textarea'], ['place', 'Place chip', 'text'],
        ['when', 'When chip', 'text'], ['image', 'Image path', 'text'], ['alt', 'Image description', 'text']
      ];
    }
    function blankEvent() {
      return { id: uid('event'), title: 'Placeholder outreach', summary: 'Placeholder — not a confirmed event.', place: 'Place TBC', when: 'Date TBC', image: 'assets/img/placeholder-3d-question-mark.jpg', alt: 'Placeholder image', visible: false, placeholder: true };
    }
    function guideFields() {
      return [['title', 'Title', 'text'], ['summary', 'Summary', 'text'], ['href', 'Link', 'text']];
    }
    function blankGuide() {
      return { id: uid('guide'), title: 'Placeholder guide', summary: 'Placeholder — not a published guide.', href: 'free-safety-guides.html', visible: false, placeholder: true };
    }
    function faqFields() {
      return [['q', 'Question', 'text'], ['a', 'Answer', 'textarea']];
    }
    function blankFaq() {
      return { id: uid('faq'), q: 'Placeholder question', a: 'Placeholder answer. Do not invent an organisational claim.', visible: false, placeholder: true };
    }

    function viewRecords(data, key, specs, noun, blank) {
      var items = CMS.clone(data[key] || []);
      pageHead(noun + 's', introFor(key), '../index.html', 'Preview site');
      var form = el('form', { class: 'editor', novalidate: 'novalidate' });
      var list = el('div', { class: 'editor' });
      function paint() {
        list.textContent = '';
        if (!items.length) list.appendChild(el('p', { class: 'empty-state', text: 'None yet.' }));
        items.forEach(function (item, index) {
          var box = el('article', { class: 'item' });
          var grid = el('div', { class: 'fields' });
          specs.forEach(function (spec) {
            var id = key + '-' + index + '-' + spec[0];
            var control = spec[2] === 'textarea' ? el('textarea', { id: id }) : el('input', { id: id, type: 'text' });
            control.value = item[spec[0]] || '';
            control.addEventListener('input', function () { item[spec[0]] = control.value; });
            grid.appendChild(el('label', { for: id, class: spec[2] === 'textarea' ? 'wide' : '', text: spec[1] }, [control]));
          });
          var visible = el('input', { type: 'checkbox', id: key + '-vis-' + index });
          visible.checked = item.visible !== false;
          visible.addEventListener('change', function () { item.visible = visible.checked; });
          box.appendChild(el('header', {}, [
            el('strong', { text: (item.placeholder ? 'Placeholder · ' : '') + (item.name || item.title || item.q || noun) }),
            el('div', { class: 'row' }, [
              el('button', { class: 'btn ghost', type: 'button', text: 'Up' }),
              el('button', { class: 'btn ghost', type: 'button', text: 'Down' }),
              el('button', { class: 'btn warn', type: 'button', text: 'Remove' })
            ])
          ]));
          var buttons = box.querySelectorAll('button');
          buttons[0].addEventListener('click', function () { move(index, -1); });
          buttons[1].addEventListener('click', function () { move(index, 1); });
          buttons[2].addEventListener('click', function () { items.splice(index, 1); paint(); });
          box.appendChild(grid);
          box.appendChild(el('label', { class: 'check', for: visible.id, text: 'Show on the home page' }, [visible]));
          list.appendChild(box);
        });
      }
      function move(index, delta) {
        var next = index + delta;
        if (next < 0 || next >= items.length) return;
        var hold = items[index]; items[index] = items[next]; items[next] = hold;
        paint();
      }
      paint();
      form.appendChild(list);
      form.appendChild(el('div', { class: 'save-bar' }, [
        el('button', { class: 'btn ghost', type: 'button', id: 'add-row', text: 'Add placeholder' }),
        el('button', { class: 'btn', type: 'submit', text: 'Save' })
      ]));
      form.querySelector('#add-row').addEventListener('click', function () { items.push(blank()); paint(); });
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var problems = [];
        items.forEach(function (item, index) {
          var required = specs[0][0];
          if (!(item[required] || '').trim()) problems.push({ id: key + '-' + index + '-' + required, message: noun + ' ' + (index + 1) + ' needs a ' + specs[0][1].toLowerCase() });
        });
        if (!errorSummary(form, problems)) return;
        var next = CMS.current();
        next[key] = items;
        save(next);
      });
      content.appendChild(form);
    }

    function viewPartners(data) {
      pageHead('Partners', 'The homepage always marks these slots as unconfirmed. Do not enter a name as if a partnership were agreed.', 'sections.html', 'Show or hide the block');
      var items = CMS.clone(data.partners || []);
      var form = el('form', { class: 'panel editor', novalidate: 'novalidate' });
      var list = el('div', { class: 'editor' });
      function paint() {
        list.textContent = '';
        items.forEach(function (item, index) {
          var id = 'partner-' + index;
          var input = el('input', { id: id, type: 'text', value: item.label || '' });
          input.addEventListener('input', function () { item.label = input.value; });
          var show = el('input', { type: 'checkbox', id: id + '-v' });
          show.checked = item.visible !== false;
          show.addEventListener('change', function () { item.visible = show.checked; });
          var box = el('article', { class: 'item' }, [
            el('label', { for: id, text: 'Slot label' }, [input]),
            el('label', { class: 'check', for: show.id, text: 'Include this slot' }, [show]),
            el('button', { class: 'btn warn', type: 'button', text: 'Remove slot' })
          ]);
          box.querySelector('button').addEventListener('click', function () { items.splice(index, 1); paint(); });
          list.appendChild(box);
        });
      }
      paint();
      form.appendChild(list);
      form.appendChild(el('div', { class: 'save-bar' }, [
        el('button', { class: 'btn ghost', type: 'button', id: 'add-slot', text: 'Add placeholder slot' }),
        el('button', { class: 'btn', type: 'submit', text: 'Save slots' })
      ]));
      form.querySelector('#add-slot').addEventListener('click', function () {
        items.push({ id: uid('slot'), label: 'Logo needed', visible: true, placeholder: true });
        paint();
      });
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var next = CMS.current();
        next.partners = items.map(function (item) { item.placeholder = true; return item; });
        save(next, 'Partner slots saved. They stay marked as unconfirmed.');
      });
      content.appendChild(form);
    }

    function viewMedia(data) {
      pageHead('Media library', 'Files already in this prototype. Choosing one updates the homepage hero image.', 'hero.html', 'Edit hero text');
      var heroSrc = (data.hero && data.hero.image) || '';
      var panel = el('section', { class: 'panel' });
      panel.appendChild(el('p', { class: 'hint', text: 'Descriptions come from the file name. Edit the hero description if it should be more specific.' }));
      var grid = el('div', { class: 'media' });
      (data.media || []).forEach(function (file) {
        var button = el('button', { type: 'button', 'aria-pressed': file.src === heroSrc ? 'true' : 'false' });
        button.appendChild(el('img', { src: '../' + file.src, alt: '' }));
        button.appendChild(document.createTextNode(file.label));
        button.addEventListener('click', function () {
          var next = CMS.current();
          next.hero = next.hero || {};
          next.hero.image = file.src;
          next.hero.imageAlt = file.label;
          save(next, 'Hero image updated in this browser.');
          viewMedia(CMS.current());
        });
        grid.appendChild(button);
      });
      panel.appendChild(grid);
      content.textContent = '';
      content.appendChild(panel);
    }

    function scamFields() {
      return [['received', 'Received', 'text'], ['name', 'Name', 'text'], ['channel', 'Channel', 'select', ['SMS', 'Phone call', 'WhatsApp', 'Social media', 'Other']], ['summary', 'What happened (no secrets)', 'textarea'], ['status', 'Status', 'select', ['New', 'Reviewed', 'Archived']]];
    }
    function blankScam() {
      return { id: uid('scam'), received: today(), name: 'Placeholder', channel: 'SMS', summary: 'Placeholder report. Do not record a PIN, password or one-time code.', status: 'New', placeholder: true };
    }
    function messageFields() {
      return [['received', 'Received', 'text'], ['name', 'Name', 'text'], ['email', 'Email', 'text'], ['topic', 'Topic', 'text'], ['body', 'Message', 'textarea'], ['status', 'Status', 'select', ['New', 'Replied', 'Archived']]];
    }
    function blankMessage() {
      return { id: uid('msg'), received: today(), name: 'Placeholder', email: 'placeholder@example.com', topic: 'General', body: 'Placeholder message. Not sent by a real person.', status: 'New', placeholder: true };
    }
    function volunteerFields() {
      return [['received', 'Received', 'text'], ['name', 'Name', 'text'], ['interest', 'Interest', 'select', ['Translation', 'Events', 'Mentoring', 'Media', 'Transport']], ['note', 'Note', 'textarea'], ['status', 'Status', 'select', ['New', 'Reviewed', 'Archived']]];
    }
    function blankVolunteer() {
      return { id: uid('vol'), received: today(), name: 'Placeholder applicant', interest: 'Events', note: 'Placeholder application. Not a real volunteer.', status: 'New', placeholder: true };
    }
    function today() {
      var d = new Date();
      return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function viewInbox(data, key, heading, specs, blank) {
      pageHead(heading, key === 'scamReports' ? 'UI only. Do not record a password, PIN or one-time code. The public page does not submit here.' : 'Sample rows for the demo. The public forms are not connected.', '../index.html', 'Preview site');
      var items = CMS.clone(data[key] || []);
      var form = el('form', { class: 'editor', novalidate: 'novalidate' });
      var tableWrap = el('div', { class: 'table-wrap' });
      var table = el('table');
      var head = el('tr');
      ['', 'Received', 'From', 'Status', 'Summary'].forEach(function (label) { head.appendChild(el('th', { text: label, scope: 'col' })); });
      table.appendChild(el('thead', {}, [head]));
      var body = el('tbody');
      items.forEach(function (item) {
        var summary = item.summary || item.body || item.note || '';
        body.appendChild(el('tr', {}, [
          el('td', {}, [el('span', { class: 'badge', text: 'Placeholder' })]),
          el('td', { text: item.received || '' }),
          el('td', { text: item.name || '' }),
          el('td', {}, [el('span', { class: item.status === 'New' ? 'badge' : 'badge ok', text: item.status || '' })]),
          el('td', { text: summary.slice(0, 140) })
        ]));
      });
      table.appendChild(body);
      tableWrap.appendChild(table);
      form.appendChild(tableWrap);
      var editor = el('div', { class: 'editor' });
      function paint() {
        editor.textContent = '';
        items.forEach(function (item, index) {
          var box = el('article', { class: 'item' });
          box.appendChild(el('header', {}, [el('strong', { text: 'Placeholder ' + (index + 1) }), el('button', { class: 'btn warn', type: 'button', text: 'Remove' })]));
          box.querySelector('button').addEventListener('click', function () { items.splice(index, 1); paint(); rebuildTable(); });
          var grid = el('div', { class: 'fields' });
          specs.forEach(function (spec) {
            var id = key + '-' + index + '-' + spec[0];
            var control;
            if (spec[2] === 'textarea') control = el('textarea', { id: id });
            else if (spec[2] === 'select') {
              control = el('select', { id: id });
              spec[3].forEach(function (option) { control.appendChild(el('option', { value: option, text: option })); });
            } else control = el('input', { id: id, type: 'text' });
            control.value = item[spec[0]] || '';
            control.addEventListener('input', function () { item[spec[0]] = control.value; });
            control.addEventListener('change', function () { item[spec[0]] = control.value; });
            grid.appendChild(el('label', { for: id, class: spec[2] === 'textarea' ? 'wide' : '', text: spec[1] }, [control]));
          });
          box.appendChild(grid);
          editor.appendChild(box);
        });
      }
      function rebuildTable() {
        body.textContent = '';
        items.forEach(function (item) {
          var summary = item.summary || item.body || item.note || '';
          body.appendChild(el('tr', {}, [
            el('td', {}, [el('span', { class: 'badge', text: 'Placeholder' })]),
            el('td', { text: item.received || '' }),
            el('td', { text: item.name || '' }),
            el('td', {}, [el('span', { class: item.status === 'New' ? 'badge' : 'badge ok', text: item.status || '' })]),
            el('td', { text: summary.slice(0, 140) })
          ]));
        });
      }
      paint();
      form.appendChild(editor);
      form.appendChild(el('div', { class: 'save-bar' }, [
        el('button', { class: 'btn ghost', type: 'button', id: 'add-inbox', text: 'Add placeholder' }),
        el('button', { class: 'btn', type: 'submit', text: 'Save inbox' })
      ]));
      form.querySelector('#add-inbox').addEventListener('click', function () { items.push(blank()); paint(); rebuildTable(); });
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        if (key === 'scamReports') {
          var blocked = items.some(function (item) { return /(password|one-time code|\bpin\b|\botp\b)\s*[:=]\s*\S+/i.test(item.summary || ''); });
          if (blocked) {
            errorSummary(form, [{ id: key + '-0-summary', message: 'Remove any password, PIN or one-time code before saving.' }]);
            return;
          }
        }
        var next = CMS.current();
        next[key] = items.map(function (item) { item.placeholder = true; return item; });
        save(next, 'Inbox saved in this browser. The public site does not send these.');
        rebuildTable();
      });
      content.appendChild(form);
    }

    function viewSettings(data) {
      pageHead('Site settings', 'Email, hours and social links on the homepage. Public hours are Monday to Friday, 6am–8pm.', '../index.html', 'Preview site');
      var settings = CMS.clone(data.settings);
      var form = el('form', { class: 'panel editor', novalidate: 'novalidate' });
      var email = el('input', { id: 'set-email', type: 'email', value: settings.email || '' });
      var hours = el('input', { id: 'set-hours', type: 'text', value: settings.hours || '' });
      var grid = el('div', { class: 'fields' }, [
        el('label', { for: 'set-email', text: 'Email' }, [email]),
        el('label', { for: 'set-hours', text: 'Hours' }, [hours])
      ]);
      var socialInputs = {};
      Object.keys(settings.socials || {}).forEach(function (key) {
        var id = 'set-' + key;
        var input = el('input', { id: id, type: 'url', value: settings.socials[key] || '' });
        socialInputs[key] = input;
        grid.appendChild(el('label', { for: id, class: 'wide', text: key + ' URL' }, [input]));
      });
      form.appendChild(grid);
      form.appendChild(saveBar('Save settings'));
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var problems = [];
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) problems.push({ id: 'set-email', message: 'Enter an email address' });
        if (!hours.value.trim()) problems.push({ id: 'set-hours', message: 'Enter the opening hours' });
        Object.keys(socialInputs).forEach(function (key) {
          if (!/^https:\/\//i.test(socialInputs[key].value.trim())) problems.push({ id: 'set-' + key, message: key + ' needs an https link' });
        });
        if (!errorSummary(form, problems)) return;
        var next = CMS.current();
        next.settings = { email: email.value.trim(), hours: hours.value.trim(), socials: {} };
        Object.keys(socialInputs).forEach(function (key) { next.settings.socials[key] = socialInputs[key].value.trim(); });
        save(next, 'Settings saved in this browser.');
      });
      content.appendChild(form);
    }

    function viewUsers(data) {
      pageHead('Users and roles', 'Labels for the demo. Sign-in does not check this list, and no password is stored.', '../index.html', 'Preview site');
      var items = CMS.clone(data.users || []);
      var form = el('form', { class: 'panel editor', novalidate: 'novalidate' });
      var list = el('div', { class: 'editor' });
      function paint() {
        list.textContent = '';
        items.forEach(function (item, index) {
          var name = el('input', { id: 'user-name-' + index, type: 'text', value: item.name || '' });
          var role = el('select', { id: 'user-role-' + index });
          ['Admin', 'Editor', 'Viewer'].forEach(function (option) { role.appendChild(el('option', { value: option, text: option })); });
          role.value = item.role || 'Viewer';
          var note = el('input', { id: 'user-note-' + index, type: 'text', value: item.note || '' });
          name.addEventListener('input', function () { item.name = name.value; });
          role.addEventListener('change', function () { item.role = role.value; });
          note.addEventListener('input', function () { item.note = note.value; });
          var box = el('article', { class: 'item' }, [
            el('div', { class: 'fields' }, [
              el('label', { for: name.id, text: 'Display label' }, [name]),
              el('label', { for: role.id, text: 'Role' }, [role]),
              el('label', { for: note.id, class: 'wide', text: 'Note' }, [note])
            ]),
            el('button', { class: 'btn warn', type: 'button', text: 'Remove' })
          ]);
          box.querySelector('button').addEventListener('click', function () { items.splice(index, 1); paint(); });
          list.appendChild(box);
        });
      }
      paint();
      form.appendChild(list);
      form.appendChild(el('div', { class: 'save-bar' }, [
        el('button', { class: 'btn ghost', type: 'button', id: 'add-user', text: 'Add placeholder role' }),
        el('button', { class: 'btn', type: 'submit', text: 'Save roles' })
      ]));
      form.querySelector('#add-user').addEventListener('click', function () {
        items.push({ id: uid('user'), name: 'Placeholder — Demo Editor', role: 'Editor', note: 'Not a real account.', placeholder: true });
        paint();
      });
      form.addEventListener('submit', function (event) {
        event.preventDefault();
        var problems = [];
        items.forEach(function (item, index) {
          if (!(item.name || '').trim()) problems.push({ id: 'user-name-' + index, message: 'Each role needs a display label' });
        });
        if (!errorSummary(form, problems)) return;
        var next = CMS.current();
        next.users = items.map(function (item) { item.placeholder = true; return item; });
        save(next, 'Roles saved in this browser. Sign-in still accepts anything.');
      });
      content.appendChild(form);
    }
  }
})();
