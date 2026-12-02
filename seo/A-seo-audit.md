# A. SEO audit (2026-11-30)

## What was checked
Build output (`dist/`) crawled with `tools/seo-audit.py`: titles, descriptions, h1, canonicals, structured data, internal links, images, sitemap and robots. Search Console data from the daily log (`reports/seo-log.md`).

## Findings before this work
| Finding | Impact | Status |
|---|---|---|
| Catalog covered services and packages but had no pages for the ten agent use cases buyers search for (voice receptionist, WhatsApp, booking, document processing and so on). | High | Fixed on branch: ten `/products/*` pages |
| No white-label page, although agencies are a buyer group in the brief. | Medium | Fixed: `/partners/` |
| Industry intent (HVAC, Shopify, accounting) had no landing page. | Medium | Fixed: three `/industries/*` pages |
| `services/ai-agents` title led with a generic phrase. | Low | Retitled "Custom AI Agent Development Services" |
| Home page DOM is large (about 7,100 elements) and, with 4x CPU throttling, shows about 1.4 s total blocking time in the lab test. | Medium | Not changed. See M and N |
| Five existing titles or descriptions fall outside the 140 to 160 description range (legal/privacy, two packages, two services). | Low | Listed in N. Not changed, to avoid altering indexed snippets without approval |

## After this work (build audit)
37 HTML pages audited. 0 problems, 0 broken internal links, 0 duplicate titles. One h1 on every page. Canonical on every indexable page. JSON-LD parses on every page: Organization, WebSite, WebPage, Service, BreadcrumbList and FAQPage (the FAQ text is the visible FAQ). No ratings, reviews, awards or client names anywhere.

## Real Search Console figures
From the daily log (Search Console, 28 days to 2026-11-29): 3 clicks, 15 impressions, average position 33.7. The home page had 6 impressions at position 2.7. 9 of 10 inspected URLs were indexed, and the sitemap was submitted with 0 errors. The site is new, so these numbers are too small to draw keyword-level conclusions.
