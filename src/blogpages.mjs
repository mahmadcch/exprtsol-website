// Renders the blog index, the post pages and the RSS feed. All HTML is generated at build time.
import fs from 'node:fs';
import path from 'node:path';
import { marked } from './vendor/marked.esm.js';
import { site } from './data.mjs';
import { blogPosts, blogCategories, blogAuthor } from './blog.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const chev = '<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const fmtDate = (iso) => { const [y, m, d] = iso.split('-').map(Number); return `${MONTHS[m - 1]} ${d}, ${y}`; };
const catName = (id) => blogCategories.find((c) => c.id === id).name;

// Newest first everywhere (guides index, RSS, related posts). Same-date posts keep their order in blog.mjs, featured ones first.
export const loadPosts = (root) => blogPosts.map((p, i) => {
  const md = fs.readFileSync(path.join(root, 'src', 'blog-posts', p.file), 'utf8');
  const words = md.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return { ...p, md, words, minutes: Math.max(3, Math.round(words / 220)), _i: i };
}).sort((a, b) => b.date.localeCompare(a.date) || (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a._i - b._i);

// Markdown to HTML, then: root links become relative to the page depth, tables scroll on phones,
// and links that leave the site open safely in a new tab.
const render = (md, pre) => {
  let h = marked.parse(md, { gfm: true });
  h = h.replace(/<table>/g, '<div class="tbl" tabindex="0" role="region" aria-label="Table, scrolls sideways on small screens"><table>').replace(/<\/table>/g, '</table></div>');
  h = h.replace(/href="\/(?!\/)([^"]*)"/g, (m, p) => `href="${pre}${p}"`);
  h = h.replace(/href="(https?:\/\/[^"]+)"/g, 'href="$1" target="_blank" rel="noopener"');
  h = h.replace(/<input disabled="" type="checkbox">/g, '<input disabled type="checkbox" aria-hidden="true">');
  return h;
};

const card = (p, pre) => `<article class="bcard" data-cat="${p.category}"><p class="bcat">${esc(catName(p.category))}</p><h3><a href="${pre}blog/${p.id}/">${esc(p.title)}</a></h3><p class="bdesc">${esc(p.description)}</p><p class="bmeta">${p.showDate ? `<time datetime="${p.date}">${fmtDate(p.date)}</time> · ` : ''}${p.minutes} min read</p></article>`;

export const indexBody = (posts) => {
  const feat = posts.filter((p) => p.featured), rest = posts;
  const cats = blogCategories.filter((c) => posts.some((p) => p.category === c.id));
  return `<section class="sec blog-hero" aria-labelledby="blog-h"><div class="wrap">
  <p class="eyebrow">Guides</p>
  <h1 class="h-lg" id="blog-h">Practical guides on AI voice, lead handling and automation</h1>
  <p class="sec-sub">Plain-language guides from the team that builds the agents: what things cost, how to set them up, and what to measure. Prices quoted for eXPRTSOL match our pricing pages.</p>
  <p class="blog-feed"><a class="fx-link" href="rss.xml">Subscribe by RSS ${chev}</a></p>
</div></section>
<section class="sec blog-feat" aria-labelledby="bf-h"><div class="wrap"><h2 class="h-md" id="bf-h">Start here</h2><div class="bgrid bgrid-3">${feat.map((p) => card(p, '../')).join('')}</div></div></section>
<section class="sec blog-all" aria-labelledby="ba-h"><div class="wrap"><h2 class="h-md" id="ba-h">All guides</h2>
  <div class="bfilter" role="group" aria-label="Filter guides by topic"><button type="button" class="on" data-blog-cat="all" aria-pressed="true">All</button>${cats.map((c) => `<button type="button" data-blog-cat="${c.id}" aria-pressed="false">${esc(c.name)}</button>`).join('')}</div>
  <div class="bgrid" id="blogGrid">${rest.map((p) => card(p, '../')).join('')}</div>
  <p class="fine blog-empty" id="blogEmpty" hidden>No guides in this topic yet.</p>
</div></section>
<section class="sec blog-cta" aria-labelledby="bc-h"><div class="wrap"><h2 class="h-md" id="bc-h">Want this applied to your business?</h2><p class="sec-sub">Tell us what you handle today. We reply with a written scope and a fixed price.</p><p><a class="btn btn-brass btn-lg" href="${site.book}" target="_blank" rel="noopener">Book a Free Strategy Call</a> <a class="btn btn-ghost btn-lg" href="../products/">See AI agents and pricing</a></p></div></section>`;
};

