// Static site generator. No dependencies: `node build.mjs` writes the site to ./dist
import { readFileSync, writeFileSync, mkdirSync, rmSync, readdirSync, copyFileSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, CATEGORIES, DEALS, TOP20 } from './src/registry.mjs';
import { REMOVED, statusOf } from './src/offers.mjs';
import { prepareContent } from './src/content-record.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const SRC = join(ROOT, 'src');
const OUT = join(ROOT, 'dist');

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const write = (rel, content) => { const p = join(OUT, rel); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, content); };
const ld = (j) => `<script type="application/ld+json">${JSON.stringify(j)}</script>`;
const longDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const usDate = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// ---- copy assets with content hashes for cache busting
rmSync(OUT, { recursive: true, force: true });
const hashes = {};
function copyDir(from, to) {
  mkdirSync(to, { recursive: true });
  for (const f of readdirSync(from)) {
    const a = join(from, f), b = join(to, f);
    if (statSync(a).isDirectory()) copyDir(a, b);
    else {
      copyFileSync(a, b);
      const rel = b.slice(OUT.length).replace(/\\/g, '/');
      hashes[rel] = createHash('sha1').update(readFileSync(a)).digest('hex').slice(0, 10);
    }
  }
}
copyDir(join(SRC, 'assets'), join(OUT, 'assets'));
copyDir(join(SRC, 'static'), OUT); // _headers, og-image.png
const asset = (p) => `${p}?v=${hashes[p] || '0'}`;

// ---- validate registry
const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
const DEAL = {};
for (const d of DEALS) {
  if (DEAL[d.slug]) throw new Error('Duplicate slug ' + d.slug);
  if (!CAT[d.cat]) throw new Error(`${d.slug}: unknown category ${d.cat}`);
  for (const k of ['name', 'discount', 'aff', 'desc']) if (!d[k]) throw new Error(`${d.slug}: missing ${k}`);
  DEAL[d.slug] = d;
}
for (const s of TOP20) if (!DEAL[s]) throw new Error(`TOP20: unknown deal ${s}`);
const inCat = (id) => DEALS.filter((d) => d.cat === id);
const dealUrl = (d) => `/${d.cat}/${d.slug}/`;
const status = d => statusOf(d, SITE.checked);
const dates = d => d.start && d.end ? `${longDate(d.start)} – ${longDate(d.end)}` : d.start ? `From ${longDate(d.start)}; end not specified` : d.end ? `Through ${longDate(d.end)}; start not specified` : 'Dates not specified';
const offerSummary = d => [d.discount, d.price && `Recorded price: ${d.price}`, d.base && `Regular: ${d.base}`, d.coupon && `Coupon: ${d.coupon}`, (d.start || d.end) && dates(d), status(d)].filter(Boolean).join(' · ');

// ---- long-form content for each deal page (src/content/<category>.mjs)
const CONTENT = {};
for (const c of CATEGORIES) {
  const mod = (await import(`./src/content/${c.id}.mjs`)).default;
  for (const [slug, x] of Object.entries(mod)) {
    if (REMOVED.has(slug)) continue;
    if (!DEAL[slug]) throw new Error(`src/content/${c.id}.mjs: content for unknown deal ${slug}`);
    if (DEAL[slug].cat !== c.id) throw new Error(`${slug}: content is in ${c.id}.mjs but the deal is in ${DEAL[slug].cat}`);
    CONTENT[slug] = prepareContent(slug, x);
  }
}
// Inline link markers in content: [aff|text] (this deal's affiliate link), [deal:slug|text] and [cat:id|text].
// Unknown slugs fail the build, so every internal link points at a real page.
function links(html, d) {
  return html.replace(/\[(aff|deal:[a-z0-9-]+|cat:[a-z0-9-]+)\|([^\]]+)\]/g, (m, kind, text) => {
    if (kind === 'aff') return `<a href="${esc(d.aff)}" target="_blank" rel="nofollow sponsored noopener">${text}</a>`;
    const [type, slug] = kind.split(':');
    if (type === 'deal') {
      if (!DEAL[slug]) throw new Error(`${d.slug}: link to unknown deal ${slug}`);
      if (slug === d.slug) throw new Error(`${d.slug}: links to itself`);
      return `<a href="${dealUrl(DEAL[slug])}">${text}</a>`;
    }
    if (!CAT[slug]) throw new Error(`${d.slug}: link to unknown category ${slug}`);
    return `<a href="/${slug}/">${text}</a>`;
  });
}
const plain = (html) => html.replace(/\[(?:aff|deal:[a-z0-9-]+|cat:[a-z0-9-]+)\|([^\]]+)\]/g, '$1').replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'");

