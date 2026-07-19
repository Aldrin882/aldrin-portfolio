/* Aldrin Antony — Product Owner Portfolio
   All interactions: reveal-on-scroll, scroll spy, progress bar, parallax,
   counters, cursor glow, magnetic buttons, tilt cards, case-study modal, contact form. */

(function () {
  'use strict';

  var CONFIG = {
    email: 'aldrin.connect@gmail.com'
  };

  /* ---------- Case-study modal content ---------- */
  var CASES = [
    {
      title: 'Web3 Multi-Currency Wallet Integration',
      tags: ['Web3', 'Platform', 'Payments'],
      problemFull: 'The platform needed to support secure, token-based transactions across multiple currencies — but wallet behavior, custody rules, and transaction states were undefined, and every ambiguity carried financial and security risk.',
      constraints: [
        'Zero tolerance for transactional errors or fund-state ambiguity',
        'Multiple currencies and token standards with different edge cases',
        'Engineering, security review, and business stakeholders all needed one source of truth'
      ],
      approachFull: 'I owned the wallet module end-to-end: mapped every transaction state and failure path, wrote development-ready user stories with explicit acceptance criteria for each currency flow, and sequenced delivery so custody and security fundamentals shipped before convenience features. I coordinated QA around state-transition testing rather than happy-path demos.',
      outcomes: [
        'Shipped secure multi-currency wallet and token minting flows',
        'Every transaction state documented and testable before development began',
        'No post-release incidents attributable to unspecified behavior'
      ]
    },
    {
      title: 'Checkout & Onboarding Optimization',
      tags: ['eCommerce', 'UX', 'Conversion'],
      problemFull: 'Users were dropping off during onboarding and stalling at checkout. The funnel data showed where, but not why — and the team was debating fixes based on opinion rather than evidence.',
      constraints: [
        'Live revenue flows — changes had to ship incrementally without breaking conversion',
        'Limited engineering capacity shared with platform work',
        'Every hypothesis needed KPI evidence before making the sprint'
      ],
      approachFull: 'I instrumented the funnel, turned drop-off points into concrete problem statements, and redesigned the onboarding and checkout flows step by step — each change specified in a structured PRD with measurable success criteria, prioritized with RICE against the KPI dashboard.',
      outcomes: [
        'User-flow efficiency improved 20–25% across catalog, checkout, and onboarding',
        'Onboarding completion rose measurably release over release',
        'Team decisions moved from opinion-driven to KPI-driven'
      ]
    },
    {
      title: 'Catalog & Inventory Workflow Enhancement',
      tags: ['Platform', 'Operations'],
      problemFull: 'Catalog and inventory operations relied on backend workflows that had grown organically — steps were undocumented, ownership was unclear, and operational friction was slowing every downstream team.',
      constraints: [
        'Workflows in daily production use — no downtime acceptable',
        'Tribal knowledge scattered across operations and engineering',
        'Changes had to be adopted by non-technical operators'
      ],
      approachFull: 'I mapped the existing processes end-to-end with the people running them, ran a gap analysis against how the business actually needed to operate, and re-specified the workflows into documented, owned, testable processes — then worked with engineering to implement the changes incrementally.',
      outcomes: [
        'Backend workflows optimized with measurably clearer operations',
        'Every workflow documented with a single accountable owner',
        'Reduced operational friction for downstream teams'
      ]
    },
    {
      title: 'Sprint & Release Predictability',
      tags: ['Agile', 'Execution'],
      problemFull: 'Sprints were unpredictable: requirements arrived ambiguous, mid-sprint clarifications were the norm, and defects were surfacing after release instead of before it.',
      constraints: [
        'No additional headcount — the fix had to come from process, not people',
        'Stakeholders needed reliable release dates for client commitments',
        'QA capacity was fixed, so defects had to be prevented upstream'
      ],
      approachFull: 'I rebuilt the delivery pipeline around clarity: structured backlog refinement with definition-of-ready gates, user stories with explicit acceptance criteria before sprint entry, and UAT coordinated as a planned phase rather than an afterthought. Release communication became a standing artifact stakeholders could trust.',
      outcomes: [
        'Sprint predictability improved ~25%',
        'Post-release defects down ~20% through structured UAT',
        'Stakeholders got reliable, communicated release dates every sprint'
      ]
    }
  ];

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  /* ---------- Hero particles (seeded so layout is stable) ---------- */
  var particleHost = document.getElementById('particles');
  if (particleHost) {
    var seed = 7;
    var rand = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (var i = 0; i < 16; i++) {
      var l = (4 + rand() * 92).toFixed(1), t = (8 + rand() * 78).toFixed(1), s = (2 + rand() * 3).toFixed(1);
      var d = (6 + rand() * 9).toFixed(1), dl = (rand() * 6).toFixed(1), o = (0.2 + rand() * 0.4).toFixed(2);
      var dot = document.createElement('div');
      dot.style.cssText = 'position:absolute;left:' + l + '%;top:' + t + '%;width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:rgba(159,180,255,' + o + ');animation:dotFloat ' + d + 's ease-in-out ' + dl + 's infinite alternate';
      particleHost.appendChild(dot);
    }
  }

  /* ---------- Scroll progress bar + hero parallax ---------- */
  var bar = document.getElementById('progressBar');
  var para = document.querySelector('[data-para]');
  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + '%';
    if (para && !reduced && window.scrollY < window.innerHeight) para.style.transform = 'translateY(' + window.scrollY * 0.14 + 'px)';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Reveal on scroll ---------- */
  var rvEls = document.querySelectorAll('[data-rv]');
  if (!reduced && 'IntersectionObserver' in window) {
    rvEls.forEach(function (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(26px)';
      el.style.transition = 'opacity .85s cubic-bezier(.22,1,.36,1), transform .85s cubic-bezier(.22,1,.36,1)';
      el.style.transitionDelay = (el.dataset.rvd || 0) + 'ms';
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    rvEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Animated counters ---------- */
  var cio = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      cio.unobserve(e.target);
      var target = parseFloat(e.target.dataset.target) || 0;
      var t0 = performance.now();
      (function tick(now) {
        var p = Math.min((now - t0) / 1500, 1);
        e.target.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      })(t0);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(function (el) { cio.observe(el); });

  /* ---------- Scroll spy (position-based) ---------- */
  var spyCur = null;
  function spyScroll() {
    var mark = window.innerHeight * 0.42;
    var cur = 'home';
    document.querySelectorAll('[data-sec]').forEach(function (s) {
      if (s.getBoundingClientRect().top <= mark) cur = s.dataset.sec;
    });
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) cur = 'contact';
    if (cur === spyCur) return;
    spyCur = cur;
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      a.style.color = a.dataset.nav === cur ? '#EDF0F7' : 'rgba(237,240,247,.62)';
    });
    document.querySelectorAll('[data-navline]').forEach(function (l) {
      l.style.opacity = l.dataset.navline === cur ? '1' : '0';
    });
  }
  window.addEventListener('scroll', spyScroll, { passive: true });
  spyScroll();

  /* ---------- Cursor glow ---------- */
  var glow = document.getElementById('cursorGlow');
  if (finePointer && !reduced && glow) {
    var tx = -600, ty = -600, gx = tx, gy = ty;
    window.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY; glow.style.opacity = '1';
    }, { passive: true });
    (function loop() {
      gx += (tx - gx) * 0.11; gy += (ty - gy) * 0.11;
      glow.style.transform = 'translate3d(' + (gx - 260) + 'px,' + (gy - 260) + 'px,0)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Magnetic buttons + tilt cards ---------- */
  if (finePointer && !reduced) {
    document.querySelectorAll('[data-mag]').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect();
        btn.style.transition = 'transform .08s linear';
        btn.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.18 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.22 + 'px)';
      });
      btn.addEventListener('mouseleave', function () {
        btn.style.transition = 'transform .35s cubic-bezier(.22,1,.36,1)';
        btn.style.transform = 'translate(0,0)';
      });
    });
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.style.willChange = 'transform';
      card.style.transition = 'transform .25s ease-out';
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var rx = ((e.clientY - r.top) / r.height - 0.5) * -4.5;
        var ry = ((e.clientX - r.left) / r.width - 0.5) * 4.5;
        card.style.transform = 'perspective(950px) rotateX(' + rx + 'deg) rotateY(' + ry + 'deg)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg)';
      });
    });
  }

  /* ---------- Case-study modal ---------- */
  var overlay = document.getElementById('caseOverlay');
  var panel = document.getElementById('casePanel');
  var msTimer = null;

  function fillModal(c) {
    document.getElementById('cmTitle').textContent = c.title;
    document.getElementById('cmTags').innerHTML = c.tags.map(function (t) {
      return '<span style="padding:5px 12px;border-radius:99px;font-size:11px;font-weight:700;letter-spacing:.06em;background:rgba(143,176,255,.08);border:1px solid rgba(143,176,255,.22);color:#9FB4FF">' + t + '</span>';
    }).join('');
    document.getElementById('cmProblem').textContent = c.problemFull;
    document.getElementById('cmConstraints').innerHTML = c.constraints.map(function (cn) {
      return '<div style="display:flex;gap:11px;font-size:14.5px;line-height:1.6;color:rgba(237,240,247,.7)"><span style="flex:none;width:5px;height:5px;border-radius:50%;background:#9FB4FF;margin-top:8px"></span>' + cn + '</div>';
    }).join('');
    document.getElementById('cmApproach').textContent = c.approachFull;
    document.getElementById('cmOutcomes').innerHTML = c.outcomes.map(function (o) {
      return '<div style="display:flex;gap:11px;font-size:15px;line-height:1.55;font-weight:500;color:rgba(237,240,247,.88)"><span style="flex:none;width:6px;height:6px;border-radius:50%;background:#7DE7F7;margin-top:8px"></span>' + o + '</div>';
    }).join('');
  }

  function openCase(i) {
    var c = CASES[i];
    if (!c || !overlay || !panel) return;
    fillModal(c);
    document.body.style.overflow = 'hidden';
    overlay.style.pointerEvents = 'auto';
    panel.scrollTop = 0;
    var parts = panel.querySelectorAll('[data-ms]');
    parts.forEach(function (p) {
      p.style.opacity = '0';
      p.style.transform = 'translateY(22px)';
      p.style.transition = 'none';
    });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        overlay.style.opacity = '1';
        panel.style.opacity = '1';
        panel.style.transform = 'translateY(0) scale(1)';
        parts.forEach(function (p, j) {
          var delay = 140 + j * 75;
          p.style.transition = 'opacity .6s cubic-bezier(.22,1,.36,1) ' + delay + 'ms, transform .6s cubic-bezier(.22,1,.36,1) ' + delay + 'ms';
          p.style.opacity = '1';
          p.style.transform = 'translateY(0)';
        });
        clearTimeout(msTimer);
        msTimer = setTimeout(function () {
          parts.forEach(function (p) { p.style.transform = ''; p.style.transition = ''; });
        }, 140 + parts.length * 75 + 650);
      });
    });
    document.addEventListener('keydown', onEsc);
  }

  function closeCase() {
    if (!overlay || !panel) return;
    document.removeEventListener('keydown', onEsc);
    overlay.style.opacity = '0';
    panel.style.opacity = '0';
    panel.style.transform = 'translateY(26px) scale(.96)';
    document.body.style.overflow = '';
    setTimeout(function () { overlay.style.pointerEvents = 'none'; }, 450);
  }

  function onEsc(e) { if (e.key === 'Escape') closeCase(); }

  document.querySelectorAll('[data-case]').forEach(function (card) {
    card.addEventListener('click', function () { openCase(parseInt(card.dataset.case, 10)); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCase(parseInt(card.dataset.case, 10)); }
    });
  });
  if (overlay) overlay.addEventListener('click', function (e) { if (e.target === overlay) closeCase(); });
  var closeBtn = document.getElementById('caseClose');
  if (closeBtn) closeBtn.addEventListener('click', closeCase);

  /* ---------- Contact form (mailto) ---------- */
  var sendBtn = document.getElementById('cfSend');
  if (sendBtn) {
    sendBtn.addEventListener('click', function () {
      var n = (document.getElementById('cfName') || {}).value || '';
      var f = (document.getElementById('cfEmail') || {}).value || '';
      var m = (document.getElementById('cfMsg') || {}).value || '';
      var subject = encodeURIComponent('Portfolio contact' + (n ? ' — ' + n : ''));
      var body = encodeURIComponent(m + (n || f ? '\n\n— ' + n + (f ? ' (' + f + ')' : '') : ''));
      window.location.href = 'mailto:' + CONFIG.email + '?subject=' + subject + '&body=' + body;
    });
  }
})();


