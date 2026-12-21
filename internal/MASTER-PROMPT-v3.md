# Master prompt v3 (perfected from "Purple Ocean Master Prompt v2")

Use this instead of v2. It keeps v2's intent and closes the gaps found on 2026-12-21.

## Gaps found in v2 and how v3 fixes them
1. **Brand and domain conflict.** v2 says exprtsworld; the live brand and domain are eXPRTSOL / exprtsol.com. v3: the brand is a fixed input, never renamed by a prompt.
2. **Positioning conflict.** v2 assumes an enterprise-only business; the evidence is a real estate wedge. v3: hybrid, with one proven workflow leading and enterprise language on top.
3. **Pricing rule unclear for existing prices.** v3: published prices stay; only new prices need approval.
4. **No keyword method.** v3 adds the keyword process below (live results, not volume alone).
5. **No honest time frame.** v3: page-one in 45 to 50 days only for queries whose top 10 is small sites, forums or thin pages; no guarantee.
6. **No human-voice rules.** v3 adds them.
7. **No measurement baseline.** v3 requires Search Console numbers before and after, and says there is no analytics installed.
8. **No owner gates for claims.** v3 adds a review checklist and forbids stats, logos and testimonials without proof.
9. **No data-handling rule for the form and assessment.** v3: assessment runs in the browser and sends nothing; the form asks for no sensitive data.
10. **No deployment guard.** v3: work on a branch; nothing merges to the production branch without the owner's explicit "make it live".

## Inputs (fixed)
Brand eXPRTSOL, domain exprtsol.com, colours and fonts in `src/css/base.css`, contact data in `src/data.mjs`, published prices in `src/data.mjs` and `src/products.mjs`.

## Positioning
"Enterprise AI Engineering and Workflow Automation", proven by the AI Real Estate Lead Concierge. Core line: "We help operations and technology leaders put AI to work inside the systems they already use, starting with one high-value workflow and expanding only after its performance is shown." Method name: Workflow-to-Value (no trademark symbol): Map, Engineer, Prove, Integrate, Improve.

## Keyword process (repeat every quarter)
1. Pull Search Console queries and pages (real).
2. Build candidates from the offer, autocomplete and People-also-ask.
3. Get volume and difficulty from a tool; treat blank as unknown.
4. Read the live top 10 for each finalist. Keep a query only if page one holds small sites, forums or thin pages, or a clear gap in intent we can serve.
5. One page per intent. Direct answer in the first 40 to 60 words, a table, then a People-also-ask FAQ.
6. Write down the time frame as a range, not a promise.

## Voice rules (human, not robotic)
- Write as one person talking to one operations lead. First person plural; the founder's name and photo are real and used.
- Plain verbs. Concrete nouns. No "leverage", "unlock", "seamless", "cutting-edge", "revolutionize".
- No em dashes. No three-item rhythm in every list. Allow short sentences.
- Say what we will not do. Say when it is not a fit.
- Every number has a source or is a published price. No invented statistics, clients, testimonials, awards, guarantees or dates.
- Illustrative examples are labelled "illustrative" and "sample data".

## Design rules
Keep the palette. One memorable element per page (home: the workflow board). Calm everywhere else. Real photography only of real people. No robot or brain imagery. Motion only where it explains, with pause and reduced-motion support. Accessibility: contrast, focus states, labels, one h1 per page. Tests at 1920, 1440, 1024, 768 and 390.

## Structure
Home, Solutions (hub and four families), Real estate AI receptionist, Services, AI agents, Packages, Industries, How we work, Engagements, AI Opportunity Check, Guides, About, legal pages. Existing URLs are unchanged; new URLs are additive, so no redirects are needed.

## Conversion
One primary call to action everywhere: "Discuss your workflow". Form with the existing fields; budget includes "Not decided yet". Free self-assessment that needs no email. No ROI calculator until the method is sound and labelled illustrative.

## Do not
Rename the brand. Add numeric prices without approval. Publish case studies without permission. Turn on analytics or tracking without an owner decision. Merge to production without "make it live".

## Deliverables
Internal docs in `internal/`; a private preview; owner review checklist; deploy and rollback notes (`DEPLOY-AND-ROLLBACK.md`).