// ---- layout for category and deal pages
const FONTS = `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>`;
function page({ path, title, description, body, jsonld, active, updated }) {
  const url = SITE.url + path;
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<link rel="canonical" href="${url}">
<link rel="icon" href="${SITE.icon}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/og-image.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE.url}/og-image.png">
${FONTS}
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=JetBrains+Mono:wght@600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${asset('/assets/app.css')}">
${ld(jsonld)}
</head>
<body>
<div class="top-banner">⚡ Black Friday &amp; Cyber Monday 2026 software, hosting, AI &amp; VPN deals</div>
<nav class="top-nav" aria-label="Deal categories"><div class="wrap top-nav-inner">
<a class="brand" href="/">BFCM<span>BloggerDeals</span></a><ul class="nav"><li><a href="/">All Deals</a></li>${CATEGORIES.map((c) => `<li><a href="/${c.id}/"${c.id === active ? ' class="active"' : ''}>${esc(c.name)}</a></li>`).join('')}</ul></div></nav>
<main class="wrap">
${body}
</main>
<footer><div class="wrap">
<p>Affiliate disclosure: some links on this page are affiliate links. If you buy through them, OnlineDecoded may earn a commission at no extra cost to you.</p>
<p><a href="/">All Black Friday deals</a> · <a href="${SITE.parent}">OnlineDecoded.com</a> · Updated ${updated}</p>
</div></footer>
</body>
</html>
`;
}
const crumbsLd = (items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE.url + path })) });

// ---- deal pages
const blocks = (list, d) => list.map((p) => (/^<(table|ul|ol|div|h3)[ >]/.test(p) ? links(p, d) : `<p>${links(p, d)}</p>`)).join('\n');
const ul = (list, d, cls = 'list') => `<ul class="${cls}">${list.map((x) => `<li>${links(x, d)}</li>`).join('')}</ul>`;
for (const d of DEALS) {
  const x = CONTENT[d.slug];
  const c = CAT[d.cat];
  if (!x) throw new Error(`No content written for ${d.slug} (src/content/${d.cat}.mjs)`);
  for (const k of ['about', 'steps', 'features', 'pros', 'cons', 'alternatives', 'details', 'fit', 'faqs', 'checked']) if (!x[k]) throw new Error(`${d.slug}: content is missing ${k}`);
  for (const [s] of x.alternatives) if (!DEAL[s] || s === d.slug) throw new Error(`${d.slug}: bad alternative ${s}`);
  const path = dealUrl(d);
  const title = x.title || `${d.name} Black Friday Deal 2026: ${d.discount}${d.price ? ` (${d.price})` : ''}`;
  const description = x.meta || `${d.name} Black Friday 2026 deal: ${d.discount}${d.price ? `, from ${d.price}${d.base ? ` (regular ${d.base})` : ''}` : ''}. ${d.desc}`.slice(0, 158);
  const peers = inCat(d.cat);
  const i = peers.indexOf(d);
  const similar = peers.length > 1 ? Array.from({ length: Math.min(6, peers.length - 1) }, (_, k) => peers[(i + 1 + k) % peers.length]) : [];
  const n = esc(d.name);
  const sections = [
    [`What is ${n}?`, blocks(x.about, d)],
    [`How to grab the ${n} Black Friday deal`, ul(x.steps, d, 'steps').replace(/^<ul/, '<ol').replace(/ul>$/, 'ol>')],
    [`Best ${n} features`, `<ul class="list">${x.features.map(([a, b]) => `<li><strong>${links(a, d)}:</strong> ${links(b, d)}</li>`).join('')}</ul>`],
    [`${n} pros and cons`, `<div class="pc"><div class="pro"><h3>Pros</h3>${ul(x.pros, d)}</div><div class="con"><h3>Cons</h3>${ul(x.cons, d)}</div></div>`],
    [`Best ${n} alternatives`, `<ul class="list">${x.alternatives.map(([s, t]) => `<li><a href="${dealUrl(DEAL[s])}">${esc(DEAL[s].name)}</a> (${esc(DEAL[s].discount)}): ${links(t, d)}</li>`).join('')}</ul>`],
    [`${n} Black Friday 2026 deal details`, blocks(x.details, d)],
    [`Who ${n} is a good fit for`, ul(x.fit, d)],
    x.check && ['Things to check first', ul(x.check, d)],
    x.refund && ['Refund policy and free trial', blocks(x.refund, d)],
    [`${n} Black Friday FAQ`, x.faqs.map(([q, a]) => `<h3 class="q">${links(q, d)}</h3>\n<p>${links(a, d)}</p>`).join('\n') + `\n<p class="note" style="margin-top:6px">${links(x.checked, d)}</p>`],
  ].filter(Boolean);
  const body = `<div class="crumbs"><a href="/">All deals</a> › <a href="/${c.id}/">${esc(c.name)}</a> › ${n}</div>
<div class="card">
<span class="tag">${esc(c.name)}</span><span class="badge">${esc(d.discount)}</span>
<h1>${n} Black Friday Deal 2026</h1>
<p>${esc(d.desc)}</p>
<a class="btn" href="${esc(d.aff)}" target="_blank" rel="nofollow sponsored noopener">Check current offer on ${n} →</a>

<h2>Deal at a glance</h2>
<table>
<tr><th>Discount</th><td>${esc(d.discount)}</td></tr>
<tr><th>Deal price</th><td>${esc(d.price || 'See offer page')}</td></tr>
<tr><th>Regular price</th><td>${esc(d.base || 'Not listed on the offer page')}</td></tr>
<tr><th>Campaign period</th><td>${esc(dates(d))}</td></tr>
<tr><th>Status</th><td>${esc(status(d))}</td></tr>
<tr><th>Coupon</th><td>${esc(d.coupon || 'Not specified')}</td></tr>
<tr><th>Category</th><td><a href="/${c.id}/">${esc(c.name)}</a></td></tr>
</table>

${sections.map(([h, html]) => `<h2>${h}</h2>\n${html}`).join('\n')}

<h2>Before you buy</h2>
<p>${esc(c.intro)}</p>
<p>Confirm the final price, billing term and renewal rate on the ${n} checkout page before you pay. Black Friday promotions can change or end without notice.</p>

<h2>Similar ${esc(c.name)} deals</h2>
<div class="links">${similar.map((s) => `<a href="${dealUrl(s)}">${esc(s.name)} (${esc(s.discount)})</a>`).join('')}</div>
<p class="note">See all <a href="/${c.id}/">${peers.length} ${esc(c.name)} Black Friday deals</a> or browse the <a href="/">full deals directory</a>.</p>
</div>`;
  write(`${d.cat}/${d.slug}/index.html`, page({
    path, title, description, body, active: d.cat, updated: SITE.updated,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      crumbsLd([['Home', '/'], [c.name, `/${c.id}/`], [d.name, path]]),
      { '@type': 'WebPage', '@id': SITE.url + path, url: SITE.url + path, name: title, description, dateModified: SITE.updated, isPartOf: { '@id': `${SITE.url}/#website` } },
      { '@type': 'FAQPage', mainEntity: x.faqs.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a) } })) },
    ] },
  }));
}

