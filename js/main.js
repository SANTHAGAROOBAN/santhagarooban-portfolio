(function () {
  'use strict';

  const DATA = window.PORTFOLIO_DATA || typeof PORTFOLIO_DATA !== 'undefined' ? PORTFOLIO_DATA : null;
  if (!DATA) return;

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ICONS = {
    code: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    layers: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    cpu: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>',
    terminal: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
    arrowRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    github: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    linkedin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    external: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeUrl(raw) {
    const value = String(raw || '').trim();
    if (!value) return '';
    if (/^(https?:|mailto:|tel:)/i.test(value)) return value;
    if (/^[a-zA-Z0-9._-]+(?:\/[a-zA-Z0-9._-]+)*$/.test(value)) return value;
    return '';
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('is-visible');
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3200);
  }

  const ACCENT_PRESETS = [
    {
      id: 'cyan',
      label: 'Cyan',
      dark: { accent: '#22d3ee', strong: '#06b6d4', secondary: '#818cf8' },
      light: { accent: '#0891b2', strong: '#0e7490', secondary: '#4f46e5' }
    },
    {
      id: 'emerald',
      label: 'Emerald',
      dark: { accent: '#34d399', strong: '#10b981', secondary: '#22d3ee' },
      light: { accent: '#059669', strong: '#047857', secondary: '#0891b2' }
    },
    {
      id: 'violet',
      label: 'Violet',
      dark: { accent: '#a78bfa', strong: '#8b5cf6', secondary: '#f472b6' },
      light: { accent: '#7c3aed', strong: '#6d28d9', secondary: '#db2777' }
    },
    {
      id: 'amber',
      label: 'Amber',
      dark: { accent: '#fbbf24', strong: '#f59e0b', secondary: '#fb923c' },
      light: { accent: '#b45309', strong: '#92400e', secondary: '#c2410c' }
    },
    {
      id: 'rose',
      label: 'Rose',
      dark: { accent: '#fb7185', strong: '#f43f5e', secondary: '#c084fc' },
      light: { accent: '#e11d48', strong: '#be123c', secondary: '#7c3aed' }
    },
    {
      id: 'blue',
      label: 'Blue',
      dark: { accent: '#60a5fa', strong: '#3b82f6', secondary: '#38bdf8' },
      light: { accent: '#2563eb', strong: '#1d4ed8', secondary: '#0284c7' }
    }
  ];

  let activeAccentRGB = '34, 211, 238';
  let currentAccentChoice = { mode: 'preset', value: 'cyan' };

  function hexToRgbObj(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
    if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
    return {
      r: parseInt(full.slice(0, 2), 16),
      g: parseInt(full.slice(2, 4), 16),
      b: parseInt(full.slice(4, 6), 16)
    };
  }

  function rgbToHsl(r, g, b) {
    const rn = r / 255;
    const gn = g / 255;
    const bn = b / 255;
    const max = Math.max(rn, gn, bn);
    const min = Math.min(rn, gn, bn);
    let h = 0;
    let s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case rn: h = (gn - bn) / d + (gn < bn ? 6 : 0); break;
        case gn: h = (bn - rn) / d + 2; break;
        case bn: h = (rn - gn) / d + 4; break;
      }
      h /= 6;
    }
    return { h: h * 360, s: s * 100, l: l * 100 };
  }

  function hslToHex(h, s, l) {
    const hn = ((h % 360) + 360) % 360;
    const sn = Math.min(100, Math.max(0, s)) / 100;
    const ln = Math.min(100, Math.max(0, l)) / 100;
    const c = (1 - Math.abs(2 * ln - 1)) * sn;
    const x = c * (1 - Math.abs(((hn / 60) % 2) - 1));
    const m = ln - c / 2;
    let r = 0; let g = 0; let b = 0;
    if (hn < 60) { r = c; g = x; }
    else if (hn < 120) { r = x; g = c; }
    else if (hn < 180) { g = c; b = x; }
    else if (hn < 240) { g = x; b = c; }
    else if (hn < 300) { r = x; b = c; }
    else { r = c; b = x; }
    const toHex = (v) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  }

  function applyAccent(choice, persist) {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const root = document.documentElement;
    currentAccentChoice = choice;

    let accentHex;
    let strongHex;
    let secondaryHex;

    if (choice.mode === 'custom' && hexToRgbObj(choice.value)) {
      const rgb = hexToRgbObj(choice.value);
      const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
      accentHex = isLight ? hslToHex(hsl.h, Math.max(55, hsl.s), Math.min(46, Math.max(30, hsl.l))) : choice.value;
      strongHex = hslToHex(hsl.h, Math.min(95, hsl.s + 6), Math.max(22, (isLight ? Math.min(38, hsl.l) : hsl.l) - 10));
      secondaryHex = hslToHex(hsl.h + 44, Math.min(90, Math.max(60, hsl.s)), isLight ? 48 : 68);
    } else {
      const preset = ACCENT_PRESETS.find((p) => p.id === choice.value) || ACCENT_PRESETS[0];
      const palette = isLight ? preset.light : preset.dark;
      accentHex = palette.accent;
      strongHex = palette.strong;
      secondaryHex = palette.secondary;
    }

    const aRgb = hexToRgbObj(accentHex) || { r: 34, g: 211, b: 238 };
    const sRgb = hexToRgbObj(secondaryHex) || { r: 129, g: 140, b: 248 };
    activeAccentRGB = `${aRgb.r}, ${aRgb.g}, ${aRgb.b}`;

    root.style.setProperty('--accent', accentHex);
    root.style.setProperty('--accent-strong', strongHex);
    root.style.setProperty('--accent-rgb', activeAccentRGB);
    root.style.setProperty('--accent-secondary', secondaryHex);
    root.style.setProperty('--accent-secondary-rgb', `${sRgb.r}, ${sRgb.g}, ${sRgb.b}`);

    const hexLabel = document.getElementById('accent-hex-label');
    const colorInput = document.getElementById('accent-custom-input');
    if (hexLabel) hexLabel.textContent = accentHex.toUpperCase();
    if (colorInput && /^#[0-9a-fA-F]{6}$/.test(accentHex)) colorInput.value = accentHex;

    document.querySelectorAll('.preset-btn').forEach((btn) => {
      const active = choice.mode === 'preset' && btn.getAttribute('data-preset') === choice.value;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (persist) {
      try {
        localStorage.setItem('sd-accent', JSON.stringify(choice));
      } catch (err) {

      }
    }
  }

  function initAccentPicker() {
    const toggleBtn = document.getElementById('accent-toggle');
    const popover = document.getElementById('accent-popover');
    const grid = document.getElementById('accent-preset-grid');
    const colorInput = document.getElementById('accent-custom-input');
    const resetBtn = document.getElementById('accent-reset-btn');
    if (!toggleBtn || !popover || !grid) return;

    grid.innerHTML = ACCENT_PRESETS.map(
      (preset) => `
      <button type="button" class="preset-btn" data-preset="${escapeHtml(preset.id)}" style="--swatch: ${preset.dark.accent}; --swatch-2: ${preset.dark.secondary};" aria-pressed="false">
        <span class="preset-swatch" aria-hidden="true"></span>
        <span>${escapeHtml(preset.label)}</span>
      </button>`
    ).join('');

    let saved = null;
    try {
      const raw = localStorage.getItem('sd-accent');
      if (raw) saved = JSON.parse(raw);
    } catch (err) {
      saved = null;
    }

    if (saved && (saved.mode === 'preset' || saved.mode === 'custom') && saved.value) {
      applyAccent(saved, false);
    } else {
      applyAccent({ mode: 'preset', value: 'cyan' }, false);
    }

    const closePopover = () => {
      popover.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
    };

    toggleBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = popover.hidden;
      popover.hidden = !willOpen;
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
    });

    grid.querySelectorAll('.preset-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-preset') || 'cyan';
        applyAccent({ mode: 'preset', value: id }, true);
        const label = btn.textContent.trim();
        showToast(`UI color switched to ${label}.`);
      });
    });

    if (colorInput) {
      colorInput.addEventListener('input', () => {
        applyAccent({ mode: 'custom', value: colorInput.value }, true);
      });
      colorInput.addEventListener('change', () => {
        showToast(`Custom UI color applied (${colorInput.value.toUpperCase()}).`);
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        applyAccent({ mode: 'preset', value: 'cyan' }, true);
        showToast('UI color reset to default Cyan.');
      });
    }

    document.addEventListener('click', (event) => {
      if (!popover.hidden && !popover.contains(event.target) && !toggleBtn.contains(event.target)) {
        closePopover();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !popover.hidden) {
        closePopover();
        toggleBtn.focus();
      }
    });
  }

  function applyTheme(theme) {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#050811' : '#f4f7fc');
    }
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      const next = theme === 'dark' ? 'light' : 'dark';
      toggleBtn.setAttribute('aria-label', `Switch to ${next} theme`);
      toggleBtn.setAttribute('title', `Switch to ${next} mode`);
    }
    if (typeof applyAccent === 'function') {
      applyAccent(currentAccentChoice, false);
    }
  }

  function initTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current);

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const active = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        toggleBtn.classList.remove('is-spinning');
        void toggleBtn.offsetWidth;
        toggleBtn.classList.add('is-spinning');
        applyTheme(active);
        try {
          localStorage.setItem('sd-theme', active);
        } catch (err) {

        }
      });
    }

    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = (event) => {
        let saved = null;
        try {
          saved = localStorage.getItem('sd-theme');
        } catch (err) {
          saved = null;
        }
        if (!saved) {
          applyTheme(event.matches ? 'dark' : 'light');
        }
      };
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', onChange);
      }
    }
  }

  function initNavigation() {
    const header = document.getElementById('site-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');

    const updateScrolled = () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 12);
      }
    };
    window.addEventListener('scroll', updateScrolled, { passive: true });
    updateScrolled();

    const closeMobileMenu = () => {
      if (!menuToggle || !mobileNav) return;
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      mobileNav.hidden = true;
    };

    if (menuToggle && mobileNav) {
      menuToggle.addEventListener('click', () => {
        const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!isOpen));
        menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
        mobileNav.hidden = isOpen;
      });

      mobileNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeMobileMenu);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !mobileNav.hidden) {
          closeMobileMenu();
          menuToggle.focus();
        }
      });

      window.addEventListener('resize', () => {
        if (window.innerWidth > 1320) closeMobileMenu();
      });
    }

    const navLinks = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
    const sections = Array.from(document.querySelectorAll('main section[id]')).filter(
      (section) => section.id !== 'hero'
    );

    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              const matches = link.getAttribute('href') === `#${id}`;
              link.classList.toggle('is-active', matches);
            });
          });
        },
        { rootMargin: '-25% 0px -60% 0px', threshold: 0.05 }
      );
      sections.forEach((section) => observer.observe(section));
    }
  }

  function renderProfile() {
    const p = DATA.profile;
    const setText = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };

    setText('hero-status', p.statusText);
    setText('hero-name', p.name);
    setText('hero-role', p.role);
    setText('hero-summary', p.heroSummary);
    setText('contact-location', p.location);

    const emailEl = document.getElementById('contact-email');
    if (emailEl) {
      emailEl.textContent = p.email;
      emailEl.href = `mailto:${p.email}`;
    }

    const phoneEl = document.getElementById('contact-phone');
    if (phoneEl) {
      phoneEl.textContent = p.phone;
      phoneEl.href = `tel:${p.phoneHref}`;
    }

    const highlightsEl = document.getElementById('hero-highlights');
    if (highlightsEl) {
      highlightsEl.innerHTML = DATA.highlights
        .map(
          (item) => `
          <div class="highlight-item">
            <div class="highlight-value">${escapeHtml(item.value)}</div>
            <div class="highlight-label">${escapeHtml(item.label)}</div>
          </div>`
        )
        .join('');
    }

    const factsEl = document.getElementById('quick-facts');
    if (factsEl) {
      factsEl.innerHTML = p.quickFacts
        .map(
          (fact) => `
          <div class="fact-row">
            <dt>${escapeHtml(fact.label)}</dt>
            <dd>${escapeHtml(fact.value)}</dd>
          </div>`
        )
        .join('');
    }

    const narrativeEl = document.getElementById('about-narrative');
    if (narrativeEl) {
      narrativeEl.innerHTML = p.aboutParagraphs
        .map((para) => `<p>${escapeHtml(para)}</p>`)
        .join('');
    }

    const socialContainer = document.getElementById('social-links');
    if (socialContainer) {
      const configured = (p.socialLinks || []).filter((s) => safeUrl(s.url));
      if (configured.length) {
        socialContainer.innerHTML = configured
          .map(
            (s) => `
            <a href="${escapeHtml(safeUrl(s.url))}" class="social-link" target="_blank" rel="noopener noreferrer">
              ${ICONS[s.icon] || ICONS.external}
              <span>${escapeHtml(s.label)}</span>
            </a>`
          )
          .join('');
      } else {
        socialContainer.remove();
      }
    }

    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  function renderSkills() {
    const grid = document.getElementById('skills-grid');
    if (!grid) return;
    grid.innerHTML = DATA.skillGroups
      .map(
        (group) => `
        <article class="surface-card skill-card reveal">
          <div class="skill-card-header">
            <div class="skill-icon">${ICONS[group.icon] || ICONS.code}</div>
            <div>
              <h3 class="skill-card-title">${escapeHtml(group.title)}</h3>
              <p class="skill-card-desc">${escapeHtml(group.description)}</p>
            </div>
          </div>
          <div class="chip-list">
            ${group.skills.map((skill) => `<span class="chip">${escapeHtml(skill)}</span>`).join('')}
          </div>
        </article>`
      )
      .join('');
  }

  function renderTimeline() {
    const container = document.getElementById('timeline');
    if (!container) return;
    container.innerHTML = DATA.timeline
      .map((item) => {
        const isEdu = item.type === 'education';
        return `
        <article class="surface-card timeline-item reveal">
          <span class="timeline-marker ${isEdu ? 'is-education' : ''}" aria-hidden="true"></span>
          <div class="timeline-header">
            <div>
              <span class="timeline-badge ${isEdu ? 'is-education' : ''}">${escapeHtml(item.badge)}</span>
              <h3 class="timeline-role">${escapeHtml(item.title)}</h3>
              <p class="timeline-org">${escapeHtml(item.organization)}</p>
              ${item.subtext ? `<p class="timeline-client">${escapeHtml(item.subtext)}</p>` : ''}
            </div>
            <span class="timeline-period">${escapeHtml(item.period)}</span>
          </div>
          <ul class="bullet-list">
            ${item.highlights.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join('')}
          </ul>
          <div class="chip-list timeline-tags">
            ${item.tags.map((tag) => `<span class="chip chip-subtle">${escapeHtml(tag)}</span>`).join('')}
          </div>
        </article>`;
      })
      .join('');
  }

  let activeProjectCategory = 'All';

  function renderProjectFilters() {
    const bar = document.getElementById('project-filters');
    if (!bar) return;
    bar.innerHTML = DATA.projectCategories
      .map((cat) => {
        const active = cat === activeProjectCategory;
        return `<button type="button" class="filter-btn ${active ? 'is-active' : ''}" data-category="${escapeHtml(cat)}" aria-pressed="${active}">${escapeHtml(cat)}</button>`;
      })
      .join('');

    bar.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeProjectCategory = btn.getAttribute('data-category') || 'All';
        renderProjectFilters();
        renderProjects(true);
      });
    });
  }

  function renderProjects(skipReveal) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const filtered =
      activeProjectCategory === 'All'
        ? DATA.projects
        : DATA.projects.filter((project) => project.category === activeProjectCategory);

    grid.innerHTML = filtered
      .map(
        (project, index) => `
        <article class="surface-card project-card reveal ${skipReveal || prefersReducedMotion ? 'is-visible' : ''} ${skipReveal && !prefersReducedMotion ? 'is-filtered-in' : ''}" style="--stagger-delay: ${index * 90}ms;" tabindex="0" role="button" data-project-id="${escapeHtml(project.id)}" aria-label="View case study: ${escapeHtml(project.title)}">
          <div class="project-media">
            <img src="${escapeHtml(safeUrl(project.cover))}" alt="${escapeHtml(project.coverAlt)}" loading="lazy">
            <span class="project-category-pill">${escapeHtml(project.category)}</span>
          </div>
          <div class="project-body">
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-summary">${escapeHtml(project.summary)}</p>
            <div class="chip-list">
              ${project.techStack.slice(0, 4).map((tech) => `<span class="chip chip-subtle">${escapeHtml(tech)}</span>`).join('')}
              ${project.techStack.length > 4 ? `<span class="chip chip-subtle">+${project.techStack.length - 4}</span>` : ''}
            </div>
            <div class="project-footer">
              <span class="project-cta">Case Study ${ICONS.arrowRight}</span>
              <span class="project-scope">${escapeHtml(project.category)}</span>
            </div>
          </div>
        </article>`
      )
      .join('');

    grid.querySelectorAll('.project-card').forEach((card) => {
      const open = () => {
        const id = card.getAttribute('data-project-id');
        const project = DATA.projects.find((item) => item.id === id);
        if (project) openProjectModal(project, card);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open();
        }
      });
    });
  }

  function renderPosts() {
    const grid = document.getElementById('posts-grid');
    if (!grid) return;

    grid.innerHTML = DATA.posts
      .map(
        (post) => `
        <article class="surface-card post-card reveal" tabindex="0" role="button" data-post-id="${escapeHtml(post.id)}" aria-label="Read article: ${escapeHtml(post.title)}">
          <div class="post-meta">
            <span>${escapeHtml(post.date)}</span>
            <span>${escapeHtml(post.readTime)}</span>
          </div>
          <h3 class="post-title">${escapeHtml(post.title)}</h3>
          <p class="post-excerpt">${escapeHtml(post.excerpt)}</p>
          <div class="chip-list">
            ${post.tags.map((tag) => `<span class="chip chip-subtle">${escapeHtml(tag)}</span>`).join('')}
          </div>
          <div class="post-footer">
            <span class="post-read-link">Read article ${ICONS.arrowRight}</span>
          </div>
        </article>`
      )
      .join('');

    grid.querySelectorAll('.post-card').forEach((card) => {
      const open = () => {
        const id = card.getAttribute('data-post-id');
        const post = DATA.posts.find((item) => item.id === id);
        if (!post) return;
        if (post.url && safeUrl(post.url)) {
          window.open(safeUrl(post.url), '_blank', 'noopener,noreferrer');
        } else {
          openPostModal(post, card);
        }
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          open();
        }
      });
    });
  }

  let lastTriggerEl = null;

  function openModal(html, triggerEl, meta) {
    const modal = document.getElementById('content-modal');
    const dialog = document.getElementById('modal-dialog');
    const body = document.getElementById('modal-body');
    const closeBtn = document.getElementById('modal-close-btn');
    const expandBtn = document.getElementById('modal-expand-btn');
    const filenameEl = document.getElementById('modal-filename');
    const badgeEl = document.getElementById('modal-badge');
    if (!modal || !body) return;

    lastTriggerEl = triggerEl || document.activeElement;
    if (dialog) dialog.classList.remove('is-expanded');
    if (expandBtn) expandBtn.setAttribute('aria-pressed', 'false');
    if (filenameEl) filenameEl.textContent = (meta && meta.filename) || 'viewer.md';
    if (badgeEl) {
      badgeEl.textContent = (meta && meta.badge) || 'LIVE';
      badgeEl.classList.toggle('is-article', Boolean(meta && meta.isArticle));
    }

    body.innerHTML = html;
    body.scrollTop = 0;
    modal.hidden = false;
    document.body.classList.add('modal-open');

    if (closeBtn) closeBtn.focus();
  }

  let isClosingModal = false;
  function closeModal() {
    const modal = document.getElementById('content-modal');
    const dialog = document.getElementById('modal-dialog');
    if (!modal || modal.hidden || isClosingModal) return;

    const finalize = () => {
      modal.classList.remove('is-closing');
      modal.hidden = true;
      isClosingModal = false;
      const bodyEl = document.getElementById('modal-body');
      if (bodyEl) bodyEl.innerHTML = '';
      if (dialog) dialog.classList.remove('is-expanded');
      document.body.classList.remove('modal-open');
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
      lastTriggerEl = null;
    };

    if (prefersReducedMotion) {
      finalize();
      return;
    }

    isClosingModal = true;
    modal.classList.add('is-closing');
    setTimeout(finalize, 200);
  }

  function openProjectModal(project, triggerEl) {
    const linksHtml = [];
    if (project.liveUrl && safeUrl(project.liveUrl)) {
      linksHtml.push(
        `<a href="${escapeHtml(safeUrl(project.liveUrl))}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">${ICONS.external}<span>Live Demo</span></a>`
      );
    }
    if (project.repoUrl && safeUrl(project.repoUrl)) {
      linksHtml.push(
        `<a href="${escapeHtml(safeUrl(project.repoUrl))}" class="btn btn-secondary" target="_blank" rel="noopener noreferrer">${ICONS.github}<span>Source Code</span></a>`
      );
    }

    const html = `
      <img src="${escapeHtml(safeUrl(project.cover))}" alt="${escapeHtml(project.coverAlt)}" class="modal-cover">
      <span class="modal-eyebrow">${escapeHtml(project.category)}</span>
      <h2 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h2>
      <div class="modal-meta">
        <span>${escapeHtml(project.scope)}</span>
      </div>
      <div class="modal-section">
        <h3>Overview</h3>
        <p>${escapeHtml(project.overview)}</p>
      </div>
      <div class="modal-section">
        <h3>Key Contributions &amp; Impact</h3>
        <ul class="bullet-list">
          ${project.highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>
      <div class="modal-section">
        <h3>Tech Stack</h3>
        <div class="chip-list">
          ${project.techStack.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join('')}
        </div>
      </div>
      ${
        window.PortfolioFeatures && typeof window.PortfolioFeatures.getProjectDemoHtml === 'function'
          ? window.PortfolioFeatures.getProjectDemoHtml(project.id)
          : ''
      }
      ${project.visibilityNote ? `<div class="modal-note">${escapeHtml(project.visibilityNote)}</div>` : ''}
      ${linksHtml.length ? `<div class="modal-actions">${linksHtml.join('')}</div>` : ''}
    `;

    openModal(html, triggerEl, {
      filename: `projects/${project.id}.case-study`,
      badge: 'CASE STUDY',
      isArticle: false
    });

    if (window.PortfolioFeatures && typeof window.PortfolioFeatures.bindProjectDemo === 'function') {
      window.PortfolioFeatures.bindProjectDemo(project.id);
    }
  }

  function openPostModal(post, triggerEl) {
    const bodyHtml = post.sections
      .map((section) => {
        const heading = section.heading ? `<h3>${escapeHtml(section.heading)}</h3>` : '';
        const para = section.body ? `<p>${escapeHtml(section.body)}</p>` : '';
        const code = section.code ? `<pre><code>${escapeHtml(section.code)}</code></pre>` : '';
        return `${heading}${para}${code}`;
      })
      .join('');

    const html = `
      <span class="modal-eyebrow">${escapeHtml(post.date)} · ${escapeHtml(post.readTime)}</span>
      <h2 class="modal-title" id="modal-title">${escapeHtml(post.title)}</h2>
      <div class="modal-meta">
        ${post.tags.map((tag) => `<span class="chip chip-subtle">${escapeHtml(tag)}</span>`).join('')}
      </div>
      <div class="modal-prose">${bodyHtml}</div>
      ${post.note ? `<div class="modal-note">${escapeHtml(post.note)}</div>` : ''}
    `;

    openModal(html, triggerEl, {
      filename: `notes/${post.id}.md`,
      badge: 'ARTICLE',
      isArticle: true
    });
  }

  function initModalEvents() {
    const modal = document.getElementById('content-modal');
    const dialog = document.getElementById('modal-dialog');
    const closeBtn = document.getElementById('modal-close-btn');
    const expandBtn = document.getElementById('modal-expand-btn');
    if (!modal) return;

    if (closeBtn) closeBtn.addEventListener('click', closeModal);

    if (expandBtn && dialog) {
      expandBtn.addEventListener('click', () => {
        const expanded = dialog.classList.toggle('is-expanded');
        expandBtn.setAttribute('aria-pressed', String(expanded));
      });
    }

    modal.addEventListener('click', (event) => {
      if (event.target && event.target.getAttribute('data-close-modal') === 'true') {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeModal();
      }
    });
  }

  function initCopyEmail() {
    const btn = document.getElementById('copy-email-btn');
    if (!btn) return;
    btn.addEventListener('click', async () => {
      const email = DATA.profile.email;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        btn.textContent = 'Copied!';
        btn.classList.remove('is-copied');
        void btn.offsetWidth;
        btn.classList.add('is-copied');
        showToast(`Copied ${email} to clipboard.`);
        setTimeout(() => {
          btn.textContent = 'Copy';
          btn.classList.remove('is-copied');
        }, 2000);
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    });
  }

  function createSlideVerify(trackEl, rangeEl, labelEl, errorEl) {
    if (!trackEl || !rangeEl) {
      return { isVerified: () => true, reset: () => {}, showError: () => {} };
    }
    let verified = false;
    const groupEl = trackEl.closest('.form-group');

    const clearErr = () => {
      if (errorEl) errorEl.textContent = '';
      if (groupEl) groupEl.classList.remove('is-invalid');
    };

    const setVerified = () => {
      verified = true;
      rangeEl.value = '100';
      rangeEl.disabled = true;
      trackEl.style.setProperty('--slide-pct', '100%');
      trackEl.classList.add('is-verified');
      trackEl.setAttribute('data-verified', 'true');
      if (labelEl) labelEl.textContent = '✓ Verified — ready to send';
      clearErr();
    };

    const reset = () => {
      verified = false;
      rangeEl.disabled = false;
      rangeEl.value = '0';
      trackEl.style.setProperty('--slide-pct', '0%');
      trackEl.classList.remove('is-verified');
      trackEl.setAttribute('data-verified', 'false');
      if (labelEl) labelEl.textContent = 'Slide to verify →';
      clearErr();
    };

    const showError = (msg) => {
      if (errorEl) errorEl.textContent = msg;
      if (groupEl) groupEl.classList.add('is-invalid');
    };

    rangeEl.addEventListener('input', () => {
      if (verified) return;
      const val = Number(rangeEl.value);
      trackEl.style.setProperty('--slide-pct', `${val}%`);
      if (val >= 95) {
        setVerified();
      } else {
        clearErr();
      }
    });

    const settle = () => {
      if (verified) return;
      if (Number(rangeEl.value) >= 95) {
        setVerified();
      } else {
        rangeEl.value = '0';
        trackEl.style.setProperty('--slide-pct', '0%');
      }
    };

    rangeEl.addEventListener('change', settle);
    rangeEl.addEventListener('pointerup', settle);
    rangeEl.addEventListener('touchend', settle);

    return { isVerified: () => verified, reset, showError };
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    const humanCheck = createSlideVerify(
      document.getElementById('form-verify-track'),
      document.getElementById('form-verify-range'),
      document.getElementById('form-verify-label'),
      document.getElementById('error-verify')
    );

    const fields = {
      name: {
        input: document.getElementById('form-name'),
        error: document.getElementById('error-name'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).')
      },
      email: {
        input: document.getElementById('form-email'),
        error: document.getElementById('error-email'),
        validate: (v) => {
          const val = v.trim();
          const ok =
            /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)*\.[a-zA-Z]{2,}$/.test(val) &&
            !val.includes('..');
          return ok ? '' : 'Please enter a valid email address.';
        }
      },
      subject: {
        input: document.getElementById('form-subject'),
        error: document.getElementById('error-subject'),
        validate: (v) => (v.trim().length >= 3 ? '' : 'Please add a short subject (at least 3 characters).')
      },
      message: {
        input: document.getElementById('form-message'),
        error: document.getElementById('error-message'),
        validate: (v) => (v.trim().length >= 10 ? '' : 'Please write a message (at least 10 characters).')
      }
    };

    const validateField = (field) => {
      const msg = field.validate(field.input.value);
      const group = field.input.closest('.form-group');
      if (field.error) field.error.textContent = msg;
      if (group) group.classList.toggle('is-invalid', Boolean(msg));
      field.input.setAttribute('aria-invalid', String(Boolean(msg)));
      return !msg;
    };

    Object.values(fields).forEach((field) => {
      if (!field.input) return;
      field.input.addEventListener('blur', () => validateField(field));
      field.input.addEventListener('input', () => {
        if (field.input.getAttribute('aria-invalid') === 'true') {
          validateField(field);
        }
      });
    });

    const clearValidation = () => {
      Object.values(fields).forEach((field) => {
        if (!field.input) return;
        const group = field.input.closest('.form-group');
        if (field.error) field.error.textContent = '';
        if (group) group.classList.remove('is-invalid');
        field.input.removeAttribute('aria-invalid');
      });
      humanCheck.reset();
    };

    let lastSubmitAt = 0;
    let isSubmitting = false;
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const honeyInput = document.getElementById('form-honey');
      if (honeyInput && honeyInput.value.trim() !== '') {
        form.reset();
        clearValidation();
        return;
      }

      const now = Date.now();
      if (now - lastSubmitAt < 10000) {
        const waitSec = Math.ceil((10000 - (now - lastSubmitAt)) / 1000);
        showToast(`Please wait ${waitSec}s before sending another message.`);
        return;
      }

      let allValid = true;
      let firstInvalid = null;

      Object.values(fields).forEach((field) => {
        const ok = validateField(field);
        if (!ok) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field.input;
        }
      });

      if (!allValid) {
        if (firstInvalid) firstInvalid.focus();
        showToast('Please fix the highlighted fields and try again.');
        return;
      }

      if (!humanCheck.isVerified()) {
        humanCheck.showError('Please slide right to verify you are human.');
        const rangeEl = document.getElementById('form-verify-range');
        if (rangeEl) rangeEl.focus();
        showToast('Please complete the Slide to Verify check.');
        return;
      }

      const safeSubject = fields.subject.input.value.replace(/[\r\n]+/g, ' ').trim();
      const payload = {
        name: fields.name.input.value.trim(),
        email: fields.email.input.value.trim(),
        subject: safeSubject,
        message: fields.message.input.value.trim()
      };

      const endpoint = safeUrl(DATA.profile.formEndpoint);
      if (endpoint && /^https:\/\//i.test(endpoint)) {
        const submitBtn = document.getElementById('form-submit-btn');
        const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
        isSubmitting = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = 'Sending...';
        }
        const controller = typeof AbortController === 'function' ? new AbortController() : null;
        const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : null;
        try {
          const isFormSubmit = endpoint.includes('formsubmit.co');
          const requestBody = isFormSubmit
            ? {
                ...payload,
                _replyto: payload.email,
                _subject: `Portfolio Inquiry: ${payload.subject}`,
                _template: 'table',
                _honey: ''
              }
            : payload;

          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(requestBody),
            signal: controller ? controller.signal : undefined
          });
          const result = await response.json().catch(() => null);
          if (!response.ok || (result && (result.success === false || result.success === 'false'))) {
            const msg =
              (result && result.message) || 'Could not send right now. Please email directly instead.';
            throw new Error(msg);
          }
          lastSubmitAt = Date.now();
          form.reset();
          clearValidation();
          showToast('Message sent! Thank you for reaching out.');
        } catch (err) {
          if (err && err.name === 'AbortError') {
            showToast('Request timed out. Please try again or email directly.');
          } else {
            showToast(
              err && err.message && err.message !== 'Failed to fetch'
                ? err.message
                : 'Could not send right now. Please email directly instead.'
            );
          }
        } finally {
          if (timeoutId) clearTimeout(timeoutId);
          isSubmitting = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
        }
        return;
      }

      const mailBody = `Hi ${DATA.profile.name},\n\n${payload.message}\n\n— ${payload.name}\n${payload.email}`;
      const mailto = `mailto:${encodeURIComponent(DATA.profile.email)}?subject=${encodeURIComponent(
        payload.subject
      )}&body=${encodeURIComponent(mailBody)}`;
      window.location.href = mailto;
      showToast('Opening your email client with a pre-filled draft.');
      form.reset();
    });
  }

  function initScrollReveal() {
    const items = Array.from(document.querySelectorAll('.reveal'));
    if (!items.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach((el) => observer.observe(el));
  }

  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      bar.style.width = `${pct.toFixed(2)}%`;
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function initCardSpotlights() {
    if (prefersReducedMotion) return;
    document.addEventListener(
      'pointermove',
      (event) => {
        const card = event.target.closest && event.target.closest('.surface-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${(event.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--my', `${(event.clientY - rect.top).toFixed(1)}px`);
      },
      { passive: true }
    );
  }

  function initTerminalPrompt() {
    const el = document.getElementById('terminal-prompt');
    if (!el || prefersReducedMotion) return;

    const phrases = [
      'ready for global scale',
      'automating visual regression QA',
      'preserving DOM integrity via AI',
      'shipping RTL & CJK migrations'
    ];
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = false;

    const tick = () => {
      const current = phrases[phraseIdx];
      if (!deleting) {
        charIdx += 1;
        el.textContent = `> ${current.slice(0, charIdx)}`;
        if (charIdx >= current.length) {
          deleting = true;
          setTimeout(tick, 2100);
          return;
        }
        setTimeout(tick, 44);
      } else {
        charIdx -= 1;
        el.textContent = `> ${current.slice(0, Math.max(0, charIdx))}`;
        if (charIdx <= 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 24);
      }
    };

    setTimeout(() => {
      deleting = true;
      tick();
    }, 2200);
  }

  function initHeroParticles() {
    const canvas = document.getElementById('hero-particles');
    const hero = document.getElementById('hero');
    if (!canvas || !hero || prefersReducedMotion || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const pointer = { x: -9999, y: -9999 };
    let width = 0;
    let height = 0;
    let rafId = null;
    let visible = true;
    const nodes = [];

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(54, Math.max(20, Math.floor(width / 28)));
      nodes.length = 0;
      for (let i = 0; i < targetCount; i += 1) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.34,
          vy: (Math.random() - 0.5) * 0.34,
          r: Math.random() * 1.6 + 0.9
        });
      }
    };

    const draw = () => {
      if (!visible) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      const dotColor = `rgba(${activeAccentRGB}, ${isDark ? 0.72 : 0.56})`;
      const lineRGB = activeAccentRGB;
      const maxDist = 128;

      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        const dxp = a.x - pointer.x;
        const dyp = a.y - pointer.y;
        const dp = Math.hypot(dxp, dyp);
        if (dp < 110 && dp > 0.1) {
          a.x += (dxp / dp) * 0.45;
          a.y += (dyp / dp) * 0.45;
        }

        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.22 : 0.16);
            ctx.strokeStyle = `rgba(${lineRGB}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = dotColor;
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    hero.addEventListener(
      'pointermove',
      (event) => {
        const rect = hero.getBoundingClientRect();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
      },
      { passive: true }
    );
    hero.addEventListener('pointerleave', () => {
      pointer.x = -9999;
      pointer.y = -9999;
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible && !rafId) {
          rafId = window.requestAnimationFrame(draw);
        }
      });
      observer.observe(hero);
    }

    window.addEventListener('resize', resize, { passive: true });
    resize();
    rafId = window.requestAnimationFrame(draw);
  }

  function initStaggeredDelays() {
    ['#skills-grid', '#projects-grid', '#posts-grid', '.contact-info', '#timeline'].forEach((selector) => {
      const container = document.querySelector(selector);
      if (!container) return;
      Array.from(container.children).forEach((child, idx) => {
        child.style.setProperty('--stagger-delay', `${Math.min(idx * 95, 420)}ms`);
      });
    });

    document.querySelectorAll('.skill-card').forEach((card) => {
      card.querySelectorAll('.chip').forEach((chip, idx) => {
        chip.style.setProperty('--chip-delay', `${140 + idx * 55}ms`);
      });
    });
  }

  function initCounters() {
    if (prefersReducedMotion) return;
    const values = Array.from(document.querySelectorAll('.highlight-value'));
    values.forEach((el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^([\d,]+)(.*)$/);
      if (!match) return;
      const target = parseInt(match[1].replace(/,/g, ''), 10);
      const suffix = match[2] || '';
      if (!Number.isFinite(target) || target <= 0) return;

      const duration = target > 100 ? 1400 : 900;
      const startTime = performance.now() + 520;

      const step = (now) => {
        if (now < startTime) {
          el.textContent = `0${suffix}`;
          window.requestAnimationFrame(step);
          return;
        }
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = `${current.toLocaleString('en-US')}${suffix}`;
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = raw;
        }
      };

      window.requestAnimationFrame(step);
    });
  }

  function initTimelineDraw() {
    const timeline = document.getElementById('timeline');
    if (!timeline) return;
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      timeline.classList.add('is-line-drawn');
      return;
    }
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          timeline.classList.add('is-line-drawn');
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );
    observer.observe(timeline);
  }

  function init3DTilt() {
    if (prefersReducedMotion) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    const hostSelector = '.project-card, .post-card, .skill-card, .code-card-wrap';
    let activeHost = null;
    let activeTarget = null;
    let cachedRect = null;

    const resetTilt = () => {
      if (activeTarget) {
        activeTarget.classList.remove('is-tilting');
        activeTarget.style.transform = '';
      }
      activeHost = null;
      activeTarget = null;
      cachedRect = null;
    };

    const getTargetForHost = (host) =>
      host.classList.contains('code-card-wrap') ? host.querySelector('.code-card') : host;

    document.addEventListener(
      'pointermove',
      (event) => {

        if (activeHost && cachedRect) {
          const pad = 10;
          const inside =
            event.clientX >= cachedRect.left - pad &&
            event.clientX <= cachedRect.right + pad &&
            event.clientY >= cachedRect.top - pad &&
            event.clientY <= cachedRect.bottom + pad;
          if (!inside) {
            resetTilt();
          }
        }

        if (!activeHost) {
          const host = event.target.closest && event.target.closest(hostSelector);
          if (!host) return;
          const target = getTargetForHost(host);
          if (!target) return;
          activeHost = host;
          activeTarget = target;

          cachedRect = host.getBoundingClientRect();
          activeTarget.classList.add('is-tilting');
        }

        const rawX = (event.clientX - cachedRect.left) / cachedRect.width - 0.5;
        const rawY = (event.clientY - cachedRect.top) / cachedRect.height - 0.5;
        const x = Math.max(-0.5, Math.min(0.5, rawX));
        const y = Math.max(-0.5, Math.min(0.5, rawY));
        const isCodeCard = activeTarget.classList.contains('code-card');
        const strength = isCodeCard ? 5.5 : 7;
        const lift = isCodeCard ? 0 : -4;
        activeTarget.style.transform = `perspective(1000px) rotateX(${(-y * strength).toFixed(2)}deg) rotateY(${(x * strength).toFixed(2)}deg) translateY(${lift}px)`;
      },
      { passive: true }
    );

    window.addEventListener('scroll', resetTilt, { passive: true });
    window.addEventListener('blur', resetTilt);
    document.addEventListener('pointerleave', resetTilt);
  }

  function initMagneticButtons() {
    if (prefersReducedMotion) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;

    document.querySelectorAll('.btn-primary, .btn-secondary, .theme-toggle').forEach((btn) => {
      btn.addEventListener('pointermove', (event) => {
        const rect = btn.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        btn.style.transform = `translate(${(dx * 0.14).toFixed(1)}px, ${(dy * 0.18).toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  function initButtonRipples() {
    if (prefersReducedMotion) return;
    document.addEventListener('click', (event) => {
      const btn = event.target.closest && event.target.closest('.btn');
      if (!btn || btn.disabled) return;
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  }

  window.PortfolioAPI = {
    data: DATA,
    presets: ACCENT_PRESETS,
    escapeHtml,
    safeUrl,
    createSlideVerify,
    rerenderContent: () => {
      renderProfile();
      renderSkills();
      renderTimeline();
      renderProjectFilters();
      renderProjects(true);
      renderPosts();
      initStaggeredDelays();
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    },
    showToast,
    openModal,
    closeModal,
    openProjectModal,
    openPostModal,
    applyTheme: (theme) => {
      applyTheme(theme);
      try {
        localStorage.setItem('sd-theme', theme);
      } catch (err) {

      }
    },
    applyAccent: (choice) => applyAccent(choice, true),
    copyEmail: async () => {
      const email = DATA.profile.email;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        }
        showToast(`Copied ${email} to clipboard.`);
      } catch (err) {
        showToast(`Email: ${email}`);
      }
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initAccentPicker();
    renderProfile();
    renderSkills();
    renderTimeline();
    renderProjectFilters();
    renderProjects(false);
    renderPosts();
    initNavigation();
    initModalEvents();
    initCopyEmail();
    initContactForm();
    initStaggeredDelays();
    initScrollReveal();
    initTimelineDraw();
    initScrollProgress();
    initCardSpotlights();
    initTerminalPrompt();
    initHeroParticles();
    initCounters();
    init3DTilt();
    initMagneticButtons();
    initButtonRipples();
  });
})();
