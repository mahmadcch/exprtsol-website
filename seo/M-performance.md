# M. Performance test results

**What this is:** a lab test on a local server with headless Chromium (Playwright), 2026-11-30. Mobile rows use a 390 px viewport and 4x CPU throttling, but **no network throttling**. Load times on the real internet will be slower, so treat LCP as optimistic. **It is not field data and not PageSpeed Insights.** INP cannot be measured in a lab load, so total blocking time (TBT) is shown as a proxy.

Targets from the brief: LCP 2.5 s or less, INP 200 ms or less, CLS 0.1 or less.

| Profile | Page | LCP (ms) | CLS | TBT (ms) | Requests | Transfer (KB, uncompressed) | DOM elements |
|---|---|---|---|---|---|---|---|
| desktop | / | 512 | 0.0001 | 280 | 9 | 635 | 7170 |
| desktop | /products/ai-voice-receptionist/ | 192 | 0 | 14 | 7 | 294 | 624 |
| desktop | /products/ai-workflow-automation/ | 160 | 0 | 0 | 7 | 292 | 630 |
| desktop | /industries/home-services/ | 128 | 0 | 0 | 7 | 285 | 448 |
| desktop | /partners/ | 144 | 0 | 0 | 7 | 287 | 492 |
| desktop | /services/ai-agents/ | 148 | 0.0075 | 0 | 8 | 311 | 594 |
| mobile-4xCPU | / | 312 | 0 | 1375 | 9 | 635 | 7170 |
| mobile-4xCPU | /products/ai-voice-receptionist/ | 276 | 0 | 53 | 7 | 294 | 624 |
| mobile-4xCPU | /products/ai-workflow-automation/ | 252 | 0 | 27 | 7 | 292 | 630 |
| mobile-4xCPU | /industries/home-services/ | 244 | 0 | 34 | 7 | 285 | 448 |
| mobile-4xCPU | /partners/ | 288 | 0 | 41 | 7 | 287 | 492 |
| mobile-4xCPU | /services/ai-agents/ | 340 | 0 | 91 | 8 | 311 | 594 |

## Reading the results
- All new pages are light: about 290 KB uncompressed, about 450 to 630 DOM elements, TBT 0 to 53 ms. CLS is 0.
- CLS and LCP are within target on every page in this lab setup.
- **The home page is the weak spot, and it was already this way before this work:** about 7,170 DOM elements and TBT of about 1.4 s under 4x CPU throttling. That points to a risk for INP on slow phones. It has not been fixed here, because the animated sections are part of the approved design. A later task could lazy-render the below-the-fold sections.
- Re-test with PageSpeed Insights and the Search Console Core Web Vitals report after deploy.
