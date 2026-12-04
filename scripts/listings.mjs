#!/usr/bin/env node
// The checklist for a listings refresh: every card still live, where it links,
// and which dated offers in src/data/vehicles.js have run out.
//
//   node scripts/listings.mjs            readable report
//   node scripts/listings.mjs --json     the same, as JSON, for a refresh run
//   node scripts/listings.mjs --today 2026-12-04
//
// It only reads. Listing sites refuse plain scripts (403), so the pages
// themselves are opened in a real browser by the refresh-listings skill.

import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { OPTIONS } from '../src/data/vehicles.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = join(root, 'src/data/vehicles.js');
const lines = readFileSync(dataPath, 'utf8').split('\n');

const args = process.argv.slice(2);
const asJson = args.includes('--json');
const todayArg = args[args.indexOf('--today') + 1];
const today = args.includes('--today') ? new Date(todayArg + 'T00:00:00') : new Date();
today.setHours(0, 0, 0, 0);

const RBFCU = 0.0449;
const MONTHS = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };

const lineOf = (needle) => {
  if (!needle) return null;
  const i = lines.findIndex((l) => l.includes(needle));
  return i < 0 ? null : i + 1;
};

const domainOf = (url) => {
  try { return new URL(url).hostname.replace(/^www\./, ''); } catch { return null; }
};

