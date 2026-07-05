// =============================================================
//  app.js — Main Application Logic
//  Renders PORTFOLIO_DATA into the DOM, handles interactions
// =============================================================

'use strict';

// ── Typewriter ─────────────────────────────────────────────────
class TypeWriter {
  constructor(el, phrases, speed = 78, pauseMs = 2200) {
    this.el       = el;
    this.phrases  = phrases;
    this.speed    = speed;
    this.pauseMs  = pauseMs;
    this.pIdx     = 0;
    this.cIdx     = 0;
    this.deleting = false;
    this._tick();
  }

  _tick() {
    const phrase = this.phrases[this.pIdx];
    if (this.deleting) {
      this.el.textContent = phrase.substring(0, --this.cIdx);
    } else {
      this.el.textContent = phrase.substring(0, ++this.cIdx);
    }

    let delay = this.deleting ? this.speed * 0.45 : this.speed;

    if (!this.deleting && this.cIdx === phrase.length) {
      delay         = this.pauseMs;
      this.deleting = true;
    } else if (this.deleting && this.cIdx === 0) {
      this.deleting = false;
      this.pIdx     = (this.pIdx + 1) % this.phrases.length;
      delay         = 380;
    }

    setTimeout(() => this._tick(), delay);
  }
}

// ── Theme ──────────────────────────────────────────────────────
function initTheme() {
  const btn  = document.getElementById('theme-toggle');
  const html = document.documentElement;

  // Restore or default to dark
  const saved = localStorage.getItem('ep-theme') || 'dark';
  html.setAttribute('data-theme', saved);

  btn.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('ep-theme', next);
    // Update Three.js particle colors
    if (window._particleBg) window._particleBg.updateColors();
  });
}

// ── Navigation ─────────────────────────────────────────────────
function initNav() {
  const nav        = document.getElementById('nav');
  const hamburger  = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay    = document.getElementById('overlay');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  // Scrolled state
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // Toggle mobile drawer
  function toggleMenu(force) {
    const open = typeof force === 'boolean'
      ? force
      : !mobileMenu.classList.contains('open');
    mobileMenu.classList.toggle('open', open);
    hamburger.classList.toggle('active', open);
    overlay.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburger.addEventListener('click', () => toggleMenu());
  overlay.addEventListener('click',   () => toggleMenu(false));
  mobileLinks.forEach(l => l.addEventListener('click', () => toggleMenu(false)));
}

// ── Scroll Progress Bar ────────────────────────────────────────
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  window.addEventListener('scroll', () => {
    const total  = document.body.scrollHeight - window.innerHeight;
    const pct    = total > 0 ? (window.scrollY / total) * 100 : 0;
    bar.style.width = pct + '%';
  }, { passive: true });
}

// ── Reveal on Scroll (Intersection Observer) ───────────────────
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold:  0.1,
    rootMargin: '0px 0px -48px 0px',
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ── Active Nav Link on Scroll ──────────────────────────────────
function initActiveNavLinks() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav__links a');

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => io.observe(s));
}

// ═══ RENDER FUNCTIONS ═════════════════════════════════════════

// ── Hero ───────────────────────────────────────────────────────
function renderHero() {
  const { profile } = PORTFOLIO_DATA;
  const roles = [
    profile.role,
    'Especialista en RPA & Automatización',
    'Arquitecto de Soluciones con IA',
    'Líder Técnico & Full Stack Developer',
  ];
  const tw = document.getElementById('typewriter');
  if (tw) new TypeWriter(tw, roles);
}

