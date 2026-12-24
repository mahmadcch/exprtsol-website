# eXPRTSOL daily SEO log

One entry per day. Newest at the bottom.

## 2026-11-23 (Monday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: latest main commit ef90c85 FAILED on Netlify ("Unrecognized Git contributor", author is Claude <noreply@anthropic.com>). Live site is still the previous ready deploy (6b0480c9, 2026-11-23 18:07). Site is up, but this commit is not live.
- Live page check (WebFetch): not possible in this run (fetch permission not granted). Not verified.
- Netlify form "contact": exists. 0 submissions.
- Pages seen indexed (web search `site:exprtsol.com`): 0 seen. Web search is approximate, not Search Console.
- Approximate positions (web search, top ~10-25 results seen): "eXPRTSOL" not seen; "eXPRTSOL AI agents" not seen; "AI agents for real estate agencies" not seen; "AI real estate concierge" not seen; "AI automation agency Pakistan" not seen; "AI automation agency Malaysia" not seen; "premium business website design" not seen; "AI chatbot for business WhatsApp" not seen.

## 2026-11-24 (Tuesday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: the last two main commits (ef90c85, 020abc6) FAILED on Netlify ("Unrecognized Git contributor"). Live site is still the older ready deploy (6b0480c9, 2026-11-23 18:07). Site is up, but newer commits are not live. No SEO source change is waiting, so nothing is lost yet.
- Live page check (WebFetch): not possible again (URL permission prompt not answered). Not verified.
- Search Console sitemap: submitted 21, indexed 0, errors 0, warnings 0 (last read by Google 2026-11-23).
- Search Console inspection (10 URLs): 1 indexed (home page, verdict PASS, canonical OK). 8 "Discovered - currently not indexed". 1 "URL is unknown to Google" (packages/ai-lead-assistant). Indexed: 1 of 10.
- Search Console performance (28 days): no data yet. Clicks 0, impressions 0, average position n/a.
- Netlify form "contact": exists. 0 submissions.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen.

## 2026-11-25 (Wednesday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0.
- Live deploy: Netlify deploy 6b05c6ab is ready and is main commit d2cc095 (deployed by GitHub Actions, run succeeded). Latest main = live.
- Live page check (WebFetch): not possible again (permission prompt not answered). Not verified directly. Search Console crawls on 2026-11-24 show correct canonicals.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-23).
- Search Console inspection (10 URLs): 9 indexed, 1 "Discovered - currently not indexed" (packages/workflow-automation). Indexed: 9 of 10 (yesterday 1 of 10).
- Search Console performance (28 days): clicks 0, impressions 1, CTR 0%, average position 1.0 (home page, 1 impression; no query data returned).
- Fix pushed: Product schema "brand" on the home page now has an inline type (Brand, eXPRTSOL). Search Console warned "Invalid object type for field brand". No visible content changed.
- Netlify form "contact": exists. 0 submissions.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen.

