## Quick Comparison: 5 Approaches

| Approach | Setup Time | Cost | Best For | Trade-off |
|----------|------------|------|----------|-----------|
| **1. No-code widget** (Intercom, Crisp, Tidio) | 15 min | Monthly subscription | Quick launch, low volume | Generic answers, limited customization |
| **2. AI-assisted builder** (Voiceflow, Botpress Cloud) | 1–2 days | Monthly subscription | Structured flows, some logic | Still template-bound, voice extra |
| **3. Grounded RAG widget** (CustomGPT, DocsBot, AskAI) | 1–3 days | Monthly subscription | FAQ/docs-heavy sites | No transactional actions (booking, CRM) |
| **4. Managed grounded assistant** (eXPRTSOL AI Lead Assistant) | 5–7 days | $690 one-time | Business leads, CRM sync, handover | Fixed scope, not a platform |
| **5. Custom build** (LangChain, Vercel AI SDK, own infra) | 4–12 weeks or more | Scoped individually | Unique workflows, full control | You own maintenance, hosting, compliance |

---

## What "Grounded" Actually Means (Critical Distinction)

| Type | How It Answers | Risk |
|------|----------------|------|
| **Generic LLM** | Its general training data | Hallucinates prices, features, policies |
| **RAG (Retrieval-Augmented)** | Your uploaded PDFs/docs + LLM | Better, but can still confabulate |
| **Grounded (what we build)** | **Only** your approved content. "I don't know" for everything else. | Much lower risk of invented answers, though no system removes errors completely. We test awkward cases before launch. |

**Grounded means every answer comes from material you approved. If there is no approved answer, it says "I don't have that information. Shall I connect you with a person?"**

---

## Decision Tree: Which Approach Fits?

```
START: What's the primary job?
│
├─► "Answer FAQs from our docs" 
│    │
│    ├─► Small budget, launch this week → No-code widget + knowledge base
│    ├─► Need citations, 100+ docs, team admin → Grounded RAG widget (CustomGPT, etc.)
│    └─► Need CRM sync, booking, lead capture → Managed grounded assistant
│
├─► "Qualify leads and book appointments"
│    │
│    ├─► Website only, simple flow → AI-assisted builder (Voiceflow)
│    ├─► Voice + web, CRM + calendar, managed → Managed grounded assistant (Concierge)
│    └─► Complex multi-step, custom logic → Custom build
│
├─► "Replace our IVR / phone support"
│    │
│    └─► Must have telephony, recording, compliance → Custom build or managed voice (Concierge)
│
└─► "Unique workflow nobody else has"
     │
     └─► Custom build (we can help scope)
```

---

## Deep Dive: Each Approach

### 1. No-Code Widgets (Intercom, Crisp, Tidio, HubSpot Chat)

**Setup:** Paste script tag → configure in dashboard → done.

**Pros:** Instant, non-technical, built-in inbox, mobile apps.

**Cons:** 
- Answers from generic LLM unless you curate every answer
- No CRM write-back without upgrade ($$$)
- Booking = separate Calendly link (context lost)
- Per-seat pricing scales fast

**Best for:** Support-heavy teams, <50 chats/day, already using their stack.

---

### 2. AI-Assisted Builders (Voiceflow, Botpress Cloud, Stack AI)

**Setup:** Visual flow builder → connect LLM nodes → deploy to web widget.

**Pros:** Logic/branching, variables, API calls, some voice support.

**Cons:**
- You design every flow (time = money)
- "Grounded" = manual Q&A pairs, not document retrieval
- Voice = separate Twilio/Plivo setup
- Hosting on their cloud (vendor lock-in)

**Best for:** Product teams building chat into their own app, technical marketers.

---

### 3. Grounded RAG Widgets (CustomGPT, DocsBot, AskAI, Mendable)

**Setup:** Upload docs → get embed code → paste on site.

**Pros:** True document retrieval, citations, multi-language, analytics.

**Cons:**
- Read-only (no booking, no CRM write, no actions)
- Can't handle "What's my order status?" without custom API
- Pricing per chat/project, adds up
- Branding removal = enterprise tier

**Best for:** Documentation sites, knowledge bases, internal wikis, product help centers.

---

### 4. Managed Grounded Assistant (eXPRTSOL AI Lead Assistant / Concierge)

**Setup:** Discovery call → written scope → we build → you approve → we launch.

