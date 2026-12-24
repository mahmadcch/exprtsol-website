// Single authoritative source for business data. Edit here, then run `node build.mjs`.
// Sources: exprtsol.com (live site, read 2026-11-22) and the Real Estate AI Lead Concierge brochure.
// Nothing here is invented. Where something is not approved it stays out of the page.

export const site = {
  name: 'eXPRTSOL',
  url: 'https://exprtsol.com',
  email: 'info@exprtsol.com',
  usPhone: '+1 (469) 546-5508',
  usTel: '+14695465508',
  pkPhone: '+92 (306) 099-9927',
  pkTel: '+923060999927',
  myPhone: '+60 11-3771 3675',
  myTel: '+601137713675',
  wa: 'https://wa.me/923060999927',
  book: 'https://calendly.com/mahmadazeem87/exprtsol',
  // Public profiles for the Organization schema (sameAs). The owner adds the exact LinkedIn profile and company-page URLs here; empty means no sameAs is emitted.
  sameAs: [],
  // Google Search Console verification token (the content value of the google-site-verification meta tag). Empty means no tag is emitted.
  gscToken: '',
  founder: 'M Ahmad Azeem',
  // Optional, filled by the owner. When both are set, About shows a note with a real photo; when empty, nothing is rendered.
  founderNote: 'I started eXPRTSOL because AI projects go wrong when nobody says plainly what will be built, what it costs and what the AI is allowed to do on its own. So we write the scope first, publish our prices, and keep a person approving anything consequential. I’m the one you’ll speak to on your first call, and if we’re not the right fit, I’ll tell you.',
  founderPhoto: 'assets/ahmad.jpg', // 640x640 real photo supplied by the founder
};

export const money = (n) => '$' + n.toLocaleString('en-US');

// Proof strip (live-site trust stats)
export const stats = [
  { n: 15, suffix: '+', label: 'projects shipped' },
  { n: 5, suffix: '', label: 'business days, fastest delivery (AI Lead Assistant)' },
  { n: 5, suffix: '', label: 'approval gates in every project' },
  { n: 12, suffix: '', label: 'service categories' },
  { n: 100, suffix: '%', label: 'of code, documentation and access stays with you' },
];

// ---------- Flagship product (source: Real Estate AI Lead Concierge brochure) ----------
export const plans = [
  {
    id: 'pilot', name: '14-Day Pilot', price: 950, unit: 'one-time', minutes: 250,
    fit: 'Brokerages that want to hear it on real inbound calls first',
    features: ['250 voice minutes', 'Includes a $300 upgrade credit'],
    cta: 'Start the 14-Day Pilot', compare: 'Pilot',
    capabilities: '250 voice minutes with a $300 upgrade credit', reporting: 'Ask the team',
  },
  {
    id: 'starter', name: 'Lead Concierge Starter', price: 895, unit: '/month', minutes: 1000,
    fit: 'Single-office brokerages and small teams',
    features: ['1,000 connected voice minutes', 'Voice and website agents', 'One CRM or calendar connection', 'Monthly reporting'],
    cta: 'Discuss My Brokerage', compare: 'Starter',
    capabilities: 'Voice and website agents, one CRM or calendar connection', reporting: 'Monthly reporting',
  },
  {
    id: 'growth', name: 'Brokerage Growth', price: 1695, unit: '/month', minutes: 2500, featured: true,
    fit: 'Multi-agent brokerages with buyer and seller flows',
    features: ['2,500 connected voice minutes', 'Buyer and seller workflows', 'Lead routing and CRM automation', 'Monthly strategy and optimization'],
    cta: 'Discuss My Brokerage', compare: 'Growth',
    capabilities: 'Buyer and seller workflows, lead routing and CRM automation', reporting: 'Monthly strategy and optimization',
  },
  {
    id: 'enterprise', name: 'Enterprise Multi-Office', price: 5995, unit: '/month', minutes: 10000,
    fit: 'Multi-office brokerages',
    features: ['10,000 connected voice minutes', 'Up to five AI workflows', 'Custom reporting', 'Dedicated onboarding and review'],
    cta: 'Discuss My Brokerage', compare: 'Enterprise',
    capabilities: 'Up to five AI workflows, dedicated onboarding and review', reporting: 'Custom reporting',
  },
];

