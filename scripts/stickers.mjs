#!/usr/bin/env node
// Fetch each live car's window sticker so the app can show it in the card,
// not as a link out.
//
//   node scripts/stickers.mjs                fetch what is missing, then report
//   node scripts/stickers.mjs --check        report only, fetch nothing
//   node scripts/stickers.mjs --retry        also retry VINs that failed before
//   node scripts/stickers.mjs --add VIN SRC  store a sticker found by hand:
//                                            SRC is a PDF or image URL or path
//
// A card needs a VIN (its `vin` field, or one in its listing URL). Sources, in
// order: the card's own `stickerUrl` (a dealer's "Window Sticker" link), then
// the maker's own sticker service for that VIN. Only the maker's original
// label counts: third-party sites that redraw a sticker from decoded options
// are not used. A PDF is rendered to an image with scripts/pdf2png.swift and
// its text checked, so a "not yet released" placeholder is never stored.
//
// Writes public/stickers/<VIN>.jpg and the manifest src/data/stickers.json.

import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync, copyFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { OPTIONS } from '../src/data/vehicles.js';
import { vinOf } from '../src/lib/vin.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const manifestPath = join(root, 'src/data/stickers.json');
const outDir = join(root, 'public/stickers');
const args = process.argv.slice(2);
const checkOnly = args.includes('--check');
const retry = args.includes('--retry');
const today = new Date().toISOString().slice(0, 10);

const manifest = existsSync(manifestPath) ? JSON.parse(readFileSync(manifestPath, 'utf8')) : {};
const save = () => {
  const sorted = Object.fromEntries(Object.keys(manifest).sort().map((k) => [k, manifest[k]]));
  writeFileSync(manifestPath, JSON.stringify(sorted, null, 2) + '\n');
};
const isSold = (o) => /^SOLD/.test(o.offer || '');

// Makers whose sticker service answers a plain request with the real label.
// Keyed by the VIN's first three characters (the maker code). Tried and found
// closed to scripts in Dec 2026: Hyundai, GM, Toyota, VW, Stellantis. Those come
// from a dealer page's "Window Sticker" link instead (stickerUrl / --add).
const MAKERS = [
  { name: 'Ford', wmi: /^(1FM|1FA|1FT|1FD|1LN|5LM|3FM|3FA|3LN|MAJ)/, url: (v) => `https://www.windowsticker.forddirect.com/windowsticker.pdf?vin=${v}` },
];