// ── About ──────────────────────────────────────────────────────
function renderAbout() {
  const { profile, about } = PORTFOLIO_DATA;

  // Avatar
  const avatar = document.getElementById('avatar');
  if (avatar) {
    if (profile.photo) {
      // Clear gradient bg when real photo is provided
      avatar.style.background = 'none';
      const img = document.createElement('img');
      img.src = profile.photo;
      img.alt = profile.name;
      avatar.appendChild(img);
    }
    // Ring element (purely decorative)
    const ring = document.createElement('div');
    ring.className = 'avatar__ring';
    avatar.appendChild(ring);
  }

  // Headline
  const headline = document.getElementById('about-headline');
  if (headline) headline.textContent = about.headline;

  // Paragraphs
  const parasEl = document.getElementById('about-paragraphs');
  if (parasEl) {
    parasEl.innerHTML = about.paragraphs.map(p => `<p>${p}</p>`).join('');
  }

  // Stats
  const statsEl = document.getElementById('about-stats');
  if (statsEl) {
    statsEl.innerHTML = about.stats.map((s, i) => `
      <div class="stat reveal reveal-d${i + 1}">
        <div class="stat__value">${s.value}</div>
        <div class="stat__label">${s.label}</div>
      </div>
    `).join('');
  }
}

// ── Value Props ────────────────────────────────────────────────
function renderValueProps() {
  const grid = document.getElementById('vp-grid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.valueProps.map((v, i) => `
    <div class="vp-card reveal reveal-d${(i % 2) + 1}">
      <span class="vp-card__icon" aria-hidden="true">${v.icon}</span>
      <h3 class="vp-card__title">${v.title}</h3>
      <p class="vp-card__desc">${v.description}</p>
    </div>
  `).join('');
}

// ── Projects ───────────────────────────────────────────────────
function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = PORTFOLIO_DATA.projects.map((p, i) => `
    <div class="project-card reveal reveal-d${(i % 2) + 1}">
      <div class="project-card__media">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <span class="project-card__sector">${p.sector}</span>
      </div>
      <div class="project-card__body">
        <h3 class="project-card__title">${p.title}</h3>
        <p class="project-card__desc">${p.description}</p>
        <div class="project-card__tags">
          ${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        ${p.url ? `
          <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="project-card__link">
            Ver proyecto <span aria-hidden="true">→</span>
          </a>` : ''}
      </div>
    </div>
  `).join('');
}

// ── Experience ─────────────────────────────────────────────────
function renderExperience() {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  timeline.innerHTML = PORTFOLIO_DATA.experience.map(e => `
    <div class="timeline-item reveal">
      <div class="timeline-item__period">${e.period}</div>
      <div class="timeline-item__role">${e.role}</div>
      <div class="timeline-item__company">${e.company}</div>
      <p class="timeline-item__desc">${e.description}</p>
    </div>
  `).join('');
}

// ── Tech Stack ─────────────────────────────────────────────────
function renderTechStack() {
  const cloud = document.getElementById('tech-cloud');
  if (!cloud) return;
  const tags = PORTFOLIO_DATA.techStack;

  if (window.innerWidth >= 960) {
    // Desktop: marquee infinito
    const doubled = [...tags, ...tags];
    cloud.classList.remove('reveal');
    cloud.innerHTML = `
      <div class="tech-marquee-outer reveal">
        <div class="tech-marquee-track">
          ${doubled.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
      </div>
    `;
  } else {
    cloud.innerHTML = tags.map(t => `<span class="tech-tag">${t}</span>`).join('');
  }
}

// ── Contact ────────────────────────────────────────────────────
function renderContact() {
  const { profile } = PORTFOLIO_DATA;
  const actions = document.getElementById('contact-actions');
  if (!actions) return;

  const btns = [];

  if (profile.email) {
    btns.push(`
      <a href="mailto:${profile.email}" class="btn btn--primary">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
          <polyline points="22,6 12,13 2,6"/>
        </svg>
        ${profile.email}
      </a>`);
  }

  if (profile.linkedin) {
    btns.push(`
      <a href="${profile.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">
        LinkedIn
      </a>`);
  }

  if (profile.github) {
    btns.push(`
      <a href="${profile.github}" target="_blank" rel="noopener noreferrer" class="btn btn--outline">
        GitHub
      </a>`);
  }

  if (profile.cvUrl) {
    btns.push(`
      <a href="${profile.cvUrl}" download class="btn btn--ghost">
        ↓ Descargar CV
      </a>`);
  }

  actions.innerHTML = btns.join('');

  // Footer text
  const footer = document.getElementById('footer-text');
  if (footer) {
    footer.textContent =
      `© ${new Date().getFullYear()} ${profile.name}`;
  }
}

// ═══ EFECTOS PREMIUM DE ESCRITORIO ════════════════════════════

// ── Hero Glow ──────────────────────────────────────────────────
function initHeroGlow() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const glow = document.createElement('div');
  glow.className = 'hero__glow';
  glow.setAttribute('aria-hidden', 'true');
  hero.appendChild(glow);
}

// ── Cursor Magnético ───────────────────────────────────────────
function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.body.classList.add('has-custom-cursor');

  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);

  let mx = -200, my = -200;
  let rx = -200, ry = -200;

  document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

  (function loop() {
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(loop);
  })();

  // Estado hovered en elementos interactivos
  document.querySelectorAll('a, button, .project-card, .vp-card, .tech-tag')
    .forEach(el => {
      el.addEventListener('mouseenter', () => ring.classList.add('hovered'));
      el.addEventListener('mouseleave', () => ring.classList.remove('hovered'));
    });

  document.addEventListener('mousedown', () => ring.classList.add('clicking'));
  document.addEventListener('mouseup',   () => ring.classList.remove('clicking'));
}

// ── Tilt 3D en Cards ───────────────────────────────────────────
function initCardTilt() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  document.querySelectorAll('.project-card, .vp-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'box-shadow 0.4s var(--ease), border-color 0.4s var(--ease)';
    });

    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top)  / r.height;
      const rx = (py - 0.5) * -12;
      const ry = (px - 0.5) *  12;
      card.style.transform =
        `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition =
        'transform 0.55s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.4s var(--ease), border-color 0.4s var(--ease)';
      card.style.transform = '';
    });
  });
}