export const terms = [
  'Setup fees are paid before implementation.',
  'Monthly service is billed in advance.',
  'Included usage resets monthly. Unused minutes do not roll over.',
  'Premium models, voices, international calling and other specified external usage can incur additional charges.',
  'Customers are responsible for applicable calling consent and compliance.',
];

export const workflow = [
  { k: 'Answer', t: 'Every call and website visit gets a response.', body: 'The voice agent picks up inbound calls and the website agent greets visitors, in your brokerage’s voice, at any hour.', why: 'A prospect who reaches a person-like answer stays in the conversation instead of moving to the next listing.', ex: ['Thanks for calling Harbor & Pine Realty.', 'Are you looking to buy, sell, or book a viewing?'] },
  { k: 'Qualify', t: 'Intent, location, budget and timing, captured.', body: 'Buyer and seller questions follow your qualification rules. Answers about listings come from information you approved.', why: 'Agents start from a structured picture instead of a blank voicemail.', ex: ['Intent: Buyer', 'Area: Riverside', 'Budget: up to $650K', 'Timing: this summer'] },
  { k: 'Schedule', t: 'Viewings and consultations land on a real calendar.', body: 'The agent offers open slots from your connected calendar and confirms the booking with the caller.', why: 'The next step is booked while interest is high.', ex: ['Saturday, 10:30 AM', 'Buyer consultation', 'Confirmed with caller'] },
  { k: 'Route', t: 'The right person gets the lead.', body: 'Routing rules send each inquiry to the right agent or team, with a path to a human when the situation calls for one.', why: 'Leads reach the person best placed to follow up, without a manual triage step.', ex: ['Buyer team', 'Assigned: J. Morgan', 'Human handoff ready'] },
  { k: 'Record', t: 'A structured summary in your CRM.', body: 'Each conversation becomes a lead record with a summary. Recordings are kept only where enabled, consented to and lawful.', why: 'Nothing lives in someone’s memory or on a sticky note.', ex: ['Lead record created', 'Summary attached', 'Source: voice'] },
];

// ---------- Product registry (Draft and Coming Soon are never rendered) ----------
export const products = [
  {
    id: 'ai-real-estate-concierge', slug: 'ai-real-estate-concierge', status: 'Available',
    name: 'AI Real Estate Lead Concierge', category: 'AI Reception and Call Automation',
    short: 'Managed AI voice and website agents that answer, qualify, schedule, route and record real estate inquiries.',
    features: ['24/7 voice agent', 'Website agent', 'Calendar booking', 'Smart routing', 'CRM summaries', 'Human handoff'],
    industries: ['Real Estate'], pricing: 'From $950 pilot, then $895 to $5,995 per month',
    href: '#concierge', cta: 'See the concierge',
  },
];

// ---------- Services (12 categories, live-site prices and timelines) ----------
export const services = [
  { id: 'premium-websites', group: 'A', name: 'Premium Websites', from: 2900, time: '3 to 5 weeks', icon: 'globe', blurb: 'Brand, corporate and campaign sites.' },
  { id: 'web-applications', group: 'A', name: 'Web Applications', from: 8500, time: '6 to 10 weeks', icon: 'layers', blurb: 'Portals, dashboards, internal tools and headless commerce.' },
  { id: 'mobile-applications', group: 'A', name: 'Mobile Applications', from: 16000, time: '10 to 16 weeks', icon: 'phone', blurb: 'iOS, Android, React Native and Flutter.' },
  { id: 'saas-mvp', group: 'A', name: 'SaaS and MVP Engineering', from: 14000, time: '8 to 12 weeks', icon: 'cube', blurb: 'Lean, multi-customer product releases.' },
  { id: 'ux-ui-brand', group: 'A', name: 'UX, UI and Brand Systems', from: 2200, time: '2 to 4 weeks', icon: 'spark', blurb: 'Discovery, design systems and digital identity.' },
  { id: 'ai-native-web', group: 'A', name: 'AI-Native Web Experiences', from: 3900, time: '4 to 7 weeks', icon: 'bot', blurb: 'Guided websites that answer and qualify visitors.' },
  { id: 'conversational-voice-ai', group: 'B', name: 'Conversational and Voice AI', from: 690, time: '5 to 7 business days', pkg: 'ai-lead-assistant', entry: 'Text-based entry package: AI Lead Assistant. Voice and telephony are scoped separately.', icon: 'phone', blurb: 'Grounded assistants across channels.' },
  { id: 'business-process-automation', group: 'B', name: 'Business Process Automation', from: 1290, time: '7 to 10 business days', pkg: 'workflow-automation', icon: 'route', blurb: 'Workflows linking CRM, inbox, documents and reporting.' },
  { id: 'knowledge-rag', group: 'B', name: 'Knowledge and RAG Systems', from: 1990, time: '10 to 15 business days', pkg: 'knowledge-assistant', icon: 'db', blurb: 'Cited answers over approved documents.' },
  { id: 'document-intelligence', group: 'B', name: 'Document Intelligence', from: 3490, time: '3 to 4 weeks', pkg: 'document-intelligence-pilot', icon: 'doc', blurb: 'Extraction, review queues and audit trails.' },
  { id: 'ai-agents', group: 'B', name: 'AI Agents and Autonomous Systems', from: 6500, icon: 'bot', blurb: 'Bounded multi-step agents with human checkpoints.' },
  { id: 'custom-ai-integrations', group: 'B', name: 'Custom AI and Integrations', from: 4990, time: '3 to 6 weeks', pkg: 'ai-integration-sprint', icon: 'code', blurb: 'Bespoke AI features, OCR, computer vision and prediction.' },
];

