# Aldrin Antony — Product Owner Portfolio

A fast, dependency-free, single-page portfolio. Pure HTML + CSS + vanilla JavaScript — no framework, no build step.

## Project structure

```text
portfolio/
├── index.html              # The whole page (all sections, inline-styled)
├── assets/
│   ├── css/style.css       # Resets, keyframes, hover/focus states
│   ├── js/main.js          # All interactions (see below)
│   └── images/
│       ├── profile.jpg     # About-section photo (also og:image)
│       ├── mallow-logo.png # Experience: Mallow Technologies
│       ├── nuway-logo.png  # Experience: Nuway
│       └── favicon.svg
└── README.md
```

`main.js` implements: scroll-progress bar, hero parallax + particles, reveal-on-scroll,
animated achievement counters, nav scroll-spy, cursor glow, magnetic buttons, 3D tilt
cards, the case-study modal (click a card / Esc / backdrop to close), and the contact
form (opens the visitor's mail app pre-filled via `mailto:`).

## Run locally

No install needed. Either open `index.html` directly in a browser, or serve the folder
(recommended, so the favicon/meta resolve exactly as in production):

```bash
# any static server works, e.g.:
npx serve .
# or
python3 -m http.server 8080
```

## Deploy

The folder is a static site — deploy as-is:

- **GitHub Pages**: push the folder contents to a repo, enable Pages on the root.
- **Netlify / Vercel / Cloudflare Pages**: drag-and-drop or point at the repo.
  Build command: none. Output directory: `/` (project root).

## External references (intentional)

- **Google Fonts** (Space Grotesk, Plus Jakarta Sans) — loaded from `fonts.googleapis.com`.
  To self-host, download the two families and replace the `<link>` tags in `index.html`
  with `@font-face` rules in `assets/css/style.css`.
- **Tool logos** in the Toolbelt section load from Google's public favicon service
  (`https://www.google.com/s2/favicons?domain=…`) — official product marks, always
  up to date, no redistribution concerns. To make them fully local, save each icon
  into `assets/images/tools/` and update the `<img src>` values.

Everything else (photo, company logos, favicon, CSS, JS) is local.

## Editing content

- **Contact email** appears in two places: `CONFIG.email` in `assets/js/main.js`
  (contact form) and the `mailto:` links in `index.html`.
- **Resume**: drop your PDF at e.g. `assets/resume.pdf` and update the three
  `href="#"` "Download Resume" links in `index.html`.
- **Case studies**: card summaries live in `index.html` (Work section); the full
  modal content lives in the `CASES` array at the top of `assets/js/main.js`.
- **Achievement counters**: `data-target` attributes in the Achievements section.