// ---- category pages
for (const c of CATEGORIES) {
  const list = inCat(c.id);
  const path = `/${c.id}/`;
  const description = `${list.length} Black Friday 2026 ${c.name.toLowerCase()} deals, including ${list.slice(0, 4).map((d) => d.name).join(', ')}. Compare discounts, deal prices and regular prices.`.slice(0, 158);
  const rows = list.map((d) => `<tr><td><a href="${dealUrl(d)}">${esc(d.name)}</a></td><td>${esc(d.discount)}<br><small>${esc(status(d))}</small></td><td>${esc(d.price || 'See offer')}</td><td>${esc(d.base || '—')}</td></tr>`).join('');
  const cards = list.map((d) => `<article class="deal"><span class="tag">${esc(d.discount)}</span>
<h3><a href="${dealUrl(d)}">${esc(d.name)} Black Friday Deal</a></h3>
<p><strong>${esc(d.discount)}</strong> · ${esc(status(d))} · ${d.price ? esc(d.price) + (d.base ? ` (regular ${esc(d.base)})` : '') : 'See offer page for pricing'}<br>${esc(d.desc)}</p>
<div class="row"><a class="claim" href="${esc(d.aff)}" target="_blank" rel="nofollow sponsored noopener">Check offer →</a><a class="more" href="${dealUrl(d)}">Details</a></div></article>`).join('');
  const body = `<div class="crumbs"><a href="/">All deals</a> › ${esc(c.name)}</div>
<div class="card"><span class="tag">${list.length} deals</span>
<h1>${esc(c.title)}</h1><p>${esc(c.intro)}</p>
<table><tr><th style="width:auto">Provider</th><th style="width:auto">Discount</th><th style="width:auto">Deal price</th><th style="width:auto">Regular</th></tr>
${rows}</table></div>
<div class="grid">${cards}</div>
<div class="card" style="margin-top:28px"><h2>Other deal categories</h2><div class="links">${CATEGORIES.filter((o) => o !== c).map((o) => `<a href="/${o.id}/">${esc(o.name)}</a>`).join('')}</div></div>`;
  write(`${c.id}/index.html`, page({
    path, title: c.title, description, body, active: c.id, updated: SITE.checked,
    jsonld: { '@context': 'https://schema.org', '@graph': [
      crumbsLd([['Home', '/'], [c.name, path]]),
      { '@type': 'CollectionPage', url: SITE.url + path, name: c.title, description, dateModified: SITE.checked, mainEntity: { '@type': 'ItemList', numberOfItems: list.length, itemListElement: list.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: `${d.name} Black Friday Deal`, url: SITE.url + dealUrl(d) })) } },
    ] },
  }));
}