// What kind of link a card has decides whether a refresh can check it.
const linkKind = (url) => {
  if (!url) return 'none';
  if (/carvana\.com\/vehicle\/\d+/.test(url)) return 'listing';
  if (/cars\.com\/vehicle(detail)?\//.test(url)) return 'listing';
  if (/facebook\.com\/marketplace\/item/.test(url)) return 'listing';
  if (/\/search\/|\/cars\/[a-z-]+$|-tx\.htm$|\/offers/.test(url)) return 'search-or-brand';
  if (/\/(new|used)-|vin|inventory\/|\/vehicle\/|\/auto\/|vehicle-details|VIN|[A-HJ-NPR-Z0-9]{17}/.test(url)) return 'listing';
  return 'search-or-brand';
};

// Find a card's own line: name and detail as they are written in the source,
// with non-ASCII as \uXXXX escapes, since several cards share one link.
const asSource = (s) => JSON.stringify(s).replace(/[\u0080-\uffff]/g, (ch) => '\\u' + ch.charCodeAt(0).toString(16).padStart(4, '0'));
const cardLine = (o) => {
  const n = `n:${asSource(o.n)}`;
  const y = `y:${asSource(o.y)}`;
  const i = lines.findIndex((l) => l.includes(n) && l.includes(y));
  return i < 0 ? lineOf(o.url ? `"${o.url}"` : null) : i + 1;
};

const cards = OPTIONS.map((o, i) => {
  const sold = /^SOLD\b/.test(o.offer || '');
  return {
    index: i,
    line: cardLine(o),
    name: o.n,
    detail: o.y,
    cond: o.cond,
    cat: o.cat,
    sticker: o.sticker,
    ship: o.ship || 0,
    apr: o.apr,
    aprByTerm: o.aprByTerm || null,
    offer: o.offer,
    sold,
    url: o.url || null,
    domain: domainOf(o.url),
    link: linkKind(o.url),
  };
});

const live = cards.filter((c) => !c.sold);
const promo = live.filter((c) => c.aprByTerm || (c.apr != null && c.apr < RBFCU));

// Any dated deadline in the data file that has passed: "through 2 Nov 2026",
// "ends 2 Nov 2026", "End 2 Nov 2026", "expire(s) 31 Aug". Each is a line a
// refresh must re-check or retire.
const deadline = /\b(through|until|ends?|expires?)\s+(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s*(\d{4})?/gi;
const expired = [];
const firstExport = lines.findIndex((l) => l.startsWith('export '));
lines.forEach((text, i) => {
  if (i < firstExport) return; // the header is a dated log, not live terms
  if (/offer:"SOLD/.test(text)) return; // a sold card's old terms no longer matter
  for (const m of text.matchAll(deadline)) {
    const year = Number(m[4] || today.getFullYear());
    const month = MONTHS[m[3].slice(0, 3)[0].toUpperCase() + m[3].slice(1, 3).toLowerCase()];
    const when = new Date(year, month, Number(m[2]));
    if (when < today) expired.push({ line: i + 1, date: when.toISOString().slice(0, 10), text: text.trim().slice(0, 140) });
  }
});

// The newest "as of" date the data claims, so the report can say how stale it is.
// Deadlines ("through 2 Nov 2026") are not checks, so they are skipped.
const dated = [...readFileSync(dataPath, 'utf8').matchAll(/(\b(?:through|until|ends?|expires?|expired)\s+)?(\d{1,2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (20\d\d)/gi)]
  .filter((m) => !m[1])
  .map((m) => new Date(Number(m[4]), MONTHS[m[3]], Number(m[2])))
  .filter((d) => d <= today);
const lastChecked = dated.length ? new Date(Math.max(...dated)) : null;
const daysSince = lastChecked ? Math.round((today - lastChecked) / 86400000) : null;

// SUVs and minivans are weighed separately on the podium, so each needs real
// cars behind it, not only estimates. A side with few live listings is the
// one a refresh should sweep for replacements.
const CATS = { suv: 'SUVs', van: 'Minivans' };
const THIN = 8;
const byCat = {};
for (const [cat, label] of Object.entries(CATS)) {
  const mine = live.filter((c) => c.cat === cat);
  const real = mine.filter((c) => c.link === 'listing');
  byCat[cat] = {
    label,
    live: mine.length,
    realListings: real.length,
    estimates: mine.length - real.length,
    newCars: real.filter((c) => c.cond === 'new').length,
    usedCars: real.filter((c) => c.cond === 'used').length,
    thin: real.length < Math.max(THIN, mine.length / 3),
  };
}

const byDomain = {};
for (const c of live) {
  const key = c.link === 'listing' ? c.domain : c.link === 'none' ? '(no link)' : `${c.domain} (search/brand page)`;
  (byDomain[key] ||= []).push(c);
}

const report = {
  today: today.toISOString().slice(0, 10),
  lastChecked: lastChecked ? lastChecked.toISOString().slice(0, 10) : null,
  daysSince,
  counts: { cards: cards.length, sold: cards.length - live.length, live: live.length, promo: promo.length, expired: expired.length },
  byCat,
  byDomain,
  promo,
  expired,
};

if (asJson) {
  process.stdout.write(JSON.stringify(report, null, 2) + '\n');
} else {
  const money = (n) => '$' + Number(n).toLocaleString('en-US');
  console.log(`Listings refresh checklist, ${report.today}`);
  console.log(`Last dated check in the data: ${report.lastChecked} (${daysSince} days ago)`);
  console.log(`${cards.length} cards: ${live.length} live, ${report.counts.sold} already SOLD\n`);

  console.log('By body style (real listing = a link to one specific car):');
  for (const c of Object.values(byCat)) {
    console.log(`  ${c.label.padEnd(9)} ${c.live} live: ${c.realListings} real listings (${c.newCars} new, ${c.usedCars} used), ${c.estimates} estimates${c.thin ? `  <-- THIN, sweep for current ${c.label.toLowerCase()}` : ''}`);
  }
  console.log('');

  console.log(`Expired deadlines in vehicles.js (${expired.length}) — re-check or retire:`);
  for (const e of expired) console.log(`  L${e.line}  ${e.date}  ${e.text}`);

  console.log(`\nLive cards on a rate below RBFCU's 4.49% (${promo.length}) — confirm the offer still runs:`);
  for (const c of promo) {
    const rate = c.aprByTerm ? 'by term' : (c.apr * 100).toFixed(2) + '%';
    console.log(`  L${c.line ?? '?'}  ${rate.padEnd(7)} ${c.name} · ${c.detail}`);
  }

  console.log('\nLive cards to open, by site:');
  for (const [d, list] of Object.entries(byDomain).sort((a, b) => b[1].length - a[1].length)) {
    console.log(`\n  ${d} (${list.length})`);
    for (const c of list) console.log(`    L${c.line ?? '?'}  ${(c.cat || '').padEnd(3)} ${money(c.sticker).padEnd(8)} ${c.name} · ${c.detail}\n          ${c.url ?? ''}`);
  }
}
