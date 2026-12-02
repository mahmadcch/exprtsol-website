// Generates the data deliverables in seo/ from src/products.mjs and the built dist/. Run after `node build.mjs`.
// Usage: node tools/seo-deliverables.mjs
import fs from 'node:fs'; import path from 'node:path';
import { products, industries, partners } from '../src/products.mjs';
import * as D from '../src/data.mjs';
const out = (f, s) => fs.writeFileSync(path.join('seo', f), s);
const csv = (rows) => rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n') + '\n';
const date = '2026-11-30', U = 'unknown';
const SRC = 'Brief seed list; manual SERP spot-check; no volume or difficulty tool connected';
const head = ['Keyword', 'Search intent', 'Monthly search volume', 'Keyword difficulty', 'CPC', 'Country', 'Research source', 'Research date', 'Commercial relevance', 'Existing ranking URL', 'Proposed target URL', 'Target AI service', 'Priority level', 'Validation status'];
const row = (k, intent, rel, url, svc, pri, status = 'Seed term. Metrics unverified') => [k, intent, U, U, U, 'US (primary); UK, CA, AU, AE secondary', SRC, date, rel, U, url, svc, pri, status];
const rows = [head];
rows.push(row('AI automation agency', 'Commercial investigation', 'High', '/', 'All', 'P1'));
for (const k of ['B2B AI automation services', 'Custom AI agent development company', 'AI workflow automation agency', 'Managed AI agent services', 'AI automation solutions for businesses', 'Done for you AI automation']) rows.push(row(k, 'Commercial investigation', 'High', '/', 'All', 'P2', 'Seed term. Metrics unverified. Competing results are large vendors'));
for (const p of products) {
  rows.push(row(p.kw, 'Commercial / transactional', 'High', `/products/${p.slug}/`, `${p.name} (${p.brand})`, 'P1'));
  for (const k of p.kw2) rows.push(row(k, 'Commercial / transactional', 'Medium-High', `/products/${p.slug}/`, `${p.name} (${p.brand})`, 'P2'));
}
rows.push(row('White label AI automation services', 'Commercial investigation', 'High', '/partners/', 'Partner program', 'P1'));
for (const k of ['White label AI agent development', 'White label AI voice agents', 'AI automation fulfillment for agencies', 'Outsourced AI development partner', 'White label n8n automation services', 'AI implementation partner for marketing agencies']) rows.push(row(k, 'Commercial investigation', 'Medium-High', '/partners/', 'Partner program', 'P2'));
rows.push(row('Custom AI agent development services', 'Commercial / transactional', 'High', '/services/ai-agents/', 'AI Agents and Autonomous Systems', 'P1', 'Seed term. SERP observed: marketplace listings and agency pages. Metrics unverified'));
for (const k of ['Hire AI agent development company', 'Custom multi-agent system development', 'AI API integration services', 'Custom AI business automation', 'AI ERP integration services', 'Managed AI development agency']) rows.push(row(k, 'Commercial / transactional', 'Medium-High', k.includes('integration') ? '/services/custom-ai-integrations/' : '/services/ai-agents/', k.includes('integration') ? 'Custom AI and Integrations' : 'AI Agents and Autonomous Systems', 'P2'));
for (const i of industries) { rows.push(row(i.kw, 'Commercial / transactional', 'Medium-High', `/industries/${i.slug}/`, i.products.join(', '), 'P2', 'Industry candidate. Demand unverified')); for (const k of i.kw2) rows.push(row(k, 'Commercial / transactional', 'Medium', `/industries/${i.slug}/`, i.products.join(', '), 'P3', 'Industry candidate. Demand unverified')); }
for (const k of ['AI receptionist for real estate', 'AI lead qualification for real estate']) rows.push(row(k, 'Commercial / transactional', 'High', '/ (AI Real Estate Lead Concierge, home page)', 'AI Real Estate Lead Concierge', 'P1', 'Existing flagship. Kept on the home page to avoid cannibalizing /products/ai-voice-receptionist/'));
out('keyword-research.csv', csv(rows));

