# Owner review checklist (before "make it live")

Please read the preview, then answer or tick each item.

## Claims to confirm (nothing here is invented; these came from the earlier live site)
- [ ] "15+ projects shipped" in the proof strip. Is it still true and can you show them if asked?
- [ ] "Five approval gates in every project" and "12 service categories".
- [ ] Founder note text and photo on the home page ("You will speak to me on the first call").
- [ ] The line "Code, documentation and access stay with you" (100%): confirm for every package, including managed services.

## Names, offers and prices
- [ ] "Workflow-to-Value" as the method name (no trademark claim is made).
- [ ] "AI Workflow Blueprint": shown as "quoted in writing after a short call". Do you want a published starting price?
- [ ] Enterprise AI Engineering: "services start from $6,500" is taken from the AI Agents service price. OK?
- [ ] Standard, Advanced and Premium agent levels were proposed by us earlier and are live. Please confirm.

## Proof and rights
- [ ] Any real client that agrees to be named, with permission and a measured result, to replace the "What you can check today" text.
- [ ] LinkedIn URL for the author line on the guides.
- [ ] Calendly link still carries the old name (`xpertsolutions-xprtsol-com`).

## Legal and data
- [ ] Legal review of the safeguard lines (human approval, answers only from approved sources, sensitive data).
- [ ] Privacy policy mentions the contact form; the assessment sends nothing. Confirm.
- [ ] Malaysia PDPA: confirm what we say about Kuala Lumpur.

## Operations
- [ ] Netlify form notification email.
- [ ] Analytics: none is installed. Do you want privacy-friendly analytics (and which)?
- [ ] Search Console and Bing Webmaster Tools: sign-in needed to request indexing for the new pages.
- [ ] Five real links to start (LinkedIn company page, Google Business Profile if eligible, one directory, two helpful answers in communities).

## Content
- [ ] Read the three new guides and the six new pages aloud. Change anything that does not sound like you.

## SEO steps that cannot be done in code (needed for the 50-day target)
1. Sign in to Google Search Console, submit the sitemap, then use URL Inspection > Request indexing for every new URL (real-estate solution page, /blog/, the 2 new guides, /engagements/, /assessment/) on launch day.
2. Same in Bing Webmaster Tools (also feeds Copilot and many AI answers).
3. Add analytics (none installed). Without it you cannot see which pages bring enquiries.
4. 5 to 10 real backlinks: LinkedIn company page, founder profile, Google Business Profile if eligible, Clutch and GoodFirms-type profiles, useful answers in relevant communities. Never buy links.
5. Do not backdate guides. If you want steady publishing, release 1 guide a week with true dates.
6. Review Search Console weekly. Change the title of any page that sits at positions 8 to 20.
7. Check-ins at launch + 14, 30, 45 and 60 days.

## Branch content/case-studies-2026-12 (not live): open items before this can go live
1. LinkedIn: add the exact profile and company-page URLs to `site.sameAs` in src/data.mjs. Empty means no `sameAs` is emitted (nothing is guessed).
2. MapVue, Liaisons, Ed of All Trades: hidden (`draft: true`) because the repo holds no description. Add a one-line `line` (and a tag) in src/data.mjs `projects`; for MapVue also fill `problem`, `solution`, `results` in src/case-studies.mjs, then remove `draft: true`. The MapVue case study page is not built until then.
3. Polymer Labs Collaboration, YouTube ETL Pipeline, Blockchain Consensus Algorithms, Custom OCR CRNN Model: their one-line descriptions only restate the project name. Replace with real summaries and add facts only if the client or team reported them.
4. Case study text uses only facts already published in the portfolio. Add real problem, solution, results and tech detail if you want longer pages (thin pages rank poorly).
5. CRM list on four agent pages now names GoHighLevel, HubSpot, Salesforce, Follow Up Boss, KvCore, Chime, Pipedrive and Zoho. Confirm each integration is something you can deliver.
6. /industries/real-estate/ does not exist: the industries page list in src/products.mjs has only ecommerce, home-services and professional-services. Real estate lives at /solutions/real-estate-ai-receptionist/. Decide whether to add a hub page or a redirect.
7. The portfolio intro now says "Sixteen projects"; update it when drafts are published.

## Branch seo/change-list-2026-12-24 (not live): decisions needed from the owner
1. Blog: the 10 slugs in EXPRTSOL_WEBSITE_CHANGES.md overlap existing posts (one slug is identical: ai-vs-human-answering-service-real-estate). Decide: refresh the existing posts, or write only the genuinely new topics.
2. /pricing/ does not exist. Pricing lives at /engagements/ and /about/#pricing. Decide: build a /pricing/ page or keep the current ones.
3. Price consistency: the real estate concierge is $950 pilot / $895 to $5,995 per month, but /products/ai-voice-receptionist/ says from $499 + $149/mo and /packages/ai-lead-assistant/ says $690. Confirm these are different offers and name them clearly.
4. GA4: needs the measurement ID and a consent decision (UK and UAE visitors). Not added.
5. Google Search Console token: paste it into site.gscToken in src/data.mjs (empty now, so no tag is emitted).
6. Not applied on purpose: "100% of code stays with you" and "never miss a lead" claims (unsubstantiated), lastmod set to today for all pages (50 pages already carry today's date; the rest keep their real dates), immutable 1-year cache on /assets/* (logo and og-image have fixed names).