export const postBody = (p, posts) => {
  const related = (posts.filter((x) => x.id !== p.id && x.category === p.category).concat(posts.filter((x) => x.id !== p.id && x.category !== p.category))).slice(0, 3);
  const share = encodeURIComponent(`${site.url}/blog/${p.id}/`), st = encodeURIComponent(p.title);
  return `<article class="blog-post"><header class="sec bp-head"><div class="wrap bp-narrow">
  <p class="bcat"><a href="../">${esc(catName(p.category))}</a></p>
  <h1 class="bp-title">${esc(p.title)}</h1>
  <p class="bp-lede">${esc(p.description)}</p>
  <div class="bp-by"><img class="bp-av" src="../../${blogAuthor.photo}" width="48" height="48" alt="" loading="lazy" decoding="async"><p><span class="bp-name">${esc(blogAuthor.name)}</span><span class="bp-role">${esc(blogAuthor.role)}</span></p><p class="bp-when">${p.showDate ? `Published <time datetime="${p.date}">${fmtDate(p.date)}</time><br>` : ''}${p.updated ? `Updated <time datetime="${p.updated}">${fmtDate(p.updated)}</time><br>` : ''}${p.minutes} min read</p></div>
</div></header>
<div class="wrap bp-narrow"><div class="prose">${render(p.md, '../../')}</div>
  <aside class="bp-cta" aria-label="Talk to us"><h2>Want help applying this?</h2><p>Book a free strategy call. We map your situation and send a written scope and price. No obligation.</p><p><a class="btn btn-brass" href="${site.book}" target="_blank" rel="noopener">Book a Free Strategy Call</a> <a class="btn btn-ghost" href="../../products/">See AI agents and pricing</a></p></aside>
  <footer class="bp-foot"><ul class="bp-tags" aria-label="Topics">${p.tags.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    <p class="bp-share"><span>Share:</span> <a href="https://www.linkedin.com/sharing/share-offsite/?url=${share}" target="_blank" rel="noopener">LinkedIn</a> <a href="https://twitter.com/intent/tweet?url=${share}&amp;text=${st}" target="_blank" rel="noopener">X</a> <a href="mailto:?subject=${st}&amp;body=${share}">Email</a></p></footer>
</div>
<section class="sec bp-rel" aria-labelledby="rel-h"><div class="wrap"><h2 class="h-md" id="rel-h">More guides</h2><div class="bgrid bgrid-3">${related.map((x) => card(x, '../../')).join('')}</div></div></section></article>`;
};

export const rss = (posts, today) => `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>${esc(site.name)} guides</title><link>${site.url}/blog/</link><description>Practical guides on AI voice agents, lead handling and automation.</description><language>en</language><atom:link href="${site.url}/blog/rss.xml" rel="self" type="application/rss+xml"/><lastBuildDate>${new Date(today + 'T00:00:00Z').toUTCString()}</lastBuildDate>
${posts.map((p) => `<item><title>${esc(p.title)}</title><link>${site.url}/blog/${p.id}/</link><guid isPermaLink="true">${site.url}/blog/${p.id}/</guid><pubDate>${new Date(p.date + 'T00:00:00Z').toUTCString()}</pubDate><category>${esc(catName(p.category))}</category><description>${esc(p.description)}</description></item>`).join('\n')}
</channel></rss>
`;

// Home page: "Latest guides" slider. A scroll-snap row (works without JS); app.js adds the arrow buttons.
export const latestSlider = (posts) => {
  const list = posts.slice().sort((a, b) => (b.date + (b.featured ? '1' : '0')).localeCompare(a.date + (a.featured ? '1' : '0'))).slice(0, 6);
  const arrow = (d) => `<svg class="ic" aria-hidden="true" viewBox="0 0 24 24"><path d="${d}"/></svg>`;
  return `<section class="sec s-b latest" id="guides" aria-labelledby="latest-h"><div class="wrap">
  <div class="latest-top"><div><p class="eyebrow">Guides</p><h2 class="h-lg" id="latest-h">Latest guides</h2><p class="sec-sub">What AI voice and automation cost, how to set them up, and what to measure.</p></div>
  <div class="latest-ctl" aria-label="Scroll the guides"><button type="button" class="lat-btn" id="latPrev" aria-label="Previous guides" disabled>${arrow('M15 6l-6 6 6 6')}</button><button type="button" class="lat-btn" id="latNext" aria-label="Next guides">${arrow('M9 6l6 6-6 6')}</button></div></div>
  <div class="latest-track" id="latTrack" tabindex="0" role="region" aria-label="Latest guides, scrolls sideways">${list.map((p) => `<article class="bcard lat-card"><p class="bcat">${esc(catName(p.category))}</p><h3><a href="blog/${p.id}/">${esc(p.title)}</a></h3><p class="bdesc">${esc(p.description)}</p><p class="bmeta">${p.showDate ? `<time datetime="${p.date}">${fmtDate(p.date)}</time> · ` : ''}${p.minutes} min read</p></article>`).join('')}</div>
  <p class="latest-all"><a class="fx-link" href="blog/">See all guides ${chev}</a></p>
</div></section>`;
};