export const groups = {
  A: { title: 'Software, product and digital experience', note: 'Websites, applications and the design systems behind them.' },
  B: { title: 'AI, data and automation', note: 'Agents, knowledge systems and workflows that take work off your team.' },
};

// ---------- Five packaged AI solutions (live-site scope) ----------
export const solutions = [
  { id: 'ai-lead-assistant', name: 'AI Lead Assistant', price: 690, prefix: '', unit: 'one-time setup', delivery: '5 to 7 business days', icon: 'bot',
    summary: 'Entry-level website inquiry automation.',
    body: 'A website assistant that answers common questions, captures lead details, emails you an alert and hands the conversation to a person. Optional managed care is available.',
    included: ['Website chat widget (one domain)', 'Up to 15 FAQ intents', 'Lead form with email alerts', 'Basic handover', 'One revision'],
    excluded: ['CRM write-back (add-on)', 'WhatsApp, multichannel or voice', 'Multilingual copy or training', 'Custom interface design', 'Model and API usage fees', 'More than one domain'],
    note: 'Founding-client rate: $449 for the first three clients who agree to a published case study. Paid upfront, with a refund if rejected at the demo.',
    flow: ['Visitor question', 'FAQ answer', 'Lead captured', 'Email alert', 'Human handover'] },
  { id: 'workflow-automation', name: 'Workflow Automation', price: 1290, prefix: '', unit: 'launch scope', delivery: '7 to 10 business days', icon: 'route',
    summary: 'Connect the steps your team repeats every day.',
    body: 'One dependable workflow from trigger to action, with errors handled and alerts sent.',
    included: ['One trigger-to-action workflow', 'Up to two supported apps', 'Error handling and alerts', 'Acceptance tests', 'Operating guide'],
    excluded: ['Custom ERP or legacy connectors', 'Data cleansing or migration', 'Bespoke authentication', 'Unbounded branching', '24/7 operational SLA', 'Regulated or sensitive data'],
    flow: ['Trigger', 'Rules', 'Actions', 'Your systems', 'Alert on error'] },
  { id: 'knowledge-assistant', name: 'Knowledge Assistant', price: 1990, prefix: '', unit: 'pro scope', delivery: '10 to 15 business days', icon: 'db',
    summary: 'Cited answers from your approved documents.',
    body: 'An assistant grounded in your own material that links each answer to its source.',
    included: ['One assistant', 'Up to 100 standard documents', 'Cited answers with source links', 'Basic admin', 'Two review cycles'],
    excluded: ['SSO', 'Granular per-document permissions', 'Scanned archive remediation', 'Advanced evaluation or fine-tuning', 'Uncapped usage', 'Sensitive data during setup'],
    flow: ['Documents', 'Index', 'Question', 'Cited answer', 'Source link'] },
  { id: 'document-intelligence-pilot', name: 'Document Intelligence Pilot', price: 3490, prefix: 'From ', unit: 'pilot scope', delivery: '3 to 4 weeks', icon: 'doc',
    summary: 'Prove extraction on your own paperwork.',
    body: 'A focused pilot with an extraction schema, a test dataset and a review interface for exceptions.',
    included: ['One extraction schema', 'Sample test dataset', 'Field extraction', 'Exception review interface', 'Benchmark report with method'],
    excluded: ['Guaranteed accuracy', 'Immediate production integration', 'Unrestricted document types', 'Production security review (priced separately)', 'Real client data before controls are agreed'],
    flow: ['Upload', 'Classify', 'Extract', 'Human review', 'Export'] },
  { id: 'ai-integration-sprint', name: 'AI Integration Sprint', price: 4990, prefix: 'From ', unit: 'sprint scope', delivery: '3 to 6 weeks', icon: 'code',
    summary: 'Add a guarded AI feature to a system you already run.',
    body: 'A time-boxed build that connects one application to one guarded AI feature, with permissions, logging and tests.',
    included: ['Assessment and integration plan', 'One application integration', 'One guarded AI feature', 'Role permissions and logging', 'Tests and handover'],
    excluded: ['Unlimited applications', 'Replatforming or rebuilds', 'Third-party subscriptions and usage', 'Open-ended agent actions in production'],
    flow: ['Existing tool', 'Plan', 'Integration', 'Guarded AI feature', 'Tests and handover'] },
];

