// Renders the product, partner and industry pages. Content lives in src/products.mjs.
import * as D from './data.mjs';
import { esc, ic, faqList, painList, mail, stageShell, narr } from './render.mjs';
import { viz } from './viz.mjs';
import { products, byslug, indBySlug, partners, industries, tiersOf, PRICE_NOTE, hub } from './products.mjs';

const { site, money } = D;
const quote = (what) => `<a class="btn btn-brass" href="#contact" data-pick="ai-agents">Request a quote</a><a class="btn btn-ghost" href="${site.book}" target="_blank" rel="noopener">Book a call</a>`;
const ul = (items, icon = 'check') => `<ul class="lp-list">${items.map((x) => `<li>${ic(icon, 'sm')}<span>${esc(x)}</span></li>`).join('')}</ul>`;
const steps = (items) => `<ol class="lp-steps">${items.map((s, i) => `<li><span class="n">${i + 1}</span><div><h3>${esc(s[0])}</h3><p>${esc(s[1])}</p></div></li>`).join('')}</ol>`;
const dialog = (lines) => `<figure class="lp-demo" aria-label="Illustrative example"><figcaption>Illustrative example. A written simulation, not a recording of a real client.</figcaption><ul>${lines.map((l) => `<li><b>${esc(l[0])}</b><span>${esc(l[1])}</span></li>`).join('')}</ul></figure>`;
const cardList = (items) => `<div class="lp-cards">${items.map((b) => `<div class="lp-card"><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join('')}</div>`;
const crumbs = (mid, name) => `<div class="wrap crumbs"><nav aria-label="Breadcrumb"><ol><li><a href="#top">Home</a></li>${mid.map((m) => `<li><a href="${m[1]}">${esc(m[0])}</a></li>`).join('')}<li aria-current="page">${esc(name)}</li></ol></nav></div>`;
const sec = (tone, id, h, inner, sub = '') => `<section class="sec tone-${tone} lp-sec" aria-labelledby="${id}"><div class="wrap"><h2 class="h-md" id="${id}">${esc(h)}</h2>${sub ? `<p class="sec-sub">${esc(sub)}</p>` : ''}${inner}</div></section>`;
const relCard = (href, icon, name, note) => `<li><a href="${href}">${ic(icon)}<span class="pn">${esc(name)}</span><span class="pp">${esc(note)}</span></a></li>`;
const hero = (kick, h1, def, icon) => `<section class="sec tone-a lp-hero"><div class="wrap"><p class="svc-kick">${ic(icon)}<span>${esc(kick)}</span></p><h1 class="h-lg">${esc(h1)}</h1><p class="lp-def">${esc(def)}</p><div class="cta-row">${quote()}</div></div></section>`;
const closing = (name) => `<section class="sec tone-b lp-sec"><div class="wrap"><div class="svc-cta lp-cta"><h2>Ready to talk about ${esc(name)}?</h2><p>Tell us what you have in mind. You get a written scope, what is included, what is not, and the price, before any work starts.</p><div class="cta-row">${quote()}</div><a class="textlink" href="${mail(name, 'your ' + name + ' service')}">Email us instead</a></div></div></section>`;

const usd = (n) => '$' + n.toLocaleString('en-US');
const heroStage = (kick, h1, def, icon, p) => `<section class="sec tone-a lp-hero"><div class="wrap lp-hero-grid"><div class="lp-hero-copy"><p class="svc-kick">${ic(icon)}<span>${esc(kick)}</span></p><h1 class="h-lg">${esc(h1)}</h1><p class="lp-def">${esc(def)}</p><p class="lp-from"><span>Starter from</span><b>${usd(p.price.setup)}</b><span>setup, then ${usd(p.price.monthly)} a month</span></p><div class="cta-row">${quote()}<a class="btn btn-ghost" href="#p-price">See all four levels</a></div></div>${stageShell(p.name, viz(p.viz, 4), 4, narr(p.story), 2800)}</div></section>`;
export const tierGrid = (p) => `<div class="pt-grid">${tiersOf(p.slug).map((t) => `<article class="pt rv"><span class="meter" aria-hidden="true"><i></i><i></i><i></i><i></i></span><h3>${t.name}</h3><p class="fit">${esc(t.fit)}</p><div class="pt-nums"><div><span>Setup fee, once</span><b>${usd(t.setup)}</b></div><div><span>Monthly retainer</span><b>${usd(t.monthly)}</b></div><div class="tot"><span>First month total</span><b>${usd(t.first)}</b></div></div><ul>${t.items.map((x) => `<li>${ic('check', 'sm')}<span>${esc(x)}</span></li>`).join('')}</ul><a class="btn ${t.name === 'Standard' ? 'btn-brass' : 'btn-ghost'}" href="#contact" data-pick="ai-agents" data-note="the ${t.name} level of ${esc(p.name)}">Ask about ${t.name}</a></article>`).join('')}</div>`;
export const railHtml = () => `<div class="ar-rail" data-rail aria-roledescription="carousel" aria-label="Ten AI agents"><div class="ar-track" tabindex="0" aria-label="AI agents, scroll sideways">${products.map((p, k) => `<a class="ar-card" href="products/${p.slug}/" aria-label="${esc(p.name)}, ${k + 1} of ${products.length}"><span class="ar-ic">${ic(p.icon, 'lg')}</span><span class="br">${esc(p.brand)}</span><h3>${esc(p.name)}</h3><p>${esc(p.blurb)}</p><span class="ar-price"><span>Starter from<br><b>${usd(p.price.setup)}</b> setup</span><span><b>${usd(p.price.monthly)}</b>/mo</span></span><span class="ar-go">See how it works ${ic('arrow')}</span></a>`).join('')}</div>
<div class="ar-foot"><div class="ar-bar" aria-hidden="true"><i data-rail-bar></i></div><div class="ar-ctl"><button class="ar-prev" type="button" data-rail-prev aria-label="Previous agents">${ic('arrow')}</button><button class="ar-play" type="button" data-rail-play aria-pressed="false" aria-label="Pause the slider"><span class="gl" aria-hidden="true"></span></button><button class="ar-next" type="button" data-rail-next aria-label="Next agents">${ic('arrow')}</button></div></div></div>`;
const chev = '<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
const fxTile = (tone, id, h, sub, p, links) => `<section class="sec fx ${tone}" id="${id}" aria-labelledby="${id}-h"><div class="wrap fx-in"><h2 id="${id}-h">${esc(h)}</h2><p class="fx-sub">${esc(sub)}</p><p class="fx-links">${links.map((slug) => `<a href="products/${slug}/">${esc(byslug[slug].name)} ${chev}</a>`).join('')}</p><div class="fx-stage">${stageShell(p.name, viz(p.viz, 4), 4, narr(p.story), 2800)}</div></div></section>`;
const cfgHtml = () => `<div class="cfg"><div class="cfg-top"><label class="cfg-l" for="cfgAgent">Choose an agent</label><select id="cfgAgent" class="cfg-sel" data-cfg>${products.map((p) => `<option value="${p.slug}">${esc(p.name)}</option>`).join('')}</select></div>${products.map((p, i) => `<div class="cfg-panel" data-agent="${p.slug}"${i ? ' hidden' : ''}><p class="cfg-from">${esc(p.blurb)} <a href="products/${p.slug}/">See how it works ${chev}</a></p>${tierGrid(p)}</div>`).join('')}<p class="pt-note">${esc(PRICE_NOTE)}</p></div>`;
export const hubBody = () => crumbs([], 'AI agents')
  + `<div class="sn" id="subnav"><div class="wrap sn-in"><strong>AI agents</strong><nav aria-label="On this page"><a href="#overview">Overview</a><a href="#highlights">Highlights</a><a href="#plans">Choose your plan</a><a href="#compare">Compare</a><a href="#hub-faq">Questions</a></nav><a class="btn btn-brass sn-cta" href="#contact" data-pick="ai-agents">Book a call</a></div></div>`
  + `<section class="sec hx" id="overview" aria-labelledby="hx-h"><div class="wrap hx-in"><p class="hx-kick">${esc('AI agents by eXPRTSOL')}</p><h1 id="hx-h">${esc(hub.h1)}</h1><p class="hx-def">${esc(hub.def)}</p><p class="hx-cta"><a class="btn btn-brass" href="#plans">Choose your plan</a><a class="fx-link" href="#compare">Compare all ten ${chev}</a></p><p class="hx-from">Starter from <b>${usd(Math.min(...products.map((p) => p.price.setup)))}</b> setup, then <b>${usd(Math.min(...products.map((p) => p.price.monthly)))}</b> a month.</p><div class="hx-stage">${stageShell(byslug['ai-voice-receptionist'].name, viz(byslug['ai-voice-receptionist'].viz, 4), 4, narr(byslug['ai-voice-receptionist'].story), 2800)}</div></div></section>`
  + `<section class="sec agents-rail aghl" id="highlights" aria-labelledby="hub-rail"><div class="wrap"><h2 class="hl-h" id="hub-rail">Get the highlights.</h2><div class="hl-rail">${railHtml()}</div></div></section>`
  + fxTile('fx-l', 'fx-calls', 'Every call and message answered.', 'Voice, WhatsApp and support agents that reply in seconds, ask your intake questions and hand over what they cannot do.', byslug['ai-whatsapp-agent'], ['ai-voice-receptionist', 'ai-whatsapp-agent', 'ai-customer-support'])
  + fxTile('fx-d', 'fx-leads', 'From first question to booked visit.', 'Qualify every lead, score it, route it to the right person and put the appointment in your calendar.', byslug['ai-lead-qualification'], ['ai-lead-qualification', 'ai-appointment-booking', 'ai-sales-development'])
  + fxTile('fx-l', 'fx-ops', 'The back office, running itself.', 'Connect your tools, read the paperwork, onboard new people and keep an approval step wherever it matters.', byslug['ai-document-processing'], ['ai-workflow-automation', 'ai-document-processing', 'ai-employee-onboarding'])
  + fxTile('fx-d', 'fx-data', 'Know what changed, and why.', 'Recurring reports built from your own data, with a plain explanation of what moved.', byslug['ai-business-intelligence'], ['ai-business-intelligence'])
  + `<section class="sec agplans" id="plans" aria-labelledby="plans-h"><div class="wrap"><h2 class="hl-h" id="plans-h">Choose your plan.</h2><p class="agplans-sub">Every agent comes in four levels. Pick an agent to see setup, monthly and first-month prices.</p>${cfgHtml()}</div></section>`
  + `<section class="sec agcmp" id="compare" aria-labelledby="cmp-h"><div class="wrap"><h2 class="hl-h" id="cmp-h">Compare the lineup.</h2><p class="agplans-sub">Starter prices for all ten agents. Higher levels are shown on each agent page.</p><div class="pr-wrap"><table class="pr-table"><thead><tr><th scope="col">AI agent</th><th scope="col">What it does</th><th scope="col">Setup fee</th><th scope="col">Monthly fee</th><th scope="col">First month total</th></tr></thead><tbody>${products.map((p) => `<tr><th scope="row"><a href="products/${p.slug}/">${esc(p.name)}</a></th><td>${esc(p.blurb)}</td><td>${usd(p.price.setup)}</td><td>${usd(p.price.monthly)}</td><td>${usd(p.price.setup + p.price.monthly)}</td></tr>`).join('')}</tbody></table></div><p class="pt-note">${esc(PRICE_NOTE)}</p></div></section>`
  + sec('b', 'hub-faq', 'Questions about pricing', faqList(hub.faq))
  + closing('an AI agent');

export const productBody = (p) => {
  const svc = D.services.find((s) => s.id === p.svc), pkg = D.solutions.find((s) => s.id === p.pkg);
  const rel = p.related.map((r) => byslug[r]);
  const inds = (p.industries || []).map((i) => indBySlug[i]);
  return crumbs([['AI agents', 'products/']], p.name) + heroStage(p.brand + ' by eXPRTSOL', p.h1, p.def, p.icon, p)
    + sec('b', 'p-prob', `Problems ${p.name} is built to remove`, painList(p.problems))
    + sec('a', 'p-use', 'What it does for your business', ul(p.uses))
    + sec('b', 'p-del', 'What you receive', ul(p.deliver, 'layers'))
    + sec('a', 'p-how', 'How a project runs', steps(p.how))
    + sec('b', 'p-int', 'Integrations we scope', ul(p.integ, 'plug'), 'We confirm exactly which of these apply to you at scoping. Some need a custom connector.')
    + sec('a', 'p-scope', 'Scope and limits', `<div class="lp-two"><div><h3>It does</h3>${ul(p.does)}</div><div><h3>It does not</h3>${ul(p.doesnt, 'x')}</div></div>`)
    + sec('b', 'p-safe', 'Safeguards and human escalation', ul(p.safe, 'shield'))
    + sec('a', 'p-ben', 'Benefits you can expect', cardList(p.benefits), 'Results vary by business. We do not promise specific numbers.')
    + sec('b', 'p-demo', 'See how a conversation might go', dialog(p.demo))
    + sec('a', 'p-price', `${p.name} pricing: four levels`, tierGrid(p) + `<p class="pt-note">${esc(PRICE_NOTE)}${svc ? ` Need something beyond these levels? See our <a href="services/${svc.id}/">${esc(svc.name)}</a> service.` : ''}${pkg ? ` A fixed-scope alternative: <a href="packages/${pkg.id}/">${esc(pkg.name)}</a>.` : ''}</p>`, 'One-time setup, then a monthly retainer. Starting prices. A written scope confirms the final price.')
    + sec('b', 'p-faq', `Questions about ${p.name}`, faqList(p.faq))
    + sec('a', 'p-more', 'Related AI agents and pages', `<ul class="rel-grid">${rel.map((r) => relCard(`products/${r.slug}/`, r.icon, r.name, r.brand)).join('')}${inds.map((i) => relCard(`industries/${i.slug}/`, i.icon, i.name, 'Industry')).join('')}${relCard('products/', 'bot', 'All ten AI agents and pricing', 'Overview')}${relCard('services/ai-agents/', 'bot', 'Custom AI agent development', 'Service')}${svc ? relCard(`services/${svc.id}/`, svc.icon, svc.name, 'from ' + money(svc.from)) : ''}</ul>`)
    + closing(p.name);
};

export const industryBody = (i) => crumbs([['Industries', '#industries']], i.name) + hero('Industry', i.h1, i.def, i.icon)
  + sec('b', 'i-pain', 'Where the work slips', painList(i.pains))
  + sec('a', 'i-flow', 'How an inquiry is handled', steps(i.flow))
  + sec('b', 'i-prod', 'AI agents that fit', `<ul class="rel-grid">${i.products.map((s) => relCard(`products/${s}/`, byslug[s].icon, byslug[s].name, byslug[s].brand)).join('')}</ul>`)
  + sec('a', 'i-lim', 'Limits we set up front', ul(i.limits, 'shield'))
  + sec('b', 'i-faq', `Questions from ${i.name.toLowerCase()} teams`, faqList(i.faq))
  + closing(i.name);

export const partnersBody = () => { const t = partners; return crumbs([], 'Partners') + hero('Partner program', t.h1, t.def, 'layers')
  + sec('b', 'w-who', 'Who this is for', ul(t.who, 'user'))
  + sec('a', 'w-off', 'What we can build for your clients', ul(t.offer, 'bot'), 'These map to our ten AI agents and twelve services.')
  + sec('b', 'w-how', 'How a partnership works', steps(t.how))
  + sec('a', 'w-terms', 'Terms and what we do not promise', ul(t.terms, 'lock'))
  + sec('b', 'w-faq', 'Partner questions', faqList(t.faq))
  + `<section class="sec tone-a lp-sec"><div class="wrap"><ul class="rel-grid">${products.slice(0, 6).map((r) => relCard(`products/${r.slug}/`, r.icon, r.name, r.brand)).join('')}</ul></div></section>`
  + `<section class="sec tone-b lp-sec"><div class="wrap"><div class="svc-cta lp-cta"><h2>Request partner terms</h2><p>Tell us about your agency and the clients you have in mind. We reply with written terms.</p><div class="cta-row"><a class="btn btn-brass" href="#contact" data-pick="ai-agents">Request partner terms</a><a class="btn btn-ghost" href="${site.book}" target="_blank" rel="noopener">Book a call</a></div></div></div></section>`; };

export const faqOf = (key) => { const [k, id] = key.split('/'); return k === 'products' ? byslug[id].faq : k === 'industries' ? indBySlug[id].faq : partners.faq; };

/* ---------- home page: Explore the lineup (Apple-style rows of tiles for services, packages and industries) ---------- */
const luCard = (k, href, icon, kicker, name, text, price, more = 'Learn more') => `<a class="ar-card lu-card ${k % 2 ? 'lu-d' : 'lu-l'}" href="${href}"><span class="ar-ic">${ic(icon, 'lg')}</span><span class="br">${esc(kicker)}</span><h4>${esc(name)}</h4><p>${esc(text)}</p><span class="lu-price">${price ? esc(price) : '&nbsp;'}</span><span class="ar-go">${more} ${ic('arrow')}</span></a>`;
const luRow = (id, title, sub, label, cards) => `<div class="lu-row" id="${id}"><div class="wrap"><div class="lu-head"><div><h3>${esc(title)}</h3><p>${esc(sub)}</p></div><div class="ar-ctl"><button class="ar-prev" type="button" data-rail-prev aria-label="Previous ${label}">${ic('arrow')}</button><button class="ar-next" type="button" data-rail-next aria-label="Next ${label}">${ic('arrow')}</button></div></div><div class="ar-rail" data-rail data-manual aria-roledescription="carousel" aria-label="${esc(title)}"><div class="ar-track" tabindex="0" aria-label="${esc(title)}, scroll sideways">${cards.join('')}</div></div></div></div>`;
export const lineupHtml = () => {
  const svcs = D.services.map((s, k) => luCard(k, `services/${s.id}/`, s.icon, s.group === 'A' ? 'Build' : 'Automate', s.name, s.blurb, `From ${money(s.from)}`));
  const pkgs = D.solutions.map((s, k) => luCard(k, `packages/${s.id}/`, s.icon, 'AI package', s.name, s.summary, `${s.prefix ? s.prefix + ' ' : 'From '}${money(s.price)}`.replace('From from', 'From')));
  const inds = [luCard(0, '#concierge', 'building', 'Flagship', 'Real estate', 'Answer every inquiry before it goes elsewhere.', 'AI Lead Concierge', 'See the concierge'),
    ...industries.map((i, k) => luCard(k + 1, `industries/${i.slug}/`, i.icon, 'Industry', i.name, i.def.split('. ')[0].replace(/\.$/, '') + '.', '')),
    luCard(0, 'partners/', 'layers', 'Partners', 'White label program', 'Resell eXPRTSOL agents under your own brand.', '')];
  return `<section class="sec lineup" id="lineup" aria-labelledby="lu-h"><div class="wrap lu-intro"><h2 id="lu-h">Explore the lineup.</h2><p>Services, ready-made packages and industry solutions. Open any tile to see exactly what you get and what it costs.</p></div>`
    + luRow('services', 'Services', 'Twelve ways to build and automate with us.', 'services', svcs)
    + luRow('solutions', 'AI packages', 'Fixed-scope starting points with a fixed price.', 'packages', pkgs)
    + luRow('industries', 'Industries and partners', 'Where the agents already fit.', 'industries', inds)
    + `</section>`;
};
