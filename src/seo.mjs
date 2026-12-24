// SEO layer. One file an editor (or Claude / ChatGPT) can change, then `node build.mjs`.
//  - `overrides` : per-page title and meta description. Keys: 'home', 'services/<id>', 'packages/<id>'.
//  - everything else (schema, sitemap, llms.txt, catalog.json) is generated from src/data.mjs and src/svc.mjs.
// Rules baked in: title <= 60 characters, description <= 160, one h1 per page, one canonical per page,
// and schema only states facts that are on the page (published prices, published FAQ). No ratings, reviews or awards.
import * as D from './data.mjs';
import { svc, solX } from './svc.mjs';
import { legal, legalOrder, updated as legalUpdated } from './legal.mjs';
import { products, industries, partners, byslug, indBySlug, hub, tiersOf } from './products.mjs';
import { oceanPages, oceanMeta } from './ocean.mjs';
import { blogPosts, blogCategories, blogAuthor } from './blog.mjs';
import { csPublished, csById } from './case-studies.mjs';

export const overrides = {
  home: {
    title: 'eXPRTSOL | AI Engineering and Workflow Automation',
    description: 'We put AI to work inside the systems you already use, one workflow at a time, with a person approving what matters. Prices published. Real estate AI receptionist.',
  },
  // Per-page overrides go here, for example: 'services/premium-websites': { title: '...', description: '...' },
  // Change list 2026-12-24: keyword-led titles. Every number below is on the page itself (data.mjs / products.mjs price tables).
  'solutions/real-estate-ai-receptionist': { title: 'AI Voice Receptionist for Real Estate | eXPRTSOL', description: 'An AI voice receptionist for real estate teams: answers calls and web inquiries, qualifies leads and books viewings. 14-day pilot $950, plans $895 to $5,995/mo.' },
  'products/ai-voice-receptionist': { title: 'AI Voice Receptionist Services | eXPRTSOL', description: 'An AI voice receptionist that answers inbound calls, qualifies the caller and books the visit. From $499 setup + $149/mo. Callers can ask for a person.' },
  'products/ai-lead-qualification': { title: 'AI Lead Qualification Services | eXPRTSOL', description: 'AI lead qualification: questions you define, scoring against your criteria and routing to the right person. Real estate and more. From $999 setup + $249/mo.' },
  'products/ai-appointment-booking': { title: 'AI Appointment Booking Services | eXPRTSOL', description: 'AI appointment booking that offers real open slots, confirms, reschedules and reminds, synced with your calendar and CRM. From $699 setup + $199/mo.' },
  'services/conversational-voice-ai': { title: 'Conversational Voice AI and Chatbots from $690 | eXPRTSOL', description: 'Conversational voice AI and chat assistants that answer from information you approve. Three levels from $690, 5 to 7 business days. Written scope first.' },
  'services/business-process-automation': { title: 'Business Process Automation from $1,290 | eXPRTSOL', description: 'AI workflow automation that links your CRM, inbox, documents and reports so nobody retypes anything. Three levels from $1,290, 7 to 10 business days.' },
  'industries/home-services': { title: 'AI Automation for Home Services | eXPRTSOL', description: 'Voice AI and workflow automation for HVAC, plumbing and roofing companies: answer calls after hours, qualify the job and book the visit. Request a quote.' },
  // Case study pages: /case-studies/<id>/
  'case-studies/mdvoice': { title: 'MDVoice Case Study: Voice-to-SOAP Notes | eXPRTSOL', description: 'How eXPRTSOL built MDVoice, a voice-to-SOAP notes tool for Canadian clinicians. Documentation time down by up to 70%, as reported.' },
  'case-studies/careerify': { title: 'Careerify Case Study: Reverse-Recruiter MVP | eXPRTSOL', description: 'Careerify is a reverse-recruiter platform. eXPRTSOL took it from start to a working MVP in three weeks. Read the project summary.' },
  'case-studies/remotoco': { title: 'Remotoco Case Study: European Job Platform | eXPRTSOL', description: 'Remotoco, a European job platform with 5,000+ users. Matching quality up about 30% and time to hire down about 20%, as reported.' },
  'case-studies/mapvue': { title: 'MapVue Case Study | eXPRTSOL', description: 'MapVue, a project delivered by eXPRTSOL.' },
  'case-studies/gluon': { title: 'Gluon Case Study: AI Email Assistant | eXPRTSOL', description: 'Gluon is an AI email assistant linked to HubSpot, live with real users. Marketers can edit every output. Read the project summary.' },
  'case-studies/islam-and-ai': { title: 'Islam and AI Case Study: Source-Grounded Chatbot | eXPRTSOL', description: 'A source-grounded chatbot over 10,000+ documents with 95%+ answer accuracy, as reported, and about 500 daily users.' },
  'case-studies/safetaper': { title: 'SafeTaper Case Study: Ongoing Technical Care | eXPRTSOL', description: 'How eXPRTSOL provides ongoing technical care for SafeTaper, a physician-supervised programme website. Read the project summary.' },
};

