// Newsletter popup, loaded on every page.
// Opens 30 seconds after the page loads, or earlier when a desktop visitor moves the
// mouse out through the top of the window (toward the tab bar or close button).
// It shows at most once per browser session and never after the visitor subscribes.
(function () {
  const DELAY_MS = 30000;
  const SEEN = 'odbf-popup-seen';
  const SUBSCRIBED = 'odbf-subscribed';
  const overlay = document.getElementById('popupOverlay');
  if (!overlay) return;

  const store = (area, key, value) => {
    try { if (value === undefined) return window[area].getItem(key); window[area].setItem(key, value); } catch (e) { return null; }
  };
  let shown = Boolean(store('sessionStorage', SEEN) || store('localStorage', SUBSCRIBED));
  let lastFocus = null;

  function open() {
    if (shown) return;
    shown = true;
    store('sessionStorage', SEEN, '1');
    lastFocus = document.activeElement;
    overlay.classList.add('open');
    const field = overlay.querySelector('input:not([type="hidden"])');
    (field || document.getElementById('popupClose'))?.focus();
  }
  function close() {
    overlay.classList.remove('open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  document.getElementById('popupClose')?.addEventListener('click', close);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && overlay.classList.contains('open')) close(); });

  // Remember subscribers so neither the timer nor exit intent asks them again.
  document.querySelectorAll('.popup-form, .newsletter-form').forEach((form) => {
    form.addEventListener('submit', () => { store('localStorage', SUBSCRIBED, '1'); shown = true; });
  });

  // 30-second timer. If the tab is in the background when it fires, open on return.
  setTimeout(() => {
    if (document.visibilityState === 'visible') open();
    else document.addEventListener('visibilitychange', function onVisible() {
      if (document.visibilityState !== 'visible') return;
      document.removeEventListener('visibilitychange', onVisible);
      open();
    });
  }, DELAY_MS);

  // Exit intent: the pointer leaves the page through the top edge.
  // mouseout with no relatedTarget fires reliably in all desktop browsers, unlike
  // mouseleave on document.
  document.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget && e.clientY <= 0) open();
  });
})();
