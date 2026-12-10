// Verifies the registry and the page copy agree: every deal has complete content, every content entry is a
// registered deal, and every link marker, alternative and Top 20 entry points at a real deal or category.
import { CATEGORIES, DEALS, TOP20 } from '../src/registry.mjs';

import { REMOVED } from '../src/offers.mjs';
import { prepareContent } from '../src/content-record.mjs';

const REQUIRED = ['about', 'steps', 'features', 'pros', 'cons', 'alternatives', 'details', 'fit', 'faqs', 'checked'];
const deal = Object.fromEntries(DEALS.map((d) => [d.slug, d]));
const cat = new Set(CATEGORIES.map((c) => c.id));
const errors = [];
const seen = new Set();

for (const c of CATEGORIES) {
  const content = (await import(`../src/content/${c.id}.mjs`)).default;
  for (const [slug, raw] of Object.entries(content)) {
    if (REMOVED.has(slug)) continue;
    const x = prepareContent(slug, raw);
    const d = deal[slug];
    if (!d) { errors.push(`${c.id}.mjs: ${slug} is not in the registry`); continue; }
    if (d.cat !== c.id) errors.push(`${slug}: content is in ${c.id}.mjs but the deal is in ${d.cat}`);
    seen.add(slug);
    for (const k of REQUIRED) if (!x[k] || (Array.isArray(x[k]) && !x[k].length)) errors.push(`${slug}: missing ${k}`);
    for (const [s] of x.alternatives || []) if (!deal[s] || s === slug) errors.push(`${slug}: bad alternative ${s}`);
    for (const [, kind, id] of JSON.stringify(x).matchAll(/\[(deal|cat):([a-z0-9-]+)\|/g)) {
      if (kind === 'deal' ? !deal[id] || id === slug : !cat.has(id)) errors.push(`${slug}: link to unknown ${kind} ${id}`);
    }
  }
}
for (const d of DEALS) {
  if (!seen.has(d.slug)) errors.push(`${d.slug}: no content in src/content/${d.cat}.mjs`);
  if (!/^https?:\/\//.test(d.aff)) errors.push(`${d.slug}: affiliate link is not a URL`);
}
for (const s of TOP20) if (!deal[s]) errors.push(`TOP20: unknown deal ${s}`);

if (TOP20.length !== 20 || new Set(TOP20).size !== 20) errors.push('Expected 20 distinct featured products');
if (DEALS.length !== 137) errors.push('Expected 137 retained product pages');
for (const d of DEALS) {
  if (d.start && !/^\d{4}-\d{2}-\d{2}$/.test(d.start)) errors.push(`${d.slug}: invalid start`);
  if (d.end && !/^\d{4}-\d{2}-\d{2}$/.test(d.end)) errors.push(`${d.slug}: invalid end`);
  if (d.start && d.end && d.start > d.end) errors.push(`${d.slug}: reversed dates`);
}
console.log(`${DEALS.length} deals in ${CATEGORIES.length} categories, ${seen.size} with content.`);
for (const e of errors) console.error(e);
if (errors.length) process.exit(1);
