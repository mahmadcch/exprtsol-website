// Renderers for every data-driven block. Returns a map of {{placeholder}} -> HTML.
import { csByName } from './case-studies.mjs';
import * as D from './data.mjs';
import { svc, solX } from './svc.mjs';
import { viz } from './viz.mjs';

const { site, money } = D;
export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const enc = encodeURIComponent;
export const ic = (n, cls = '') => `<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const inquiryBody = (what) => `Hello eXPRTSOL,\n\nI am interested in learning more about ${what}.\n\nCompany:\nWebsite:\nLocation:\nTeam size:\nMain challenge:\n\nPlease contact me to discuss the next steps.`;
export const mail = (topic, what) => `mailto:${site.email}?subject=${enc('Inquiry: ' + topic)}&body=${enc(inquiryBody(what || topic))}`;
export const wa = (text) => `${site.wa}?text=${enc(text)}`;
export const brand = '<span class="bn"><i>e</i>XPRTSOL</span>';

export const stageShell = (label, inner, n, narrHtml, interval = 2600, extra = '') => `<div class="stage" data-scene data-steps="${n}" data-interval="${interval}"${extra} aria-label="Animated walkthrough: ${esc(label)}">
  <div class="stage-bar"><span class="dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="stage-t"><span class="pulse" aria-hidden="true"></span><span data-label>${esc(label)}</span></span><button class="scn-toggle" type="button" data-toggle aria-label="Pause or play this animation"><span aria-hidden="true"></span></button></div>
  <div class="stage-body">${inner}</div>
  ${narrHtml}
  <i class="bar" data-bar aria-hidden="true"></i>
</div>`;
export const narr = (steps) => `<ol class="narr">${steps.map((s, k) => `<li><button type="button" data-go="${k + 1}" data-label="${esc(s[0])}"><span class="n">${k + 1}</span><span class="nt"><b>${esc(s[0])}</b>${s[1] ? `<small>${esc(s[1])}</small>` : ''}</span></button></li>`).join('')}</ol>`;
export const faqList = (items) => `<div class="mini-faq">${items.map((f) => `<details class="qa"><summary><span>${esc(f[0])}</span></summary><div class="ans"><p>${esc(f[1])}</p></div></details>`).join('')}</div>`;
export const painList = (items) => `<ul class="pain">${items.map((p) => `<li>${ic('x', 'sm')}<span>${esc(p)}</span></li>`).join('')}</ul>`;
export const gTitle = (g) => D.groups[g].title;

// ---------- 12 services ----------
const tierCard = (s, t, lv, k) => {
  const price = t.price || s.from, time = t.time || s.time;
  const pkg = k === 0 && s.pkg ? D.solutions.find((x) => x.id === s.pkg) : null;
  return `<article class="tier rv${lv === 2 ? ' mid' : ''}" style="--lv:${lv}">
    <header><span class="meter" aria-hidden="true"><i></i><i></i><i></i></span><h4>${t.n}</h4><p class="fit">${esc(t.fit)}</p></header>
    <p class="tprice"><small>${k === 0 && !s.pkg ? 'from' : 'from'}</small><b class="mono">${money(price)}</b></p>
    <p class="ttime">${time ? esc(time) : 'Timeline set in your written scope'}</p>
    <ul>${t.items.map((x) => `<li>${ic('check', 'sm')}<span>${esc(x)}</span></li>`).join('')}</ul>
    ${t.note ? `<p class="tnote">${esc(t.note)}</p>` : ''}
    ${pkg ? `<p class="tnote"><a class="textlink" href="#sol-${pkg.id}">See the ${esc(pkg.name)} package</a></p>` : ''}
    <a class="btn ${lv === 2 ? 'btn-brass' : 'btn-ghost'}" href="#contact" data-pick="${s.id}" data-note="the ${t.n} tier of ${esc(s.name)}">Ask about ${t.n}</a>
  </article>`;
};
export const svcSection = (s, k) => {
  const c = svc[s.id];
  const nodes = c.viz.t === 'flow' ? 4 : 4;
  const stage = stageShell(s.name, viz(c.viz, 4), nodes, narr(c.story));
  return `<section class="sec svc-sec tone-${k % 2 ? 'b' : 'a'}${k % 2 ? ' flip' : ''}" id="svc-${s.id}" aria-labelledby="h-${s.id}">
  <div class="wrap">
    <div class="svc-top">
      <div class="svc-copy rv">
        <p class="svc-kick">${ic(s.icon)}<span>${esc(gTitle(s.group))}</span></p>
        <h3 class="h-md" id="h-${s.id}">${esc(s.name)}</h3>
        <p class="promise">${esc(c.promise)}</p>
        <div class="pain-box"><h4>Sound familiar?</h4>${painList(c.pain)}</div>
        <p class="svc-from">Starts at <b class="mono">${money(s.from)}</b>${s.time ? ` <span>· ${esc(s.time)}</span>` : ''}</p>
        <p class="svc-result">${ic('check')}<span>${esc(c.result)}</span></p>
        <a class="textlink" href="services/${s.id}/">Open the ${esc(s.name)} page</a>
      </div>
      ${stage}
    </div>
    <div class="tiers-head rv"><h4>What each level gets you</h4><p>Three ways to start. Prices are starting points. Final scope and price are confirmed in a written proposal.</p></div>
    <div class="tiers">${c.tiers.map((t, i) => tierCard(s, t, i + 1, i)).join('')}</div>
    <div class="svc-bottom">
      <div class="rv"><h4 class="sub-h">Questions we hear about ${esc(s.name)}</h4>${faqList(c.faq)}</div>
      <aside class="svc-cta rv"><h4>Ready to talk about ${esc(s.name)}?</h4><p>Tell us what you have in mind. You get a written scope with what is included, what is not, and the price, before any work starts.</p>
        <div class="cta-row"><a class="btn btn-brass" href="#contact" data-pick="${s.id}">Send a brief</a><a class="btn btn-ghost" href="${site.book}" target="_blank" rel="noopener">Book a call</a></div>
        <a class="textlink" href="${mail(s.name, 'your ' + s.name + ' service')}" data-pick="${s.id}">Email about ${esc(s.name)}</a></aside>
    </div>
  </div>