## 2026-11-26 (Thursday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify deploy 6b065aa1 is ready and is main commit 4ba6d0a (GitHub Actions). Latest main = live.
- Live page check (WebFetch): home, privacy and 3 pages load (200); titles and canonicals match the build. robots.txt allows crawling and names the sitemap. llms.txt loads. Live sitemap.xml has 21 URLs (checked with a cache-busting query string). Note: a plain fetch of /sitemap.xml returned an old 1-URL file from before launch. This looks like a WebFetch cache, not the site: Google read 21 URLs on 2026-11-25.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-25).
- Search Console inspection (10 URLs): 9 indexed. 1 "URL is unknown to Google" (packages/workflow-automation; yesterday it was "Discovered - currently not indexed"). Indexed: 9 of 10 (yesterday 9 of 10). Home rich-result warning "Invalid object type for field brand" is from the crawl of 2026-11-25 01:54 UTC, before yesterday's fix was deployed (03:48 UTC); recheck after the next crawl.
- Search Console performance (28 days): clicks 2, impressions 6, CTR 33.3%, average position 2.7. All on the home page. No query rows returned (Google hides rare queries).
- Netlify form "contact": exists. 0 submissions.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-11-27 (Friday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b065aa1 is ready (main commit 4ba6d0a, GitHub Actions run succeeded). Newer main commits only touch reports/, which does not trigger a deploy by design. Site files on main = live.
- Live page check (WebFetch, run again after the owner gave permission): all 8 URLs load (200): home, sitemap.xml, robots.txt, llms.txt, privacy and 3 pages (ai-agents, premium-websites, ai-lead-assistant). Titles and canonicals match the build. Live sitemap has 21 URLs (checked with a cache-busting query string). robots.txt allows crawling and names the sitemap. llms.txt loads. h1: 1 on each page checked (the fetch returns rendered text, so hidden h1s are not visible to it). Home JSON-LD brand could not be checked live (fetch does not show script blocks). The build has it as an inline Brand object.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-25).
- Search Console inspection (10 URLs): 9 indexed. 1 "Discovered - currently not indexed" (packages/workflow-automation; yesterday "URL is unknown to Google", so Google now knows it). Indexed: 9 of 10 (yesterday 9 of 10). Home page last crawled 2026-11-25 01:54 UTC, before the brand fix deploy, so the "Invalid object type for field brand" warning is still from the old crawl. Recheck after the next crawl.
- Search Console performance (28 days): clicks 2, impressions 6, CTR 33.3%, average position 2.7. All on the home page. No query rows returned (Google hides rare queries).
- Netlify form "contact": exists. 0 submissions.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-11-28 (Saturday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b065aa1 is ready (main commit 4ba6d0a). No site files changed on main since then (only reports/). Site files on main = live.
- Live page check (WebFetch): NOT DONE this run. All 8 fetches were blocked by the fetch permission layer (permission prompt not answered). Live titles, canonicals, robots.txt and sitemap not verified directly today. Search Console below shows Google can read the site.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-25).
- Search Console inspection (10 URLs): 9 indexed. 1 "Discovered - currently not indexed" (packages/workflow-automation, same as yesterday). Indexed: 9 of 10 (yesterday 9 of 10). Home page last crawled 2026-11-25 01:54 UTC, before the brand fix deploy, so the "Invalid object type for field brand" warning is still from the old crawl. Other home warnings are optional Product/Merchant fields (review, aggregateRating, return policy, shipping): not fixed, would need real data.
- Search Console performance (28 days): clicks 2, impressions 8, CTR 25.0%, average position 26.6. Home page: 2 clicks, 6 impressions, position 2.7. New: services/custom-ai-integrations, 2 impressions, position 98.5, for the query "custom whisper integration solutions".
- Netlify form "contact": exists. 0 submissions.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-11-29 (Sunday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b065aa1 is ready (main commit 4ba6d0a). No site files changed on main since then (only reports/). Site files on main = live.
- Live page check (WebFetch): NOT DONE this run. All 8 fetches were blocked by the fetch permission layer (permission prompt not answered; same as 2026-11-28). Live titles, canonicals, robots.txt and sitemap not verified directly today. Search Console shows Google downloaded sitemap.xml on 2026-11-28 22:14 UTC with 0 errors, so the site is reachable.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-28).
- Search Console inspection (10 URLs): 9 indexed. 1 "URL is unknown to Google" (packages/workflow-automation; yesterday "Discovered - currently not indexed"; the status flips between the two). Build check of that page: 1 h1, self-canonical, robots index,follow, in sitemap, linked 3 times from home. Nothing wrong on our side. Indexed: 9 of 10 (yesterday 9 of 10). Home page last crawled 2026-11-25 01:54 UTC, before the brand fix deploy, so the "Invalid object type for field brand" warning is still from the old crawl. Recheck after the next crawl.
- Search Console performance (28 days, 2026-11-01 to 2026-11-28): clicks 3, impressions 15, CTR 20.0%, average position 33.7. Home page: 2 clicks, 6 impressions, position 2.7. services/ai-native-web: 1 click, 1 impression, position 3. Queries returned: "custom whisper integration solutions" (4 impressions, position 97.3), "ai document extraction solutions line items amount" (1 impression, position 75).
- Netlify form "contact": exists. 0 submissions.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-11-30 (Monday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b065aa1 is ready (main commit 4ba6d0a, GitHub Actions). No site files changed on main since then (only reports/). Site files on main = live.
- Live page check (WebFetch): NOT DONE this run. All 8 fetches were blocked by the fetch permission layer (permission prompt not answered; same as 2026-11-28 and 2026-11-29). Live titles, canonicals, robots.txt and sitemap not verified directly today.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-28 22:14 UTC).
- Search Console inspection (10 URLs): 9 indexed. 1 "Discovered - currently not indexed" (packages/workflow-automation, unchanged; yesterday "URL is unknown to Google"). Indexed: 9 of 10 (yesterday 9 of 10). Home page was last crawled 2026-11-25 01:54 UTC, before the brand fix deploy, so the "Invalid object type for field brand" warning is still from the old crawl. Other warnings are optional Product/Merchant fields (review, aggregateRating, shippingDetails, return policy): not fixed, would need real data.
- Search Console performance (28 days, 2026-11-01 to 2026-11-29): clicks 3, impressions 15, CTR 20.0%, average position 33.7 (same as yesterday). Pages: home 2 clicks / 6 impressions / pos 2.7; services/ai-native-web 1 click / 1 impr / pos 3; services/custom-ai-integrations 0 / 4 / pos 97.3; services/document-intelligence 0 / 2 / pos 43.5; packages/document-intelligence-pilot 0 / 1 / pos 6; services/knowledge-rag 0 / 1 / pos 4. Queries: "custom whisper integration solutions" (4 impr, pos 97.3), "ai document extraction solutions line items amount" (1 impr, pos 75).
- Netlify form "contact": exists. 0 submissions.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-01 (Tuesday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b065aa1 is ready (same as before). No site files changed on main since 4ba6d0a (only reports/). Site files on main = live.
- Live page check (WebFetch): NOT DONE this run. All 8 fetches were blocked (PROVENANCE_REQUIRED, permission prompt not answered; same as 2026-11-28 to 2026-11-30). Live titles, canonicals, robots.txt and sitemap not verified directly today.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-28 22:14 UTC).
- Search Console inspection (10 URLs): 8 indexed. Not indexed: packages/workflow-automation ("URL is unknown to Google", unchanged) and /about/ ("unknown to Google"; this URL does not exist on the site, it was a wrong pick by the checker, not a fault). So 8 of 9 real pages indexed (yesterday 9 of 10 with a different set). Home last crawled 2026-11-25 01:54 UTC, before the brand fix, so the "Invalid object type for field brand" warning is still from the old crawl. Other warnings are optional Merchant/Product fields: not fixed (needs real data).
- Search Console performance (28 days, 2026-11-03 to 2026-11-30): clicks 3, impressions 19, CTR 15.8%, average position 32.8. Pages: home 2 clicks / 8 impr / pos 6; services/ai-native-web 1 / 1 / 3; services/custom-ai-integrations 0 / 4 / 97.3; services/document-intelligence 0 / 4 / 43.3; packages/document-intelligence-pilot 0 / 1 / 6; services/knowledge-rag 0 / 1 / 4. Queries: "custom whisper integration solutions" (4 impr, pos 97.3), "ai document extraction solutions line items amount" (1 impr, pos 75).
- Netlify form "contact": exists. 0 submissions.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-02 (Wednesday)
- Build: OK. Pages built: 23 (21 indexable + 404 + thank-you, both noindex). In sitemap: 21. Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b065aa1 is ready (GitHub Actions 4ba6d0a, published 2026-11-25). No site files changed on main since then (only reports/). Site files on main = live.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked (PROVENANCE_REQUIRED, permission prompt not answered; same as 2026-11-28 to 2026-12-01). Live titles, canonicals, robots.txt and sitemap not verified directly today.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-28 22:14 UTC).
- Search Console inspection (9 URLs): 8 indexed. 1 "Discovered - currently not indexed": packages/workflow-automation (unchanged). Indexed: 8 of 9. Home last crawled 2026-11-25 01:54 UTC, before the brand fix, so the "Invalid object type for field brand" warning is still from the old crawl. Other warnings are optional Merchant/Product fields: not fixed (needs real data).
- Search Console performance (28 days, 2026-11-04 to 2026-12-01): clicks 3, impressions 19, CTR 15.8%, average position 32.8 (same as yesterday). Pages: home 2 clicks / 8 impr / pos 6; services/ai-native-web 1 / 1 / 3; services/custom-ai-integrations 0 / 4 / 97.3; services/document-intelligence 0 / 4 / 43.3; packages/document-intelligence-pilot 0 / 1 / 6; services/knowledge-rag 0 / 1 / 4. Queries: "custom whisper integration solutions" (4 impr, pos 97.3), "ai document extraction solutions line items amount" (1 impr, pos 75).
- Netlify form "contact": exists. Submission counter shows 0, but a last-submission timestamp of 2026-12-02 02:58 UTC exists (details not read).
- Open PR #1 (seo/implementation-2026-11-30, ten AI agent pages, partners, industries): still waiting for owner review.
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-03 (Thursday)
- Build: OK. Pages built: 38 (36 indexable + 404 + thank-you, both noindex). In sitemap: 36 (yesterday 21). Sitemap and build match. Growth is from PR #1 (ten AI agent product pages, products hub, partners, three industry pages), merged by the owner on 2026-12-02 18:13 UTC, plus the hero slider fix.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b106367 is ready (GitHub Actions 9e42a38, published 2026-12-02 18:28 UTC). 9e42a38 is the latest main commit, so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked (PROVENANCE_REQUIRED, permission prompt not answered; same as 2026-11-28 to 2026-12-02). Live titles, canonicals, robots.txt and sitemap not verified directly today.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-28 22:14 UTC). Google has not yet re-read the sitemap with the 36 new URLs.
- Search Console inspection (10 URLs): 8 indexed. Not indexed: packages/workflow-automation ("Discovered - currently not indexed", unchanged) and products/ ("URL is unknown to Google", new page, expected). Home last crawled 2026-11-25, before the brand fix, so the "Invalid object type for field brand" warning is still from the old crawl. Other warnings are optional Product/Merchant fields: not fixed (needs real data).
- Search Console performance (28 days, 2026-11-05 to 2026-12-02): clicks 3, impressions 20, CTR 15.0%, average position 34.7. Pages: home 2 clicks / 9 impr / pos 13.1; services/ai-native-web 1 / 1 / 3; services/custom-ai-integrations 0 / 4 / 97.3; services/document-intelligence 0 / 4 / 43.3; packages/document-intelligence-pilot 0 / 1 / 6; services/knowledge-rag 0 / 1 / 4. Queries: "custom whisper integration solutions" (4 impr, pos 97.3), "ai document extraction solutions line items amount" (1 impr, pos 75), "exprtec product tour" (1 impr, pos 70, new).
- Netlify form "contact": exists. Last submission timestamp 2026-12-02 02:58 UTC (details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-04 (Friday)
- Build: OK. Pages built: 38 (36 indexable + 404 + thank-you, both noindex). In sitemap: 36. Sitemap and build match (same as yesterday).
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b106367 is ready. Last site-file commit on main is 9e42a38 (only reports/ changed since), so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked (PROVENANCE_REQUIRED, permission prompt not answered; same as 2026-11-28 to 2026-12-03). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 21, indexed 0 (counter still lagging), errors 0, warnings 0 (last read by Google 2026-11-28 22:14 UTC). Google has still not re-read the sitemap with the 36 URLs. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 5 indexed (home, services/premium-websites, services/ai-agents, services/web-applications, legal/privacy). Not indexed: packages/workflow-automation ("Discovered - currently not indexed", unchanged); products/, products/ai-voice-receptionist, partners/, industries/ecommerce ("URL is unknown to Google", new pages, expected). Home last crawled 2026-11-25, before the brand fix, so the "Invalid object type for field brand" warning is still from the old crawl. Other warnings are optional Product/Merchant fields: not fixed (needs real data).
- Search Console performance (28 days, 2026-11-06 to 2026-12-03): clicks 3, impressions 24, CTR 12.5%, average position 40.8. Pages: home 2 clicks / 10 impr / pos 12.9; services/ai-native-web 1 / 1 / 3; services/custom-ai-integrations 0 / 4 / 97.3; services/document-intelligence 0 / 4 / 43.3; services/business-process-automation 0 / 2 / 90 (new); services/mobile-applications 0 / 1 / 96 (new); packages/document-intelligence-pilot 0 / 1 / 6; services/knowledge-rag 0 / 1 / 4. Queries: "custom whisper integration solutions" (4 impr, pos 97.3), "business process automation malaysia" (2, pos 90, new), "apps developer malaysia price" (1, pos 96, new), "ai document extraction solutions line items amount" (1, pos 75), "exprtec product tour" (1, pos 70).
- Netlify form "contact": exists. Last submission timestamp 2026-12-02 02:58 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-05 (Saturday)
- Build: OK. Pages built: 38 (36 indexable + 404 + thank-you, both noindex). In sitemap: 36. Sitemap and build match (same as yesterday).
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b106367 is ready (GitHub Actions 9e42a38, published 2026-12-02 18:28 UTC). Last site-file commit on main is 9e42a38 (only reports/ changed since), so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetch was blocked again (PROVENANCE_REQUIRED, permission prompt not answered; same as 2026-11-28 to 2026-12-04). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 36 (up from 21), indexed 0 (counter still lagging), errors 0, warnings 0. Google re-read the sitemap on 2026-12-04 20:39 UTC and now sees all 36 URLs. Sitemap is listed, so no resubmit.
- Search Console inspection (12 URLs, 2 over the 10 per day limit; keep to 10 next time): 7 indexed (home, products/ai-voice-receptionist, partners/, industries/ecommerce, services/ai-agents, services/document-intelligence, legal/privacy). Not indexed: products/ ("Discovered - currently not indexed"), packages/workflow-automation (now "URL is unknown to Google", was "Discovered" before; odd, watch it), products/ai-whatsapp-agent ("URL is unknown to Google", new page). The new product, partner and industry pages were crawled by Google on 2026-12-05 00:37 to 01:50 UTC. Home last crawled 2026-11-25, before the brand fix, so the "Invalid object type for field brand" warning is still from the old crawl. Other warnings are optional Product/Merchant fields: not fixed (needs real data).
- Search Console performance (28 days, 2026-11-07 to 2026-12-04): clicks 3, impressions 30, CTR 10.0%, average position 42.6. Pages: home 2 clicks / 13 impr / pos 10.6; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 6 / 97.7; services/business-process-automation 0 / 5 / 58.6; services/document-intelligence 0 / 5 / 36.2; legal/cookies 0 / 2 / 4; legal/privacy 0 / 2 / 1; packages/ai-lead-assistant 0 / 2 / 3; services/conversational-voice-ai 0 / 2 / 7; services/premium-websites 0 / 2 / 5.5; services/web-applications 0 / 2 / 5.5 (plus 4 pages with 1 impression). Queries: "custom whisper integration solutions" (6 impr, pos 97.7), "business process automation malaysia" (3, pos 91), "apps developer malaysia price" (1, pos 96), "ai document extraction solutions line items amount" (1, pos 75), "exprtec product tour" (1, pos 70). No click came from a query shown.
- Netlify form "contact": exists. Last submission timestamp 2026-12-02 02:58 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-06 (Sunday)
- Build: OK. Pages built: 39 (37 indexable + 404 + thank-you, both noindex). In sitemap: 37 (yesterday 36). Sitemap and build match. The new page is /about/ (owner commits of 2026-12-05: Apple-style restructure, premium home, floating dock, About link).
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b13be3d is ready ("GitHub Actions 2960de1", published 2026-12-05 07:33 UTC). 2960de1 is the latest main commit (only the log commit came after, so live = main).
- Live page check (WebFetch): NOT DONE this run. Fetch was blocked again (PROVENANCE_REQUIRED, permission prompt not answered; same as 2026-11-28 to 2026-12-05). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 36, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-04 20:39 UTC, so it has not yet seen /about/. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, about, products/, services/premium-websites, services/ai-agents, legal/privacy, partners/, industries/ecommerce). Not indexed: products/ai-whatsapp-agent ("URL is unknown to Google"), packages/workflow-automation ("Discovered - currently not indexed", back to the earlier state). /about/ was crawled by Google on 2026-12-05 07:41 UTC and indexed already. Home last crawled 2026-12-05 07:38 UTC: Product snippets now show only "Missing field review / aggregateRating" (optional); the old "Invalid object type for field brand" warning is gone. Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-08 to 2026-12-05): clicks 3, impressions 39, CTR 7.7%, average position 45.9. Pages: home 2 clicks / 16 impr / pos 9.4; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 9 / 97.2; services/business-process-automation 0 / 6 / 65.5; services/document-intelligence 0 / 5 / 36.2; legal/privacy 0 / 3 / 20.3; others 1 to 2 impr. Queries: "custom whisper integration solutions" (7 impr, pos 96.7), "business process automation malaysia" (3, pos 91), "request a quote for ai integration services" (2, pos 99, new), "enterprise process automation solutions" (1, pos 100, new), "apps developer malaysia price" (1, pos 96), "ai document extraction solutions line items amount" (1, pos 75), "exprtec product tour" (1, pos 70). No click came from a query shown.
- Netlify form "contact": exists. Last submission timestamp 2026-12-02 02:58 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-07 (Monday)
- Build: OK. Pages built: 39 (37 indexable + 404 + thank-you, both noindex). In sitemap: 37 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b13be3d is ready (same as yesterday). It was built from 2960de1, the latest site-file commit on main (only reports/ changed since), so live = main.
- Live page check (WebFetch): the scheduled run was blocked (PROVENANCE_REQUIRED), but it was redone later the same day after the owner approved the fetch. Result: robots.txt allows crawling and names the sitemap; live sitemap has 37 URLs and matches the build; llms.txt loads; home, services/premium-websites, services/ai-agents, services/document-intelligence and legal/privacy each have 1 h1, and their live titles and canonicals match the build exactly.
- Search Console sitemap: submitted 36, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-04 20:39 UTC (unchanged), so it has not yet seen /about/ in the sitemap. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, about, products/, services/premium-websites, services/ai-agents, services/web-applications, services/document-intelligence, legal/privacy). Not indexed: products/ai-whatsapp-agent and packages/workflow-automation, both "Discovered - currently not indexed". Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-08 to 2026-12-05): clicks 3, impressions 39, CTR 7.7%, average position 45.9 (same window end as yesterday; Search Console had no newer data). Pages: home 2 clicks / 16 impr / pos 9.4; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 9 / 97.2; services/business-process-automation 0 / 6 / 65.5; services/document-intelligence 0 / 5 / 36.2; legal/privacy 0 / 3 / 20.3. Queries: "custom whisper integration solutions" (7 impr, pos 96.7), "business process automation malaysia" (3, pos 91), "request a quote for ai integration services" (2, pos 99), "enterprise process automation solutions" (1, pos 100), "apps developer malaysia price" (1, pos 96), "ai document extraction solutions line items amount" (1, pos 75), "exprtec product tour" (1, pos 70).
- Netlify form "contact": exists. Last submission timestamp 2026-12-02 02:58 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-08 (Tuesday)
- Build: OK. Pages built: 39 (37 indexable + 404 + thank-you, both noindex). In sitemap: 37 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b13be3d is ready (same as yesterday). No site files changed on main since 2960de1 (only reports/), so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 36, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-04 20:39 UTC (unchanged), so it has not yet seen /about/ in the sitemap. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, about, products/, services/custom-ai-integrations, services/business-process-automation, products/ai-voice-receptionist, industries/home-services, legal/privacy). Not indexed: products/ai-whatsapp-agent and packages/workflow-automation, both "Discovered - currently not indexed" (unchanged). Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-09 to 2026-12-06): clicks 3, impressions 41, CTR 7.3%, average position 45.9. Pages: home 2 clicks / 17 impr / pos 9.0; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 9 / 97.2; services/business-process-automation 0 / 7 / 69; services/document-intelligence 0 / 5 / 36.2; legal/privacy 0 / 3 / 20.3. Queries: "custom whisper integration solutions" (7 impr, pos 96.7), "business process automation malaysia" (4, pos 90.8), "request a quote for ai integration services" (2, pos 99), "enterprise process automation solutions" (1, pos 100), "apps developer malaysia price" (1, pos 96), "ai document extraction solutions line items amount" (1, pos 75), "exprtec product tour" (1, pos 70).
- Netlify form "contact": exists. Last submission timestamp 2026-12-02 02:58 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-09 (Wednesday)
- Build: OK. Pages built: 39 (37 indexable + 404 + thank-you, both noindex). In sitemap: 37 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b13be3d is ready (same as yesterday). No site files changed on main since 2960de1 (only reports/ and settings), so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; retried twice, and a web search did not surface the site pages). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 36, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-04 20:39 UTC (unchanged), so it has not yet seen /about/ in the sitemap. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, about, services/ai-agents, services/premium-websites, services/document-intelligence, services/web-applications, legal/privacy, industries/ecommerce). Not indexed: products/ai-whatsapp-agent and packages/workflow-automation, both "Discovered - currently not indexed" (unchanged). Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-10 to 2026-12-07): clicks 3, impressions 45, CTR 6.7%, average position 49.1. Pages: home 2 clicks / 17 impr / pos 9.0; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 10 / 96.9; services/business-process-automation 0 / 8 / 71.6; services/document-intelligence 0 / 6 / 45.7; legal/privacy 0 / 3 / 20.3. Queries: "custom whisper integration solutions" (8 impr, pos 96.4), "business process automation malaysia" (5, pos 90.6), "request a quote for ai integration services" (2, pos 99), "enterprise process automation solutions" (1, pos 100), "intelligent data extraction consultant" (1, pos 93, new), "apps developer malaysia price" (1, pos 96), "ai document extraction solutions line items amount" (1, pos 75), "exprtec product tour" (1, pos 70). No click came from a query shown.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (new since 2026-12-02; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-10 (Thursday)
- Build: OK. Pages built: 39 (37 indexable + 404 + thank-you, both noindex). In sitemap: 37 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b13be3d is ready (same as yesterday). No site files changed on main since 2bb2f08 (only reports/ and settings), so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; robots.txt and sitemap.xml tried; site pages do not appear in web search so the search-then-fetch route was not possible). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 36, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-04 20:39 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, about, services/saas-mvp, services/ux-ui-brand, services/knowledge-rag, packages/knowledge-assistant, partners, legal/terms). Not indexed: products/ai-whatsapp-agent and packages/workflow-automation, both "Discovered - currently not indexed" (unchanged). Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-11 to 2026-12-08): clicks 3, impressions 50, CTR 6.0%, average position 50.1. Pages: home 2 clicks / 18 impr / pos 8.7; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 11 / 96.7; services/business-process-automation 0 / 8 / 71.6; services/document-intelligence 0 / 6 / 45.7; legal/privacy 0 / 3 / 20.3. Queries: "custom whisper integration solutions" (9 impr, pos 96.2), "business process automation malaysia" (5, pos 90.6), "request a quote for ai integration services" (2, pos 99), "enterprise process automation solutions" (1, pos 100), "intelligent data extraction consultant" (1, pos 93), "apps developer malaysia price" (1, pos 96), "ai document extraction solutions line items amount" (1, pos 75), "exprtec product tour" (1, pos 70). No click came from a query shown.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-11 (Friday)
- Build: OK. Pages built: 39 (37 indexable + 404 + thank-you, both noindex). In sitemap: 37 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b13be3d is ready (same as yesterday). No site files changed on main since 2bb2f08 (only reports/ and settings), so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; home, robots.txt and sitemap.xml tried; site pages do not appear in web search so the search-then-fetch route was not possible). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 36, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-04 20:39 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 9 indexed (home, services/ai-native-web, services/conversational-voice-ai, services/mobile-applications, products/ai-employee-onboarding, packages/ai-lead-assistant, packages/ai-integration-sprint, packages/document-intelligence-pilot, legal/cookies). Not indexed: products/ai-whatsapp-agent, "Discovered - currently not indexed" (unchanged). Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-12 to 2026-12-09): clicks 3, impressions 54, CTR 5.6%, average position 52.5. Pages: home 2 clicks / 18 impr / pos 8.7; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 12 / 96.8; services/business-process-automation 0 / 8 / 71.6; services/document-intelligence 0 / 6 / 45.7; legal/privacy 0 / 3 / 20.3; partners 0 / 3 / 48; products/ai-employee-onboarding 0 / 3 / 91.7 (new). Queries: "custom whisper integration solutions" (10 impr, pos 96.4), "business process automation malaysia" (5, pos 90.6), "request a quote for ai integration services" (2, pos 99), then 1 impression each: "white label partner ai services" (pos 50, new), "ai-powered employee onboarding platform" (90, new), "onboarding ai powered platform" (92, new), "enterprise process automation solutions", "intelligent data extraction consultant", "apps developer malaysia price", "ai document extraction solutions line items amount", "exprtec product tour". No click came from a query shown.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-12 (Saturday)
- Build: OK. Pages built: 39 (37 indexable + 404 + thank-you, both noindex). In sitemap: 37 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b13be3d is ready (same as yesterday). No site files changed on main since 2bb2f08 (only reports/ and settings), so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; robots.txt and sitemap.xml tried; shell curl is also refused by the proxy; site pages do not appear in web search). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 37 (was 36, so Google has now read the sitemap with /about/), indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-11 16:55 UTC. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 9 indexed (services/business-process-automation, services/custom-ai-integrations, products/ai-voice-receptionist, products/ai-appointment-booking, products/ai-lead-qualification, products/ai-customer-support, products/ai-whatsapp-agent, industries/home-services, industries/professional-services). products/ai-whatsapp-agent is now indexed (was "Discovered - currently not indexed"). Not indexed: packages/workflow-automation, "Discovered - currently not indexed" (unchanged). Rich results on inspected pages: Breadcrumbs PASS.
- Search Console performance (28 days, 2026-11-13 to 2026-12-10): clicks 3, impressions 63, CTR 4.8%, average position 55.5. Pages: home 2 clicks / 18 impr / pos 8.7; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 13 / 96.7; services/business-process-automation 0 / 8 / 71.6; services/document-intelligence 0 / 7 / 52.7; products/ai-employee-onboarding 0 / 6 / 89.3; legal/privacy 0 / 3 / 20.3; partners 0 / 3 / 48. Queries: "custom whisper integration solutions" (11 impr, pos 96.3), "business process automation malaysia" (5, pos 90.6), then 1-2 impressions each: "ai-powered employee onboarding platform", "request a quote for ai integration services", "intelligent data extraction consultant", "expression technology platform" (new, pos 81), "ai onboarding tools" (new, pos 85), "employee onboarding chatbot builder" (new, pos 89), "white label partner ai services", and 6 others. No click came from a query shown.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-13 (Sunday)
- Build: OK. Pages built: 39 (37 indexable + 404 + thank-you, both noindex). In sitemap: 37 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b13be3d is ready (same as yesterday). No site files changed on main since 2bb2f08 (only reports/ and settings), so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; home and robots.txt tried; site pages do not appear in web search). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 37, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-11 16:55 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, services/premium-websites, services/web-applications, services/ai-agents, products/, products/ai-sales-development, industries/ecommerce, legal/privacy). Not indexed: products/ai-business-intelligence and packages/workflow-automation, both "Discovered - currently not indexed". Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-14 to 2026-12-11): clicks 4, impressions 75, CTR 5.3%, average position 55.9. Pages: home 3 clicks / 19 impr / pos 8.3; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 16 / 94.4; services/document-intelligence 0 / 9 / 61.9; products/ai-employee-onboarding 0 / 8 / 88.8; services/business-process-automation 0 / 8 / 71.6; partners 0 / 5 / 38.2; legal/privacy 0 / 4 / 17.8. Queries: "custom whisper integration solutions" (12 impr, pos 96.3), "business process automation malaysia" (5, pos 90.6), "intelligent data extraction consultant" (4, pos 94), "ai-powered employee onboarding platform" (3, pos 88.7), then 1-2 impressions each: "ai onboarding tools", "expression technology platform", "request a quote for ai integration services", and 10 others (new: "ai custom integration pricing", "custom solver integration", "orchestration partner white label" at pos 12).
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-14 (Monday)
- Build: OK. Pages built: 48 (46 indexable + 404 + thank-you, both noindex). In sitemap: 46 (was 37; +9 from the new Guides: /blog/ and 8 posts, added 2026-12-13). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b1edff1 is ready, built from main commit 2dd0b32 (the latest main commit). Live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; home, robots.txt, sitemap.xml, llms.txt, legal/privacy tried; site pages do not appear in web search). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 37, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-11 16:55 UTC (unchanged), so Google has not yet seen the 9 new Guides URLs. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 6 indexed (about, services/saas-mvp, products/ai-workflow-automation, packages/knowledge-assistant, legal/terms, home). Not indexed: blog/, blog/ai-voice-receptionist-cost/, blog/how-to-qualify-real-estate-leads-with-ai/, blog/how-to-add-ai-chatbot-to-website/ - all "URL is unknown to Google" (new yesterday; Google has not re-read the sitemap yet). Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-15 to 2026-12-12): clicks 4, impressions 75, CTR 5.3%, average position 55.9. Pages: home 3 clicks / 19 impr / pos 8.3; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 16 / 94.4; services/document-intelligence 0 / 9 / 61.9; products/ai-employee-onboarding 0 / 8 / 88.8; services/business-process-automation 0 / 8 / 71.6; partners 0 / 5 / 38.2; legal/privacy 0 / 4 / 17.8. Queries: "custom whisper integration solutions" (12 impr, pos 96.3), "business process automation malaysia" (5, pos 90.6), "intelligent data extraction consultant" (4, pos 94), "ai-powered employee onboarding platform" (3, pos 88.7), then 1-2 impressions each (13 others). No click came from a query shown.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-15 (Tuesday)
- Build: OK. Pages built: 48 (46 indexable + 404 + thank-you, both noindex). In sitemap: 46 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b1edff1 is ready (same as yesterday), built from main commit 2dd0b32. Only reports/ changed on main since, so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; home and robots.txt tried; site pages do not appear in web search). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 37, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-11 16:55 UTC (unchanged for 4 days), so Google has still not read the 9 Guides URLs from the sitemap. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 5 indexed (blog/ - new today, found by Google through a link from products/ai-employee-onboarding, last crawl 2026-12-15 01:47 UTC; services/ai-native-web, partners, products/ai-document-processing, packages/ai-lead-assistant). Not indexed, all "URL is unknown to Google": 5 Guides posts (real-estate-crm-automation-guide, conversational-ai-vs-ivr-which-wins, ai-lead-qualification-best-practices, voice-ai-pricing-models-explained, ai-appointment-booking-small-business-guide). Breadcrumbs PASS on indexed pages.
- Search Console performance (28 days, 2026-11-16 to 2026-12-13): clicks 4, impressions 84, CTR 4.8%, average position 56.6. Pages: home 3 clicks / 21 impr / pos 7.8; services/ai-native-web 1 / 3 / 6.7; services/custom-ai-integrations 0 / 18 / 94.2; products/ai-employee-onboarding 0 / 10 / 88.8; services/document-intelligence 0 / 10 / 60.8; services/business-process-automation 0 / 8 / 71.6; partners 0 / 5 / 38.2; legal/privacy 0 / 4 / 17.8. Queries: "custom whisper integration solutions" (13 impr, pos 96.1), "business process automation malaysia" (5, pos 90.6), "ai-powered employee onboarding platform" (4, pos 88.5), "intelligent data extraction consultant" (4, pos 94), then 1-2 impressions each (15 others). No click came from a query shown.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-16 (Wednesday)
- Build: OK. Pages built: 48 (46 indexable + 404 + thank-you, both noindex). In sitemap: 46 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b1edff1 is ready (same as yesterday), built from main commit 2dd0b32. Only reports/ changed on main since, so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; home and robots.txt tried; site pages do not appear in web search). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 46, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-15 08:15 UTC (it now sees all 46 URLs, including the 9 Guides URLs). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 9 indexed (home, blog posts: real-estate-crm-automation-guide, conversational-ai-vs-ivr-which-wins, ai-lead-qualification-best-practices, voice-ai-pricing-models-explained, ai-appointment-booking-small-business-guide, ai-voice-receptionist-cost, how-to-qualify-real-estate-leads-with-ai, how-to-add-ai-chatbot-to-website). All 8 Guides posts are now indexed (all crawled 2026-12-15). Not indexed: products/ai-business-intelligence, "Discovered - currently not indexed" (same as 2026-12-13). Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings (return policy, shipping) are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-17 to 2026-12-14): clicks 4, impressions 100, CTR 4.0%, average position 55.8. Pages: home 3 clicks / 23 impr / pos 7.7; services/ai-native-web 1 / 4 / 5.8; services/custom-ai-integrations 0 / 20 / 94.1; products/ai-employee-onboarding 0 / 11 / 88.9; services/document-intelligence 0 / 10 / 60.8; services/business-process-automation 0 / 8 / 71.6; partners 0 / 5 / 38.2; legal/privacy 0 / 4 / 17.8. Queries: "custom whisper integration solutions" (15 impr, pos 95.7), "business process automation malaysia" (5, pos 90.6), "ai-powered employee onboarding platform" (4, pos 88.5), "intelligent data extraction consultant" (4, pos 94), then 1-2 impressions each (16 others). No click came from a query shown. No Guides page has impressions yet.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-17 (Thursday)
- Build: OK. Pages built: 48 (46 indexable + 404 + thank-you, both noindex). In sitemap: 46 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b1edff1 is ready (same as yesterday), built from main commit 2dd0b32. Only reports/ changed on main since, so live = main.
- Live page check (WebFetch): NOT DONE this run. Fetches were blocked again (PROVENANCE_REQUIRED, permission prompt not answered; home, robots.txt, sitemap.xml tried; site pages do not appear in web search). Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 46, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-15 08:15 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, about, services/premium-websites, services/ai-agents, services/web-applications, products/ai-voice-receptionist, industries/ecommerce, legal/cookies). Not indexed: packages/workflow-automation ("Discovered - currently not indexed"); products/ai-business-intelligence ("URL is unknown to Google", was "Discovered - currently not indexed" on 2026-12-16 log; it is in the sitemap and in the build, so no site fix needed). Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-18 to 2026-12-15): clicks 4, impressions 113, CTR 3.5%, average position 57.8. Pages: home 3 clicks / 23 impr / pos 7.7; services/ai-native-web 1 / 4 / 5.8; services/custom-ai-integrations 0 / 21 / 93.7; products/ai-employee-onboarding 0 / 15 / 87.6; services/document-intelligence 0 / 10 / 60.8; products/ai-document-processing 0 / 8 / 72.5; services/business-process-automation 0 / 8 / 71.6; partners 0 / 5 / 38.2. Queries: "custom whisper integration solutions" (16 impr, pos 95.1), "ai-powered employee onboarding platform" (5, pos 88), "business process automation malaysia" (5, pos 90.6), "ai onboarding tools" (4, pos 83), "intelligent data extraction consultant" (4, pos 94), then 1-3 impressions each (19 others). No click came from a query shown. No Guides page has impressions yet.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-18 (Friday)
- Build: OK. Pages built: 48 (46 indexable + 404 + thank-you, both noindex). In sitemap: 46 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b1edff1 is ready (same as yesterday), built from main commit 2dd0b32. No site files changed on main since (only reports/), so live = main.
- Live page check (WebFetch): NOT DONE this run. The fetch of the home page was blocked again (PROVENANCE_REQUIRED, permission prompt not answered); site pages do not appear in web search, so no result link was available. Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap.
- Search Console sitemap: submitted 46, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-15 08:15 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, services/knowledge-rag, services/mobile-applications, services/ux-ui-brand, services/conversational-voice-ai, services/business-process-automation, products/ai-lead-qualification, industries/home-services). Not indexed: packages/workflow-automation ("Discovered - currently not indexed", same since 2026-12-13); products/ai-business-intelligence ("URL is unknown to Google", same as 2026-12-17). Both are in the sitemap and in the build, and are linked from many pages, so no site fix needed. Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-19 to 2026-12-16): clicks 4, impressions 132, CTR 3.0%, average position 57.9. Pages: home 3 clicks / 23 impr / pos 7.7; services/ai-native-web 1 / 4 / 5.8; products/ai-employee-onboarding 0 / 17 / 88.0; products/ai-document-processing 0 / 16 / 69.3; partners 0 / 5 / 38.2; legal/privacy 0 / 4 / 17.8. Queries: "custom whisper integration solutions" (16 impr, pos 95.1), "ai-powered employee onboarding platform" (6, pos 88.2), "business process automation malaysia" (5, pos 90.6), "ai onboarding tools" (4, pos 83), "ai document processing business verticals" (3, pos 82.3), then 1-3 impressions each. No click came from a query shown. First impressions for Guides pages: ai-appointment-booking-small-business-guide (2 impr, pos 22.5), voice-ai-pricing-models-explained (1, pos 9).
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-19 (Saturday)
- Build: OK. Pages built: 48 (46 indexable + 404 + thank-you, both noindex). In sitemap: 46 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b1edff1 is ready (same as yesterday), built from main commit 2dd0b32. No site files changed on main since (only reports/), so live = main.
- Live page check (WebFetch): NOT DONE this run. The fetch of the home page was blocked again (PROVENANCE_REQUIRED, permission prompt not answered); site pages do not appear in web search, so no result link was available. Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap. Search Console shows Google fetched the sitemap on 2026-12-18 and the home page canonical matches the build.
- Search Console sitemap: submitted 46, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-18 13:34 UTC. Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, services/saas-mvp, services/ux-ui-brand, packages/ai-lead-assistant, products/ai-customer-support, blog, partners, legal/terms). Not indexed: packages/workflow-automation ("Discovered - currently not indexed", same since 2026-12-13); products/ai-business-intelligence ("URL is unknown to Google", same as 2026-12-17). Both are in the sitemap and the build and are linked from other pages, so no site fix needed. Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-20 to 2026-12-17): clicks 4, impressions 160, CTR 2.5%, average position 59.8. Pages: home 3 clicks / 23 impr / pos 7.7; services/ai-native-web 1 / 4 / 5.8; products/ai-document-processing 0 / 24 / 71.3; products/ai-employee-onboarding 0 / 20 / 88.0; blog/ai-appointment-booking-small-business-guide 0 / 10 / 63.7; blog/real-estate-crm-automation-guide 0 / 6 / 82; partners 0 / 5 / 38.2; legal/privacy 0 / 4 / 17.8. Queries (top 25 by clicks, all 0 clicks): "ai-powered employee onboarding platform" (7 impr, pos 88), "ai appointment scheduling for business" (5, pos 75.2), "ai onboarding tools" (5, pos 83.4), "business process automation malaysia" (5, pos 90.6), "ai document processing business verticals" (3, pos 82.3), then 1-2 impressions each. Guides pages now have impressions on 5 posts; voice-ai-pricing-models-explained 3 impr at pos 6.7.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-20 (Sunday)
- Build: OK. Pages built: 48 (46 indexable + 404 + thank-you, both noindex). In sitemap: 46 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b1edff1 is ready (same as yesterday), built from main commit 2dd0b32. No site files changed on main since (only reports/), so live = main.
- Live page check (WebFetch): NOT DONE this run. The fetch of the home page was blocked again (PROVENANCE_REQUIRED, permission prompt not answered); site pages do not appear in web search, so no result link was available. Live titles, canonicals, robots.txt and sitemap not verified directly today. Local dist/robots.txt allows crawling and names the sitemap. Search Console shows Google fetched the sitemap on 2026-12-18 and the home page canonical matches the build.
- Search Console sitemap: submitted 46, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-18 13:34 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, services/ai-native-web, services/document-intelligence, services/custom-ai-integrations, products/ai-document-processing, products/ai-whatsapp-agent, blog/voice-ai-pricing-models-explained, legal/privacy). Not indexed: packages/workflow-automation and products/ai-business-intelligence (both "Discovered - currently not indexed", same since 2026-12-13 / 2026-12-17). Both are in the sitemap and the build and are linked from 47 pages each, so no site fix needed. Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-21 to 2026-12-18): clicks 4, impressions 191, CTR 2.1%, average position 61.1. Pages: home 3 clicks / 23 impr / pos 7.7; services/ai-native-web 1 / 4 / 5.8; products/ai-document-processing 0 / 32 / 74.2; products/ai-employee-onboarding 0 / 24 / 88.4; blog/ai-appointment-booking-small-business-guide 0 / 16 / 64.9; blog/real-estate-crm-automation-guide 0 / 10 / 82.1; blog/voice-ai-pricing-models-explained 0 / 6 / 10.5; partners 0 / 5 / 38.2. Queries (top 25, all 0 clicks): "ai appointment scheduling for business" (10 impr, pos 73.6), "ai-powered employee onboarding platform" (8, pos 88), "ai onboarding tools" (5, pos 83.4), "business process automation malaysia" (5, pos 90.6), "ai document conversion services" (4, pos 85.3), then 1-3 impressions each.
- Netlify form "contact": exists. Last submission timestamp 2026-12-09 02:31 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-21 (Monday)
- Build: OK. Pages built: 48 (46 indexable + 404 + thank-you, both noindex). In sitemap: 46 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b1edff1 is ready (same as yesterday, published 2026-12-13 18:12 UTC, "GitHub Actions 2dd0b32"). Last commit that changed site files (46d3f5a, 2026-12-13) is older than this deploy, and only reports/ changed since, so live = main.
- Live page check (WebFetch): NOT DONE this run. The fetch of the home page, robots.txt and sitemap.xml was blocked again (PROVENANCE_REQUIRED, permission prompt not answered); site pages do not appear in web search, so no result link was available. Local dist/robots.txt allows crawling and names the sitemap. Search Console shows the home page canonical matches the build (googleCanonical = userCanonical = https://exprtsol.com/, robots ALLOWED, last crawl 2026-12-15).
- Search Console sitemap: submitted 46, indexed 0 (counter still lagging), errors 0, warnings 0. Last read by Google 2026-12-18 13:34 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 8 indexed (home, services/premium-websites, services/web-applications, services/ai-agents, packages/knowledge-assistant, products/ai-voice-receptionist, industries/ecommerce, about). Not indexed: packages/workflow-automation and products/ai-business-intelligence (both "Discovered - currently not indexed", unchanged since 2026-12-13 / 2026-12-17). Both are in the sitemap and the build and are linked from other pages, so no site fix needed. Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-22 to 2026-12-19): clicks 4, impressions 219, CTR 1.8%, average position 61.1. Pages: home 3 clicks / 23 impr / pos 7.7; services/ai-native-web 1 / 4 / 5.8; products/ai-document-processing 0 / 39 / 76.1; products/ai-employee-onboarding 0 / 26 / 88.3; blog/ai-appointment-booking-small-business-guide 0 / 23 / 61.4; blog/real-estate-crm-automation-guide 0 / 13 / 82.8; blog/voice-ai-pricing-models-explained 0 / 7 / 9.4. Queries (top 25, all 0 clicks): "ai appointment scheduling for business" (15 impr, pos 72.5), "ai-powered employee onboarding platform" (9, pos 87.7), "ai onboarding tools" (5, pos 83.4), "business process automation malaysia" (5, pos 90.6), "ai document conversion services" (5, pos 86), then 1-4 impressions each.
- Netlify form "contact": exists. Last submission timestamp 2026-12-21 01:49 UTC (changed since 2026-12-09; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-22 (Tuesday)
- Build: OK. Pages built: 59 (57 indexable + 404 + thank-you, both noindex). In sitemap: 57 (yesterday's log said 46; the redesign went live on 2026-12-21 and added solutions, how-we-work, engagements, assessment and more). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b290128 is ready, published 2026-12-21 10:36 UTC, titled "GitHub Actions 9523293" = latest main commit (9523293). Live = main.
- Live page check (WebFetch): NOT DONE this run. The fetch of the home page was blocked again (PROVENANCE_REQUIRED, permission prompt not answered); site pages do not appear in web search, so no result link was available. Local dist/robots.txt allows crawling and names the sitemap. Search Console confirms: home page fetched OK on 2026-12-22 03:08 UTC, robots ALLOWED, googleCanonical = userCanonical = https://exprtsol.com/.
- Search Console sitemap: submitted 57, indexed 0 (counter lagging), errors 0, warnings 0. Last downloaded by Google 2026-12-21 10:38 UTC (right after the deploy). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 9 indexed (home, solutions, assessment, how-we-work, solutions/real-estate-ai-receptionist, about, services/ai-agents, legal/privacy, products/ai-business-intelligence). Not indexed: packages/workflow-automation ("Discovered - currently not indexed", same since 2026-12-13). It is in the sitemap and the build and is linked from other pages, so no site fix needed. products/ai-business-intelligence is now indexed (was not indexed since 2026-12-17). Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-23 to 2026-12-20): clicks 4, impressions 240, CTR 1.7%, average position 59.8. Pages: home 3 clicks / 26 impr / pos 6.9; services/ai-native-web 1 / 4 / 5.8; products/ai-document-processing 0 / 43 / 75.2; products/ai-employee-onboarding 0 / 29 / 88.8; blog/ai-appointment-booking-small-business-guide 0 / 23 / 61.4; blog/real-estate-crm-automation-guide 0 / 16 / 82.3; blog/voice-ai-pricing-models-explained 0 / 10 / 9.4; partners 0 / 5 / 38.2. Queries (top 25, all 0 clicks): "ai appointment scheduling for business" (15 impr, pos 72.5), "ai-powered employee onboarding platform" (10, pos 87.4), "ai document conversion services" (6, pos 86.5), "ai onboarding tools" (5, pos 83.4), "business process automation malaysia" (5, pos 90.6), then 1-4 impressions each.
- Netlify form "contact": exists. Last submission timestamp 2026-12-21 01:49 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-23 (Wednesday)
- Build: OK. Pages built: 59 (57 indexable + 404 + thank-you, both noindex). In sitemap: 57 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b290128 is ready (same as yesterday, published 2026-12-21 10:36 UTC, "GitHub Actions 9523293"). Only reports/ changed on main since, so live = main.
- Live page check (WebFetch): NOT DONE this run. The fetches of the home page, robots.txt and sitemap.xml were blocked again (PROVENANCE_REQUIRED, permission prompt not answered); site pages do not appear in web search, so no result link was available. Local dist/robots.txt allows crawling and names the sitemap. Search Console confirms: home page fetched OK on 2026-12-22 03:08 UTC, robots ALLOWED, googleCanonical = userCanonical = https://exprtsol.com/.
- Search Console sitemap: submitted 57, indexed 0 (counter lagging), errors 0, warnings 0. Last downloaded by Google 2026-12-21 10:38 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (9 URLs): 8 indexed (home, engagements, solutions/document-operations, services/premium-websites, packages/ai-lead-assistant, industries/professional-services, blog/ai-voice-receptionist-cost, legal/terms). Not indexed: packages/workflow-automation ("Discovered - currently not indexed", same since 2026-12-13). It is in the sitemap and the build and is linked from other pages, so no site fix needed. Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-24 to 2026-12-21): clicks 2, impressions 249, CTR 0.8%, average position 59.1. Pages: home 1 click / 25 impr / pos 7.1; services/ai-native-web 1 / 4 / 5.8; products/ai-document-processing 0 / 45 / 71.9; products/ai-employee-onboarding 0 / 31 / 88.7; blog/ai-appointment-booking-small-business-guide 0 / 23 / 61.4; blog/real-estate-crm-automation-guide 0 / 16 / 82.3; blog/voice-ai-pricing-models-explained 0 / 11 / 9.3. Queries (all 0 clicks): "ai appointment scheduling for business" (15 impr, pos 72.5), "ai-powered employee onboarding platform" (11, pos 87.1), "ai document conversion services" (6, pos 86.5), "ai onboarding tools" (5, pos 83.4), "business process automation malaysia" (5, pos 90.6), "ai agent development malaysia" (5, pos 92.8). Clicks fell from 4 to 2 because the older home-page clicks left the 28-day window.
- Netlify form "contact": exists. Last submission timestamp 2026-12-21 01:49 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only).