// ---------- Eight industries (guardrails from the live site) ----------
export const industries = [
  { id: 'real-estate', name: 'Real Estate', flagship: true,
    head: 'Answer every inquiry before it goes elsewhere.',
    challenges: ['Calls arriving after hours and on weekends', 'Buyer and seller inquiries mixed in one inbox', 'Slow handoff from first contact to an agent'],
    workflows: ['Answer and qualify inbound calls', 'Book viewings and consultations', 'Route to the right agent with a CRM summary'],
    solutions: ['AI Real Estate Lead Concierge', 'AI Lead Assistant'], services: ['Premium Websites', 'Custom AI and Integrations'],
    caveat: 'No legal, valuation or financial advice. An agent confirms every viewing and offer.' },
  { id: 'financial-services', name: 'Financial Services',
    head: 'Faster intake and cleaner documents, with people making the decisions.',
    challenges: ['Document-heavy onboarding', 'Repeated client questions', 'Manual reconciliation between systems'],
    workflows: ['Document intake and extraction', 'Policy and product Q&A for staff', 'Case routing with review steps'],
    solutions: ['Document Intelligence Pilot', 'Knowledge Assistant'], services: ['Document Intelligence', 'Business Process Automation'],
    caveat: 'No financial advice. A person approves every consequential decision, and no accuracy figure is published until it is measured on a stated sample.' },
  { id: 'healthcare', name: 'Healthcare and Clinics',
    head: 'Less front-desk repetition, with clinical judgment left to clinicians.',
    challenges: ['Appointment and inquiry volume', 'Intake forms and paperwork', 'Information scattered across tools'],
    workflows: ['Appointment request handling', 'Intake summarization for staff review', 'FAQ assistance from approved content'],
    solutions: ['AI Lead Assistant', 'Workflow Automation'], services: ['Conversational and Voice AI', 'Business Process Automation'],
    caveat: 'No diagnosis, treatment or medical advice. No patient health information in starter packages. Regulated data only after a written privacy review, priced separately. No healthcare compliance certifications are claimed.' },
  { id: 'education', name: 'Education',
    head: 'Help students and staff find answers without waiting in a queue.',
    challenges: ['Repeated admissions and course questions', 'Scattered policy documents', 'Manual enrollment follow-up'],
    workflows: ['Admissions and program Q&A', 'Policy search for staff', 'Inquiry capture and routing'],
    solutions: ['Knowledge Assistant', 'AI Lead Assistant'], services: ['Knowledge and RAG Systems', 'Web Applications'],
    caveat: 'No automated decisions on admissions, grades or welfare. Student data only after a written privacy review.' },
  { id: 'retail-ecommerce', name: 'Retail and E-commerce',
    head: 'Support, sourcing and operations that keep up with orders.',
    challenges: ['Support volume during peaks', 'Product information spread across systems', 'Manual order and inventory updates'],
    workflows: ['Pre-sale product questions', 'Order status and support triage', 'Catalog and data synchronization'],
    solutions: ['Workflow Automation', 'Knowledge Assistant'], services: ['Business Process Automation', 'Premium Websites'],
    caveat: 'Refunds, discounts and complaints stay with a person. Answers come from approved policy copy only.' },
  { id: 'professional-services', name: 'Professional Services',
    head: 'Turn inquiries and documents into organized work faster.',
    challenges: ['Slow response to new inquiries', 'Knowledge locked in past projects', 'Time lost to proposals and admin'],
    workflows: ['Inquiry intake and scheduling', 'Internal knowledge search', 'Document drafting support with review'],
    solutions: ['AI Lead Assistant', 'Knowledge Assistant'], services: ['Knowledge and RAG Systems', 'AI Agents and Autonomous Systems'],
    caveat: 'No legal, tax or accounting advice is generated for clients. Confidential material only after agreed controls.' },
  { id: 'public-sector', name: 'Public Sector',
    head: 'Clearer access to information and steadier back-office workflows.',
    challenges: ['High volumes of public inquiries', 'Paper and PDF-based processes', 'Strict approval requirements'],
    workflows: ['Citizen inquiry assistance from approved content', 'Document processing with review steps', 'Tender and portal workflows'],
    solutions: ['Document Intelligence Pilot', 'Knowledge Assistant'], services: ['Web Applications', 'Document Intelligence'],
    caveat: 'No automated eligibility or enforcement decisions. Production security review is priced separately.' },
  { id: 'saas-startups', name: 'SaaS and Startups',
    head: 'Ship the first version, then add intelligence where it pays off.',
    challenges: ['Limited runway and a moving scope', 'Need for AI features without a research team', 'Support and onboarding load'],
    workflows: ['MVP build and launch', 'AI feature integration', 'In-product assistants'],
    solutions: ['AI Integration Sprint', 'Workflow Automation'], services: ['SaaS and MVP Engineering', 'Custom AI and Integrations'],
    caveat: 'Open-ended agent actions stay out of production until tested against awkward cases.' },
];

