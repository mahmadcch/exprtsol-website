# Font: Chesna Grotesk

Requested by the owner (2026-12-21). Chesna Grotesk is a paid font (Horizon Type, designed by Ufuk Aracioglu). Free copies found online are "personal use only", which does not cover a business website, so none is bundled.

Current state: the site's font stack is `"Chesna Grotesk", "Hanken Grotesk", ...` (see `--f-d` and `--f-b` in `src/css/base.css`).
Hanken Grotesk (SIL Open Font License, self-hosted) is the free stand-in that shows today.

To switch to the real font once licensed (web licence needed, full family about $180 on MyFonts/Fontspring):
1. Put the licensed WOFF2 files in `src/assets/fonts/` (suggested: `chesna-grotesk-400.woff2`, `-500.woff2`, `-600.woff2`, `-700.woff2`).
2. Add `@font-face{font-family:"Chesna Grotesk";font-weight:400;font-display:swap;src:url(assets/fonts/chesna-grotesk-400.woff2) format("woff2")}` for each weight at the top of `src/css/base.css`.
3. Change the preload in `build.mjs` and `src/parts/01-top.html` to the 400 and 600 files.
4. `node build.mjs`, check headings do not wrap differently on 390px, then review before going live.

## Colour change (2026-12-21)
Owner asked to change the colour scheme without choosing one. Applied Purple Ocean: every blue hue in CSS/JS/HTML was rotated to violet (about hue 262-270), keeping brass CTAs, teal signal, lightness and contrast. Logo PNG and og-image are still the old blue and need re-exporting if kept purple.