// Dealer sites on the Dealer eProcess platform (their car pages live under
// /auto/: World Car Kia, San Marcos Toyota and others) serve the maker's
// label for a car in their own stock at /resrc/<make>windowsticker/getByVIN/.
// It answers "Invalid VIN" for other dealers' cars, and Texas Toyotas come
// back "Unsupported region" (Gulf States Toyota does not feed it). Kia works.
const PLATFORM_MAKE = [
  [/^(KNA|KND|KNM|5XY|3KP|5XX|U5Y)/, 'kia'],
  [/^(KM8|5NM|5NP|KMH)/, 'hyundai'],
  [/^(5TD|5YF|4T1|JTD|JTE|JTM|2T3|5TF|7SV)/, 'toyota'],
];
const dealerRoute = (o, vin) => {
  let u;
  try { u = new URL(o.url); } catch { return null; }
  if (!/^\/auto\//.test(u.pathname)) return null;
  const make = PLATFORM_MAKE.find(([re]) => re.test(vin))?.[1];
  return make ? `${u.origin}/resrc/${make}windowsticker/getByVIN/?vin=${vin}` : null;
};


// Dealer sites behind Cloudflare refuse an old or bare user agent (403) and
// answer a current Chrome one.
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36';

const PLACEHOLDER = /not yet been released|check back later|no window sticker|not available for this vin|unsupported region/i;

const work = mkdtempSync(join(tmpdir(), 'stickers-'));
process.on('exit', () => rmSync(work, { recursive: true, force: true }));

function fetchTo(src, dest) {
  if (!/^https?:/.test(src)) { copyFileSync(src, dest); return; }
  execFileSync('curl', ['-sSL', '--fail', '--max-time', '40', '-A', UA, '-o', dest, src]);
}

// Returns { ok, text } after writing public/stickers/<vin>.jpg, or { ok:false, why }.
function store(vin, src) {
  const raw = join(work, `${vin}.bin`);
  try { fetchTo(src, raw); } catch (e) { return { ok: false, why: `download failed (${String(e.message).split('\n')[0].slice(0, 80)})` }; }
  const head = readFileSync(raw).subarray(0, 8).toString('latin1');
  const png = join(work, `${vin}.png`);
  let text = '';
  if (head.startsWith('%PDF')) {
    try {
      text = execFileSync('swift', [join(root, 'scripts/pdf2png.swift'), raw, png, '1700'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    } catch { return { ok: false, why: 'PDF would not render' }; }
    if (PLACEHOLDER.test(text)) return { ok: false, why: 'maker has not released the sticker yet' };
    if (!/MSRP|SUGGESTED RETAIL|TOTAL/i.test(text)) return { ok: false, why: 'PDF is not a window sticker' };
  } else if (/^\x89PNG|^\xff\xd8\xff/.test(head)) {
    copyFileSync(raw, png);
  } else {
    return { ok: false, why: 'not a PDF or image (probably a web page)' };
  }
  const jpg = join(outDir, `${vin}.jpg`);
  execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '70', '-Z', '1400', png, '--out', jpg], { stdio: 'ignore' });
  return { ok: true, text };
}

// The total MSRP is the largest dollars-and-cents figure on the label (the
// fuel-cost boxes print whole dollars, so they never win).
const msrpIn = (t) => {
  const all = [...t.matchAll(/\$\s?([\d,]+)\.\d\d\b/g)].map((m) => Number(m[1].replace(/,/g, '')));
  return all.length ? Math.max(...all) : null;
};
// The line that settles the second row, if the label has one.
const seatingIn = (t) => {
  for (const re of [/[^\n]*CAPTAIN[^\n]*/i, /[^\n]*BENCH SEAT[^\n]*/i, /[^\n]*\d-PASSENGER[^\n]*/i]) {
    const m = t.match(re);
    if (m) return m[0].trim().slice(0, 80);
  }
  return null;
};

function record(vin, src, res) {
  if (res.ok) {
    manifest[vin] = { file: `/stickers/${vin}.jpg`, source: src, fetched: today, msrp: msrpIn(res.text), seating: seatingIn(res.text) };
  } else {
    manifest[vin] = { ...(manifest[vin]?.file ? manifest[vin] : {}), miss: res.why, tried: today, source: src };
  }
}

if (args[0] === '--add') {
  const [, vin, src] = args;
  if (!vin || !src) { console.error('usage: --add VIN URL-or-path'); process.exit(1); }
  const res = store(vin.toUpperCase(), src);
  record(vin.toUpperCase(), src, res);
  save();
  console.log(res.ok ? `stored ${vin}` : `not stored: ${res.why}`);
  process.exit(res.ok ? 0 : 1);
}

const live = OPTIONS.filter((o) => !isSold(o));
const noVin = [];
const got = [], missed = [], had = [];
for (const o of live) {
  const vin = vinOf(o);
  if (!vin) { noVin.push(o); continue; }
  const m = manifest[vin];
  if (m?.file && existsSync(join(root, 'public', m.file))) { had.push([o, vin]); continue; }
  if (checkOnly || (m?.miss && !retry && !o.stickerUrl)) { missed.push([o, vin, m?.miss || 'not tried yet']); continue; }
  const sources = [o.stickerUrl, dealerRoute(o, vin), ...MAKERS.filter((k) => k.wmi.test(vin)).map((k) => k.url(vin))].filter(Boolean);
  if (!sources.length) { record(vin, null, { ok: false, why: 'no sticker source for this maker: find the dealer page\'s Window Sticker link' }); missed.push([o, vin, manifest[vin].miss]); continue; }
  let res;
  for (const src of sources) { res = store(vin, src); record(vin, src, res); if (res.ok) break; }
  (res.ok ? got : missed).push(res.ok ? [o, vin] : [o, vin, res.why]);
}
if (!checkOnly) save();

const name = (o) => `${o.n} (${o.cat === 'suv' ? 'SUV' : 'minivan'})`;
console.log(`Window stickers: ${had.length + got.length} of ${live.length} live cards in the app`);
if (got.length) { console.log(`\nNew this run (${got.length}):`); got.forEach(([o, v]) => console.log(`  ${v}  ${name(o)}`)); }
if (missed.length) { console.log(`\nVIN known, no sticker (${missed.length}):`); missed.forEach(([o, v, why]) => console.log(`  ${v}  ${name(o)}: ${why}`)); }
const real = noVin.filter((o) => /\/vehicle\/|vehicledetail|\/auto\/|inventory\//.test(o.url));
if (real.length) { console.log(`\nReal listing, VIN not on the card yet (${real.length}): read it off the page, add vin:"..."`); real.forEach((o) => console.log(`  ${name(o)}  ${o.url}`)); }
console.log(`\nEstimates with no single car (${noVin.length - real.length}): no sticker possible.`);
