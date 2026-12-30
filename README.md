# Shaheryar: Freelance Portfolio

A one-page portfolio for freelance clients. It covers Shopify stores, WordPress and custom
websites, custom software and Android apps, Meta and Google ads, and the market and
competitor research behind them.

This is plain HTML, CSS and JavaScript with no build step and no dependencies. It is kept
separate from the job-hunting portfolio (`claude/portfolio-site`).

```
index.html            All page content
css/styles.css        Styles (palette and fonts at the top)
js/main.js            Mobile menu and contact form settings
assets/fonts/         Fraunces and Newsreader, self-hosted (SIL Open Font License)
assets/img/work/      Store and website screenshots and videos
assets/img/creatives/ Ad designs and the video ad
assets/img/results/   Ad account screenshots (cropped and blurred)
assets/img/app/       My Style app screens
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
| Stores & websites | 9 projects: screenshot or video, platform, niche, a short description written from the screenshots, and the live link once given. Store names are still needed for the dog-accessories, flame-diffuser, prayer-mat, family and fashion stores. |
| Ad creative | Designs for Le Dallas, Hoster, All-Terrain Dogs and Buddy4ever, plus the video ad |
| Ad results | 14 Meta and Google screenshots, each captioned with platform, currency and only the figures it shows |
| App | My Style screens, a description and the Play Store link |
| FAQ | Starting prices, if wanted |
| Contact | Email, WhatsApp, Upwork, Fiverr and LinkedIn links |
| `js/main.js` | `CONTACT_EMAIL` |

The steps for swapping a placeholder for a real image are written as comments above each section
in `index.html`. To add a project, copy a whole `<article class="piece">` block.

Before publishing ad screenshots, crop or blur client names, account IDs, URLs and browser
tabs unless the client has agreed to be shown. One of the screenshots shows a full window
with all of these.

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
