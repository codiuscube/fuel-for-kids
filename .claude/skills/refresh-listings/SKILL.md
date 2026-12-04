---
name: refresh-listings
description: Re-check every car in the fuel-for-kids vehicle comparison against its live listing, mark sold cars, correct prices, retire expired finance offers, and commit the refresh. Use when Cody asks to refresh, update, re-check or sweep the cars, listings, prices or offers in fuel-for-kids, or runs /refresh-listings.
---

# Refresh the vehicle listings

The app prices real cars near New Braunfels (78130). Cars sell, prices drop,
and manufacturer rates expire, so the data in `src/data/vehicles.js` goes stale
within weeks. This skill re-checks it against the live pages and lands the
changes the same way the September and October sweeps did.

Work in `~/Developer/fuel-for-kids`. It is Cody's personal repo, not
customer-facing: commit and push to `main` when the run is verified.

## 0. Arguments

- *(none)*: **quick**. Every card with its own listing link, plus every
  promotional rate. This is the regular run.
- `full`: quick, then also re-price every market-estimate card (the ones
  linking to a Carvana or brand search page) and sweep for current listings
  on both sides. Much longer; only when Cody asks for it.
- A site, a name or a body style (`carvana`, `world car`, `sienna`, `suv`):
  only those cards.
- A listing URL: add that car (step 4b), then carry on with the run if asked.

**SUVs are half the job, not an afterthought.** The page started as a minivan
comparison and the SUVs were added later, so it is easy to drift back to
checking Siennas and Carnivals. Every run checks the SUV cards with the same
care as the vans, and the report gives SUV and minivan results separately.

## 1. Get the checklist

```bash
node scripts/listings.mjs          # read it
node scripts/listings.mjs --json   # the same, to save in the session scratchpad
```

It prints the days since the last check, **live cards by body style** (SUVs
and minivans, each split into real listings and estimates, flagged THIN when
too few are real cars), the **expired deadlines** in the file
(with line numbers), the **live cards on a rate below RBFCU's 4.49%**, and
every live card grouped by site, each with its line and link. Cards already
marked SOLD are left out; never re-open or re-price them.

Tell Cody in one line how stale it is and how many cards the run covers before
starting.

## 2. Open each listing in Chrome

Carvana and cars.com answer plain scripts with 403, so every page goes through
Claude in Chrome (load the `chrome-browser` skill first). Work in one new tab
and batch the pages (`browser_batch`, five or six `navigate` + read pairs per
call). To keep the context small, read each page with `javascript_tool`
rather than the full page text:

```js
(() => { const t = document.body.innerText;
  return { url: location.href,
    gone: /no longer available|vehicle has been sold|\bSold\b\n/i.test(t),
    pending: /sale pending|purchase in progress|being purchased/i.test(t),
    price: (t.match(/\$\d{1,3}(,\d{3})+/) || [])[0],
    miles: (t.match(/([\d,]+)\s*mi(les|\.)/i) || [])[1],
    head: t.slice(0, 400) }; })()
```

Read mileage from the page's own Mileage / Odometer field, never the first
"N miles" in the text: dealer pages also say "Odometer is 14448 miles below
market average", which put a 50k-mile Expedition on the page at 14k (4 Dec
2026). Look at `head` before trusting `price`: on a sold cars.com page the first
price can belong to a *similar* car. Site notes:

- **cars.com** shows "Performing security verification" first. Wait about
  five seconds and read again; it clears by itself in Cody's browser. If it
  asks for a click or a puzzle, **stop**: never solve a CAPTCHA. Skip
  cars.com for this run and say so.
- **Carvana** "Sold" or "no longer available" = sold. A car someone is buying
  ("purchase in progress") is not sold yet: leave it and note it.
- **Dealer sites** (World Car Kia, Round Rock, North Austin, San Marcos
  Toyota, Third Coast): a VIN page that redirects to a search page, or 404s,
  means the car is gone. Read the price as the dealer's sale price and check
  it against the card's own arithmetic comment (MSRP − discount + $225 doc
  fee) before changing anything.
- **Facebook Marketplace** needs a login: skip it, and say so.
- **Ad links** (`gad_source`, `gclid`, `gbraid`, `utm_*`): drop those query
  parameters before opening or saving a URL; keep the ones the page needs
  (such as `store=`).
- Anything that will not load after one retry: leave the card unchanged and
  list it as unchecked. Never mark a car sold on a failed load.

Record each result (`sold`, `price changed`, `miles changed`, `unchanged`,
`unchecked` with the reason) in a scratch file as you go, so a long run can
resume.

## 3. Check the rates

For every card in the promo list and every expired deadline:

