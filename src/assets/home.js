// Homepage behaviour: deal search, the newsletter popup, and redirects for old #/<category>/<slug>/ links.
// The deal cards are rendered by build.mjs; this script only shows and hides them.
(function () {
  const cards = Array.from(document.querySelectorAll('#dealsGrid .deal-card'));
  const empty = document.getElementById('noDeals');
  const search = document.getElementById('searchInput');

  function applyFilters() {
    const q = search ? search.value.toLowerCase().trim() : '';
    let shown = 0;
    for (const card of cards) {
      const match = !q || card.dataset.s.includes(q);
      card.hidden = !match;
      if (match) shown++;
    }
    if (empty) empty.hidden = shown > 0;
  }
  if (search) search.addEventListener('input', applyFilters);

  // ---- popup: desktop only (no timed popups on mobile, per Google's intrusive-interstitial guideline)
  const overlay = document.getElementById('popupOverlay');
  let triggered = false;
  const openPopup = () => { if (triggered || !overlay) return; triggered = true; overlay.classList.add('open'); };
  const closePopup = () => { if (overlay) overlay.classList.remove('open'); };
  if (overlay) {
    overlay.addEventListener('click', (e) => { if (e.target === overlay) closePopup(); });
    const close = document.getElementById('popupClose');
    if (close) close.addEventListener('click', closePopup);
  }
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePopup(); });
  if (window.matchMedia('(min-width: 769px)').matches) {
    document.addEventListener('mouseleave', (e) => { if (e.clientY <= 0) openPopup(); });
    setTimeout(openPopup, 30000);
  }

  // ---- legacy router: old #/<category>/<slug>/ links go to the real static page
  function handleRoute() {
    const parts = window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    if (parts.length < 2) return;
    const slug = parts[parts.length - 1];
    const link = document.querySelector(`#dealsGrid .deal-card h3 a[href$="/${CSS.escape(slug)}/"]`);
    if (link) window.location.replace(link.getAttribute('href'));
  }
  handleRoute();
  window.addEventListener('hashchange', handleRoute);
})();