// ---- home page
const HOME_FAQS = [
  ['Where can I find the best Black Friday deals for 2026?', `This directory lists ${DEALS.length} Black Friday 2026 deals on web hosting, VPNs, AI writing tools, SEO software, and WordPress plugins, including historical offers and current availability information. Each deal has its own page with recorded prices where available.`],
  ['When do the best Black Friday deals start in 2026?', 'Most software companies and hosting platforms start offering early Black Friday deals in mid-November 2026, running through Cyber Monday and Cyber Week.'],
  ['Do I need coupon codes for these Black Friday deals?', "Most deals listed here do not need a coupon code; the discount is shown on the provider's checkout page after you follow the deal link. Always confirm the final price and renewal rate before paying."],
];
const label = (d) => CAT[d.cat].label;
const top = TOP20.map((s) => DEAL[s]);
const homeJsonld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebSite', '@id': `${SITE.url}/#website`, url: `${SITE.url}/`, name: 'Best Black Friday Deals 2026 Directory', description: 'Comprehensive list of the best Black Friday and Cyber Monday 2026 tech, software, hosting, and VPN deals.', publisher: { '@type': 'Organization', name: 'OnlineDecoded', url: SITE.parent } },
  { '@type': 'ItemList', name: 'Best Black Friday Deals 2026 - Top Picks', numberOfItems: top.length, itemListElement: top.map((d, i) => ({ '@type': 'ListItem', position: i + 1, name: `${d.name} Black Friday Deal`, url: SITE.url + dealUrl(d) })) },
  { '@type': 'FAQPage', mainEntity: HOME_FAQS.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
] };
const quickRow = (d, i) => `
        <tr>
          <td style="color:var(--muted); font-family:var(--font-mono); font-size:12px;">${i + 1}</td>
          <td><a class="provider-link" href="${dealUrl(d)}" style="color:#f8fafc; font-weight:700;">${esc(d.name)}</a></td>
          <td><span style="color:#818cf8; font-size:12px; font-weight:600;">${esc(label(d))}</span></td>
          <td><span class="deal-badge-pill">${esc(d.discount)}</span><br><small style="color:var(--muted)">${esc(status(d))}</small></td>
          <td>
            <div class="table-actions">
              <a href="${esc(d.aff)}" target="_blank" rel="nofollow sponsored noopener" class="btn-table">Claim Deal &rarr;</a>
              <a class="btn-table-review" href="${dealUrl(d)}">Check Full Details</a>
            </div>
          </td>
        </tr>`;
