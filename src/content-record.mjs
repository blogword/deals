// Shared content cleanup. Keep original product information, but replace outdated promotional claims
// with the authoritative registry summary for updated campaigns. Removed pages are not generated.
import { REMOVED, statusOf } from './offers.mjs';
import { SITE, DEALS } from './registry.mjs';
const bySlug = Object.fromEntries(DEALS.map(d => [d.slug, d]));
const offerText = /black friday|cyber monday|cyber week|\b(?:discount|coupon|promo(?:tion|tional)?|sale|deal|renewal|renewals|price|pricing|billed|billing)\b|(?:\$|€|£)\s*\d|\b\d+%\s*(?:off|discount|savings)/i;
const clean = s => String(s).replace(/\[deal:(pixpa-black-friday|expressvpn-black-friday)\|([^\]]+)\]/g, '$2');
const cleanDeep = value => Array.isArray(value) ? value.map(cleanDeep) : typeof value === 'string' ? clean(value) : value;
const sentences = s => String(s).split(/(?<=[.!?])\s+(?=[A-Z0-9])/).filter(t => !offerText.test(t)).join(' ').trim();
const safeList = (list, fallback) => list.map(sentences).filter(Boolean).length ? list.map(sentences).filter(Boolean) : fallback;
const dateRange = d => d.start && d.end ? d.start + ' to ' + d.end : d.start ? 'From ' + d.start + '; end not specified' : d.end ? 'Through ' + d.end + '; start not specified' : 'Exact dates not specified';
export function prepareContent(slug, raw) {
  if (REMOVED.has(slug)) return null;
  const d = bySlug[slug];
  if (!d) throw new Error('Unknown content slug ' + slug);
  const x = Object.fromEntries(Object.entries(raw).map(([k,v]) => [k,cleanDeep(v)]));
  x.alternatives = x.alternatives.filter(([s]) => !REMOVED.has(s)).map(([s,t]) => [s, offerText.test(t) && bySlug[s] ? bySlug[s].desc : t]);
  if (!x.alternatives.length) x.alternatives = DEALS.filter(y => y.cat === d.cat && y.slug !== slug).slice(0,2).map(y => [y.slug,y.desc]);
  if (!d.updatedOffer) return x;
  delete x.title; delete x.meta;
  x.about = safeList(x.about, [d.desc]);
  x.pros = safeList(x.pros, ['Review the product features and plan limits above.']);
  x.cons = safeList(x.cons, ['Check plan limits and current purchase terms before subscribing.']);
  x.steps = ['Open the [aff|merchant offer page] using the deal link.', 'Choose the eligible plan and confirm its current price and renewal terms.', ...(d.coupon ? ['Use the applicable coupon only if the merchant still accepts it.'] : []), 'If the 2026 promotion has ended, check the current offer before paying.'];
  const status = statusOf(d, SITE.checked);
  const headline = d.status === 'standard' ? 'Standard offer: ' : '2026 campaign record: ';
  const summary = headline + d.discount + '. ' + dateRange(d) + '. Status: ' + status + '.';
  x.details = [summary, ...(d.terms ? [d.terms] : []), ...(d.price ? ['Recorded promotional price: ' + d.price + (d.base ? ' (regular: ' + d.base + ')' : '') + '.'] : []), ...(d.coupon ? ['Recorded coupon: ' + d.coupon + '. Check eligibility before use.'] : []), 'Confirm current pricing and terms on the merchant website.'];
  x.faqs = [['What was the recorded 2026 offer?', summary + (d.terms ? ' ' + d.terms : '')], ...x.faqs.filter(([q,a]) => !offerText.test(q) && !offerText.test(a))];
  // A coupon FAQ built from the deal record, unless the page already answers it.
  if (!x.faqs.some(([q]) => /coupon|code/i.test(q))) {
    const code = d.coupon && /^[A-Z0-9]{3,}/.test(d.coupon) ? d.coupon : '';
    x.faqs.push([`Do I need a coupon code for the ${d.name} deal?`, code
      ? `Yes. The recorded code is ${code}. Enter it at checkout and make sure the discount shows in the order total before you pay, because codes can be limited to certain plans or end early.`
      : `No coupon code is recorded for this offer. Open the deal link and check that the discounted price shows at checkout before you pay; if it does not, the promotion may have ended or changed.`]);
  }
  return x;
}