</section>`;
};
const services_sections = ['A', 'B'].map((g) => `<div class="svc-band" id="band-${g}"><div class="wrap"><div class="band-head rv"><p class="eyebrow">${g === 'A' ? 'Part one' : 'Part two'}</p><h3 class="h-lg">${esc(gTitle(g))}</h3><p class="sec-sub">${esc(D.groups[g].note)}</p></div></div>${D.services.filter((s) => s.group === g).map((s) => svcSection(s, D.services.indexOf(s))).join('')}</div>`).join('');
const svc_picker = ['A', 'B'].map((g) => `<div class="pick-col"><h3>${esc(gTitle(g))}</h3><ul>${D.services.filter((s) => s.group === g).map((s) => `<li><a href="#svc-${s.id}">${ic(s.icon)}<span class="pn">${esc(s.name)}</span><span class="pp mono">from ${money(s.from)}</span></a></li>`).join('')}</ul></div>`).join('');
const nav_services = ['A', 'B'].map((g) => `<div><p class="dd-h">${g === 'A' ? 'Software and design' : 'AI and automation'}</p>${D.services.filter((s) => s.group === g).map((s) => `<a href="services/${s.id}/">${esc(s.name)}</a>`).join('')}</div>`).join('');

// ---------- 5 solution packages, each its own section ----------
export const solSection = (s, k) => {
  const x = solX[s.id];
  const stage = stageShell(s.name, viz(x.viz, 4), 4, narr(x.story), 2600);
  return `<section class="sec sol-sec tone-${k % 2 ? 'a' : 'b'}${k % 2 ? '' : ' flip'}" id="sol-${s.id}" aria-labelledby="h-sol-${s.id}">
  <div class="wrap">
    <div class="svc-top">
      <div class="svc-copy rv">
        <p class="svc-kick">${ic(s.icon)}<span>AI package</span></p>
        <h3 class="h-md" id="h-sol-${s.id}">${esc(s.name)}</h3>
        <p class="promise">${esc(s.summary)} ${esc(s.body)}</p>
        <div class="pain-box"><h4>Sound familiar?</h4>${painList(x.pain)}</div>
        <p class="price big-price"><span class="amt mono">${s.prefix}${money(s.price)}</span><span class="unit">${esc(s.unit)}</span></p>
        <p class="svc-from"><span>Delivery</span> <b>${esc(s.delivery)}</b></p>
        <a class="textlink" href="packages/${s.id}/">Open the ${esc(s.name)} page</a>
      </div>
      ${stage}
    </div>
    <div class="inex2">
      <div class="inx yes rv"><h4>${ic('check')} Included</h4><ul>${s.included.map((i2) => `<li>${ic('check', 'sm')}<span>${esc(i2)}</span></li>`).join('')}</ul></div>
      <div class="inx no rv"><h4>${ic('x')} Not included</h4><ul>${s.excluded.map((i2) => `<li>${ic('x', 'sm')}<span>${esc(i2)}</span></li>`).join('')}</ul></div>
    </div>
    ${s.note ? `<p class="guard rv">${ic('spark')}<span>${esc(s.note)}</span></p>` : ''}
    <div class="svc-bottom">
      <div class="rv"><h4 class="sub-h">Questions we hear about ${esc(s.name)}</h4>${faqList(x.faq)}</div>
      <aside class="svc-cta rv"><h4>Start with ${esc(s.name)}</h4><p>${esc(s.unit)}, delivered in ${esc(s.delivery)}. A written scope comes first.</p>
        <div class="cta-row"><a class="btn btn-brass" href="#contact" data-pick="${s.id}">Send a brief</a><a class="btn btn-ghost" href="${site.book}" target="_blank" rel="noopener">Book a call</a></div>
        <a class="textlink" href="${mail(s.name, 'your ' + s.name + ' package')}" data-pick="${s.id}">Email about ${esc(s.name)}</a></aside>
    </div>
  </div>