**What you get:**
- Grounded assistant (your FAQs, your approved answers only)
- Lead capture form (name, email, phone, type, message)
- Email/Slack alerts to your team
- Human handover (chat transfers to live person)
- CRM write-back (add-on: HubSpot, Follow Up Boss, Lofty, Salesforce)
- Calendar booking (add-on: Google, Outlook, Calendly)
- Voice + telephony (Concierge only)
- Monthly conversation review + tuning

**AI Lead Assistant ($690 one-time):**
- Website widget, 1 domain
- Up to 15 FAQ intents
- Lead form + email alerts
- Basic handover
- 1 revision included

**AI Real Estate Lead Concierge ($950 pilot → $895/mo):**
- Voice agent (your phone number)
- Website agent
- Buyer/seller qualification
- Calendar booking
- CRM routing + summaries
- Managed tuning monthly

**Best for:** Businesses where leads = revenue, no engineering bandwidth, want it to *work*.

---

### 5. Custom Build (LangChain, Vercel AI SDK, LlamaIndex, own infra)

**When to choose:**
- Proprietary workflow (e.g., "configure a custom window quote in chat")
- Regulated data (HIPAA, PCI, financial) — you control infra
- Multi-tenant SaaS (you're building a product)
- Voice + web + mobile + WhatsApp unified
- Team has ML/Backend engineers to maintain

**What it costs:** custom builds are scoped individually, because the price depends on the workflow, the integrations and the compliance needs. Budget for ongoing hosting, monitoring and tuning as well as the first release.

**We do custom builds** — see [AI Integration Sprint](/packages/ai-integration-sprint/) ($4,990 from) for a guarded AI feature in your existing app, or [Custom Project](/services/custom-ai-integrations/) for full builds.

---

## Implementation Checklist (Whatever You Choose)

- [ ] Define **one primary job** (not "chatbot" — "qualify buyers" or "answer support FAQs")
- [ ] List **approved content sources** (FAQs, docs, product sheets, pricing pages)
- [ ] Define **escalation rules** (when does human take over?)
- [ ] Choose **success metrics** (leads captured, appointments booked, deflection rate)
- [ ] Plan **measurement** (conversation logging, analytics, weekly review)
- [ ] Budget for **ongoing tuning** (not a one-time launch)

---

## Common Pitfalls

| Pitfall | Result | Prevention |
|---------|--------|------------|
| "Let's make it answer everything" | Hallucinations, liability | Scope: "Only approved FAQs + lead capture" |
| No human handover | Frustrated users, lost leads | Always: "Talk to person" button |
| Launch and forget | Answers rot, conversion drops | Monthly review calendar invite |
| Generic LLM with no grounding | "Our pricing starts at $99" (it's $690) | Grounded-only or strict RAG |
| No CRM integration | Leads die in chat transcript | Structured lead object + task |
| Voice as afterthought | Separate number, no context | Unified platform or managed service |

---

## Our Recommendation by Business Stage

| Stage | Recommendation |
|-------|----------------|
| Pre-revenue, validating idea | No-code widget (Intercom free tier) |
| Early revenue, small team | AI Lead Assistant ($690) — proves the workflow |
| Growing, leads drive growth | Concierge (from $895/mo) — managed, scales |
| Unique workflows | Custom build — you own the code |
| Regulated (healthcare, finance) | Custom build on your infra + compliance review |

---

## Next Steps

1. **Not sure?** Book a 20-min strategy call — we'll map your flow and recommend the right tier.
2. **Ready to start small?** [AI Lead Assistant →](/packages/ai-lead-assistant/) — $690, 5–7 business days.
3. **Need voice + CRM + calendar?** [Concierge Pilot →](https://calendly.com/mahmadazeem87/xpertsolutions-xprtsol-com) — $950, 14 days on your calls.

[Book a Free Strategy Call →](https://calendly.com/mahmadazeem87/xpertsolutions-xprtsol-com) | [See AI Lead Assistant →](/packages/ai-lead-assistant/) | [Email Us →](mailto:info@exprtsol.com?subject=Inquiry:%20Website%20AI%20Chatbot)

---

## Related guides

- [AI Voice Receptionist Cost](/blog/ai-voice-receptionist-cost/)
- [Conversational AI vs. Traditional IVR](/blog/conversational-ai-vs-ivr-which-wins/)
- [AI Lead Qualification Best Practices](/blog/ai-lead-qualification-best-practices/)
- [AI Appointment Booking for Small Business: A Setup Guide](/blog/ai-appointment-booking-small-business-guide/)

---

*eXPRTSOL prices are the ones on our pricing pages today and can change. Examples and templates in this guide are illustrations, not results from clients. Always confirm current details with each vendor before you buy.*