// ---------- Portfolio (live-site details; metrics are as reported by teams and clients) ----------
export const projects = [
  { name: 'MDVoice', tag: 'Healthcare', line: 'Voice-to-SOAP notes for Canadian clinicians.', facts: ['Documentation time down by up to 70%', 'Transcription accuracy up about 30%', 'HIPAA-aligned data handling'] },
  { name: 'Remotoco', tag: 'Hiring', line: 'A European job platform.', facts: ['5,000+ users', 'Matching quality up about 30%', 'Time to hire down about 20%', 'GDPR-conscious data handling'] },
  { name: 'Islam and AI', tag: 'Knowledge', line: 'A source-grounded chatbot over 10,000+ documents.', facts: ['95%+ answer accuracy, as reported', 'About 500 daily users'] },
  { name: 'Gluon', tag: 'Marketing automation', line: 'An AI email assistant linked to HubSpot.', facts: ['Live with real users', 'Marketers can edit all outputs'] },
  { name: 'Careerify', tag: 'Hiring', line: 'A reverse-recruiter platform.', facts: ['MVP in 3 weeks'] },
  { name: 'My Projectz Tender Portal', tag: 'Public sector', line: 'Pulls UK government healthcare tenders and runs them through a decision system.', facts: [] },
  { name: 'Albis by Genie AI', tag: 'AI product', line: 'A personal-assistant MVP with a 3D avatar, speech and multilingual replies.', facts: [] },
  { name: 'Fleet Safety Dash Cams', tag: 'Computer vision', line: 'Vision and motion models for unsafe-driving alerts.', facts: [] },
  { name: 'Vehicle Detection', tag: 'Computer vision', line: 'OCR for speed, direction, type and plate for a local business.', facts: [] },
  { name: 'AI Therapy Chatbot', tag: 'Conversational AI', line: 'Memory-indexed conversations for a US therapist.', facts: [] },
  { name: 'SafeTaper', tag: 'Care and support', line: 'Ongoing technical care for a physician-supervised programme website.', facts: [] },
  { name: 'COVID-19 Research Search', tag: 'Search', line: 'Indexing and ranking over large medical paper collections.', facts: [] },
  // Added 2026-12-24. Lines restate only what the project name says; the owner adds real detail, facts and tags before anything more is claimed.
  { name: 'Polymer Labs Collaboration', tag: 'Collaboration', line: 'A collaboration with Polymer Labs.', facts: [] },
  { name: 'YouTube ETL Pipeline', tag: 'Data engineering', line: 'An ETL pipeline for YouTube data.', facts: [] },
  { name: 'Blockchain Consensus Algorithms', tag: 'Blockchain', line: 'Work on blockchain consensus algorithms.', facts: [] },
  { name: 'Custom OCR CRNN Model', tag: 'Computer vision', line: 'A custom OCR model built on a CRNN architecture.', facts: [] },
  // Hidden from the site until the owner supplies a one-line description (draft: true is skipped by every renderer).
  { name: 'MapVue', tag: 'Project', line: '', facts: [], draft: true },
  { name: 'Liaisons', tag: 'Project', line: '', facts: [], draft: true },
  { name: 'Ed of All Trades', tag: 'Project', line: '', facts: [], draft: true },
];