const dealCard = (d) => `
        <article class="deal-card" data-category="${d.cat}" data-s="${esc((d.name + ' ' + d.desc + ' ' + label(d)).toLowerCase())}">
          <div class="deal-card-top">
            <span class="deal-category-tag">${esc(label(d))}</span>
            <span class="deal-badge">${esc(d.discount)}</span>
          </div>
          <h2><a href="${dealUrl(d)}">${esc(d.name)}</a></h2>
          <p class="deal-intro">${esc(d.desc)}</p>
          <strong class="deal-subhead">Best features</strong>
          <ul class="deal-features">${CONTENT[d.slug].features.slice(0,5).map(([name]) => `<li>${esc(plain(name))}</li>`).join('')}</ul>
          <strong class="deal-subhead">2026 deal details</strong>
          <p class="deal-offer">${esc(offerSummary(d))}${d.terms ? `<br>${esc(d.terms)}` : ''}</p>
          <div class="deal-card-footer">
            <a href="${esc(d.aff)}" class="btn-claim" target="_blank" rel="nofollow sponsored noopener">Claim Deal &rarr;</a>
            <a class="btn-details" href="${dealUrl(d)}">Check Full Details</a>
          </div>
        </article>`;
const searchCatalog = DEALS.map(d => ({ name:d.name, desc:d.desc, label:label(d), discount:d.discount, summary:offerSummary(d), href:dealUrl(d), aff:d.aff, search:(d.name+' '+d.desc+' '+label(d)+' '+d.discount+' '+d.slug).toLowerCase() }));
const searchJson = JSON.stringify(searchCatalog).replace(/</g, '\\u003c');
write('index.html', `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Best Black Friday Deals 2026: Software, Hosting, VPN &amp; AI Tools</title>
  <meta name="description" content="Discover the best Black Friday deals of 2026: 20 featured recommendations with offer dates, product features and links to detailed 2026 deal guides.">
  <meta name="keywords" content="Best Black Friday Deals, Best Black Friday Deals 2026, Black Friday Software Deals, Black Friday Hosting Deals, Best Black Friday VPN Deals, Black Friday AI Deals, Cyber Monday SaaS Discounts, Blogger Black Friday Deals">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
  <link rel="canonical" href="${SITE.url}/">
  <meta name="theme-color" content="#090a0f">
  <link rel="icon" href="${SITE.icon}" sizes="any">
  <link rel="apple-touch-icon" href="${SITE.icon}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Best Black Friday Deals 2026">
  <meta property="og:title" content="Best Black Friday Deals 2026 — Software, Hosting &amp; VPNs">
  <meta property="og:description" content="${DEALS.length} Black Friday 2026 discounts on hosting, VPNs, SEO tools, WordPress plugins, and AI writing platforms.">
  <meta property="og:url" content="${SITE.url}/">
  <meta property="og:image" content="${SITE.url}/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="${SITE.url}/og-image.png">
  ${FONTS}
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${asset('/assets/home.css')}">
  ${ld(homeJsonld)}
  <script src="${asset('/assets/home.js')}" defer></script>
</head>
<body>

  <div class="top-banner">⚡ Black Friday 2026: Tech, Hosting, AI &amp; VPN Deals</div>

  <nav class="top-nav" aria-label="Main Category Navigation">
    <div class="wrap top-nav-inner">
      <a class="brand-logo" href="/">BFCM<span>BloggerDeals</span></a>
      <ul class="nav-menu-list" id="topNavMenu">
        <li><a class="nav-link active" data-cat="all" href="/">All Deals</a></li>
${CATEGORIES.map((c) => `        <li><a class="nav-link" data-cat="${c.id}" href="/${c.id}/">${esc(c.nav)}</a></li>`).join('\n')}
      </ul>
    </div>
  </nav>

  <div id="catalogView">
    <header class="hero">
      <div class="wrap">
        <div class="hero-badge">Black Friday &amp; Cyber Monday Deals 2026</div>
        <h1>Best Black Friday Deals on Software &amp; Tech<br><span>Hand-Curated for High Performance</span></h1>
        <p>Compare featured 2026 deals on hosting, VPNs, SEO and AI tools. See recorded promotion dates and check current prices before buying.</p>
      </div>
    </header>

    <section class="quick-section">
      <div class="wrap">
        <div class="quick-box">
          <div class="quick-title">
            <span>🔥 Best Black Friday Deals — Top ${top.length} Recommendations</span>
            <span style="font-size: 12px; color: var(--muted); font-family: var(--font-mono);">Updated ${longDate(SITE.checked)}</span>
          </div>
          <table class="quick-table">
            <thead>
              <tr><th>#</th><th>Provider</th><th>Category</th><th>Discount</th><th>Actions</th></tr>
            </thead>
            <tbody id="quickTableBody">${top.map(quickRow).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <div class="filter-sticky-bar">
      <div class="wrap">
        <input type="text" id="searchInput" class="search-input" placeholder="Search the best Black Friday deals by tool name, category, or keyword..." aria-label="Search deals" autocomplete="off">
      </div>
    </div>

    <main class="wrap">
      <h2 class="featured-title" id="featuredTitle">Top ${top.length} Black Friday Deal Recommendations</h2>
      <div class="deal-grid" id="dealsGrid">${top.map(dealCard).join('')}
      </div>
      <div class="deal-grid" id="searchResults" hidden>
      </div>
      <script type="application/json" id="searchCatalog">${searchJson}</script>
      <div>
        <p id="noDeals" hidden style="color:var(--muted); text-align:center; padding:30px 0;">No deals match your search. Try another keyword or category.</p>
      </div>
    </main>

    <section class="faq-section">
      <div class="wrap" style="max-width:860px;">
        <h2>Black Friday Deals 2026: FAQ</h2>
${HOME_FAQS.map(([q, a]) => `        <div class="faq-item"><h4>${esc(q)}</h4><p>${esc(a)}</p></div>`).join('\n')}
      </div>
    </section>

    <section class="newsletter-section">
      <div class="wrap">
        <div class="newsletter-box">
          <h2>Never Miss the Best Black Friday Deals</h2>
          <p>Get instant alerts when top flash sales and exclusive creator discounts drop during Cyber Week.</p>
          <form class="newsletter-form" action="https://app.kit.com/forms/1750248/subscriptions" method="POST">
            <input type="hidden" name="form_id" value="1750248">
            <input type="hidden" name="tags" value="bfcm-deals-website">
            <input type="email" name="email_address" placeholder="Enter your email address" required>
            <button type="submit" class="btn-submit">Subscribe Free →</button>
          </form>
        </div>
      </div>
    </section>
  </div>

  <div class="popup-overlay" id="popupOverlay" role="dialog" aria-modal="true" aria-labelledby="popupTitle">
    <div class="popup-box">
      <button class="popup-close" id="popupClose" aria-label="Close popup">✕</button>
      <div class="popup-badge">🔥 Limited Time Black Friday</div>
      <h3 id="popupTitle">Get Flash Deal Alerts</h3>
      <p class="popup-desc">Subscribe to get verified Black Friday discount drops and price alerts for bloggers and creators straight to your inbox.</p>
      <form class="popup-form" action="https://app.kit.com/forms/1750248/subscriptions" method="POST">
        <input type="hidden" name="form_id" value="1750248">
        <input type="hidden" name="tags" value="bfcm-deals-popup">
        <input type="text" name="name" placeholder="Your Name" required>
        <input type="email" name="email_address" placeholder="Your Email Address" required>
        <button type="submit" class="btn-popup-submit">Yes, Send Me Exclusive Deals →</button>
      </form>
      <p style="font-size: 11px; color: var(--muted); margin-top: 12px; font-family: var(--font-mono);">No spam. 100% privacy. Unsubscribe anytime.</p>
    </div>
  </div>

  <footer>
    <div class="wrap">
      <nav class="footer-cats" aria-label="Deal categories">
${CATEGORIES.map((c) => `        <a href="/${c.id}/">${esc(c.footer)}</a>`).join('\n')}
      </nav>
      <p style="margin-bottom:8px;">© 2026 BFCM Blogger Deals. Powered by <a href="${SITE.parent}">OnlineDecoded.com</a>, a blog about blogging, WordPress, hosting and affiliate marketing.</p>
      <p style="font-size:12px; color:#64748b;">Disclosures: When you buy through our links, we may earn an affiliate commission at no additional cost to you.</p>
    </div>
  </footer>
</body>
</html>
`);

