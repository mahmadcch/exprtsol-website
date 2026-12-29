# Art direction pass (branch design/art-direction-2026-12-29)

Source: a 61 second reel by @gsgrafikdesign with four rules for premium looking sites. Each rule was checked against the measured home page.

| Rule in the video | Verdict | What was done |
|---|---|---|
| Space: no crammed boxes and icons, at least 60% white space | Principle yes, the 60% figure is a rule of thumb, not a target | Pricing section cut from 16 boxes to 8; three decorative card rows and the duplicate price block removed; more section padding |
| Type: oversized headlines, tight tracking, clean left alignment | Yes | One headline rule sitewide; the one centered home section is now flush left |
| Physics: no cheap default animation, say how slow and heavy things move | Yes, without taking over the scroll wheel | One easing, 0.9 to 1.3s settle, ribbons lag and settle; FAQ and agent slider no longer move by themselves; no hover scaling |
| Conversion: one screen, one message, one button, zero features; trust before the close | One button and trust first: yes. Zero features: no, buyers compare scope and price | One primary action with one name; safeguards and proof moved above prices; details moved to inner pages, not deleted |

Moved, not lost: plan comparison and commercial terms to /pricing/ (#pr-cmp, #pr-terms); voice, website and CRM capabilities to /solutions/real-estate-ai-receptionist/ (#re-parts).
Form: name, email, interest, message and consent are visible; six optional fields sit under "Add more details". Field names are unchanged for Netlify.
Unchanged: colours, prices, claims, hero headline, reduced motion support, Pause motion control.