// Search-intent title lead for each page. The price stays in the title because it is published on the page.
export const titleLead = {
  'services/premium-websites': 'Premium Website Design',
  'services/web-applications': 'Custom Web Application Development',
  'services/mobile-applications': 'Mobile App Development',
  'services/saas-mvp': 'SaaS and MVP Development',
  'services/ux-ui-brand': 'UX, UI and Brand Design Systems',
  'services/ai-native-web': 'AI-Native Website Development',
  'services/conversational-voice-ai': 'AI Chatbot and Voice Assistant',
  'services/business-process-automation': 'Business Process Automation',
  'services/knowledge-rag': 'RAG and Knowledge Base Systems',
  'services/document-intelligence': 'AI Document Processing',
  'services/ai-agents': 'Custom AI Agent Development Services',
  'services/custom-ai-integrations': 'Custom AI Integration Services',
  'packages/ai-lead-assistant': 'AI Lead Assistant for Websites',
  'packages/workflow-automation': 'Workflow Automation Package',
  'packages/knowledge-assistant': 'Knowledge Assistant with Citations',
  'packages/document-intelligence-pilot': 'Document Intelligence Pilot',
  'packages/ai-integration-sprint': 'AI Integration Sprint',
};
export const h1Lead = {
  'services/premium-websites': 'Premium website design and development',
  'services/web-applications': 'Custom web application development',
  'services/mobile-applications': 'Mobile app development for iOS and Android',
  'services/saas-mvp': 'SaaS and MVP development',
  'services/ux-ui-brand': 'UX, UI and brand design systems',
  'services/ai-native-web': 'AI-native website development',
  'services/conversational-voice-ai': 'Conversational AI and voice assistant development',
  'services/business-process-automation': 'Business process automation services for small and mid-size teams',
  'services/knowledge-rag': 'AI knowledge base assistant and RAG development',
  'services/document-intelligence': 'AI document processing and data extraction',
  'services/ai-agents': 'Custom AI agent development services',
  'services/custom-ai-integrations': 'Custom AI integration services',
  'packages/ai-lead-assistant': 'AI lead assistant for your website',
  'packages/workflow-automation': 'AI workflow automation services, fixed scope',
  'packages/knowledge-assistant': 'AI knowledge assistant with cited answers',
  'packages/document-intelligence-pilot': 'AI document processing pilot',
  'packages/ai-integration-sprint': 'AI integration sprint for your existing app',
};
// Use the longer closing line when it still fits in 160 characters.
const fit = (body, long, short) => { const a = `${body} ${long}`; return a.length <= 160 ? a : clip(`${body} ${short}`, 160); };

const { site, money } = D;
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '.');
const url = (p) => (p ? `${site.url}/${p.replace(/\/$/, '')}/` : `${site.url}/`);

export const pagesIndex = [
  ...D.services.map((s) => ({ key: `services/${s.id}`, kind: 'service', id: s.id, name: s.name })),
  ...D.solutions.map((s) => ({ key: `packages/${s.id}`, kind: 'package', id: s.id, name: s.name })),
];

