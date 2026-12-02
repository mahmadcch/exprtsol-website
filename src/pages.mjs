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
export const hubBody = () => crumbs([], 'AI agents')
  + `<section class="sec tone-a lp-hero"><div class="wrap"><p class="svc-kick">${ic('bot')}<span>AI agents by eXPRTSOL</span></p><h1 class="h-lg">${esc(hub.h1)}</h1><p class="lp-def">${esc(hub.def)}</p><div class="cta-row">${quote()}</div></div></section>`
  + `<section class="sec tone-b agents-rail" aria-labelledby="hub-rail"><div class="wrap"><h2 class="h-md" id="hub-rail">All ten agents</h2><p class="sec-sub">Open any card to see an animated walkthrough and the four pricing levels.</p><div style="margin-top:20px">${railHtml()}</div></div></section>`
  + sec('a', 'hub-price', 'Starter pricing at a glance', `<div class="pr-wrap"><table class="pr-table"><thead><tr><th scope="col">AI agent</th><th scope="col">Setup fee</th><th scope="col">Monthly fee</th><th scope="col">First month total</th></tr></thead><tbody>${products.map((p) => `<tr><td><a href="products/${p.slug}/">${esc(p.name)}</a></td><td>${usd(p.price.setup)}</td><td>${usd(p.price.monthly)}</td><td>${usd(p.price.first)}</td></tr>`).join('')}</tbody></table></div><p class="pt-note">${esc(PRICE_NOTE)}</p>`, 'These are Starter prices. Standard, Advanced and Premium are shown on each agent page.')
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
