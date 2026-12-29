# Shaheryar Khan · portfolio

A one-page static portfolio: `index.html`, `styles.css`, `main.js`. No build step, no dependencies (fonts load from Google Fonts).

## Preview locally

```sh
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (when ready)

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. `.nojekyll` is included.
- **Vercel:** import the repo, framework preset "Other", no build command, output directory `.`.

## Still to fill in

Search the HTML for `class="todo"` — each one is a dashed "to add" pill:

- Email, LinkedIn URL, CV file (hero button and contact list)
- Job start dates and confirmed titles (Experience)
- Intently live link
- One line each for Trace Matrix and Automated Attendance System
- Custom domain, if any
