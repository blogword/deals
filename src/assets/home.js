// Homepage behaviour: full-catalog search and legacy hash redirects. The popup lives in popup.js.
(function () {
  const featured = document.getElementById('dealsGrid');
  const title = document.getElementById('featuredTitle');
  const results = document.getElementById('searchResults');
  const empty = document.getElementById('noDeals');
  const search = document.getElementById('searchInput');
  const catalog = JSON.parse(document.getElementById('searchCatalog')?.textContent || '[]');
  function el(tag, cls, value) {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (value) node.textContent = value;
    return node;
  }
  function resultCard(d) {
    const card = el('article','deal-card');
    const top = el('div','deal-card-top');
    let mark;
    if (d.logo) { mark = el('span','logo logo-img'); const img = el('img'); img.src = d.logo; img.alt = d.name + ' logo'; img.width = 46; img.height = 46; mark.append(img); }
    else { mark = el('span','logo',d.mark); mark.style.setProperty('--h', d.hue); mark.setAttribute('aria-hidden','true'); }
    const h = el('h3'); const link = el('a','',d.name); link.href=d.href; h.append(link);
    const id = el('div'); id.append(h, el('span','deal-category-tag',d.label));
    top.append(mark, id, el('span','deal-badge',d.discount));
    const footer = el('div','deal-card-footer');
    const claim=el('a','btn-claim','Claim Deal →'); claim.href=d.aff; claim.target='_blank'; claim.rel='nofollow sponsored noopener';
    const more=el('a','btn-details','Check Full Details'); more.href=d.href;
    footer.append(claim,more);
    card.append(top,el('p','',d.desc),el('p','',d.summary),footer);
    return card;
  }
  function applyFilters() {
    const q = search ? search.value.toLowerCase().trim() : '';
    if (!featured || !results) return;
    featured.hidden = Boolean(q);
    results.hidden = !q;
    if(title) title.textContent = q ? 'Search results' : 'Top 20 Black Friday Deal Recommendations';
    const matches = q ? catalog.filter(d => q.split(/\s+/).every(word => d.search.includes(word))) : [];
    results.replaceChildren(...matches.map(resultCard));
    if (empty) empty.hidden = !q || matches.length > 0;
  }
  if (search) search.addEventListener('input', applyFilters);
  applyFilters();

  // ---- legacy router: old #/<category>/<slug>/ links go to the real static page
  function handleRoute() {
    const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (parts.length < 2) return;
    const slug = parts[parts.length - 1];
    const match = catalog.find(d => d.href.split('/').filter(Boolean).at(-1) === slug);
    if (match) window.location.replace(match.href);
  }
  handleRoute();
  window.addEventListener('hashchange', handleRoute);
})();
