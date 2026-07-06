# Grand Round Partners — Website

Marketing website for **Grand Round Partners**, a boutique healthcare-focused
M&A advisory and capital-raising firm serving physicians and medical practice owners.

## Stack

Self-contained **static site** — no build step, no framework.

- HTML pages in the repo root (`index.html`, `about.html`, `team.html`, etc.)
- Shared `styles.css` and `script.js`
- Fonts: Playfair Display + Inter (Google Fonts)
- SEO: per-page meta/OG/canonical tags, JSON-LD, `sitemap.xml`, `robots.txt`

## Local preview

From this folder:

```bash
python -m http.server 5050
```

Then open http://localhost:5050

## Deployment

Hosted on **Vercel**, connected to this GitHub repo. Every push to the
`main` branch deploys automatically — no build command, output served from the
repo root.

> Note: after editing `styles.css` or `script.js`, bump the `?v=N` cache-busting
> query in the `<link>`/`<script>` tags across the HTML pages.
