(function () {
  'use strict';

  function api() {
    return window.PortfolioAPI;
  }

  function openResumeModal(triggerEl) {
    const app = api();
    if (!app) return;
    const rawPath = app.data.profile.resumePath || 'assets/Santhagarooban_D_Resume.pdf';
    const resumePath = (app.safeUrl ? app.safeUrl(rawPath) : rawPath) || 'assets/Santhagarooban_D_Resume.pdf';

    const html = `
      <div class="resume-toolbar">
        <div>
          <span class="modal-eyebrow" style="margin-bottom:4px;">Resume Preview</span>
          <h2 class="modal-title" id="modal-title" style="font-size:1.35rem;">${app.escapeHtml(app.data.profile.name)} — CV</h2>
          <p class="resume-toolbar-meta">${app.escapeHtml(resumePath)}</p>
        </div>
        <div class="resume-toolbar-actions">
          <a href="${app.escapeHtml(resumePath)}" class="btn btn-sm btn-outline" target="_blank" rel="noopener noreferrer">
            Open Tab ↗
          </a>
          <a href="${app.escapeHtml(resumePath)}" class="btn btn-sm btn-primary" download="Santhagarooban_D_Resume.pdf">
            Download PDF
          </a>
        </div>
      </div>
      <div class="resume-frame-wrap">
        <iframe src="${app.escapeHtml(resumePath)}#view=FitH" class="resume-iframe" title="Santhagarooban D Resume PDF Preview"></iframe>
      </div>
      <p class="modal-note" style="margin-top:12px;">If your browser does not display embedded PDFs inline, use <strong>Open Tab ↗</strong> or <strong>Download PDF</strong> above.</p>
    `;

    app.openModal(html, triggerEl, {
      filename: 'resume/Santhagarooban_D_Resume.pdf',
      badge: 'RESUME',
      isArticle: false
    });
  }

  const LOCALE_SAMPLES = {
    en: {
      dir: 'ltr',
      lang: 'en',
      brand: 'ManageEngine',
      links: ['Products', 'Solutions', 'Docs'],
      title: 'Unified Endpoint & IT Operations Platform',
      copy: 'Manage, secure, and automate enterprise infrastructure across global teams with centralised web governance.',
      cta: 'Explore Platform',
      meta: 'dir="ltr" · English (Source)'
    },
    ar: {
      dir: 'rtl',
      lang: 'ar',
      brand: 'ManageEngine',
      links: ['المنتجات', 'الحلول', 'الوثائق'],
      title: 'منصة موحدة لإدارة نقاط النهاية وعمليات تقنية المعلومات',
      copy: 'أدر وأمّن وأتمت البنية التحتية للمؤسسات عبر الفرق العالمية مع حوكمة ويب مركزية متكاملة.',
      cta: 'استكشف المنصة',
      meta: 'dir="rtl" · Arabic (Mirrored Layout)'
    },
    zh: {
      dir: 'ltr',
      lang: 'zh-CN',
      brand: 'ManageEngine',
      links: ['产品', '解决方案', '文档'],
      title: '统一终端与 IT 运维管理平台',
      copy: '通过集中化 Web 治理标准，助力全球团队高效管理、保护并自动化企业级 IT 基础设施。',
      cta: '探索平台',
      meta: 'dir="ltr" · Chinese (CJK Typography)'
    }
  };

  function getProjectDemoHtml(projectId) {
    if (projectId === 'visual-regression-tool') {
      return `
        <div class="demo-box" id="diff-demo-box">
          <div class="demo-header">
            <span class="demo-label">Interactive Diff Demo</span>
            <div class="demo-controls">
              <button type="button" class="demo-toggle-btn is-active" id="diff-highlight-btn" aria-pressed="true">
                Diff Overlay: ON
              </button>
              <button type="button" class="demo-toggle-btn" id="diff-reset-btn">50 / 50</button>
            </div>
          </div>
          <div class="diff-viewport" id="diff-viewport" style="--split: 52%;">
            <div class="diff-layer diff-layer-before">
              <div class="diff-mock-nav">
                <span class="diff-mock-brand">manageengine.com/demo</span>
                <span class="diff-mock-tag">BASELINE</span>
              </div>
              <div class="diff-mock-hero">
                <div>
                  <div class="diff-mock-title">Enterprise Migration v2</div>
                  <p class="diff-mock-sub">Expected button alignment, spacing, and card border consistency.</p>
                  <span class="diff-mock-btn">Start Trial</span>
                </div>
                <div class="diff-mock-panel">
                  <div class="diff-bar"></div>
                  <div class="diff-bar diff-bar-short"></div>
                  <div class="diff-bar"></div>
                </div>
              </div>
            </div>
            <div class="diff-layer diff-layer-after show-highlights" id="diff-after-layer">
              <div class="diff-mock-nav">
                <span class="diff-mock-brand">manageengine.com/demo</span>
                <span class="diff-mock-tag is-diff">CANDIDATE · DIFF</span>
              </div>
              <div class="diff-mock-hero">
                <div>
                  <div class="diff-mock-title">Enterprise Migration v2</div>
                  <p class="diff-mock-sub">Regression detected: shifted CTA button (+16px, +5px) &amp; panel drift.</p>
                  <span class="diff-mock-btn">Start Trial</span>
                </div>
                <div class="diff-mock-panel">
                  <div class="diff-bar diff-bar-shift"></div>
                  <div class="diff-bar diff-bar-short"></div>
                  <div class="diff-bar diff-bar-shift"></div>
                </div>
              </div>
            </div>
            <div class="diff-divider" aria-hidden="true">
              <span class="diff-handle">⇄</span>
            </div>
            <input type="range" min="4" max="96" value="52" class="diff-range" id="diff-range" aria-label="Drag to compare baseline and candidate screenshots">
          </div>
          <div class="diff-caption">
            <span>← Baseline | Candidate Diff → (drag slider)</span>
            <span class="diff-status-bad" id="diff-split-readout">Split: 52% · 2 regressions highlighted</span>
          </div>
        </div>
      `;
    }

    if (projectId === 'manageengine-platform') {
      return `
        <div class="demo-box" id="locale-demo-box">
          <div class="demo-header">
            <span class="demo-label">Live LTR ↔ RTL Preview</span>
            <div class="demo-controls" role="group" aria-label="Switch preview locale">
              <button type="button" class="demo-toggle-btn is-active" data-locale="en" aria-pressed="true">EN · LTR</button>
              <button type="button" class="demo-toggle-btn" data-locale="ar" aria-pressed="false">AR · RTL</button>
              <button type="button" class="demo-toggle-btn" data-locale="zh" aria-pressed="false">ZH · 中文</button>
            </div>
          </div>
          <div class="locale-preview" id="locale-preview" dir="ltr" lang="en">
            <div class="locale-mock-nav">
              <span class="locale-mock-brand" id="locale-brand">ManageEngine</span>
              <div class="locale-mock-links" id="locale-links">
                <span>Products</span><span>Solutions</span><span>Docs</span>
              </div>
            </div>
            <div class="locale-mock-body">
              <div class="locale-mock-title" id="locale-title">${LOCALE_SAMPLES.en.title}</div>
              <p class="locale-mock-copy" id="locale-copy">${LOCALE_SAMPLES.en.copy}</p>
              <div class="locale-mock-cta-row">
                <span class="locale-mock-btn"><span id="locale-cta">${LOCALE_SAMPLES.en.cta}</span> <span class="locale-arrow" aria-hidden="true">→</span></span>
                <span class="locale-dir-badge" id="locale-meta">${LOCALE_SAMPLES.en.meta}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (projectId === 'ai-translation-pipeline') {
      return getAiDemoHtml();
    }

    if (projectId === 'language-checker') {
      return getLanguageCheckerDemoHtml();
    }

    if (projectId === 'redirect-rule-checker') {
      return getRedirectDemoHtml();
    }

    return '';
  }

  const RR_SAMPLE_RESULTS = [
    { status: 'pass', source: 'https://example.com/old-page.html', code: '301', dest: 'https://example.com/products/new-page.html', ms: '184 ms' },
    { status: 'pass', source: 'https://example.com/docs/legacy-guide', code: '301', dest: 'https://example.com/help/getting-started', ms: '212 ms' },
    { status: 'pass', source: 'https://example.com/blog/2023-release', code: '301', dest: 'https://example.com/releases/overview', ms: '196 ms' },
    { status: 'fail', source: 'https://example.com/promo/spring-offer', code: '404', dest: 'Missing redirect rule on staging host', ms: '148 ms' }
  ];

  function getRedirectDemoHtml() {
    return `
      <div class="demo-box" id="rr-demo-box">
        <div class="demo-header">
          <span class="demo-label">Interactive Redirect Rule Demo (Sample Data)</span>
          <div class="demo-controls" role="group" aria-label="Redirect tool views">
            <button type="button" class="demo-toggle-btn is-active" data-rr-tab="generator">Generator</button>
            <button type="button" class="demo-toggle-btn" data-rr-tab="checker">Checker (Run #93)</button>
          </div>
        </div>
        <div id="rr-tab-generator">
          <textarea class="rr-textarea" id="rr-input" rows="3" spellcheck="false" aria-label="Old and new URL pairs">From URL&#9;To URL
https://example.com/old-page.html&#9;https://example.com/products/new-page.html
https://example.com/docs/legacy-guide&#9;https://example.com/help/getting-started</textarea>
          <div class="rr-toolbar">
            <select class="rr-select" id="rr-type" aria-label="Rule type">
              <option value="permanent">permanent (301)</option>
              <option value="redirect">redirect (302)</option>
            </select>
            <label class="rr-check">
              <input type="checkbox" id="rr-exact" checked>
              <span>Exact match ($)</span>
            </label>
            <button type="button" class="btn btn-sm btn-primary" id="rr-gen-btn">Generate rules</button>
            <button type="button" class="btn btn-sm btn-outline" id="rr-copy-btn">Copy</button>
          </div>
          <pre class="rr-output" id="rr-output"></pre>
        </div>
        <div id="rr-tab-checker" hidden>
          <div class="rr-summary-bar">
            <div class="rr-filter-group" role="group" aria-label="Filter check results">
              <button type="button" class="demo-toggle-btn is-active" data-rr-filter="all">All (4)</button>
              <button type="button" class="demo-toggle-btn" data-rr-filter="pass">Passed (3)</button>
              <button type="button" class="demo-toggle-btn" data-rr-filter="fail">Failed (1)</button>
            </div>
            <span class="rr-host-pill">staging.example.com</span>
          </div>
          <div class="lc-table-wrap">
            <table class="lc-table">
              <thead>
                <tr>
                  <th>Result</th>
                  <th>Source</th>
                  <th>First</th>
                  <th>Final destination</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody id="rr-tbody"></tbody>
            </table>
          </div>
        </div>
        <div class="diff-caption">
          <span>Python + NGINX rewrite syntax · CSV export ready</span>
          <span>Synthetic example.com sample data</span>
        </div>
      </div>
    `;
  }

  const LC_SAMPLE_ROWS = [
    { id: 'r1', page: '/tw/product-a/', sev: 'high', type: 'wrong-language', lang: 'nl', conf: '100%', loc: 'in title' },
    { id: 'r2', page: '/tw/product-b/', sev: 'high', type: 'foreign-script', lang: 'ru', conf: '80%', loc: 'in meta' },
    { id: 'r3', page: '/tw/demo-form/', sev: 'high', type: 'wrong-language', lang: 'de', conf: '100%', loc: 'in alt' },
    { id: 'r4', page: '/fr/pricing/', sev: 'medium', type: 'wrong-language', lang: 'es', conf: '88%', loc: 'in body' },
    { id: 'r5', page: '/de/cookie-note/', sev: 'medium', type: 'wrong-language', lang: 'en', conf: '91%', loc: 'in footer' }
  ];

  function getLanguageCheckerDemoHtml() {
    return `
      <div class="demo-box" id="lc-demo-box">
        <div class="demo-header">
          <span class="demo-label">Interactive Triage Demo (Sample Data)</span>
          <div class="demo-controls" role="group" aria-label="Filter sample issues">
            <button type="button" class="demo-toggle-btn is-active" data-lc-filter="all">All</button>
            <button type="button" class="demo-toggle-btn" data-lc-filter="wrong-language">wrong-language</button>
            <button type="button" class="demo-toggle-btn" data-lc-filter="foreign-script">foreign-script</button>
            <button type="button" class="demo-toggle-btn" id="lc-show-ignored-btn" aria-pressed="false">Show ignored (1)</button>
          </div>
        </div>
        <div class="lc-table-wrap">
          <table class="lc-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Severity</th>
                <th>Problem</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="lc-tbody"></tbody>
          </table>
        </div>
        <div class="diff-caption">
          <span id="lc-count-readout">4 active sample issues</span>
          <span>Powered by Python + Lingua</span>
        </div>
      </div>
    `;
  }

  const AI_SAMPLES = {
    hero: {
      label: 'Hero Card',
      source: [
        '<section class="me-hero">',
        '  <h1>Unified IT Management</h1>',
        '  <p>Monitor endpoints and automate workflows.</p>',
        '  <a href="/trial" class="btn">Start Free Trial</a>',
        '</section>'
      ],
      nodes: [
        '[text_node #0] "Unified IT Management"',
        '[text_node #1] "Monitor endpoints and automate workflows."',
        '[text_node #2] "Start Free Trial"',
        '[locked] <section class="me-hero">, <h1>, <p>, <a href="/trial" class="btn">'
      ],
      zh: [
        '<section class="me-hero">',
        '  <h1>统一 IT 运维管理</h1>',
        '  <p>全面监控终端并自动化工作流。</p>',
        '  <a href="/trial" class="btn">立即免费试用</a>',
        '</section>'
      ]
    },
    nav: {
      label: 'Nav Menu',
      source: [
        '<nav class="top-nav">',
        '  <a href="/products">Products</a>',
        '  <a href="/pricing">Pricing</a>',
        '  <a href="/docs">Documentation</a>',
        '</nav>'
      ],
      nodes: [
        '[text_node #0] "Products"',
        '[text_node #1] "Pricing"',
        '[text_node #2] "Documentation"',
        '[locked] <nav class="top-nav">, href="/products", "/pricing", "/docs"'
      ],
      zh: [
        '<nav class="top-nav">',
        '  <a href="/products">产品中心</a>',
        '  <a href="/pricing">价格方案</a>',
        '  <a href="/docs">技术文档</a>',
        '</nav>'
      ]
    }
  };

  function getAiDemoHtml() {
    return `
      <div class="demo-box" id="ai-demo-box">
        <div class="demo-header">
          <span class="demo-label">AI Translation Pipeline Demo</span>
          <div class="demo-controls" role="group" aria-label="Choose sample HTML snippet">
            <button type="button" class="demo-toggle-btn is-active" data-ai-sample="hero" aria-pressed="true">Hero Card</button>
            <button type="button" class="demo-toggle-btn" data-ai-sample="nav" aria-pressed="false">Nav Menu</button>
            <button type="button" class="demo-toggle-btn" id="ai-run-btn">Run Pipeline ▶</button>
          </div>
        </div>
        <div class="ai-steps" role="group" aria-label="Pipeline stage">
          <button type="button" class="ai-step-btn is-active" data-ai-stage="source">1. Source HTML</button>
          <span class="ai-step-arrow" aria-hidden="true">→</span>
          <button type="button" class="ai-step-btn" data-ai-stage="nodes">2. Parsed Nodes</button>
          <span class="ai-step-arrow" aria-hidden="true">→</span>
          <button type="button" class="ai-step-btn" data-ai-stage="zh">3. Localised ZH</button>
        </div>
        <pre class="ai-code-out" id="ai-code-out"></pre>
        <div class="diff-caption">
          <span id="ai-stage-caption">Step 1/3 · Original English HTML markup</span>
          <span class="ai-integrity-ok">DOM Tags Preserved: 100%</span>
        </div>
      </div>
    `;
  }

  function bindProjectDemo(projectId) {
    if (projectId === 'visual-regression-tool') {
      const viewport = document.getElementById('diff-viewport');
      const range = document.getElementById('diff-range');
      const readout = document.getElementById('diff-split-readout');
      const afterLayer = document.getElementById('diff-after-layer');
      const highlightBtn = document.getElementById('diff-highlight-btn');
      const resetBtn = document.getElementById('diff-reset-btn');
      if (!viewport || !range) return;

      let showDiff = true;
      const updateSplit = (val) => {
        viewport.style.setProperty('--split', `${val}%`);
        if (readout) {
          readout.textContent = showDiff
            ? `Split: ${val}% · 2 regressions highlighted`
            : `Split: ${val}% · Raw side-by-side`;
        }
      };

      range.addEventListener('input', () => updateSplit(range.value));

      if (highlightBtn && afterLayer) {
        highlightBtn.addEventListener('click', () => {
          showDiff = !showDiff;
          afterLayer.classList.toggle('show-highlights', showDiff);
          highlightBtn.classList.toggle('is-active', showDiff);
          highlightBtn.setAttribute('aria-pressed', String(showDiff));
          highlightBtn.textContent = showDiff ? 'Diff Overlay: ON' : 'Diff Overlay: OFF';
          updateSplit(range.value);
        });
      }

      if (resetBtn) {
        resetBtn.addEventListener('click', () => {
          range.value = '50';
          updateSplit(50);
        });
      }
    }

    if (projectId === 'manageengine-platform') {
      const box = document.getElementById('locale-demo-box');
      const preview = document.getElementById('locale-preview');
      const linksEl = document.getElementById('locale-links');
      const titleEl = document.getElementById('locale-title');
      const copyEl = document.getElementById('locale-copy');
      const ctaEl = document.getElementById('locale-cta');
      const metaEl = document.getElementById('locale-meta');
      if (!box || !preview) return;

      const app = api();
      box.querySelectorAll('[data-locale]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const key = btn.getAttribute('data-locale');
          const sample = LOCALE_SAMPLES[key];
          if (!sample) return;

          preview.setAttribute('dir', sample.dir);
          preview.setAttribute('lang', sample.lang);
          if (linksEl) {
            linksEl.innerHTML = sample.links
              .map((l) => `<span>${app ? app.escapeHtml(l) : l}</span>`)
              .join('');
          }
          if (titleEl) titleEl.textContent = sample.title;
          if (copyEl) copyEl.textContent = sample.copy;
          if (ctaEl) ctaEl.textContent = sample.cta;
          if (metaEl) metaEl.textContent = sample.meta;

          box.querySelectorAll('[data-locale]').forEach((b) => {
            const active = b === btn;
            b.classList.toggle('is-active', active);
            b.setAttribute('aria-pressed', String(active));
          });
        });
      });
    }

    if (projectId === 'ai-translation-pipeline') {
      const box = document.getElementById('ai-demo-box');
      const codeOut = document.getElementById('ai-code-out');
      const caption = document.getElementById('ai-stage-caption');
      const runBtn = document.getElementById('ai-run-btn');
      if (!box || !codeOut) return;

      let sampleKey = 'hero';
      let stage = 'source';
      let runTimer = null;

      const stageCaptions = {
        source: 'Step 1/3 · Original English HTML markup',
        nodes: 'Step 2/3 · Translatable text nodes isolated; selectors & hrefs locked',
        zh: 'Step 3/3 · Reconstructed Chinese HTML with identical DOM structure'
      };

      const render = () => {
        const sample = AI_SAMPLES[sampleKey];
        codeOut.textContent = sample[stage].join('\n');
        if (caption) caption.textContent = stageCaptions[stage];
        box.querySelectorAll('[data-ai-stage]').forEach((b) => {
          b.classList.toggle('is-active', b.getAttribute('data-ai-stage') === stage);
        });
        box.querySelectorAll('[data-ai-sample]').forEach((b) => {
          const active = b.getAttribute('data-ai-sample') === sampleKey;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
      };

      box.querySelectorAll('[data-ai-stage]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (runTimer) clearTimeout(runTimer);
          stage = btn.getAttribute('data-ai-stage');
          render();
        });
      });

      box.querySelectorAll('[data-ai-sample]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (runTimer) clearTimeout(runTimer);
          sampleKey = btn.getAttribute('data-ai-sample');
          stage = 'source';
          render();
        });
      });

      if (runBtn) {
        runBtn.addEventListener('click', () => {
          if (runTimer) clearTimeout(runTimer);
          stage = 'source';
          render();
          runTimer = setTimeout(() => {
            stage = 'nodes';
            render();
            runTimer = setTimeout(() => {
              stage = 'zh';
              render();
            }, 950);
          }, 800);
        });
      }

      render();
    }

    if (projectId === 'language-checker') {
      const box = document.getElementById('lc-demo-box');
      const tbody = document.getElementById('lc-tbody');
      const readout = document.getElementById('lc-count-readout');
      const showIgnoredBtn = document.getElementById('lc-show-ignored-btn');
      if (!box || !tbody) return;

      const app = api();
      const esc = app ? app.escapeHtml : (s) => s;
      const ignored = new Set(['r5']);
      let typeFilter = 'all';
      let showIgnored = false;

      const updateIgnoredBtn = () => {
        if (!showIgnoredBtn) return;
        showIgnoredBtn.classList.toggle('is-active', showIgnored);
        showIgnoredBtn.setAttribute('aria-pressed', String(showIgnored));
        showIgnoredBtn.textContent = showIgnored
          ? `Hide ignored (${ignored.size})`
          : `Show ignored (${ignored.size})`;
      };

      const renderRows = () => {
        const visible = LC_SAMPLE_ROWS.filter((r) => {
          if (typeFilter !== 'all' && r.type !== typeFilter) return false;
          if (!showIgnored && ignored.has(r.id)) return false;
          return true;
        });
        tbody.innerHTML = visible.length
          ? visible
              .map((r) => {
                const isIgn = ignored.has(r.id);
                return `
                  <tr class="${isIgn ? 'lc-row-ignored' : ''}">
                    <td class="lc-page">${esc(r.page)}</td>
                    <td><span class="lc-sev ${r.sev === 'medium' ? 'is-med' : ''}">${esc(r.sev)}</span></td>
                    <td>${esc(r.type)} → <strong>${esc(r.lang)}</strong> (${esc(r.conf)})</td>
                    <td>${esc(r.loc)}</td>
                    <td><button type="button" class="lc-ignore-btn" data-lc-toggle="${esc(r.id)}">${isIgn ? 'Restore' : 'Ignore'}</button></td>
                  </tr>`;
              })
              .join('')
          : '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);padding:16px;">No matching issues for this filter.</td></tr>';

        const activeCount = LC_SAMPLE_ROWS.filter((r) => !ignored.has(r.id)).length;
        if (readout) {
          readout.textContent = `${activeCount} active · ${ignored.size} ignored (synthetic sample)`;
        }
        updateIgnoredBtn();

        tbody.querySelectorAll('[data-lc-toggle]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-lc-toggle');
            if (ignored.has(id)) ignored.delete(id);
            else ignored.add(id);
            renderRows();
          });
        });
      };

      box.querySelectorAll('[data-lc-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          typeFilter = btn.getAttribute('data-lc-filter') || 'all';
          box.querySelectorAll('[data-lc-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
          renderRows();
        });
      });

      if (showIgnoredBtn) {
        showIgnoredBtn.addEventListener('click', () => {
          if (!showIgnored && ignored.size === 0 && app && app.showToast) {
            app.showToast('No ignored rows yet — click Ignore on any row first.');
          }
          showIgnored = !showIgnored;
          renderRows();
        });
      }

      renderRows();
    }

    if (projectId === 'redirect-rule-checker') {
      const box = document.getElementById('rr-demo-box');
      const genPanel = document.getElementById('rr-tab-generator');
      const chkPanel = document.getElementById('rr-tab-checker');
      const inputEl = document.getElementById('rr-input');
      const typeEl = document.getElementById('rr-type');
      const exactEl = document.getElementById('rr-exact');
      const genBtn = document.getElementById('rr-gen-btn');
      const copyBtn = document.getElementById('rr-copy-btn');
      const outEl = document.getElementById('rr-output');
      const tbody = document.getElementById('rr-tbody');
      if (!box || !genPanel || !chkPanel || !inputEl || !outEl || !tbody) return;

      const app = api();
      const esc = app ? app.escapeHtml : (s) => s;
      let statusFilter = 'all';

      const toPath = (raw) => {
        const cleaned = String(raw || '').trim();
        if (!cleaned) return '';
        try {
          const u = new URL(cleaned, 'https://example.com');
          return u.pathname + (u.search || '');
        } catch (err) {
          return cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
        }
      };

      const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

      const generateRules = () => {
        const mode = typeEl && typeEl.value === 'redirect' ? 'redirect' : 'permanent';
        const exact = exactEl ? exactEl.checked : true;
        const lines = String(inputEl.value || '').split(/\r?\n/);
        const rules = [];
        lines.forEach((line) => {
          const trimmed = line.trim();
          if (!trimmed) return;
          const cols = trimmed.includes('\t')
            ? trimmed.split('\t')
            : trimmed.includes(',')
              ? trimmed.split(',')
              : trimmed.split(/\s{2,}/);
          if (cols.length < 2) return;
          const fromRaw = cols[0].trim();
          const toRaw = cols[1].trim();
          if (/^from\s*url$/i.test(fromRaw) && /^to\s*url$/i.test(toRaw)) return;
          const fromPath = toPath(fromRaw);
          const toDest = toPath(toRaw);
          if (!fromPath || !toDest) return;
          const pattern = `^${escapeRegex(fromPath)}${exact ? '$' : ''}`;
          rules.push(`rewrite "${pattern}" ${toDest} ${mode};`);
        });
        outEl.textContent = rules.length
          ? rules.join('\n')
          : 'No valid From URL / To URL rows found. Separate columns with Tab or comma.';
      };

      const renderCheckRows = () => {
        const visible = RR_SAMPLE_RESULTS.filter((r) => statusFilter === 'all' || r.status === statusFilter);
        tbody.innerHTML = visible
          .map((r) => {
            const isPass = r.status === 'pass';
            return `
              <tr>
                <td><span class="rr-badge ${isPass ? 'is-pass' : 'is-fail'}">${isPass ? 'PASS' : 'FAIL'}</span></td>
                <td class="rr-url">${esc(r.source)}</td>
                <td><span class="rr-code ${isPass ? '' : 'is-err'}">${esc(r.code)}</span></td>
                <td class="rr-url">${esc(r.dest)}</td>
                <td class="rr-ms">${esc(r.ms)}</td>
              </tr>`;
          })
          .join('');
      };

      box.querySelectorAll('[data-rr-tab]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const tab = btn.getAttribute('data-rr-tab');
          box.querySelectorAll('[data-rr-tab]').forEach((b) => b.classList.toggle('is-active', b === btn));
          genPanel.hidden = tab !== 'generator';
          chkPanel.hidden = tab !== 'checker';
        });
      });

      box.querySelectorAll('[data-rr-filter]').forEach((btn) => {
        btn.addEventListener('click', () => {
          statusFilter = btn.getAttribute('data-rr-filter') || 'all';
          box.querySelectorAll('[data-rr-filter]').forEach((b) => b.classList.toggle('is-active', b === btn));
          renderCheckRows();
        });
      });

      if (genBtn) genBtn.addEventListener('click', generateRules);
      if (typeEl) typeEl.addEventListener('change', generateRules);
      if (exactEl) exactEl.addEventListener('change', generateRules);
      if (copyBtn) {
        copyBtn.addEventListener('click', () => {
          const txt = outEl.textContent || '';
          if (!txt || txt.startsWith('No valid')) return;
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(txt).then(() => {
              if (app && app.showToast) app.showToast('NGINX rewrite rules copied.');
            }).catch(() => {});
          }
        });
      }

      generateRules();
      renderCheckRows();
    }
  }

  function initCommandPalette() {
    const modal = document.getElementById('cmd-palette');
    const toggleBtn = document.getElementById('cmd-toggle');
    const closeBtn = document.getElementById('cmd-close-btn');
    const input = document.getElementById('cmd-input');
    const listEl = document.getElementById('cmd-list');
    if (!modal || !input || !listEl) return;

    let activeIndex = 0;
    let filteredCommands = [];
    let lastFocus = null;

    const buildCommands = () => {
      const app = api();
      if (!app) return [];
      const data = app.data;
      const cmds = [];

      const goSection = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };

      cmds.push(
        { group: 'Actions', icon: 'CV', title: 'Preview Resume PDF', sub: 'Open in macOS preview window', badge: 'modal', run: () => openResumeModal(toggleBtn) },
        { group: 'Actions', icon: '↓', title: 'Download Resume PDF', sub: data.profile.resumePath, badge: 'file', run: () => {
          const safeResume = (app.safeUrl ? app.safeUrl(data.profile.resumePath) : data.profile.resumePath) || 'assets/Santhagarooban_D_Resume.pdf';
          const a = document.createElement('a');
          a.href = safeResume;
          a.download = 'Santhagarooban_D_Resume.pdf';
          a.click();
          app.showToast('Downloading resume PDF...');
        }},
        { group: 'Actions', icon: '⊞', title: 'Switch to Bento Grid View', sub: 'Apple / Linear modular mosaic layout', badge: 'view', run: () => {
          if (window.PortfolioBento && typeof window.PortfolioBento.enter === 'function') {
            window.PortfolioBento.enter();
          }
        }},
        { group: 'Actions', icon: 'OS', title: 'Toggle macOS Desktop Mode', sub: 'One-click switch to Santhagarooban OS workspace', badge: 'view', run: () => {
          if (window.PortfolioOS && typeof window.PortfolioOS.toggle === 'function') {
            window.PortfolioOS.toggle();
          }
        }},
        { group: 'Actions', icon: '>_', title: 'Open Interactive Terminal', sub: 'Run commands like help, skills, theme', badge: 'tool', run: () => openTerminal() },
        { group: 'Actions', icon: '@', title: 'Copy Email Address', sub: data.profile.email, badge: 'copy', run: () => app.copyEmail() },
        { group: 'Actions', icon: '◐', title: 'Toggle Light / Dark Mode', sub: 'Switch appearance immediately', badge: 'theme', run: () => {
          const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          app.applyTheme(next);
          app.showToast(`Switched to ${next} mode.`);
        }}
      );

      [
        ['hero', 'Top / Hero'],
        ['about', 'About Me'],
        ['skills', 'Skills & Stack'],
        ['experience', 'Experience & Education'],
        ['projects', 'Featured Projects'],
        ['writing', 'Writing & Notes'],
        ['contact', 'Contact']
      ].forEach(([id, label]) => {
        cmds.push({ group: 'Navigate', icon: '#', title: label, sub: `Jump to #${id}`, badge: 'section', run: () => goSection(id) });
      });

      data.projects.forEach((p) => {
        const keywords =
          p.id === 'visual-regression-tool'
            ? 'diff slider pixelmatch playwright qa'
            : p.id === 'manageengine-platform'
              ? 'rtl ltr arabic chinese localisation'
              : p.id === 'language-checker'
                ? 'lingua python language checker locale scan csv'
                : p.id === 'redirect-rule-checker'
                  ? 'nginx rewrite redirect 301 302 rule checker history compare csv sqlite'
                  : 'ai openai translation python';
        cmds.push({
          group: 'Projects',
          icon: '◆',
          title: p.title,
          sub: `${p.category} · ${keywords}`,
          badge: 'case study',
          run: () => app.openProjectModal(p, toggleBtn)
        });
      });

      data.posts.forEach((post) => {
        cmds.push({
          group: 'Writing',
          icon: '✎',
          title: post.title,
          sub: post.readTime,
          badge: 'article',
          run: () => app.openPostModal(post, toggleBtn)
        });
      });

      (app.presets || []).forEach((preset) => {
        cmds.push({
          group: 'UI Color',
          icon: '●',
          title: `Accent: ${preset.label}`,
          sub: `Switch UI palette to ${preset.label}`,
          badge: 'color',
          swatch: preset.dark.accent,
          run: () => {
            app.applyAccent({ mode: 'preset', value: preset.id });
            app.showToast(`UI color switched to ${preset.label}.`);
          }
        });
      });

      if (window.PortfolioI18n && Array.isArray(window.PortfolioI18n.languages)) {
        window.PortfolioI18n.languages.forEach((lang) => {
          cmds.push({
            group: 'Language',
            icon: lang.short.toUpperCase(),
            title: `Language: ${lang.name}`,
            sub: `Switch portfolio language (${lang.code}${lang.dir === 'rtl' ? ' · RTL' : ''})`,
            badge: lang.dir === 'rtl' ? 'rtl' : 'i18n',
            run: () => window.PortfolioI18n.setLanguage(lang.code)
          });
        });
      }

      return cmds;
    };

    const renderList = (query) => {
      const app = api();
      const esc = app ? app.escapeHtml : (s) => s;
      const all = buildCommands();
      const q = query.trim().toLowerCase();
      filteredCommands = q
        ? all.filter((c) => `${c.group} ${c.title} ${c.sub} ${c.badge}`.toLowerCase().includes(q))
        : all;

      if (!filteredCommands.length) {
        listEl.innerHTML = `<div class="cmd-empty">No matching commands for "${esc(query)}".</div>`;
        return;
      }

      if (activeIndex >= filteredCommands.length) activeIndex = 0;

      let lastGroup = '';
      listEl.innerHTML = filteredCommands
        .map((cmd, idx) => {
          const groupHeader =
            cmd.group !== lastGroup
              ? `<div class="cmd-group-label">${esc(cmd.group)}</div>`
              : '';
          lastGroup = cmd.group;
          const dotStyle = cmd.swatch ? `style="color:${cmd.swatch};"` : '';
          return `
            ${groupHeader}
            <button type="button" class="cmd-item ${idx === activeIndex ? 'is-active' : ''}" role="option" aria-selected="${idx === activeIndex}" data-cmd-idx="${idx}">
              <span class="cmd-item-icon" ${dotStyle}>${esc(cmd.icon)}</span>
              <span class="cmd-item-text">
                <span class="cmd-item-title">${esc(cmd.title)}</span>
                <span class="cmd-item-sub">${esc(cmd.sub)}</span>
              </span>
              <span class="cmd-item-badge">${esc(cmd.badge)}</span>
            </button>
          `;
        })
        .join('');

      listEl.querySelectorAll('.cmd-item').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-cmd-idx'));
          const chosen = filteredCommands[idx];
          if (chosen) {
            closePalette();
            chosen.run();
          }
        });
      });

      const activeEl = listEl.querySelector('.cmd-item.is-active');
      if (activeEl && activeEl.scrollIntoView) {
        activeEl.scrollIntoView({ block: 'nearest' });
      }
    };

    const openPalette = () => {
      if (!modal.hidden) return;
      lastFocus = document.activeElement;
      input.value = '';
      activeIndex = 0;
      renderList('');
      modal.hidden = false;
      document.body.classList.add('modal-open');
      setTimeout(() => input.focus(), 10);
    };

    const closePalette = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      const otherOpen =
        !document.getElementById('content-modal').hidden ||
        !document.getElementById('terminal-modal').hidden;
      if (!otherOpen) document.body.classList.remove('modal-open');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
      lastFocus = null;
    };

    if (toggleBtn) toggleBtn.addEventListener('click', openPalette);
    if (closeBtn) closeBtn.addEventListener('click', closePalette);
    modal.addEventListener('click', (event) => {
      if (event.target && event.target.getAttribute('data-close-cmd') === 'true') {
        closePalette();
      }
    });

    input.addEventListener('input', () => {
      activeIndex = 0;
      renderList(input.value);
    });

    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        if (filteredCommands.length) {
          activeIndex = (activeIndex + 1) % filteredCommands.length;
          renderList(input.value);
        }
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        if (filteredCommands.length) {
          activeIndex = (activeIndex - 1 + filteredCommands.length) % filteredCommands.length;
          renderList(input.value);
        }
      } else if (event.key === 'Enter') {
        event.preventDefault();
        const chosen = filteredCommands[activeIndex];
        if (chosen) {
          closePalette();
          chosen.run();
        }
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closePalette();
      }
    });

    document.addEventListener('keydown', (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if (modal.hidden) openPalette();
        else closePalette();
      }
    });

    window.PortfolioFeaturesOpenPalette = openPalette;
  }

  let openTerminal = () => {};

  function initTerminal() {
    const modal = document.getElementById('terminal-modal');
    const dialog = document.getElementById('terminal-dialog');
    const toggleBtn = document.getElementById('terminal-toggle');
    const closeBtn = document.getElementById('terminal-close-btn');
    const expandBtn = document.getElementById('terminal-expand-btn');
    const quickbar = document.getElementById('terminal-quickbar');
    const output = document.getElementById('terminal-output');
    const form = document.getElementById('terminal-form');
    const input = document.getElementById('terminal-input');
    if (!modal || !output || !form || !input) return;

    const COMMAND_NAMES = ['help', 'whoami', 'skills', 'experience', 'projects', 'writing', 'open', 'contact', 'copy', 'resume', 'theme', 'ls', 'date', 'bento', 'os', 'clear', 'exit'];
    const history = [];
    let historyIdx = -1;
    let initialized = false;
    let lastFocus = null;

    const appendLine = (text, cls) => {
      const div = document.createElement('div');
      div.className = `term-line ${cls || ''}`;
      div.textContent = text;
      output.appendChild(div);
      output.scrollTop = output.scrollHeight;
    };

    const runCommand = (raw) => {
      const app = api();
      if (!app) return;
      const trimmed = raw.trim();
      appendLine(`➜ ~ ${trimmed}`, 'term-cmd');
      if (!trimmed) return;

      history.unshift(trimmed);
      historyIdx = -1;

      const parts = trimmed.split(/\s+/);
      const cmd = parts[0].toLowerCase();
      const arg = parts.slice(1).join(' ').toLowerCase();
      const d = app.data;

      switch (cmd) {
        case 'help':
          appendLine('Available commands:', 'term-accent');
          appendLine('  whoami              Profile summary & current role');
          appendLine('  skills              List all skills by category');
          appendLine('  experience          Career & education timeline');
          appendLine('  projects            List featured projects (use: open 1..5)');
          appendLine('  writing             List technical notes');
          appendLine('  contact             Email, phone & location');
          appendLine('  copy                Copy email address to clipboard');
          appendLine('  resume              Open macOS resume preview modal');
          appendLine('  theme <name>        light | dark | cyan | emerald | violet | amber | rose | blue');
          appendLine('  os                  Launch Santhagarooban OS Desktop Mode');
          appendLine('  ls / date / clear / exit');
          break;

        case 'whoami':
          appendLine(`${d.profile.name} — ${d.profile.role}`, 'term-accent');
          appendLine(d.profile.heroSummary);
          break;

        case 'skills':
          d.skillGroups.forEach((g) => {
            appendLine(`[${g.title}]`, 'term-accent');
            appendLine(`  ${g.skills.join(' · ')}`);
          });
          break;

        case 'experience':
          d.timeline.forEach((item) => {
            appendLine(`${item.title} — ${item.organization} (${item.period})`, 'term-accent');
            item.highlights.forEach((h) => appendLine(`  • ${h}`));
          });
          break;

        case 'projects':
          d.projects.forEach((p, idx) => {
            appendLine(`${idx + 1}. ${p.title}  [${p.category}]`, 'term-accent');
            appendLine(`   ${p.techStack.join(', ')}`, 'term-muted');
          });
          appendLine('Tip: run "open 1", "open 2", or "open 3" to launch a case study.', 'term-ok');
          break;

        case 'open': {
          const idx = parseInt(arg, 10) - 1;
          const project =
            (!Number.isNaN(idx) && d.projects[idx]) ||
            d.projects.find((p) => p.id.includes(arg) || p.title.toLowerCase().includes(arg));
          if (project) {
            appendLine(`Opening ${project.title}...`, 'term-ok');
            closeTerminal();
            app.openProjectModal(project, toggleBtn);
          } else {
            appendLine(`Project not found: "${arg}". Try "projects" or "open 1".`, 'term-err');
          }
          break;
        }

        case 'writing':
          d.posts.forEach((post, idx) => {
            appendLine(`${idx + 1}. ${post.title} (${post.readTime})`, 'term-accent');
          });
          break;

        case 'contact':
          appendLine(`Email:    ${d.profile.email}`, 'term-accent');
          appendLine(`Phone:    ${d.profile.phone}`);
          appendLine(`Location: ${d.profile.location}`);
          break;

        case 'copy':
          app.copyEmail();
          appendLine(`Copied ${d.profile.email} to clipboard.`, 'term-ok');
          break;

        case 'resume':
          appendLine('Launching macOS resume preview...', 'term-ok');
          closeTerminal();
          openResumeModal(toggleBtn);
          break;

        case 'theme': {
          if (arg === 'light' || arg === 'dark') {
            app.applyTheme(arg);
            appendLine(`Theme switched to ${arg} mode.`, 'term-ok');
          } else if (app.presets.some((p) => p.id === arg)) {
            app.applyAccent({ mode: 'preset', value: arg });
            appendLine(`Accent color switched to ${arg}.`, 'term-ok');
          } else {
            appendLine('Usage: theme <light|dark|cyan|emerald|violet|amber|rose|blue>', 'term-err');
          }
          break;
        }

        case 'ls':
          appendLine('about.md   skills.json   experience.log   projects/   writing/   contact.sh   Santhagarooban_D_Resume.pdf', 'term-muted');
          break;

        case 'date':
          appendLine(new Date().toString(), 'term-muted');
          break;

        case 'bento':
          if (window.PortfolioBento && typeof window.PortfolioBento.enter === 'function') {
            appendLine('Launching Bento Grid View...', 'term-ok');
            closeTerminal();
            window.PortfolioBento.enter();
          }
          break;

        case 'os':
          if (window.PortfolioOS && typeof window.PortfolioOS.enter === 'function') {
            appendLine('Launching Santhagarooban OS...', 'term-ok');
            closeTerminal();
            window.PortfolioOS.enter();
          }
          break;

        case 'clear':
          output.innerHTML = '';
          break;

        case 'exit':
          closeTerminal();
          break;

        default:
          appendLine(`zsh: command not found: ${cmd}. Type "help" for available commands.`, 'term-err');
      }
    };

    const closeTerminal = () => {
      if (modal.hidden) return;
      modal.hidden = true;
      if (dialog) dialog.classList.remove('is-expanded');
      const otherOpen =
        !document.getElementById('content-modal').hidden ||
        !document.getElementById('cmd-palette').hidden;
      if (!otherOpen) document.body.classList.remove('modal-open');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
      lastFocus = null;
    };

    openTerminal = () => {
      if (!modal.hidden) return;
      lastFocus = document.activeElement;
      if (!initialized) {
        initialized = true;
        appendLine('Welcome to Santhagarooban D — Interactive Portfolio Terminal v1.0', 'term-accent');
        appendLine('Type "help" or tap a quick command below.', 'term-muted');
      }
      modal.hidden = false;
      document.body.classList.add('modal-open');
      setTimeout(() => input.focus(), 20);
    };

    if (quickbar) {
      ['help', 'whoami', 'skills', 'projects', 'open 2', 'resume', 'theme violet', 'contact', 'clear'].forEach((cmd) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.className = 'term-chip';
        chip.textContent = cmd;
        chip.addEventListener('click', () => {
          runCommand(cmd);
          input.focus();
        });
        quickbar.appendChild(chip);
      });
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const val = input.value;
      input.value = '';
      runCommand(val);
    });

    input.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowUp' && history.length) {
        event.preventDefault();
        historyIdx = Math.min(history.length - 1, historyIdx + 1);
        input.value = history[historyIdx];
      } else if (event.key === 'ArrowDown') {
        event.preventDefault();
        historyIdx = Math.max(-1, historyIdx - 1);
        input.value = historyIdx === -1 ? '' : history[historyIdx];
      } else if (event.key === 'Tab') {
        const val = input.value.trim().toLowerCase();
        const match = COMMAND_NAMES.find((c) => c.startsWith(val));
        if (match) {
          event.preventDefault();
          input.value = match;
        }
      }
    });

    if (toggleBtn) toggleBtn.addEventListener('click', openTerminal);
    if (closeBtn) closeBtn.addEventListener('click', closeTerminal);
    if (expandBtn && dialog) {
      expandBtn.addEventListener('click', () => {
        const expanded = dialog.classList.toggle('is-expanded');
        expandBtn.setAttribute('aria-pressed', String(expanded));
      });
    }

    modal.addEventListener('click', (event) => {
      if (event.target && event.target.getAttribute('data-close-terminal') === 'true') {
        closeTerminal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !modal.hidden) {
        closeTerminal();
      }
    });
  }

  window.PortfolioFeatures = {
    openResumeModal,
    getProjectDemoHtml,
    bindProjectDemo,
    openTerminal: () => openTerminal(),
    openPalette: () => {
      if (typeof window.PortfolioFeaturesOpenPalette === 'function') {
        window.PortfolioFeaturesOpenPalette();
      }
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const resumeBtn = document.getElementById('resume-preview-btn');
    const mobileResumeBtn = document.getElementById('mobile-resume-preview-btn');
    const mobileCmdBtn = document.getElementById('mobile-cmd-btn');
    const mobileTermBtn = document.getElementById('mobile-terminal-btn');
    const closeDrawer = () => {
      const menuToggle = document.getElementById('menu-toggle');
      const mobileNav = document.getElementById('mobile-nav');
      if (mobileNav && !mobileNav.hidden) mobileNav.hidden = true;
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
      }
    };

    if (resumeBtn) {
      resumeBtn.addEventListener('click', () => openResumeModal(resumeBtn));
    }
    if (mobileResumeBtn) {
      mobileResumeBtn.addEventListener('click', () => {
        closeDrawer();
        openResumeModal(mobileResumeBtn);
      });
    }
    if (mobileCmdBtn) {
      mobileCmdBtn.addEventListener('click', () => {
        closeDrawer();
        window.PortfolioFeatures.openPalette();
      });
    }
    if (mobileTermBtn) {
      mobileTermBtn.addEventListener('click', () => {
        closeDrawer();
        window.PortfolioFeatures.openTerminal();
      });
    }
    initCommandPalette();
    initTerminal();
  });
})();