## 2026-12-24 (Thursday)
- Build: OK. Pages built: 59 (57 indexable + 404 + thank-you, both noindex). In sitemap: 57 (same as yesterday). Sitemap and build match.
- Audit: problems 0, broken links 0, duplicate titles 0, orphans 0. Nothing to fix.
- Live deploy: Netlify current deploy 6b290128 is ready (same as yesterday, published 2026-12-21 10:36 UTC, "GitHub Actions 9523293"). Only reports/ changed on main since, so live = main.
- Live page check (WebFetch): NOT DONE this run. The fetches of the home page, robots.txt and sitemap.xml were blocked again (PROVENANCE_REQUIRED, permission prompt not answered); site pages do not appear in web search, so no result link was available. Local dist/robots.txt allows crawling and names the sitemap. Search Console confirms: home page fetched OK on 2026-12-22 03:08 UTC, robots ALLOWED, googleCanonical = userCanonical = https://exprtsol.com/.
- Search Console sitemap: submitted 57, indexed 0 (counter lagging), errors 0, warnings 0. Last downloaded by Google 2026-12-21 10:38 UTC (unchanged). Sitemap is listed, so no resubmit.
- Search Console inspection (10 URLs): 9 indexed (home, services/ai-native-web, services/mobile-applications, products/ai-document-processing, blog/ai-lead-qualification-best-practices, solutions/cross-system-workflows, industries/home-services, legal/cookies, partners). Not indexed: packages/workflow-automation ("Discovered - currently not indexed", same since 2026-12-13). It is in the sitemap and the build and is linked from other pages, so no site fix needed. Home Product snippets show only optional "Missing field review / aggregateRating"; Merchant listing warnings are optional: not fixed (needs real business data).
- Search Console performance (28 days, 2026-11-25 to 2026-12-22): clicks 2, impressions 269, CTR 0.7%, average position 58.1. Pages: home 1 click / 29 impr / pos 6.2; services/ai-native-web 1 / 4 / 5.8; products/ai-document-processing 0 / 49 / 71.5; blog/ai-appointment-booking-small-business-guide 0 / 24 / 62.0; blog/real-estate-crm-automation-guide 0 / 16 / 82.3; blog/voice-ai-pricing-models-explained 0 / 12 / 9.4. Queries (top 25, all 0 clicks): "ai appointment scheduling for business" (16 impr, pos 72.6), "ai-powered employee onboarding platform" (12, pos 86.8), "ai document processing services" (7, pos 82.1), "ai document conversion services" (6, pos 86.5), "ai onboarding tools" (6, pos 83.7), then 1-5 impressions each.
- Netlify form "contact": exists. Last submission timestamp 2026-12-21 01:49 UTC (unchanged; details not read).
- Web search (approximate): site:exprtsol.com and all 8 tracked queries: site not seen in the top 10.
- Changes today: none (log entry only). Not a Monday, so no content ideas.