</section>`;
};
const solutions_sections = D.solutions.map(solSection).join('');
const sol_picker = D.solutions.map((s) => `<li><a href="#sol-${s.id}">${ic(s.icon)}<span class="pn">${esc(s.name)}</span><span class="pp mono">${s.prefix}${money(s.price)}</span></a></li>`).join('');

// ---------- products ----------
const svc_products = D.services.map((s) => `<article class="prod2 rv"><div class="p2-vis" aria-hidden="true"><i></i><i></i>${ic(s.icon, 'lg')}</div>
  <div class="p2-body"><span class="status">Available</span><h3>${esc(s.name)}</h3><p class="cat">${esc(gTitle(s.group))}</p><p>${esc(s.blurb)}</p>
  <p class="p2-price"><span class="mono">from ${money(s.from)}</span>${s.time ? `<span>${esc(s.time)}</span>` : ''}</p>
  <a class="textlink" href="#svc-${s.id}">See the three levels</a> <a class="textlink" href="services/${s.id}/">Full page</a></div></article>`).join('');

// ---------- flagship plans ----------
const plan_cards = D.plans.map((p) => {
  const pct = Math.round(Math.sqrt(p.minutes / 10000) * 100);
  const primary = p.id === 'pilot'
    ? `<a class="btn btn-brass" href="${site.book}" target="_blank" rel="noopener">${p.cta}</a>`
    : `<a class="btn ${p.featured ? 'btn-brass' : 'btn-ghost'}" href="#contact" data-pick="ai-real-estate-concierge" data-note="the ${esc(p.name)} plan of the AI Real Estate Lead Concierge">${p.cta}</a>`;
  return `<article class="plan rv${p.featured ? ' feat' : ''}" style="--pct:${pct}%">
    ${p.featured ? '<span class="plan-badge">Featured plan</span>' : ''}
    <h3>${esc(p.name)}</h3>
    <p class="price"><span class="amt mono">${money(p.price)}</span><span class="unit">${esc(p.unit)}</span></p>
    <div class="pm"><div class="pm-bar" aria-hidden="true"><i></i></div><p class="mins"><b class="mono">${p.minutes.toLocaleString('en-US')}</b> voice minutes${p.id === 'pilot' ? '' : ' per month'}</p></div>
    <ul>${p.features.filter((f) => !/voice minutes/i.test(f)).map((f) => `<li>${ic('check', 'sm')}${esc(f)}</li>`).join('')}</ul>
    <p class="fit"><b>Best for</b> ${esc(p.fit)}</p>
    <div class="plan-cta">${primary}<a class="textlink" href="${mail('AI Real Estate Lead Concierge, ' + p.name, 'the ' + p.name + ' plan of your AI Real Estate Lead Concierge')}">Email about this package</a></div>
  </article>`;
}).join('');
const cmp_head = D.plans.map((p) => `<th scope="col"${p.featured ? ' class="hi"' : ''}>${p.compare}</th>`).join('');
const row = (label, fn) => `<tr><th scope="row">${label}</th>${D.plans.map((p) => `<td${p.featured ? ' class="hi"' : ''}>${fn(p)}</td>`).join('')}</tr>`;
const cmp_rows = [
  row('Price', (p) => `<span class="mono">${money(p.price)}</span> ${esc(p.unit)}`),
  row('Voice minutes', (p) => `<span class="mono">${p.minutes.toLocaleString('en-US')}</span>${p.id === 'pilot' ? '' : ' per month'}`),
  row('Included', (p) => esc(p.capabilities)),
  row('Reporting', (p) => esc(p.reporting)),
  row('Best for', (p) => esc(p.fit)),
].join('');
const terms = D.terms.map((t) => `<li>${ic('check', 'sm')}<span>${esc(t)}</span></li>`).join('');

// ---------- workflow (text side; visuals live in the part file) ----------
const wf_rail = D.workflow.map((w, i) => `<li><button type="button" data-go="${i + 1}" data-label="${w.k}"><span class="n">${i + 1}</span><b>${w.k}</b></button></li>`).join('');
const wf_details = D.workflow.map((w, i) => `<article class="wfd" data-s="${i + 1}" data-only><h3>${w.k}</h3><p class="t">${esc(w.t)}</p><p>${esc(w.body)}</p><p class="whyline">${ic('check', 'sm')}<span><b>Why it matters.</b> ${esc(w.why)}</span></p></article>`).join('');

// ---------- industries ----------
const tabBtns = (prefix, items, label, extra = () => '') => items.map((it, i) => `<button role="tab" type="button" id="${prefix}-t-${i}" aria-controls="${prefix}-p-${i}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${label(it)}${extra(it)}</button>`).join('');
const ind_tabs = tabBtns('ind', D.industries, (x) => `${esc(x.name)}`, (x) => x.flagship ? '<em>Flagship product</em>' : '');
const ind_panels = D.industries.map((x, i) => `<div class="tab-panel${i ? '' : ' on'}" role="tabpanel" id="ind-p-${i}" aria-labelledby="ind-t-${i}"${i ? ' hidden' : ''}>
  <h3>${esc(x.head)}</h3>
  <div class="ind-cols"><div><h4>Challenges</h4><ul>${x.challenges.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div><div><h4>Workflows we build</h4><ul>${x.workflows.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div></div>
  <ol class="flowstrip sm" aria-label="Example workflow">${x.workflows.map((f, k) => `<li style="--i:${k}"><span>${esc(f)}</span></li>`).join('')}<i class="dot" aria-hidden="true"></i></ol>
  <div class="rec"><div><h4>Recommended solutions</h4><ul class="chips">${x.solutions.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div><div><h4>Software services</h4><ul class="chips">${x.services.map((c) => `<li>${esc(c)}</li>`).join('')}</ul></div></div>
  <p class="guard">${ic('shield')}<span>${esc(x.caveat)}</span></p>
  <div class="cta-row">${x.flagship ? `<a class="btn btn-brass" href="#concierge">See the Lead Concierge ${ic('arrow')}</a>` : ''}<a class="btn btn-ghost" href="about/#pricing">See pricing</a><a class="textlink" href="${mail(x.name, 'your work for ' + x.name)}" data-pick="${x.id}">Email about ${esc(x.name)}</a></div>
</div>`).join('');

