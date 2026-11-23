// Per-service narrative: problem, animated story, three tiers, FAQ.
// Starter tier price and timeline come from the live site (data.mjs `services`).
// Standard and Premium prices and every "typical scope" list are PROPOSED structure for the owner to confirm
// before launch. The page always says that final scope and price are confirmed in a written proposal.

const own = ['Do we own the code?', 'Yes. Ownership, access, documentation and third-party accounts are set out in the agreement, and the code, documentation and access are handed over in writing.'];
const small = ['Can we start small?', 'Yes. We prove one workflow first, then extend it. Starter exists for exactly that.'];
const wrong = ['What if the AI is wrong?', 'Answers come from approved material, with citations, clarifying questions, review queues or handoffs to a person. We also test awkward cases before launch.'];
const fees = ['Are AI and platform fees included?', 'Usually not. Model, hosting and messaging usage are shown separately or capped in the scope.'];

export const svc = {
  'premium-websites': {
    promise: 'Brand, corporate and campaign sites that make a first impression worth trusting.',
    viz: { t: 'wire' },
    pain: ['Your site looks older than your business.', 'Visitors leave before they find what you do.', 'Inquiries arrive as a vague contact form.'],
    story: [
      ['Map the message', 'We agree the pages, the story and the structure before any pixel is drawn.'],
      ['Design on a live preview', 'Layout, type and motion are shaped for your brand and approved in the browser, not in a PDF.'],
      ['Build and connect', 'A responsive build with forms, analytics hooks and a content editor where it is in scope.'],
      ['Launch and hand over', 'Go-live checks, redirects and a guide so your team can edit with confidence.'],
    ],
    result: 'A site your team is proud to send people to.',
    tiers: [
      { n: 'Starter', fit: 'A focused brand or campaign site', items: ['Up to 5 pages with custom design', 'Responsive on phone, tablet and desktop', 'Contact form with email alerts', 'Basic on-page SEO setup', 'Launch checks and handover guide'] },
      { n: 'Standard', price: 5500, time: '5 to 8 weeks', fit: 'A growing company site', items: ['Up to 12 pages with a news or blog section', 'Custom design system and motion', 'Lead forms routed to your CRM or inbox', 'Technical SEO foundations and analytics events', 'Accessibility checks and fixes'] },
      { n: 'Premium', price: 9500, time: '8 to 12 weeks', fit: 'A flagship brand experience', items: ['Bespoke art direction and interactive sections', 'Multi-language or multi-region structure', 'Content editor with roles and approval flow', 'Integrations with CRM, scheduling and marketing tools', 'Device QA and a post-launch review'] },
    ],
    faq: [own, ['Can you work with our existing brand?', 'Yes. We start from your guidelines, or from a short brand audit if they are thin, and carry them through every page.'], ['Who writes the copy?', 'You approve it and we shape it. Copy support can be added to the scope if you want us to draft it.']],
  },

  'web-applications': {
    promise: 'Portals, dashboards and internal tools your team actually opens every day.',
    viz: { t: 'dash' },
    pain: ['Work lives in spreadsheets and email threads.', 'Every team has a different version of the truth.', 'Off-the-shelf tools almost fit, then do not.'],
    story: [
      ['Map the workflow', 'We sit with the people who do the work and write down every step, role and exception.'],
      ['Design the screens', 'Clickable screens for each role, reviewed with you before engineering starts.'],
      ['Build in weekly demos', 'Working software on staging every week, so you steer while steering is cheap.'],
      ['Launch with roles and logs', 'Permissions, an audit trail and a handover pack, then training for your team.'],
    ],
    result: 'One place where the work happens, with the right people seeing the right things.',
    tiers: [
      { n: 'Starter', fit: 'One focused internal tool or portal', items: ['One core workflow with up to 3 user roles', 'Sign-in and role permissions', 'Responsive admin interface', 'One integration such as email, CRM or payments', 'Staging, handover guide and a training session'] },
      { n: 'Standard', price: 15000, time: '10 to 14 weeks', fit: 'A multi-module product or customer portal', items: ['Up to 3 modules with dashboards and reports', 'Up to 6 roles with audit logging', 'Up to 3 integrations', 'Email and in-app notifications', 'Automated tests on critical flows'] },
      { n: 'Premium', price: 28000, time: '14 to 20 weeks', fit: 'A business-critical platform', items: ['Multi-module platform with advanced permissions', 'An API for partners or mobile apps', 'SSO and security review, scoped with you', 'Data migration from existing systems, scoped', 'Performance testing and a care plan from day one'] },
    ],
    faq: [own, ['Can it connect to our existing systems?', 'Usually, through standard APIs. We confirm feasibility for each connector in the written scope before we price it.'], small],
  },

  'mobile-applications': {
    promise: 'iOS and Android apps built to be used with one thumb.',
    viz: { t: 'phone' },
    pain: ['Customers expect an app and you have a mobile website.', 'Two separate codebases double the cost.', 'App store rules and release steps feel opaque.'],
    story: [
      ['Plan the journeys', 'We choose the few screens that carry the value and cut the rest from version one.'],
      ['Design the screens', 'Touch-first layouts reviewed on a phone in your hand.'],
      ['Build and test on devices', 'React Native or Flutter, tested on real phones, with weekly builds you can install.'],
      ['Submit and release', 'We prepare the store submissions with you. The store accounts stay in your name.'],
    ],
    result: 'An app in the stores, with the code and accounts yours.',
    tiers: [
      { n: 'Starter', fit: 'A cross-platform MVP', items: ['React Native or Flutter app for iOS and Android', 'Up to 8 core screens and onboarding', 'Sign-in and push notifications', 'One backend or API integration', 'Store submission support'] },
      { n: 'Standard', price: 28000, time: '16 to 22 weeks', fit: 'A full product app', items: ['Up to 20 screens with offline-friendly behavior', 'Payments or subscriptions where in scope', 'Admin dashboard for content and users', 'Analytics events and crash reporting', 'Device-matrix testing and beta distribution'] },
      { n: 'Premium', price: 48000, time: '22 to 30 weeks', fit: 'A flagship app with a platform behind it', items: ['Native modules where performance demands', 'Complex integrations such as maps, media or devices', 'Multi-role and multi-language support', 'Security review, scoped with you', 'Release automation and a care plan'] },
    ],
    faq: [['React Native or Flutter?', 'We recommend one based on your team, timeline and integrations, and we explain the reason in the scope.'], ['Do you handle the App Store and Google Play?', 'We prepare and support the submissions. The store accounts stay in your name.'], ['Who pays store and backend fees?', 'Store fees and hosting are third-party costs, shown separately in the scope.']],
  },

  'saas-mvp': {
    promise: 'A first release that real customers can sign up for.',
    viz: { t: 'flow', nodes: ['Customers', 'Sign-up and login', 'Core product', 'Billing', 'Release'] },
    pain: ['You need to learn from the market before the runway ends.', 'The scope keeps growing before anything ships.', 'Accounts, billing and tenancy eat the first months.'],
    story: [
      ['Choose the one job', 'We pick the single job your product does best and cut everything that is not that.'],
      ['Build the core loop', 'The one journey a customer repeats, working end to end before anything else.'],
      ['Add accounts and billing', 'Sign-up, roles, plans and payments around the loop.'],
      ['Launch to first customers', 'Analytics, support tooling and a plan for what to learn first.'],
    ],
    result: 'A live product, and the evidence to decide what to build next.',
    tiers: [
      { n: 'Starter', fit: 'A lean MVP', items: ['One core user journey, end to end', 'Sign-up, login and basic roles', 'A simple multi-customer data model', 'Billing hookup where in scope', 'Staging, analytics and handover'] },
      { n: 'Standard', price: 25000, time: '12 to 16 weeks', fit: 'A multi-customer product', items: ['Organizations with multi-tenant architecture', 'Subscription plans and usage limits', 'Admin console for support and operations', 'Onboarding flow and email notifications', 'Automated tests and continuous deployment'] },
      { n: 'Premium', price: 42000, time: '16 to 24 weeks', fit: 'A scalable platform release', items: ['Public API and webhooks', 'Advanced roles, audit logs and SSO, scoped', 'AI features integrated with guardrails', 'Monitoring and performance testing', 'Roadmap workshop and a care plan'] },
    ],
    faq: [['Can you build only the MVP first?', 'Yes. That is what Starter is for. We prove one workflow first, then extend it.'], ['Who owns the IP?', 'You do. Ownership and access are set out in the agreement and handed over in writing.'], ['Can you add AI features later?', 'Yes. We shape the data model so AI can be added where it pays off, behind guardrails.']],
  },

  'ux-ui-brand': {
    promise: 'Design systems and identity that make every screen feel like one company.',
    viz: { t: 'design' },
    pain: ['Every page looks like a different designer made it.', 'Developers guess spacing, color and states.', 'Your brand lives in a PDF nobody opens.'],
    story: [
      ['Audit and discover', 'We review what exists, talk to the people who use it and write down what must change.'],
      ['Explore directions', 'Color, type and tone, tested on real screens instead of mood boards.'],
      ['Build the system', 'Tokens, components and states, so every screen is assembled from the same parts.'],
      ['Hand over to design and code', 'Design files and documentation your designers and developers both use.'],
    ],
    result: 'A visual language your whole team can build with.',
    tiers: [
      { n: 'Starter', fit: 'A focused identity or UX sprint', items: ['Stakeholder session and a short UX audit', 'Visual direction: color, type and tone', 'Key page or screen templates', 'One round of revisions', 'A basic style guide'] },
      { n: 'Standard', price: 4500, time: '4 to 6 weeks', fit: 'A product-ready design system', items: ['User flows and research summary', 'Design system with tokens, components and states', 'Up to 10 key screens', 'Interactive prototype', 'Two revision rounds'] },
      { n: 'Premium', price: 8500, time: '6 to 10 weeks', fit: 'A complete digital identity', items: ['Identity and guidelines across touchpoints', 'Multi-product system with documentation', 'Up to 25 screens with responsive variants', 'A usability testing round with findings', 'Developer handoff and a design-to-code review'] },
    ],
    faq: [['Can you work from our current logo?', 'Yes. We build the system around your existing identity, or extend it where it needs to grow.'], ['Do the designs become real code?', 'They can. Pair this with a website or application and the system carries straight into the build.'], ['How many revisions are included?', 'The tier lists them: one for Starter, two for Standard. More rounds are quoted openly before they begin.']],
  },

  'ai-native-web': {
    promise: 'A website that answers visitors, asks the right questions and hands warm leads to your team.',
    viz: { t: 'chat', browser: true, lines: [['me', 'Do you work with clinics?'], ['ai', 'Yes. Here are two projects, and I can book a call.'], ['me', 'Please book Thursday.'], ['ok', 'Booked. A person will follow up.']] },
    pain: ['Visitors leave with their question unanswered.', 'Forms ask for everything and convert few.', 'Your team answers the same five questions every day.'],
    story: [
      ['Approve the knowledge', 'You approve the answers and sources. The site says only what you have approved.'],
      ['Design the guided journey', 'Questions and paths shaped around what visitors actually want to know.'],
      ['Qualify and capture', 'The assistant asks the few questions that matter and records the answers.'],
      ['Hand over to a person', 'Alerts, summaries and a clean path to your team, with a human always one click away.'],
    ],
    result: 'A site that works the night shift.',
    tiers: [
      { n: 'Starter', fit: 'A site with a grounded assistant', items: ['Grounded assistant on up to 20 FAQ topics', 'Lead capture with email alerts', 'Human handover', 'Basic analytics events', 'Content approval workflow'] },
      { n: 'Standard', price: 7500, time: '7 to 10 weeks', fit: 'A guided site that qualifies', items: ['Up to 10 pages with guided journeys', 'Assistant grounded in your documents, with citations', 'CRM write-back for one object', 'Booking or calendar integration', 'A dashboard to review conversations'] },
      { n: 'Premium', price: 13000, time: '10 to 14 weeks', fit: 'A multi-journey experience', items: ['Journeys by visitor type', 'Multilingual assistant, scoped', 'Advanced routing and scoring rules', 'Analytics dashboard', 'A test set of awkward questions before launch'] },
    ],
    faq: [wrong, ['Can it book meetings?', 'Yes, in Standard and above through your calendar tool. In Starter it captures the lead and alerts your team.'], fees],
  },

  'conversational-voice-ai': {
    promise: 'Assistants that answer on chat and voice, in your tone, from information you approve.',
    viz: { t: 'chat', voice: true, lines: [['me', 'Is the office open on Saturday?'], ['ai', 'Yes, by appointment. Shall I book one?'], ['me', 'Ten thirty works.'], ['ok', 'Booked. A confirmation is on its way.']] },
    pain: ['Calls and chats arrive when nobody is free.', 'Customers wait for answers that already exist in your FAQ.', 'Handoffs between people lose the context.'],
    story: [
      ['Approve answers and rules', 'You choose what the assistant may say and when it must hand over.'],
      ['Build the channels', 'Website chat first. Voice and messaging when the scope calls for them.'],
      ['Test awkward cases', 'We try the questions that go wrong before any customer does.'],
      ['Launch with a human behind it', 'Every conversation can reach a person, with a summary attached.'],
    ],
    result: 'Every inquiry gets an answer and a clean handoff.',
    tiers: [
      { n: 'Starter', fit: 'A text-based website assistant', items: ['Website chat widget on one domain', 'Up to 15 FAQ intents', 'Lead form with email alerts', 'Basic handover', 'One revision'], note: 'This is the AI Lead Assistant. Voice and telephony are scoped separately.' },
      { n: 'Standard', price: 2400, fit: 'A multichannel assistant', items: ['Website chat plus WhatsApp or email', 'Up to 40 FAQ intents with approved answers', 'CRM write-back for one object', 'Qualification rules and routing', 'Conversation review and tuning'] },
      { n: 'Premium', price: 6500, fit: 'A voice agent on your number', items: ['Inbound voice agent, with telephony fees separate', 'Scripts, tone and escalation rules', 'Calendar booking and CRM summaries', 'Consent and recording settings for your jurisdiction', 'A pilot on real calls, then tuning'], note: 'Voice is scoped separately. For real estate, see the AI Real Estate Lead Concierge.' },
    ],
    faq: [['Is voice included in the $690 package?', 'No. The $690 package is a text-based website assistant. Voice and telephony are scoped separately.'], wrong, ['Do you have a real estate version?', 'Yes. The AI Real Estate Lead Concierge is a managed voice and website product for brokerages.']],
  },

  'business-process-automation': {
    promise: 'Workflows that link your CRM, inbox, documents and reports, so nobody retypes anything.',
    viz: { t: 'flow', nodes: ['Trigger', 'Rules', 'Actions', 'Your systems', 'Alert on error'] },
    pain: ['People copy and paste between the CRM, inbox and spreadsheets.', 'Steps get forgotten when the team is busy.', 'Nobody knows where a request is stuck.'],
    story: [
      ['Map the manual steps', 'We watch the work happen and write down every step, owner and exception.'],
      ['Define rules and exceptions', 'What triggers it, what decides it, what a person must approve.'],
      ['Build and test the workflow', 'Acceptance tests on realistic and awkward cases, with error handling built in.'],
      ['Alert and hand over', 'If something fails you hear about it straight away, and the team has an operating guide.'],
    ],
    result: 'The repeat work runs itself, and exceptions come to a person.',
    tiers: [
      { n: 'Starter', fit: 'One dependable workflow', items: ['One trigger-to-action workflow', 'Up to two supported apps', 'Error handling and alerts', 'Acceptance tests', 'Operating guide'] },
      { n: 'Standard', price: 3200, fit: 'A connected set of workflows', items: ['Up to 3 workflows across up to 4 apps', 'Approval steps with human sign-off', 'A reporting digest by email or dashboard', 'Retry logic and error monitoring', 'Training session for your team'] },
      { n: 'Premium', price: 6900, fit: 'An operations backbone', items: ['Up to 8 workflows with branching logic', 'Custom connectors through APIs, feasibility confirmed', 'Role-based approvals and an audit log', 'Data cleanup for connected systems, scoped', 'An Optimize or Operate care plan option'] },
    ],
    faq: [['Which apps can it connect?', 'Common business apps through their APIs. Starter covers two supported apps. We confirm each connector before pricing it.'], ['What if a step fails?', 'Error handling and alerts are included, so you hear about a failure instead of discovering it days later.'], ['Can it handle sensitive data?', 'Not in the starting package. Regulated or sensitive data needs a written privacy review, priced separately.']],
  },

  'knowledge-rag': {
    promise: 'Cited answers over your approved documents, so people stop searching and start deciding.',
    viz: { t: 'docs', rag: true },
    pain: ['The answer is somewhere in 100 PDFs nobody can search.', 'New staff ask the same questions every week.', 'People will not trust an answer they cannot check.'],
    story: [
      ['Gather approved documents', 'You choose what the assistant may read. Nothing else goes in.'],
      ['Index and organize', 'Documents are split, indexed and tagged so the right passage is found.'],
      ['Answer with citations', 'Every answer links to the exact source, and says so when it does not know.'],
      ['Review and improve', 'Wrong or missing answers go to a review queue, and the knowledge base improves.'],
    ],
    result: 'Answers your team can verify in one click.',
    tiers: [
      { n: 'Starter', fit: 'One assistant over core documents', items: ['One assistant', 'Up to 100 standard documents', 'Cited answers with source links', 'Basic admin', 'Two review cycles'] },
      { n: 'Standard', price: 4500, fit: 'A team knowledge base', items: ['Up to 500 documents across sources', 'Permissions by folder or source', 'Admin console to add, retire and review content', 'An evaluation set with agreed acceptance criteria', 'A feedback loop for wrong or missing answers'] },
      { n: 'Premium', price: 9500, fit: 'A company-wide knowledge system', items: ['Large collections with scheduled sync', 'SSO and granular permissions, scoped', 'Separate assistants for different teams', 'Scanned archive remediation, scoped', 'Evaluation reports and monthly tuning'] },
    ],
    faq: [wrong, ['Does it show where an answer comes from?', 'Yes. Answers link to the source document and passage so your people can check them.'], ['What about confidential documents?', 'Sensitive material only after privacy controls are agreed in writing. We start on synthetic or sanitized samples.']],
  },

  'document-intelligence': {
    promise: 'Extraction, review queues and audit trails for the paperwork your team types in by hand.',
    viz: { t: 'docs' },
    pain: ['Staff retype data from paperwork all day.', 'Errors slip through and surface weeks later.', 'You cannot tell whether automation will work on your documents.'],
    story: [
      ['Define what to extract', 'We agree the fields, the document types and what a correct answer looks like.'],
      ['Extract and validate', 'Fields are read, checked against rules such as totals and dates, and scored.'],
      ['Review exceptions', 'Anything doubtful goes to a person with the problem highlighted.'],
      ['Export with an audit trail', 'Approved data flows to your system, with a record of every change.'],
    ],
    result: 'Less typing, and a person on every decision that matters.',
    tiers: [
      { n: 'Starter', fit: 'A pilot on your own paperwork', items: ['One extraction schema', 'Sample test dataset', 'Field extraction', 'Exception review interface', 'Benchmark report with method'], note: 'This is the Document Intelligence Pilot. No accuracy is guaranteed.' },
      { n: 'Standard', price: 7500, fit: 'A working production workflow', items: ['Up to 3 document types and schemas', 'Review queue to approve, correct or reject', 'Validation rules for totals, dates and duplicates', 'Export to your system or spreadsheet', 'An audit trail for every change'] },
      { n: 'Premium', price: 14500, fit: 'An enterprise intake pipeline', items: ['Up to 8 document types with classification', 'Integration with ERP, accounting or case systems', 'Role-based review and escalation', 'Measured accuracy on an agreed sample', 'Production security review, scoped with you'] },
    ],
    faq: [['Do you guarantee accuracy?', 'No. We agree measurable acceptance criteria and publish the method and the sample used for any figure.'], ['Can we use real documents?', 'Real client data only after controls are agreed in writing. We start with sanitized samples.'], ['Does it go straight into production?', 'No. The pilot proves extraction first. Production integration is a separate, scoped step.']],
  },

  'ai-agents': {
    promise: 'Bounded multi-step agents that do real work, with a human checkpoint where it counts.',
    viz: { t: 'agent' },
    pain: ['Complex tasks need more than a chatbot.', 'Autonomy without limits is a risk you cannot explain to a board.', 'Nobody can see what the AI did, or why.'],
    story: [
      ['Define the job and its limits', 'What the agent may do, what it may never do, and who signs off.'],
      ['Give it tools, not freedom', 'Only the specific tools and data the job needs, with permissions that follow your roles.'],
      ['Test with awkward cases', 'We try to break it with the situations that go wrong, before it touches real work.'],
      ['Run with human checkpoints', 'AI proposes, a person approves anything consequential or outbound, and every run is logged.'],
    ],
    result: 'An agent you can explain, audit and switch off.',
    tiers: [
      { n: 'Starter', fit: 'One bounded agent', items: ['One agent with up to 3 tools', 'Human approval before outbound actions', 'Run logs and replay', 'A test pack of awkward cases', 'Handover guide'] },
      { n: 'Standard', price: 12000, fit: 'A multi-step agent in daily use', items: ['Multi-step agent with up to 6 tools', 'Memory limited to approved context', 'Approval queue and role permissions', 'Evaluation harness and cost limits', 'A monitoring dashboard'] },
      { n: 'Premium', price: 22000, fit: 'Cooperating agents for one process', items: ['Several agents sharing one process', 'Guarded APIs into internal systems', 'A policy layer for allowed actions', 'Failure-mode testing before launch', 'An Operate care plan'] },
    ],
    faq: [['Will it act without asking?', 'Not for consequential or outbound actions. AI proposes and a person approves.'], ['Can you guarantee outcomes?', 'No. We agree measurable acceptance criteria instead, and test against awkward cases first.'], fees],
  },

  'custom-ai-integrations': {
    promise: 'Bespoke AI features, OCR, computer vision and prediction, wired into the systems you already run.',
    viz: { t: 'flow', nodes: ['Your application', 'Integration plan', 'Guarded AI feature', 'Permissions and logs', 'Tests and handover'] },
    pain: ['Your system works, but adding AI feels risky.', 'Nobody owns permissions, logging and cost.', 'Prototypes never make it to production.'],
    story: [
      ['Assess the system', 'We read how your application works and where an AI feature can help without risk.'],
      ['Plan the integration', 'One feature, clear inputs and outputs, and the controls around it.'],
      ['Build with guardrails', 'Role permissions, logging and cost limits are part of the feature, not an afterthought.'],
      ['Test and hand over', 'Tests on realistic cases, documentation and a handover your team can run.'],
    ],
    result: 'A guarded AI feature running inside your own product.',
    tiers: [
      { n: 'Starter', fit: 'A time-boxed integration sprint', items: ['Assessment and integration plan', 'One application integration', 'One guarded AI feature', 'Role permissions and logging', 'Tests and handover'], note: 'This is the AI Integration Sprint.' },
      { n: 'Standard', price: 9500, fit: 'Several features, measured', items: ['Up to 3 integrations or AI features', 'Custom OCR or classification where it fits', 'An evaluation set and benchmark report', 'Monitoring and cost controls', 'Documentation and training'] },
      { n: 'Premium', price: 18000, fit: 'A production AI pipeline', items: ['Computer vision or prediction pipeline', 'Model evaluation against agreed metrics', 'Batch and real-time processing', 'Deployment to your own cloud', 'A care plan'] },
    ],
    faq: [['Can you replatform our system?', 'No. This work adds guarded AI to what you run. Rebuilds are scoped as separate projects.'], fees, ['Will agents act on their own?', 'Open-ended agent actions stay out of production until they are tested against awkward cases.']],
  },
};

