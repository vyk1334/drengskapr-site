# Drengskapr Viking Spirit website

Static HTML/CSS/JS site for [Drengskapr Viking Spirit](https://www.drengskaprvikingspirit.com).

## Structure

```
/
├── index.html              # Homepage
├── store.html              # Store (returning soon)
├── calendar.html           # Heathen Calendar landing page
├── about.html              # About / The Code of the Drengr
├── contact.html            # Contact Us
├── heathen-calendar-v1.html  # The Heathen Lunisolar Calendar app
├── heathen-calendar-about.html  # Calendar About and FAQ
├── CNAME                   # Custom domain for GitHub Pages
├── assets/
│   ├── style.css           # Shared styles
│   └── main.js             # Shared JS (nav, scroll reveal)
├── CONTRIBUTING.md         # Branch and pull request workflow
├── wrangler.jsonc          # Cloudflare preview Worker config
├── scripts/                # Copies public files for Pages and Cloudflare
└── README.md
```

## How changes are made

`main` is production. Work happens on a short-lived branch and lands through a pull request. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Deployment

GitHub Actions publishes the site to GitHub Pages when a change is merged to `main`. The published files are the HTML pages, `assets/`, and `CNAME`. Repository notes and workflow files are not part of the public site.

Cloudflare Workers Builds can publish a preview of each pull request. Those previews use the same public HTML pages and `assets/`. Production traffic stays on GitHub Pages. See [CONTRIBUTING.md](CONTRIBUTING.md) for review steps and Workers Builds settings.

The custom domain remains `www.drengskaprvikingspirit.com`. Keep the `CNAME` file in the repository root.

DNS still points at GitHub Pages:

1. `www` is a CNAME record to the GitHub Pages host for this repository.
2. The apex domain `drengskaprvikingspirit.com` uses GitHub Pages A records:
   - `185.199.108.153`
   - `185.199.109.153`
   - `185.199.110.153`
   - `185.199.111.153`

## Contact Form
The contact form currently shows a success message client-side only. To make it actually send messages, replace the submit handler in `contact.html` with one of:
- **Formspree**: Add `action="https://formspree.io/f/YOUR_ID"` to the form tag
- **Netlify Forms**: Add `data-netlify="true"` to the form tag (auto-works on Netlify)
- **EmailJS**: Use the EmailJS SDK to send directly from the browser

## Notes
- The public site is plain HTML, CSS, and JS. Local viewing needs no compile step.
- Cloudflare preview builds run `npm run build`, which copies the public files into `dist/`.
- All social links are live and correct
- Copyright year auto-updates via JS
- `heathen-calendar-v1.html` is the standalone calendar app (self-contained)

## Copyright
© Drengskapr Viking Spirit, LLC. All Rights Reserved.
