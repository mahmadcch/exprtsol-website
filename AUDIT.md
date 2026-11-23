# eXPRTSOL site audit (round 2)

Method: automated checks in a headless Chromium at 1440, 820 and 390 px (JavaScript errors, horizontal overflow, text contrast on every visible text node, headings, landmarks, ids and anchors, touch-target size, minimum text size, broken internal links, per-page SEO tags and JSON-LD parsing), plus a screenshot of every step of all 31 animated scenes.
Not measured: Lighthouse and Core Web Vitals on the live host, real phones, screen readers, Google's Rich Results Test.

## Fixed in this round
| Area | Finding | Fix |
|---|---|---|
| Animation | Every walkthrough opened on mostly empty space at step 1 | Upcoming parts now show as a dim blueprint and fill in as each step plays |
| Animation | The five AI packages used a bare flow of labels with no step text | Each package now has four described steps and a matching scene (chat, document, or flow) built only from its published scope |
| Animation | The clock and the "lead temperature" word cross-faded into unreadable overlap | They now cut over cleanly |
| Animation | The pricing-reasons list was one visible card in an empty box | The other three show dimmed, then light up |
| Colour | Body and label contrast: 0 failures on 3,000+ text nodes. Several 11 to 12 px labels | Minimum text size raised to 12.5 px |
| Colour | Dimmed "next step" rows at 28% opacity | Raised to 50% |
| Accessibility | Many controls under 44 px (console pills, text links, footer links, contact links, checkboxes) | Raised to 44 px, or 24 px for radios and checkboxes with spacing |
| SEO | Everything lived on one URL, so no service could rank alone | 17 pages: 12 services and 5 packages, each with its own title, description, canonical, breadcrumb, Service, FAQ and Offer schema |
| SEO | Sitemap had one URL; no llms.txt; no catalog; no 404; Twitter card and share image were weak | All added (see SEO-AUTOMATION.md) |
| SEO | Share image was the 512 px logo | 1200x630 branded image using your logo as supplied |
| SEO | Home description was 183 characters | 160 |

## Still needs you (not something I can invent)
1. **Standard and Premium prices, timelines and scope lists** for the 12 services are my proposals. Only Starter values are from your live site. Edit `src/svc.mjs`.
2. **Proof.** There are no testimonials, client logos, ratings or case-study pages, and I did not make any. Real ones are the biggest trust and conversion gain left.
3. **Privacy, Terms and Cookie pages.** The footer shows short summaries. Publish the full documents.
4. **Articles.** The Resources topics are "In preparation". Publishing them gives the site pages to rank for questions.
5. **Social profiles** (LinkedIn and others) for the Organization schema `sameAs`, plus a business address or legal entity if you want local trust signals.
6. **Calendly link** still contains the old name in its slug (`xpertsolutions-xprtsol-com`). Rename it in Calendly and update `site.book` in `src/data.mjs`.
7. **Search Console, Bing Webmaster, analytics** and one real test of the Netlify form after deploy.
8. **Fonts** load from Google Fonts. Self-hosting them is faster and avoids a third-party request, but needs the font files.

## Known limits
- The service and package sections on the home page and their own pages share the same text. Each page has its own canonical, title and schema, so this is normal, but the pages will rank better once you add content that appears only there (a case study or a longer explanation).
- The "Sample data" scenes are scripted. They are labelled as such and do not claim real client results.


## SEO and content re-audit (22 Nov 2026)
- 23 built pages scripted: unique titles/descriptions, one h1, canonical, JSON-LD parses, no broken links or orphans, sitemap matches pages, duplicate-content overlap max 12%.
- Fixed: intent titles (`titleLead` in `src/seo.mjs`), longer package descriptions, trailing-slash URLs in schema/llms/catalog, menu labels no longer h4, product image, legal-page breadcrumb schema, `dateModified`, 404 canonical removed, one-year font cache header.
- Open (owner): substantiate "24/7" and "100% of code ... stays with you"; run PageSpeed Insights after launch (home page has ~7,000 DOM nodes); founder note, photo and postal address.

## Kuala Lumpur added (23 Nov 2026)
- New number +60 11-3771 3675 (`myPhone`/`myTel` in `src/data.mjs`), clickable `tel:` links in About, Contact, footer and the flagship contact line. A "Locations" line and a Kuala Lumpur clock were added next to Karachi.
- Schema: two addresses (Pakistan, Kuala Lumpur) and a second contact point on the Organization. llms.txt, catalog.json, FAQ time-zone answer and the privacy policy mention both places.
- Owner: Malaysia has its own data protection law (PDPA 2010). Ask the lawyer whether it applies and whether the privacy policy needs a line for it. No street address has been added for either place.