- Find the current offer on the manufacturer's Texas offers page (zip 78130)
  or the selling dealer's page.
- **Still running**: update the "through" date in the comment beside it.
- **Changed**: update the rate constant or the card's `apr` / `term`, and its
  `offer` text.
- **Ended, nothing replaces it**, or you cannot confirm it: fall back to
  RBFCU. Set `apr:.0449`, remove `term` and `aprByTerm`, and say "promo ended
  <date>" in the `offer` text. A stale promo makes a car look cheaper than it
  is, so the RBFCU fallback is the safe side.
- Rates are capped at RBFCU's 4.49%: an offer above it does not go on a card.
- Keep `FINANCE_OFFERS` (the Notes table) in step with what the cards say.

## 4. Edit the data

Follow the conventions already in `src/data/vehicles.js`:

- **Sold**: keep the card. Prefix its offer:
  `offer:"SOLD 4 Dec 2026 — was <old offer text>"`. Change nothing else.
- **New price**: change `sticker`, and the `$` figure in `y` if it shows one.
  Carvana shipping goes in `ship`. Keep `res` (resale) unless the price moved
  more than about 10%, and then scale it in proportion and say so.
- **New mileage**: update the `y` text.
- Use `·` and `—` escapes as the file does, not literal `·` or `—`.
- Add one dated paragraph to the long header comment at the top of the file,
  in the same voice as the 16 Oct entries: what was checked, what sold, what
  repriced, what rates changed, and **what was not checked and why**.
- If a figure quoted in prose moves (the README's "What the research found",
  or a `WHY` / Notes string with a hard-coded number), fix the prose too.
  `src/lib/figures.js` computes the Notes figures itself and needs no edit.

### 4a. Refill a THIN side, every run

When the checklist flags SUVs or minivans as THIN, sweep that side for
current cars before finishing, even in quick mode. Cap it at about ten new
cards per side per run, and tell Cody if that leaves it thin.

- **SUVs**: search cars.com within 75 miles of 78130 for each SUV nameplate
  already on the page (Tahoe, Suburban, Yukon / XL, Expedition / MAX,
  Sequoia, Armada, Telluride, Palisade, Grand Highlander, Highlander Hybrid,
  Pilot, Ascent, Atlas, Traverse, Explorer, CX-90, EV9, Ioniq 9, Lexus TX,
  Vistiq, Wagoneer, R1S), plus local dealer sites. Look first for the cars
  that replace a market-estimate card: the full-size body-on-frame SUVs
  (Tahoe, Suburban, Yukon, Expedition, Sequoia) are almost all estimates.
- **Minivans**: Sienna, Odyssey, Carnival (V6 and hybrid), Pacifica.
- **Carvana first, it is the fastest.** Its "2nd Row Captain's Chairs" filter
  confirms the seating for you. A search is a URL whose `cvnaid` is base64url
  of `{"filters":{"cvnaFeatureIds":["c9e8e711-4c57-57f0-9376-095d44e81a07"],
  "makes":[{"name":"Chevrolet","parentModels":[{"name":"Tahoe"}]}]}}` at
  `https://www.carvana.com/cars/filters?cvnaid=...` (the Yukon search also
  returns the Yukon XL). Prefer "Free shipping" cars, which are Texas stock.
  The results tiles show year, miles, price and shipping but not trim or
  drivetrain, so open each pick: many full-size SUVs and Siennas are 2WD/FWD.
- cars.com's `keyword=` search ignores the distance limit; don't use it.
- **Sweeping every dealer in the corridor (all makes, not only the ones with
  stickers)**: from a cars.com tab, `fetch()` the search pages
  (`/shopping/results/?makes[]=..&models[]=..&maximum_distance=75&zip=78130&stock_type=all&mileage_max=100000&page=N`,
  24 per page). Each tile's `fuse-card[data-vehicle-details]` attribute is
  JSON with VIN, year, trim, miles, price, drivetrain and the dealer's city.
  Then fetch each listing page and read its text **only up to "Seller's
  info"**: that block lists the dealer's other cars, and matching past it
  credits one car with another's seats. Keep dealers in the corridor's
  towns (Austin, Round Rock, Cedar Park, Kyle, Buda, San Marcos, New
  Braunfels, Seguin, Boerne, San Antonio and suburbs); cars.com mixes in
  Houston and DFW. Pace it (two at a time, about a second apart): cars.com
  starts a security check after roughly 2,000 fast requests.
- "7-passenger" means captains on most three-row SUVs, but an Acadia before
  2024 or a Pathfinder before 2022 seats 7 as 2-3-2 (a bench). For those,
  only "captain", "bucket" or "lounge" counts.