// ---------- demos: a system log beside a live mini interface ----------
const demoSys = {
  enquiry: ['Question received on the website', 'Matched to an approved FAQ answer', 'Urgent case detected by a rule', 'Owner alerted with the customer’s details'],
  invoice: ['Document classified as a supplier invoice', 'Fields extracted and scored', 'Rule check: lines do not add up to the total', 'Routed to the accounts review queue'],
  policy: ['Question received from the staff portal', 'Found in the leave policy, section 4', 'Country not covered by the documents', 'Escalated to HR with the context attached'],
  insurance: ['Three documents received and read', 'Insured details, limits and periods extracted', 'Conflict found between two policy periods', 'Reviewer resolves, approves and exports'],
};
const demoUI = {
  enquiry: (d) => viz({ t: 'chat', lines: [['me', d.steps[0].t], ['ai', d.steps[1].t], ['me', d.steps[2].t], ['flag', d.steps[3].t]] }),
  policy: (d) => viz({ t: 'chat', lines: [['me', d.steps[0].t], ['ai', d.steps[1].t], ['me', d.steps[2].t], ['flag', d.steps[3].t]] }),
  invoice: () => viz({ t: 'docs', title: 'Supplier invoice', rows: ['Supplier', 'Date', 'Lines', 'Total'], flag: 'Total does not match the lines', sub: 'Sent to an accounts reviewer' }),
  insurance: () => viz({ t: 'docs', title: 'Broker submission', rows: ['Insured', 'Limits', 'Periods', 'Documents'], flag: 'Policy periods conflict', sub: 'Reviewer resolves and exports' }),
};
const demo_tabs = tabBtns('dm', D.demos, (d) => `${ic(d.icon)}${esc(d.name)}`);
const demo_panels = D.demos.map((d, i) => `<div class="tab-panel${i ? '' : ' on'}" role="tabpanel" id="dm-p-${i}" aria-labelledby="dm-t-${i}"${i ? ' hidden' : ''}>
  <div class="dm2" data-scene data-steps="4" data-interval="2400" aria-label="Animated demo: ${esc(d.name)}">
    <div class="dm2-log">
      <p class="dm-sum">${esc(d.summary)}</p>
      <ol>${demoSys[d.id].map((t, k) => `<li class="k-${d.steps[k].k}" data-s="${k + 1}"><b>${esc(d.steps[k].who)}</b><span>${esc(t)}</span></li>`).join('')}</ol>
      <div class="dm-foot"><span class="fine">Sample data. Scripted walkthrough.</span><button class="scn-toggle" type="button" data-toggle aria-label="Pause or play this animation"><span aria-hidden="true"></span></button></div>
    </div>
    <div class="dm2-ui">${demoUI[d.id](d)}</div>
    <i class="bar" data-bar aria-hidden="true"></i>
  </div></div>`).join('');

