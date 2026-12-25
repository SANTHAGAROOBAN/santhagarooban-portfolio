# Santhagarooban D — Portfolio Website

A fast, responsive, zero-build-step personal portfolio website built with **plain HTML5, CSS3, and vanilla ES6+ JavaScript**.

## Features
- **Adaptive Light / Dark Mode** — Persists preference in `localStorage`, respects `prefers-color-scheme`, and avoids theme flash on load.
- **All Core Sections**:
  - Hero / Intro with CTA & key career metrics
  - About Me with quick facts & monogram avatar
  - Categorized Skills / Tech Stack
  - Experience & Education vertical timeline
  - Featured Projects with category filters & accessible case-study modals
  - Technical Writing / Blog notes with an in-page article reader modal
  - Contact section with one-click email copy & validated interactive form
  - Download Resume buttons (navbar, hero, mobile drawer, and footer)
- **Zero Dependencies / Zero Build Step** — Works directly from any static host or local HTTP server.

## Project Structure
```text
santhagarooban-portfolio/
├── index.html
├── css/
│   └── styles.css
├── js/
│   ├── data.js       # Edit all copy, projects, posts, links & formEndpoint here
│   └── main.js       # Theme toggle, modals, filters, scroll-spy & form validation
├── assets/
│   ├── favicon.svg
│   ├── Santhagarooban_D_Resume.pdf
│   └── projects/
│       ├── enterprise-web.svg
│       ├── visual-regression.svg
│       └── ai-translation.svg
└── README.md
```

## Local Preview
Open `index.html` directly in a browser, or run a lightweight local server:

```bash
cd /Users/santha-ts399/.gemini/antigravity/scratch/santhagarooban-portfolio
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Quick Customization (`js/data.js`)
- **Social Links**: Add your real `GitHub` / `LinkedIn` URLs inside `PORTFOLIO_DATA.profile.socialLinks`. Empty entries stay hidden.
- **Contact Form Backend**: Set `PORTFOLIO_DATA.profile.formEndpoint` to a Formspree or Web3Forms endpoint to submit via `fetch()`. When empty, the form validates inputs and opens a pre-filled `mailto:` draft.
- **Profile Photo**: Replace the `.monogram-avatar` markup in `index.html` with an `<img>` pointing to `assets/profile.jpg`.
- **Blog / Writing**: Update `PORTFOLIO_DATA.posts` with your own articles, or set `url` on any post to link out to Medium, Dev.to, or Hashnode.
- **Resume PDF**: Ensure your latest PDF is saved at `assets/Santhagarooban_D_Resume.pdf`.

## Free Deployment
- **GitHub Pages**: Push this folder to a GitHub repo and enable *Settings → Pages → Deploy from branch (`main` / root)*.
- **Netlify / Vercel**: Drag-and-drop this folder (or connect the repo) with no build command and output directory `.`.
