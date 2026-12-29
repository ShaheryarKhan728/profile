# Shaheryar: Freelance Portfolio

A one-page freelance portfolio for clients looking for:

- Custom software development
- Custom websites
- Shopify store design
- WordPress websites
- Facebook & Instagram ads

This is plain HTML, CSS and JavaScript with no build step and no dependencies. It is kept
separate from the job-hunting portfolio (`claude/portfolio-site`).

```
index.html            All page content
css/styles.css        Styles (colours are at the top under :root)
js/main.js            Mobile menu, project filters, contact form settings
assets/img/           Favicon, headshot, and project/ad-result images
  projects/           Project screenshots
  results/            Ads Manager screenshots
.nojekyll             Tells GitHub Pages to serve files as they are
```

## Preview locally

Open `index.html` in a browser, or run a small server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Placeholders to fill in

Everything waiting for real content is in `[square brackets]` or marked with a
`PLACEHOLDER` comment. Search the files for `[` and `PLACEHOLDER` to find them all.

| Where | What to add |
| --- | --- |
| Hero | Headshot (`assets/img/headshot.jpg`), project count, client count, years of experience |
| Work | For each of the 9 project cards: screenshot, name, client/industry, description, tags, live link |
| Ad Results | For each of the 3 cases: ROAS, spend, revenue, CPA/CPL, CTR, etc., plus an Ads Manager screenshot |
| Testimonials | Client quotes, names and companies |
| FAQ | Starting prices and the free-support period |
| Contact | Email, WhatsApp, Upwork, Fiverr and LinkedIn links |
| `js/main.js` | `CONTACT_EMAIL` |

The steps for swapping a placeholder for a real image are written as comments above the Work
and Ad Results sections in `index.html`. To add a project, copy a whole `<article class="project-card">`
block; `data-category` sets which filter it appears under (`software`, `websites`, `shopify`,
`wordpress`, `marketing`).

Before publishing ad screenshots, blur client names and anything else private unless the
client has agreed to be shown.

## Contact form

By default the form opens the visitor's email app with the message filled in, so it needs no
server. To get messages straight to an inbox instead, create a free form on
[Formspree](https://formspree.io), set the form's `action` to the Formspree URL, and set
`USE_MAILTO = false` in `js/main.js`.

## Deploying (only when ready)

Nothing has been deployed. When the content is in and you want it live:

- **GitHub Pages:** repo Settings → Pages → Deploy from a branch → choose this branch, folder `/ (root)`.
- **Vercel:** Import the repo, set Framework Preset to **Other**, leave the build command
  empty and the output directory as the root.