// ---------- Delivery process (deliverables and gates from the live site) ----------
export const process = [
  { k: 'Discover', purpose: 'Map the workflow.', inputs: 'Time with the people who do the work and examples of how it runs today.', out: 'One-page discovery memo.', gate: 'You confirm the problem is understood.', next: 'We write the scope.' },
  { k: 'Define', purpose: 'Write scope, architecture, guardrails and third-party costs.', inputs: 'Priorities, must-have behavior and the systems we need to connect.', out: 'Signed scope with acceptance criteria.', gate: 'Written scope approval before work starts.', next: 'Build begins against the approved scope.' },
  { k: 'Build', purpose: 'Work in short cycles with weekly live demos.', inputs: 'Feedback on each demo and the access we agreed.', out: 'Working software on staging that grows each week.', gate: 'Demo walkthrough on staging.', next: 'The build moves into validation.' },
  { k: 'Validate', purpose: 'Test realistic and awkward scenarios.', inputs: 'Real-world scenarios and reviewer time.', out: 'Test report and acceptance checklist.', gate: 'You sign the checklist.', next: 'We prepare to go live.' },
  { k: 'Launch and Improve', purpose: 'Go live, train the team and hand over.', inputs: 'Launch approval and feedback after go-live.', out: 'Handover pack, operating guide and an optional care plan.', gate: 'Handover complete.', next: 'A care plan keeps the system monitored and improving.' },
];

// ---------- Care plans ----------
export const care = [
  { id: 'monitor', name: 'Monitor', price: 99 },
  { id: 'optimize', name: 'Optimize', price: 249 },
  { id: 'operate', name: 'Operate', price: 599 },
];

// ---------- Add-ons (suggested charges from the live site) ----------
export const addons = [
  { id: 'integration', name: 'Additional supported integration', min: 250, max: 600, scope: 'One standard connector, subject to feasibility' },
  { id: 'language', name: 'Second language', min: 200, max: 500, scope: 'Approved translations and testing. Excludes complex dialect voice.' },
  { id: 'crm', name: 'CRM write-back', min: 400, max: 900, scope: 'One object with guarded write permissions' },
  { id: 'interface', name: 'Custom branded interface', min: 350, max: 900, scope: 'Scoped design system extension' },
  { id: 'analytics', name: 'Analytics dashboard', min: 350, max: 1000, scope: 'Pre-agreed events and summary reports' },
  { id: 'migration', name: 'Data migration', quote: true, scope: 'Depends on volume, quality and risk' },
  { id: 'voice', name: 'Voice or telephony', quote: true, scope: 'Telephony and provider fees are separate' },
];

export const calcPackages = [
  { id: 'ai-lead-assistant', name: 'AI Lead Assistant', from: 690, exact: true },
  { id: 'workflow-automation', name: 'Workflow Automation', from: 1290, exact: true },
  { id: 'knowledge-assistant', name: 'Knowledge Assistant', from: 1990, exact: true },
  { id: 'document-intelligence-pilot', name: 'Document Intelligence Pilot', from: 3490 },
  { id: 'ai-integration-sprint', name: 'AI Integration Sprint', from: 4990 },
  { id: 'custom-project', name: 'Custom project', from: 6500 },
];

export const payment = [
  'The AI Lead Assistant is paid upfront, with a refund if it is rejected at the demo.',
  'Packages from $1,290 and larger work are paid 50/50 or by milestone.',
  'A written proposal comes before any sensitive data is shared.',
];

