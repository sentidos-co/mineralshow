# Mineral Garden Show website

The website for the Mineral Garden Fine Mineral Show at 405 N. Granada Ave, Tucson (historic Hinchcliffe Court).

- **Built with:** [Astro](https://astro.build), as a static site.
- **Hosted on:** GitHub Pages, deployed automatically from `main`.
- **Edited with:** [Pages CMS](https://pagescms.org). No code needed.

## For the organizer: editing the site

1. Go to [app.pagescms.org](https://app.pagescms.org) and sign in (or use the email invite you received).
2. Open **sentidos-co/mineralshow**.
3. Choose what to edit:
   - **Dealers:** one entry per bungalow (name, specialty, photos, text, contact links).
   - **Show details:** dates, hours, admission, address, contact.
   - **Home page:** carousel photos, quote, specimen photos, About and History text, timeline.
4. Click **Save**. The live site updates within about two minutes.

Tips:
- Leave a blank line between paragraphs in longer text boxes.
- Empty fields are simply hidden on the site, so a dealer page can go live before every photo arrives.
- To hide a dealer temporarily, untick **Show on the website**.
- **Specimen photos:** tick **Show on the home page** for up to 8; every photo is in the full-screen viewer either way. Add the mineral and locality so visitors see a caption.

## One-time setup (admin)

1. **Turn on GitHub Pages:** in the repo, go to Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. **Connect Pages CMS:** sign in at app.pagescms.org with GitHub, install its GitHub app on `sentidos-co` (select only `mineralshow`), then invite the organizer by email from the project's Settings.
3. **Custom domain (when ready):**
   - Add the domain under Settings → Pages.
   - In `.github/workflows/deploy.yml`, set `SITE_URL` to the domain and `SITE_BASE` to `/`.
   - Add `public/CNAME` containing the domain.

## Developing locally

```sh
npm install
npm run dev
```

## Where content lives

| What | File |
| --- | --- |
| Show details | `src/content/settings.json` |
| Home page | `src/content/home.json` |
| Dealers | `src/content/dealers/*.md` |
| Images | `public/images/` |
| Edit forms | `.pages.yml` |

Bungalow sizes and map positions are fixed in `src/lib/site.js`.
