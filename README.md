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

## What is in the site

The work, ad creative and ad results come from the material Shaheryar sent (the
`freelance-portfolio-material` zip). Card text was written from what each screenshot shows,
using only names and figures visible in them.

- **Stores & websites:** 11 projects. Eight full-page captures scroll inside their frame on hover;
  the fashion store, Market Charm and the pet hair roller are shown wide (two as screen recordings).
- **Ad creative:** Le Dallas, Hoster, All-Terrain Dogs, Buddy4ever, and the prayer mat video ad.
- **Ad results:** 14 Meta and Google screenshots with captions and four headline figures.

Privacy edits made before adding the results: `meta-usd-leads-account.jpg` was cropped to the
table, removing the account name, URL and browser tabs, and its campaign-name column is blurred
because the names identify the client. `meta-usd-shopify-purchases.jpg` was cropped to remove
the ad account ID.

## Still to fill in

Search the files for `[` and `PLACEHOLDER` to find these.

| Where | What to add |
| --- | --- |
| Stores & websites | Live links, and real names for the dog & cat accessories, flame diffuser, family, prayer mat, fashion and pet hair roller stores (their logos are too small to read in the screenshots) |
| App | What My Style does, any screenshots, and the Play Store link |
| FAQ | Starting prices, if wanted |
| Contact | Email, WhatsApp and LinkedIn link (Upwork and Fiverr are in) |
| `js/main.js` | `CONTACT_EMAIL` |

To add a live link, put this after a card's description:
`<a class="visit" href="URL" target="_blank" rel="noopener">Visit the store &nearr;</a>`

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