// ---------- Security and responsible AI (live-site statements) ----------
export const security = [
  { t: 'Human approvals', d: 'AI proposes and a person approves consequential or outbound actions.', tag: 'Designed in' },
  { t: 'Testing', d: 'Validation includes adversarial and awkward cases.', tag: 'Every project' },
  { t: 'Model and data flows', d: 'A diagram of how data moves is provided with every scope.', tag: 'Every scope' },
  { t: 'Secrets handling', d: 'Keys are kept in managed environment variables.', tag: 'Every scope' },
  { t: 'Role permissions', d: 'Least-privilege access for the people and systems involved.', tag: 'By scope' },
  { t: 'Encryption', d: 'Encrypted connections and storage.', tag: 'By scope' },
  { t: 'Logging and audit', d: 'Records of what the system did and when.', tag: 'By scope' },
  { t: 'Incident handling', d: 'A named contact and a written response path.', tag: 'By scope' },
  { t: 'Retention and subprocessors', d: 'Disclosed in writing.', tag: 'In writing' },
];

// ---------- Scripted demos (synthetic, from the live site) ----------
export const demos = [
  { id: 'enquiry', name: 'Customer enquiry', summary: 'A weekend callout is answered from the FAQ. An urgent case goes to the owner.', icon: 'bot', steps: [
    { k: 'in', who: 'Customer', t: 'Do you do callouts at the weekend?' },
    { k: 'ai', who: 'Assistant', t: 'Yes, Saturday and Sunday by arrangement. This is from our FAQ.' },
    { k: 'in', who: 'Customer', t: 'It is urgent. Water is coming through the ceiling.' },
    { k: 'flag', who: 'Escalation', t: 'Urgent case sent to the owner with the customer’s details.' }] },
  { id: 'invoice', name: 'Supplier invoice', summary: 'Fields are extracted. A mismatched total is flagged for an accounts reviewer.', icon: 'doc', steps: [
    { k: 'in', who: 'Document', t: 'Supplier invoice received and classified.' },
    { k: 'ai', who: 'Extraction', t: 'Supplier, invoice number, dates and line items extracted.' },
    { k: 'flag', who: 'Check', t: 'Stated total does not match the sum of the lines.' },
    { k: 'done', who: 'Review queue', t: 'Sent to an accounts reviewer with the mismatch highlighted.' }] },
  { id: 'policy', name: 'Staff policy question', summary: 'Answered from 42 HR documents. A country the documents do not cover goes to HR.', icon: 'db', steps: [
    { k: 'in', who: 'Employee', t: 'How many days of parental leave do I get?' },
    { k: 'ai', who: 'Assistant', t: 'Answer found in the leave policy, with a link to the section.' },
    { k: 'in', who: 'Employee', t: 'I work in a country that is not listed.' },
    { k: 'flag', who: 'Escalation', t: 'Not covered by the documents, so the question goes to HR.' }] },
  { id: 'insurance', name: 'Insurance submission', summary: 'Conflicting policy periods are flagged. A reviewer approves and exports.', icon: 'shield', steps: [
    { k: 'in', who: 'Submission', t: 'Broker submission with three documents received.' },
    { k: 'ai', who: 'Extraction', t: 'Insured details, limits and policy periods extracted.' },
    { k: 'flag', who: 'Check', t: 'Policy periods conflict between two documents.' },
    { k: 'done', who: 'Reviewer', t: 'Reviewer resolves the conflict, approves and exports.' }] },
];

// ---------- Editorial topics (outlines only, nothing published yet) ----------
export const topics = [
  { t: 'Why real estate agencies miss valuable inbound leads', i: 'Understand where inquiries are lost' },
  { t: 'How AI voice agents support real estate lead qualification', i: 'See what is automated and what is not' },
  { t: 'AI receptionist vs traditional receptionist for brokerages', i: 'Compare coverage, cost and control' },
  { t: 'A practical guide to real estate CRM automation', i: 'Plan the handoff from inquiry to record' },
  { t: 'What happens to buyer inquiries after business hours?', i: 'Map the gap between nights and callbacks' },
  { t: 'How to evaluate an AI voice agent for your business', i: 'Questions to ask before you buy' },
  { t: 'AI lead qualification: what should be automated?', i: 'Decide where people stay involved' },
  { t: 'Understanding the costs of AI voice and website assistants', i: 'Read usage-based pricing with confidence' },
];

