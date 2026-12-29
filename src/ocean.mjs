// Redesign content and renderers: home hero and sections, solution pages, how-we-work, engagements, assessment.
// Rules: only facts that are true today. Prices come from data.mjs / products.mjs, never typed here.
// No invented clients, numbers, awards, timeframes or guarantees. Examples are labelled illustrative.
import * as D from './data.mjs';
import { esc, ic, faqList } from './render.mjs';
import { products, PRICE_NOTE } from './products.mjs';

const { site, money } = D;
const usd = (n) => '$' + n.toLocaleString('en-US');
const agent = (slug) => products.find((p) => p.slug === slug);
const svc = (id) => D.services.find((s) => s.id === id);
const pkg = (id) => D.solutions.find((s) => s.id === id);

/* ---------------- shared pieces ---------------- */
const crumbs = (mid, name) => `<div class="wrap crumbs"><nav aria-label="Breadcrumb"><ol><li><a href="#top">Home</a></li>${mid.map((m) => `<li><a href="${m[1]}">${esc(m[0])}</a></li>`).join('')}<li aria-current="page">${esc(name)}</li></ol></nav></div>`;
const ul = (items, icon = 'check') => `<ul class="lp-list">${items.map((x) => `<li>${ic(icon, 'sm')}<span>${x}</span></li>`).join('')}</ul>`;
const steps = (items) => `<ol class="lp-steps">${items.map((s, i) => `<li><span class="n">${i + 1}</span><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('')}</ol>`;
const sec = (tone, id, h, inner, sub = '') => `<section class="sec tone-${tone} lp-sec o-sec" aria-labelledby="${id}"><div class="wrap"><h2 class="h-md" id="${id}">${esc(h)}</h2>${sub ? `<p class="sec-sub">${esc(sub)}</p>` : ''}${inner}</div></section>`;
const cta = (label = 'Discuss your workflow') => `<a class="btn btn-brass btn-lg" href="#contact">${esc(label)} ${ic('arrow')}</a><a class="btn btn-ghost btn-lg" href="${site.book}" target="_blank" rel="noopener">Book a call</a>`;
const closing = (line) => `<section class="sec tone-b lp-sec o-sec"><div class="wrap"><div class="o-close"><div><h2 class="h-md">${esc(line)}</h2><p class="sec-sub">You get a written scope first: what is included, what is not, what it costs and how we will both know it worked. Rough notes are fine for a first message.</p></div><div class="cta-row">${cta()}</div></div></div></section>`;
const cards = (items) => `<div class="lp-cards">${items.map((b) => `<div class="lp-card"><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join('')}</div>`;
const relList = (items) => `<ul class="rel-grid">${items.map((x) => `<li><a href="${x[0]}">${ic(x[1])}<span class="pn">${esc(x[2])}</span><span class="pp">${esc(x[3])}</span></a></li>`).join('')}</ul>`;
const illus = (title, lines) => `<figure class="o-sample" aria-label="${esc(title)}"><figcaption>Illustrative example with sample data. Not a client record.</figcaption><ul>${lines.map((l) => `<li><b>${esc(l[0])}</b><span>${esc(l[1])}</span></li>`).join('')}</ul></figure>`;
const flowline = (items, humanAt = 3) => `<ol class="o-fl">${items.map((x, i) => `<li class="${i === humanAt ? 'o-fl-h' : ''}"><span class="o-n">${i === humanAt ? ic('user', 'sm') : i + 1}</span><h3>${esc(x[0])}</h3><p>${esc(x[1])}</p></li>`).join('')}</ol>`;
const twoCol = (a, b) => `<div class="lp-two"><div><h3>${esc(a[0])}</h3>${ul(a[1])}</div><div><h3>${esc(b[0])}</h3>${ul(b[1], 'x')}</div></div>`;

/* ---------------- the workflows shown in the hero board ---------------- */
// Each: 5 steps. Step 4 is always a person deciding. Every record is sample data.
export const boardFlows = [
  { id: 'doc', tab: 'Documents', title: 'Supplier invoice to ledger', steps: [
    ['Arrives', 'Invoice lands in the shared inbox as a PDF.', 'INV-2041 · Northline Supplies · PDF, 2 pages'],
    ['Reads', 'Fields are extracted: supplier, date, lines, total.', 'Total $4,280.00 · 6 line items · due in 30 days'],
    ['Checks', 'Matched to the purchase order and your rules.', 'PO-8812 found · amount is 6% above the order'],
    ['Person decides', 'Anything outside the rules goes to an approver with the evidence.', 'Sent to Finance approver · reason and both documents attached'],
    ['Posts', 'Approved invoices are entered in your accounting system.', 'Posted · audit note: who approved, when, which rule fired'],
  ] },
  { id: 'svc', tab: 'Service requests', title: 'Customer question to resolved ticket', steps: [
    ['Arrives', 'A customer writes in on chat, email or WhatsApp.', '“Can I move my appointment to Friday?” · web chat'],
    ['Reads', 'Intent and details are pulled out of the message.', 'Intent: reschedule · customer found in CRM'],
    ['Checks', 'The answer comes only from your approved policies.', 'Policy found: changes allowed up to 24 hours before'],
    ['Person decides', 'If the policy does not cover it, a person gets the whole conversation.', 'Not needed this time · logged as handled'],
    ['Posts', 'Calendar updated, customer confirmed, record written.', 'Moved to Fri 10:30 · confirmation sent · CRM note saved'],
  ] },
  { id: 'sys', tab: 'Across systems', title: 'New client to set-up everywhere', steps: [
    ['Arrives', 'A deal is marked won in the CRM.', 'Deal closed · Harbor Dental Group'],
    ['Reads', 'Contract and intake form are read for the details that matter.', 'Plan: Annual · start date and billing contact captured'],
    ['Checks', 'Required items are checked before anything is created.', 'Missing: tax number · request drafted to the client'],
    ['Person decides', 'An account manager approves the set-up pack.', 'Awaiting approval · one click to proceed or edit'],
    ['Posts', 'Billing, project space and welcome email are created.', 'Created in 3 systems · every step recorded'],
  ] },
];

/* ---------------- HOME ---------------- */
const boardPanel = (f, k) => {
  const n = f.steps.length;
  return `<div class="o-flow" id="flow-${f.id}" ${k ? 'hidden' : ''} data-flow="${f.id}">
  <div class="o-flow-h"><strong>${esc(f.title)}</strong></div>
  <div class="o-scene" data-scene data-steps="${n}" data-interval="2600" aria-label="Animated example: ${esc(f.title)}">
    <ol class="o-track" aria-label="Workflow steps">${f.steps.map((s, i) => `<li class="${i === 3 ? 'o-human' : ''}"><button type="button" data-go="${i + 1}"><span class="o-dot" aria-hidden="true">${i === 3 ? ic('user', 'sm') : i + 1}</span><span class="o-st">${esc(s[0])}</span></button></li>`).join('')}</ol>
    <div class="o-now" aria-live="off">${f.steps.map((s, i) => `<div class="o-card" data-s="${i + 1}" data-only><p class="o-card-t">${esc(s[1])}</p><p class="o-card-r mono">${esc(s[2])}</p></div>`).join('')}</div>
    <div class="o-board-f"><span class="o-lbl">Illustrative workflow, sample data</span><button class="scn-toggle" type="button" data-toggle aria-label="Pause or play this animation"><span aria-hidden="true"></span></button></div>
    <i class="bar" data-bar aria-hidden="true"></i>
  </div></div>`;
};

const ribbons = (cls = '') => `<div class="fx-rib ${cls}" aria-hidden="true"><svg viewBox="0 0 1440 720" preserveAspectRatio="xMidYMid slice" focusable="false"><defs><linearGradient id="fxg1" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1a35a0" stop-opacity="0"/><stop offset=".45" stop-color="#3d6cff"/><stop offset=".78" stop-color="#8db0ff"/><stop offset="1" stop-color="#4fe3c1" stop-opacity=".9"/></linearGradient><linearGradient id="fxg2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#2a52dc" stop-opacity="0"/><stop offset=".55" stop-color="#4fe3c1" stop-opacity=".7"/><stop offset="1" stop-color="#f0ddb0" stop-opacity=".95"/></linearGradient></defs><g class="fx-r1"><path class="glow" d="M-60 640 C 260 560, 520 700, 800 470 S 1240 170, 1520 60" stroke="url(#fxg1)"/><path d="M-60 640 C 260 560, 520 700, 800 470 S 1240 170, 1520 60" stroke="url(#fxg1)"/></g><g class="fx-r2"><path class="glow" d="M-60 700 C 300 640, 560 560, 860 520 S 1260 300, 1520 220" stroke="url(#fxg2)"/><path d="M-60 700 C 300 640, 560 560, 860 520 S 1260 300, 1520 220" stroke="url(#fxg2)"/></g><g class="fx-r3"><path d="M-60 600 C 240 640, 600 420, 900 420 S 1300 120, 1520 140" stroke="url(#fxg1)"/></g></svg></div>`;

export const homeHero = () => `<section class="hero dark o-hero" aria-labelledby="hero-h">
  <div class="hero-bg" aria-hidden="true"><i class="scan"></i></div>${ribbons()}
  <div class="wrap o-hero-grid">
    <div class="o-hero-copy">
      <p class="o-kick fx-kick">AI engineering for operations and technology teams</p>
      <h1 class="h-xl" id="hero-h">Put AI to work in the systems your business already runs on.</h1>
      <p class="lead-l o-lead">Pick one workflow that is costing you time or leads. We map it, build it, test it on your own data, connect it to the tools you already use, and only then talk about doing more.</p>
      <div class="cta-row"><a class="btn btn-brass btn-lg" href="${site.book}" target="_blank" rel="noopener">Book a free strategy call ${ic('arrow')}</a><a class="textlink o-second" href="#how">See how it works</a></div>
      <ul class="o-facts" aria-label="How we work, in four lines"><li>${ic('check', 'sm')}<span>Prices published on every page</span></li><li>${ic('check', 'sm')}<span>Written scope before any work or data</span></li><li>${ic('check', 'sm')}<span>A person approves anything consequential</span></li><li>${ic('check', 'sm')}<span>Code, documents and access stay with you</span></li></ul>
    </div>
    <div class="o-board" data-board>
      <div class="o-tabs" role="tablist" aria-label="Choose an example workflow">${boardFlows.map((f, k) => `<button type="button" role="tab" id="tab-${f.id}" aria-selected="${k ? 'false' : 'true'}" aria-controls="flow-${f.id}" data-flow-tab="${f.id}" ${k ? 'tabindex="-1"' : ''}>${esc(f.tab)}</button>`).join('')}</div>
      ${boardFlows.map(boardPanel).join('')}
    </div>
  </div>
</section>`;

const paths = [
  ['solutions/document-operations/', 'doc', 'Work that starts with a document', 'Invoices, contracts, forms and reports that someone re-types into another system today.'],
  ['solutions/customer-service-operations/', 'mic', 'Customers waiting for an answer', 'Calls, chats and messages that need a correct answer, a booking, or a handoff to a person.'],
  ['solutions/enterprise-knowledge/', 'search', 'People who cannot find the answer', 'Policies, manuals and past work that live in folders nobody can search well.'],
  ['solutions/cross-system-workflows/', 'plug', 'Teams stuck between systems', 'Work that moves by copy and paste between the CRM, email, spreadsheets and finance tools.'],
];

export const homeMission = () => `<section class="sec fx-mission" id="mission" aria-labelledby="ms-h" data-fx-mission>${ribbons('dim')}<div class="fx-pin"><div class="fx-stick"><div class="wrap">
  <p class="fx-label mono" id="ms-h">Our mission</p>
  <p class="fx-mtext" data-fx-words>We help businesses put AI to work in practical, careful and measurable ways, one workflow at a time, with a person always deciding what matters.</p>
</div></div></div></section>`;

export const homeProblem = () => `<section class="sec tone-a o-sec o-problem" id="problem-o" aria-labelledby="po-h"><div class="wrap">
  <div class="o-split">
    <h2 class="h-lg" id="po-h">Most AI projects do not fail on the model. They fail at the handoffs.</h2>
    <div class="o-prose">
      <p>The demo works. Then it meets your real documents, your real CRM and the exceptions your best people handle without thinking about it.</p>
      <p>Nobody agreed what “good” means, so nobody can say whether it is working. And because the system has no safe way to say “I am not sure”, people stop trusting it and go back to the old way.</p>
      <p>So we start where the risk is: with one workflow, the rules around it, and a person who decides when it matters.</p>
    </div>
  </div>
</div></section>`;

export const homePaths = () => `<section class="sec tone-b o-sec fx-paths" id="paths" aria-labelledby="pa-h" data-fx-pin="${paths.length}"><div class="fx-pin"><div class="fx-stick"><div class="wrap">
  <div class="sec-head"><h2 class="h-lg" id="pa-h">What would you like to improve?</h2><p class="sec-sub">Pick the one that sounds most like your week. Each page shows how the workflow runs, what it connects to, and what it costs.</p></div>
  <div class="fx-pg">
    <div class="fx-prev" aria-hidden="true">${paths.map((p, i) => `<div class="fx-pv" data-i="${i}">${ic(p[1], 'lg')}<span class="fx-pn mono">0${i + 1}</span><h3>${esc(p[2])}</h3><p>${esc(p[3])}</p><span class="fx-pm">See the workflow ${ic('arrow', 'sm')}</span></div>`).join('')}</div>
    <ul class="o-paths fx-list">${paths.map((p, i) => `<li data-i="${i}"><a class="o-path" href="${p[0]}"><span class="fx-ico">${ic(p[1], 'lg')}</span><div class="fx-pt"><h3>${esc(p[2])}</h3><p>${esc(p[3])}</p><span class="o-more">See the workflow ${ic('arrow', 'sm')}</span></div><span class="fx-ln mono" aria-hidden="true">0${i + 1}</span></a></li>`).join('')}</ul>
  </div>
  <p class="o-aside">Run a real estate brokerage? <a class="textlink" href="solutions/real-estate-ai-receptionist/">Start with the AI receptionist for real estate</a>. It is the first workflow we packaged end to end.</p>
</div></div></div></section>`;

export const homeWhy = () => `<section class="sec tone-a o-sec" id="why" aria-labelledby="why-h"><div class="wrap">
  <div class="o-split o-split-r">
    <div><h2 class="h-lg" id="why-h">Why teams work with us</h2><p class="sec-sub">Not because we have the longest client list. Because of how we run a project.</p>${site.founderPhoto ? `<figure class="o-founder"><img src="${site.founderPhoto}" width="120" height="120" alt="${esc(site.founder)}, founder of eXPRTSOL" loading="lazy"><figcaption><b>${esc(site.founder)}</b><span>Founder. You will speak to me on the first call.</span></figcaption></figure>` : ''}</div>
    <ul class="o-why">
      <li><h3>We start narrow on purpose</h3><p>One workflow, not a platform. A small thing that works earns the right to a bigger one.</p></li>
      <li><h3>You see the price before the call</h3><p>Services, packages and agents have published starting prices. If something is custom, you get the number in writing before work or data.</p></li>
      <li><h3>A person stays in the loop</h3><p>Anything consequential goes to someone who can say yes or no, with the evidence in front of them.</p></li>
      <li><h3>We say so when it is not a fit</h3><p>If a workflow is too small, too risky or too unclear to automate well, we will tell you and suggest what to do first.</p></li>
      <li><h3>What we build is yours</h3><p>Code, documentation and access stay with you. No lock-in to a platform we own.</p></li>
    </ul>
  </div>
</div></section>`;

const how = [
  ['Map', 'We sit with the people who do the work and write the workflow down as it really runs, exceptions included.', 'A one-page workflow map and a short list of rules.'],
  ['Engineer', 'We build the smallest version that can do the job: reading, retrieval, rules, and the step where a person decides.', 'A working workflow on test data.'],
  ['Prove', 'We run it on your own samples against a bar we agreed first. If it does not clear the bar, we stop and tell you.', 'Results you can check, and a go or no-go.'],
  ['Integrate', 'We connect it to the CRM, inbox, calendar, helpdesk or document store you already use, with only the access it needs.', 'The workflow running inside your systems.'],
  ['Improve', 'We review what it got wrong, tune it, and decide with you whether to take on the next workflow.', 'A review, a tuning list and a clear next step.'],
];
export const homeHow = () => `<section class="sec tone-b o-sec o-how fx-how" id="how" aria-labelledby="how-h" data-fx-pin="${how.length}"><div class="fx-pin"><div class="fx-stick"><div class="wrap">
  <div class="sec-head"><h2 class="h-lg" id="how-h">From one workflow to value, in five steps</h2><p class="sec-sub">We call this Workflow-to-Value. It is deliberately plain: map it, engineer it, prove it, connect it, then improve it.</p></div>
  <div class="fx-hw">
    <div class="fx-stage" aria-hidden="true"><div class="fx-big">${how.map((s, i) => `<span data-i="${i}">0${i + 1}</span>`).join('')}</div><ul class="fx-chips mono">${how.map((s, i) => `<li data-i="${i}">${esc(s[0])}</li>`).join('')}</ul><i class="fx-rail"><b></b></i></div>
    <ol class="o-steps">${how.map((s, i) => `<li data-i="${i}"><span class="o-n">${i + 1}</span><div class="fx-sb"><h3>${esc(s[0])}</h3><div class="fx-sx"><div><p>${esc(s[1])}</p><p class="o-out"><b>You get:</b> ${esc(s[2])}</p></div></div></div></li>`).join('')}</ol>
  </div>
  <p class="o-aside"><a class="textlink" href="how-we-work/">How we work, in full</a> · <a class="textlink" href="engagements/">Ways to start, with prices</a></p>
</div></div></div></section>`;

export const homeBridge = () => `<section class="sec tone-a o-sec o-bridge" id="first-solution" aria-labelledby="fs-h"><div class="wrap o-split">
  <div><h2 class="h-lg" id="fs-h">Start with one workflow worth fixing.</h2></div>
  <div class="o-prose"><p>The first one we packaged end to end is the AI Real Estate Lead Concierge. It answers every call and web inquiry, asks the questions your agents would ask, books the viewing or consultation, and writes the record into your CRM.</p>
  <p>It is a managed service, built with your brokerage and priced openly. If you are not in real estate, it is still the clearest picture of how we work: one job, clear rules, a person who takes over when it matters.</p>
  <p><a class="textlink" href="solutions/real-estate-ai-receptionist/">AI receptionist for real estate: how it works and what it costs</a></p></div>
</div></section>`;

export const homeTrust = () => `<section class="sec tone-b o-sec" id="trust" aria-labelledby="tr-h"><div class="wrap">
  <div class="sec-head"><h2 class="h-lg" id="tr-h">How we keep AI in its lane</h2><p class="sec-sub">The safeguards are part of the design, not an add-on. Each one is agreed in writing before we build.</p></div>
  <div class="o-grid3">
    <article><h3>A person approves what matters</h3><p>Payments, contract changes, anything that cannot be undone: the system prepares it, a named person approves it.</p></article>
    <article><h3>Answers only from approved sources</h3><p>Customer-facing and knowledge assistants answer from your documents and policies. When they do not know, they say so and hand over.</p></article>
    <article><h3>Access limited to the job</h3><p>Each connection gets only the permissions its workflow needs, and we tell you exactly which ones.</p></article>
    <article><h3>A record of what happened</h3><p>We design each workflow so someone can check what it did and why, including which rule sent a case to a person.</p></article>
    <article><h3>Sensitive data waits for the scope</h3><p>Please do not send sensitive documents with a first message. We agree scope and data handling in writing first.</p></article>
    <article><h3>No numbers we have not measured</h3><p>We do not publish performance figures until we have measured them on real work, and we say how we measured.</p></article>
  </div>
  <p class="o-aside"><a class="textlink" href="about/#responsible">Responsible AI at eXPRTSOL</a> · <a class="textlink" href="legal/privacy/">Privacy policy</a></p>
</div></section>`;

export const homeProof = () => `<section class="sec tone-a o-sec" id="proof" aria-labelledby="pr-o-h"><div class="wrap">
  <div class="o-split">
    <div><h2 class="h-lg" id="pr-o-h">What you can check today</h2></div>
    <div class="o-prose"><p>We are an early company and we would rather say so than dress it up. You will not find invented logos or made-up percentages here.</p>
    <p>What you can check: every price is published. The demos on this site are animated examples with sample data and are labelled that way. The guides explain our method in the open. Our <a class="textlink" href="about/#work">case studies</a> describe real projects. Where we show results, they are as reported by the team or client, not independently audited.</p>
    <p>If you want to see how we think before you speak to anyone, start with <a class="textlink" href="blog/">the guides</a>, or run the <a class="textlink" href="assessment/">ten-question AI Opportunity Check</a>. It stays in your browser.</p></div>
  </div>
</div></section>`;

export const homeLineupIntro = { h: 'The AI engineering behind the outcome.', p: 'Services, ready-made packages and industry solutions. Open any tile to see exactly what you get and what it costs.' };

/* ---------------- SOLUTIONS ---------------- */
const aD = agent('ai-document-processing'), aS = agent('ai-customer-support'), aW = agent('ai-workflow-automation'), aV = agent('ai-voice-receptionist'), aB = agent('ai-appointment-booking'), aQ = agent('ai-lead-qualification');
export const solutions = [
  { id: 'document-operations', icon: 'doc', name: 'Document operations',
    h1: 'AI document workflow automation for operations teams',
    def: 'Document workflow automation reads the invoices, contracts, forms and reports that arrive every day, checks them against your rules, sends exceptions to a person, and posts the clean result into the system where it belongs. It replaces re-typing, not judgment.',
    title: 'AI Document Workflow Automation for Operations Teams', desc: 'Read, check and route invoices, contracts and forms into your systems, with a person approving exceptions. Scope and price written first.',
    pains: [['Re-typing between systems', 'Someone reads a PDF and types the same numbers into another screen, many times a day.'], ['Exceptions buried in the pile', 'The one invoice that does not match the purchase order looks like all the others until it is paid.'], ['Rules that live in a person’s head', 'Only one colleague knows when an amount is acceptable, so work waits for them.']],
    flow: [['Receive', 'Documents arrive by email, upload or shared folder.'], ['Read', 'Fields and line items are extracted and structured.'], ['Check', 'Values are compared with your rules and reference data.'], ['Decide', 'Anything unclear or outside the rules goes to a person with the evidence.'], ['Post', 'Clean records are written to your finance, CRM or case system.']],
    sample: ['Sample: invoice check', [['Document', 'INV-2041, Northline Supplies, 2 pages'], ['Read', 'Total $4,280.00, 6 lines, due in 30 days'], ['Check', 'Matches PO-8812 except the total, which is 6% higher'], ['Decision', 'Sent to the Finance approver with both documents'], ['Result', 'Approved, posted, and the approval recorded']]],
    connects: ['Shared inboxes and cloud folders', 'Accounting and ERP systems (we confirm which at scoping)', 'CRM and case-management tools', 'Spreadsheets and databases you already use'],
    does: ['Reads typed and scanned documents in the formats you actually receive', 'Applies your rules and flags what does not fit', 'Prepares the record and the evidence for a person to approve', 'Writes approved results into your systems and keeps a record'], doesnt: ['Approve payments or contract changes on its own', 'Guess when a document is unreadable', 'Replace your accounting or ERP system', 'Promise a fixed accuracy before we measure it on your samples'],
    fit: ['A recurring document type with a clear destination system', 'Someone who knows the rules and can review exceptions', 'A set of real sample documents we can test on (we agree handling first)'],
    prove: ['We agree the accuracy bar and the sample set before building', 'We report what it got right, wrong and unsure, on your documents', 'If it does not clear the bar, we stop and say so'],
    links: [[`products/${aD.slug}/`, 'doc', aD.name, `Agent from ${usd(aD.price.setup)} setup`], ['services/document-intelligence/', 'doc', svc('document-intelligence').name, `From ${money(svc('document-intelligence').from)}`], ['packages/document-intelligence-pilot/', 'layers', pkg('document-intelligence-pilot').name, `From ${money(pkg('document-intelligence-pilot').price)}, ${pkg('document-intelligence-pilot').delivery}`], ['blog/', 'list', 'Guides', 'Plain-language guides']],
    faq: [['What is document workflow automation?', 'It is software that takes in documents, reads the important fields, checks them against your rules, routes the exceptions to a person, and sends the clean data to your systems. The goal is to remove re-typing while keeping people in charge of decisions.'], ['Can it handle scanned documents and different layouts?', 'Often, yes, but accuracy depends on the quality and variety of your documents. That is why we test on your own samples and report the result before anything goes live.'], ['What does a person still do?', 'Review the exceptions and approve anything consequential. Over time the number of exceptions should fall, but we do not promise a figure until we have measured it.'], ['How do we start?', 'Tell us the document type, where it ends up and who checks it today. We reply with a written scope and price. Sensitive documents are not needed for that first step.']] },
  { id: 'customer-service-operations', icon: 'mic', name: 'Customer service operations',
    h1: 'AI customer service that answers correctly and knows when to hand over',
    def: 'Customer service automation answers calls, chats and messages from your approved information, books or changes appointments, logs everything in your CRM or helpdesk, and passes the conversation to a person when it is unsure or the case is sensitive.',
    title: 'AI Customer Service Automation: Voice, Chat and Booking', desc: 'Answer calls, chats and WhatsApp from approved information, book appointments, log to your CRM and hand over to a person when unsure.',
    pains: [['Questions that wait for a human', 'After hours, in busy periods, or while the team is with another customer.'], ['Answers that differ by person', 'Two colleagues give two answers to the same policy question.'], ['Bookings and changes by hand', 'Every reschedule is a phone call and a calendar edit.']],
    flow: [['Receive', 'A call, chat or message arrives on any channel you use.'], ['Understand', 'The request and the key details are identified.'], ['Answer or book', 'It answers from your approved policies or books and changes appointments.'], ['Hand over', 'If it is unsure, or the topic is sensitive, a person gets the whole conversation.'], ['Record', 'Contact, summary and outcome are written to your CRM or helpdesk.']],
    sample: ['Sample: reschedule request', [['Customer', '“Can I move my appointment to Friday?”'], ['Policy', 'Changes allowed up to 24 hours before'], ['Action', 'Moved to Fri 10:30 and confirmation sent'], ['Record', 'CRM note saved with the conversation'], ['Hand-over', 'Not needed this time. If the policy did not cover it, a person would have been notified.']]],
    connects: ['Phone numbers, website chat and WhatsApp', 'Calendars and booking tools', 'CRM and helpdesk systems', 'Your policy and FAQ documents'],
    does: ['Answers common questions from the information you approve', 'Books, moves and cancels appointments', 'Collects the details your team needs and writes them to the CRM', 'Escalates unclear, urgent or sensitive cases to a person'], doesnt: ['Invent answers outside your approved information', 'Give legal, medical or financial advice', 'Handle disputes or refunds without a person approving', 'Replace your team'],
    fit: ['Repeated questions and bookings that follow clear rules', 'Policies written down somewhere we can use', 'A person who can take over escalations'],
    prove: ['We test with real questions from your history, not invented ones', 'We agree what counts as a correct answer and a correct hand-over', 'We review the first conversations with you before widening the scope'],
    links: [[`products/${aS.slug}/`, 'bot', aS.name, `Agent from ${usd(aS.price.setup)} setup`], [`products/${aV.slug}/`, 'mic', aV.name, `Agent from ${usd(aV.price.setup)} setup`], [`products/${aB.slug}/`, 'cal', aB.name, `Agent from ${usd(aB.price.setup)} setup`], ['blog/ai-voice-receptionist-cost/', 'list', 'AI receptionist cost guide', 'What drives the price']],
    faq: [['Will customers know they are talking to AI?', 'We recommend telling them, and we build that into the greeting. The policy is yours to set and we will advise on local rules, but we are not lawyers.'], ['What happens when it does not know the answer?', 'It says so and passes the conversation, with a summary, to a person. We design the hand-over first, because that is where trust is won or lost.'], ['Can it work with our existing phone number and CRM?', 'Usually. We confirm exactly which systems apply at scoping, and some need a custom connector.'], ['How much does it cost?', `Published starting prices: ${aS.name} starts at ${usd(aS.price.setup)} setup plus ${usd(aS.price.monthly)} a month. See the agent page for all four levels.`]] },
  { id: 'enterprise-knowledge', icon: 'search', name: 'Enterprise knowledge',
    h1: 'AI knowledge assistants that answer from your documents and show their sources',
    def: 'An AI knowledge assistant lets people ask a question in plain language and get an answer drawn only from your approved documents, with a link to the source. When the documents do not contain the answer, it says so instead of guessing.',
    title: 'AI Knowledge Assistant for Internal Documents with Citations', desc: 'A grounded AI assistant that answers from your policies and manuals with sources, and says so when it does not know. Written scope first.',
    pains: [['Answers locked in folders', 'The policy exists. Nobody can find it, so people ask the same colleague again.'], ['Out-of-date copies', 'Three versions of the procedure are in circulation and nobody is sure which is current.'], ['New people take months to get up to speed', 'Knowledge sits in people, not in a place you can search.']],
    flow: [['Collect', 'We agree which documents are in scope and who owns them.'], ['Prepare', 'Documents are cleaned, split and indexed for retrieval.'], ['Ask', 'A person asks a question in everyday words.'], ['Answer with sources', 'The answer is built from the retrieved passages and cites them.'], ['Say “not found”', 'If nothing relevant exists, it says so and suggests who to ask.']],
    sample: ['Sample: policy question', [['Question', '“How many days notice do we need for a client site visit?”'], ['Found', 'Visit Policy, section 3, updated by Operations'], ['Answer', 'Shows the rule in plain words with the passage quoted'], ['Source', 'Link to the document and section'], ['If missing', '“I could not find this in the approved documents. Ask Operations.”']]],
    connects: ['Shared drives and document libraries', 'Intranet and wiki pages', 'Helpdesk articles', 'Access rules, so people only see what they are allowed to see (confirmed at scoping)'],
    does: ['Answers from the documents you approve and cites the source', 'Says clearly when the answer is not in the documents', 'Keeps up with document updates on a schedule we agree', 'Shows who owns each source so gaps can be fixed'], doesnt: ['Answer from the open internet unless you ask us to', 'Fix contradictions inside your documents', 'Bypass the permissions you already have', 'Promise perfect answers'],
    fit: ['A body of documents people really search for answers in', 'A named owner for the content', 'Clarity on who is allowed to see which documents'],
    prove: ['We build a test list of real questions with agreed correct answers', 'We measure how often the right source is found and how often it says “not found” correctly', 'We review wrong answers with you and fix the cause, which is often the document'],
    links: [['services/knowledge-rag/', 'search', svc('knowledge-rag').name, `From ${money(svc('knowledge-rag').from)}`], ['packages/knowledge-assistant/', 'layers', pkg('knowledge-assistant').name, `${money(pkg('knowledge-assistant').price)}, ${pkg('knowledge-assistant').delivery}`], [`products/ai-employee-onboarding/`, 'user', agent('ai-employee-onboarding').name, `Agent from ${usd(agent('ai-employee-onboarding').price.setup)} setup`], ['blog/how-to-add-ai-chatbot-to-website/', 'list', 'Add an AI chatbot to your website', 'A guide']],
    faq: [['What is an AI knowledge assistant?', 'It is a question-and-answer tool built on your own documents. It finds the relevant passages and writes an answer from them, with a link to the source. This approach is often called retrieval-augmented generation, or RAG.'], ['How do you stop it making things up?', 'By limiting it to retrieved passages, requiring a source for every answer, and letting it answer “not found”. We also test it on questions where the right answer is “not found”.'], ['Can it respect who may see what?', 'It can be built to follow existing permissions. How exactly depends on your systems, so we confirm it at scoping.'], ['How long does it take?', `The fixed-scope package, ${pkg('knowledge-assistant').name}, is published at ${money(pkg('knowledge-assistant').price)} with a delivery window of ${pkg('knowledge-assistant').delivery}. Larger scopes are quoted in writing.`]] },
  { id: 'cross-system-workflows', icon: 'plug', name: 'Cross-system workflows',
    h1: 'Workflow automation consulting and AI integration across your systems',
    def: 'Cross-system workflow automation connects the tools your team already uses so that work moves by itself: a trigger in one system, a check against your rules, a person approving where needed, and the right updates in the others. We scope it, build it and connect it.',
    title: 'Workflow Automation Consulting and AI Integration', desc: 'Connect your CRM, inbox, finance and project tools so work moves on its own, with a person approving what matters. Written scope and price first.',
    pains: [['Copy and paste is the integration', 'The same customer details are typed into three systems by hand.'], ['Hand-offs that stall', 'A task waits because nobody saw that the previous step finished.'], ['Automation that nobody trusts', 'Past scripts broke silently, so people check everything by hand anyway.']],
    flow: [['Trigger', 'Something happens in one system: a deal won, a form sent, a file added.'], ['Gather', 'The details are read from the places they live.'], ['Check', 'Your rules decide what can proceed on its own.'], ['Approve', 'A person approves the steps that need it, in one click.'], ['Update', 'The right records are created or changed in each system, and logged.']],
    sample: ['Sample: new client set-up', [['Trigger', 'Deal marked won in the CRM'], ['Gather', 'Plan, start date and billing contact from the contract'], ['Check', 'Tax number missing, so a request is drafted to the client'], ['Approve', 'Account manager approves the set-up pack'], ['Update', 'Billing, project space and welcome email created and logged']]],
    connects: ['CRM and email', 'Accounting and billing tools', 'Project and ticketing tools', 'Spreadsheets, databases and internal APIs (some need a custom connector)'],
    does: ['Connects systems through their official interfaces', 'Applies your rules and routes exceptions to people', 'Logs each action so it can be checked', 'Fails loudly: a broken step alerts a person instead of vanishing'], doesnt: ['Replace your core systems', 'Change data in a system without the access you grant', 'Hide failures', 'Automate a process nobody can describe yet. We map it first.'],
    fit: ['A workflow that repeats and touches two or more systems', 'Someone who owns the process and the rules', 'Admin access, or someone who can grant it, to the systems involved'],
    prove: ['We map the current workflow with the people who run it', 'We test on a safe copy or a limited slice before the live system', 'We agree how failures are reported and who is told'],
    links: [['services/business-process-automation/', 'route', svc('business-process-automation').name, `From ${money(svc('business-process-automation').from)}`], ['services/custom-ai-integrations/', 'plug', svc('custom-ai-integrations').name, `From ${money(svc('custom-ai-integrations').from)}`], ['packages/ai-integration-sprint/', 'layers', pkg('ai-integration-sprint').name, `From ${money(pkg('ai-integration-sprint').price)}, ${pkg('ai-integration-sprint').delivery}`], [`products/${aW.slug}/`, 'route', aW.name, `Agent from ${usd(aW.price.setup)} setup`]],
    faq: [['What does a workflow automation consultant do?', 'They find a process worth automating, write down how it really runs, decide what a machine can do and what a person should still decide, then build and connect it. We do both the advice and the build, and we are clear about which is which in the scope.'], ['How is this different from using Zapier or similar tools?', 'Those tools are good for simple, low-risk links. We are useful when there are documents to read, rules with exceptions, approvals, or systems that need a custom connector. Sometimes the right answer is the simple tool, and we will say so.'], ['What if one of our systems has no integration?', 'Many have an interface we can use, some need a custom connector, and a few cannot be integrated safely. We tell you which at scoping.'], ['What does it cost?', `Published starting points: ${svc('business-process-automation').name} from ${money(svc('business-process-automation').from)}, ${pkg('ai-integration-sprint').name} from ${money(pkg('ai-integration-sprint').price)}. Larger scopes are quoted in writing.`]] },
];

const solSchemaFaq = (s) => s.faq;
export const solutionById = Object.fromEntries(solutions.map((s) => [s.id, s]));

export const solutionBody = (s) => crumbs([['Solutions', 'solutions/']], s.name)
  + `<section class="sec tone-a lp-hero o-lp-hero"><div class="wrap o-lp-grid"><div><p class="svc-kick">${ic(s.icon)}<span>${esc(s.name)}</span></p><h1 class="h-lg">${esc(s.h1)}</h1><p class="lp-def">${esc(s.def)}</p><div class="cta-row">${cta()}</div></div>${illus(s.sample[0], s.sample[1])}</div></section>`
  + sec('b', 's-pain', 'Where the work slips today', cards(s.pains))
  + sec('a', 's-flow', 'How the workflow runs', flowline(s.flow), 'The fourth step is where a person decides. We design that step first.')
  + sec('b', 's-conn', 'What it connects to', ul(s.connects, 'plug'), 'We confirm exactly which of these apply to you at scoping. Some need a custom connector.')
  + sec('a', 's-scope', 'What it does and what it does not', twoCol(['It does', s.does], ['It does not', s.doesnt]))
  + sec('b', 's-fit', 'Is it a fit, and what needs to be in place', ul(s.fit, 'user'))
  + sec('a', 's-prove', 'How we prove it before you scale it', ul(s.prove, 'shield'), 'These become the acceptance criteria in the written scope. If the bar is not met, we say so and stop.')
  + sec('b', 's-price', 'What it costs', relList(s.links), 'Published starting prices are linked below. Anything custom is quoted in writing before work or data.')
  + sec('a', 's-faq', 'Questions we get asked', faqList(s.faq))
  + closing('Tell us which workflow is slowing you down.');

export const solutionsHub = () => crumbs([], 'Solutions')
  + `<section class="sec tone-a lp-hero o-lp-hero"><div class="wrap"><p class="svc-kick">${ic('layers')}<span>Solutions</span></p><h1 class="h-lg">AI workflow solutions for operations and technology teams</h1><p class="lp-def">Four kinds of work where AI earns its place inside the systems you already run: documents, customer questions, company knowledge, and work that moves between systems. We start with one workflow, prove it on your own data, and expand only when it has earned it.</p><div class="cta-row">${cta()}</div></div></section>`
  + sec('b', 'h-fam', 'Pick the one that sounds like your week', `<ul class="o-paths o-paths-wide">${solutions.map((s) => `<li><a class="o-path" href="solutions/${s.id}/">${ic(s.icon, 'lg')}<h3>${esc(s.name)}</h3><p>${esc(s.def.split('. ')[0])}.</p><span class="o-more">See the workflow ${ic('arrow', 'sm')}</span></a></li>`).join('')}<li><a class="o-path o-path-flag" href="solutions/real-estate-ai-receptionist/">${ic('building', 'lg')}<h3>Real estate</h3><p>Answer every inquiry, qualify it and book the viewing. Our first packaged workflow.</p><span class="o-more">See the AI receptionist ${ic('arrow', 'sm')}</span></a></li></ul>`)
  + sec('a', 'h-how', 'How every one of these projects runs', steps(how.map((x) => [x[0], x[1]])), 'The same five steps, in the same order. Read the detail on the how we work page.')
  + sec('b', 'h-faq', 'Questions about choosing a first workflow', faqList([['How do we choose the first workflow?', 'Pick work that repeats often, follows rules most of the time, touches systems you already have, and has an owner. If you are unsure, the ten-question AI Opportunity Check on this site is a good place to start.'], ['Do we need to commit to a big project?', 'No. Most work starts with one workflow and a fixed scope, and you decide on the next step after you have seen it work.'], ['What if we are not ready?', 'Then we say so, and suggest what to fix first. A clear process map is often worth doing even before any AI is involved.']]))
  + closing('Tell us which workflow is slowing you down.');

/* ---------------- REAL ESTATE (the proven wedge) ---------------- */
const planRows = D.plans.map((p) => `<tr><th scope="row">${esc(p.name)}</th><td class="mono">${usd(p.price)} ${esc(p.unit)}</td><td>${esc(p.fit)}</td></tr>`).join('');
export const realEstate = {
  key: 'solutions/real-estate-ai-receptionist',
  title: 'AI Receptionist for Real Estate Teams: How It Works and Costs',
  desc: 'An AI receptionist for real estate answers every call and web inquiry, qualifies buyers and sellers, books viewings and writes to your CRM. See plans and prices.',
  faq: [['What is an AI receptionist for real estate?', 'It is a voice and website assistant that answers inquiries when your team cannot, asks the questions an agent would ask, books the next step, and records everything in your CRM. A person takes over when the situation needs one.'], ['How much does an AI receptionist for real estate cost?', `Our published plans start with a 14-day pilot at ${usd(D.plans[0].price)} and monthly plans from ${usd(D.plans[1].price)} a month for ${D.plans[1].minutes.toLocaleString('en-US')} connected voice minutes. Higher plans are listed below. What you actually pay depends on call volume and the integrations you need.`], ['Is an AI receptionist better than an answering service?', 'They solve different parts of the problem. A human answering service takes a message and passes it on. An AI receptionist can also ask qualifying questions, book a viewing, and write the CRM record at the same moment. Many brokerages find the combination of AI first and a person for complex cases works best.'], ['What is speed to lead and why does it matter?', 'Speed to lead is how quickly a new inquiry gets a real response. Prospects often contact several agents, so the first useful reply tends to have an advantage. We do not quote statistics here because they vary by market and source.'], ['Will it replace our agents or admin team?', 'No. It answers, qualifies and books. Your agents still meet, advise and negotiate, and your team handles anything the system hands over.'], ['Can we try it before committing?', `Yes. The ${D.plans[0].name} runs on real inbound calls for ${usd(D.plans[0].price)} and includes a $300 upgrade credit toward a monthly plan.`]],
};
export const realEstateBody = () => crumbs([['Solutions', 'solutions/']], 'AI receptionist for real estate')
  + `<section class="sec tone-a lp-hero o-lp-hero"><div class="wrap o-lp-grid"><div><p class="svc-kick">${ic('building')}<span>Real estate</span></p><h1 class="h-lg">AI receptionist for real estate teams</h1><p class="lp-def">An AI receptionist for real estate answers every call and web inquiry on the first ring, asks the questions your agents would ask, books the viewing or consultation, and writes a clean record into your CRM. A person takes over whenever the situation calls for one.</p><div class="cta-row"><a class="btn btn-brass btn-lg" href="solutions/real-estate-ai-receptionist/#re-price">See plans and prices ${ic('arrow')}</a><a class="btn btn-ghost btn-lg" href="${site.book}" target="_blank" rel="noopener">Book a call</a></div></div>${illus('Sample call', [['Caller', '“Three bedrooms near the river, up to 650K.”'], ['Concierge', 'Asks about budget and timing'], ['Booked', 'Saturday 10:30 buyer consultation'], ['CRM', 'Lead record with intent, area, budget and summary'], ['Handoff', 'Buyer team notified']])}</div></section>`
  + sec('b', 're-speed', 'Speed to lead is a staffing problem, not a motivation problem', `<div class="o-prose o-wide"><p>Inquiries arrive at night, at weekends and while agents are on showings. By the time someone calls back, the prospect may already have spoken to another brokerage. Hiring people to cover every hour is expensive, and a voicemail box is not an answer.</p><p>The AI receptionist is built for that gap. It does not try to be your agent. It answers, finds out what the caller needs, books the next step, and gives your agent a record they can act on in a minute.</p></div>`)
  + sec('a', 're-flow', 'What happens on a call', flowline([['Answer', 'Picked up on the first ring, in your brokerage’s name.'], ['Understand', 'Buyer, seller, renter or something else? Which area, budget and timing?'], ['Book', 'A viewing or consultation goes straight onto the right agent’s calendar.'], ['Record', 'Intent, area, budget, timing and a short summary are written to your CRM.'], ['Hand over', 'Urgent, complex or sensitive calls go to a person, with the context.']], 4))
  + sec('b', 're-parts', 'What is included', cards([['Voice agent', 'Answers inbound calls around the clock in your brand’s voice, qualifies buyers and sellers, books appointments, and escalates to a person. Recording is available where enabled, consented to and lawful.'], ['Website agent', 'Helps visitors with listing questions from approved data, qualifies inquiries, captures leads and books appointments, with knowledge-base updates as your listings change.'], ['CRM and routing', 'Routes each inquiry to the right agent or team and records a structured summary in your connected CRM.']]))
  + sec('a', 're-vs', 'AI receptionist or answering service?', `<div class="tbl" tabindex="0" role="region" aria-label="Comparison table, scrolls sideways on small screens"><table class="o-table"><thead><tr><th scope="col"></th><th scope="col">Human answering service</th><th scope="col">AI receptionist</th></tr></thead><tbody><tr><th scope="row">Answers every call</th><td>Yes, within its staffing</td><td>Yes, at any hour</td></tr><tr><th scope="row">Takes a message</th><td>Yes</td><td>Yes</td></tr><tr><th scope="row">Qualifies buyers and sellers</th><td>Only with a detailed script and training</td><td>Yes, with your questions and rules</td></tr><tr><th scope="row">Books into your calendar</th><td>Depends on the provider</td><td>Yes, when connected</td></tr><tr><th scope="row">Writes the CRM record</th><td>Often a manual step</td><td>Yes, when connected</td></tr><tr><th scope="row">Handles unusual or emotional calls</th><td>Better</td><td>Hands over to a person</td></tr></tbody></table></div><p class="fine">This is a general comparison, not a review of any provider. Services differ, so check what yours actually does.</p>`)
  + sec('b', 're-limits', 'What it does and what it does not', twoCol(['It does', ['Answer calls and web inquiries around the clock', 'Qualify with the questions you choose', 'Book viewings and consultations', 'Write the record and summary to your CRM', 'Pass urgent or complex calls to a person'], ]  , ['It does not', ['Give legal, financial or valuation advice', 'Negotiate or make promises for your agents', 'Make up listing details it has not been given', 'Replace your agents or your admin team']]))
  + `<section class="sec tone-a lp-sec o-sec" id="flagship-pricing-link" aria-labelledby="re-price"><div class="wrap"><h2 class="h-md" id="re-price">Plans and prices</h2><p class="sec-sub">Published, in US dollars. Start with a pilot on your real calls, then move to a monthly plan.</p><div class="tbl" tabindex="0" role="region" aria-label="Plans, scrolls sideways on small screens"><table class="o-table"><thead><tr><th scope="col">Plan</th><th scope="col">Price</th><th scope="col">Best for</th></tr></thead><tbody>${planRows}</tbody></table></div><p class="fine">Connected voice minutes and inclusions are listed on the <a class="textlink" href="#flagship-pricing">home page plan cards</a>. Call volume, integrations and custom workflows can change the scope, and we confirm it in writing.</p></div></section>`
  + sec('b', 're-faq', 'Questions about AI for real estate', faqList(realEstate.faq))
  + sec('a', 're-more', 'Related guides', relList([['blog/how-to-qualify-real-estate-leads-with-ai/', 'list', 'Qualify real estate leads with AI', 'A practical framework'], ['blog/real-estate-crm-automation-guide/', 'list', 'Real estate CRM automation', 'Inquiry to closed deal'], ['blog/ai-voice-receptionist-cost/', 'list', 'AI receptionist cost', 'What you actually pay'], ['blog/speed-to-lead-real-estate-guide/', 'list', 'Speed to lead for real estate', 'A practical guide']]))
  + closing('Tell us how your brokerage handles inquiries today.');

/* ---------------- HOW WE WORK ---------------- */
export const howBody = () => crumbs([], 'How we work')
  + `<section class="sec tone-a lp-hero o-lp-hero"><div class="wrap"><p class="svc-kick">${ic('route')}<span>Our method</span></p><h1 class="h-lg">How we work: from one workflow to proven value</h1><p class="lp-def">Every project follows the same five steps: map the workflow, engineer the smallest version that can do the job, prove it on your own data, connect it to your systems, then improve it. We call this Workflow-to-Value. Nothing here is secret. It is simply done in order.</p><div class="cta-row">${cta()}</div></div></section>`
  + how.map((s, i) => sec(i % 2 ? 'a' : 'b', 'hw-' + (i + 1), `${i + 1}. ${s[0]}`, `<div class="o-prose o-wide"><p>${esc(s[1])}</p><p><b>You get:</b> ${esc(s[2])}</p></div>${[
    ul(['A session with the people who do the work, not only the manager', 'The workflow written down as it really runs, with the exceptions', 'The rules: what can proceed alone, and what needs a person', 'A decision on whether this workflow is the right first one']),
    ul(['A working version on test data', 'The step where a person decides, designed first', 'A plan for what the system should do when it is unsure', 'Documentation as we go, not at the end']),
    ul(['An agreed bar for “good enough”, written before we build', 'A run on your own samples, with what it got right, wrong and unsure', 'A go, adjust or stop decision, made with you', 'No claim of accuracy before we have measured it']),
    ul(['Connections to the systems you already use', 'Only the access the workflow needs, listed in writing', 'Alerts when something breaks, so nothing fails quietly', 'A hand-over of code, documentation and access']),
    ul(['A review of what it got wrong and why', 'A tuning list and a plan to expand, or not', 'A clear view of what it costs to run', 'An honest answer on whether the next workflow is worth doing']),
  ][i]}`)).join('')
  + sec('a', 'hw-roles', 'Who does what', twoCol(['We do', ['Write the scope, price and acceptance criteria first', 'Build, test and connect the workflow', 'Tell you plainly when something is not a fit', 'Hand over code, documentation and access']], ['You do', ['Give us access to the people who know the work', 'Name one owner who can decide', 'Provide samples and the access we agree in writing', 'Approve each stage before we move to the next']]).replace('class="lp-list"', 'class="lp-list"'))
  + sec('b', 'hw-own', 'Ownership and approvals', ul(['Every project has approval gates between stages. Nothing moves on without your yes.', 'Code, documentation and access stay with you.', 'Sensitive documents and personal data are not needed for the first conversation. We agree handling in writing first.', 'See also the <a class="textlink" href="about/#process">delivery process</a> and <a class="textlink" href="about/#responsible">responsible AI</a> sections on the About page.'], 'shield'))
  + closing('Tell us which workflow to start with.');

/* ---------------- ENGAGEMENTS (value ladder) ---------------- */
const ladder = [
  { n: 1, name: 'AI Opportunity Check', price: 'Free, in your browser', who: 'Anyone deciding whether a workflow is worth automating.', get: ['Ten questions, a score and a plain-language next step', 'Nothing is sent to us and no email is needed'], not: ['It is a self-check, not an audit', 'It cannot see your data or your systems'], next: ['assessment/', 'Take the check'] },
  { n: 2, name: 'AI Workflow Blueprint', price: 'Quoted in writing after a short call', who: 'Teams with a workflow in mind that is not yet clear enough to build.', get: ['The workflow mapped with the people who run it', 'Rules, exceptions and risks written down', 'A recommendation: build, adjust or leave it alone', 'A scoped plan with a price for building it'], not: ['It is not a build', 'It does not commit you to anything further'], next: ['#contact', 'Ask about a Blueprint'] },
  { n: 3, name: 'Workflow-to-Value Implementation', price: `Fixed-scope packages from ${money(pkg('ai-lead-assistant').price)} to ${money(pkg('ai-integration-sprint').price)}`, who: 'Teams with one clear workflow ready to build and connect.', get: ['Map, engineer, prove and integrate, with an approval at each stage', 'Acceptance criteria agreed before the work starts', 'Code, documentation and access handed over'], not: ['Work outside the written scope without a new agreement', 'A promise of results before we have measured them'], next: ['#solutions', 'See the packages'], pk: true },
  { n: 4, name: 'Enterprise AI Engineering', price: `Custom scope. Services start from ${money(svc('ai-agents').from)}`, who: 'Organizations with several workflows, custom systems or strict requirements.', get: ['A statement of work written for your environment', 'Architecture, security and access reviewed with your team', 'Staged delivery with go and no-go points'], not: ['Open-ended time-and-materials without a plan', 'Hidden extras. Anything outside scope is agreed first'], next: ['services/ai-agents/', 'See AI agent engineering'] },
  { n: 5, name: 'Managed AI Operations', price: `Monthly. Agents from ${usd(aV.price.monthly)} a month; real estate plans from ${usd(D.plans[1].price)} a month`, who: 'Teams that want a live workflow monitored, tuned and kept current.', get: ['Review of results and errors on a regular rhythm', 'Tuning and updates as your business changes', 'A named contact'], not: ['Performance guarantees we have not agreed in writing', 'Open-ended scope growth within the monthly fee'], next: ['products/', 'See AI agents and plans'] },
];
export const engagementsBody = () => crumbs([], 'Ways to work with us')
  + `<section class="sec tone-a lp-hero o-lp-hero"><div class="wrap"><p class="svc-kick">${ic('layers')}<span>Engagements</span></p><h1 class="h-lg">Ways to start, from a free check to a managed system</h1><p class="lp-def">You do not have to buy the biggest thing first. Start where you are: a free self-check, a short mapping engagement, a fixed-scope build, or a larger program. Prices that are published are linked. Everything else is quoted in writing before work or data.</p><div class="cta-row">${cta()}</div></div></section>`
  + `<section class="sec tone-b lp-sec o-sec"><div class="wrap"><ol class="o-ladder">${ladder.map((l) => `<li class="o-rung"><div class="o-rung-h"><span class="o-n">${l.n}</span><div><h2 class="h-md">${esc(l.name)}</h2><p class="o-price">${esc(l.price)}</p></div></div><p class="o-who"><b>For:</b> ${esc(l.who)}</p><div class="lp-two"><div><h3>You get</h3>${ul(l.get)}</div><div><h3>Not included</h3>${ul(l.not, 'x')}</div></div>${l.pk ? `<ul class="o-pk">${D.solutions.map((p) => `<li><a href="packages/${p.id}/"><b>${esc(p.name)}</b><span>${esc((p.prefix ? p.prefix + ' ' : '') + money(p.price))} · ${esc(p.delivery)}</span></a></li>`).join('')}</ul>` : ''}<a class="textlink" href="${l.next[0]}">${esc(l.next[1])}</a></li>`).join('')}</ol></div></section>`
  + sec('a', 'en-budget', 'Not sure about budget yet?', `<div class="o-prose o-wide"><p>That is normal. Pick “Not decided yet” in the form, or leave it blank. We would rather scope the work first and give you a number you can check than have you guess in advance.</p></div>`)
  + sec('b', 'en-faq', 'Questions about working together', faqList([['Do you offer a refund or guarantee?', 'We do not make general guarantees on this page. Each scope has acceptance criteria and approval gates, and we agree the terms of delivery and payment in writing before work starts.'], ['What do we need to bring to the first call?', 'The workflow you have in mind, who does it today, and the systems it touches. Rough notes are fine.'], ['Do you work with sensitive data?', 'Please do not send sensitive documents or personal data with a first message. We agree scope, access and data handling in writing before we touch real data.'], ['Can we start small and grow?', 'Yes, that is the default. One workflow first, then the next, only when the first has earned it.']]))
  + closing('Tell us where you want to start.');

/* ---------------- PRICING (hub of every published price; numbers come only from data.mjs / products.mjs) ---------------- */
const planCard = (p) => `<article class="lp-card"><h3>${esc(p.name)}</h3><p class="o-price">${usd(p.price)} <span>${esc(p.unit)}</span></p><p>${esc(p.fit)}.</p><ul class="lp-list">${p.features.map((f) => `<li>${ic('check', 'sm')}<span>${esc(f)}</span></li>`).join('')}</ul></article>`;
const priceLink = (href, icon, name, note) => `<li><a href="${href}">${ic(icon)}<span class="pn">${esc(name)}</span><span class="pp">${esc(note)}</span></a></li>`;
const pilotFaq = D.faq.find((f) => /14-day pilot include/i.test(f.q));
export const pricingBody = () => crumbs([], 'Pricing')
  + `<section class="sec tone-a lp-hero o-lp-hero"><div class="wrap"><p class="svc-kick">${ic('spark')}<span>Pricing</span></p><h1 class="h-lg">Transparent AI Automation Pricing</h1><p class="lp-def">Every price we publish is on this page, with a link to the full details. Anything we cannot price without seeing your systems is quoted in writing, with the scope, before any work starts. Prices are in US dollars.</p><div class="cta-row"><a class="btn btn-brass btn-lg" href="${site.book}" target="_blank" rel="noopener">Book a free strategy call ${ic('arrow')}</a><a class="btn btn-ghost btn-lg" href="#contact">Discuss your workflow</a></div></div></section>`
  + sec('b', 'pr-conc', 'AI Real Estate Lead Concierge', `<div class="lp-cards">${D.plans.map(planCard).join('')}</div><p class="o-aside"><a class="textlink" href="solutions/real-estate-ai-receptionist/">See how the Lead Concierge works for brokerages</a></p>`, 'Managed voice and website lead operations for brokerages. Start with the 14-day pilot, then choose a monthly plan.')
  + sec('a', 'pr-cmp', 'Compare the plans', `<div class="tbl" tabindex="0" role="region" aria-label="Plan comparison, scrolls sideways on small screens"><table class="o-table"><thead><tr><th scope="col"></th>${D.plans.map((x) => `<th scope="col">${esc(x.name)}</th>`).join('')}</tr></thead><tbody>${[['Price', (x) => `${usd(x.price)} ${esc(x.unit)}`], ['Voice minutes', (x) => x.minutes.toLocaleString('en-US') + (x.id === 'pilot' ? '' : ' per month')], ['Included', (x) => esc(x.capabilities)], ['Reporting', (x) => esc(x.reporting)], ['Best for', (x) => esc(x.fit)]].map(([l, f]) => `<tr><th scope="row">${l}</th>${D.plans.map((x) => `<td>${f(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`)
  + sec('b', 'pr-terms', 'Commercial terms', ul(D.terms))
  + sec('a', 'pr-agents', 'AI agents: setup plus a monthly retainer', `<ul class="rel-grid">${products.map((a) => priceLink(`products/${a.slug}/`, a.icon, a.name, `from ${usd(a.price.setup)} setup + ${usd(a.price.monthly)}/mo`)).join('')}</ul>`, 'Ten ready-made agents. The figures are the starting level of each; each agent page shows what that level includes.')
  + sec('b', 'pr-pack', 'Fixed-scope AI packages', `<ul class="rel-grid">${D.solutions.map((x) => priceLink(`packages/${x.id}/`, x.icon, x.name, `${x.prefix || 'from '}${usd(x.price)}`.replace(/^From /, 'from '))).join('')}</ul>`, 'One workflow, a written scope and a fixed price.')
  + sec('a', 'pr-svc', 'Custom services', `<ul class="rel-grid">${D.services.map((x) => priceLink(`services/${x.id}/`, x.icon, x.name, `from ${usd(x.from)}`)).join('')}</ul>`, 'Starting prices. A written scope confirms the final price before work begins.')
  + sec('b', 'pr-how', 'How pricing works', `<div class="o-prose o-wide"><p>${esc(PRICE_NOTE)}</p><p>All figures are starting points. A written scope confirms the final price, what is included and what is not, before any work starts.</p></div>${pilotFaq ? faqList([[pilotFaq.q, pilotFaq.a]]) : ''}`)
  + closing('Want a price for your own workflow?');

/* ---------------- ASSESSMENT ---------------- */
export const assessQ = [
  ['It repeats', 'How often does this workflow run?', ['Rarely, a few times a month', 'Weekly', 'Daily or many times a day']],
  ['It repeats', 'How many people touch it?', ['One person', 'A small team', 'Several teams']],
  ['It is clear', 'Can someone describe the steps in order?', ['Not really, it depends on who does it', 'Mostly, with some gaps', 'Yes, it is written down or easy to explain']],
  ['It is clear', 'Do clear rules decide most cases?', ['Mostly judgment', 'A mix of rules and judgment', 'Mostly rules, with a few exceptions']],
  ['It has material', 'Do you have real examples we could test on (documents, messages, records)?', ['No', 'Some, but hard to collect', 'Yes, plenty']],
  ['It has material', 'Is the information the workflow needs in digital form?', ['Mostly paper or in people’s heads', 'A mix', 'Yes, in files or systems']],
  ['It connects', 'Do you know which systems the work touches?', ['No', 'Roughly', 'Yes, and we can grant access']],
  ['It connects', 'Do those systems offer a way to connect (an API, export or integration)?', ['Not sure', 'Probably', 'Yes']],
  ['It is safe', 'If it made a mistake, how serious would the consequence be?', ['Serious and hard to undo', 'Costly but fixable', 'Minor and easy to fix']],
  ['It has an owner', 'Is there one person who can decide and review exceptions?', ['No one yet', 'Someone, but they are very busy', 'Yes']],
];
export const assessBody = () => crumbs([], 'AI Opportunity Check')
  + `<section class="sec tone-a lp-hero o-lp-hero"><div class="wrap"><p class="svc-kick">${ic('chart')}<span>Free self-check</span></p><h1 class="h-lg">AI Opportunity Check: is this workflow worth automating?</h1><p class="lp-def">Ten questions about one workflow. You get a score and a plain-language next step. It runs in your browser, nothing is sent to us, and you do not need to give an email address. It is a self-check, not an audit.</p></div></section>`
  + `<section class="sec tone-b lp-sec o-sec" aria-labelledby="as-h"><div class="wrap"><h2 class="h-md" id="as-h">Think of one workflow, then answer</h2>
  <form class="o-assess" id="assessForm" novalidate>${assessQ.map((q, i) => `<fieldset class="o-q"><legend><span class="o-qn">${i + 1}</span>${esc(q[1])}</legend><div class="o-opts">${q[2].map((o, k) => `<label><input type="radio" name="q${i}" value="${k}" required><span>${esc(o)}</span></label>`).join('')}</div></fieldset>`).join('')}
  <div class="cta-row"><button class="btn btn-brass btn-lg" type="submit">Show my result</button><button class="btn btn-ghost btn-lg" type="reset">Start again</button></div><p class="ferr" id="asErr" role="alert" hidden>Please answer every question to see your result.</p></form>
  <div class="o-result" id="asResult" role="status" aria-live="polite" hidden><h2 class="h-md" id="asTitle"></h2><p class="o-score mono" id="asScore"></p><p id="asText"></p><ul class="lp-list" id="asList"></ul><div class="cta-row" id="asCta"></div></div>
  <p class="fine">Scoring is simple: each answer is worth 0, 1 or 2 points, out of 20. It is a conversation starter, not a verdict, and it cannot see your data or your systems.</p></div></section>`
  + sec('a', 'as-faq', 'About the check', faqList([['What is an AI readiness assessment?', 'It is a structured look at whether a workflow, a team or a company is ready for AI: the process, the data, the systems, the risks and the people. Large consultancies run long ones. This one is deliberately short and covers a single workflow.'], ['Is my data stored?', 'No. The answers stay in your browser and are not sent anywhere.'], ['What happens after I get a result?', 'You can book a call, or send us a short note. We will give you our honest view, including if the answer is “not yet”.']]))
  + closing('Want a second opinion on your result?');

/* ---------------- page registry (feeds sitemap, meta, schema, llms) ---------------- */
const hubFaq = [['How do we choose the first workflow?', 'Pick work that repeats often, follows rules most of the time, touches systems you already have, and has an owner. If you are unsure, the ten-question AI Opportunity Check on this site is a good place to start.'], ['Do we need to commit to a big project?', 'No. Most work starts with one workflow and a fixed scope, and you decide on the next step after you have seen it work.'], ['What if we are not ready?', 'Then we say so, and suggest what to fix first. A clear process map is often worth doing even before any AI is involved.']];
const T = {
  'solutions': ['AI Workflow Solutions for Operations Teams', 'Four kinds of work where AI earns its place inside your existing systems: documents, customer questions, knowledge and cross-system workflows. Start with one.'],
  'solutions/document-operations': ['AI Document Workflow Automation', 'Read, check and route invoices, contracts and forms into your systems, with a person approving exceptions. Scope and price written first.'],
  'solutions/customer-service-operations': ['AI Customer Service Automation: Voice and Chat', 'Answer calls, chats and WhatsApp from approved information, book appointments, log to your CRM and hand over to a person when unsure.'],
  'solutions/enterprise-knowledge': ['AI Knowledge Assistant with Citations', 'A grounded AI assistant that answers from your policies and manuals with sources, and says so when it does not know. Written scope first.'],
  'solutions/cross-system-workflows': ['Workflow Automation and AI Integration', 'Connect your CRM, inbox, finance and project tools so work moves on its own, with a person approving what matters. Written scope and price first.'],
  'solutions/real-estate-ai-receptionist': ['AI Receptionist for Real Estate Teams', 'An AI receptionist for real estate answers every call and web inquiry, qualifies buyers and sellers, books viewings and writes to your CRM. See prices.'],
  'how-we-work': ['How We Work: Workflow-to-Value Method', 'Our five steps for every AI project: map the workflow, engineer it, prove it on your data, connect it to your systems, then improve it. Plain and in order.'],
  'pricing': ['AI Automation Pricing | Published Rates', 'Published AI automation prices: $950 pilot, plans $895 to $5,995/mo, AI agents from $499, packages from $690. Book a free strategy call.'],
  'engagements': ['Ways to Work With Us: Pricing and Engagements', 'From a free self-check to a managed system. Published prices where we have them, written quotes everywhere else, and no work or data before the scope.'],
  'assessment': ['AI Opportunity Check: Free Readiness Self-Test', 'Ten questions about one workflow. Get a score and a plain next step. It runs in your browser, nothing is sent and no email is needed.'],
};
export const oceanPages = [
  { key: 'solutions', kind: 'ocean-hub', name: 'Solutions', faq: hubFaq },
  ...solutions.map((s) => ({ key: `solutions/${s.id}`, kind: 'ocean-solution', name: s.name, faq: s.faq, parent: ['Solutions', 'solutions'] })),
  { key: 'solutions/real-estate-ai-receptionist', kind: 'ocean-solution', name: 'AI receptionist for real estate', faq: realEstate.faq, parent: ['Solutions', 'solutions'] },
  { key: 'how-we-work', kind: 'ocean-page', name: 'How we work', faq: [] },
  { key: 'engagements', kind: 'ocean-page', name: 'Ways to work with us', faq: [] },
  { key: 'pricing', kind: 'ocean-page', name: 'Pricing', faq: [] },
  { key: 'assessment', kind: 'ocean-page', name: 'AI Opportunity Check', faq: [] },
];
export const oceanMeta = (key) => (T[key] ? { title: `${T[key][0]} | ${site.name}`, description: T[key][1] } : null);
