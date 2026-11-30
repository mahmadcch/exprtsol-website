// Renders the product, partner and industry pages. Content lives in src/products.mjs.
import * as D from './data.mjs';
import { esc, ic, faqList, painList, mail } from './render.mjs';
import { products, byslug, indBySlug, partners, industries } from './products.mjs';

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

export const productBody = (p) => {
  const svc = D.services.find((s) => s.id === p.svc), pkg = D.solutions.find((s) => s.id === p.pkg);
  const rel = p.related.map((r) => byslug[r]);
  const inds = (p.industries || []).map((i) => indBySlug[i]);
  return crumbs([['Products', '#catalog']], p.name) + hero(p.brand + ' by eXPRTSOL', p.h1, p.def, p.icon)
    + sec('b', 'p-prob', `Problems ${p.name} is built to remove`, painList(p.problems))
    + sec('a', 'p-use', 'What it does for your business', ul(p.uses))
    + sec('b', 'p-del', 'What you receive', ul(p.deliver, 'layers'))
    + sec('a', 'p-how', 'How a project runs', steps(p.how))
    + sec('b', 'p-int', 'Integrations we scope', ul(p.integ, 'plug'), 'We confirm exactly which of these apply to you at scoping. Some need a custom connector.')
    + sec('a', 'p-scope', 'Scope and limits', `<div class="lp-two"><div><h3>It does</h3>${ul(p.does)}</div><div><h3>It does not</h3>${ul(p.doesnt, 'x')}</div></div>`)
    + sec('b', 'p-safe', 'Safeguards and human escalation', ul(p.safe, 'shield'))
    + sec('a', 'p-ben', 'Benefits you can expect', cardList(p.benefits), 'Results vary by business. We do not promise specific numbers.')
    + sec('b', 'p-demo', 'See how a conversation might go', dialog(p.demo))
    + sec('a', 'p-price', 'Pricing', `<p class="lp-price">${esc(p.brand)} is priced to your scope: volume, channels and integrations. Request a quote and you receive a written scope and price before any work starts.${svc ? ` For reference, our published <a href="services/${svc.id}/">${esc(svc.name)}</a> service starts at <b class="mono">${money(svc.from)}</b>.` : ''}${pkg ? ` A fixed-scope option, <a href="packages/${pkg.id}/">${esc(pkg.name)}</a>, starts at <b class="mono">${pkg.prefix}${money(pkg.price)}</b>.` : ''}</p><div class="cta-row">${quote()}</div>`)
    + sec('b', 'p-faq', `Questions about ${p.name}`, faqList(p.faq))
    + sec('a', 'p-more', 'Related AI agents and pages', `<ul class="rel-grid">${rel.map((r) => relCard(`products/${r.slug}/`, r.icon, r.name, r.brand)).join('')}${inds.map((i) => relCard(`industries/${i.slug}/`, i.icon, i.name, 'Industry')).join('')}${relCard('services/ai-agents/', 'bot', 'Custom AI agent development', 'Service')}${svc ? relCard(`services/${svc.id}/`, svc.icon, svc.name, 'from ' + money(svc.from)) : ''}</ul>`)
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
