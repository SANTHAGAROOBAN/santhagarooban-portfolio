(function () {
  'use strict';

  function api() {
    return window.PortfolioAPI;
  }

  function esc(v) {
    const app = api();
    return app && app.escapeHtml ? app.escapeHtml(v) : String(v);
  }

  function initCursorRing() {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    dot.setAttribute('aria-hidden', 'true');

    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.setAttribute('aria-hidden', 'true');

    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = null;

    const interactiveSelector = 'a, button, input, textarea, [role="button"], .project-card, .post-card, .bento-tile';

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      if (Math.hypot(targetX - ringX, targetY - ringY) > 0.2) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    document.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch') return;
        targetX = event.clientX;
        targetY = event.clientY;
        dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
        dot.classList.add('is-visible');
        ring.classList.add('is-visible');
        const hoverEl = event.target.closest && event.target.closest(interactiveSelector);
        dot.classList.toggle('is-hovering', Boolean(hoverEl));
        ring.classList.toggle('is-hovering', Boolean(hoverEl));
        if (!rafId) rafId = window.requestAnimationFrame(tick);
      },
      { passive: true }
    );

    document.addEventListener('pointerleave', () => {
      dot.classList.remove('is-visible');
      ring.classList.remove('is-visible');
    });
  }

  let bentoEl = null;
  let bentoBuilt = false;

  const BENTO_LOCALES = {
    en: { dir: 'ltr', text: 'Unified IT Management — Centralised enterprise web governance.' },
    ar: { dir: 'rtl', text: 'إدارة موحدة لتقنية المعلومات — حوكمة ويب مركزية للمؤسسات.' },
    zh: { dir: 'ltr', text: '统一 IT 运维管理 — 助力全球企业站点高效发布。' },
    vi: { dir: 'ltr', text: 'Quản lý CNTT hợp nhất — Vận hành web doanh nghiệp toàn cầu.' },
    id: { dir: 'ltr', text: 'Manajemen TI Terpadu — Tata kelola web perusahaan global.' }
  };

  function buildBento() {
    if (bentoBuilt) return;
    bentoEl = document.getElementById('bento-shell');
    const app = api();
    if (!bentoEl || !app) return;
    const d = app.data;

    bentoEl.innerHTML = `
      <div class="container">
        <div class="bento-grid">
          <section class="bento-tile bento-span-2">
            <div class="status-pill" style="margin-bottom:0;align-self:flex-start;">
              <span class="status-dot" aria-hidden="true"></span>
              <span>${esc(d.profile.statusText)}</span>
            </div>
            <h1 class="bento-hero-title">${esc(d.profile.name)}</h1>
            <p class="bento-hero-role">${esc(d.profile.role)} · ManageEngine Webmaster (Zoho Corp.)</p>
            <p class="bento-hero-bio">${esc(d.profile.heroSummary)}</p>
            <div class="bento-cta-stack">
              <button type="button" class="btn btn-sm btn-primary" id="bento-classic-btn">Full Scrolling View →</button>
              <button type="button" class="btn btn-sm btn-secondary" id="bento-os-btn">Launch OS Mode</button>
              <button type="button" class="btn btn-sm btn-outline" id="bento-resume-btn">Preview Resume</button>
            </div>
          </section>

          <section class="bento-tile" style="justify-content:center;">
            <span class="section-eyebrow" style="align-self:flex-start;">Scale</span>
            <div class="bento-big-stat">5,000+</div>
            <p class="bento-tile-sub">Enterprise web pages built, governed &amp; deployed</p>
            <div class="chip-list">
              <span class="chip chip-subtle">Drupal</span>
              <span class="chip chip-subtle">OpenCms</span>
              <span class="chip chip-subtle">HTML5</span>
              <span class="chip chip-subtle">CSS3</span>
              <span class="chip chip-subtle">ES6+</span>
            </div>
          </section>

          <section class="bento-tile">
            <h2 class="bento-tile-title">4 Global Markets</h2>
            <p class="bento-tile-sub">Click a locale to test live direction &amp; typography:</p>
            <div class="bento-locale-grid" role="group" aria-label="Bento locale preview">
              <button type="button" class="bento-locale-pill is-active" data-bento-loc="ar">AR · RTL</button>
              <button type="button" class="bento-locale-pill" data-bento-loc="zh">ZH · 中文</button>
              <button type="button" class="bento-locale-pill" data-bento-loc="vi">VI · Tiếng Việt</button>
              <button type="button" class="bento-locale-pill" data-bento-loc="id">ID · Indonesia</button>
            </div>
            <div class="bento-locale-sample" id="bento-locale-sample" dir="rtl">${esc(BENTO_LOCALES.ar.text)}</div>
          </section>

          <section class="bento-tile">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
              <h2 class="bento-tile-title">visual-regression.diff</h2>
              <span class="code-badge">LIVE</span>
            </div>
            <div class="diff-viewport" id="bento-diff-vp" style="--split:50%;height:132px;">
              <div class="diff-layer diff-layer-before" style="padding:10px;gap:6px;">
                <div class="diff-mock-nav" style="padding:4px 8px;">
                  <span class="diff-mock-brand" style="font-size:0.62rem;">baseline</span>
                  <span class="diff-mock-tag" style="font-size:0.56rem;">OK</span>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;flex:1;">
                  <span class="diff-mock-btn" style="margin:0;padding:4px 9px;font-size:0.62rem;">Start Trial</span>
                  <div class="diff-bar" style="width:42%;"></div>
                </div>
              </div>
              <div class="diff-layer diff-layer-after show-highlights" style="padding:10px;gap:6px;">
                <div class="diff-mock-nav" style="padding:4px 8px;">
                  <span class="diff-mock-brand" style="font-size:0.62rem;">candidate</span>
                  <span class="diff-mock-tag is-diff" style="font-size:0.56rem;">DIFF</span>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;flex:1;">
                  <span class="diff-mock-btn" style="margin:0;padding:4px 9px;font-size:0.62rem;">Start Trial</span>
                  <div class="diff-bar diff-bar-shift" style="width:42%;"></div>
                </div>
              </div>
              <div class="diff-divider" aria-hidden="true"><span class="diff-handle" style="width:24px;height:24px;font-size:0.6rem;">⇄</span></div>
              <input type="range" min="6" max="94" value="50" class="diff-range" id="bento-diff-range" aria-label="Drag visual diff preview">
            </div>
            <p class="bento-tile-sub">Playwright + pixelmatch batch URL audits</p>
          </section>

          <section class="bento-tile">
            <span class="section-eyebrow" style="align-self:flex-start;">2+ Years · B.E. CSE (2024)</span>
            <h2 class="bento-tile-title">Pinakin InfoTech → Zoho Corp.</h2>
            <p class="bento-tile-sub">AI-driven webpage localisation while preserving DOM structure:</p>
            <div class="bento-pipeline" aria-label="Translation pipeline flow">
              <span class="bento-node">HTML</span>
              <span aria-hidden="true">→</span>
              <span class="bento-node bento-node-accent">OpenAI</span>
              <span aria-hidden="true">→</span>
              <span class="bento-node">ZH DOM</span>
            </div>
          </section>

          <section class="bento-tile bento-span-2">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
              <h2 class="bento-tile-title">Flagship Projects &amp; Core Stack</h2>
              <span class="bento-tile-sub">Click any card to open its interactive demo</span>
            </div>
            <div class="bento-proj-row">
              ${d.projects
                .map(
                  (p) => `
                  <button type="button" class="bento-proj-card" data-bento-proj="${esc(p.id)}">
                    <span class="bento-proj-tag">${esc(p.category)}</span>
                    <span class="bento-proj-name">${esc(p.title)}</span>
                  </button>`
                )
                .join('')}
            </div>
            <div class="chip-list">
              ${['React.js', 'Node.js', 'Playwright', 'pixelmatch', 'Python', 'OpenAI API', 'jQuery', 'Bash / SSH']
                .map((s) => `<span class="chip chip-subtle">${esc(s)}</span>`)
                .join('')}
            </div>
          </section>

          <section class="bento-tile">
            <h2 class="bento-tile-title">Let’s build something reliable</h2>
            <p class="bento-tile-sub">${esc(d.profile.email)} · ${esc(d.profile.location)}</p>
            <div class="bento-cta-stack">
              <button type="button" class="btn btn-sm btn-primary" id="bento-contact-btn">Send Message</button>
              <button type="button" class="btn btn-sm btn-outline" id="bento-copy-btn">Copy Email</button>
            </div>
          </section>
        </div>
      </div>
    `;

    bentoEl.querySelector('#bento-classic-btn').addEventListener('click', () => exitBentoMode(false));
    bentoEl.querySelector('#bento-os-btn').addEventListener('click', () => {
      exitBentoMode(true);
      if (window.PortfolioOS && typeof window.PortfolioOS.enter === 'function') {
        window.PortfolioOS.enter();
      }
    });
    bentoEl.querySelector('#bento-resume-btn').addEventListener('click', (e) => {
      if (window.PortfolioFeatures && typeof window.PortfolioFeatures.openResumeModal === 'function') {
        window.PortfolioFeatures.openResumeModal(e.currentTarget);
      }
    });
    bentoEl.querySelector('#bento-copy-btn').addEventListener('click', () => app.copyEmail());
    bentoEl.querySelector('#bento-contact-btn').addEventListener('click', () => {
      exitBentoMode(false);
      setTimeout(() => {
        const contact = document.getElementById('contact');
        if (contact) contact.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    });

    const diffVp = bentoEl.querySelector('#bento-diff-vp');
    const diffRange = bentoEl.querySelector('#bento-diff-range');
    if (diffVp && diffRange) {
      diffRange.addEventListener('input', () => {
        diffVp.style.setProperty('--split', `${diffRange.value}%`);
      });
    }

    const locSample = bentoEl.querySelector('#bento-locale-sample');
    bentoEl.querySelectorAll('[data-bento-loc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-bento-loc');
        const info = BENTO_LOCALES[key];
        if (!info || !locSample) return;
        locSample.setAttribute('dir', info.dir);
        locSample.textContent = info.text;
        bentoEl.querySelectorAll('[data-bento-loc]').forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    bentoEl.querySelectorAll('[data-bento-proj]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-bento-proj');
        const project = d.projects.find((p) => p.id === id);
        if (project) app.openProjectModal(project, btn);
      });
    });

    bentoBuilt = true;
  }

  function enterBentoMode(persist) {
    if (window.PortfolioOS && typeof window.PortfolioOS.exitSilent === 'function') {
      window.PortfolioOS.exitSilent();
    }
    buildBento();
    if (!bentoEl) return;
    bentoEl.hidden = false;
    document.body.classList.add('bento-mode-active');
    const toggleBtn = document.getElementById('bento-mode-toggle');
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'true');
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (persist !== false) {
      const app = api();
      if (app) app.showToast('Switched to Bento Grid View.');
    }
  }

  function exitBentoMode(silent) {
    if (!bentoEl) return;
    bentoEl.hidden = true;
    const heroEl = document.getElementById('hero');
    if (heroEl) heroEl.classList.add('is-settled');
    document.body.classList.remove('bento-mode-active');
    const toggleBtn = document.getElementById('bento-mode-toggle');
    if (toggleBtn) toggleBtn.setAttribute('aria-pressed', 'false');
    if (!silent) {
      const app = api();
      if (app) app.showToast('Switched back to Classic Web View.');
    }
  }

  function toggleBentoMode() {
    if (document.body.classList.contains('bento-mode-active')) {
      exitBentoMode(false);
    } else {
      enterBentoMode(true);
    }
  }

  window.PortfolioBento = {
    enter: () => enterBentoMode(true),
    exit: () => exitBentoMode(false),
    exitSilent: () => exitBentoMode(true),
    toggle: toggleBentoMode,
    refresh: () => {
      if (!bentoBuilt || !bentoEl) return;
      bentoBuilt = false;
      buildBento();
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initCursorRing();

    const bentoBtn = document.getElementById('bento-mode-toggle');
    const mobileBentoBtn = document.getElementById('mobile-bento-btn');
    const closeDrawer = () => {
      const menuToggle = document.getElementById('menu-toggle');
      const mobileNav = document.getElementById('mobile-nav');
      if (mobileNav && !mobileNav.hidden) mobileNav.hidden = true;
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
      }
    };

    if (bentoBtn) bentoBtn.addEventListener('click', toggleBentoMode);
    if (mobileBentoBtn) {
      mobileBentoBtn.addEventListener('click', () => {
        closeDrawer();
        enterBentoMode(true);
      });
    }
  });
})();