/* ---------- Mobile menu ---------- */
(function () {
  'use strict';
  var btn = document.getElementById('menuBtn');
  var menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  var b1 = document.getElementById('mb1'), b2 = document.getElementById('mb2');
  var open = false;
  function openMenu() {
    open = true;
    document.body.style.overflow = 'hidden';
    menu.style.pointerEvents = 'auto';
    var links = menu.querySelectorAll('a');
    links.forEach(function (l) { l.style.opacity = '0'; l.style.transform = 'translateY(16px)'; l.style.transition = 'none'; });
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        menu.style.opacity = '1';
        links.forEach(function (l, i) {
          var d = 60 + i * 45;
          l.style.transition = 'opacity .5s cubic-bezier(.22,1,.36,1) ' + d + 'ms, transform .5s cubic-bezier(.22,1,.36,1) ' + d + 'ms';
          l.style.opacity = '1'; l.style.transform = 'translateY(0)';
        });
      });
    });
    b1.style.transform = 'translateY(4px) rotate(45deg)';
    b2.style.transform = 'translateY(-4px) rotate(-45deg)';
  }
  function closeMenu() {
    open = false;
    document.body.style.overflow = '';
    menu.style.opacity = '0';
    setTimeout(function () { menu.style.pointerEvents = 'none'; }, 400);
    b1.style.transform = ''; b2.style.transform = '';
  }
  btn.addEventListener('click', function () { open ? closeMenu() : openMenu(); });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && open) closeMenu(); });
})();
