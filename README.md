# eXPRTSOL website

Static site generated from source files. No framework, no database, no runtime dependencies (Node 18+ only).

## Deploy from GitHub to Netlify
1. Push this folder to a GitHub repository (see the commands at the end of this section).
2. In Netlify: **Add new site -> Import an existing project -> GitHub**, pick the repository.
3. Netlify reads `netlify.toml` and fills in the rest: build command `node build.mjs`, publish directory `dist`, Node 22. Click **Deploy**.
4. Add the domain: **Domain management -> Add a domain -> exprtsol.com**, then make sure HTTPS is on.
5. **Forms**: set the notification email under *Forms -> Form notifications*, then send one real test inquiry.

Every `git push` to the main branch now rebuilds and publishes the site. Pushes to other branches (and pull requests) get their own preview link.

```bash
git init
git add .
git commit -m "Initial commit: eXPRTSOL website"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

## Build locally
```bash
node build.mjs        # writes the finished site to dist/
npx serve dist        # optional: preview it at http://localhost:3000
```
`dist/` is generated and is not committed (see `.gitignore`). Edit the files in `src/`, never `dist/`.

---


Static, crawlable site built from one data file. No framework, no runtime dependencies.

## Files
- `dist/` is the deployable site (drag it onto Netlify, or point Netlify at this folder; publish directory `.` inside `dist`).
- `src/data.mjs` holds every price, service, plan, FAQ and demo script. Edit it, then run `node build.mjs`.
- `src/parts/*.html` are the page sections. `src/css/{base,sections,responsive}.css` are joined into `dist/styles.css`; `src/app.js` holds the interactions; `src/svc.mjs` holds the 12 service tiers and the 5 package problem/FAQ copy; `src/viz.mjs` draws the animated scenes.

## Logo
The supplied logo is used as-is: `src/assets/logo.png` is a resize of your original tile (never redrawn). The wordmark is always written `eXPRTSOL` (small e, capital XPRTSOL).

## Netlify
- `dist/netlify.toml` sets security and cache headers.
- The contact form is a Netlify Form (`data-netlify`). After the first deploy, open Netlify > Forms and set the notification email.
  Test one real submission on the deployed site. If the form cannot post, the page shows an email/WhatsApp fallback and never claims success.
- Add `noindex` headers to non-production branch deploys in the Netlify UI.

## Updating content
- Prices and plans: `src/data.mjs`, then rebuild. The calculator reads the prices rendered into the page.
- New AI product: add an entry to `products` with `status: 'Available'`. `Draft` and `Coming Soon` entries are never rendered.
- Articles: not published yet. Topics are listed as "In preparation".

## To confirm before launch
- Legal pages: the footer shows short summaries from the live site. Publish the full Privacy, Terms and Cookie documents as pages.
- Analytics: none is installed. Add GA4 only with a consent flow.
- Search Console: add `https://exprtsol.com/` and submit `sitemap.xml`.
- Concierge details (brochure) such as plan inclusions beyond the published list.

## Owner must confirm (proposed, not taken from the live site)
- Standard and Premium prices, timelines and the typical-scope lists for the 12 services are PROPOSED starting points (`src/svc.mjs`). Starter prices and timelines are the ones already published. Edit them before launch.
- The sections that show sample scenes are labelled "Sample data". Metrics in Featured work are the ones already published, with a single footnote.
- Privacy and Terms pages, analytics and a real Netlify form submission are not done or not tested.

## SEO and AI automation
See `SEO-AUTOMATION.md` (how to run SEO with Claude or ChatGPT) and `AUDIT.md` (what was checked, fixed and what still needs you).
Pages: `/`, `/services/<id>/` (12), `/packages/<id>/` (5), `/404.html`. Machine-readable: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/catalog.json`.

## Round 3 additions (22 Nov 2026)
- **Legal pages**: `src/legal.mjs` holds Privacy, Terms and Cookies. Built to `legal/<id>/`, linked from the footer and form, listed in sitemap.xml and llms.txt. They describe what the site actually does today. If analytics, a chatbot, a newsletter or payments are added, update the pages first. A lawyer should review them (see the launch checklist doc).
- **Fonts are self-hosted** (`src/assets/fonts`, SIL OFL). No request to Google, so no cookie banner is needed. Do not re-add Google Fonts links.
- **Human touches**: `.hand` notes (Caveat), "Things we say no to" (Responsible AI), Karachi clock (`#khiTime`), optional founder note. To show the founder note set `founderNote` and `founderPhoto` in `src/data.mjs`, add the photo to `src/assets/`, then `node build.mjs`.
- **Themes** (preview only): `?theme=daylight | split | dusk`. Default is unchanged. `tools/make-theme.py` regenerates `src/css/theme-light.generated.css` from the dark stylesheet; hand-tuned rules are in `src/css/themes.css`. To make a theme the default, set the matching `data-theme` on `<html>` in `src/parts/01-top.html` and add the `lt` class logic from `src/app.js` into the HTML.
- **Founder note**: live in About (`founderNote`, `founderPhoto` in `src/data.mjs`; photo `src/assets/ahmad.jpg`, 640x640). Also emitted as `founder` (Person) in the Organization schema. Edit the note text in `src/data.mjs`, then `node build.mjs`.