- 4 Dec 2026 rule from Cody: list the cheapest qualifying car in each of the
  newest six model years per nameplate, not every qualifying car.
- Keep browser batches to about three pages; bigger ones time out.
- A car qualifies only if the listing text confirms second-row captain's
  chairs (or a Sienna 8-seater whose middle seat comes out), it is under
  100,000 miles, and it is within the corridor.

### 4b. Adding a car

Read seats, second-row seating, drivetrain, miles, VIN and the dealer's full
price breakdown off the listing itself. Use the price breakdown's all-in
figure as `sticker` and name any dealer add-on in `offer`. Take legroom, cargo
and MPG from the matching row of `SPECS` for that generation, and `ins`, `res`,
`rel` and `cln` from the nearest existing card of the same model, scaling
`res` to the price. Put it in its section next to the same model, with a
dated comment above it saying where it came from and anything to ask the
dealer.

In `full` mode only: replace a market-estimate card with a real listing when a
matching car (same model, similar year and miles, captain's chairs confirmed
from the listing text) is near 78130, and add genuinely new cars to the list
following the bar in the header comment. Each one needs its seats and
second-row seating read off the listing itself.

### 4c. Window stickers, every run

Each real car should carry the maker's window sticker *inside the app*: the
card's Details shows it and taps open a full-screen view. The listing link
stays as well, but it is no substitute for the sticker.

```bash
node scripts/stickers.mjs           # fetch what is missing, then report
node scripts/stickers.mjs --retry   # also retry VINs that failed before
```

- A card needs a VIN. Dealer links usually carry one; for Carvana and
  cars.com, read it off the listing page while it is open in step 2 and add
  `vin:"..."` to the card. The report lists real listings still missing one.
- Ford's sticker service answers a script directly, so Ford and Lincoln
  stickers come by themselves. A brand-new used Ford can return a "not yet
  released" placeholder: the script rejects it and retries with `--retry`.
- **Kia** comes from the selling dealer when its site is on the Dealer
  eProcess platform (car pages under `/auto/`, like World Car Kia): the
  script tries `<dealer>/resrc/kiawindowsticker/getByVIN/?vin=` for those
  cards by itself. It only serves that dealer's own stock ("Invalid VIN"
  otherwise). The same route for Toyota answers "Unsupported region" in
  Texas (Gulf States Toyota), so Texas Toyotas have no sticker online.
- Other makers (Toyota, Honda, Hyundai, GM, Nissan, Mazda, VW, Stellantis)
  close their services to scripts (checked 4 Dec 2026). If a dealer's page
  for the car has a "Window Sticker" button, copy its link into the card
  as `stickerUrl:"..."`, or store it directly:
  `node scripts/stickers.mjs --add VIN <url-or-file>`.
- **Use the sticker to find cars, not only to show them.** Ford's label
  names the second-row seats, so for Expedition and Explorer: collect the
  VINs from a cars.com search within 50 miles of 78130 (the tiles' HTML
  holds each VIN), fetch each Ford sticker, and keep the ones whose label
  says "2ND ROW CAPTAIN". Ford withholds many used cars' labels ("not yet
  released"); those stay unconfirmed. Kia's label does the same for
  Carnivals ("Captain's Chairs Package", or 8-passenger with a removable
  "Child-Minding" middle seat, which is `row2:"flex"`).
  Only the maker's original label counts. Never use a third-party site that
  redraws a sticker from decoded options.
- The script writes `public/stickers/<VIN>.jpg` and `src/data/stickers.json`
  (MSRP when new and the seating line, read from the label). Commit both.
- When a sticker's seating line disagrees with the card's `row2`, the
  sticker wins: fix the card and say so in the report.

## 5. Verify, then land it

```bash
node scripts/listings.mjs   # sold count up, no expired deadlines left unhandled
node scripts/stickers.mjs --check   # stickers in the app, and what is missing
npm run build               # must pass
git diff --stat
```

Then open the app (`npm run dev`) and look at one card you changed and the
podium: a SOLD card should still show, and the ranking should still load.

Commit in the house style: a one-line summary saying what was refreshed and
the date, then a short bulleted body (sold, repriced, rates, not checked).
Push to `main`.

## 6. Report

Tell Cody, plainly:

- how many cards were checked, how many sold, how many repriced, and the
  biggest price moves;
- which rates ended and what the cards now assume;
- anything unchecked and why (cars.com challenge, Facebook, failed loads);
- SUVs and minivans separately: live real listings before and after, cars
  added, and whether either side is still THIN;
- window stickers: how many live cards now show one, and which real cars
  still don't and why;
- whether the top of each podium (overall, SUV, minivan) changed: that is
  the part he cares about.

Close the Chrome tab when done.