// Extra narrative for the five packaged solutions
export const solX = {
  'ai-lead-assistant': {
    pain: ['Visitors leave without an answer.', 'Inquiries arrive by form with half the details.', 'Out-of-hours messages sit until Monday.'],
    faq: [['Can it take payments or book appointments?', 'Not in the base package. Booking and CRM write-back are add-ons.'], ['What happens when it does not know?', 'It says so and hands the conversation to a person.'], ['What is the founding-client rate?', 'The first three clients who agree to a published case study pay $449, upfront, with a refund if the work is rejected at the demo.']],
  },
  'workflow-automation': {
    pain: ['Staff retype the same data into two systems.', 'A missed step costs a customer.', 'Errors surface days later.'],
    faq: [['How many apps can it connect?', 'Up to two supported apps in this package. Larger scopes are quoted openly.'], ['What if a step fails?', 'Error handling and alerts are included, so you hear about it at once.'], ['Can it handle sensitive data?', 'Not in this package. Regulated or sensitive data needs a separate written review.']],
  },
  'knowledge-assistant': {
    pain: ['The answer is in one of 100 PDFs nobody can search.', 'New staff ask the same questions again and again.', 'People will not trust answers they cannot check.'],
    faq: [['Does it show where answers come from?', 'Yes. Answers are cited with source links.'], ['How many documents are included?', 'Up to 100 standard documents. Larger collections are scoped separately.'], ['What about permissions?', 'SSO and granular per-document permissions are not part of this package. Ask about the larger scope.']],
  },
  'document-intelligence-pilot': {
    pain: ['Staff type data from paperwork all day.', 'Errors slip through unnoticed.', 'You cannot tell whether automation will work on your documents.'],
    faq: [['Do you guarantee accuracy?', 'No. We publish the method and the benchmark on a stated sample.'], ['Can we use real documents?', 'Real client data only after controls are agreed. We start with sanitized samples.'], ['Does it go straight into production?', 'No. The pilot proves extraction first. Production integration is a next step.']],
  },
  'ai-integration-sprint': {
    pain: ['Your system works, but AI features feel risky to add.', 'No one owns permissions and logging.', 'Prototypes never reach production.'],
    faq: [['Can you replatform our system?', 'No. The sprint adds one guarded AI feature to a system you already run.'], ['Who pays model usage?', 'Third-party subscriptions and usage are separate from the package price.'], ['Will agents act on their own?', 'Open-ended agent actions stay out of production until tested against awkward cases.']],
  },
};