// keyword map (one primary cluster per page)
const kmap = [['Page URL', 'Primary keyword', 'Supporting keywords', 'Search intent', 'Target industry', 'Keyword difficulty', 'Search volume', 'Data source', 'Research date', 'Competitor strength', 'Commercial relevance', 'Parent topic', 'Related pages', 'Primary conversion objective']];
kmap.push(['/', 'AI automation agency', 'AI real estate lead concierge; managed AI agent services', 'Commercial investigation', 'Real estate (flagship), general B2B', U, U, SRC, date, 'Not assessed for this term', 'High', 'AI automation', '/products/*, /services/ai-agents/', 'Book a strategy call']);
for (const p of products) kmap.push([`/products/${p.slug}/`, p.kw, p.kw2.join('; '), 'Commercial / transactional', (p.industries || []).join('; ') || 'General', U, U, SRC, date, 'Large vendors and marketplaces dominate broad terms; long-tail terms assumed more reachable (unverified)', 'High', p.name, p.related.map((r) => `/products/${r}/`).join('; '), 'Request a quote']);
kmap.push(['/partners/', 'White label AI automation services', 'White label AI agent development; AI implementation partner for marketing agencies', 'Commercial investigation', 'Agencies', U, U, SRC, date, 'Not assessed', 'High', 'AI partnerships', '/products/*', 'Request partner terms']);
for (const i of industries) kmap.push([`/industries/${i.slug}/`, i.kw, i.kw2.join('; '), 'Commercial / transactional', i.name, U, U, SRC, date, 'Not assessed', 'Medium-High', i.name, i.products.map((r) => `/products/${r}/`).join('; '), 'Request a quote']);
kmap.push(['/services/ai-agents/', 'Custom AI agent development services', 'Hire AI agent development company; custom multi-agent system development', 'Commercial / transactional', 'General', U, U, SRC, date, 'SERP observed: agency pages, directory listings (Clutch) and marketplaces', 'High', 'AI agent development', '/products/*', 'Send a brief']);
for (const s of D.services.filter((x) => x.id !== 'ai-agents')) kmap.push([`/services/${s.id}/`, '(existing page, unchanged keyword target)', '', 'Commercial', 'General', U, U, 'Existing page', date, 'Not assessed', 'Medium', s.name, '', 'Send a brief']);
out('keyword-map.csv', csv(kmap));
// cannibalization guard
out('cannibalization-rules.md', `# Cannibalization rules\n\nOne primary keyword cluster per page. Where two pages sit close, this is the split.\n\n| Topic | Page that owns it | Pages that must NOT target it |\n|---|---|---|\n| General AI voice receptionist services | /products/ai-voice-receptionist/ | home page, /services/conversational-voice-ai/ |\n| Real estate AI receptionist and lead qualification | Home page (AI Real Estate Lead Concierge) | /products/ai-voice-receptionist/, /products/ai-lead-qualification/ |\n| HVAC, plumbing, roofing | /industries/home-services/ | product pages (mention only) |\n| Custom voice AI engineering | /services/conversational-voice-ai/ | /products/ai-voice-receptionist/ |\n| Custom AI agent development | /services/ai-agents/ | /products/* |\n| Document intelligence service (build) vs processing product | /services/document-intelligence/ (engineering) and /products/ai-document-processing/ (outcome) | each links to the other, titles differ |\n| White label | /partners/ | all others |\n`);

// title and meta inventory + internal link map, read from the built dist/
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const pages = walk('dist').filter((f) => f.endsWith('.html') && !/thank-you|404/.test(f)).sort();
const un = (x) => x.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const inv = [['URL', 'Title', 'Title length', 'Meta description', 'Description length', 'H1']];
const edges = new Map(); const inbound = new Map();
for (const f of pages) {
  const html = fs.readFileSync(f, 'utf8'), u = '/' + path.relative('dist', f).replace(/index\.html$/, '');
  const t = un(html.match(/<title>(.*?)<\/title>/s)[1]), d = un(html.match(/<meta name="description" content="(.*?)"/s)[1]), h = (html.match(/<h1[^>]*>(.*?)<\/h1>/s) || [, ''])[1];
  inv.push([u, t, t.length, d, d.length, un(h)]);
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  const set = new Set();
  for (const m of main.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    const h2 = m[1]; if (/^(https?:|mailto:|tel:)/.test(h2) || /\.(png|css|js|pdf|svg)$/.test(h2)) continue;
    const abs = new URL(h2, 'https://x.test' + u).pathname; if (abs !== u) set.add(abs);
  }
  edges.set(u, set); for (const to of set) inbound.set(to, (inbound.get(to) || 0) + 1);
}
out('title-meta-inventory.csv', csv(inv));
const links = [['From page', 'To page', 'Where']];
for (const [from, set] of edges) for (const to of set) links.push([from, to, 'Main content']);
out('internal-links.csv', csv(links));
const orphan = pages.map((f) => '/' + path.relative('dist', f).replace(/index\.html$/, '')).filter((u) => u !== '/' && !inbound.get(u));
fs.writeFileSync('seo/.orphans.txt', orphan.join('\n'));
console.log('keywords', rows.length - 1, 'map rows', kmap.length - 1, 'pages', inv.length - 1, 'link edges', links.length - 1, 'orphans (main content)', orphan.length);