// ---------- work ----------
const pv = { Healthcare: 'wave', Hiring: 'match', Knowledge: 'docs', 'Marketing automation': 'mail', 'Public sector': 'list', 'AI product': 'avatar', 'Computer vision': 'scan', 'Conversational AI': 'bubbles', 'Care and support': 'pulse', Search: 'search' };
const pvHtml = (kind) => ({
  wave: '<div class="pv-wave">' + '<i></i>'.repeat(16) + '</div>',
  match: '<div class="pv-match"><b></b><b></b><b></b><s></s><s></s><s></s><u></u><u></u><u></u></div>',
  docs: '<div class="pv-docs"><i></i><i></i><i></i><em></em></div>',
  mail: '<div class="pv-mail"><i></i><i class="s"></i><i></i><i class="s"></i><span></span></div>',
  list: '<div class="pv-list"><i></i><i></i><i></i><i></i></div>',
  avatar: '<div class="pv-avatar"><span></span><i></i><i></i></div>',
  scan: '<div class="pv-scan"><b></b><b></b><s></s></div>',
  bubbles: '<div class="pv-bub"><i></i><i class="r"></i><i></i></div>',
  pulse: '<div class="pv-pulse"><svg viewBox="0 0 120 40" aria-hidden="true"><path d="M0 20h28l6-14 8 28 8-22 6 8h36"/></svg></div>',
  search: '<div class="pv-search"><span></span><i></i><i></i><i></i></div>',
}[kind]);
const work_cards = D.projects.filter((p) => !p.draft).map((p) => `<li class="work rv"><div class="work-vis" aria-hidden="true">${pvHtml(pv[p.tag] || 'docs')}</div><div class="work-body"><p class="wtag">${esc(p.tag)}</p><h3>${esc(p.name)}</h3><p>${esc(p.line)}</p>${p.facts.length ? `<ul class="facts">${p.facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>` : ''}${csByName[p.name] ? `<a class="textlink" href="case-studies/${csByName[p.name].id}/">Read the case study</a> ` : ''}<a class="textlink" href="#contact" data-pick="general" data-note="your project ${esc(p.name)} and whether similar work fits mine">Ask about this project</a></div></li>`).join('');

// ---------- process with approval gates ----------
const proc_rail = D.process.map((p, i) => `<li><button type="button" data-go="${i + 1}" data-label="${esc(p.k)}"><span class="n">${i + 1}</span><b>${esc(p.k)}</b></button><span class="gt" aria-hidden="true">${ic('lock', 'sm')}${ic('check', 'sm')}</span></li>`).join('');
const proc_panels = D.process.map((p, i) => `<article class="pr" data-s="${i + 1}" data-only><div class="pr-head"><span class="pr-n mono">${i + 1}</span><div><h3>${esc(p.k)}</h3><p class="t">${esc(p.purpose)}</p></div></div>
  <div class="pr-tiles"><div class="t1"><small>You provide</small><p>${esc(p.inputs)}</p></div><div class="t2"><small>You receive</small><p>${esc(p.out)}</p></div><div class="t3 gate"><small>${ic('lock', 'sm')} Approval gate</small><p>${esc(p.gate)}</p></div><div class="t4"><small>What happens next</small><p>${esc(p.next)}</p></div></div></article>`).join('');

// ---------- pricing, explained ----------
const calcSvcOptions = `<optgroup label="Services (three levels each)">${D.services.map((s) => { const c = svc[s.id]; return `<option value="${s.id}" data-p1="${s.from}" data-p2="${c.tiers[1].price}" data-p3="${c.tiers[2].price}">${esc(s.name)}</option>`; }).join('')}</optgroup>
<optgroup label="AI packages (fixed scope)">${D.calcPackages.filter((x) => x.id !== 'custom-project').map((x) => `<option value="${x.id}" data-p1="${x.from}" data-fixed="1">${esc(x.name)}${x.exact ? '' : ' (from)'}</option>`).join('')}</optgroup>`;
const calc_addons = D.addons.map((a) => `<label class="chk sm"><input type="checkbox" name="cAdd" value="${a.id}" ${a.quote ? 'data-quote="1"' : `data-min="${a.min}" data-max="${a.max}"`}> <span>${esc(a.name)} <em class="mono">${a.quote ? 'by quote' : money(a.min) + ' to ' + money(a.max)}</em></span></label>`).join('');
const calc_care = D.care.map((c) => `<label class="rad"><input type="radio" name="cCare" value="${c.price}" data-name="${c.name}"> ${c.name} <em class="mono">${money(c.price)}/month</em></label>`).join('');
const starters = D.services.map((s) => s.from);
const price_map = [
  ['Managed AI product', 'AI Real Estate Lead Concierge', `${money(950)} pilot, then ${money(895)} to ${money(5995)} per month`, 'concierge', 'phone'],
  ['AI packages', 'Five fixed scopes', `From ${money(690)} to ${money(4990)}`, 'solutions', 'bot'],
  ['Services', 'Twelve services, three levels each', `Starter from ${money(Math.min(...starters))} to ${money(Math.max(...starters))}`, 'services', 'layers'],
  ['Care and add-ons', 'Keep it running and improving', `Care from ${money(99)} to ${money(599)} per month`, 'calc', 'shield'],
].map((r) => `<a class="pm-card rv" href="#${r[3]}">${ic(r[4], 'lg')}<small>${r[0]}</small><b>${r[1]}</b><span class="mono">${r[2]}</span></a>`).join('');
const pay_html = D.payment.map((t, i) => `<li data-s="${i + 1}">${ic(i === 0 ? 'shield' : i === 1 ? 'route' : 'doc', 'sm')}<span>${esc(t)}</span></li>`).join('');

// ---------- security ----------
const secIcons = ['check', 'shield', 'route', 'key', 'user', 'lock', 'list', 'spark', 'doc'];
const security_html = D.security.map((s, i) => `<article class="prin rv">${ic(secIcons[i] || 'shield', 'lg')}<span class="stag">${esc(s.tag)}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></article>`).join('');

// ---------- resources ----------
const topicIcons = ['clock', 'phone', 'user', 'db', 'moon', 'search', 'route', 'chart'];
const topics_html = D.topics.map((t, i) => `<li class="topic rv"><span class="tp-ic">${ic(topicIcons[i], 'lg')}</span><div class="tp-sk" aria-hidden="true"><i></i><i class="s"></i><i class="xs"></i></div><b>${esc(t.t)}</b><span>${esc(t.i)}</span><em>In preparation</em></li>`).join('');

// ---------- FAQ as an auto-playing conversation ----------
const gs = [...new Set(D.faq.map((f) => f.g))];
let fqi = 0;
const faq_list = gs.map((g) => `<div class="fq-g"><h3>${esc(g)}</h3>${D.faq.filter((f) => f.g === g).map((f) => { fqi += 1; return `<button type="button" class="fq-q" data-go="${fqi}" data-label="${esc(f.q)}"><span>${esc(f.q)}</span></button>`; }).join('')}</div>`).join('');
const faq_items = D.faq.map((f, k) => `<div class="fq-item" data-s="${k + 1}" data-only data-dur="${Math.min(15000, 4200 + f.a.length * 24)}"><p class="vc-b me"><span>${esc(f.q)}</span></p><p class="vc-b ai"><span data-type>${esc(f.a)}</span></p></div>`).join('');
const faqJson = JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: D.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });

