// Build: node build.mjs  ->  dist/ (static, crawlable HTML; all business data comes from src/data.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import * as D from './src/data.mjs';
import { map as R, esc, ic, brand, svcSection, solSection } from './src/render.mjs';
import * as SEO from './src/seo.mjs';
import { productBody, industryBody, partnersBody, hubBody, railHtml, lineupHtml, caseStudyBody } from './src/pages.mjs';
import { csPublished } from './src/case-studies.mjs';
import { products, industries } from './src/products.mjs';
import { loadPosts, indexBody, postBody, rss, latestSlider } from './src/blogpages.mjs';
import { blogCategories } from './src/blog.mjs';
import * as O from './src/ocean.mjs';
import { legalHtml, legalOrder, legal, updated as legalUpdated } from './src/legal.mjs';

const root = path.dirname(new URL(import.meta.url).pathname);
const src = (p) => path.join(root, 'src', p);
const dist = (p) => path.join(root, 'dist', p);
// Site-wide "last modified" date: SITE_LASTMOD if set, else the date of the last git commit, else today.
// With Netlify deploys from GitHub this moves only when the content is committed, not on every build.
const gitDate = () => { try { return execSync('git log -1 --format=%cs', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch { return ''; } };
const today = process.env.SITE_LASTMOD || gitDate() || new Date().toISOString().slice(0, 10);
fs.mkdirSync(dist(''), { recursive: true });

const { site } = D;

// ---------- icon sprite ----------
const icons = {
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  route: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M8 6h5a4 4 0 0 1 0 8h-2a4 4 0 0 0 0 4h5"/>',
  db: '<ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  wa: '<path d="M4 20l1.3-4.2A8 8 0 1 1 8.4 18.8L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.2 8-8 9-4.8-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
  code: '<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
  bot: '<rect x="5" y="8" width="14" height="11" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 16.5h6"/>',
  doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>',
  chev: '<path d="M6 9l6 6 6-6"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  key: '<circle cx="8" cy="15" r="3.5"/><path d="M10.5 12.5L19 4M16 7l3 3M14 9l2 2"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-5M12 16V8M16 16v-3"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  pin: '<path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>',
  building: '<path d="M5 21V5l8-2v18M13 9h6v12M8 8h2M8 12h2M8 16h2"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
};
const sprite = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>${Object.entries(icons).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${v}</symbol>`).join('')}</defs></svg>`;


// ---------- logo: the ORIGINAL uploaded mark, resized only, never redrawn ----------
fs.mkdirSync(dist('assets'), { recursive: true });
fs.cpSync(src('assets'), dist('assets'), { recursive: true });
const logo = `<img class="logo-img" src="assets/logo.png" width="38" height="38" alt="">${brand}`;

// ---------- assemble ----------
const bposts = loadPosts(root);
const map = {
  ...R,
  latest_guides: latestSlider(bposts),
  o_hero: O.homeHero(), o_mission: O.homeMission(), o_problem: O.homeProblem(), o_paths: O.homePaths(), o_why: O.homeWhy(), o_how: O.homeHow(), o_bridge: O.homeBridge(), o_trust: O.homeTrust(), o_proof: O.homeProof(),
  nav_solutions: [...O.solutions.map((x) => `<a href="solutions/${x.id}/">${esc(x.name)}</a>`), '<a href="solutions/real-estate-ai-receptionist/">Real estate AI receptionist</a>', '<a href="assessment/">AI Opportunity Check (free)</a>'].join(''),
  sprite, logo, book: site.book, email: site.email, usPhone: site.usPhone, usTel: site.usTel, pkPhone: site.pkPhone, pkTel: site.pkTel, myPhone: site.myPhone, myTel: site.myTel, founder: site.founder,
  arrow: ic('arrow'),
  founder_note: site.founderNote ? `<figure class="fnote">${site.founderPhoto ? `<img src="${site.founderPhoto}" width="104" height="104" alt="${esc(site.founder)}, founder of eXPRTSOL" loading="lazy" decoding="async">` : ''}<blockquote><p>${esc(site.founderNote)}</p></blockquote><figcaption>${esc(site.founder)}, founder</figcaption></figure>` : '',
  faqJson: R.faqJson.replace(/</g, '\\u003c'),
  head_home: SEO.headTags({ canonicalPath: '', title: SEO.meta('home').title, description: SEO.meta('home').description }),
  jsonld_home: SEO.ld(SEO.homeSchema(today)),
  jsonld_faq: SEO.ld(SEO.faqSchema()),
  home_agents: `<ul class="rel-grid">${products.map((x) => `<li><a href="products/${x.slug}/">${ic(x.icon)}<span class="pn">${esc(x.name)}</span><span class="pp">from ${'$' + x.price.setup.toLocaleString('en-US')} + ${'$' + x.price.monthly.toLocaleString('en-US')}/mo</span></a></li>`).join('')}<li><a href="partners/">${ic('layers')}<span class="pn">White label partner program</span><span class="pp">Agencies</span></a></li></ul>`,
  agents_rail: railHtml(),
  lineup: lineupHtml(),
  nav_products: [products.slice(0, 5), products.slice(5)].map((g, k) => `<div><p class="dd-h">${k ? 'Operations and insight' : 'Customer-facing agents'}</p>${g.map((x) => `<a href="products/${x.slug}/">${esc(x.name)}</a>`).join('')}</div>`).join(''),
  foot_products: products.map((x) => `<li><a href="products/${x.slug}/">${esc(x.name)}</a></li>`).join(''),
  foot_industries: industries.map((x) => `<li><a href="industries/${x.slug}/">${esc(x.name)}</a></li>`).join('') + '<li><a href="partners/">White label partners</a></li>',
  foot_services: D.services.map((x) => `<li><a href="services/${x.id}/">${esc(x.name)}</a></li>`).join(''),
  foot_packages: D.solutions.map((x) => `<li><a href="packages/${x.id}/">${esc(x.name)}</a></li>`).join(''),
};
let html = ['01-top', '02-flagship', '03-offer', '04-close'].map((p) => fs.readFileSync(src(`parts/${p}.html`), 'utf8')).join('\n');
// two passes: some placeholders (brand, logo) appear inside generated blocks
for (let pass = 0; pass < 2; pass++) html = html.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in map)) throw new Error('Missing placeholder: ' + k); return map[k]; });
fs.writeFileSync(dist('index.html'), html);
const css = ['base', 'sections', 'responsive', 'lineup', 'premium', 'blog', 'ocean', 'flow', 'vivid', 'art', 'theme-light.generated', 'themes'].map((f) => fs.readFileSync(src(`css/${f}.css`), 'utf8')).join('\n');
fs.writeFileSync(dist('styles.css'), css);
fs.writeFileSync(dist('app.js'), fs.readFileSync(src('app.js'), 'utf8') + '\n' + fs.readFileSync(src('flow.js'), 'utf8'));