// ---- Animated walkthrough for each AI package: four steps drawn from the published scope ----
solX['ai-lead-assistant'].viz = { t: 'chat', browser: true, lines: [['me', 'What are your opening hours?'], ['ai', 'We are open 9 to 5, Monday to Friday.'], ['me', 'Can someone call me back?'], ['ok', 'Details captured. A person will follow up.']] };
solX['ai-lead-assistant'].story = [
  ['A visitor asks a question', 'The widget sits on one domain and answers in plain language.'],
  ['It answers from your FAQ', 'Up to 15 FAQ intents you have approved. If it does not know, it says so.'],
  ['It captures the lead', 'Name, contact details and the reason for the inquiry, in a form you can use.'],
  ['You get an alert and hand over', 'An email alert reaches your team, and a person takes over the conversation.'],
];
solX['workflow-automation'].viz = { t: 'flow', nodes: ['Trigger', 'Rules', 'Actions', 'Your systems', 'Alert on error'] };
solX['workflow-automation'].story = [
  ['Something triggers it', 'A new form, email or record starts the workflow, so nobody has to remember.'],
  ['Rules decide what happens', 'The conditions and exceptions are written down and tested with you.'],
  ['Actions run in your apps', 'Up to two supported apps are updated, in the same way every time.'],
  ['Errors reach you at once', 'Failures are handled and alerted, and an operating guide explains the rest.'],
];
solX['knowledge-assistant'].viz = { t: 'docs', rag: true };
solX['knowledge-assistant'].story = [
  ['You approve the documents', 'Up to 100 standard documents. Nothing outside them is used.'],
  ['They are indexed', 'Documents are split and tagged so the right passage can be found.'],
  ['Questions get cited answers', 'Each answer links to the passage it came from, so people can check it.'],
  ['You review and refine', 'Two review cycles tighten the answers before handover.'],
];
solX['document-intelligence-pilot'].viz = { t: 'docs', title: 'Sample document', rows: ['Name', 'Date', 'Amount', 'Total'] };
solX['document-intelligence-pilot'].story = [
  ['Define one extraction schema', 'We agree the fields to pull and what a correct answer looks like.'],
  ['Fields are extracted', 'The pilot reads a sample test dataset and pulls the agreed fields.'],
  ['Exceptions go to a reviewer', 'Anything that fails a check lands in a review interface for a person.'],
  ['You get the benchmark report', 'The method and the result on the sample, so you can judge fit before scaling.'],
];
solX['ai-integration-sprint'].viz = { t: 'flow', nodes: ['Existing tool', 'Plan', 'Integration', 'Guarded AI feature', 'Tests and handover'] };
solX['ai-integration-sprint'].story = [
  ['Assess the system you run', 'We read how the application works and where one AI feature can help.'],
  ['Plan the integration', 'One feature, clear inputs and outputs, and the controls around it.'],
  ['Build with guardrails', 'Role permissions and logging are built in, not bolted on.'],
  ['Test and hand over', 'Tests, documentation and a handover so your team can run it.'],
];
