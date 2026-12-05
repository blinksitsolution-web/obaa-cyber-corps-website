/* Shared demo content for the landing page and /admin.
   Seed copy is taken from the existing public pages. Placeholder rows are marked. */
(function (global) {
  'use strict';
  var KEY = 'obaa-cms-v1';
  var SESSION = 'obaa-demo-session';
  var DEFAULTS = {
  "hero": {
    "pill": "Vanguard Cohort · Applications open",
    "line1": "We train women to",
    "line2": "protect their",
    "line3": "communities from",
    "line4": "cybercrime.",
    "lead": "We recruit women from every walk of life, train them as digital safety educators, and send them into markets, schools, churches, mosques and community centres to teach in local languages.",
    "note": "Free training. Applications close 15 January 2027. No cyber experience needed.",
    "primaryLabel": "Join the Corps",
    "primaryHref": "join-the-corps.html",
    "secondaryLabel": "Get free safety guides",
    "secondaryHref": "free-safety-guides.html",
    "image": "assets/img/gallery-06-patricia-speaking-beside-laptop.jpg",
    "imageAlt": "Founder Patricia speaking into a microphone beside a laptop at a church outreach"
  },
  "sections": [
    {
      "id": "hero",
      "label": "Hero",
      "visible": true
    },
    {
      "id": "stats",
      "label": "Key figures",
      "visible": true
    },
    {
      "id": "paths",
      "label": "What you can do",
      "visible": true
    },
    {
      "id": "name",
      "label": "The Obaa name",
      "visible": true
    },
    {
      "id": "why",
      "label": "Who scammers target",
      "visible": true
    },
    {
      "id": "how",
      "label": "How it works",
      "visible": true
    },
    {
      "id": "where",
      "label": "Where we work",
      "visible": true
    },
    {
      "id": "outreach",
      "label": "Outreach",
      "visible": true
    },
    {
      "id": "recognition",
      "label": "Recognition",
      "visible": true
    },
    {
      "id": "guides",
      "label": "Free safety guides",
      "visible": true
    },
    {
      "id": "faq",
      "label": "FAQ",
      "visible": true
    },
    {
      "id": "partners",
      "label": "Partner logo slots",
      "visible": false
    },
    {
      "id": "cta",
      "label": "Join the Corps band",
      "visible": true
    },
    {
      "id": "support",
      "label": "Newsletter and support",
      "visible": true
    }
  ],
  "programmes": [
    {
      "id": "vanguard",
      "name": "Vanguard Cohort",
      "summary": "Our first cohort: free, about 4 weeks, mostly online.",
      "window": "Applications open 1 December 2026 and close 15 January 2027. Training starts mid-February 2027.",
      "ctaBefore": "Join the Corps",
      "ctaEm": "Apply Now",
      "ctaBody": "Applications for the Vanguard Cohort close 15 January 2027 at midnight, Ghana time. No cyber experience needed.",
      "button": "Apply now",
      "href": "join-the-corps.html",
      "visible": true,
      "placeholder": false
    }
  ],
  "events": [
    {
      "id": "akoase",
      "place": "Akoase",
      "when": "Date TBC",
      "title": "First official outreach at Akoase",
      "summary": "Our recent outreach at Akoase.",
      "image": "assets/img/akoase-outreach-02-teaching-women-and-girls.jpg",
      "alt": "Teaching women and girls at the Akoase outreach",
      "visible": true,
      "placeholder": false
    },
    {
      "id": "online-sessions",
      "place": "Online",
      "when": "",
      "title": "Online sessions",
      "summary": "With St. Rose's SHS Alumni, Dahlia Batch and She Code Africa.",
      "image": "assets/img/online-session-screenshot-hackers-hack-people.jpg",
      "alt": "Screenshot of an online session slide: hackers hack people first",
      "visible": true,
      "placeholder": false
    },
    {
      "id": "vanguard-start",
      "place": "Online",
      "when": "Mid Feb 2027",
      "title": "Vanguard Cohort begins",
      "summary": "Our first cohort of advocates starts training. Mostly online.",
      "image": "assets/img/programme-hero-group-of-women.jpg",
      "alt": "A group of women, image used on the programme page",
      "visible": true,
      "placeholder": false
    }
  ],
  "guides": [
    {
      "id": "momo",
      "title": "Spotting a fake mobile money reversal",
      "summary": "Mobile money · 1 page · A4",
      "href": "free-safety-guides.html#guides",
      "visible": true,
      "placeholder": false
    },
    {
      "id": "pin",
      "title": "Never share your PIN or code",
      "summary": "Phone & SIM · 1 page · A4",
      "href": "free-safety-guides.html#guides",
      "visible": true,
      "placeholder": false
    },
    {
      "id": "friend",
      "title": "Is that really your friend's account?",
      "summary": "Social media · 1 page · A4",
      "href": "free-safety-guides.html#guides",
      "visible": true,
      "placeholder": false
    }
  ],
  "faqs": [
    {
      "id": "faq-1",
      "q": "Do I need cybersecurity experience to join?",
      "a": "No. We recruit women who care about their communities and train them in everything they need.",
      "visible": true,
      "placeholder": false
    },
    {
      "id": "faq-2",
      "q": "Is the training free?",
      "a": "Yes. Training is free and mostly done online.",
      "visible": true,
      "placeholder": false
    },
    {
      "id": "faq-3",
      "q": "Can you come to our church, mosque, school or market?",
      "a": "Yes. That is exactly where we work. Tell us about your people and where they gather, and we will plan the session with you, in the language they speak. Request an outreach .",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-4",
      "q": "I've been scammed. Can you get my money back?",
      "a": "We can't recover money ourselves, but acting fast gives you the best chance. Follow the four steps on our Report a scam page right away, including calling your bank or mobile money provider.",
      "visible": true,
      "placeholder": false
    },
    {
      "id": "faq-5",
      "q": "When can I apply?",
      "a": "We recruit in seasons. Applications for the Vanguard Cohort, our first cohort, open on 1 December 2026 and close on 15 January 2027. Training starts in mid-February 2027. See all the key dates .",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-6",
      "q": "Will I receive a certificate?",
      "a": "Yes. Every advocate who completes the training receives a certificate of participation, which also officially certifies them as an Obaa Cyber Corps Advocate, ready for the field.",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-7",
      "q": "Is this a paid role?",
      "a": "For now, the Corps is volunteer-based. Advocates get free training and real experience by volunteering at our outreaches. Stipends are planned as part of our future initiatives as funding comes in.",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-8",
      "q": "What if I miss a session?",
      "a": "Attendance matters, because each session builds on the last. You can miss up to two sessions with notice; we'll share the materials so you can catch up. To be deployed, you'll need to complete the core sessions, and we'll help you get there.",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-9",
      "q": "Can I apply if I am still in school?",
      "a": "Yes, if you are 18 or older. Many of our advocates study or work alongside the Corps. Training is about 4 weeks and mostly online, and community sessions are planned around your availability, so you can fit it around your classes.",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-10",
      "q": "Do I need a laptop?",
      "a": "No. A smartphone that has internet and some data bundle is enough to join the training. If you have a laptop, it can help, but it is not required.",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-11",
      "q": "Does it cost anything to host a session?",
      "a": "No. Hosting is free for communities. We plan the session with you, deliver it in local languages and leave printed take-home guides.",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-12",
      "q": "When is the next outreach?",
      "a": "No outreaches are scheduled right now. Dates and venues are confirmed with community leaders first, then published on the Outreach page .",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-13",
      "q": "Does Obaa Cyber Corps collect scam reports?",
      "a": "No. Report to the Ghana Police Service Cybercrime Unit (call 18555 or 191) or the Cyber Security Authority of Ghana (call or SMS 292, WhatsApp 0501603111, email report@csa.gov.gh). See what to do first .",
      "visible": false,
      "placeholder": false
    },
    {
      "id": "faq-14",
      "q": "Will Obaa Cyber Corps ever ask for my PIN or password?",
      "a": "No. We will never ask for your passwords, PINs or codes, and corps members are trained never to ask. If someone claiming to be from Obaa asks, stop and report it.",
      "visible": true,
      "placeholder": false
    }
  ],
  "partners": [
    {
      "id": "slot-1",
      "label": "Logo needed",
      "visible": true,
      "placeholder": true
    },
    {
      "id": "slot-2",
      "label": "Logo needed",
      "visible": true,
      "placeholder": true
    },
    {
      "id": "slot-3",
      "label": "Logo needed",
      "visible": true,
      "placeholder": true
    },
    {
      "id": "slot-4",
      "label": "Logo needed",
      "visible": true,
      "placeholder": true
    }
  ],
  "media": [
    {
      "src": "assets/icons/obaa-favicon-64.png",
      "label": "Obaa favicon 64"
    },
    {
      "src": "assets/img/about-hero-older-women-and-girl-listening.jpg",
      "label": "About hero older women and girl listening"
    },
    {
      "src": "assets/img/about-hero-women-on-benches-outreach.jpg",
      "label": "About hero women on benches outreach"
    },
    {
      "src": "assets/img/africa-map-green-country-borders.png",
      "label": "Africa map green country borders"
    },
    {
      "src": "assets/img/akoase-outreach-01-presenter-with-laptop-and-microphone.jpg",
      "label": "Akoase outreach 01 presenter with laptop and microphone"
    },
    {
      "src": "assets/img/akoase-outreach-02-teaching-women-and-girls.jpg",
      "label": "Akoase outreach 02 teaching women and girls"
    },
    {
      "src": "assets/img/akoase-outreach-03-woman-asking-question.jpg",
      "label": "Akoase outreach 03 woman asking question"
    },
    {
      "src": "assets/img/akoase-outreach-04-students-in-church-hall.jpg",
      "label": "Akoase outreach 04 students in church hall"
    },
    {
      "src": "assets/img/akoase-outreach-05-students-listening.jpg",
      "label": "Akoase outreach 05 students listening"
    },
    {
      "src": "assets/img/akoase-outreach-06-elder-speaking.jpg",
      "label": "Akoase outreach 06 elder speaking"
    },
    {
      "src": "assets/img/betty-oforiwa-kudjordjie-operations-lead.jpg",
      "label": "Betty oforiwa kudjordjie operations lead"
    },
    {
      "src": "assets/img/church-hall-outreach-corps-member-with-audience.jpg",
      "label": "Church hall outreach corps member with audience"
    },
    {
      "src": "assets/img/david-davor-curriculum-training-coordinator.jpg",
      "label": "David davor curriculum training coordinator"
    },
    {
      "src": "assets/img/gallery-01-woman-in-print-dress-speaking.jpg",
      "label": "Gallery 01 woman in print dress speaking"
    },
    {
      "src": "assets/img/gallery-02-women-on-benches.jpg",
      "label": "Gallery 02 women on benches"
    },
    {
      "src": "assets/img/gallery-03-corps-member-addressing-church-hall.jpg",
      "label": "Gallery 03 corps member addressing church hall"
    },
    {
      "src": "assets/img/gallery-04-venue-set-up.jpg",
      "label": "Gallery 04 venue set up"
    },
    {
      "src": "assets/img/gallery-05-participants-during-session.jpg",
      "label": "Gallery 05 participants during session"
    },
    {
      "src": "assets/img/gallery-06-patricia-speaking-beside-laptop.jpg",
      "label": "Gallery 06 patricia speaking beside laptop"
    },
    {
      "src": "assets/img/gallery-07-priest-listening.jpg",
      "label": "Gallery 07 priest listening"
    },
    {
      "src": "assets/img/gallery-08-women-in-blue-shirts-listening.jpg",
      "label": "Gallery 08 women in blue shirts listening"
    },
    {
      "src": "assets/img/large-hall-session-young-people-with-laptops.jpg",
      "label": "Large hall session young people with laptops"
    },
    {
      "src": "assets/img/obaa-story-video-poster.jpg",
      "label": "Obaa story video poster"
    },
    {
      "src": "assets/img/online-session-screenshot-hackers-hack-people.jpg",
      "label": "Online session screenshot hackers hack people"
    },
    {
      "src": "assets/img/patricia-serwaa-kodie-agyekum-founder-portrait.jpg",
      "label": "Patricia serwaa kodie agyekum founder portrait"
    },
    {
      "src": "assets/img/patricia-serwaa-kodie-agyekum-founder-seated.jpg",
      "label": "Patricia serwaa kodie agyekum founder seated"
    },
    {
      "src": "assets/img/phone-mockup-fake-momo-sms-scam-example.jpg",
      "label": "Phone mockup fake momo sms scam example"
    },
    {
      "src": "assets/img/phone-mockup-incoming-call-network-provider.jpg",
      "label": "Phone mockup incoming call network provider"
    },
    {
      "src": "assets/img/placeholder-3d-question-mark.jpg",
      "label": "Placeholder 3d question mark"
    },
    {
      "src": "assets/img/placeholder-globe-showing-africa.jpg",
      "label": "Placeholder globe showing africa"
    },
    {
      "src": "assets/img/programme-hero-group-of-women.jpg",
      "label": "Programme hero group of women"
    },
    {
      "src": "assets/logos/obaa-cyber-corps-logo-colour.png",
      "label": "Obaa cyber corps logo colour"
    },
    {
      "src": "assets/logos/obaa-cyber-corps-logo-mark-180.png",
      "label": "Obaa cyber corps logo mark 180"
    },
    {
      "src": "assets/logos/obaa-cyber-corps-logo-white.png",
      "label": "Obaa cyber corps logo white"
    }
  ],
  "scamReports": [
    {
      "id": "scam-1",
      "received": "2026-11-02",
      "name": "Placeholder",
      "channel": "SMS",
      "summary": "Placeholder report for the demo. Someone texted about a mobile-money reversal. No PIN, password or one-time code is stored here.",
      "status": "New",
      "placeholder": true
    },
    {
      "id": "scam-2",
      "received": "2026-11-20",
      "name": "Placeholder",
      "channel": "Phone call",
      "summary": "Placeholder report for the demo. A caller pretended to be a network provider. The note does not include any secret code.",
      "status": "Reviewed",
      "placeholder": true
    }
  ],
  "messages": [
    {
      "id": "msg-1",
      "received": "2026-11-18",
      "name": "Placeholder",
      "email": "placeholder@example.com",
      "topic": "Host a session",
      "body": "Placeholder message for the demo inbox. This was not sent by a real person.",
      "status": "New",
      "placeholder": true
    },
    {
      "id": "msg-2",
      "received": "2026-11-25",
      "name": "Placeholder",
      "email": "placeholder@example.com",
      "topic": "Press",
      "body": "Placeholder press enquiry for the demo. Not a real message.",
      "status": "New",
      "placeholder": true
    }
  ],
  "volunteers": [
    {
      "id": "vol-1",
      "received": "2026-11-12",
      "name": "Placeholder applicant",
      "interest": "Translation",
      "note": "Placeholder application. Not a real volunteer.",
      "status": "New",
      "placeholder": true
    },
    {
      "id": "vol-2",
      "received": "2026-11-28",
      "name": "Placeholder applicant",
      "interest": "Events",
      "note": "Placeholder application. Not a real volunteer.",
      "status": "Reviewed",
      "placeholder": true
    }
  ],
  "settings": {
    "email": "hello@obaacybercorps.org",
    "hours": "Monday to Friday, 6am–8pm",
    "socials": {
      "facebook": "https://www.facebook.com/profile.php?id=61589465997385",
      "x": "https://x.com/obaacybercorps",
      "instagram": "https://www.instagram.com/obaa.cyber.corps/",
      "tiktok": "https://vt.tiktok.com/ZSXyF2tb3/",
      "linkedin": "https://www.linkedin.com/company/obaa-cyber-corps"
    }
  },
  "users": [
    {
      "id": "user-1",
      "name": "Placeholder — Demo Admin",
      "role": "Admin",
      "note": "Not a real account. Sign-in does not check this list.",
      "placeholder": true
    },
    {
      "id": "user-2",
      "name": "Placeholder — Demo Editor",
      "role": "Editor",
      "note": "Not a real account. Sign-in does not check this list.",
      "placeholder": true
    },
    {
      "id": "user-3",
      "name": "Placeholder — Demo Viewer",
      "role": "Viewer",
      "note": "Not a real account. Sign-in does not check this list.",
      "placeholder": true
    }
  ]
};
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      return data && typeof data === 'object' ? data : null;
    } catch (e) { return null; }
  }
  function save(data) { localStorage.setItem(KEY, JSON.stringify(data)); }
  function reset() { localStorage.removeItem(KEY); }
  function current() {
    var saved = load();
    if (!saved) return clone(DEFAULTS);
    var base = clone(DEFAULTS);
    Object.keys(base).forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(saved, k)) base[k] = saved[k];
    });
    return base;
  }
  global.OBAA_CMS = {
    KEY: KEY, SESSION: SESSION, DEFAULTS: DEFAULTS,
    clone: clone, load: load, save: save, reset: reset, current: current
  };
})(window);