// ---------- thank-you page ----------
fs.writeFileSync(dist('thank-you.html'), `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Thank you | eXPRTSOL</title><link rel="stylesheet" href="styles.css"></head><body class="ty"><main class="ty-in"><p class="logo">${logo}</p><h1 class="h-lg">Thank you. We have your inquiry.</h1><p class="sec-sub">We will reply by email or your preferred contact method. If it is urgent, call <a href="tel:${site.usTel}">${site.usPhone}</a> or message us on <a href="${site.wa}">WhatsApp</a>.</p><p><a class="btn btn-brass" href="/">Back to eXPRTSOL</a></p></main></body></html>`);

// ---------- one crawlable page per service and per AI package ----------
const topHtml = fs.readFileSync(src('parts/01-top.html'), 'utf8'), closeHtml = fs.readFileSync(src('parts/04-close.html'), 'utf8');
const fill = (h) => { for (let pass = 0; pass < 2; pass++) h = h.replace(/\{\{(\w+)\}\}/g, (m, k) => { if (!(k in map)) throw new Error('Missing placeholder: ' + k); return map[k]; }); return h; };
const navHtml = fill(topHtml.match(/<header class="nav"[\s\S]*?<\/header>/)[0]);
const footHtml = fill(closeHtml.slice(closeHtml.indexOf('<footer'), closeHtml.indexOf('<script src="app.js">')));
const rel = (h, depth) => {
  const pre = depth ? '../'.repeat(depth) : './';
  return h.replace(/href="#contact"([^>]*?)data-pick="([^"]+)"/g, (m, a, id) => `href="${pre}?pick=${id}#contact"${a}data-pick="${id}"`)
    .replace(/href="#top"/g, `href="${pre}"`).replace(/href="#(?!i-)/g, `href="${pre}#`)
    .replace(/(href|src)="(assets|services|packages|legal|products|industries|partners|about|blog|solutions|how-we-work|engagements|pricing|assessment|case-studies)\//g, `$1="${pre}$2/`);
};
const sprite0 = sprite;
const pageShell = ({ key, depth, title, description, body, schema, noindex = false, ogType = 'website', headExtra = '' }) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${SEO.headTags({ canonicalPath: key ? key + '/' : '', title, description, noindex, ogType, extra: headExtra })}
<meta name="theme-color" content="#000000">
<link rel="icon" type="image/png" href="${'../'.repeat(depth)}assets/favicon-64.png">
<link rel="preload" href="${'../'.repeat(depth)}assets/fonts/hanken-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${'../'.repeat(depth)}styles.css">
${schema || ''}
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="subpage">
${sprite0}
<a class="skip" href="#main">Skip to main content</a>
${rel(navHtml, depth)}
<main id="main">
${rel(body, depth)}
</main>
${rel(footHtml, depth)}
<script src="${'../'.repeat(depth)}app.js"></script>
</body>
</html>
`;
const asH1 = (h, lead) => h.replace(/<h3 class="h-md" id="([^"]+)">([\s\S]*?)<\/h3>/, (m, id, t) => `<h1 class="h-md" id="${id}">${lead ? esc(lead) : t}</h1>`)
  .replace(/(<span class="meter"[^>]*>[\s\S]*?<\/span>)<h4>([\s\S]*?)<\/h4>/g, '$1<h3>$2</h3>').replace(/<h4([ >])/g, '<h2$1').replace(/<\/h4>/g, '</h2>');
const crumbsHtml = (parentLabel, parentHref, name) => `<div class="wrap crumbs"><nav aria-label="Breadcrumb"><ol><li><a href="#top">Home</a></li><li><a href="${parentHref}">${parentLabel}</a></li><li aria-current="page">${esc(name)}</li></ol></nav></div>`;
const relatedHtml = (title, items) => `<section class="sec related tone-a" aria-labelledby="rel-h"><div class="wrap"><h2 class="h-md" id="rel-h">${title}</h2><ul class="rel-grid">${items.map((x) => `<li><a href="${x.href}">${ic(x.icon)}<span class="pn">${esc(x.name)}</span><span class="pp mono">${x.price}</span></a></li>`).join('')}</ul></div></section>`;
let pageCount = 0;
for (const s of D.services) {
  const key = `services/${s.id}`, m = SEO.meta(key);
  const sec = asH1(svcSection(s, 0), SEO.h1Lead[key]).replace(/<a class="textlink" href="services\/[^"]+\/">[^<]*<\/a>/, '');
  const same = D.services.filter((x) => x.group === s.group && x.id !== s.id).concat(D.services.filter((x) => x.group !== s.group && x.id !== s.id)).slice(0, 6);
  const csFor = csPublished.filter((c) => c.relatedService === s.id);
  const csHtml = csFor.length ? `<section class="sec related tone-b" aria-labelledby="cs-h"><div class="wrap"><h2 class="h-md" id="cs-h">See how we did it</h2><ul class="rel-grid">${csFor.map((c) => `<li><a href="case-studies/${c.id}/">${ic('layers')}<span class="pn">${esc(c.name)} case study</span><span class="pp mono">${esc(c.tag)}</span></a></li>`).join('')}</ul></div></section>` : '';
  const body = crumbsHtml('Services', '#services', s.name) + sec + csHtml + relatedHtml('More services', same.map((x) => ({ href: `services/${x.id}/`, icon: x.icon, name: x.name, price: 'from ' + D.money(x.from) })));
  fs.mkdirSync(dist(key), { recursive: true });
  fs.writeFileSync(dist(key + '/index.html'), pageShell({ key, depth: 2, title: m.title, description: m.description, body, schema: SEO.ld(SEO.pageSchema(key, today)) })); pageCount++;
}
for (const s of D.solutions) {
  const key = `packages/${s.id}`, m = SEO.meta(key);
  const sec = asH1(solSection(s, 0), SEO.h1Lead[key]).replace(/<a class="textlink" href="packages\/[^"]+\/">[^<]*<\/a>/, '');
  const others = D.solutions.filter((x) => x.id !== s.id);
  const body = crumbsHtml('AI packages', '#solutions', s.name) + sec + relatedHtml('More AI packages', others.map((x) => ({ href: `packages/${x.id}/`, icon: x.icon, name: x.name, price: x.prefix + D.money(x.price) })));
  fs.mkdirSync(dist(key), { recursive: true });
  fs.writeFileSync(dist(key + '/index.html'), pageShell({ key, depth: 2, title: m.title, description: m.description, body, schema: SEO.ld(SEO.pageSchema(key, today)) })); pageCount++;
}
for (const id of legalOrder) {
  const key = `legal/${id}`, m = SEO.meta(key);
  const body = crumbsHtml('Legal', '#top', legal[id].h1).replace(/<li><a href="#top">Legal<\/a><\/li>/, '<li>Legal</li>') + legalHtml(id, esc);
  fs.mkdirSync(dist(key), { recursive: true });
  fs.writeFileSync(dist(key + '/index.html'), pageShell({ key, depth: 2, title: m.title, description: m.description, body, schema: SEO.ld(SEO.legalSchema(key, legalUpdated)) })); pageCount++;
}
const writeLanding = (key, body) => { const m = SEO.meta(key); fs.mkdirSync(dist(key), { recursive: true }); fs.writeFileSync(dist(key + '/index.html'), pageShell({ key, depth: key.split('/').length, title: m.title, description: m.description, body, schema: SEO.ld(SEO.landingSchema(key, today)) })); pageCount++; };
for (const p of products) writeLanding(`products/${p.slug}`, productBody(p));
for (const i of industries) writeLanding(`industries/${i.slug}`, industryBody(i));
for (const c of csPublished) writeLanding(`case-studies/${c.id}`, caseStudyBody(c));
writeLanding('partners', partnersBody());
writeLanding('products', hubBody());
writeLanding('about', `<section class="sec tone-a lp-hero ab-hero"><div class="wrap"><p class="svc-kick">${ic('building')}<span>Company</span></p><h1 class="h-lg">About eXPRTSOL</h1><p class="lp-def">Who we are, how a project runs, the work we have done, how we handle responsible AI, and how pricing and engagement work.</p></div></section>` + fill(fs.readFileSync(src('parts/05-about.html'), 'utf8')));
// ---------- redesign pages: solutions, how we work, engagements, assessment ----------
writeLanding('solutions', O.solutionsHub());
for (const x of O.solutions) writeLanding(`solutions/${x.id}`, O.solutionBody(x));
writeLanding('solutions/real-estate-ai-receptionist', O.realEstateBody());
writeLanding('how-we-work', O.howBody());
writeLanding('engagements', O.engagementsBody());
writeLanding('pricing', O.pricingBody());
writeLanding('assessment', O.assessBody());
// ---------- blog: index, posts, RSS ----------
{
  const m = SEO.meta('blog'), feed = `<link rel="alternate" type="application/rss+xml" title="eXPRTSOL guides" href="../blog/rss.xml">`;
  fs.mkdirSync(dist('blog'), { recursive: true });
  fs.writeFileSync(dist('blog/index.html'), pageShell({ key: 'blog', depth: 1, title: m.title, description: m.description, body: `<div class="wrap crumbs"><nav aria-label="Breadcrumb"><ol><li><a href="#top">Home</a></li><li aria-current="page">Guides</li></ol></nav></div>` + indexBody(bposts), schema: SEO.ld(SEO.blogSchema('blog', today)), headExtra: feed })); pageCount++;
  for (const p of bposts) {
    const key = `blog/${p.id}`, pm = SEO.meta(key);
    const head = `<meta property="article:published_time" content="${p.date}">\n<meta property="article:modified_time" content="${p.updated || p.date}">\n<meta property="article:section" content="${esc(blogCategories.find((c) => c.id === p.category).name)}">\n<link rel="alternate" type="application/rss+xml" title="eXPRTSOL guides" href="../../blog/rss.xml">`;
    fs.mkdirSync(dist(key), { recursive: true });
    fs.writeFileSync(dist(key + '/index.html'), pageShell({ key, depth: 2, title: pm.title, description: pm.description, body: crumbsHtml('Guides', '../', p.title) + postBody(p, bposts), schema: SEO.ld(SEO.blogSchema(key, today)), ogType: 'article', headExtra: head })); pageCount++;
  }
  fs.writeFileSync(dist('blog/rss.xml'), rss(bposts, today));
}
// 404 (Netlify serves /404.html for unknown paths)
fs.writeFileSync(dist('404.html'), pageShell({ key: '', depth: 0, title: 'Page not found | eXPRTSOL', description: 'This page does not exist. Use the links to find a service, an AI package or the contact form.', noindex: true,
  body: `<section class="sec tone-b nf"><div class="wrap"><p class="eyebrow">Error 404</p><h1 class="h-lg">That page is not here.</h1><p class="sec-sub">It may have moved. Pick a service or package below, or go back to the home page.</p><ul class="rel-grid">${D.services.map((x) => `<li><a href="services/${x.id}/">${ic(x.icon)}<span class="pn">${esc(x.name)}</span><span class="pp mono">from ${D.money(x.from)}</span></a></li>`).join('')}</ul><p><a class="btn btn-brass" href="./">Back to the home page</a></p></div></section>` }));

// ---------- deploy and machine-readable files ----------
fs.writeFileSync(dist('robots.txt'), SEO.robots());
fs.writeFileSync(dist('sitemap.xml'), SEO.sitemap(today));
fs.writeFileSync(dist('llms.txt'), SEO.llmsTxt());
fs.writeFileSync(dist('llms-full.txt'), SEO.llmsFull());
fs.writeFileSync(dist('catalog.json'), SEO.catalog(today));
// Headers live in dist/_headers: Netlify reads it for both Git deploys and drag-and-drop uploads.
fs.writeFileSync(dist('_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: SAMEORIGIN
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/*.css
  Cache-Control: public, max-age=3600, must-revalidate

/*.js
  Cache-Control: public, max-age=3600, must-revalidate
`);
console.log('Built', fs.statSync(dist('index.html')).size, 'bytes,', pageCount, 'subpages');
