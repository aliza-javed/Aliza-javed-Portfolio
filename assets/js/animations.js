/* =========================================================
   Animations engine — Aliza Javed Portfolio
   No dependencies. Respects prefers-reduced-motion.
   ========================================================= */
(function () {
  'use strict';

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  root.classList.add('js-anim');

  /* ---------- Preloader ---------- */
  function finishLoading() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
      preloader.classList.add('hide');
      setTimeout(() => preloader.remove(), 1000);
    }
    document.body.classList.add('loaded');
    startTyping();
  }

  window.addEventListener('load', () => setTimeout(finishLoading, reduceMotion ? 0 : 600));
  // Safety net in case the load event is very slow (big images, fonts)
  setTimeout(() => {
    if (!document.body.classList.contains('loaded')) finishLoading();
  }, 4000);

  document.addEventListener('DOMContentLoaded', init);

  function init() {
    splitHeroTitle();
    tagHeroPieces();
    staggerNavItems();
    setupReveals();
    setupCounters();
    setupScrollEffects();
    setupTimelineProgress();
    setupButtons();

    if (!reduceMotion) {
      setupHeroCanvas();
      if (finePointer) {
        setupTilt();
        setupMagnetic();
        setupCursor();
      }
    }
  }

  /* ---------- Hero title: split into words ---------- */
  function splitHeroTitle() {
    const title = document.querySelector('.hero-title');
    if (!title) return;
    let i = 0;
    const wrap = (text) =>
      text
        .split(/(\s+)/)
        .filter(Boolean)
        .map((part) => {
          if (/^\s+$/.test(part)) return document.createTextNode(part);
          const span = document.createElement('span');
          span.className = 'word';
          span.style.setProperty('--i', i++);
          span.textContent = part;
          return span;
        });

    Array.from(title.childNodes).forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = wrap(node.textContent);
        parts.forEach((p) => title.insertBefore(p, node));
        title.removeChild(node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        // keep the highlighted name as one animated unit
        const span = document.createElement('span');
        span.className = 'word';
        span.style.setProperty('--i', i++);
        title.insertBefore(span, node);
        span.appendChild(node);
      }
    });
  }

  function tagHeroPieces() {
    const pieces = [
      ['.hero-subtitle', 0.6],
      ['.hero-location', 0.7],
      ['.hero-description', 0.8],
      ['.hero-buttons', 1.0],
      ['.hero-stats', 1.2],
      ['.hero-image', 0.4],
      ['.scroll-indicator', 1.6],
    ];
    pieces.forEach(([sel, d]) => {
      const el = document.querySelector(sel);
      if (el) {
        el.classList.add('hero-anim');
        el.style.setProperty('--d', d + 's');
      }
    });
  }

  function staggerNavItems() {
    document.querySelectorAll('.nav-menu li').forEach((li, i) => li.style.setProperty('--i', i));
  }

  /* ---------- Typing subtitle ---------- */
  let typingStarted = false;
  function startTyping() {
    if (typingStarted) return;
    typingStarted = true;
    const el = document.querySelector('.hero-subtitle');
    if (!el) return;

    const phrases = [
      el.textContent.trim(),
      'LLM & RAG Builder',
      'AI Agents with MCP',
      'Computer Vision Developer',
      'Python & AI Mentor',
    ];

    el.setAttribute('aria-label', phrases.join(', '));
    el.innerHTML = '<span class="typed-text" aria-hidden="true"></span><span class="typed-caret" aria-hidden="true"></span>';
    const out = el.querySelector('.typed-text');

    if (reduceMotion) {
      out.textContent = phrases[0];
      return;
    }

    let p = 0;
    let c = phrases[0].length;
    let deleting = false;
    out.textContent = phrases[0];

    function tick() {
      const word = phrases[p];
      if (!deleting) {
        c++;
        out.textContent = word.slice(0, c);
        if (c >= word.length) {
          deleting = true;
          return setTimeout(tick, 1800);
        }
        return setTimeout(tick, 70 + Math.random() * 50);
      }
      c--;
      out.textContent = word.slice(0, c);
      if (c <= 0) {
        deleting = false;
        p = (p + 1) % phrases.length;
        return setTimeout(tick, 350);
      }
      setTimeout(tick, 35);
    }
    setTimeout(() => {
      deleting = true;
      tick();
    }, 2200);
  }

  /* ---------- Scroll reveal ---------- */
  function mark(selector, type, stagger = 0, groupBy) {
    document.querySelectorAll(selector).forEach((el, idx) => {
      if (el.hasAttribute('data-reveal')) return;
      const t = typeof type === 'function' ? type(el, idx) : type;
      el.setAttribute('data-reveal', t);
      let n = idx;
      if (groupBy) {
        const parent = el.closest(groupBy);
        n = parent ? Array.prototype.indexOf.call(parent.querySelectorAll(selector), el) : idx;
      }
      if (stagger) el.style.setProperty('--d', Math.min(n * stagger, 1.2) + 's');
    });
  }

  function setupReveals() {
    mark('.section-title', 'up');
    mark('.ab-visual', 'left');
    mark('.ab-text > .ab-eyebrow, .ab-text > .ab-heading, .ab-text > p, .ab-info, .ab-actions', 'up', 0.1);
    mark('.ab-card', 'pop', 0.1);
    mark('.timeline-item', (el, i) => (i % 2 === 0 ? 'left' : 'right'));
    mark('.project-card', 'up', 0.12, '.projects-grid');
    document.querySelectorAll('.project-card').forEach((el, i) => el.style.setProperty('--d', (i % 3) * 0.12 + 's'));
    mark('.skill-category', 'zoom', 0.15);
    mark('.skill-item', 'pop', 0.04, '.skill-category');
    mark('.education-item', (el, i) => (i % 2 === 0 ? 'left' : 'right'));
    mark('.certifications-title', 'up');
    mark('.certification-item', 'up', 0.08);
    mark('.contact-item', 'left', 0.1);
    mark('.contact-form', 'right', 0.2);
    mark('.footer-content', 'up');

    const items = document.querySelectorAll('[data-reveal]');

    if (reduceMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          el.classList.add('is-visible');
          io.unobserve(el);
          // Once revealed, hand control back to the element's own hover transitions
          const done = (e) => {
            if (e.target !== el || e.propertyName !== 'opacity') return;
            el.removeEventListener('transitionend', done);
            el.removeAttribute('data-reveal');
            el.style.removeProperty('--d');
          };
          el.addEventListener('transitionend', done);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );

    items.forEach((el) => io.observe(el));
  }

  /* ---------- Count-up stats ---------- */
  function setupCounters() {
    const nums = document.querySelectorAll('.stat-number');
    nums.forEach((el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^(\d+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1], 10);
      const suffix = match[2];
      if (reduceMotion) return;

      el.textContent = '0' + suffix;
      const run = () => {
        const duration = 2000;
        const start = performance.now();
        const step = (now) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
          el.textContent = Math.round(target * eased) + suffix;
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };

      const io = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          // wait until the hero entrance has played
          const wait = document.body.classList.contains('loaded') ? 300 : 1600;
          setTimeout(run, wait);
          io.disconnect();
        }
      });
      io.observe(el);
    });
  }

  /* ---------- Scroll: progress bar, navbar, back-to-top ---------- */
  function setupScrollEffects() {
    const bar = document.getElementById('scroll-progress');
    const nav = document.querySelector('.navbar');
    const navMenu = document.querySelector('.nav-menu');
    const topBtn = document.getElementById('back-to-top');
    const ring = topBtn ? topBtn.querySelector('circle') : null;
    let circumference = 0;
    if (ring) {
      circumference = 2 * Math.PI * ring.r.baseVal.value;
      ring.style.strokeDasharray = circumference;
      ring.style.strokeDashoffset = circumference;
    }

    let lastY = window.scrollY;
    let ticking = false;

    function update() {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? y / max : 0;

      if (bar) bar.style.transform = `scaleX(${progress})`;

      if (nav) {
        nav.classList.toggle('scrolled', y > 40);
        const menuOpen = navMenu && navMenu.classList.contains('active');
        const goingDown = y > lastY && y > 300;
        nav.classList.toggle('nav-hidden', goingDown && !menuOpen && !reduceMotion);
      }

      if (topBtn) {
        topBtn.classList.toggle('show', y > 500);
        if (ring) ring.style.strokeDashoffset = circumference * (1 - progress);
      }

      lastY = y;
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );
    update();

    if (topBtn) {
      topBtn.addEventListener('click', () =>
        window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
      );
    }
  }

  /* ---------- Timeline line that draws while scrolling ---------- */
  function setupTimelineProgress() {
    const timeline = document.querySelector('.timeline');
    if (!timeline) return;
    const line = document.createElement('div');
    line.className = 'timeline-progress';
    timeline.prepend(line);

    if (reduceMotion) {
      line.style.transform = 'translateX(-50%) scaleY(1)';
      return;
    }

    const update = () => {
      const rect = timeline.getBoundingClientRect();
      const vh = window.innerHeight;
      const passed = vh * 0.7 - rect.top;
      const p = Math.max(0, Math.min(1, passed / rect.height));
      line.style.transform = `translateX(-50%) scaleY(${p})`;
    };
    window.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- Buttons: ripple ---------- */
  function setupButtons() {
    document.querySelectorAll('.btn, .social-link').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        if (reduceMotion) return;
        const rect = btn.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const r = document.createElement('span');
        r.className = 'ripple';
        r.style.width = r.style.height = size + 'px';
        r.style.left = e.clientX - rect.left - size / 2 + 'px';
        r.style.top = e.clientY - rect.top - size / 2 + 'px';
        if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative';
        btn.style.overflow = 'hidden';
        btn.appendChild(r);
        setTimeout(() => r.remove(), 700);
      });
    });
  }

  /* ---------- Project card 3D tilt + spotlight ---------- */
  function setupTilt() {
    document.querySelectorAll('.project-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        if (card.hasAttribute('data-reveal')) return; // wait for reveal to finish
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        card.classList.add('tilting');
        card.style.setProperty('--mx', x * 100 + '%');
        card.style.setProperty('--my', y * 100 + '%');
        card.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 12}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-10px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.classList.remove('tilting');
        card.style.transform = '';
      });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  function setupMagnetic() {
    document.querySelectorAll('.hero-buttons .btn, .social-link, #back-to-top').forEach((el) => {
      el.classList.add('magnetic');
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        el.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transform = '';
      });
    });
  }

  /* ---------- Cursor follower ---------- */
  function setupCursor() {
    const ring = document.createElement('div');
    const dot = document.createElement('div');
    ring.className = 'cursor-ring';
    dot.className = 'cursor-dot';
    document.body.append(ring, dot);

    let mx = -100, my = -100, rx = -100, ry = -100;

    window.addEventListener('mousemove', (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px)`;
      document.body.classList.add('cursor-active');
    }, { passive: true });

    document.addEventListener('mouseleave', () => document.body.classList.remove('cursor-active'));

    const hoverSel = 'a, button, .btn, .project-card, .skill-item, .floating-element, .theme-toggle, input, textarea';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverSel)) document.body.classList.add('cursor-hover');
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverSel)) document.body.classList.remove('cursor-hover');
    });

    (function loop() {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px)`;
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- Hero neural-network particles ---------- */
  function setupHeroCanvas() {
    const canvas = document.getElementById('hero-canvas');
    const hero = document.querySelector('.hero');
    if (!canvas || !hero || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');

    let w = 0, h = 0, dpr = 1, particles = [], running = true, rafId = null;
    const mouse = { x: null, y: null };
    const LINK = 130;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = hero.clientWidth;
      h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((w * h) / 14000));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        r: Math.random() * 1.8 + 0.8,
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        if (mouse.x !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120 && dist > 0) {
            p.x += (dx / dist) * 1.2;
            p.y += (dy / dist) * 1.2;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.8)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(255,255,255,${(1 - d / LINK) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        if (mouse.x !== null) {
          const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (d < 180) {
            ctx.strokeStyle = `rgba(253,230,138,${(1 - d / 180) * 0.6})`;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      if (running) rafId = requestAnimationFrame(draw);
    }

    function start() {
      if (rafId === null && running) rafId = requestAnimationFrame(draw);
    }
    function stop() {
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
    }

    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener('mouseleave', () => {
      mouse.x = mouse.y = null;
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(resize, 200);
    });

    // Pause when hero is off-screen or tab is hidden
    new IntersectionObserver((entries) => {
      running = entries[0].isIntersecting && !document.hidden;
      running ? start() : stop();
    }).observe(hero);

    document.addEventListener('visibilitychange', () => {
      running = !document.hidden;
      running ? start() : stop();
    });

    resize();
    start();
  }
})();