const interest_options = ['<option value="general">General inquiry</option>', '<option value="ai-real-estate-concierge">AI Real Estate Lead Concierge</option>',
  ...D.solutions.map((s) => `<option value="${s.id}">${esc(s.name)} (package)</option>`), ...D.services.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`)].join('');
const chips = [['premium-websites', 'Premium website', 'globe'], ['web-applications', 'Web application', 'layers'], ['mobile-applications', 'Mobile app', 'phone'], ['ai-native-web', 'AI-native website', 'bot'], ['conversational-voice-ai', 'AI assistant or voice', 'mic'], ['business-process-automation', 'Automation', 'route'], ['knowledge-rag', 'Knowledge system', 'db'], ['document-intelligence', 'Document intelligence', 'doc'], ['ai-agents', 'AI agent', 'spark'], ['ai-real-estate-concierge', 'Real estate concierge', 'building']]
  .map((c) => `<button type="button" class="bchip" data-chip="${c[0]}" aria-pressed="false">${ic(c[2], 'sm')}${c[1]}</button>`).join('');

const stats_html = D.stats.map((s) => `<li><b data-count="${s.n}" data-suffix="${s.suffix}">${s.n}${s.suffix}</b><span>${esc(s.label)}</span></li>`).join('');

export const map = {
  brand, stats_html, services_sections, svc_picker, nav_services, solutions_sections, sol_picker, svc_products,
  plan_cards, cmp_head, cmp_rows, terms, wf_rail, wf_details, ind_tabs, ind_panels, demo_tabs, demo_panels, work_cards,
  proc_rail, proc_panels, calcSvcOptions, calc_addons, calc_care, price_map, pay_html, security_html, topics_html,
  faq_list, faq_items, faqJson, interest_options, chips, nFaq: String(D.faq.length), nProc: String(D.process.length),
  mail_flagship: mail('AI Real Estate Lead Concierge', 'your AI Real Estate Lead Concierge'),
  mail_general: mail('eXPRTSOL project', 'working with eXPRTSOL'),
  mail_topics: mail('Resources', 'one of the topics in your Resources section'),
  wa_flagship: wa('Hello eXPRTSOL, I would like to know more about the AI Real Estate Lead Concierge.'),
  wa_general: wa('Hello eXPRTSOL, I would like to discuss a project.'),
};

