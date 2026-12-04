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
- `full`: quick, then also re-price the market-estimate cards (the ones linking
  to a Carvana or brand search page) and look for current listings to add.
  Much longer; only when Cody asks for it.
- A site or a name (`carvana`, `world car`, `sienna`): only those cards.

## 1. Get the checklist

```bash
node scripts/listings.mjs          # read it
node scripts/listings.mjs --json   # the same, to save in the session scratchpad
```

It prints the days since the last check, the **expired deadlines** in the file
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

Look at `head` before trusting `price`: on a sold cars.com page the first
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

In `full` mode only: replace a market-estimate card with a real listing when a
matching car (same model, similar year and miles, captain's chairs confirmed
from the listing text) is near 78130, and add genuinely new cars to the list
following the bar in the header comment. Each one needs its seats and
second-row seating read off the listing itself.

## 5. Verify, then land it

```bash
node scripts/listings.mjs   # sold count up, no expired deadlines left unhandled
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
- whether the top of the podium changed: that is the part he cares about.

Close the Chrome tab when done.
