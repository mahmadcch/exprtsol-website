# Deploy and rollback

**Nothing is live.** Work is on branch `redesign/purple-ocean-2026-12`. Pushes to branches do not deploy. The GitHub Action deploys only when `main` changes.

## To go live (only after you say "make it live")
1. `git fetch origin main` and merge `FETCH_HEAD` into the branch (the daily SEO task pushes log commits).
2. `node build.mjs && python3 tools/seo-audit.py dist` (expect 0 problems, 0 broken).
3. Merge the branch into `main` and push. The Action runs `node build.mjs` and deploys to Netlify.
4. Check the live pages: `/`, `/solutions/`, `/solutions/real-estate-ai-receptionist/`, `/assessment/`, `/engagements/`, `/blog/`, `/sitemap.xml`, `/llms.txt`.
5. Submit `/sitemap.xml` again in Search Console and request indexing for the new URLs.

## Rollback
- Fast: in Netlify, open Deploys and choose "Publish deploy" on the last good deploy.
- In git: `git revert -m 1 <merge commit>` on `main` and push.

## Files that change
New: `src/ocean.mjs`, `src/css/ocean.css`, three internal docs folders, two guides. Edited: `build.mjs`, `src/seo.mjs`, `src/blog.mjs`, `src/app.js`, `src/pages.mjs`, `src/parts/*.html`. `internal/` is not copied to `dist/`.
