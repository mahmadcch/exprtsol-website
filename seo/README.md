# eXPRTSOL SEO implementation: deliverables A to N

Branch: `seo/implementation-2026-11-30`. Research date: 2026-11-30. Nothing here is deployed. The live site changes only after the owner approves a merge to `main`.

| Deliverable | File |
|---|---|
| A. SEO audit report | `A-seo-audit.md` |
| B. Competitor research summary | `B-competitor-summary.md` |
| C. Keyword research spreadsheet (14 required columns) | `keyword-research.csv` |
| D. Website keyword map | `keyword-map.csv`, `cannibalization-rules.md` |
| E. Updated XML sitemap | `sitemap.xml` (35 URLs) |
| F. Title and meta inventory | `title-meta-inventory.csv` |
| G. Internal linking map | `internal-links.csv` |
| H. Content cluster strategy for the ten agents | `H-content-clusters.md` |
| I. 90-day content calendar | `I-content-calendar.md` |
| J. Technical SEO report | `J-technical-report.md` |
| K. Search Console and analytics setup | `K-search-console-analytics.md` |
| L. Migration and redirect report | `L-redirect-report.md` |
| M. Performance results | `M-performance.md`, `performance-raw.json` |
| N. Known limitations | `N-limitations.md` |

Regenerate the CSVs after a build: `node build.mjs && node tools/seo-deliverables.mjs`.

**Rule applied throughout:** any metric that was not verified (search volume, keyword difficulty, CPC, current ranking) reads `unknown`. No SEO tool with those metrics is connected.