// ---- 404
write('404.html', `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page not found | Best Black Friday Deals 2026</title>
  <meta name="robots" content="noindex, follow">
  <meta name="theme-color" content="#090a0f">
  <link rel="icon" href="${SITE.icon}" sizes="any">
  ${FONTS}
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${asset('/assets/404.css')}">
</head>
<body>
  <main>
    <h1>Page not found</h1>
    <p>This deal page doesn't exist or has been removed. Browse the featured recommendations and category links on the homepage.</p>
    <a class="btn" href="/">See all Black Friday deals</a>
  </main>
</body>
</html>
`);

// ---- sitemap, robots, llms.txt
const url = (loc, lastmod, changefreq, priority) => `  <url>\n    <loc>${SITE.url}${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[url('/', SITE.checked, 'daily', '1.0'),
  ...CATEGORIES.map((c) => url(`/${c.id}/`, SITE.checked, 'daily', '0.8')),
  ...DEALS.map((d) => url(dealUrl(d), SITE.updated, 'weekly', '0.6'))].join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml`);
write('llms.txt', `# Black Friday & Cyber Monday 2026 Deals for Bloggers

> A directory of Black Friday and Cyber Monday 2026 offers on web hosting, WordPress plugins, marketing, AI writing, SEO, design, VPN and utility software, run by OnlineDecoded.com. Each deal page explains the product, the offer terms published on the vendor's site (checked ${longDate(SITE.checked)}), plan prices, refund policy, alternatives and an FAQ. Campaign status and known dates are recorded separately. Offers marked unconfirmed should be checked with the merchant.

## Site Overview
- URL: ${SITE.url}/
- Total deals: ${DEALS.length}
- Categories: ${CATEGORIES.length}
- Last updated: ${usDate(SITE.checked)}
- Black Friday 2026: ${SITE.blackFriday}; Cyber Monday 2026: ${SITE.cyberMonday}

## Categories
${CATEGORIES.map((c) => `
### ${c.name} (${inCat(c.id).length} deals)
${c.llms} Category page: ${SITE.url}/${c.id}/

${inCat(c.id).map((d) => `- [${d.name}](${SITE.url}${dealUrl(d)}): ${d.discount}`).join('\n')}
`).join('')}
## Affiliate Disclosure
Links to merchants on this site are affiliate links. OnlineDecoded may earn a commission if you buy through them, at no extra cost to you. Prices and terms can change at any time; always confirm on the merchant's checkout page.

## Sitemap
${SITE.url}/sitemap.xml
`);

console.log(`Built ${DEALS.length} deal pages and ${CATEGORIES.length} category pages into dist/`);