// ── Contador Animado de Estadísticas ──────────────────────────
function initStatCounter() {
  const els = document.querySelectorAll('.stat__value');
  if (!els.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const full   = el.textContent.trim();
      const num    = parseInt(full, 10);
      const suffix = full.replace(/[0-9]/g, '');
      if (isNaN(num)) return;

      const DURATION = 1400;
      const t0 = performance.now();
      (function tick(now) {
        const p = Math.min((now - t0) / DURATION, 1);
        const e = 1 - Math.pow(1 - p, 3); // ease-out cubic
        el.textContent = Math.round(e * num) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(t0);

      io.unobserve(el);
    });
  }, { threshold: 0.6 });

  els.forEach(el => io.observe(el));
}

// ── Text Line Reveal ───────────────────────────────────────────
function initTextReveal() {
  if (window.innerWidth < 960) return;

  [
    ...document.querySelectorAll('.section__title'),
    ...document.querySelectorAll('.contact__headline'),
  ].forEach(el => {
    const parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts
      .map(p => `<span class="text-line"><span class="text-line-inner">${p}</span></span>`)
      .join('');
    el.classList.add('split-title');
  });
}

// ── Bootstrap ──────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Tema & chrome de UI
  initTheme();
  initNav();
  initScrollProgress();

  // Renderizar datos en el DOM
  renderHero();
  renderAbout();
  renderValueProps();
  renderProjects();
  renderExperience();
  renderTechStack();
  renderContact();

  // Efectos premium (deben ejecutarse después del render)
  initHeroGlow();
  initTextReveal();   // modifica DOM antes que el observer

  // Animaciones de scroll
  initScrollReveal();
  initStatCounter();
  initActiveNavLinks();

  // Efectos interactivos
  initCardTilt();
  initCursor();

  // Three.js background
  if (typeof ParticleBackground !== 'undefined') {
    window._particleBg = new ParticleBackground('three-canvas');
  }
});
