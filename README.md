# Santhagarooban D — Portfolio Website

A fast, responsive, zero-build-step portfolio website built with **plain HTML5, CSS3, and vanilla ES6+ JavaScript**.

## Highlights
- **Two One-Click Views**:
  - **Classic Futuristic Web View** (scrolling layout, aurora mesh, hero particle network, 3D tilt cards, scroll-progress beam, kinetic animations)
  - **Santhagarooban OS Desktop Mode** (draggable macOS windows, top menu bar, live clock, desktop shortcuts, magnifying bottom Dock, and working `zsh` terminal)
- **Adaptive Light / Dark Mode** + **Live UI Color Customizer** (6 dual-mode presets + custom hex color picker, persisted in `localStorage`)
- **Interactive Tools**:
  - **Command Palette (`⌘K` / `Ctrl+K`)**
  - **Interactive macOS Terminal (`>_`)**
  - **Resume PDF Preview Modal**
  - **Before/After Visual Diff Slider** (*Visual Regression Testing Tool* case study)
  - **Live LTR ↔ RTL Toggle** (*ManageEngine Global Localisation* case study)
- **Hardened Security**:
  - Strict Content Security Policy (`script-src 'self'`, zero inline `<script>` tags via `js/theme-init.js`)
  - URL scheme validation (`safeUrl()`), output escaping (`escapeHtml()`), FormSubmit `_honey` honeypot, `maxlength` caps, and 10s submit cooldown
  - Production `_headers` file included for Netlify / Cloudflare Pages

## Project Structure
```text
santhagarooban-portfolio/
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── _headers
├── css/
│   ├── styles.css
│   ├── futuristic.css
│   ├── animations.css
│   ├── features.css
│   ├── os-mode.css
│   └── error-page.css
├── js/
│   ├── theme-init.js
│   ├── data.js
│   ├── main.js
│   ├── features.js
│   └── os-mode.js
├── assets/
│   ├── favicon.svg
│   ├── og-preview.png
│   ├── Santhagarooban_D_Resume.pdf
│   └── projects/
│       ├── enterprise-web.svg
│       ├── visual-regression.svg
│       └── ai-translation.svg
└── README.md
```

## Local Preview
```bash
cd /Users/santha-ts399/.gemini/antigravity/scratch/santhagarooban-portfolio
python3 -m http.server 8765 --bind 127.0.0.1
```
Open `http://127.0.0.1:8765/`.

## Go-Live Checklist
1. **Activate FormSubmit**: Submit one message from your live site and click **Activate Form** in the confirmation email sent to `santhagarooban2608@gmail.com`. Then replace the email in `formEndpoint` (`js/data.js`) with FormSubmit's masked token string.
2. **Add Social Links (optional)**: Paste your real **GitHub** and **LinkedIn** URLs into `PORTFOLIO_DATA.profile.socialLinks` in `js/data.js`.
3. **Update Live URLs**: Replace `https://YOUR-USERNAME.github.io/YOUR-REPO/` in `robots.txt` and `sitemap.xml` (and optionally convert `og:image` in `index.html` to the full absolute `https://...` URL so LinkedIn/WhatsApp always scrape it cleanly).
4. **Update Resume**: Whenever your resume changes, replace `assets/Santhagarooban_D_Resume.pdf`.

## Deploy to GitHub Pages (Free)
1. Create a new public repository on GitHub (for example, `portfolio` or `YOUR-USERNAME.github.io`).
2. Push this folder:
   ```bash
   cd /Users/santha-ts399/.gemini/antigravity/scratch/santhagarooban-portfolio
   git init
   git add .
   git commit -m "Initial portfolio release"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. On GitHub, open **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
4. Your live site will be ready within ~1 minute at `https://YOUR-USERNAME.github.io/YOUR-REPO/`.
   *(Note: GitHub Pages enforces HTTPS automatically and uses our `<meta>` CSP/referrer policies in `index.html`; it does not read `_headers`. If you ever switch to Netlify or Cloudflare Pages, `_headers` activates automatically for HTTP response headers too.)*
