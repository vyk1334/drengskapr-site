# Drengskapr Viking Spirit website

Static HTML/CSS/JS site for [Drengskapr Viking Spirit](https://www.drengskaprvikingspirit.com).

## Structure

```
/
├── index.html              # Homepage
├── store.html              # Books by Sigulfr Silfrakkason
├── calendar.html           # Heathen Calendar landing page
├── about.html              # About / The Code of the Drengr
├── contact.html            # Contact Us
├── heathen-calendar-v1.html  # The Heathen Lunisolar Calendar app
├── heathen-calendar-about.html  # Calendar About and FAQ
├── calendar-app/           # Built Heathen Calendar PWA beta
├── CNAME                   # Custom domain for GitHub Pages
├── assets/
│   ├── style.css           # Shared styles and theme tokens
│   ├── main.js             # Shared JS (theme, nav, scroll reveal)
│   ├── books.js            # Book and store listings
│   ├── store.js            # Renders the books page from books.js
│   ├── calendar-theme.css  # Calendar page colors only
│   ├── heathen-engine.js   # Shared Heathen calendar engine
│   └── books/              # Book cover images
├── CONTRIBUTING.md         # Branch and pull request workflow
├── wrangler.jsonc          # Cloudflare preview Worker config
├── scripts/                # Copies public files for Pages and Cloudflare
└── README.md
```

## How changes are made

`main` is production. Work happens on a short-lived branch and lands through a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Deployment

GitHub Actions publishes the site to GitHub Pages when a change is merged to `main`. The published files are the HTML pages, `assets/`, `calendar-app/`, and `CNAME`. Repository notes and workflow files are not part of the public site.

Cloudflare Workers Builds can publish a preview of each pull request. Those previews use the same public HTML pages, `assets/`, and `calendar-app/`. Production traffic stays on GitHub Pages. See [CONTRIBUTING.md](CONTRIBUTING.md) for review steps and Workers Builds settings.

The custom domain remains `www.drengskaprvikingspirit.com`. Keep the `CNAME` file in the repository root.

DNS still points at GitHub Pages:

1. `www` is a CNAME record to the GitHub Pages host for this repository.
2. The apex domain `drengskaprvikingspirit.com` uses GitHub Pages A records:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`

## Adding a book or bundle

Edit `assets/books.js` only. Add an entry to the `books` list with a title, author, status, and any purchase links that already exist. Leave unused links out. Do not invent titles, descriptions, reviews, or prices. Coming-soon entries should use the generic labels already used for later books until an official title is ready.

The books page reads that file and renders a card for each entry. Buttons appear only for links that exist. A static HTML fallback for The Húskarl's Code stays in `store.html` for visitors without JavaScript.

`tiktokShop` stays empty until a real TikTok Shop URL exists. The Printify merch embed belongs in `#printify-merch-embed` on `store.html`.

## Contact
This site does not publish an email address and does not use a message form. Visitors are directed to the existing social channels.

## Notes
- The public site is plain HTML, CSS, and JS. Local viewing needs no compile step.
- Cloudflare preview builds run `npm run build`, which copies the public files into `dist/`, including `calendar-app/`.
- `calendar-app/` holds the built Heathen Calendar PWA beta from `vyk1334/heathen-calendar-app` at commit `ffc906a`. It is served at `/calendar-app/`.
- All social links are live and correct
- Copyright year auto-updates via JS
- `heathen-calendar-v1.html` is the standalone calendar app
- `assets/heathen-engine.js` holds the shared calendar engine used by the page and by `npm test`
- Theme choice follows the visitor system setting until they use the header toggle. The choice is stored in `localStorage`.

## Copyright
© Drengskapr Viking Spirit, LLC. All Rights Reserved.