// ---------- FAQ (live-site questions plus Concierge questions) ----------
export const faq = [
  { g: 'AI Real Estate Lead Concierge', q: 'What is the AI Real Estate Lead Concierge?', a: 'A managed AI voice and website solution for real estate. It answers buyer and seller inquiries, captures intent, qualifies opportunities, schedules appointments, and passes structured information to your connected CRM and team. It supports your agents’ responsiveness and does not replace their client relationships.' },
  { g: 'AI Real Estate Lead Concierge', q: 'How is it different from the $690 AI Lead Assistant?', a: 'The AI Lead Assistant is an entry-level, one-time website package with a limited initial scope. The Concierge is a managed, industry-specific product covering voice and web, with CRM, calendars, routing and usage-based subscription plans. The $690 setup does not include the Concierge’s managed voice and CRM capabilities.' },
  { g: 'AI Real Estate Lead Concierge', q: 'What does the 14-day pilot include, and how are voice minutes handled?', a: 'The pilot costs $950 and includes 250 voice minutes and a $300 upgrade credit. Subscriptions include 1,000 (Starter), 2,500 (Brokerage Growth) or 10,000 (Enterprise Multi-Office) connected voice minutes per month. Included usage resets monthly and unused minutes do not roll over. Premium models, voices, international calling and other specified external usage can incur additional charges.' },
  { g: 'AI Real Estate Lead Concierge', q: 'Does it verify availability, give legal advice or record calls?', a: 'No legal, valuation or financial advice, and an agent confirms every viewing and offer. It answers from information you approve. Recording is available where it is enabled, consented to and lawful, and customers are responsible for applicable calling consent and compliance.' },
  { g: 'Ownership and pricing', q: 'Do we own the code?', a: 'Yes. Ownership, access, documentation and third-party accounts are set out in the agreement, and the code, documentation and access are handed over in writing.' },
  { g: 'Ownership and pricing', q: 'Are AI and platform fees included?', a: 'Usually not. Model, hosting and messaging usage are shown separately or capped in the scope.' },
  { g: 'Ownership and pricing', q: 'How is pricing set, and when do I pay?', a: 'Prices are starting points for defined scopes. Feature depth, integrations, roles, data quality, compliance, languages and migration move the number. The AI Lead Assistant is paid upfront, with a refund if rejected at the demo. Packages from $1,290 and larger work are paid 50/50 or by milestone.' },
  { g: 'Ownership and pricing', q: 'What if the project is bigger than a package?', a: 'We use a paid discovery phase, a statement of work and milestone invoices.' },
  { g: 'Ownership and pricing', q: 'Can we start small?', a: 'Yes. We prove one workflow first, then extend it.' },
  { g: 'Safeguards', q: 'What if the AI is wrong?', a: 'Answers come from approved material, with citations, clarifying questions, review queues or handoffs to a person.' },
  { g: 'Safeguards', q: 'Can you guarantee outcomes?', a: 'No. We agree measurable acceptance criteria instead.' },
  { g: 'Safeguards', q: 'What data do you need, and what about sensitive data?', a: 'Only what the workflow needs, such as approved copy, sample documents or test accounts. Sensitive data only after privacy controls are agreed in writing, and work starts on synthetic or sanitized samples. Please do not send sensitive documents through the website form.' },
  { g: 'Safeguards', q: 'Do you hold security or compliance certifications?', a: 'We do not claim security certifications we have not been awarded. Ask us what applies to your project.' },
  { g: 'Working with us', q: 'Which time zones do you work in?', a: 'We work from Pakistan (UTC+5) and Kuala Lumpur, Malaysia (UTC+8). Overlap hours are agreed per project, with weekly demos and written updates.' },
  { g: 'Working with us', q: 'What happens after launch?', a: 'You receive an operating guide and a handover pack. Optional care plans start at $99 per month and cover monitoring, updates and improvement hours.' },
  { g: 'Working with us', q: 'Which industries do you serve?', a: 'Real estate, financial services, healthcare, education, retail, professional services, the public sector, and SaaS and startups, each with stated limits.' },
  { g: 'Evidence', q: 'Are the demos on this page real calls or live models?', a: 'No. They are scripted, synthetic walkthroughs with no personal data and no live model calls. They are not client deployments.' },
  { g: 'Evidence', q: 'Can I see your past work?', a: 'Yes. The featured work shows projects across healthcare, hiring, knowledge, computer vision and the public sector. Figures are as reported by the teams and clients involved. Client names appear only where public or permitted, and some work is under NDA.' },
];
