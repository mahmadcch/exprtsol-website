# Reference-style structure and motion (2026-12-21)
Reference viewed in the built-in browser: a Webflow AI-agency template (robots.txt blocks automated fetching, so it was read as a visitor). Only patterns were taken: layout order and motion behaviour. No text, images, icons, code or artwork were copied. Colours stay navy, brass and teal.

| Pattern | Where in this site |
|---|---|
| Floating glass nav pill, mono caps links, CTA with arrow chip | all pages (desktop 981px and up) |
| Mono "/ label" kickers and section numbers | home and inner pages (CSS counters) |
| Big left-aligned hero, glowing ribbon light, wide workflow board with vertical tab list | home hero |
| Mission statement that lights up word by word as you scroll (pinned) | home, new section |
| Pinned list with preview card, one row awake at a time | home, "What would you like to improve?" |
| Pinned step story with giant outlined number and opening step list | home, "From one workflow to value" |
| Word-by-word headline reveal, spotlight cards, outlined wordmark footer, back to top | home and all pages |

Rules kept: no JS or small screen or short window or reduced motion means a normal static page. Pins only start if the content fits in one screen. All motion uses transform and opacity. Ribbons pause when off screen.
Files: `src/css/flow.css`, `src/flow.js`, home sections in `src/ocean.mjs`.
