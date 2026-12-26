(function () {
  'use strict';

  const APPS = [
    {
      id: 'about',
      label: 'About',
      deskLabel: 'About.app',
      title: 'about-me.app',
      glyph: 'SD',
      svg: 'SD',
      width: 496,
      height: 520,
      left: 44,
      top: 44,
      defaultOpen: true,
      onDesktop: false
    },
    {
      id: 'projects',
      label: 'Projects',
      deskLabel: 'Projects',
      title: 'projects/',
      glyph: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>',
      width: 620,
      height: 480,
      left: 118,
      top: 48,
      defaultOpen: false,
      onDesktop: true
    },
    {
      id: 'diff',
      label: 'Diff Tool',
      deskLabel: 'VisualDiff.app',
      title: 'visual-regression.diff',
      glyph: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
      width: 580,
      height: 340,
      left: 564,
      top: 388,
      defaultOpen: true,
      onDesktop: true
    },
    {
      id: 'resume',
      label: 'Resume',
      deskLabel: 'Resume.pdf',
      title: 'Santhagarooban_D_Resume.pdf',
      glyph: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
      width: 720,
      height: 540,
      left: 160,
      top: 32,
      defaultOpen: false,
      onDesktop: true
    },
    {
      id: 'terminal',
      label: 'Terminal',
      deskLabel: 'Terminal.app',
      title: 'santha@portfolio ~ zsh',
      glyph: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>',
      width: 580,
      height: 340,
      left: 564,
      top: 28,
      defaultOpen: true,
      onDesktop: false
    },
    {
      id: 'writing',
      label: 'Writing',
      deskLabel: 'Notes.md',
      title: 'notes.md',
      glyph: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
      width: 580,
      height: 440,
      left: 200,
      top: 66,
      defaultOpen: false,
      onDesktop: true
    },
    {
      id: 'contact',
      label: 'Contact',
      deskLabel: 'Contact.sh',
      title: 'contact.sh',
      glyph: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>',
      width: 540,
      height: 575,
      left: 240,
      top: 28,
      defaultOpen: false,
      onDesktop: true
    }
  ];

  let rootEl = null;
  let stageEl = null;
  let clockEl = null;
  let clockTimer = null;
  let built = false;
  let zCounter = 40;
  let lastSubmitAt = 0;

  function api() {
    return window.PortfolioAPI;
  }

  function esc(v) {
    const app = api();
    return app && app.escapeHtml ? app.escapeHtml(v) : String(v);
  }

  function cleanUrl(v) {
    const app = api();
    return app && app.safeUrl ? app.safeUrl(v) : '';
  }

  function isMobileOS() {
    return window.innerWidth <= 768;
  }

  function formatClock() {
    const now = new Date();
    return now.toLocaleString('en-US', {
      weekday: 'short',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }

  function updateClock() {
    if (clockEl) clockEl.textContent = formatClock();
  }

  function setDockOpen(appId, isOpen) {
    if (!rootEl) return;
    const dockBtn = rootEl.querySelector(`.os-dock-item[data-app="${appId}"]`);
    if (dockBtn) dockBtn.classList.toggle('is-open', isOpen);
  }

  function focusWindow(win) {
    if (!stageEl || !win) return;
    stageEl.querySelectorAll('.os-window').forEach((w) => w.classList.remove('is-focused'));
    zCounter += 1;
    win.style.zIndex = String(zCounter);
    win.classList.add('is-focused');
  }

  function makeDraggable(win, handle) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    handle.addEventListener('pointerdown', (event) => {
      if (isMobileOS() || win.classList.contains('is-maximized')) return;
      if (event.target.closest('button')) return;
      dragging = true;
      focusWindow(win);
      startX = event.clientX;
      startY = event.clientY;
      origLeft = parseFloat(win.style.left) || win.offsetLeft;
      origTop = parseFloat(win.style.top) || win.offsetTop;
      handle.setPointerCapture(event.pointerId);
    });

    handle.addEventListener('pointermove', (event) => {
      if (!dragging || !stageEl) return;
      const dx = event.clientX - startX;
      const dy = event.clientY - startY;
      const maxLeft = Math.max(0, stageEl.clientWidth - 120);
      const maxTop = Math.max(0, stageEl.clientHeight - 80);
      const nextLeft = Math.min(maxLeft, Math.max(-win.offsetWidth + 120, origLeft + dx));
      const nextTop = Math.min(maxTop, Math.max(0, origTop + dy));
      win.style.left = `${nextLeft}px`;
      win.style.top = `${nextTop}px`;
    });

    const stop = () => {
      dragging = false;
    };
    handle.addEventListener('pointerup', stop);
    handle.addEventListener('pointercancel', stop);
  }

  function mountAppContent(appId, bodyEl) {
    const app = api();
    if (!app) return;
    const d = app.data;

    if (appId === 'about') {
      bodyEl.innerHTML = `
        <div class="os-about-hero">
          <div class="monogram-avatar" aria-hidden="true"><span>SD</span></div>
          <div>
            <div class="os-about-name">${esc(d.profile.name)}</div>
            <div class="os-about-role">${esc(d.profile.role)}</div>
            <div class="os-about-client">Pinakin InfoTech · Client: Zoho Corp. (ManageEngine Webmaster)</div>
          </div>
        </div>
        <div class="os-stats-strip">
          ${d.highlights
            .map(
              (h) => `
              <div class="os-stat-box">
                <div class="os-stat-num">${esc(h.value)}</div>
                <div class="os-stat-lbl">${esc(h.label)}</div>
              </div>`
            )
            .join('')}
        </div>
        <p style="font-size:0.88rem;line-height:1.65;">${esc(d.profile.heroSummary)}</p>
        <div class="os-app-actions">
          <button type="button" class="btn btn-sm btn-primary" data-os-open="projects">Open Projects</button>
          <button type="button" class="btn btn-sm btn-secondary" data-os-open="resume">Resume.pdf</button>
          <button type="button" class="btn btn-sm btn-outline" data-os-open="contact">Contact.sh</button>
        </div>
        <div class="chip-list">
          <span class="chip chip-subtle">B.E. CSE (2024)</span>
          <span class="chip chip-subtle">HTML5 · CSS3 · ES6+</span>
          <span class="chip chip-subtle">Drupal · OpenCms</span>
          <span class="chip chip-subtle">Python · Playwright</span>
        </div>
      `;
      bodyEl.querySelectorAll('[data-os-open]').forEach((btn) => {
        btn.addEventListener('click', () => openApp(btn.getAttribute('data-os-open')));
      });
      return;
    }

    if (appId === 'projects') {
      bodyEl.innerHTML = `
        <div class="os-proj-list">
          ${d.projects
            .map(
              (p) => `
              <button type="button" class="os-proj-item" data-os-proj="${esc(p.id)}">
                <img src="${esc(cleanUrl(p.cover))}" alt="${esc(p.coverAlt)}" class="os-proj-thumb">
                <div style="text-align:left;min-width:0;">
                  <div class="os-proj-title">${esc(p.title)}</div>
                  <div class="os-proj-desc">${esc(p.summary)}</div>
                  <div class="chip-list">
                    ${p.techStack.slice(0, 4).map((t) => `<span class="chip chip-subtle">${esc(t)}</span>`).join('')}
                  </div>
                </div>
              </button>`
            )
            .join('')}
        </div>
      `;
      bodyEl.querySelectorAll('[data-os-proj]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-os-proj');
          const project = d.projects.find((item) => item.id === id);
          if (project) app.openProjectModal(project, btn);
        });
      });
      return;
    }

    if (appId === 'diff') {
      bodyEl.innerHTML = `
        <div class="diff-viewport" id="os-diff-viewport" style="--split: 50%; height: 210px;">
          <div class="diff-layer diff-layer-before">
            <div class="diff-mock-nav">
              <span class="diff-mock-brand">baseline.manageengine</span>
              <span class="diff-mock-tag">BEFORE</span>
            </div>
            <div class="diff-mock-hero">
              <div>
                <div class="diff-mock-title">Migration Layout v2</div>
                <p class="diff-mock-sub">Clean baseline spacing and aligned button.</p>
                <span class="diff-mock-btn">Start Trial</span>
              </div>
              <div class="diff-mock-panel">
                <div class="diff-bar"></div>
                <div class="diff-bar diff-bar-short"></div>
              </div>
            </div>
          </div>
          <div class="diff-layer diff-layer-after show-highlights" id="os-diff-after">
            <div class="diff-mock-nav">
              <span class="diff-mock-brand">candidate.manageengine</span>
              <span class="diff-mock-tag is-diff">AFTER · DIFF</span>
            </div>
            <div class="diff-mock-hero">
              <div>
                <div class="diff-mock-title">Migration Layout v2</div>
                <p class="diff-mock-sub">Shifted CTA &amp; panel drift highlighted.</p>
                <span class="diff-mock-btn">Start Trial</span>
              </div>
              <div class="diff-mock-panel">
                <div class="diff-bar diff-bar-shift"></div>
                <div class="diff-bar diff-bar-short"></div>
              </div>
            </div>
          </div>
          <div class="diff-divider" aria-hidden="true"><span class="diff-handle">⇄</span></div>
          <input type="range" min="4" max="96" value="50" class="diff-range" id="os-diff-range" aria-label="Drag visual diff slider">
        </div>
        <div class="diff-caption" style="margin-top:12px;">
          <span id="os-diff-readout">Split: 50% · 2 regressions detected</span>
          <button type="button" class="demo-toggle-btn is-active" id="os-diff-toggle" aria-pressed="true">Overlay: ON</button>
        </div>
      `;
      const vp = bodyEl.querySelector('#os-diff-viewport');
      const range = bodyEl.querySelector('#os-diff-range');
      const readout = bodyEl.querySelector('#os-diff-readout');
      const after = bodyEl.querySelector('#os-diff-after');
      const toggle = bodyEl.querySelector('#os-diff-toggle');
      let show = true;
      const sync = () => {
        if (vp && range) vp.style.setProperty('--split', `${range.value}%`);
        if (readout && range) {
          readout.textContent = show
            ? `Split: ${range.value}% · 2 regressions detected`
            : `Split: ${range.value}% · Raw comparison`;
        }
      };
      if (range) range.addEventListener('input', sync);
      if (toggle && after) {
        toggle.addEventListener('click', () => {
          show = !show;
          after.classList.toggle('show-highlights', show);
          toggle.classList.toggle('is-active', show);
          toggle.setAttribute('aria-pressed', String(show));
          toggle.textContent = show ? 'Overlay: ON' : 'Overlay: OFF';
          sync();
        });
      }
      return;
    }

    if (appId === 'resume') {
      const safeResume = cleanUrl(d.profile.resumePath) || 'assets/Santhagarooban_D_Resume.pdf';
      bodyEl.innerHTML = `
        <div class="resume-toolbar">
          <div class="resume-toolbar-meta">${esc(safeResume)}</div>
          <div class="resume-toolbar-actions">
            <a href="${esc(safeResume)}" class="btn btn-sm btn-outline" target="_blank" rel="noopener noreferrer">Open Tab ↗</a>
            <a href="${esc(safeResume)}" class="btn btn-sm btn-primary" download="Santhagarooban_D_Resume.pdf">Download PDF</a>
          </div>
        </div>
        <div class="resume-frame-wrap" style="height:calc(100% - 78px);min-height:280px;">
          <iframe src="${esc(safeResume)}#view=FitH" class="resume-iframe" title="Santhagarooban D Resume Preview"></iframe>
        </div>
        <p class="modal-note" style="margin-top:10px;padding:8px 12px;font-size:0.76rem;">If inline PDF preview is unavailable in your browser, use <strong>Open Tab ↗</strong> or <strong>Download PDF</strong>.</p>
      `;
      return;
    }

    if (appId === 'writing') {
      bodyEl.innerHTML = `
        <div class="os-note-list">
          ${d.posts
            .map(
              (post) => `
              <button type="button" class="os-note-item" data-os-post="${esc(post.id)}">
                <div class="os-note-meta">${esc(post.date)} · ${esc(post.readTime)}</div>
                <div class="os-note-title">${esc(post.title)}</div>
                <div class="os-note-excerpt">${esc(post.excerpt)}</div>
              </button>`
            )
            .join('')}
        </div>
      `;
      bodyEl.querySelectorAll('[data-os-post]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.getAttribute('data-os-post');
          const post = d.posts.find((item) => item.id === id);
          if (post) app.openPostModal(post, btn);
        });
      });
      return;
    }

    if (appId === 'terminal') {
      bodyEl.classList.add('is-flush');
      bodyEl.innerHTML = `
        <div class="terminal-quickbar" id="os-term-quickbar" aria-label="Quick commands"></div>
        <div class="os-term-output" id="os-term-out"></div>
        <form class="os-term-form" id="os-term-form" autocomplete="off">
          <span class="term-prompt-label" aria-hidden="true">➜ ~</span>
          <input type="text" class="terminal-input" id="os-term-input" placeholder="Type a command (try: help)" spellcheck="false" aria-label="OS Terminal input">
        </form>
      `;
      const quickbar = bodyEl.querySelector('#os-term-quickbar');
      const out = bodyEl.querySelector('#os-term-out');
      const form = bodyEl.querySelector('#os-term-form');
      const input = bodyEl.querySelector('#os-term-input');
      const COMMAND_NAMES = ['help', 'whoami', 'skills', 'experience', 'projects', 'writing', 'notes', 'open', 'read', 'contact', 'copy', 'resume', 'theme', 'ls', 'pwd', 'uname', 'date', 'echo', 'history', 'cmd', 'web', 'clear', 'exit'];
      const history = [];
      let historyIdx = -1;

      const print = (text, cls) => {
        const line = document.createElement('div');
        line.className = `term-line ${cls || ''}`;
        line.textContent = text;
        out.appendChild(line);
        out.scrollTop = out.scrollHeight;
      };

      const execute = (inputRaw) => {
        const raw = String(inputRaw || '').trim();
        print(`➜ ~ ${raw}`, 'term-cmd');
        if (!raw) return;

        history.unshift(raw);
        historyIdx = -1;

        const parts = raw.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const rest = parts.slice(1).join(' ');
        const arg = rest.toLowerCase();

        switch (cmd) {
          case 'help':
            print('Available commands:', 'term-accent');
            print('  whoami              Profile summary & current role');
            print('  skills              List all skills by category');
            print('  experience          Career & education timeline');
            print('  projects            List projects (use: open 1..5)');
            print('  writing / notes     List articles (use: read 1..3)');
            print('  open <app|1..5>     Launch OS app or project case study');
            print('  read <1..3|name>    Open technical article reader');
            print('  contact / copy      Show contact info or copy email');
            print('  resume              Open Resume.pdf window');
            print('  theme <name|#hex>   light | dark | cyan | emerald | violet | amber | rose | blue');
            print('  ls | pwd | uname | date | echo | history | cmd | web | clear | exit');
            break;

          case 'whoami':
            print(`${d.profile.name} — ${d.profile.role}`, 'term-accent');
            print(d.profile.heroSummary);
            break;

          case 'skills':
            d.skillGroups.forEach((g) => {
              print(`[${g.title}]`, 'term-accent');
              print(`  ${g.skills.join(' · ')}`);
            });
            break;

          case 'experience':
            d.timeline.forEach((item) => {
              print(`${item.title} — ${item.organization} (${item.period})`, 'term-accent');
              item.highlights.forEach((h) => print(`  • ${h}`));
            });
            break;

          case 'projects':
            d.projects.forEach((p, idx) => {
              print(`${idx + 1}. ${p.title} [${p.category}]`, 'term-accent');
              print(`   ${p.techStack.join(', ')}`, 'term-muted');
            });
            print('Tip: run "open 1", "open 2", or "open 3" to launch a case study.', 'term-ok');
            break;

          case 'writing':
          case 'notes':
            d.posts.forEach((post, idx) => {
              print(`${idx + 1}. ${post.title} (${post.readTime})`, 'term-accent');
            });
            print('Tip: run "read 1", "read 2", or "read 3" to open an article.', 'term-ok');
            break;

          case 'read': {
            if (!arg) {
              print('Usage: read <1..3|keyword>  (e.g. read 1)', 'term-err');
              break;
            }
            const pIdx = parseInt(arg, 10) - 1;
            const post =
              (!Number.isNaN(pIdx) && d.posts[pIdx]) ||
              d.posts.find((item) => item.id.includes(arg) || item.title.toLowerCase().includes(arg));
            if (post) {
              app.openPostModal(post, input);
              print(`Opened article: ${post.title}`, 'term-ok');
            } else {
              print(`Article not found: "${arg}". Try "writing" or "read 1".`, 'term-err');
            }
            break;
          }

          case 'open': {
            if (!arg) {
              print('Usage: open <about|projects|diff|resume|writing|contact|1..5>', 'term-err');
              break;
            }
            const aliases = {
              difftool: 'diff',
              'diff tool': 'diff',
              visualdiff: 'diff',
              'visual-regression.diff': 'diff',
              notes: 'writing',
              'notes.md': 'writing',
              cv: 'resume',
              'resume.pdf': 'resume',
              mail: 'contact',
              'contact.sh': 'contact',
              term: 'terminal',
              zsh: 'terminal'
            };
            const mapped = aliases[arg] || arg;
            const appMatch = APPS.find((a) => a.id === mapped || a.label.toLowerCase() === mapped || a.deskLabel.toLowerCase() === mapped);
            if (appMatch) {
              openApp(appMatch.id);
              print(`Launched ${appMatch.title}`, 'term-ok');
              break;
            }
            const projIdx = parseInt(arg, 10) - 1;
            const projMatch =
              (!Number.isNaN(projIdx) && d.projects[projIdx]) ||
              d.projects.find((p) => p.id.includes(arg) || p.title.toLowerCase().includes(arg));
            if (projMatch) {
              app.openProjectModal(projMatch, input);
              print(`Opened case study: ${projMatch.title}`, 'term-ok');
              break;
            }
            print(`Not found: "${arg}". Try "open projects" or "open 1".`, 'term-err');
            break;
          }

          case 'resume':
            openApp('resume');
            print('Opened Resume.pdf', 'term-ok');
            break;

          case 'contact':
            print(`Email:    ${d.profile.email}`, 'term-accent');
            print(`Phone:    ${d.profile.phone}`);
            print(`Location: ${d.profile.location}`);
            break;

          case 'copy':
            app.copyEmail();
            print(`Copied ${d.profile.email} to clipboard.`, 'term-ok');
            break;

          case 'theme':
            if (arg === 'light' || arg === 'dark') {
              app.applyTheme(arg);
              print(`Switched to ${arg} mode.`, 'term-ok');
            } else if (app.presets.some((p) => p.id === arg)) {
              app.applyAccent({ mode: 'preset', value: arg });
              print(`UI accent set to ${arg}.`, 'term-ok');
            } else if (/^#[0-9a-f]{6}$/i.test(arg)) {
              app.applyAccent({ mode: 'custom', value: arg });
              print(`Custom UI accent set to ${arg.toUpperCase()}.`, 'term-ok');
            } else {
              print('Usage: theme <light|dark|cyan|emerald|violet|amber|rose|blue|#hex>', 'term-err');
            }
            break;

          case 'ls':
            print('about-me.app   projects/   visual-regression.diff   Resume.pdf   notes.md   contact.sh', 'term-muted');
            break;

          case 'pwd':
            print('/Users/santhagarooban/portfolio', 'term-muted');
            break;

          case 'uname':
            print('SanthagaroobanOS 1.0 web-arm64 (zero-build static kernel)', 'term-muted');
            break;

          case 'date':
            print(new Date().toString(), 'term-muted');
            break;

          case 'echo':
            print(rest);
            break;

          case 'history':
            if (!history.length) {
              print('No command history yet.', 'term-muted');
            } else {
              history.slice(0, 15).reverse().forEach((entry, idx) => print(`${idx + 1}  ${entry}`, 'term-muted'));
            }
            break;

          case 'cmd':
            if (window.PortfolioFeatures && typeof window.PortfolioFeatures.openPalette === 'function') {
              window.PortfolioFeatures.openPalette();
              print('Opened Command Palette (⌘K).', 'term-ok');
            }
            break;

          case 'web':
          case 'exit':
            exitOSMode();
            break;

          case 'clear':
            out.innerHTML = '';
            break;

          default:
            print(`zsh: command not found: ${cmd}. Type "help" for available commands.`, 'term-err');
        }
      };

      if (quickbar) {
        ['help', 'whoami', 'skills', 'experience', 'projects', 'open 2', 'writing', 'copy', 'theme violet', 'web', 'clear'].forEach((label) => {
          const chip = document.createElement('button');
          chip.type = 'button';
          chip.className = 'term-chip';
          chip.textContent = label;
          chip.addEventListener('click', () => {
            execute(label);
            input.focus();
          });
          quickbar.appendChild(chip);
        });
      }

      print('➜ ~ whoami', 'term-cmd');
      print(`${d.profile.name} · ${d.profile.location}`, 'term-accent');
      print('➜ ~ skills', 'term-cmd');
      print('Playwright · Python · OpenAI API · Drupal · OpenCms · Node.js · React.js');
      print('Type "help" for all commands (↑↓ history, Tab autocomplete) or "web" to exit.', 'term-muted');

      out.addEventListener('click', () => input.focus());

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

      form.addEventListener('submit', (event) => {
        event.preventDefault();
        const raw = input.value;
        input.value = '';
        execute(raw);
      });
      return;
    }

    if (appId === 'contact') {
      bodyEl.innerHTML = `
        <div class="os-contact-meta">
          <div class="os-contact-pill">
            <strong>Email</strong>
            <span>${esc(d.profile.email)}</span>
          </div>
          <div class="os-contact-pill">
            <strong>Phone</strong>
            <span>${esc(d.profile.phone)}</span>
          </div>
        </div>
        <form id="os-contact-form" class="contact-form" style="padding:16px;gap:12px;" novalidate>
          <div class="hp-field" aria-hidden="true">
            <label for="os-form-honey">Leave blank</label>
            <input type="text" id="os-form-honey" name="_honey" tabindex="-1" autocomplete="off">
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="os-name">Name</label>
              <input type="text" id="os-name" maxlength="100" placeholder="Your name" required>
            </div>
            <div class="form-group">
              <label for="os-email">Email</label>
              <input type="email" id="os-email" maxlength="160" placeholder="you@example.com" required>
            </div>
          </div>
          <div class="form-group">
            <label for="os-subject">Subject</label>
            <input type="text" id="os-subject" maxlength="160" placeholder="Opportunity or project" required>
          </div>
          <div class="form-group">
            <label for="os-message">Message</label>
            <textarea id="os-message" rows="3" maxlength="3000" placeholder="Write your message..." required style="min-height:76px;"></textarea>
          </div>
          <div class="form-group verify-group">
            <div class="slide-verify is-compact" id="os-verify-track" data-verified="false" style="--slide-pct: 0%;">
              <div class="slide-verify-fill" aria-hidden="true"></div>
              <span class="slide-verify-label" id="os-verify-label" aria-live="polite">Slide to verify →</span>
              <input type="range" id="os-verify-range" class="slide-verify-input" min="0" max="100" value="0" aria-label="Slide to verify you are human">
            </div>
            <span class="error-text" id="os-error-verify" role="alert"></span>
          </div>
          <div class="form-actions">
            <button type="submit" class="btn btn-sm btn-primary" id="os-send-btn">Send Message</button>
            <button type="button" class="btn btn-sm btn-outline" id="os-copy-btn">Copy Email</button>
          </div>
        </form>
      `;

      const copyBtn = bodyEl.querySelector('#os-copy-btn');
      if (copyBtn) copyBtn.addEventListener('click', () => app.copyEmail());

      const form = bodyEl.querySelector('#os-contact-form');
      const osHumanCheck =
        app.createSlideVerify
          ? app.createSlideVerify(
              bodyEl.querySelector('#os-verify-track'),
              bodyEl.querySelector('#os-verify-range'),
              bodyEl.querySelector('#os-verify-label'),
              bodyEl.querySelector('#os-error-verify')
            )
          : { isVerified: () => true, reset: () => {}, showError: () => {} };
      let osSubmitting = false;
      form.addEventListener('submit', async (event) => {
        event.preventDefault();
        if (osSubmitting) return;
        const honey = bodyEl.querySelector('#os-form-honey');
        if (honey && honey.value.trim() !== '') {
          form.reset();
          osHumanCheck.reset();
          return;
        }
        const now = Date.now();
        if (now - lastSubmitAt < 10000) {
          app.showToast('Please wait a few seconds before sending again.');
          return;
        }
        const name = bodyEl.querySelector('#os-name').value.trim();
        const email = bodyEl.querySelector('#os-email').value.trim();
        const subject = bodyEl.querySelector('#os-subject').value.replace(/[\r\n]+/g, ' ').trim();
        const message = bodyEl.querySelector('#os-message').value.trim();
        const validEmail =
          /^[^\s@.]+(?:\.[^\s@.]+)*@[^\s@.]+(?:\.[^\s@.]+)*\.[a-zA-Z]{2,}$/.test(email) &&
          !email.includes('..');
        if (name.length < 2 || !validEmail || subject.length < 3 || message.length < 10) {
          app.showToast('Please fill out all fields with valid details.');
          return;
        }
        if (!osHumanCheck.isVerified()) {
          osHumanCheck.showError('Please slide right to verify you are human.');
          app.showToast('Please complete the Slide to Verify check.');
          return;
        }
        const endpoint = cleanUrl(d.profile.formEndpoint);
        const sendBtn = bodyEl.querySelector('#os-send-btn');
        if (endpoint && /^https:\/\//i.test(endpoint)) {
          osSubmitting = true;
          if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = 'Sending...'; }
          const controller = typeof AbortController === 'function' ? new AbortController() : null;
          const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : null;
          try {
            const isFS = endpoint.includes('formsubmit.co');
            const payload = isFS
              ? { name, email, subject, message, _replyto: email, _subject: `Portfolio Inquiry: ${subject}`, _template: 'table', _honey: '' }
              : { name, email, subject, message };
            const res = await fetch(endpoint, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
              body: JSON.stringify(payload),
              signal: controller ? controller.signal : undefined
            });
            const json = await res.json().catch(() => null);
            if (!res.ok || (json && (json.success === false || json.success === 'false'))) {
              throw new Error((json && json.message) || 'Could not send message.');
            }
            lastSubmitAt = Date.now();
            form.reset();
            osHumanCheck.reset();
            app.showToast('Message sent! Thank you for reaching out.');
          } catch (err) {
            if (err && err.name === 'AbortError') {
              app.showToast('Request timed out. Please try again or email directly.');
            } else {
              app.showToast(err && err.message ? err.message : 'Could not send right now.');
            }
          } finally {
            if (timeoutId) clearTimeout(timeoutId);
            osSubmitting = false;
            if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = 'Send Message'; }
          }
        }
      });
    }
  }

  function closeAppWindow(appId) {
    if (!stageEl) return;
    const win = stageEl.querySelector(`.os-window[data-app="${appId}"]`);
    if (!win) return;
    win.hidden = true;
    win.classList.remove('is-focused', 'is-maximized');
    const bodyEl = win.querySelector('.os-win-body');
    if (appId === 'resume' && bodyEl) bodyEl.innerHTML = '';
    setDockOpen(appId, false);
  }

  function createWindow(def) {
    const win = document.createElement('section');
    win.className = 'os-window';
    win.setAttribute('data-app', def.id);
    win.setAttribute('aria-label', def.title);
    win.hidden = true;

    const maxLeft = Math.max(16, (stageEl.clientWidth || window.innerWidth) - def.width - 110);
    const maxTop = Math.max(16, (stageEl.clientHeight || window.innerHeight - 32) - def.height - 96);
    win.style.width = `${Math.min(def.width, (stageEl.clientWidth || window.innerWidth) - 40)}px`;
    win.style.height = `${Math.min(def.height, (stageEl.clientHeight || window.innerHeight - 32) - 104)}px`;
    win.style.left = `${Math.min(def.left, maxLeft)}px`;
    win.style.top = `${Math.min(def.top, maxTop)}px`;

    win.innerHTML = `
      <div class="os-win-bar">
        <div class="mac-traffic-lights" role="group" aria-label="Window controls">
          <button type="button" class="mac-dot mac-dot-red" data-win-action="close" aria-label="Close ${esc(def.label)}" title="Close">
            <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="2.5" y1="2.5" x2="9.5" y2="9.5"/><line x1="9.5" y1="2.5" x2="2.5" y2="9.5"/></svg>
          </button>
          <button type="button" class="mac-dot mac-dot-amber" data-win-action="minimize" aria-label="Minimize ${esc(def.label)}" title="Minimize"></button>
          <button type="button" class="mac-dot mac-dot-green" data-win-action="maximize" aria-label="Expand ${esc(def.label)}" title="Expand / Restore">
            <svg width="8" height="8" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="2 7 2 10 5 10"/><polyline points="10 5 10 2 7 2"/></svg>
          </button>
        </div>
        <span class="os-win-title">${esc(def.title)}</span>
      </div>
      <div class="os-win-body"></div>
    `;

    win.addEventListener('pointerdown', () => focusWindow(win));
    const bar = win.querySelector('.os-win-bar');
    makeDraggable(win, bar);

    win.querySelector('[data-win-action="close"]').addEventListener('click', () => closeAppWindow(def.id));
    win.querySelector('[data-win-action="minimize"]').addEventListener('click', () => closeAppWindow(def.id));
    win.querySelector('[data-win-action="maximize"]').addEventListener('click', () => {
      win.classList.toggle('is-maximized');
      focusWindow(win);
    });

    stageEl.appendChild(win);
    return win;
  }

  function openApp(appId) {
    if (!stageEl) return;
    const def = APPS.find((a) => a.id === appId);
    if (!def) return;

    let win = stageEl.querySelector(`.os-window[data-app="${appId}"]`);
    if (!win) {
      win = createWindow(def);
    }

    if (isMobileOS()) {
      APPS.forEach((a) => {
        if (a.id !== appId) closeAppWindow(a.id);
      });
    }

    const bodyEl = win.querySelector('.os-win-body');
    if (bodyEl && (bodyEl.innerHTML === '' || appId === 'resume')) {
      mountAppContent(appId, bodyEl);
    }

    win.hidden = false;
    setDockOpen(appId, true);
    focusWindow(win);
  }

  function buildDesktop() {
    if (built) return;
    rootEl = document.getElementById('os-desktop');
    if (!rootEl) return;

    rootEl.innerHTML = `
      <header class="os-menubar">
        <div class="os-menu-left">
          <span class="os-brand"><span class="os-brand-dot" aria-hidden="true">SD</span>Santhagarooban OS</span>
          <button type="button" class="os-menu-btn" data-os-launch="about">About</button>
          <button type="button" class="os-menu-btn" data-os-launch="projects">Projects</button>
          <button type="button" class="os-menu-btn" data-os-launch="writing">Writing</button>
          <button type="button" class="os-menu-btn" data-os-launch="contact">Contact</button>
        </div>
        <div class="os-menu-right">
          <button type="button" class="os-exit-btn" id="os-exit-btn" title="Switch back to Classic Web View">Web View ↗</button>
          <button type="button" class="os-menu-icon-btn" id="os-accent-cycle" title="Cycle UI accent color" aria-label="Cycle UI accent color"><span class="os-swatch-indicator"></span></button>
          <button type="button" class="os-menu-icon-btn" id="os-theme-btn" title="Toggle Light/Dark mode" aria-label="Toggle Light/Dark mode">◐</button>
          <button type="button" class="os-menu-icon-btn" id="os-cmd-btn" title="Command Palette (⌘K)" aria-label="Open Command Palette">⌘K</button>
          <span class="os-clock" id="os-clock"></span>
        </div>
      </header>
      <div class="os-stage" id="os-stage">
        <div class="os-desktop-icons" aria-label="Desktop shortcuts">
          ${APPS.filter((a) => a.onDesktop)
            .map(
              (a) => `
              <button type="button" class="os-desk-icon" data-os-launch="${esc(a.id)}">
                <span class="os-desk-glyph">${a.glyph}</span>
                <span class="os-desk-label">${esc(a.deskLabel)}</span>
              </button>`
            )
            .join('')}
        </div>
        <div class="os-dock-wrap">
          <nav class="os-dock" aria-label="OS Application Dock">
            ${APPS.map(
              (a) => `
              <button type="button" class="os-dock-item" data-app="${esc(a.id)}" data-os-launch="${esc(a.id)}" aria-label="Open ${esc(a.label)}">
                <span class="os-dock-tooltip">${esc(a.label)}</span>
                <span class="os-dock-icon">${a.glyph}</span>
                <span class="os-dock-dot" aria-hidden="true"></span>
              </button>`
            ).join('')}
            <span class="os-dock-divider" aria-hidden="true"></span>
            <button type="button" class="os-dock-item" id="os-dock-web" aria-label="Switch back to Web View">
              <span class="os-dock-tooltip">Web View</span>
              <span class="os-dock-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              </span>
              <span class="os-dock-dot" aria-hidden="true"></span>
            </button>
          </nav>
        </div>
      </div>
    `;

    stageEl = rootEl.querySelector('#os-stage');
    clockEl = rootEl.querySelector('#os-clock');

    rootEl.querySelectorAll('[data-os-launch]').forEach((btn) => {
      btn.addEventListener('click', () => openApp(btn.getAttribute('data-os-launch')));
    });

    const exitBtn = rootEl.querySelector('#os-exit-btn');
    const dockWeb = rootEl.querySelector('#os-dock-web');
    if (exitBtn) exitBtn.addEventListener('click', exitOSMode);
    if (dockWeb) dockWeb.addEventListener('click', exitOSMode);

    const themeBtn = rootEl.querySelector('#os-theme-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => {
        const app = api();
        if (!app) return;
        const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        app.applyTheme(next);
      });
    }

    const accentBtn = rootEl.querySelector('#os-accent-cycle');
    if (accentBtn) {
      let presetIdx = 0;
      accentBtn.addEventListener('click', () => {
        const app = api();
        if (!app || !app.presets || !app.presets.length) return;
        presetIdx = (presetIdx + 1) % app.presets.length;
        const preset = app.presets[presetIdx];
        app.applyAccent({ mode: 'preset', value: preset.id });
        app.showToast(`UI color switched to ${preset.label}.`);
      });
    }

    const cmdBtn = rootEl.querySelector('#os-cmd-btn');
    if (cmdBtn) {
      cmdBtn.addEventListener('click', () => {
        if (window.PortfolioFeatures && typeof window.PortfolioFeatures.openPalette === 'function') {
          window.PortfolioFeatures.openPalette();
        }
      });
    }

    initContextMenu();
    built = true;
  }

  function resetWindowLayout() {
    if (!stageEl) return;
    APPS.forEach((def) => {
      const win = stageEl.querySelector(`.os-window[data-app="${def.id}"]`);
      if (!win) return;
      win.classList.remove('is-maximized');
      const maxLeft = Math.max(16, (stageEl.clientWidth || window.innerWidth) - def.width - 110);
      const maxTop = Math.max(16, (stageEl.clientHeight || window.innerHeight - 32) - def.height - 96);
      win.style.width = `${Math.min(def.width, (stageEl.clientWidth || window.innerWidth) - 40)}px`;
      win.style.height = `${Math.min(def.height, (stageEl.clientHeight || window.innerHeight - 32) - 104)}px`;
      win.style.left = `${Math.min(def.left, maxLeft)}px`;
      win.style.top = `${Math.min(def.top, maxTop)}px`;
      if (!def.defaultOpen) {
        closeAppWindow(def.id);
      }
    });
    if (isMobileOS()) {
      openApp('about');
    } else {
      openApp('diff');
      openApp('terminal');
      openApp('about');
    }
    const app = api();
    if (app) app.showToast('Window layout reset.');
  }

  function initContextMenu() {
    if (!rootEl || !stageEl) return;
    const menu = document.createElement('div');
    menu.className = 'os-ctx-menu';
    menu.id = 'os-ctx-menu';
    menu.setAttribute('role', 'menu');
    menu.hidden = true;
    menu.innerHTML = `
      <button type="button" class="os-ctx-item" role="menuitem" data-ctx="terminal"><span>Open Terminal</span><span class="os-ctx-hint">&gt;_</span></button>
      <button type="button" class="os-ctx-item" role="menuitem" data-ctx="projects"><span>Open Projects</span><span class="os-ctx-hint">4</span></button>
      <button type="button" class="os-ctx-item" role="menuitem" data-ctx="resume"><span>Preview Resume</span><span class="os-ctx-hint">PDF</span></button>
      <div class="os-ctx-sep" role="separator"></div>
      <button type="button" class="os-ctx-item" role="menuitem" data-ctx="color"><span>Change Accent Color</span><span class="os-ctx-hint">●</span></button>
      <button type="button" class="os-ctx-item" role="menuitem" data-ctx="theme"><span>Toggle Light / Dark</span><span class="os-ctx-hint">◐</span></button>
      <button type="button" class="os-ctx-item" role="menuitem" data-ctx="reset"><span>Reset Window Layout</span><span class="os-ctx-hint">↺</span></button>
      <div class="os-ctx-sep" role="separator"></div>
      <button type="button" class="os-ctx-item" role="menuitem" data-ctx="bento"><span>Switch to Bento Grid</span><span class="os-ctx-hint">⊞</span></button>
      <button type="button" class="os-ctx-item" role="menuitem" data-ctx="web"><span>Switch to Web View</span><span class="os-ctx-hint">↗</span></button>
    `;
    rootEl.appendChild(menu);

    const hide = () => { menu.hidden = true; };

    stageEl.addEventListener('contextmenu', (event) => {
      if (event.target.closest('.os-window, .os-dock-wrap, .os-desktop-icons, .os-menubar')) return;
      event.preventDefault();
      menu.hidden = false;
      const mw = menu.offsetWidth || 220;
      const mh = menu.offsetHeight || 280;
      const x = Math.min(window.innerWidth - mw - 10, Math.max(10, event.clientX));
      const y = Math.min(window.innerHeight - mh - 10, Math.max(40, event.clientY));
      menu.style.left = `${x}px`;
      menu.style.top = `${y}px`;
    });

    let ctxPresetIdx = 0;
    menu.querySelectorAll('[data-ctx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-ctx');
        const app = api();
        hide();
        if (action === 'terminal') openApp('terminal');
        else if (action === 'projects') openApp('projects');
        else if (action === 'resume') openApp('resume');
        else if (action === 'reset') resetWindowLayout();
        else if (action === 'web') exitOSMode();
        else if (action === 'bento') {
          exitOSMode(true);
          if (window.PortfolioBento && typeof window.PortfolioBento.enter === 'function') {
            window.PortfolioBento.enter();
          }
        } else if (action === 'theme' && app) {
          const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
          app.applyTheme(next);
        } else if (action === 'color' && app && app.presets) {
          ctxPresetIdx = (ctxPresetIdx + 1) % app.presets.length;
          const preset = app.presets[ctxPresetIdx];
          app.applyAccent({ mode: 'preset', value: preset.id });
          app.showToast(`UI color switched to ${preset.label}.`);
        }
      });
    });

    document.addEventListener('click', (event) => {
      if (!menu.hidden && !menu.contains(event.target)) hide();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !menu.hidden) hide();
    });
  }

  function enterOSMode(persist) {
    if (window.PortfolioBento && typeof window.PortfolioBento.exitSilent === 'function') {
      window.PortfolioBento.exitSilent();
    }
    buildDesktop();
    if (!rootEl) return;
    rootEl.hidden = false;
    document.body.classList.add('os-mode-active');
    updateClock();
    if (clockTimer) clearInterval(clockTimer);
    clockTimer = setInterval(updateClock, 15000);

    if (isMobileOS()) {
      openApp('about');
    } else {
      const anyOpen = APPS.some((a) => {
        const w = stageEl && stageEl.querySelector(`.os-window[data-app="${a.id}"]`);
        return w && !w.hidden;
      });
      if (!anyOpen) {
        openApp('diff');
        openApp('terminal');
        openApp('about');
      }
    }

    const app = api();
    if (app && persist !== false) {
      app.showToast('Switched to Santhagarooban OS Desktop Mode.');
    }
  }

  function exitOSMode(silent) {
    if (!rootEl) return;
    closeAppWindow('resume');
    const ctxMenu = rootEl.querySelector('#os-ctx-menu');
    if (ctxMenu) ctxMenu.hidden = true;
    rootEl.hidden = true;
    const heroEl = document.getElementById('hero');
    if (heroEl) heroEl.classList.add('is-settled');
    document.body.classList.remove('os-mode-active');
    if (clockTimer) {
      clearInterval(clockTimer);
      clockTimer = null;
    }
    if (!silent) {
      const app = api();
      if (app) app.showToast('Switched back to Classic Web View.');
    }
  }

  function toggleOSMode() {
    if (document.body.classList.contains('os-mode-active')) {
      exitOSMode();
    } else {
      enterOSMode(true);
    }
  }

  window.PortfolioOS = {
    enter: () => enterOSMode(true),
    exit: () => exitOSMode(false),
    exitSilent: () => exitOSMode(true),
    toggle: toggleOSMode,
    openApp,
    resetLayout: resetWindowLayout,
    refresh: () => {
      if (!built || !stageEl) return;
      APPS.forEach((def) => {
        if (def.id === 'terminal') return;
        const win = stageEl.querySelector(`.os-window[data-app="${def.id}"]`);
        if (win && !win.hidden) {
          const bodyEl = win.querySelector('.os-win-body');
          if (bodyEl) mountAppContent(def.id, bodyEl);
        }
      });
    }
  };

  document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('os-mode-toggle');
    const mobileToggleBtn = document.getElementById('mobile-os-btn');
    const closeDrawer = () => {
      const menuToggle = document.getElementById('menu-toggle');
      const mobileNav = document.getElementById('mobile-nav');
      if (mobileNav && !mobileNav.hidden) mobileNav.hidden = true;
      if (menuToggle) {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
      }
    };

    if (toggleBtn) toggleBtn.addEventListener('click', toggleOSMode);
    if (mobileToggleBtn) {
      mobileToggleBtn.addEventListener('click', () => {
        closeDrawer();
        enterOSMode(true);
      });
    }
  });
})();
