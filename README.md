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
assets/img/creatives/ Ad designs
assets/img/results/   Ad account screenshots (cropped and blurred)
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
- **Ad creative:** Le Dallas, Hoster, All-Terrain Dogs and Buddy4ever.
- **Ad results:** 14 Meta and Google screenshots with captions and four headline figures.

Privacy edits made before adding the results: `meta-usd-leads-account.jpg` was cropped to the
table, removing the account name, URL and browser tabs, and its campaign-name column is blurred
because the names identify the client. `meta-usd-shopify-purchases.jpg` was cropped to remove
the ad account ID.

## Names and links

Store links aren't included, as Shaheryar doesn't have them. The dog & cat store is named
All-Terrain Dogs from its footer logo. The other store logos have no readable text, so those
cards use descriptive names: Fashion store, Pet hair roller, Flame diffuser, Family store and
Interactive prayer mat. Starting prices are left out of the FAQ on purpose.

To add a live link later, put this after a card's description:
`<a class="visit" href="URL" target="_blank" rel="noopener">Visit the store &nearr;</a>`

## Contact form

Messages go straight to emailshaheryar@gmail.com through [FormSubmit](https://formsubmit.co),
which is free and needs no account. The form posts to
`https://formsubmit.co/ajax/emailshaheryar@gmail.com` (set in `index.html`).

- **One-time activation:** after the first message sent through the live site, FormSubmit emails
  an "Activate Form" link to that address. Click it once; until then messages are not delivered.
- **Spam:** FormSubmit filters spam, and the form has a hidden `_honey` trap field that bots fill in
  and people never see. Anything with it filled is dropped without being sent.
- **Each message** arrives as a table with the name, email, service and details, the subject
  "New enquiry: <service> from <name>", and Reply goes to the visitor's email.
- **Fallback:** if a send fails, the form keeps what was typed and shows the email address to
  write to directly. Setting `USE_MAILTO = true` in `js/main.js` switches back to opening the
  visitor's own email app instead.

## Deploying (only when ready)

Nothing has been deployed. When the content is in and you want it live:

- **GitHub Pages:** repo Settings → Pages → Deploy from a branch → choose this branch, folder `/ (root)`.
- **Vercel:** Import the repo, set Framework Preset to **Other**, leave the build command
  empty and the output directory as the root.
