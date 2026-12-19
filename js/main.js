/* =========================================================
   Mekdes Nigatu: Portfolio
   Client-side interactions:
   1. Dynamic greeting        6. Project filtering
   2. Footer year             7. Project details modal
   3. Dark / light theme      8. Contact form validation
   4. Mobile navigation       9. Message draft in localStorage
   5. Active link + skill bars
   ========================================================= */

(function () {
  'use strict';

  var root = document.documentElement;

  /* ---------- helpers: localStorage can fail (private mode), so always guard it ---------- */
  function store(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch (e) { /* storage unavailable: ignore */ }
    return null;
  }

  /* ---------- 1. Dynamic greeting based on the visitor's local time ---------- */
  var greetingEl = document.getElementById('greeting');
  if (greetingEl) {
    var hour = new Date().getHours();
    var word = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
    greetingEl.textContent = word + ", I'm";
  }

  /* ---------- 2. Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- 3. Theme toggle (saved in localStorage) ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    var isDark = theme === 'dark';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(isDark));
      themeBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    }
    if (themeMeta) themeMeta.setAttribute('content', '#000000');
  }

  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      store('theme', next);
    });
  }

  /* ---------- 4. Mobile navigation ---------- */
  var menuBtn = document.getElementById('menu-toggle');
  var nav = document.getElementById('site-nav');

  function setMenu(open) {
    if (!menuBtn || !nav) return;
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      setMenu(menuBtn.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    window.matchMedia('(min-width: 861px)').addEventListener('change', function () { setMenu(false); });
  }

  /* ---------- 5a. Highlight the nav link of the section in view ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.site-nav a'));
  var sections = navLinks
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) {
          var active = a.getAttribute('href') === '#' + entry.target.id;
          a.classList.toggle('is-active', active);
          if (active) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- 5b. Animated skill bars: fill when scrolled into view ---------- */
  var fills = document.querySelectorAll('.bar-fill');
  function fillBar(el) { el.style.width = el.getAttribute('data-level') + '%'; }

  if ('IntersectionObserver' in window) {
    var barObserver = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          fillBar(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    fills.forEach(function (el) { barObserver.observe(el); });
  } else {
    fills.forEach(fillBar);
  }

  /* ---------- Hero spotlight follows the pointer (desktop only, off for reduced motion) ---------- */
  var hero = document.querySelector('.hero');
  var canTrack = window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
                 !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (hero && canTrack) {
    var frame = null;
    hero.addEventListener('pointermove', function (e) {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        var rect = hero.getBoundingClientRect();
        hero.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
        hero.style.setProperty('--my', (e.clientY - rect.top) + 'px');
        frame = null;
      });
    });
  }

  /* ---------- 6. Project filtering ---------- */
  var filterBtns = document.querySelectorAll('.filter');
  var projects = document.querySelectorAll('.project');

  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var cat = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-active', on);
        b.setAttribute('aria-pressed', String(on));
      });
      projects.forEach(function (card) {
        card.hidden = !(cat === 'all' || card.getAttribute('data-category') === cat);
      });
    });
  });

  /* ---------- 7. Project details modal (native <dialog>) ---------- */
  var DETAILS = {
    portfolio: {
      status: 'Completed',
      title: 'Personal Portfolio Website',
      desc: 'The website you are looking at. I designed and coded it myself for the Internet Programming I course, using no templates.',
      points: [
        'Semantic HTML5 structure with a skip link, labelled forms, and alt text on images.',
        'Responsive CSS layout with a mobile menu, built with CSS Grid and Flexbox.',
        'JavaScript for the theme switch, project filter, animated skill bars, this modal, and form validation.',
        'Theme choice and message draft are saved with localStorage.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive design', 'Git']
    },
    academic: {
      status: 'Completed',
      title: 'Academic Systems Project',
      desc: 'A team project from my Information Systems coursework, carried from the first user conversations to a working prototype.',
      points: [
        'Gathered user requirements and turned them into system requirements.',
        'Modeled the system architecture before building.',
        'Presented a functional prototype to peers and instructors.'
      ],
      tags: ['Systems analysis', 'Requirements', 'System modeling', 'Prototyping', 'Teamwork']
    },
    theatre: {
      status: 'Planned',
      title: 'Theatre Show Listings',
      desc: 'A web app I plan to build that brings my two interests together: a simple place to find out what is on stage.',
      points: [
        'Browse upcoming shows in a clean list.',
        'Filter and search shows by category.',
        'Request tickets through a form with clear validation messages.'
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript', 'Forms', 'Search and filter']
    }
  };

  var modal = document.getElementById('project-modal');
  var lastTrigger = null;

  function fillList(listEl, items, asTags) {
    listEl.innerHTML = '';
    items.forEach(function (text) {
      var li = document.createElement('li');
      li.textContent = text;
      listEl.appendChild(li);
    });
  }

  function openProject(id, trigger) {
    var d = DETAILS[id];
    if (!d || !modal || typeof modal.showModal !== 'function') return;
    lastTrigger = trigger;
    document.getElementById('modal-status').textContent = d.status;
    document.getElementById('modal-title').textContent = d.title;
    document.getElementById('modal-desc').textContent = d.desc;
    fillList(document.getElementById('modal-points'), d.points);
    fillList(document.getElementById('modal-tags'), d.tags);
    modal.showModal();
  }

  document.querySelectorAll('[data-project]').forEach(function (btn) {
    btn.addEventListener('click', function () { openProject(btn.getAttribute('data-project'), btn); });
  });

  if (modal) {
    document.getElementById('modal-close').addEventListener('click', function () { modal.close(); });
    // Click on the dark backdrop closes the dialog
    modal.addEventListener('click', function (e) {
      var r = modal.getBoundingClientRect();
      var inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) modal.close();
    });
    modal.addEventListener('close', function () { if (lastTrigger) lastTrigger.focus(); });
  }

  /* ---------- 8. Contact form validation ---------- */
  var form = document.getElementById('contact-form');
  var status = document.getElementById('form-status');
  var messageEl = document.getElementById('message');
  var counter = document.getElementById('counter');
  var DRAFT_KEY = 'messageDraft';

  var RECIPIENT = 'nigatum688@gmail.com';
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  var rules = {
    name: function (v) {
      if (!v.trim()) return 'Enter your name.';
      if (v.trim().length < 2) return 'Your name needs at least 2 characters.';
      return '';
    },
    email: function (v) {
      if (!v.trim()) return 'Enter your email address.';
      if (!EMAIL_RE.test(v.trim())) return 'Enter a valid email, like name@example.com.';
      return '';
    },
    subject: function (v) {
      return v ? '' : 'Choose a subject.';
    },
    message: function (v) {
      var len = v.trim().length;
      if (!len) return 'Write a message.';
      if (len < 10) return 'Your message needs at least 10 characters (' + len + ' so far).';
      return '';
    }
  };

  function showError(field, text) {
    var wrap = field.closest('.field');
    var out = document.getElementById(field.id + '-error');
    wrap.classList.toggle('invalid', Boolean(text));
    if (text) field.setAttribute('aria-invalid', 'true'); else field.removeAttribute('aria-invalid');
    field.setAttribute('aria-describedby', field.id + '-error');
    if (out) out.textContent = text;
  }

  function checkField(field) {
    var rule = rules[field.name];
    var text = rule ? rule(field.value) : '';
    showError(field, text);
    return !text;
  }

  function updateCounter() {
    if (counter && messageEl) counter.textContent = messageEl.value.length + ' / ' + messageEl.maxLength;
  }

  if (form) {
    var fields = Array.prototype.slice.call(form.querySelectorAll('input, select, textarea'));

    // Restore a saved draft of the message
    var draft = store(DRAFT_KEY);
    if (draft && messageEl) messageEl.value = draft;
    updateCounter();

    fields.forEach(function (f) {
      // Validate when leaving a field; once an error shows, re-check as the user types
      f.addEventListener('blur', function () { checkField(f); });
      f.addEventListener('input', function () {
        if (f.closest('.field').classList.contains('invalid')) checkField(f);
      });
    });

    messageEl.addEventListener('input', function () {
      updateCounter();
      store(DRAFT_KEY, messageEl.value);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.textContent = '';
      status.className = 'form-status';

      var firstBad = null;
      fields.forEach(function (f) {
        if (!checkField(f) && !firstBad) firstBad = f;
      });
      if (firstBad) {
        firstBad.focus();
        status.textContent = 'Please fix the highlighted fields and try again.';
        return;
      }

      // There is no server in this project, so the message is handed to the visitor's email app.
      var nameVal = document.getElementById('name').value.trim();
      var body = 'Name: ' + nameVal + '\nEmail: ' + document.getElementById('email').value.trim() + '\n\n' + messageEl.value.trim();
      var href = 'mailto:' + RECIPIENT +
        '?subject=' + encodeURIComponent('Portfolio: ' + document.getElementById('subject').value) +
        '&body=' + encodeURIComponent(body);

      store(DRAFT_KEY, null);
      window.location.href = href;

      status.className = 'form-status ok';
      status.textContent = 'Thank you, ' + nameVal.split(' ')[0] + '. Your email app should open with the message ready to send.';
      form.reset();
      updateCounter();
      fields.forEach(function (f) { showError(f, ''); });
    });
  }
})();
