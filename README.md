# PanAI landing page

Static, dependency-free landing page (direction B, "Lab sheet"). No external
requests: IBM Plex fonts are self-hosted under `assets/fonts/` (SIL OFL 1.1,
see `assets/fonts/OFL.txt`). No analytics or trackers.

- `index.html`: the page
- `assets/styles.css`: styles, responsive down to 360 px, honours reduced motion
- `assets/main.js`: scroll reveal and the hero "reading" loop
- `assets/favicon.svg`

## Before going live
- Point `#invite-link` in `index.html` at the real invite link (form, email or bot).

## Preview locally
    python3 -m http.server 8000   # then open http://localhost:8000

## Deploy to GitHub Pages
Push these files to the root of a repo named `panai-labs.github.io` in the
PanAI-Labs org (or any repo), then Settings > Pages > Deploy from branch >
`main` / root. An empty `.nojekyll` file is included so files are served as-is.
