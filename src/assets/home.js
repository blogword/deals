// Homepage behaviour: full-catalog search, newsletter popup and legacy hash redirects.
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
    top.append(el('span','deal-category-tag',d.label),el('span','deal-badge',d.discount));
    const h = el('h3'); const link = el('a','',d.name); link.href=d.href; h.append(link);
    const footer = el('div','deal-card-footer');
    const claim=el('a','btn-claim','Claim Deal →'); claim.href=d.aff; claim.target='_blank'; claim.rel='nofollow sponsored noopener';
    const more=el('a','btn-details','Check Full Details'); more.href=d.href;
    footer.append(claim,more);
    card.append(top,h,el('p','',d.desc),el('p','',d.summary),footer);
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

  // ---- popup: desktop only (no timed popups on mobile, per Google's intrusive-interstitial guideline)
  const overlay = document.getElementById('popupOverlay');
  let triggered = false;
  const desktop = window.matchMedia('(min-width: 769px) and (hover: hover) and (pointer: fine)');
  const started = Date.now();
  const openPopup = () => {
    if (triggered || !overlay || !desktop.matches || Date.now() - started < 45000) return;
    if (document.visibilityState !== 'visible') return;
    triggered = true;
    overlay.classList.add('open');
    document.getElementById('popupClose')?.focus();
  };
  const closePopup = () => { if (overlay) overlay.classList.remove('open'); };
  if (overlay) {
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closePopup(); });
    const close = document.getElementById('popupClose');
    if (close) close.addEventListener('click', closePopup);
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePopup(); });
  if (desktop.matches) {
    // Exit intent only, after at least 45 seconds. No timed or mobile overlay.
    document.addEventListener('mouseleave', (e) => { if (e.clientY <= 0) openPopup(); });
  }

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