export const landingPages = [
  { key: 'products', kind: 'hub', id: 'products', name: 'AI agents' },
  ...products.map((p) => ({ key: `products/${p.slug}`, kind: 'product', id: p.slug, name: p.name, brand: p.brand })),
  { key: 'about', kind: 'about', id: 'about', name: 'About eXPRTSOL' },
  { key: 'blog', kind: 'blog', id: 'blog', name: 'Guides' },
  ...oceanPages,
  { key: 'partners', kind: 'partners', id: 'partners', name: 'White label AI partner program' },
  ...industries.map((i) => ({ key: `industries/${i.slug}`, kind: 'industry', id: i.slug, name: i.name })),
  ...csPublished.map((c) => ({ key: `case-studies/${c.id}`, kind: 'case-study', id: c.id, name: `${c.name} case study` })),
];

export const blogSchema = (key, modified) => {
  const author = { '@type': 'Person', name: blogAuthor.name, jobTitle: blogAuthor.role, worksFor: { '@id': `${site.url}/#org` } };
  if (key === 'blog') {
    const u = url('blog'), m = meta('blog');
    return { '@context': 'https://schema.org', '@graph': [org, website, { '@type': 'CollectionPage', '@id': `${u}#page`, url: u, name: m.title, description: m.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', ...(modified ? { dateModified: modified } : {}) },
      { '@type': 'Blog', '@id': `${u}#blog`, url: u, name: `${site.name} guides`, publisher: { '@id': `${site.url}/#org` }, inLanguage: 'en', blogPost: blogPosts.map((b) => ({ '@id': `${url('blog/' + b.id)}#article` })) },
      { '@type': 'ItemList', '@id': `${u}#list`, itemListElement: blogPosts.map((b, k) => ({ '@type': 'ListItem', position: k + 1, name: b.title, url: url('blog/' + b.id) })) },
      crumbs([['Home', `${site.url}/`], ['Guides', u]])] };
  }
  const b = blogPosts.find((x) => x.id === key.slice(5)), u = url(key), m = meta(key);
  return { '@context': 'https://schema.org', '@graph': [org, website,
    { '@type': 'BlogPosting', '@id': `${u}#article`, mainEntityOfPage: { '@id': `${u}#page` }, headline: b.title, description: b.description, datePublished: b.date, dateModified: b.updated || b.date, inLanguage: 'en', author, publisher: { '@id': `${site.url}/#org` }, image: `${site.url}/assets/og-image.png`, articleSection: blogCategories.find((c) => c.id === b.category).name, keywords: b.tags.join(', '), isPartOf: { '@id': `${url('blog')}#blog` } },
    { '@type': 'WebPage', '@id': `${u}#page`, url: u, name: m.title, description: m.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en' },
    crumbs([['Home', `${site.url}/`], ['Guides', url('blog')], [b.title, u]])] };
};

export const landingSchema = (key, modified) => {
  if (key.startsWith('case-studies/')) {
    const c = csById[key.split('/')[1]], m = meta(key), u = url(key);
    return { '@context': 'https://schema.org', '@graph': [org, website,
      { '@type': 'WebPage', '@id': `${u}#page`, url: u, name: m.title, description: m.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', ...(modified ? { dateModified: modified } : {}), about: { '@id': `${u}#project` } },
      { '@type': 'CreativeWork', '@id': `${u}#project`, name: c.name, description: c.line, creator: { '@id': `${site.url}/#org` }, url: u },
      crumbs([['Home', `${site.url}/`], ['Our work', `${site.url}/about/#work`], [`${c.name} case study`, u]])] };
  }
  const op = oceanPages.find((x) => x.key === key);
  if (op) {
    const m = meta(key), u = url(key), kindType = op.kind === 'ocean-hub' ? 'CollectionPage' : 'WebPage';
    const chain = [['Home', `${site.url}/`], ...(op.parent ? [[op.parent[0], url(op.parent[1])]] : []), [op.name, u]];
    return { '@context': 'https://schema.org', '@graph': [org, website, { '@type': kindType, '@id': `${u}#page`, url: u, name: m.title, description: m.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', ...(modified ? { dateModified: modified } : {}) },
      ...(op.kind === 'ocean-solution' ? [{ '@type': 'Service', '@id': `${u}#service`, name: op.name, description: m.description, serviceType: op.name, provider: { '@id': `${site.url}/#org` }, url: u }] : []),
      crumbs(chain), ...(op.faq.length ? [faqNode(op.faq)] : [])] };
  }
  if (key === 'about') {
    const m = meta(key), u = url(key);
    return { '@context': 'https://schema.org', '@graph': [org, website, { '@type': 'AboutPage', '@id': `${u}#page`, url: u, name: m.title, description: m.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', ...(modified ? { dateModified: modified } : {}) }, crumbs([['Home', `${site.url}/`], ['About', u]])] };
  }
  if (key === 'products') {
    const m = meta(key), u = url(key);
    return { '@context': 'https://schema.org', '@graph': [org, website, { '@type': 'CollectionPage', '@id': `${u}#page`, url: u, name: m.title, description: m.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', ...(modified ? { dateModified: modified } : {}), mainEntity: { '@id': `${u}#list` } },
      { '@type': 'ItemList', '@id': `${u}#list`, itemListElement: products.map((p, k) => ({ '@type': 'ListItem', position: k + 1, name: `${p.name} (${p.brand})`, url: url('products/' + p.slug) })) },
      crumbs([['Home', `${site.url}/`], ['AI agents', u]]), faqNode(hub.faq)] };
  }
  const [kind, id] = key.split('/'), m = meta(key), u = url(key);
  const isP = kind === 'products', isI = kind === 'industries';
  const rec = isP ? byslug[id] : isI ? indBySlug[id] : null;
  const name = isP ? rec.name : isI ? rec.name : 'White label AI partner program';
  const faq = isP ? rec.faq : isI ? rec.faq : partners.faq;
  const parent = isP ? ['AI agents', `${site.url}/products/`] : isI ? ['Industries', `${site.url}/#industries`] : null;
  const svcNode = { '@type': 'Service', '@id': `${u}#service`, name: isP ? `${rec.name} (${rec.brand})` : name, description: m.description, serviceType: isP ? rec.name : isI ? `AI automation for ${rec.name.toLowerCase()}` : 'White label AI automation', provider: { '@id': `${site.url}/#org` }, areaServed: 'Worldwide', url: u };
  return { '@context': 'https://schema.org', '@graph': [org, website, { '@type': 'WebPage', '@id': `${u}#page`, url: u, name: m.title, description: m.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', ...(modified ? { dateModified: modified } : {}), about: { '@id': `${u}#service` } },
    svcNode, crumbs([['Home', `${site.url}/`], ...(parent ? [parent] : []), [name, u]]), faqNode(faq)] };
};

export const legalPages = legalOrder.map((id) => ({ key: `legal/${id}`, id, name: legal[id].h1 }));

export const meta = (key) => {
  if (overrides[key]) return overrides[key];
  { const om = oceanMeta(key); if (om) return om; }
  if (key === 'products') return { title: hub.title, description: hub.desc };
  if (key.startsWith('products/')) { const p = byslug[key.split('/')[1]]; return { title: p.title, description: p.desc }; }
  if (key.startsWith('industries/')) { const i = indBySlug[key.split('/')[1]]; return { title: i.title, description: i.desc }; }
  if (key === 'blog') return { title: 'AI Voice, Lead and Automation Guides | eXPRTSOL', description: 'Practical guides on AI voice agents, real estate lead handling, appointment booking and automation: what they cost, how to set them up and what to measure.' };
  if (key.startsWith('blog/')) { const b = blogPosts.find((x) => x.id === key.slice(5)); return { title: `${b.seoTitle} | ${site.name}`, description: b.description }; }
  if (key === 'about') return { title: 'About eXPRTSOL: Process, Work, Responsible AI and Pricing', description: 'How eXPRTSOL works: the team, the delivery process, past work, responsible AI safeguards, how pricing works and where to find resources for AI projects.' };
  if (key === 'partners') return { title: partners.title, description: partners.desc };
  if (key.startsWith('legal/')) { const l = legal[key.split('/')[1]]; return { title: l.title, description: l.description }; }
  const [kind, id] = key.split('/');
  if (kind === 'services') {
    const s = D.services.find((x) => x.id === id), c = svc[id];
    return { title: clip(`${titleLead[key] || s.name} from ${money(s.from)} | ${site.name}`, 60), description: fit(`${c.promise} Three levels from ${money(s.from)}${s.time ? ', ' + s.time : ''}.`, 'Written scope before any work starts.', 'Written scope first.') };
  }
  const s = D.solutions.find((x) => x.id === id);
  return { title: clip(`${titleLead[key] || s.name} ${s.prefix ? 'from ' : 'at '}${money(s.price)} | ${site.name}`, 60), description: fit(`${s.summary} ${s.prefix}${money(s.price)} ${s.unit}, ${s.delivery}.`, 'Written scope before any work starts. Ask for a brief.', 'Written scope first.') };
};

const org = { '@type': 'Organization', '@id': `${site.url}/#org`, name: site.name, url: site.url, logo: { '@type': 'ImageObject', url: `${site.url}/assets/logo-512.png`, width: 512, height: 512 },
  ...(site.founder && site.founderPhoto ? { founder: { '@type': 'Person', name: site.founder, jobTitle: 'Founder', image: `${site.url}/${site.founderPhoto}`, worksFor: { '@id': `${site.url}/#org` } } } : {}),
  email: site.email, telephone: site.usTel,
  ...(site.sameAs && site.sameAs.length ? { sameAs: site.sameAs } : {}),
  address: [{ '@type': 'PostalAddress', addressCountry: 'PK' }, { '@type': 'PostalAddress', addressLocality: 'Kuala Lumpur', addressCountry: 'MY' }],
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', email: site.email, telephone: site.usTel, availableLanguage: 'English' }, { '@type': 'ContactPoint', contactType: 'sales', telephone: site.myTel, areaServed: 'MY', availableLanguage: 'English' }] };
const website = { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, publisher: { '@id': `${site.url}/#org` }, inLanguage: 'en' };

const offer = (price, extra = {}) => ({ '@type': 'Offer', priceCurrency: 'USD', price: String(price), availability: 'https://schema.org/InStock', ...extra });
const faqNode = (items) => ({ '@type': 'FAQPage', mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const crumbs = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: it[1] })) });

export const serviceNode = (key) => {
  const [kind, id] = key.split('/'), m = meta(key);
  if (kind === 'services') {
    const s = D.services.find((x) => x.id === id), c = svc[id];
    return { '@type': 'Service', '@id': `${url(key)}#service`, name: s.name, description: m.description, serviceType: s.name, provider: { '@id': `${site.url}/#org` }, areaServed: 'Worldwide', url: url(key),
      offers: offer(s.from, { url: url(key), description: 'Starting price for the Starter level. Final scope and price are confirmed in a written proposal.', priceSpecification: { '@type': 'PriceSpecification', minPrice: s.from, priceCurrency: 'USD' } }) };
  }
  const s = D.solutions.find((x) => x.id === id);
  return { '@type': 'Service', '@id': `${url(key)}#service`, name: s.name, description: m.description, serviceType: 'AI package', provider: { '@id': `${site.url}/#org` }, areaServed: 'Worldwide', url: url(key),
    offers: offer(s.price, { url: url(key), description: `${s.prefix ? 'Starting price. ' : ''}${s.unit}.`, priceSpecification: { '@type': 'PriceSpecification', ...(s.prefix ? { minPrice: s.price } : { price: s.price }), priceCurrency: 'USD' } }) };
};

export const legalSchema = (key, modified) => {
  const id = key.split('/')[1], l = legal[id], u = url(key);
  return { '@context': 'https://schema.org', '@graph': [org, website, { '@type': 'WebPage', '@id': `${u}#page`, url: u, name: l.title, description: l.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', dateModified: modified },
    crumbs([['Home', `${site.url}/`], [l.h1, u]])] };
};

export const pageSchema = (key, modified) => {
  const [kind, id] = key.split('/'), m = meta(key);
  const isSvc = kind === 'services';
  const faq = isSvc ? svc[id].faq : solX[id].faq;
  const name = isSvc ? D.services.find((x) => x.id === id).name : D.solutions.find((x) => x.id === id).name;
  const parent = isSvc ? ['Services', `${site.url}/#services`] : ['AI packages', `${site.url}/#solutions`];
  return { '@context': 'https://schema.org', '@graph': [org, website, { '@type': 'WebPage', '@id': `${url(key)}#page`, url: url(key), name: m.title, description: m.description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', ...(modified ? { dateModified: modified } : {}), about: { '@id': `${url(key)}#service` } },
    serviceNode(key), crumbs([['Home', `${site.url}/`], parent, [name, url(key)]]), faqNode(faq)] };
};

export const homeSchema = (modified) => {
  const concierge = {
    '@type': 'Product', '@id': `${site.url}/#concierge`, name: 'AI Real Estate Lead Concierge', brand: { '@type': 'Brand', name: 'eXPRTSOL' }, category: 'AI reception and call automation', image: `${site.url}/assets/og-image.png`,
    description: 'Managed AI voice and website agents that answer, qualify, schedule, route and record real estate inquiries.', url: `${site.url}/#concierge`,
    offers: D.plans.map((p) => offer(p.price, { name: p.name, url: `${site.url}/#flagship-pricing`, ...(p.unit === '/month' ? { priceSpecification: { '@type': 'UnitPriceSpecification', price: p.price, priceCurrency: 'USD', unitCode: 'MON' } } : {}) })),
  };
  const list = { '@type': 'ItemList', name: 'eXPRTSOL services and packages', itemListElement: [
    ...D.services.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: url(`services/${s.id}`) })),
    ...D.solutions.map((s, i) => ({ '@type': 'ListItem', position: D.services.length + i + 1, name: s.name, url: url(`packages/${s.id}`) })) ] };
  return { '@context': 'https://schema.org', '@graph': [org, website, { '@type': 'WebPage', '@id': `${site.url}/#page`, url: `${site.url}/`, name: meta('home').title, description: meta('home').description, isPartOf: { '@id': `${site.url}/#website` }, inLanguage: 'en', ...(modified ? { dateModified: modified } : {}) }, concierge, list] };
};

export const faqSchema = () => ({ '@context': 'https://schema.org', ...faqNode(D.faq.map((f) => [f.q, f.a])) });
export const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;

export const headTags = ({ key, canonicalPath, title, description, extra = '', noindex = false, ogType = 'website' }) => `<title>${title}</title>
<meta name="description" content="${description.replace(/"/g, '&quot;')}">
${key === 'home' && site.gscToken ? `<meta name="google-site-verification" content="${site.gscToken}">\n` : ''}<meta name="robots" content="${noindex ? 'noindex,follow' : 'index,follow,max-image-preview:large,max-snippet:-1'}">
${noindex ? '' : `<link rel="canonical" href="${site.url}/${canonicalPath}">
`}
<meta property="og:site_name" content="${site.name}">
<meta property="og:locale" content="en_US">
<meta property="og:type" content="${ogType}">
<meta property="og:title" content="${title.replace(/"/g, '&quot;')}">
<meta property="og:description" content="${description.replace(/"/g, '&quot;')}">
<meta property="og:url" content="${site.url}/${canonicalPath}">
<meta property="og:image" content="${site.url}/assets/og-image.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="eXPRTSOL logo and the line: AI products and custom software engineering">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title.replace(/"/g, '&quot;')}">
<meta name="twitter:description" content="${description.replace(/"/g, '&quot;')}">
<meta name="twitter:image" content="${site.url}/assets/og-image.png">
${extra}`;

// ---------- machine-readable outputs ----------
export const sitemap = (today) => `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[['', 1.0, today], ...pagesIndex.map((p) => [p.key + '/', 0.8, today]), ...landingPages.map((p) => [p.key + '/', 0.8, today]), ...blogPosts.map((b) => ['blog/' + b.id + '/', 0.6, b.updated || b.date]), ...legalPages.map((p) => [p.key + '/', 0.3, legalUpdated])].map(([p, pr, lm]) => `  <url><loc>${site.url}/${p}</loc><lastmod>${lm}</lastmod><priority>${pr.toFixed(1)}</priority></url>`).join('\n')}\n</urlset>\n`;

export const robots = () => `# eXPRTSOL robots.txt
User-agent: *
Allow: /

# Search and user-triggered AI crawlers: allowed so pages can be cited in AI answers.
User-agent: OAI-SearchBot
Allow: /
User-agent: ChatGPT-User
Allow: /
User-agent: Claude-SearchBot
Allow: /
User-agent: Claude-User
Allow: /
User-agent: PerplexityBot
Allow: /

# Model-training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot) are not named here, so they follow the default above.
# To opt out of training, add a "User-agent: <name>" + "Disallow: /" block for each. This is a business decision, not an SEO one.

Sitemap: ${site.url}/sitemap.xml
`;

export const llmsTxt = () => `# ${site.name}

> ${site.name} builds AI products and custom software: websites, web and mobile apps, SaaS, conversational and voice AI, automation, knowledge systems, document intelligence and AI agents. Flagship product: the AI Real Estate Lead Concierge. Prices are published in US dollars as starting points; every project starts from a written scope. Humans approve consequential AI actions.

## Solutions and how we work
${oceanPages.map((o) => `- [${o.name}](${url(o.key)}): ${oceanMeta(o.key).description}`).join('\n')}

## Flagship product
- [AI Real Estate Lead Concierge](${site.url}/#concierge): managed voice and website agents for real estate. 14-day pilot $950, then $895 to $5,995 per month.

## AI agents (four levels each: Starter, Standard, Advanced, Premium; setup fee plus monthly retainer; all-agents page: ${url('products')})
${products.map((p) => `- [${p.name} (${p.brand})](${url('products/' + p.slug)}): ${p.desc} Starter $${p.price.setup.toLocaleString('en-US')} setup + $${p.price.monthly.toLocaleString('en-US')}/month.`).join('\n')}
- [White label partner program](${url('partners')}): ${partners.desc}

## Case studies
${csPublished.map((c) => `- [${c.name}](${url('case-studies/' + c.id)}): ${c.line}`).join('\n')}

## Industries
${industries.map((i) => `- [${i.name}](${url('industries/' + i.slug)}): ${i.desc}`).join('\n')}

## Services (three levels each: Starter, Standard, Premium)
${D.services.map((s) => `- [${s.name}](${url('services/' + s.id)}): ${svc[s.id].promise} From ${money(s.from)}${s.time ? ', ' + s.time : ''}.`).join('\n')}

## AI packages (fixed scope)
${D.solutions.map((s) => `- [${s.name}](${url('packages/' + s.id)}): ${s.summary} ${s.prefix}${money(s.price)} ${s.unit}, ${s.delivery}.`).join('\n')}

## Guides
- [All guides](${url('blog')}): practical guides on AI voice agents, real estate lead handling, booking and automation. RSS: ${site.url}/blog/rss.xml
${blogPosts.map((b) => `- [${b.title}](${url('blog/' + b.id)}): ${b.description}`).join('\n')}

## Company
- [Home, pricing, process and FAQ](${site.url}/)
- Contact: ${site.email}, ${site.usPhone} (US), WhatsApp ${site.pkPhone} (Pakistan), ${site.myPhone} (Kuala Lumpur, Malaysia)
- Machine-readable catalogue: ${site.url}/catalog.json

## Legal
${legalPages.map((p) => `- [${p.name}](${url(p.key)})`).join('\n')}
`;

export const llmsFull = () => `# ${site.name}: full content for AI assistants\n\n${llmsTxt().split('\n').slice(2, 3).join('')}\n\nAll prices are USD starting points. Standard and Premium levels are typical scopes; the final scope and price are confirmed in a written proposal.\n\n` +
  D.services.map((s) => { const c = svc[s.id]; return `## ${s.name}\n${c.promise}\nURL: ${url('services/' + s.id)}\nProblems it solves: ${c.pain.join(' ')}\nHow it works: ${c.story.map((x, i) => `${i + 1}. ${x[0]}: ${x[1]}`).join(' ')}\nLevels:\n${c.tiers.map((t, i) => `- ${t.n}: from ${money(t.price || s.from)}${(t.time || s.time) ? ', ' + (t.time || s.time) : ''}. ${t.fit} Includes: ${t.items.join('; ')}.`).join('\n')}\nFAQ:\n${c.faq.map((f) => `Q: ${f[0]}\nA: ${f[1]}`).join('\n')}\n`; }).join('\n') +
  '\n' + D.solutions.map((s) => `## ${s.name} (package)\n${s.summary} ${s.body}\nURL: ${url('packages/' + s.id)}\nPrice: ${s.prefix}${money(s.price)} ${s.unit}. Delivery: ${s.delivery}.\nIncluded: ${s.included.join('; ')}.\nNot included: ${s.excluded.join('; ')}.\nFAQ:\n${solX[s.id].faq.map((f) => `Q: ${f[0]}\nA: ${f[1]}`).join('\n')}\n`).join('\n') +
  '\n' + blogPosts.map((b) => `## Guide: ${b.title}\nURL: ${url('blog/' + b.id)}\nPublished: ${b.date}. Topic: ${blogCategories.find((c) => c.id === b.category).name}.\n${b.description}\n`).join('\n') +
  '\n' + products.map((p) => `## ${p.name} (${p.brand})\n${p.def}\nURL: ${url('products/' + p.slug)}\nPricing: Starter $${p.price.setup.toLocaleString('en-US')} setup + $${p.price.monthly.toLocaleString('en-US')}/month (first month $${p.price.first.toLocaleString('en-US')}); Standard, Advanced and Premium cost more. Platform fees are separate. A written scope confirms the final price.\nDeliverables: ${p.deliver.join('; ')}\nDoes not: ${p.doesnt.join(' ')}\nSafeguards: ${p.safe.join(' ')}\nFAQ:\n${p.faq.map((f) => `Q: ${f[0]}\nA: ${f[1]}`).join('\n')}\n`).join('\n') +
  '\n## General FAQ\n' + D.faq.map((f) => `Q: ${f.q}\nA: ${f.a}`).join('\n') + '\n';

export const catalog = (today) => JSON.stringify({
  generated: today, currency: 'USD', note: 'Starting points. Final scope and price are confirmed in a written proposal.',
  site: { name: site.name, url: site.url, email: site.email, phoneUS: site.usPhone, whatsapp: site.pkPhone, phoneMY: site.myPhone },
  flagship: { name: 'AI Real Estate Lead Concierge', plans: D.plans.map((p) => ({ id: p.id, name: p.name, price: p.price, unit: p.unit, voiceMinutes: p.minutes })) },
  services: D.services.map((s) => ({ id: s.id, name: s.name, url: url('services/' + s.id), from: s.from, time: s.time || null, levels: svc[s.id].tiers.map((t) => ({ name: t.n, from: t.price || s.from, time: t.time || s.time || null, fit: t.fit, includes: t.items })) })),
  agents: products.map((p) => ({ id: p.slug, name: p.name, brand: p.brand, url: url('products/' + p.slug), pricing: { currency: 'USD', model: 'one-time setup plus monthly retainer', tiers: tiersOf(p.slug) }, primaryKeyword: p.kw })),
  packages: D.solutions.map((s) => ({ id: s.id, name: s.name, url: url('packages/' + s.id), price: s.price, priceIsStartingPoint: !!s.prefix, unit: s.unit, delivery: s.delivery, included: s.included, notIncluded: s.excluded })),
  solutions: oceanPages.map((o) => ({ id: o.key, name: o.name, url: url(o.key), summary: oceanMeta(o.key).description })),
  guides: blogPosts.map((b) => ({ id: b.id, title: b.title, url: url('blog/' + b.id), published: b.date, category: b.category, summary: b.description })),
  faq: D.faq.map((f) => ({ q: f.q, a: f.a })),
}, null, 2);
