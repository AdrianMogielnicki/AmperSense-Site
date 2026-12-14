# AmperSense – Official Website & Technical Documentation

Official product website, technical documentation, 25-widget reference catalog, and ESP32 IoT tutorial hub for **AmperSense – IoT Controller** (published by **AM Studio Labs**).

## Tech Stack

- **Astro 5** (static HTML output, zero server required)
- **TypeScript** (strict mode)
- **Custom CSS** (graphite & teal design system, WCAG 2.2 AA contrast, zero CSS frameworks)
- **Markdown Content Collections** (English `/` + Polish `/pl/`)
- **Pagefind** (static client-side documentation search)
- **@astrojs/sitemap** (multilingual XML sitemap)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` in your browser.

## Type Checking & Production Build

```bash
npm run check
npm run build
npm run preview
```

`npm run build` runs `astro build` followed by `pagefind --site dist` to generate the static search index.

### Building for a GitHub Pages Subpath

```bash
# PowerShell
$env:SITE_URL="https://adrianmogielnicki.github.io"
$env:BASE_PATH="/<your-website-repo>/"
npm run build
```

For a custom domain (e.g. `https://ampersense.app`), set `SITE_URL="https://ampersense.app"` and `BASE_PATH="/"`.

## Deploying to GitHub Pages

1. Push this website to its **dedicated** GitHub repository (do **not** overwrite the existing `AmperSense` repository Pages site that hosts `/legal/privacy.html` and `/legal/terms.html`).
2. In GitHub → **Settings → Pages**, set **Source** to **GitHub Actions**.
3. The workflow reads the origin and base path from GitHub Pages. To override them, set both values in **Settings → Secrets and variables → Actions → Variables**:
   - `SITE_URL` (e.g. `https://adrianmogielnicki.github.io` or `https://your-custom-domain.com`)
   - `BASE_PATH` (e.g. `/your-repo-name/` for project Pages, or `/` for a custom domain)
4. Push to `main` (or trigger `.github/workflows/deploy.yml` manually).
5. For a custom domain, configure Pages and DNS. Remove obsolete URL overrides or set both variables for the new host.\n\n## Search checks\n\nRun `node scripts/check-seo.mjs` after the build in the same environment. CI checks the sitemap, canonical URLs, language pairs, structured data and share images before uploading.\n\nAfter deployment, verify the live URLs in Google Search Console and submit the deployed `sitemap-index.xml`. For a project under a subpath, the host root controls `/robots.txt`. A project-level copy cannot override it. Check the root file before relying on crawler access.
