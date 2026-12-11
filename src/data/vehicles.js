// ---------------------------------------------------------------------------
// Data for the three-row family vehicle comparison.
//
// Prices are real listings near 78130 as of 30 Aug 2026: Carvana for used,
// dealer inventory for new. The Armada SV, new EV9 incentives, and three
// Carvana VINs were added 3 Sep 2026 from manufacturer offer pages (zips
// 78253 / 78130) and the listings linked from those offers. Nine Kia Carnivals
// were added 8 Sep 2026 from a sweep of Austin, New Braunfels and San Antonio
// stock; those carry search-page links rather than VIN links, because the
// individual cars were read from listing summaries and not opened. A 2016
// Sequoia SR5 2WD at Third Coast New Braunfels was added 8 Sep 2026: 121,259
// miles, $20,900 from the dealer's sellingPrice field (the VDP hides it). A
// second 2016 Sequoia SR5 4x4 in San Antonio was added the same day from
// Facebook Marketplace: 140,908 miles, $22,114, Magnetic Gray Metallic. A
// 2026 Carnival Hybrid SX Prestige on Carvana (vehicle 4725390) was added
// 8 Sep 2026: 16,631 miles, $50,990, plus Carvana's $1,290 shipping, $495 in
// factory upgrades. A new 2026 Carnival SX Prestige V6 at World Car Kia New
// Braunfels was added the same evening: VIN KNDNE5K30T6641260, Aurora Black
// Pearl, sale price $52,631 after dealer discount and $1,250 Kia cash (KFA and
// military conditionals not applied). A 2027 Carnival Hybrid SX with captain's
// chairs at Kia of Round Rock was added the same day: VIN KNDNE5KA3V6190973,
// Ceramic Silver, $50,864.
//
// Two cars in stock at World Car Kia New Braunfels were added 9 Sep 2026. Both
// were read off the dealer's VDP and then confirmed against the VIN-specific
// Kia window sticker, which is the authority used below wherever the two
// disagree -- and they disagree on the thing that matters most.
//
// 2027 Carnival Hybrid EX, VIN KNDNC5KA4V6205955, Deep Chroma Blue, 6 miles.
// $43,690 base, $45,090 with options, $46,635 with the $1,545 freight, which is
// the MSRP the listing shows. Less a $1,332 dealer discount plus the $225
// documentary fee gives the dealer's own $45,528 sale price, and that is the
// card. Its sticker carries a Captain's Chairs Package -- "7-Passenger Seating"
// and "2nd Row Captain's Chairs (2 Seats)" -- so this is real optioned buckets,
// not lounge seats, and the card says captains. Also on it: Dark Edition
// Package $950, cargo mat $120, 7-passenger captain's-chair floor mats $285,
// first aid kit $45, and 19" black alloys in place of the standard 17s.
//
// Do not trust this dealer's Passengers field. It reads 8 on both of these
// cars and both are 7-seaters on their own stickers -- the Prestige's interior
// photos plainly show two captain's chairs in the second row. On the EX the
// same feed also puts "removable captains chairs" next to that 8, because it
// splices the optioned second row onto the base HEV LXS column the sticker is
// comparing against. Where the feed and the sticker disagree, the sticker wins.
//
// 2027 Carnival Hybrid SX Prestige, VIN KNDNE5KA6V6191566, Astra Blue, 0 miles.
// $53,590 base, $57,150 with options, $58,695 with freight, no dealer discount,
// so MSRP plus the $225 fee is a $58,920 sale price. SX Prestige Seat Package
// means 7-passenger VIP lounge captains with power leg support, heated and
// ventilated -- lounge, as every Prestige is. It also carries a $2,500 dual-
// screen Rear Seat Entertainment Package, $495 Astra Blue paint, and Bose.
// One oddity: its sticker is invoiced to World Car Kia, 8034 IH-35 South, San
// Antonio (TX032), while the EX is invoiced to the New Braunfels store (TX041,
// 3363 IH 35 South). The listing puts it in New Braunfels, so it is presumably
// a transfer between the two stores -- worth confirming which lot it sits on
// before driving out.
//
// Neither card takes the $1,250 the site shows under Conditional Offers. It is
// a qualify-first incentive and nothing on the page says it combines with the
// KFA rate these cards use, so leaving it out is the conservative read; if it
// does apply, both cars are $1,250 better than shown.
//
// MPG on the 2027 Carnival Hybrid is 32 combined, 34 city / 31 highway, not the
// 33 used here previously. Both window stickers say 32, and their 3.1 gallons
// per 100 miles and 274 g CO2 per mile independently work out to 32.3. The two
// stickers are unmistakably per-VIN -- different base prices, option lists and
// sold-to codes -- so the identical EPA panel is simply the same rating across
// both trims, and fueleconomy.gov's 33 is the number that is wrong. The two
// 2027 hybrids already on the list were corrected to 32 to match. The 2026
// hybrids are left at 33; no sticker was pulled for those.
//
// That was then confirmed a third time. The Round Rock SX (VIN
// KNDNE5KA3V6190973) sticker was pulled from Kia of Round Rock's own site on
// 9 Sep 2026 and reads the same 32 / 34 / 31 with the same 3.1 gallons per 100
// miles, on a third VIN at a third dealer. Kia of Round Rock's listing page
// claims 33 combined and "34/32 City/Highway" in its dealer notes, which is
// the same generic model-level feed value that World Car's description carried
// while its own structured field and sticker said 34/31. Treat any dealer
// page's MPG as decoration and read the sticker.
//
// Its link was moved off CarGurus (listing 454878506, which still resolves) and
// onto the dealer's own VIN page the same day, so every new car on this page
// now links to the selling dealer rather than an aggregator. The dealer page
// confirms the card exactly: $52,330 MSRP less a $1,691 discount plus the $225
// doc fee is the $50,864 on the card, with 2.90% for 48 months as the posted
// offer. Its sticker also carries the Captain's Chairs Package with
// "7-Passenger Seating" and "2nd Row Captain's Chairs (2 Seats)", right next to
// the base column's "8-Passenger Seating" line -- the same splice that makes
// these dealers' Passengers fields wrong. A $500 military and a $750 KFA
// conditional are offered below that price and, as everywhere else here, are
// not taken.
//
// One flag on the Kia of North Austin 2027 Hybrid EX card. Its $43,690 is
// exactly the base MSRP off this sticker, before the $1,545 freight every
// Carnival carries, so it is not a price anyone can transact. Left as found and
// labelled, rather than quietly marked up.
//
// APRs are capped at RBFCU's 4.49% for 60 months, new or used alike, since that
// is the buyer's actual financing. Manufacturer promos below it (0%, 2.90%,
// 2.99%, 3.99%) are left alone because they still beat it, and they keep the
// advertised term (48 or 72 months) instead of following the slider. Note
// RBFCU quotes 4.49% for well-qualified borrowers at 60 months or less; the
// oldest and highest-mileage cars here may be tiered higher or declined
// outright, so the pre-2020 listings are labelled to check. Legroom, cargo
// and MPG are manufacturer/EPA figures; insurance and resale are estimates.
// On 9 Sep 2026 every Carvana VIN listing on this page was re-checked against
// the live page. Seven had sold (2025 Sienna XLE, both 2024 Pacifica Hybrid
// Selects, the 2023 Pacifica Hybrid Touring L, the 2019 Odyssey EX-L, the 2017
// Model X 100D and the 2024 Wagoneer Series II) and are left in place, marked
// here rather than silently deleted; twenty-two more had dropped in price and
// were corrected. The Defender entry pointed at a 2023 110 S at $42,990, not
// the 130 S it described, and now points at a real 2023 130 SE in San Antonio.
//
// The same day, cars.com was swept for the Austin-San Antonio corridor (zip
// 78130, 75 miles, which reaches Austin, Kyle, Buda, San Marcos, New Braunfels
// and San Antonio): 2,805 listings across 54 nameplates, 2,608 of them inside
// the corridor. Eleven were added below. Only those eleven could be confirmed
// to have second-row captain’s chairs from the seller’s own listing text, which
// is the bar this page sets; cars.com does not carry second-row configuration
// as structured data, and 126 of 154 candidates said nothing either way.
//
// Maintenance is computed from age, odometer, remaining warranty and the miles
// slider (see maintenanceFor in src/lib/cost.js), which is why the page says
// to treat sub-$3,000 gaps as ties.
//
// World Car Kia New Braunfels was re-checked in person on 16 Oct 2026. Every
// new Carnival, Carnival Hybrid, Telluride Hybrid and EV9 on its site was
// listed, and every EX-and-up Carnival, Hybrid Prestige, Telluride Hybrid
// EX / X-Line SX and the EV9 was matched to its own Kia window sticker by VIN.
// What changed:
//   - 2027 Hybrid EX (KNDNC5KA4V6205955) is still there, but the dealer
//     discount fell from $1,332 to $636: $46,635 - $636 + $225 = $46,224.
//   - 2027 Hybrid SX Prestige Astra Blue (KNDNE5KA6V6191566) and 2026 V6 SX
//     Prestige Aurora Black (KNDNE5K30T6641260) are no longer listed. Both
//     are kept and marked SOLD, as the page does for every vanished car.
//   - Two other 2027 Hybrid SX Prestiges are there, both 7-passenger VIP
//     lounge on the sticker: Iceberg Green KNDNE5KA7V6219150 ($55,895 less
//     $596, $55,524) and Ivory Silver KNDNE5KAXV6198987 ($58,085, no
//     discount, $58,310, with the $2,500 rear-seat entertainment package).
//   - Three 2027 V6 Carnival SX carry the Captain's Chairs Package on their
//     stickers: KNDNE5K33V6669606 ($49,250, no sale price posted yet),
//     KNDNE5K37V6662626 ($50,370) and KNDNE5K36V6655814 ($50,525). The other
//     2027 V6 EX and SX stickers read (668367, 668053, 668181, 668285,
//     668132, 668293) are 8-passenger benches and were not added. The 2027
//     V6 sticker is 21 mpg combined, 18 city / 25 highway.
//   - The one 2027 Hybrid SX there (KNDNE5KA2V6216267, $51,660) is an
//     8-passenger bench on its sticker, and the one EV9 (2026 Land AWD,
//     5XYADFS56TG028677, $60,919 after $10,000 Kia cash) has the "Land
//     7-Passenger Package", which swaps the captains for a bench. Both are
//     added as bench cards so the page shows they were looked at.
//   - Telluride Hybrid EX has captain's chairs standard ("One-Touch Slide 2nd
//     Row Captain's Chairs (2 Seats)") and is assembled in West Point, Georgia.
//     The AWD EX sticker reads 31 mpg (30 / 32), not the 34 the build card
//     carried; the FWD EX reads 35 (34 / 36). The X-Line SX AWD reads 31.
//     The two Telluride build cards now point at real cars on the lot.
//   - Kia's 2027 Carnival rate (hybrid and V6 alike) is now a ladder: 2.90%
//     to 48 months, 3.99% at 60, 4.99% at 72, through 2 Nov 2026. Telluride
//     Hybrid is 3.99% / 4.49% / 5.99%. Both are capped at RBFCU's 4.49%.
//   - Conditional offers, not taken: Carnival $750 KFA bonus cash and $500
//     military; Telluride $750 Competitive Bonus (owners of another brand),
//     $750 Kia loyalty and $500 military.
// Not re-checked on 16 Oct: the 2026 Carnival Hybrid cards (their KFA ladder
// ended 30 Sep and none were left at the New Braunfels store), the 2026 V6
// 2.99% / 72 card, and North Austin.
//
// Later on 16 Oct 2026, the SUVs and Carvana:
//   - Every new SUV card that was a build estimate now points at a real car
//     on cars.com within ~55 mi of 78130 (CX-90 PHEV and TX Premium aside:
//     none near, see their cards). Prices are as listed. Where a dealer's
//     price includes cash only some buyers get (Capitol Chevrolet's military
//     and first-responder programs, Nissan's $3,500 that rules out 2.9%), the
//     card adds it back and the offer text says so.
//   - Rates that beat RBFCU and are now on cards: Subaru Ascent 0.99% / 72,
//     Mazda CX-90 PHEV 0% / 72, Cadillac Vistiq 0.9% / 72, Lexus TX 3.49% /
//     48, Honda Pilot 3.99% to 60, the 2027 Telluride ladder (gas too),
//     Nissan Armada 2.9% / 72. All end 2 Nov 2026. Toyota's 4.99% / 48 and
//     Chevy's 5.9% do not beat RBFCU.
//   - 2027 Highlander is electric only; the 2026 card is the last hybrid. The
//     plain Ascent Onyx was dropped for 2026, so that card is the Onyx Touring.
//   - Carvana: every /vehicle/ link on the page was opened in a browser.
//     Seventeen had sold and are marked SOLD. The Sequoias, Rivian Adventure
//     and the 2020 / 2023 Siennas are still listed, at lower prices. Market-
//     estimate cards for the used Palisade, Grand Highlander and Pilot
//     TrailSport now point at real Carvana cars, the 2024 EV9 Light LR card
//     points at a real car, and eight current Carvana listings were added
//     (one replacing the old 2025 Hybrid EX search-page card), each opened
//     for seats and drivetrain. Carvana's location was left at 78705; its
//     shipping fee to 78130 may differ.
//
// 4 Dec 2026, the first run of the refresh-listings skill (scripts/listings.mjs
// lists what to check). Every card that links to one specific car was opened
// in a browser: 46 cars.com, 17 Carvana and 17 dealer pages.
//   - 65 had sold and are marked SOLD: all 17 Carvana cars, 37 of 46 cars.com
//     listings and 11 of the dealer cars (World Car Kia, Round Rock, San
//     Marcos Toyota, Third Coast). The October new-SUV sweep is nearly gone.
//   - Repriced: VW Atlas $44,665; Armada SL $59,635 and CX-90 PHEV $46,223,
//     both now at RBFCU because their dealer prices look net of maker cash
//     and the 2.9% / 0% offers ended 2 Nov.
//   - Corrected: the used 2027 Carnival SX Prestige in Austin is a hybrid
//     (VIN KNDNE5KA2V6191578), 59 mi, $52,323, 32 mpg, not a V6.
//   - Kia rates from kia.com (78130): 2027 Carnival 2.90% / 48 only, the 60
//     and 72 rungs gone; 2026 Carnival and Carnival Hybrid 1.90% / 48;
//     Telluride Hybrid 3.99% / 48 and the EV9's 0% + $5,000 unchanged.
//   - Added: a 2024 Expedition XLT at Bluebonnet Ford, New Braunfels.
//   - Not checked: two Facebook Marketplace Sequoias (login), the five dealer
//     search-page cards, and the 50 market-estimate cards, whose prices are
//     still the October estimates.
//
// 9 Dec 2026, a Facebook Marketplace sweep of full-size SUVs within 60 miles
// of 78130 (Suburban, Yukon XL, Expedition MAX, Timberline), under 100k miles
// and $50k, captains or seating shown in photos, clean title. Six cars added,
// each the cheapest for its model year. Skipped: benches, over 100k, a 2023
// Suburban LT with an open lien, and listings with no second-row photo.
//   - Not searched yet: Tahoe, standard Yukon, Sequoia, Escalade ESV,
//     Navigator L and non-MAX Expeditions.
//   - Wagoneers, EV9, EX90 and Grand Cherokee L were excluded from the
//     search on reliability (Cody, 9 Dec).
//   - New-listing sweep the same evening (cars.com within 50 driving miles,
//     under 50k miles and $60k; Carvana's captain's-chair filter): 26 from
//     cars.com and 7 from Carvana added, cheapest per model and year.
//   - Re-check the same evening, after the podium's Expedition MAX XLT (Audi
//     Dominion) sold: every full-size cars.com, Carvana and dealer listing
//     within 50 miles or delivered (44). Sold: that MAX XLT, 2026 Armada SL
//     24k, 2019 Yukon Denali, 2018 Sequoia Platinum, the Wagoneer. Purchase
//     in progress: Carvana 2025 Suburban Premier. 20 small price cuts (the
//     biggest: 2023 Tahoe Premier $38,224 to $33,724). Facebook not re-checked.
//   - Part 2 the same day: Tahoe, Yukon, regular Expedition, Escalade ESV,
//     Navigator L and the part-1 benches. 27 cars added. No real Sequoias
//     under $50k within 60 miles (all bait listings).
// ---------------------------------------------------------------------------

// 2026 Carnival Hybrid KFA. The 30 Sep ladder (1.90% / 48, 2.99% / 60, 3.99% /
// 72) is gone; kia.com for 78130 showed 1.90% / 48 only on 4 Dec 2026, so the
// 60 and 72 rungs fall back to RBFCU's 4.49%. Dealer discount stays (Kia
// calls that dealer contribution). Kia bonus cash and military are not counted
// with the cheap APR — "offers may not be combined except where specified."
// 66-month 3.49% and 84-month 5.99% exist; 84 is worse than RBFCU, and the
// slider is 48 / 60 / 72 only.
export const KFA_CARNIVAL_HYBRID_2026 = { 48: 0.019, 60: 0.0449, 72: 0.0449 };

// 2027 Carnival, hybrid and V6, KFA Low APR. On 16 Oct it was 2.90% to 48
// months, 3.99% at 60, 4.99% at 72. On 4 Dec 2026 kia.com (78130) showed only
// 2.90% / 48, so 60 and 72 now fall back to RBFCU's 4.49%.
export const KFA_CARNIVAL_2027 = { 48: 0.029, 60: 0.0449, 72: 0.0449 };

// 2027 Telluride Hybrid, KFA Low APR: 3.99% / 48, still on kia.com (78130) on
// 4 Dec 2026. Longer terms are at or above RBFCU, so they use its 4.49%.
export const KFA_TELLURIDE_HYBRID_2027 = { 48: 0.0399, 60: 0.0449, 72: 0.0449 };

// 2026 Honda Pilot, an offer that ran to 2 Nov (KBB's Texas offer page, 16 Oct):
// 3.99% for 37-60 months, 4.99% for 61-72, capped at RBFCU's 4.49%. Both Pilot
// cards using it had sold by 4 Dec 2026, so it was not re-checked.
export const HONDA_PILOT_2026 = { 48: 0.0399, 60: 0.0399, 72: 0.0449 };

export const OPTIONS=[
 // Sienna, re-checked 16 Oct 2026 on cars.com and Toyota's inventory search
 // (50 mi of 78130). Prices include the $225 doc fee. XLE comes as 7 or 8
 // seats and neither the listing nor Toyota's page says which, so it is "ask".
 // Avoid Universal Toyota: every Sienna there is about $7,020 over sticker.
 {n:"Toyota Sienna XLE",y:"2026 \u00b7 $1,846 under sticker \u00b7 $48,458",cat:"van",cond:"new",seats:7,row2:"ask",sticker:48458,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was North Park Toyota, San Antonio \u2014 7 or 8 seats not listed, ask",
  awd:"AWD +$1,000",mpg:36,mpgLab:"36",ins:12500,res:32000,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  url:"https://www.cars.com/vehicledetail/e66e6d38-2b81-464e-ae97-31d761b1b266/",lt:"View this listing"},
 {n:"Toyota Sienna LE",y:"2026 \u00b7 8 seats \u00b7 $45,454",cat:"van",cond:"new",seats:8,row2:"flex",sticker:45454,cash:0,apr:.0449,offer:"AutoNation Toyota South Austin \u2014 at sticker, middle seat comes out (confirm)",
  awd:"FWD on this car \u2014 AWD +$1,000",mpg:36,mpgLab:"36",ins:12000,res:30500,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDKRKEC4TS331520", url:"https://www.cars.com/vehicledetail/8e6a9d26-9bb1-4b28-871a-0d767b8fa602/",lt:"View this listing"},
 {n:"Sienna Woodland Edition",y:"2026 \u00b7 lifted, AWD standard \u00b7 $55,756",cat:"van",cond:"new",seats:7,sticker:55756,cash:0,apr:.0449,offer:"AutoNation Toyota South Austin, 40 mi \u2014 at sticker; Vic Vaughan Boerne $55,526 in transit",
  awd:"AWD standard, 6.9\" clearance",mpg:35,mpgLab:"35",ins:13000,res:38000,rel:4.0,cln:3.5,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDCSKFC0TS286745", url:"https://www.cars.com/vehicledetail/078fd833-11e0-47a0-87f3-9ebdbc776861/",lt:"View this listing"},
 {n:"Toyota Sienna XLE",y:"2025 \u00b7 59k mi \u00b7 $40,499",cat:"van",cond:"used",seats:7,sticker:40499,cash:0,apr:.0449,offer:"SOLD 9 Sep 2026 \u2014 was RBFCU 4.49%",
  awd:"AWD if optioned",mpg:36,mpgLab:"36",ins:11500,res:24000,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  url:"https://www.carvana.com/vehicle/4683855",lt:"View this listing"},
 // Carvana, 16 Oct 2026. The only Woodland on Carvana (2026, 1.9k mi, $54,990) was
 // already being bought, so none is added.
 {n:"Toyota Sienna XLE",y:"2026 \u00b7 22k mi \u00b7 7 seats \u00b7 $44,990",cat:"van",cond:"used",seats:7,sticker:44990,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 7 seats, FWD",
  awd:"FWD only on this car",mpg:36,mpgLab:"36",ins:12000,res:27000,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  url:"https://www.carvana.com/vehicle/4781051",lt:"View this listing"},
 {n:"Pacifica Hybrid Select",y:"2024 \u00b7 68k mi \u00b7 $21,990",cat:"van",cond:"used",seats:7,sticker:21990,cash:0,apr:.0449,offer:"SOLD 9 Sep 2026 \u2014 was Plug-in",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,aw:"2017 N. American Utility of the Year",awUrl:"https://www.torquenews.com/106/chrysler-pacifica-wins-first-ever-north-american-utility-year-award",ins:11500,res:9500,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,url:"https://www.carvana.com/vehicle/4401364",lt:"View this listing"},
 {n:"Pacifica Hybrid Touring L",y:"2023 \u00b7 31k mi \u00b7 $28,590",cat:"van",cond:"used",seats:7,sticker:28590,cash:0,apr:.0449,offer:"SOLD 9 Sep 2026 \u2014 was Plug-in",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,aw:"2017 N. American Utility of the Year",awUrl:"https://www.torquenews.com/106/chrysler-pacifica-wins-first-ever-north-american-utility-year-award",ins:11500,res:12500,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,url:"https://www.carvana.com/vehicle/4660545",lt:"View this listing"},
 {n:"Honda Odyssey EX-L",y:"2022 \u00b7 63k mi \u00b7 $30,990",cat:"van",cond:"used",seats:7,sticker:30990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was RBFCU 4.49%",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11000,res:15000,rel:3.0,cln:4.0,leg2:40.9,leg3:38.1,cargo:32.8,
  url:"https://www.carvana.com/vehicle/4651723",lt:"View this listing"},
 {n:"Kia Carnival EX",y:"2023 \u00b7 60k mi \u00b7 $30,990",cat:"van",cond:"used",seats:7,row2:"bench",sticker:30990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was RBFCU 4.49%",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",ins:11000,res:12500,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/vehicle/4357538",lt:"View this listing"},
 {n:"Kia Carnival EX",y:"2024 \u00b7 20k mi \u00b7 $38,590",cat:"van",cond:"used",seats:7,row2:"bench",sticker:38590,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was RBFCU 4.49%",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",ins:11500,res:17500,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/vehicle/4673591",lt:"View this listing"},
 {n:"Kia Carnival Hybrid SX",y:"2025 \u00b7 17k mi \u00b7 $48,590",cat:"van",cond:"used",seats:7,row2:"bench",sticker:48590,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was Most reliable minivan",
  awd:"No AWD offered",mpg:33,mpgLab:"33",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",ins:12500,res:22000,rel:4.5,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/vehicle/4691317",lt:"View this listing"},
 {n:"Kia Carnival Hybrid SX Prestige",y:"2026 \u00b7 16,631 mi \u00b7 lounge 2nd row \u00b7 $50,990",cat:"van",cond:"used",seats:7,row2:"lounge",sticker:50990,ship:1290,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was Carvana \u2014 $495 upgrades, lounge stays put",
  awd:"No AWD offered",mpg:33,mpgLab:"33",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",ins:13000,res:23500,rel:4.5,cln:3.5,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/vehicle/4725390",lt:"View this listing"},
 // Carvana, 16 Oct 2026. Seats read off each listing.
 {n:"Kia Carnival Hybrid SX Prestige",y:"2025 \u00b7 13k mi \u00b7 lounge 2nd row \u00b7 $47,990",cat:"van",cond:"used",seats:7,row2:"lounge",sticker:47990,ship:1590,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 $1,590 shipping, lounge stays put",
  awd:"No AWD offered",mpg:33,mpgLab:"33",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",ins:13000,res:22500,rel:4.5,cln:3.5,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/vehicle/4775991",lt:"View this listing"},
 {n:"Kia Carnival LXS",y:"2026 \u00b7 18k mi \u00b7 8 seats \u00b7 V6 \u00b7 $32,990",cat:"van",cond:"used",seats:8,row2:"flex",sticker:32990,ship:990,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 $990 shipping, 8 seats on the listing",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",ins:11500,res:15500,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/vehicle/4820305",lt:"View this listing"},
 {n:"Toyota Sienna XLE",y:"2017 \u00b7 62k mi \u00b7 V6, not hybrid",cat:"van",cond:"used",seats:7,sticker:26990,ship:590,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was RBFCU \u2014 check age limit",
  awd:"AWD if optioned",mpg:22,mpgLab:"22",ins:9000,res:11000,rel:4.5,cln:3.0,leg2:37.6,leg3:36.3,cargo:39.1,
  url:"https://www.carvana.com/vehicle/4517273",lt:"View this listing"},
 {n:"Toyota Sienna XLE",y:"2020 \u00b7 75k mi \u00b7 V6, not hybrid",cat:"van",cond:"used",seats:7,sticker:31590,ship:1990,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was RBFCU \u2014 check age limit",
  awd:"AWD if optioned",mpg:22,mpgLab:"22",ins:9500,res:12500,rel:4.5,cln:3.0,leg2:37.6,leg3:36.3,cargo:39.1,
  url:"https://www.carvana.com/vehicle/4578369",lt:"View this listing"},
 {n:"Honda Odyssey EX-L",y:"2019 \u00b7 37k mi",cat:"van",cond:"used",seats:7,sticker:31990,cash:0,apr:.0449,offer:"SOLD 9 Sep 2026 \u2014 was RBFCU \u2014 check age limit",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:9500,res:13000,rel:3.0,cln:4.0,leg2:40.9,leg3:38.1,cargo:32.8,
  url:"https://www.carvana.com/vehicle/4651600",lt:"View this listing"},
 // Toyota-certified, North Park Toyota San Antonio, 16 Oct 2026.
 {n:"Sienna Woodland Edition",y:"2025 \u00b7 22,810 mi \u00b7 certified \u00b7 $48,016",cat:"van",cond:"used",seats:7,sticker:48016,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was North Park Toyota CPO \u2014 one owner, no accidents (AutoCheck)",
  awd:"AWD standard, 6.9\" clearance",mpg:35,mpgLab:"35",ins:12500,res:27500,rel:4.0,cln:3.5,leg2:39.9,leg3:38.7,cargo:33.5,
  url:"https://www.cars.com/vehicledetail/613ebc42-2a2c-48c3-89ca-f40b97254a7c/",lt:"View this listing"},
 {n:"Toyota Sienna LE",y:"2025 \u00b7 23k mi \u00b7 certified \u00b7 8 seats \u00b7 $39,216",cat:"van",cond:"used",seats:8,row2:"flex",sticker:39216,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was North Park Toyota CPO \u2014 middle seat comes out (confirm)",
  awd:"FWD only on this car",mpg:36,mpgLab:"36",ins:11500,res:22500,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  url:"https://www.cars.com/vehicledetail/4eedd0dc-3aa0-4c30-ac53-d378f535358a/",lt:"View this listing"},
 {n:"Toyota Sienna XLE",y:"2023 \u00b7 67k mi \u00b7 hybrid",cat:"van",cond:"used",seats:7,sticker:36990,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was RBFCU 4.49%",
  awd:"AWD if optioned",mpg:36,mpgLab:"36",ins:11500,res:22000,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  url:"https://www.carvana.com/vehicle/4554451",lt:"View this listing"},
 {n:"Toyota Sienna XSE",y:"2022 \u00b7 32k mi \u00b7 20\" wheels",cat:"van",cond:"used",seats:7,sticker:45590,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was Sport trim",
  awd:"AWD if optioned",mpg:36,mpgLab:"36",ins:12000,res:24000,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  url:"https://www.carvana.com/vehicle/4485668",lt:"View this listing"},
 // 4 Dec 2026, Carvana, found with its "2nd Row Captain's Chairs" filter and
 // each opened for trim, drivetrain and miles. The page had no used Sienna or
 // Odyssey left after the sold cars were marked. Where the listing does not say
 // 7 or 8 seats, the card says to ask: an 8-seat Sienna or Odyssey has
 // captain's chairs plus a middle seat that comes out.
 {n:"Toyota Sienna XSE",y:"2023 \u00b7 46k mi \u00b7 AWD \u00b7 7 seats \u00b7 $41,990",cat:"van",cond:"used",seats:7,row2:"captains",sticker:41990,cash:0,apr:.0449,offer:"Carvana \u2014 free shipping, 7-passenger on the listing",
  awd:"AWD on this car",mpg:35,mpgLab:"35",ins:12000,res:25000,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDXSKFC0PS085225", url:"https://www.carvana.com/vehicle/4938646",lt:"View this listing"},
 {n:"Toyota Sienna XLE",y:"2023 \u00b7 62k mi \u00b7 FWD \u00b7 $37,590",cat:"van",cond:"used",seats:7,row2:"captains",sticker:37590,cash:0,apr:.0449,offer:"Carvana \u2014 free shipping; 7 or 8 seats not listed, ask",
  awd:"FWD only on this car",mpg:36,mpgLab:"36",ins:11500,res:22000,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDJRKEC1PS145323", url:"https://www.carvana.com/vehicle/4877575",lt:"View this listing"},
 {n:"Toyota Sienna XLE",y:"2024 \u00b7 53k mi \u00b7 FWD \u00b7 $37,590",cat:"van",cond:"used",seats:7,row2:"captains",sticker:37590,ship:990,cash:0,apr:.0449,offer:"Carvana \u2014 $990 shipping; 7 or 8 seats not listed, ask",
  awd:"FWD only on this car",mpg:36,mpgLab:"36",ins:11500,res:22500,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDYRKEC9RS214681", url:"https://www.carvana.com/vehicle/4905304",lt:"View this listing"},
 {n:"Toyota Sienna XSE",y:"2025 \u00b7 17k mi \u00b7 FWD \u00b7 $48,590",cat:"van",cond:"used",seats:7,row2:"captains",sticker:48590,cash:0,apr:.0449,offer:"Carvana \u2014 free shipping; 7 or 8 seats not listed, ask",
  awd:"FWD only on this car",mpg:36,mpgLab:"36",ins:12000,res:29000,rel:4.0,cln:3.0,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDXRKEC1SS235784", url:"https://www.carvana.com/vehicle/4928405",lt:"View this listing"},
 {n:"Honda Odyssey Touring",y:"2023 \u00b7 34k mi \u00b7 $35,590",cat:"van",cond:"used",seats:8,row2:"flex",sticker:35590,cash:0,apr:.0449,offer:"Carvana \u2014 free shipping; middle seat comes out",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11500,res:18500,rel:3.0,cln:4.0,leg2:40.9,leg3:38.1,cargo:32.8,
  vin:"5FNRL6H84PB023465", url:"https://www.carvana.com/vehicle/4954905",lt:"View this listing"},
 {n:"Honda Odyssey EX-L",y:"2019 \u00b7 43k mi \u00b7 $28,990",cat:"van",cond:"used",seats:8,row2:"flex",sticker:28990,cash:0,apr:.0449,offer:"Carvana \u2014 free shipping; middle seat comes out",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:10500,res:12500,rel:3.0,cln:4.0,leg2:40.9,leg3:38.1,cargo:32.8,
  vin:"5FNRL6H71KB089424", url:"https://www.carvana.com/vehicle/4927234",lt:"View this listing"},
 {n:"Pacifica Hybrid Select",y:"2024 \u00b7 57k mi",cat:"van",cond:"used",seats:7,sticker:22990,cash:0,apr:.0449,offer:"SOLD 9 Sep 2026 \u2014 was Plug-in",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,
  aw:"2017 N. American Utility of the Year",awUrl:"https://www.torquenews.com/106/chrysler-pacifica-wins-first-ever-north-american-utility-year-award",ins:11500,res:10500,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,url:"https://www.carvana.com/vehicle/4418299",lt:"View this listing"},
 {n:"Kia Carnival EX",y:"2025 \u00b7 33k mi",cat:"van",cond:"used",seats:7,row2:"bench",sticker:38990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was RBFCU 4.49%",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:11500,res:19000,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/vehicle/4611470",lt:"View this listing"},
 // Hill Country Honda, VIN 5FNRL6H65TB091279, 16 Oct 2026: $42,162 with the $225
 // doc fee, after Honda's $2,000 sales credit. EX-L is 8 seats; the 2nd-row
 // middle seat lifts out (Magic Slide) -- confirm on the car.
 {n:"Honda Odyssey EX-L",y:"2026 \u00b7 new \u00b7 8 seats \u00b7 $42,162",cat:"van",cond:"new",seats:8,row2:"flex",sticker:42162,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Hill Country Honda, San Antonio \u2014 ask about the $1,250 conquest bonus",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:12000,res:21000,rel:3.0,cln:4.0,leg2:40.9,leg3:38.1,cargo:32.8,
  url:"https://www.cars.com/vehicledetail/b97d14f3-8f1b-49ff-9a8f-ea713d81af8b/",lt:"View this listing"},
 {n:"Honda Odyssey EX-L",y:"2024 \u00b7 34k mi",cat:"van",cond:"used",seats:7,sticker:36990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was RBFCU 4.49%",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11500,res:19000,rel:3.0,cln:4.0,leg2:40.9,leg3:38.1,cargo:32.8,
  url:"https://www.carvana.com/vehicle/4674135",lt:"View this listing"},
 // Carvana, 16 Oct 2026.
 {n:"Honda Odyssey EX-L",y:"2025 \u00b7 18k mi \u00b7 8 seats \u00b7 $38,590",cat:"van",cond:"used",seats:8,row2:"flex",sticker:38590,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 free shipping",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11500,res:20000,rel:3.0,cln:4.0,leg2:40.9,leg3:38.1,cargo:32.8,
  url:"https://www.carvana.com/vehicle/4831883",lt:"View this listing"},
 // Re-checked on cars.com 16 Oct 2026, 50 mi of 78130; prices include the $225 doc fee.
 {n:"Grand Highlander Hybrid Ltd",y:"2026 \u00b7 $60,585",cat:"suv",cond:"new",seats:7,sticker:60585,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was San Marcos Toyota, 10 mi \u2014 at sticker",
  awd:"AWD available",mpg:36,mpgLab:"36",ins:13000,res:35000,rel:4.5,cln:3.5,leg2:39.5,leg3:33.5,cargo:20.6,
  url:"https://www.cars.com/vehicledetail/2be93ea0-c8af-4f13-9e30-6b0a980150ef/",lt:"View this listing"},
 // 4 Dec 2026, Carvana, found with its "2nd Row Captain's Chairs" filter and
 // opened for trim, drivetrain and miles. Both are the regular hybrid, not the
 // Hybrid MAX. AWD is rated 36 city / 32 highway on the listing, about 34
 // combined. Resale follows the 2026 Ltd above, scaled for age and miles.
 {n:"Grand Highlander Hybrid XLE",y:"2026 \u00b7 25k mi \u00b7 AWD \u00b7 7 seats \u00b7 $51,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:51590,ship:990,cash:0,apr:.0449,offer:"Carvana \u2014 $990 shipping, 7-passenger on the listing",
  awd:"AWD on this car",mpg:34,mpgLab:"34",ins:12500,res:31000,rel:4.5,cln:3.5,leg2:39.5,leg3:33.5,cargo:20.6,
  vin:"5TDACAB50TS071355", url:"https://www.carvana.com/vehicle/4914291",lt:"View this listing"},
 {n:"Grand Highlander Hybrid Ltd",y:"2025 \u00b7 39k mi \u00b7 AWD \u00b7 $51,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:51990,ship:990,cash:0,apr:.0449,offer:"Carvana \u2014 $990 shipping, marked a Great Deal",
  awd:"AWD on this car",mpg:34,mpgLab:"34",ins:13000,res:29500,rel:4.5,cln:3.5,leg2:39.5,leg3:33.5,cargo:20.6,
  vin:"5TDACAB5XSS033727", url:"https://www.carvana.com/vehicle/4756382",lt:"View this listing"},
 {n:"Grand Highlander Hybrid XLE",y:"2026 \u00b7 FWD \u00b7 $3,069 under sticker \u00b7 $51,544",cat:"suv",cond:"new",seats:7,row2:"ask",sticker:51544,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was North Park Toyota, San Antonio \u2014 7 or 8 seats not listed, ask",
  awd:"FWD on this car \u2014 the cheapest AWD hybrid XLE is $56,665",mpg:36,mpgLab:"36",ins:12500,res:30000,rel:4.5,cln:3.5,leg2:39.5,leg3:33.5,cargo:20.6,
  url:"https://www.cars.com/vehicledetail/905e1cab-2190-45b3-a738-f8db77f78c19/",lt:"View this listing"},
 {n:"Honda Pilot TrailSport",y:"2026 \u00b7 AWD, skid plates \u00b7 $49,878",cat:"suv",cond:"new",seats:7,sticker:49878,aprByTerm:HONDA_PILOT_2026,cash:0,apr:.0399,offer:"SOLD 4 Dec 2026 \u2014 was Hill Country Honda, San Antonio \u2014 Honda 3.99% to 60 mo",
  awd:"AWD standard",mpg:20,mpgLab:"20",ins:12500,res:28000,rel:4.0,cln:3.5,leg2:40.8,leg3:32.5,cargo:18.6,
  url:"https://www.cars.com/vehicledetail/0851e670-3cf8-4c18-a8ec-89acb8f6c4e5/",lt:"View this listing"},
 {n:"Honda Pilot TrailSport",y:"2025 \u00b7 17k mi \u00b7 $45,590",cat:"suv",cond:"used",seats:7,sticker:45590,ship:190,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 7 seats, $190 shipping",
  awd:"AWD standard",mpg:20,mpgLab:"20",ins:11500,res:23000,rel:4.0,cln:3.5,leg2:40.8,leg3:32.5,cargo:18.6,
  url:"https://www.carvana.com/vehicle/4745932",lt:"View this listing"},
 {n:"Telluride X-Line SX Hybrid",y:"2027 \u00b7 AWD, rugged trim \u00b7 $57,024",cat:"suv",cond:"new",seats:7,sticker:57024,cash:0,apr:.0399,aprByTerm:KFA_TELLURIDE_HYBRID_2027,offer:"SOLD 4 Dec 2026 \u2014 was World Car Kia New Braunfels \u2014 captains, built in Georgia",
  awd:"AWD standard",mpg:31,mpgLab:"31",aw:"2020 N. American Utility of the Year",awUrl:"https://www.kia.com/sd/en/util/news/Kia-Telluride-wins-Triple-Crown.html",
  ins:13500,res:32000,rel:3.5,cln:3.5,leg2:43.0,leg3:32.1,cargo:21.3,
  url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-telluride-hybrid-xline-sx/123940439/",lt:"View this listing"},
 {n:"Mazda CX-90 PHEV Preferred",y:"2026 \u00b7 AWD std \u00b7 $46,223",cat:"suv",cond:"new",seats:7,sticker:46223,cash:0,apr:.0449,offer:"Greenway Mazda, Houston \u2014 listed $46,223 against $52,600 MSRP on 4 Dec 2026, likely net of Mazda's cash, so RBFCU, not the old 0% / 72",
  awd:"AWD standard",mpg:25,mpgLab:"56 MPGe",mpgBar:38,kwh100:48,phev:true,charger:true,
  ins:13000,res:26000,rel:3.0,cln:3.5,leg2:39.4,leg3:30.4,cargo:14.9,
  vin:"JM3KKBHA5T1390966", url:"https://www.cars.com/vehicledetail/4cfc8b4f-3de9-4a34-8c1b-4b55d52b9c13/",lt:"View this listing"},
 {n:"Subaru Ascent Onyx Touring",y:"2026 \u00b7 AWD std \u00b7 0.99% \u00b7 $50,845",cat:"suv",cond:"new",seats:7,sticker:50845,row2:"captains",term:72,cash:0,apr:.0099,offer:"SOLD 4 Dec 2026 \u2014 was North Park Subaru, San Antonio \u2014 0.99% / 72 mo; a Limited is $46,141",
  awd:"AWD standard",mpg:21,mpgLab:"21",ins:12000,res:24000,rel:3.5,cln:3.5,leg2:38.6,leg3:31.7,cargo:17.6,
  url:"https://www.cars.com/vehicledetail/83e62623-19cd-4a82-ba53-6fc3a9e9c59d/",lt:"View this listing"},
 {n:"Highlander Hybrid XLE",y:"2026 \u00b7 AWD \u00b7 $49,528",cat:"suv",cond:"new",seats:7,sticker:49528,cash:0,apr:.0449,offer:"San Marcos Toyota, 10 mi \u2014 at sticker; last year before the EV-only 2027",
  awd:"AWD available",mpg:35,mpgLab:"35",ins:12500,res:28000,rel:4.5,cln:3.5,leg2:41.0,leg3:27.7,cargo:16.0,
  vin:"5TDKBRCH9TS713358", url:"https://www.cars.com/vehicledetail/07ca48b6-d062-45e1-969e-1d0a96bd8219/",lt:"View this listing"},
 // Principle Hyundai Boerne, VIN KM8RL5SA2TU109442, 16 Oct 2026: Blue SEL 7P FWD,
 // $46,460 MSRP. Listed at $44,510, but that includes $1,500 that needs Hyundai
 // Motor Finance, so the card carries $46,010 and the offer text says so.
 {n:"Palisade Hybrid SEL",y:"2026 \u00b7 FWD \u00b7 Blue SEL 7P \u00b7 $46,010",cat:"suv",cond:"new",seats:7,sticker:46010,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Principle Hyundai Boerne \u2014 $44,510 if you finance with Hyundai",
  awd:"AWD +$2,000",mpg:34,mpgLab:"34",ins:13000,res:26000,rel:3.5,cln:3.5,leg2:43.0,leg3:32.1,cargo:19.1,
  url:"https://www.cars.com/vehicledetail/01fde826-4dae-4508-9b02-045c772d7415/",lt:"View this listing"},
 {n:"Palisade Hybrid SEL AWD",y:"2026 \u00b7 AWD \u00b7 $46,080",cat:"suv",cond:"new",seats:7,sticker:46080,cash:0,apr:.0449,offer:"Red McCombs Hyundai, San Antonio \u2014 7 seats; no finance-only discount in the price",
  awd:"AWD standard on this build",mpg:29,mpgLab:"29",ins:13000,res:27000,rel:3.5,cln:3.5,leg2:43.0,leg3:32.1,cargo:19.1,
  vin:"KM8RLESA4TU110494", url:"https://www.cars.com/vehicledetail/19d6af1a-1bc6-4a93-992b-38516d6cb584/",lt:"View this listing"},
 {n:"Hyundai Palisade SEL",y:"2025 \u00b7 21k mi \u00b7 captains \u00b7 $31,990",cat:"suv",cond:"used",seats:7,sticker:31990,row2:"captains",cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 7 seats, captain\u2019s chairs, free shipping",
  awd:"FWD only on this car",mpg:22,mpgLab:"22",ins:11500,res:15500,rel:3.5,cln:3.5,leg2:42.4,leg3:31.4,cargo:18.0,
  url:"https://www.carvana.com/vehicle/4836378",lt:"View this listing"},
 {n:"Kia Telluride S",y:"2025 \u00b7 36k mi \u00b7 $31,990",cat:"suv",cond:"used",seats:7,sticker:31990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was RBFCU 4.49%",
  awd:"AWD available",mpg:22,mpgLab:"22",aw:"2020 N. American Utility of the Year",awUrl:"https://www.kia.com/sd/en/util/news/Kia-Telluride-wins-Triple-Crown.html",
  ins:11500,res:15500,rel:3.5,cln:3.5,leg2:42.4,leg3:31.4,cargo:21.0,
  url:"https://www.carvana.com/vehicle/4650636",lt:"View this listing"},
 // Carvana, 16 Oct 2026. Captain\u2019s Chair Package and FWD read off the listing.
 {n:"Kia Telluride EX",y:"2024 \u00b7 27k mi \u00b7 captains \u00b7 $34,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:34590,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 EX Captain's Chair Package, free shipping",
  awd:"FWD only on this car",mpg:22,mpgLab:"22",aw:"2020 N. American Utility of the Year",awUrl:"https://www.kia.com/sd/en/util/news/Kia-Telluride-wins-Triple-Crown.html",
  ins:11500,res:16000,rel:3.5,cln:3.5,leg2:42.4,leg3:31.4,cargo:21.0,
  url:"https://www.carvana.com/vehicle/4802765",lt:"View this listing"},
 {n:"Kia Telluride Hybrid EX",y:"2027 \u00b7 AWD \u00b7 5 mi \u00b7 $50,935",cat:"suv",cond:"new",seats:7,sticker:50935,cash:0,apr:.0399,aprByTerm:KFA_TELLURIDE_HYBRID_2027,offer:"SOLD 4 Dec 2026 \u2014 was World Car Kia New Braunfels \u2014 captains standard, built in Georgia",
  awd:"AWD on this car",mpg:31,mpgLab:"31",aw:"2020 N. American Utility of the Year",awUrl:"https://www.kia.com/sd/en/util/news/Kia-Telluride-wins-Triple-Crown.html",
  ins:13000,res:29000,rel:3.5,cln:3.5,leg2:43.0,leg3:32.1,cargo:21.3,
  url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-telluride-hybrid-ex/125753649/",lt:"View this listing"},
 {n:"Kia Telluride Hybrid EX",y:"2027 \u00b7 FWD \u00b7 $48,935",cat:"suv",cond:"new",seats:7,sticker:48935,cash:0,apr:.0399,aprByTerm:KFA_TELLURIDE_HYBRID_2027,offer:"World Car Kia New Braunfels \u2014 35 mpg, captains standard",
  awd:"FWD only \u2014 AWD is the $50,935 car",mpg:35,mpgLab:"35",aw:"2020 N. American Utility of the Year",awUrl:"https://www.kia.com/sd/en/util/news/Kia-Telluride-wins-Triple-Crown.html",
  ins:13000,res:28000,rel:3.5,cln:3.5,leg2:43.0,leg3:32.1,cargo:21.3,
  vin:"5XYPC5SA6VG062447", url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-telluride-hybrid-ex/126364602/",lt:"View this listing"},
 // 2027 gas Telluride, cars.com 16 Oct 2026. The plain gas EX is an 8-seat bench on
 // its sticker; captains come on the X-Line EX. Kia\u2019s gas Telluride rate ladder
 // matches the hybrid one.
 {n:"Telluride X-Line EX",y:"2027 \u00b7 gas \u00b7 AWD \u00b7 captains \u00b7 $49,671",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:49671,cash:0,apr:.0399,aprByTerm:KFA_TELLURIDE_HYBRID_2027,offer:"SOLD 4 Dec 2026 \u2014 was Kia of North Austin, 55 mi \u2014 20 mpg; the hybrid EX AWD is $1,264 more at 31",
  awd:"AWD standard",mpg:20,mpgLab:"20",aw:"2020 N. American Utility of the Year",awUrl:"https://www.kia.com/sd/en/util/news/Kia-Telluride-wins-Triple-Crown.html",
  ins:13000,res:27000,rel:3.5,cln:3.5,leg2:43.0,leg3:32.1,cargo:21.3,
  url:"https://www.cars.com/vehicledetail/c2805ee6-538a-49ad-8c45-4ebe93b94d99/",lt:"View this listing"},
 {n:"Toyota Sequoia Limited",y:"2023 \u00b7 16k mi \u00b7 $64,990",cat:"suv",cond:"used",seats:7,sticker:64990,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Hybrid V6",
  awd:"4WD available",mpg:21,mpgLab:"21",ins:14000,res:36000,rel:3.5,cln:3.0,leg2:39.2,leg3:33.7,cargo:11.5,
  url:"https://www.carvana.com/vehicle/4665017",lt:"View this listing"},
 {n:"Toyota Sequoia Platinum",y:"2023 \u00b7 33k mi \u00b7 $65,590",cat:"suv",cond:"used",seats:7,sticker:65590,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Hybrid V6",
  awd:"4WD available",mpg:21,mpgLab:"21",ins:14000,res:36500,rel:3.5,cln:3.0,leg2:39.2,leg3:33.7,cargo:11.5,
  url:"https://www.carvana.com/vehicle/4658098",lt:"View this listing"},
 {n:"Kia EV9 Light LR",y:"2024 \u00b7 29k mi \u00b7 +$1,390 shipping",cat:"suv",cond:"used",seats:6,sticker:36990,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was RBFCU 4.49%",
  awd:"RWD \u2014 AWD starts at Wind",kwh100:34.5,mpgLab:"88 MPGe",mpgBar:40,ship:1390,ev:true,charger:true,aw:"2024 World Car of the Year",awUrl:"https://www.kbb.com/car-news/the-kia-ev9-is-the-2024-world-car-of-the-year",ins:13500,res:15500,rel:1.5,cln:4.0,
  leg2:42.8,leg3:32.0,cargo:20.2,url:"https://www.carvana.com/vehicle/4814900",lt:"View this listing"},
 // Sep 2026 EV9 fire sale and a loaded used Land. 0% + $5,000 is the financed
 // path; $10,000 cash does not stack with it. Land is six seats with captains.
 {n:"Kia EV9 Light LR",y:"2026 \u00b7 0% + $5k \u00b7 $57,900",cat:"suv",cond:"new",seats:6,sticker:57900,cash:5000,apr:0,offer:"0% / 60 mo + $5,000 \u00b7 or $10,000 cash",
  awd:"RWD \u2014 AWD starts at Wind",kwh100:32.7,mpgLab:"97 MPGe",mpgBar:40,ev:true,charger:true,aw:"2024 World Car of the Year",awUrl:"https://www.kbb.com/car-news/the-kia-ev9-is-the-2024-world-car-of-the-year",ins:13500,res:21500,rel:1.5,cln:4.0,
  leg2:42.8,leg3:32.0,cargo:20.2,url:"https://www.kia.com/us/en/ev9",lt:"Build and find one"},
 {n:"Kia EV9 Land AWD",y:"2026 \u00b7 0% + $5k \u00b7 $68,900",cat:"suv",cond:"new",seats:6,sticker:68900,cash:5000,apr:0,offer:"0% / 60 mo + $5,000 \u00b7 or $10,000 cash",
  awd:"AWD standard",kwh100:35.6,mpgLab:"88 MPGe",mpgBar:40,ev:true,charger:true,aw:"2024 World Car of the Year",awUrl:"https://www.kbb.com/car-news/the-kia-ev9-is-the-2024-world-car-of-the-year",ins:14000,res:25500,rel:1.5,cln:4.0,
  leg2:42.8,leg3:32.0,cargo:20.2,url:"https://www.kia.com/us/en/ev9",lt:"Build and find one"},
 {n:"Kia EV9 Land AWD",y:"2026 \u00b7 7-seat bench \u00b7 $10k Kia cash \u00b7 $60,919",cat:"suv",cond:"new",seats:7,row2:"bench",sticker:60919,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was World Car Kia New Braunfels \u2014 Land 7-Passenger Package, bench 2nd row",
  awd:"AWD standard",kwh100:40,mpgLab:"84 MPGe",mpgBar:38,ev:true,charger:true,aw:"2024 World Car of the Year",awUrl:"https://www.kbb.com/car-news/the-kia-ev9-is-the-2024-world-car-of-the-year",ins:14000,res:27000,rel:1.5,cln:4.0,
  leg2:42.8,leg3:32.0,cargo:20.2,url:"https://www.worldcarkiaonline.com/auto/new-2026-kia-ev9-land-awd/125229621/",lt:"View this listing"},
 {n:"Kia EV9 Land AWD",y:"2024 \u00b7 15k mi \u00b7 $45,990",cat:"suv",cond:"used",seats:6,row2:"lounge",sticker:45990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was VIP 2nd row \u00b7 Carvana",
  awd:"AWD standard",kwh100:35.6,mpgLab:"88 MPGe",mpgBar:40,ev:true,charger:true,aw:"2024 World Car of the Year",awUrl:"https://www.kbb.com/car-news/the-kia-ev9-is-the-2024-world-car-of-the-year",ins:13500,res:20000,rel:1.5,cln:4.0,
  leg2:42.8,leg3:32.0,cargo:20.2,url:"https://www.carvana.com/vehicle/4709411",lt:"View this listing"},
 // Carvana, 16 Oct 2026. Seats and drivetrain read off each listing.
 {n:"Kia EV9 Land AWD",y:"2024 \u00b7 21k mi \u00b7 $42,590",cat:"suv",cond:"used",seats:6,row2:"captains",sticker:42590,ship:1990,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 captain's chairs, 280 mi range",
  awd:"AWD standard",kwh100:35.6,mpgLab:"88 MPGe",mpgBar:40,ev:true,charger:true,aw:"2024 World Car of the Year",awUrl:"https://www.kbb.com/car-news/the-kia-ev9-is-the-2024-world-car-of-the-year",ins:13500,res:19000,rel:1.5,cln:4.0,
  leg2:42.8,leg3:32.0,cargo:20.2,url:"https://www.carvana.com/vehicle/4678160",lt:"View this listing"},
 {n:"Kia EV9 Wind AWD",y:"2024 \u00b7 23k mi \u00b7 7 seats \u00b7 $40,590",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:40590,ship:190,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 7-passenger bench, $190 shipping",
  awd:"AWD standard",kwh100:35.6,mpgLab:"88 MPGe",mpgBar:40,ev:true,charger:true,aw:"2024 World Car of the Year",awUrl:"https://www.kbb.com/car-news/the-kia-ev9-is-the-2024-world-car-of-the-year",ins:13500,res:18000,rel:1.5,cln:4.0,
  leg2:42.8,leg3:32.0,cargo:20.2,url:"https://www.carvana.com/vehicle/4791948",lt:"View this listing"},
 {n:"Ford Expedition Limited",y:"2017 \u00b7 70k mi \u00b7 old body style",cat:"suv",cond:"used",seats:7,sticker:24990,ship:990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was RBFCU \u2014 check age limit",
  awd:"4WD available",mpg:17,mpgLab:"17",ins:9500,res:9000,rel:2.5,cln:3.0,leg2:39.1,leg3:37.7,cargo:18.6,
  url:"https://www.carvana.com/vehicle/4629379",lt:"View this listing"},
 {n:"Chevy Tahoe LS",y:"2023 \u00b7 64k mi \u00b7 check 2nd row",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:39590,ship:1890,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was LS ships with a bench",
  awd:"4WD available",mpg:17,mpgLab:"17",ins:12500,res:18000,rel:3.0,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  url:"https://www.carvana.com/vehicle/4434231",lt:"View this listing"},
 // GM full-size SUVs. The body-on-frame trio the list was missing: Tahoe, its
 // long-wheelbase Suburban twin, and the GMC Yukon / Yukon XL versions of both.
 // Used picks are all under four years old and under 70k miles, on trims where
 // the second row is captain's chairs rather than the base bench.
 // 4 Dec 2026: every used estimate in this section except the Tahoe Duramax
 // was replaced by a real Carvana car found with Carvana's own "2nd Row
 // Captain's Chairs" filter, each opened for trim, drivetrain and miles. Some
 // are 2WD; the card says so. Resale is the old estimate scaled to the price.
 {n:"Chevy Tahoe Premier",y:"2023 \u00b7 77k mi \u00b7 2WD \u00b7 $44,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:44590,ship:690,cash:0,apr:.0449,offer:"Carvana \u2014 captains, $690 shipping",
  awd:"2WD on this car \u2014 4WD was optional",mpg:17,mpgLab:"17",ins:12500,res:20200,rel:3.0,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  vin:"1GNSCSKD5PR221487", url:"https://www.carvana.com/vehicle/4861210",lt:"Browse listings"},
 {n:"Chevy Tahoe LT Duramax",y:"2023 \u00b7 ~66k mi \u00b7 3.0L diesel",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:46990,ship:1290,cash:0,apr:.0449,offer:"Diesel, 22 mpg",
  awd:"4WD standard on this build",mpg:22,mpgLab:"22",diesel:true,ins:12500,res:21500,rel:3.0,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  url:"https://www.carvana.com/cars/chevrolet-tahoe",lt:"Browse listings"},
 {n:"Chevy Tahoe Premier",y:"2025 \u00b7 48k mi \u00b7 2WD \u00b7 $52,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:52990,cash:0,apr:.0449,offer:"Carvana \u2014 captains, free shipping",
  awd:"2WD on this car \u2014 4WD was optional",mpg:17,mpgLab:"17",ins:13000,res:26000,rel:3.0,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  vin:"1GNS5SRD8SR325643", url:"https://www.carvana.com/vehicle/4908765",lt:"Browse listings"},
 {n:"Chevy Suburban Premier 4WD",y:"2023 \u00b7 68k mi \u00b7 $41,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:41990,ship:990,cash:0,apr:.0449,offer:"Carvana \u2014 captains, most cargo on this page",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",ins:12500,res:19000,rel:3.0,cln:3.0,leg2:42.0,leg3:36.7,cargo:41.5,
  vin:"1GNSKFKD8PR442706", url:"https://www.carvana.com/vehicle/4904877",lt:"Browse listings"},
 {n:"Chevy Suburban Premier 4WD",y:"2025 \u00b7 46k mi \u00b7 $56,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:56990,cash:0,apr:.0449,offer:"Purchase in progress on Carvana 9 Dec 2026 (someone else is buying it) \u2014 Carvana \u2014 captains, free shipping",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",ins:13000,res:27500,rel:3.0,cln:3.0,leg2:42.0,leg3:36.7,cargo:41.5,
  vin:"1GNS6FRD6SR330764", url:"https://www.carvana.com/vehicle/4909004",lt:"Browse listings"},
 {n:"Chevy Suburban Z71",y:"2021 \u00b7 82k mi \u00b7 $44,590",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:44590,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was Check for buckets \u00b7 Carvana",
  awd:"4WD standard on Z71",mpg:16,mpgLab:"16",ins:12000,res:14000,rel:3.0,cln:3.0,leg2:42.0,leg3:36.7,cargo:41.5,
  url:"https://www.carvana.com/vehicle/4684382",lt:"View this listing"},
 {n:"GMC Yukon SLT",y:"2023 \u00b7 78k mi \u00b7 2WD \u00b7 $42,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:42590,cash:0,apr:.0449,offer:"Carvana \u2014 captains, free shipping",
  awd:"RWD on this car \u2014 4WD was optional",mpg:17,mpgLab:"17",ins:12500,res:19500,rel:3.0,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  vin:"1GKS1BKD8PR166956", url:"https://www.carvana.com/vehicle/4892166",lt:"Browse listings"},
 {n:"GMC Yukon XL Denali 4WD",y:"2023 \u00b7 57k mi \u00b7 6.2L V8 \u00b7 $50,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:50990,ship:290,cash:0,apr:.0449,offer:"Carvana \u2014 captains, Suburban in a GMC suit",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",ins:12500,res:23000,rel:3.0,cln:3.0,leg2:42.0,leg3:36.7,cargo:41.5,
  vin:"1GKS2JKL8PR206130", url:"https://www.carvana.com/vehicle/4757975",lt:"Browse listings"},
 {n:"GMC Yukon Denali 4WD",y:"2022 \u00b7 49k mi \u00b7 6.2L V8 \u00b7 $50,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:50990,cash:0,apr:.0449,offer:"Carvana \u2014 captains, free shipping",
  awd:"4WD standard on this build",mpg:16,mpgLab:"16",ins:13500,res:23500,rel:2.5,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  vin:"1GKS2DKL2NR362257", url:"https://www.carvana.com/vehicle/4614918",lt:"Browse listings"},
 // A real Facebook Marketplace car. Priced, rated and fuelled as it actually
 // sits: 6.2L L87 under recall 25V274,
 // 87k miles on the clock, and a 6" lift on 35s that costs mpg and resale
 // rather than adding either. See the note "The lifted AT4" for the working.
 {n:"GMC Yukon AT4 4WD",y:"2022 \u00b7 87k mi \u00b7 6\" lift on 35s \u00b7 $51,500",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:51500,cash:0,apr:.0449,offer:"Private seller \u00b7 check for buckets",
  awd:"4WD standard on AT4",mpg:14,mpgLab:"14",ins:13500,res:15000,rel:2.5,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/1037812272478124/",lt:"View this listing"},
 {n:"Chevy Tahoe LT 4WD",y:"2026 \u00b7 4WD, buckets optional \u00b7 $70,955",cat:"suv",cond:"new",seats:7,row2:"ask",sticker:70955,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Capitol Chevrolet, Austin \u2014 lists $67,955 only with ~$3,000 of military / first-responder cash",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",ins:13500,res:39000,rel:3.0,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  url:"https://www.cars.com/vehicledetail/046017ee-1181-4204-829d-28fe5e44aa15/",lt:"View this listing"},
 {n:"Chevy Tahoe Z71",y:"2026 \u00b7 4WD std \u00b7 $74,222",cat:"suv",cond:"new",seats:7,row2:"ask",sticker:74222,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Group 1 Chevrolet NW, San Antonio \u2014 $4,588 under sticker",
  awd:"4WD standard",mpg:17,mpgLab:"17",ins:13500,res:41500,rel:3.0,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  url:"https://www.cars.com/vehicledetail/2f76dc20-fed4-4b2f-a825-21c24cb7e7db/",lt:"View this listing"},
 {n:"Chevy Suburban LT 4WD",y:"2026 \u00b7 4WD, 41.5 cu ft \u00b7 $75,495",cat:"suv",cond:"new",seats:7,row2:"ask",sticker:75495,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Capitol Chevrolet, Austin \u2014 lists $72,495 only with ~$3,000 of military / first-responder cash",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",ins:13500,res:40500,rel:3.0,cln:3.0,leg2:42.0,leg3:36.7,cargo:41.5,
  url:"https://www.cars.com/vehicledetail/f11cdf97-6e25-4081-afc1-fc5d5db393af/",lt:"View this listing"},
 {n:"GMC Yukon Elevation 4WD",y:"2027 \u00b7 4WD, buckets optional \u00b7 $77,300",cat:"suv",cond:"new",seats:7,row2:"ask",sticker:77300,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was South San Antonio Buick GMC \u2014 $225 over sticker",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",ins:14000,res:43000,rel:3.0,cln:3.0,leg2:42.0,leg3:34.9,cargo:25.5,
  url:"https://www.cars.com/vehicledetail/b75a4e04-83a5-4d8f-abce-f58be372bfaf/",lt:"View this listing"},
 {n:"GMC Yukon XL Elevation 4WD",y:"2026 \u00b7 4WD, longest body \u00b7 $74,265",cat:"suv",cond:"new",seats:7,row2:"ask",sticker:74265,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Ancira Buick GMC, Boerne",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",ins:14000,res:44500,rel:3.0,cln:3.0,leg2:42.0,leg3:36.7,cargo:41.5,
  url:"https://www.cars.com/vehicledetail/1ea1cb33-972b-4e80-b830-7eccce068255/",lt:"View this listing"},
 {n:"Rivian R1S Adventure",y:"2023 \u00b7 64k mi \u00b7 $57,990",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:57990,ship:1890,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Quad-motor \u2014 bench 2nd row, like every R1S before 2027",
  awd:"AWD standard",kwh100:49,mpgLab:"69 MPGe",mpgBar:34,ev:true,charger:true,ins:16000,res:16000,rel:2.0,cln:4.0,
  leg2:37.6,leg3:32.8,cargo:17.7,url:"https://www.carvana.com/vehicle/4549163",lt:"View this listing"},
 // San Marcos Toyota, 16 Oct 2026: $64,998 + $225 doc. Seven seats: the
 // 2027 R1S is the first that can have second-row captain's chairs.
 {n:"Rivian R1S Adventure",y:"2024 \u00b7 34k mi \u00b7 one owner \u00b7 $65,223",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:65223,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was San Marcos Toyota, 10 mi \u2014 Quad-Motor, Large pack, Glacier White",
  awd:"AWD standard",kwh100:49,mpgLab:"69 MPGe",mpgBar:34,ev:true,charger:true,ins:16000,res:19500,rel:2.0,cln:4.0,
  leg2:37.6,leg3:32.8,cargo:17.7,url:"https://www.sanmarcostoyota.com/auto/used-2024-rivian-r1s-adventure-quad-motor-large-pack/126367338/",lt:"View this listing"},
 {n:"Rivian R1S Dual Standard",y:"2024 \u00b7 33k mi \u00b7 $62,590",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:62590,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was Longer range",
  awd:"AWD standard",kwh100:49,mpgLab:"69 MPGe",mpgBar:34,ev:true,charger:true,ins:16000,res:18000,rel:2.0,cln:4.0,
  leg2:37.6,leg3:32.8,cargo:17.7,url:"https://www.carvana.com/vehicle/4460885",lt:"View this listing"},
 {n:"Tesla Model X 100D",y:"2017 \u00b7 47k mi \u00b7 $31,590",cat:"suv",cond:"used",seats:6,sticker:31590,cash:0,apr:.0449,offer:"SOLD 9 Sep 2026 \u2014 was RBFCU \u2014 check age limit",
  awd:"AWD standard",kwh100:34,mpgLab:"100 MPGe",mpgBar:40,ev:true,charger:true,ins:14000,res:6000,rel:2.5,cln:4.0,
  leg2:38.5,leg3:32.2,cargo:15.0,url:"https://www.carvana.com/vehicle/4672369",lt:"View this listing"},
 {n:"Tesla Model X Long Range",y:"2020 \u00b7 56k mi \u00b7 $38,990",cat:"suv",cond:"used",seats:6,sticker:38990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was Falcon doors",
  awd:"AWD standard",kwh100:34,mpgLab:"100 MPGe",mpgBar:40,ev:true,charger:true,ins:15000,res:9000,rel:2.5,cln:4.0,
  leg2:38.5,leg3:32.2,cargo:15.0,url:"https://www.carvana.com/vehicle/4662079",lt:"View this listing"},
 {n:"Defender 130 SE",y:"2023 \u00b7 28k mi \u00b7 bench 2nd row",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:52713,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was San Antonio, 38 mi \u2014 no captain’s chairs",
  awd:"4WD standard",mpg:17,mpgLab:"17",ins:16000,res:20000,rel:1.5,cln:3.0,
  leg2:39.1,leg3:32.0,cargo:15.7,url:"https://www.cars.com/vehicledetail/98adb02f-e784-4474-909b-c4f388ec8aa5/",lt:"View this listing"},
 {n:"Jeep Wagoneer Series II",y:"2024 \u00b7 76k mi \u00b7 $31,590",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:31590,cash:0,apr:.0449,offer:"SOLD 9 Sep 2026 \u2014 was RBFCU 4.49%",
  awd:"4WD available",mpg:20,mpgLab:"20",ins:13000,res:12000,rel:2.0,cln:2.5,leg2:42.7,leg3:36.6,cargo:27.4,
  url:"https://www.carvana.com/vehicle/4676383",lt:"View this listing"},
// Minivans the list was missing. The gas Pacifica is the only minivan besides
// the Sienna you can get with all-wheel drive; the Voyager is the same van on a
// cheaper trim; the Grand Caravan is the floor of the whole segment.
 {n:"Pacifica Touring L AWD",y:"2023 \u00b7 ~55k mi \u00b7 petrol, not hybrid",cat:"van",cond:"used",seats:7,sticker:29590,ship:1290,cash:0,apr:.0449,offer:"The other AWD minivan",
  awd:"AWD standard on this build",mpg:20,mpgLab:"20",ins:11000,res:12500,rel:2.0,cln:4.0,leg2:39.0,leg3:36.5,cargo:32.3,
  url:"https://www.carvana.com/cars/chrysler-pacifica",lt:"Browse listings"},
 // The refreshed 2027 Pacifica (petrol V6 only; the plug-in hybrid is gone) is on
 // lots now. Two real cars replace the 2026 build card, 16 Oct 2026, cars.com.
 // Both prices include Chrysler's $3,000 bonus cash and the $225 doc fee.
 // Neither listing states the 2nd row; Limited is normally Stow 'n Go captains.
 {n:"Pacifica Select",y:"2027 \u00b7 refreshed \u00b7 FWD \u00b7 $42,530",cat:"van",cond:"new",seats:7,row2:"ask",sticker:42530,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was San Marcos Chrysler, 16 mi \u2014 7 or 8 seats not listed, ask",
  awd:"FWD on this car \u2014 AWD +$2,995",mpg:22,mpgLab:"22",ins:11500,res:19500,rel:2.0,cln:4.0,leg2:39.0,leg3:36.5,cargo:32.3,
  url:"https://www.cars.com/vehicledetail/cab83af7-6064-4b75-b8df-ab08208a1788/",lt:"View this listing"},
 {n:"Pacifica Limited",y:"2027 \u00b7 refreshed \u00b7 FWD \u00b7 $46,660",cat:"van",cond:"new",seats:7,sticker:46660,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was San Pedro CDJR, San Antonio \u2014 Stow 'n Go captains (confirm)",
  awd:"FWD on this car \u2014 AWD +$2,995",mpg:22,mpgLab:"22",ins:12000,res:21500,rel:2.0,cln:4.0,leg2:39.0,leg3:36.5,cargo:32.3,
  url:"https://www.cars.com/vehicledetail/a39f7cd7-9c51-4e24-939b-30a083977f0e/",lt:"View this listing"},
 {n:"Chrysler Voyager LX",y:"2023 \u00b7 ~62k mi \u00b7 market estimate",cat:"van",cond:"used",seats:7,row2:"ask",sticker:23990,ship:1290,cash:0,apr:.0449,offer:"Cheapest new-ish van",
  awd:"No AWD on this trim",mpg:22,mpgLab:"22",ins:10500,res:9500,rel:2.0,cln:3.5,leg2:39.0,leg3:36.5,cargo:32.3,
  url:"https://www.carvana.com/cars/chrysler-voyager",lt:"Browse listings"},
 {n:"Dodge Grand Caravan SXT",y:"2019 \u00b7 ~92k mi \u00b7 Stow 'n Go buckets",cat:"van",cond:"used",seats:7,sticker:16590,ship:1290,cash:0,apr:.0449,offer:"The cheapest way in",
  awd:"No AWD offered",mpg:20,mpgLab:"20",ins:8500,res:5000,rel:2.0,cln:3.5,leg2:36.5,leg3:32.7,cargo:33.0,
  url:"https://www.carvana.com/cars/dodge-grand-caravan",lt:"Browse listings"},
 {n:"VW ID. Buzz Pro S Plus",y:"2025 \u00b7 ~26k mi \u00b7 6 seats, AWD",cat:"van",cond:"used",seats:6,sticker:52590,cash:0,apr:.0449,offer:"Biggest third row here",
  awd:"AWD standard on this build",mpgLab:"80 MPGe",kwh100:43,mpgBar:36,ev:true,charger:true,ins:13500,res:22000,rel:2.5,cln:4.0,leg2:39.9,leg3:42.4,cargo:18.6,
  url:"https://www.carvana.com/cars/volkswagen-id-buzz",lt:"Browse listings"},
 {n:"VW ID. Buzz Pro S Plus",y:"2026 \u00b7 6 seats, AWD \u00b7 $67,995",cat:"van",cond:"new",seats:6,sticker:67995,cash:0,apr:.0449,offer:"Biggest third row here",
  awd:"AWD standard on this build",mpgLab:"80 MPGe",kwh100:43,mpgBar:36,ev:true,charger:true,ins:14000,res:33000,rel:2.5,cln:4.0,leg2:39.9,leg3:42.4,cargo:18.6,
  url:"https://www.vw.com/en/models/id-buzz.html",lt:"Build and find one"},
// Mainstream three-row SUVs. Every nameplate sold near you with second-row
// captain's chairs available, whether or not it ends up competitive.
 {n:"Chevy Traverse LT AWD",y:"2024 \u00b7 ~48k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,sticker:34590,ship:1290,cash:0,apr:.0449,offer:"Buckets standard above LS",
  awd:"AWD available",mpg:21,mpgLab:"21",ins:11500,res:15500,rel:3.0,cln:3.5,leg2:38.4,leg3:33.5,cargo:22.9,
  url:"https://www.carvana.com/cars/chevrolet-traverse",lt:"Browse listings"},
 {n:"Chevy Traverse RS AWD",y:"2027 \u00b7 AWD \u00b7 $64,808",cat:"suv",cond:"new",seats:7,sticker:64808,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Seguin Chevrolet, 10 mi \u2014 the only RS AWD near you; every other RS is FWD",
  awd:"AWD standard on this build",mpg:21,mpgLab:"21",ins:12500,res:26000,rel:3.0,cln:3.5,leg2:38.4,leg3:33.5,cargo:22.9,
  url:"https://www.cars.com/vehicledetail/3874d5fe-6333-4213-8e3e-2bd9da7b5ee5/",lt:"View this listing"},
 {n:"Chevy Traverse LT",y:"2021 \u00b7 ~78k mi \u00b7 old body style",cat:"suv",cond:"used",seats:7,sticker:24590,ship:1290,cash:0,apr:.0449,offer:"RBFCU \u2014 check age limit",
  awd:"AWD if optioned",mpg:21,mpgLab:"21",ins:10500,res:9000,rel:2.5,cln:3.5,leg2:38.4,leg3:33.5,cargo:23.0,
  url:"https://www.carvana.com/cars/chevrolet-traverse",lt:"Browse listings"},
 {n:"GMC Acadia AT4 AWD",y:"2024 \u00b7 ~44k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,sticker:40590,ship:1290,cash:0,apr:.0449,offer:"Bigger since the 2024 redesign",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:11500,res:18500,rel:3.0,cln:3.5,leg2:41.5,leg3:32.1,cargo:23.0,
  url:"https://www.carvana.com/cars/gmc-acadia",lt:"Browse listings"},
 {n:"Buick Enclave Avenir AWD",y:"2024 \u00b7 ~39k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,sticker:44590,cash:0,apr:.0449,offer:"Quietest of the GM three",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:12000,res:20000,rel:3.0,cln:3.5,leg2:41.5,leg3:32.1,cargo:22.9,
  url:"https://www.carvana.com/cars/buick-enclave",lt:"Browse listings"},
 {n:"VW Atlas SEL 4Motion",y:"2024 \u00b7 ~45k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,sticker:33590,ship:1290,cash:0,apr:.0449,offer:"Roomy third row for the money",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:11500,res:14000,rel:2.5,cln:3.5,leg2:37.6,leg3:33.7,cargo:20.6,
  url:"https://www.carvana.com/cars/volkswagen-atlas",lt:"Browse listings"},
 // The all-new second-generation 2027 Atlas replaces the 2026 build card. Group 1
 // VW Alamo Heights, VIN 1V2H53DH2VC506035, 16 Oct 2026, $225 doc included.
 // A 2nd-row bench is standard (7 seats); captains are a $695 option (6 seats).
 // Room figures are the previous generation's until VW publishes the new ones;
 // the 25 mpg is the dealer's 22 / 29, not an EPA sticker.
 {n:"VW Atlas SE w/Technology",y:"2027 \u00b7 all-new \u00b7 FWD \u00b7 $44,665",cat:"suv",cond:"new",seats:7,row2:"ask",sticker:44665,cash:0,apr:.0449,offer:"Group 1 VW Alamo Heights \u2014 bench or $695 captains, ask",
  awd:"FWD on this car \u2014 4Motion AWD available",mpg:25,mpgLab:"25",ins:12000,res:22000,rel:2.5,cln:3.5,leg2:37.6,leg3:33.7,cargo:20.6,
  vin:"1V2H53DH2VC506035", url:"https://www.cars.com/vehicledetail/8184ebd3-fb44-4c95-9f9b-74313fd905c1/",lt:"View this listing"},
 {n:"Ford Explorer ST-Line AWD",y:"2023 \u00b7 ~58k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:31590,ship:1290,cash:0,apr:.0449,offer:"Buckets optional, check it",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:11500,res:13500,rel:2.5,cln:3.5,leg2:39.0,leg3:32.2,cargo:18.2,
  url:"https://www.carvana.com/cars/ford-explorer",lt:"Browse listings"},
 // Group 1 Ford of South Austin, found in the 4 Dec 2026 corridor sweep
 // (cars.com, 40 mi). Ford's window sticker for this VIN reads "EXPLORER
 // ST-LINE 4WD" and "2ND ROW CAPTAIN'S CHAIRS", so six seats. 40,658 mi.
 // $36,196 all-in: $35,971 + $225 doc fee.
 {n:"Ford Explorer ST-Line 4WD",y:"2025 \u00b7 41k mi \u00b7 captains on the sticker \u00b7 $36,196",cat:"suv",cond:"used",seats:6,row2:"captains",sticker:36196,cash:0,apr:.0449,offer:"Group 1 Ford of South Austin \u2014 all-in price on the listing",
  awd:"4WD on this car",mpg:22,mpgLab:"22",ins:11500,res:17500,rel:2.5,cln:3.5,leg2:39.0,leg3:32.2,cargo:18.2,
  vin:"1FMUK8KHXSGB86701", url:"https://www.cars.com/vehicledetail/6be3dc48-e811-4428-9540-1a6ed6b7a15f/",lt:"View this listing"},
 {n:"Ford Explorer Platinum AWD",y:"2026 \u00b7 4WD \u00b7 captains \u00b7 $50,775",cat:"suv",cond:"new",seats:7,sticker:50775,row2:"captains",cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Northside Ford, San Antonio \u2014 includes $4,000 Ford retail cash",
  awd:"AWD standard on this build",mpg:23,mpgLab:"23",ins:12500,res:26000,rel:2.5,cln:3.5,leg2:39.0,leg3:32.2,cargo:18.2,
  url:"https://www.cars.com/vehicledetail/a70aee5c-7e9f-42d4-afcc-0c9b1a5f0333/",lt:"View this listing"},
 {n:"Expedition MAX Limited 4WD",y:"2024 \u00b7 54k mi \u00b7 long wheelbase \u00b7 $46,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:46990,cash:0,apr:.0449,offer:"Carvana \u2014 captains, 36 cu ft behind row three; sunroof in Carvana\u2019s photos (checked 9 Dec 2026); Carvana\u2019s photos also show a visible front-bumper repair, chips and a worn front passenger seat",
  awd:"4WD standard on this build",mpg:18,mpgLab:"18",ins:13000,res:21500,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:36.0,roof:"dual",
  vin:"1FMJK2A83REA65452", url:"https://www.carvana.com/vehicle/4891384",lt:"Browse listings"},
 {n:"Expedition MAX XLT",y:"2020 \u00b7 80k mi \u00b7 $32,990",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:32990,cash:0,apr:.0449,offer:"SOLD 16 Oct 2026 \u2014 was $9,200 factory options \u00b7 check buckets",
  awd:"4WD if optioned",mpg:18,mpgLab:"18",ins:11000,res:11000,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:36.0,
  url:"https://www.carvana.com/vehicle/4714436",lt:"View this listing"},
 // Bluebonnet Ford, New Braunfels, added 4 Dec 2026 at Cody's request. VIN
 // 1FMJU1H81REA15241, silver, 51,421 mi, Ford Blue Certified. Posted price
 // $40,777 is the all-in figure: $39,995 sale + $225 doc + $58 inventory tax +
 // a $499 "Bluebonnet Care Package" (ask to drop it). Dealer comments confirm
 // power-folding second-row captain's chairs. Rear-wheel drive, not 4x4. Room
 // figures are the regular-wheelbase 2018-24 Expedition's; 19 mpg is EPA
 // combined for the 4x2 (17 / 23 on the listing).
 {n:"Ford Expedition XLT",y:"2024 · 51k mi · captains · RWD · $40,777",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:40777,cash:0,apr:.0449,offer:"Bluebonnet Ford, New Braunfels — Blue Certified; price includes a $499 add-on",
  awd:"RWD on this car — 4x4 was optional",mpg:19,mpgLab:"19",ins:12000,res:17500,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:20.9,
  url:"https://www.bbmotors.com/used-New+Braunfels-2024-Ford-Expedition-XLT-1FMJU1H81REA15241?store=105797",lt:"View this listing"},
 // Sent by Chelsea, 4 Dec 2026. Branded title: the car was totaled; the listing
 // does not say why (AutoSavvy sells hail, water and theft recoveries). Resale
 // is the clean XLT's at 11k miles (~$20k) cut by a third for the brand, and
 // reliability is a notch under a clean one for the unknown repair. Seating is
 // from the photos (two second-row chairs, a three-seat third row); Ford's
 // window sticker is not released for this VIN.
 {n:"Ford Expedition XLT (branded title)",y:"2024 \u00b7 11k mi \u00b7 totaled, branded title \u00b7 captains \u00b7 RWD \u00b7 $40,500",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:40500,cash:0,apr:.0449,offer:"AutoSavvy, San Antonio \u2014 no-haggle; BRANDED TITLE: ask what happened and for the repair records, get it inspected, check that your insurer will give full coverage and Ford's warranty status",
  awd:"RWD on this car \u2014 4x4 was optional",mpg:19,mpgLab:"19",ins:12000,res:13000,rel:2.0,cln:3.0,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1H86REB08000", url:"https://www.autosavvy.com/inventory/1fmju1h86reb08000/",lt:"View this listing"},
 // Bluebonnet Ford, New Braunfels, added 4 Dec 2026 at Cody's request. VIN
 // 1FMJU1K85REA69621, Oxford White, 50,019 mi (corrected the same day: 14,448
 // was the page's "below market average" figure, not the odometer). Ford's window sticker: LIMITED
 // 4X2, 7-PASSENGER, 2ND ROW CAPTAIN CHAIR SEATS, $70,305 MSRP. $42,780
 // posted: $41,995 + $225 doc + $61 inventory tax + $499 Bluebonnet Care Package.
 {n:"Ford Expedition Limited",y:"2024 · 50k mi · captains · RWD · $42,680",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:42680,cash:0,apr:.0449,offer:"Bluebonnet Ford, New Braunfels — price includes the $499 Bluebonnet Care Package",
  awd:"RWD on this car — 4x4 was optional",mpg:19,mpgLab:"19",ins:12500,res:18500,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:20.9,roof:"no",
  vin:"1FMJU1K85REA69621", url:"https://www.bbmotors.com/used-New+Braunfels-2024-Ford-Expedition-Limited-1FMJU1K85REA69621",lt:"View this listing"},
 // Ancira Winton Chevrolet, San Antonio, added 4 Dec 2026 at Cody's request.
 // VIN 1FMJU1RG2PEA53953, white, 44,602 mi, CARFAX one-owner, dealer-certified
 // (3 mo / 3,000 mi). $48,226 all-in: $47,991 + $225 doc + $10 deputy fee.
 // Timberline is the off-road trim: 10.6" clearance, skid plates, all-terrain
 // tyres, 440 hp high-output EcoBoost, 17 mpg. The dealer's spec sheet says 8
 // passengers and nothing on the page mentions captain's chairs, so the second
 // row is unconfirmed: ask, or check the interior photos.
 {n:"Ford Expedition Timberline 4WD",y:"2023 \u00b7 45k mi \u00b7 off-road trim \u00b7 $48,226",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:48226,cash:0,apr:.0449,offer:"Ancira Winton Chevrolet, San Antonio \u2014 dealer lists 8 seats; ask about captain's chairs",
  awd:"4WD standard",mpg:17,mpgLab:"17",ins:12500,res:21000,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:20.9,
  url:"https://www.ancirachev.com/inventory/used-2023-ford-expedition-timberline-na-suv-1fmju1rg2pea53953/",lt:"View this listing"},
 // Leif Johnson Ford of Buda, found in the 4 Dec 2026 corridor sweep (cars.com,
 // 31 mi). Ford's own window sticker for this VIN reads "TIMBERLINE 4X4,
 // 7-PASSENGER, 2ND ROW CAPTAIN CHAIR SEATS", so the seating is confirmed,
 // unlike the Ancira car above. 66,279 mi, Forged Green. $47,000 is the
 // listed price; the dealer's doc fee is not shown, so ask for the out-the-door.
 {n:"Ford Expedition Timberline 4WD",y:"2023 \u00b7 66k mi \u00b7 captains on the sticker \u00b7 $47,000",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:47000,cash:0,apr:.0449,offer:"Leif Johnson Ford of Buda \u2014 listed price, ask about the doc fee",
  awd:"4WD standard",mpg:17,mpgLab:"17",ins:12500,res:19500,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1RG5PEA10580", url:"https://www.cars.com/vehicledetail/1bb32df9-99ae-433b-b7c1-a640997627a6/",lt:"View this listing"},
 {n:"Expedition MAX Active 4WD",y:"2026 \u00b7 redesigned \u00b7 $71,945",cat:"suv",cond:"new",seats:7,sticker:71945,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Ford of Boerne \u2014 37.4 cu ft, 36.5in third row",
  awd:"4WD standard on this build",mpg:18,mpgLab:"18",ins:13500,res:41000,rel:3.0,cln:3.0,leg2:41.5,leg3:36.5,cargo:37.4,
  url:"https://www.cars.com/vehicledetail/f73e5dc5-4943-4a7d-9c4f-8ccb820665c0/",lt:"View this listing"},
 {n:"Grand Cherokee L Limited",y:"2023 \u00b7 ~57k mi \u00b7 4x4",cat:"suv",cond:"used",seats:7,sticker:33590,ship:1290,cash:0,apr:.0449,offer:"Small third row",
  awd:"4WD standard on this build",mpg:21,mpgLab:"21",ins:11500,res:14000,rel:2.0,cln:3.0,leg2:38.5,leg3:30.3,cargo:17.2,
  url:"https://www.carvana.com/cars/jeep-grand-cherokee-l",lt:"Browse listings"},
 {n:"Dodge Durango R/T AWD",y:"2023 \u00b7 ~52k mi \u00b7 5.7 V8",cat:"suv",cond:"used",seats:7,sticker:38590,ship:1290,cash:0,apr:.0449,offer:"Tows 8,700 lb",
  awd:"AWD standard on this build",mpg:17,mpgLab:"17",ins:12500,res:16500,rel:2.5,cln:3.0,leg2:38.6,leg3:33.5,cargo:17.2,
  url:"https://www.carvana.com/cars/dodge-durango",lt:"Browse listings"},
 {n:"Mazda CX-9 Signature AWD",y:"2022 \u00b7 ~63k mi \u00b7 last of the CX-9s",cat:"suv",cond:"used",seats:7,sticker:28590,ship:1290,cash:0,apr:.0449,offer:"Nicest cabin under $30k",
  awd:"AWD standard on this build",mpg:23,mpgLab:"23",ins:11000,res:12000,rel:3.5,cln:3.5,leg2:39.4,leg3:29.7,cargo:14.4,
  url:"https://www.carvana.com/cars/mazda-cx-9",lt:"Browse listings"},
 {n:"CX-90 Turbo Premium AWD",y:"2024 \u00b7 ~41k mi \u00b7 petrol, not plug-in",cat:"suv",cond:"used",seats:7,sticker:38590,cash:0,apr:.0449,offer:"25 mpg without the plug",
  awd:"AWD standard on this build",mpg:25,mpgLab:"25",ins:12000,res:17500,rel:3.0,cln:3.5,leg2:39.4,leg3:30.4,cargo:14.9,
  url:"https://www.carvana.com/cars/mazda-cx-90",lt:"Browse listings"},
 {n:"Nissan Armada SL 4WD",y:"2023 \u00b7 ~59k mi \u00b7 old body style",cat:"suv",cond:"used",seats:7,sticker:41590,cash:0,apr:.0449,offer:"Thirstiest thing here",
  awd:"4WD standard on this build",mpg:15,mpgLab:"15",ins:12500,res:17000,rel:2.5,cln:3.0,leg2:41.0,leg3:28.4,cargo:16.5,
  url:"https://www.carvana.com/cars/nissan-armada",lt:"Browse listings"},
 // The redesigned Armada. Nissan added nearly five inches to the third row and
 // four cubic feet behind it, and the PRO-4X took SUV of Texas two years running.
 {n:"Nissan Armada SV 4x2",y:"2026 \u00b7 2.9% / 72 mo \u00b7 $57,574",cat:"suv",cond:"new",seats:7,row2:"ask",sticker:57574,cash:0,apr:.029,offer:"SOLD 4 Dec 2026 \u2014 was Ancira Nissan, San Antonio \u2014 lists $54,074, which may include $3,500 cash that excludes 2.9%",
  awd:"RWD on this build \u2014 4x4 extra",mpg:18,mpgLab:"18",aw:"2026 SUV of Texas, Texas Auto Writers",awUrl:"https://usa.nissannews.com/en-US/releases/nissan-armada-pro-4x-named-2026-suv-of-texas",ins:13000,res:26500,rel:2.5,cln:3.0,leg2:39.2,leg3:32.9,cargo:20.4,
  url:"https://www.cars.com/vehicledetail/71f861d7-6254-4f5d-b144-506f1e78a474/",lt:"View this listing"},
 {n:"Nissan Armada PRO-4X",y:"2026 \u00b7 4WD std \u00b7 2.9% \u00b7 $73,195",cat:"suv",cond:"new",seats:7,row2:"bench",sticker:73195,cash:0,apr:.029,offer:"SOLD 4 Dec 2026 \u2014 was Nissan of Boerne \u2014 split bench; lists $69,695 with $3,500 cash, which excludes 2.9%",
  awd:"4WD standard",mpg:17,mpgLab:"17",aw:"2026 SUV of Texas, Texas Auto Writers",awUrl:"https://usa.nissannews.com/en-US/releases/nissan-armada-pro-4x-named-2026-suv-of-texas",ins:13500,res:34500,rel:2.5,cln:3.0,leg2:39.2,leg3:32.9,cargo:20.4,
  url:"https://www.cars.com/vehicledetail/7a7ef3d8-d200-4741-962d-70a32df3121e/",lt:"View this listing"},
 {n:"Nissan Armada SL 4x4",y:"2026 \u00b7 4WD \u00b7 $59,435",cat:"suv",cond:"new",seats:7,sticker:59435,cash:0,apr:.0449,aprByTerm:{36:.009},offer:"Nissan 0.9% / 36 mo through 4 Jan 2027 (U.S. News, 8 Dec), else RBFCU \u2014 Nissan of Boerne \u2014 $59,635 all-in on 4 Dec 2026 (the old 2.9% / 72 ended 2 Nov)",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",aw:"2026 SUV of Texas, Texas Auto Writers",awUrl:"https://usa.nissannews.com/en-US/releases/nissan-armada-pro-4x-named-2026-suv-of-texas",ins:13500,res:31000,rel:2.5,cln:3.0,leg2:39.2,leg3:32.9,cargo:20.4,
  vin:"JN8AY3BB8T9144929", url:"https://www.cars.com/vehicledetail/eea841f1-2b7c-4aa8-ac32-57603ec42368/",lt:"View this listing"},
 {n:"Nissan Armada SL 4x4",y:"2025 \u00b7 ~31k mi \u00b7 redesigned body",cat:"suv",cond:"used",seats:7,sticker:52590,cash:0,apr:.0449,offer:"The redesign, used",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",aw:"2026 SUV of Texas, Texas Auto Writers",awUrl:"https://usa.nissannews.com/en-US/releases/nissan-armada-pro-4x-named-2026-suv-of-texas",ins:13000,res:21000,rel:2.5,cln:3.0,leg2:39.2,leg3:32.9,cargo:20.4,
  url:"https://www.carvana.com/cars/nissan-armada",lt:"Browse listings"},
 {n:"Nissan Pathfinder SL 4WD",y:"2023 \u00b7 ~54k mi \u00b7 yours, but new",cat:"suv",cond:"used",seats:7,sticker:31590,ship:1290,cash:0,apr:.0449,offer:"Your car, seven years on",
  awd:"4WD standard on this build",mpg:22,mpgLab:"22",ins:11000,res:13000,rel:3.0,cln:3.5,leg2:35.5,leg3:28.0,cargo:16.6,
  url:"https://www.carvana.com/cars/nissan-pathfinder",lt:"Browse listings"},
 {n:"Grand Highlander XLE",y:"2024 \u00b7 35k mi \u00b7 AWD \u00b7 $42,590",cat:"suv",cond:"used",seats:7,sticker:42590,ship:1290,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 7 seats, $1,290 shipping",
  awd:"AWD on this car",mpg:23,mpgLab:"23",ins:12000,res:21500,rel:4.0,cln:3.5,leg2:39.5,leg3:33.5,cargo:20.6,
  url:"https://www.carvana.com/vehicle/4662056",lt:"View this listing"},
 {n:"Grand Highlander XLE AWD",y:"2026 \u00b7 petrol AWD \u00b7 $48,613",cat:"suv",cond:"new",seats:7,sticker:48613,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was AutoNation Toyota South Austin, 40 mi \u2014 at sticker",
  awd:"AWD standard on this build",mpg:23,mpgLab:"23",ins:12500,res:30000,rel:4.0,cln:3.5,leg2:39.5,leg3:33.5,cargo:20.6,
  url:"https://www.cars.com/vehicledetail/faa4291e-30f0-4311-bfdd-a6883e200fab/",lt:"View this listing"},
 {n:"Toyota Highlander XLE AWD",y:"2023 \u00b7 ~56k mi \u00b7 petrol, not hybrid",cat:"suv",cond:"used",seats:7,sticker:33590,ship:1290,cash:0,apr:.0449,offer:"Tiny third row, big record",
  awd:"AWD standard on this build",mpg:24,mpgLab:"24",ins:11500,res:15500,rel:4.5,cln:3.5,leg2:41.0,leg3:27.7,cargo:16.0,
  url:"https://www.carvana.com/cars/toyota-highlander",lt:"Browse listings"},
 {n:"Honda Pilot EX-L AWD",y:"2023 \u00b7 ~51k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,sticker:34590,ship:1290,cash:0,apr:.0449,offer:"TrailSport space, less money",
  awd:"AWD standard on this build",mpg:21,mpgLab:"21",ins:11500,res:15500,rel:4.0,cln:3.5,leg2:40.8,leg3:32.5,cargo:18.6,
  url:"https://www.carvana.com/cars/honda-pilot",lt:"Browse listings"},
 {n:"Honda Pilot EX-L AWD",y:"2026 \u00b7 AWD \u00b7 $46,541",cat:"suv",cond:"new",seats:7,sticker:46541,aprByTerm:HONDA_PILOT_2026,cash:0,apr:.0399,offer:"SOLD 4 Dec 2026 \u2014 was Hill Country Honda, San Antonio \u2014 $3,300 under TrailSport",
  awd:"AWD standard on this build",mpg:21,mpgLab:"21",ins:12000,res:26000,rel:4.0,cln:3.5,leg2:40.8,leg3:32.5,cargo:18.6,
  url:"https://www.cars.com/vehicledetail/a2030ba7-e88e-403b-954b-8b6ada357c92/",lt:"View this listing"},
 {n:"Santa Fe Calligraphy AWD",y:"2024 \u00b7 ~42k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,sticker:35590,cash:0,apr:.0449,offer:"Third row for kids only",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:11500,res:16000,rel:3.5,cln:3.5,leg2:41.7,leg3:30.0,cargo:14.6,
  url:"https://www.carvana.com/cars/hyundai-santa-fe",lt:"Browse listings"},
 {n:"Kia Sorento SX-Prestige",y:"2023 \u00b7 ~49k mi \u00b7 AWD",cat:"suv",cond:"used",seats:7,sticker:30590,ship:1290,cash:0,apr:.0449,offer:"Small boot: 12.6 cu ft behind row three",
  awd:"AWD standard on this build",mpg:24,mpgLab:"24",ins:11000,res:13500,rel:3.5,cln:3.5,leg2:41.7,leg3:29.6,cargo:12.6,
  url:"https://www.carvana.com/cars/kia-sorento",lt:"Browse listings"},
// Older than four years, kept in because the reviews are good and the price is
// right. The rest of this block is under 100,000 miles; the two 2016 Sequoia
// SR5s are the exception, because they are local and you asked. Third Coast's
// is RWD at 121k; the San Antonio Marketplace 4x4 is at 141k. Both have a
// second-row bench, not captain's chairs.
// The cost model still charges them for the mileage you will add, so read the
// five-year figure, not the sticker.
 {n:"Kia Sedona SX",y:"2020 \u00b7 ~79k mi \u00b7 the Carnival before it",cat:"van",cond:"used",seats:7,row2:"lounge",sticker:20590,ship:1290,cash:0,apr:.0449,offer:"Lounge seats, cheap",
  awd:"No AWD offered",mpg:21,mpgLab:"21",ins:9500,res:7500,rel:3.0,cln:3.5,leg2:40.4,leg3:31.5,cargo:33.9,
  url:"https://www.carvana.com/cars/kia-sedona",lt:"Browse listings"},
 {n:"Honda Pilot EX-L AWD",y:"2021 \u00b7 ~78k mi \u00b7 old body style",cat:"suv",cond:"used",seats:7,sticker:26590,ship:1290,cash:0,apr:.0449,offer:"RBFCU \u2014 check age limit",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:10500,res:9500,rel:4.0,cln:3.5,leg2:38.4,leg3:31.9,cargo:16.5,
  url:"https://www.carvana.com/cars/honda-pilot",lt:"Browse listings"},
 {n:"Toyota Sequoia Platinum 4WD",y:"2018 \u00b7 32k mi \u00b7 old body style \u00b7 $48,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:48590,ship:1990,cash:0,apr:.0449,offer:"SOLD 9 Dec 2026 \u2014 was Carvana \u2014 $1,990 shipping; bulletproof, and drinks it",
  awd:"4WD on this car",mpg:15,mpgLab:"15",ins:11500,res:17500,rel:4.5,cln:3.0,leg2:40.9,leg3:35.3,cargo:18.9,
  vin:"5TDDY5G10JS163624", url:"https://www.carvana.com/vehicle/4808733",lt:"Browse listings"},
 {n:"Toyota Sequoia SR5",y:"2016 \u00b7 121k mi \u00b7 bench 2nd row \u00b7 $20,900",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:20900,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Third Coast NB \u2014 no captains",
  awd:"RWD on this build",mpg:15,mpgLab:"15",ins:10000,res:8500,rel:4.5,cln:3.0,leg2:40.9,leg3:35.3,cargo:18.9,
  url:"https://www.thirdcoastautos.com/vehicle-details/used-2016-toyota-sequoia-sr5-5-7l-2wd-new-braunfels-tx-id-63154060",lt:"View this listing"},
 {n:"Toyota Sequoia SR5",y:"2016 \u00b7 141k mi \u00b7 bench 2nd row \u00b7 $22,114",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:22114,cash:0,apr:.0449,offer:"Private seller SA \u2014 no captains",
  awd:"4WD on this build",mpg:15,mpgLab:"15",ins:10000,res:7500,rel:4.5,cln:3.0,leg2:40.9,leg3:35.3,cargo:18.9,
  url:"https://www.facebook.com/marketplace/item/2012120399440562/",lt:"View this listing"},
 {n:"Honda Odyssey EX-L",y:"2016 \u00b7 86k mi \u00b7 old body style \u00b7 $19,990",cat:"van",cond:"used",seats:7,sticker:19990,cash:0,apr:.0449,offer:"Carvana \u2014 free shipping; was a $16,590 estimate until 4 Dec 2026",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:8500,res:6600,rel:3.0,cln:3.5,leg2:40.9,leg3:38.1,cargo:38.4,
  vin:"5FNRL5H66GB095678", url:"https://www.carvana.com/vehicle/4913264",lt:"View this listing"},
 {n:"Chevy Tahoe Premier 4WD",y:"2018 \u00b7 67k mi \u00b7 old body, 6.2L \u00b7 $33,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:33590,cash:0,apr:.0449,offer:"Carvana \u2014 24.8in third row, the trap",
  awd:"4WD standard on this build",mpg:17,mpgLab:"17",ins:10500,res:12000,rel:3.0,cln:3.0,leg2:39.7,leg3:24.8,cargo:15.3,
  vin:"1GNSKCKJ2JR250922", url:"https://www.carvana.com/vehicle/4673726",lt:"Browse listings"},
 {n:"Ford Flex Limited AWD",y:"2019 \u00b7 ~86k mi \u00b7 last model year",cat:"suv",cond:"used",seats:7,sticker:22590,ship:1290,cash:0,apr:.0449,offer:"A box, and owners love it",
  awd:"AWD standard on this build",mpg:19,mpgLab:"19",ins:9500,res:7500,rel:3.0,cln:3.5,leg2:44.3,leg3:33.3,cargo:20.0,
  url:"https://www.carvana.com/cars/ford-flex",lt:"Browse listings"},
// The luxury end. Included so the list is complete, not because the running
// costs make sense: every one of these carries a dealer-only repair bill.
 {n:"Escalade ESV Premium Lux",y:"2022 \u00b7 ~68k mi \u00b7 long wheelbase",cat:"suv",cond:"used",seats:7,sticker:63590,cash:0,apr:.0449,offer:"Suburban in a dinner jacket",
  awd:"4WD standard on this build",mpg:16,mpgLab:"16",ins:15000,res:26000,rel:2.5,cln:3.0,leg2:41.7,leg3:34.9,cargo:41.5,
  url:"https://www.carvana.com/cars/cadillac-escalade-esv",lt:"Browse listings"},
 {n:"Navigator L Reserve 4x4",y:"2022 \u00b7 ~64k mi \u00b7 long wheelbase",cat:"suv",cond:"used",seats:7,sticker:58590,cash:0,apr:.0449,offer:"Best big-SUV interior",
  awd:"4WD standard on this build",mpg:18,mpgLab:"18",ins:14500,res:23000,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:34.3,
  url:"https://www.carvana.com/cars/lincoln-navigator-l",lt:"Browse listings"},
 {n:"Grand Wagoneer Series II",y:"2022 \u00b7 ~71k mi \u00b7 6.4 V8",cat:"suv",cond:"used",seats:7,sticker:52590,cash:0,apr:.0449,offer:"15 mpg, worst owner score",
  awd:"4WD standard on this build",mpg:15,mpgLab:"15",ins:14500,res:18000,rel:2.0,cln:2.5,leg2:42.7,leg3:36.6,cargo:27.4,
  url:"https://www.carvana.com/cars/jeep-grand-wagoneer",lt:"Browse listings"},
 {n:"Infiniti QX80 Sensory 4WD",y:"2022 \u00b7 ~66k mi \u00b7 old body style",cat:"suv",cond:"used",seats:7,sticker:44590,cash:0,apr:.0449,offer:"Cheap for the size",
  awd:"4WD standard on this build",mpg:15,mpgLab:"15",ins:13500,res:16000,rel:3.0,cln:3.0,leg2:41.0,leg3:28.5,cargo:16.6,
  url:"https://www.carvana.com/cars/infiniti-qx80",lt:"Browse listings"},
 {n:"Infiniti QX60 Sensory AWD",y:"2023 \u00b7 ~51k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,sticker:36590,ship:1290,cash:0,apr:.0449,offer:"Buckets standard on Sensory",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:12000,res:15000,rel:3.0,cln:3.5,leg2:38.7,leg3:27.8,cargo:14.5,
  url:"https://www.carvana.com/cars/infiniti-qx60",lt:"Browse listings"},
 {n:"Acura MDX Advance SH-AWD",y:"2022 \u00b7 ~57k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,sticker:37590,ship:1290,cash:0,apr:.0449,offer:"Drives best of this group",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:12500,res:15500,rel:3.5,cln:3.5,leg2:38.5,leg3:29.1,cargo:16.3,
  url:"https://www.carvana.com/cars/acura-mdx",lt:"Browse listings"},
 {n:"Lexus TX 350 Premium AWD",y:"2024 \u00b7 ~38k mi \u00b7 6 seats",cat:"suv",cond:"used",seats:6,sticker:50590,cash:0,apr:.0449,offer:"Sienna bones, Lexus badge",
  awd:"AWD standard on this build",mpg:23,mpgLab:"23",ins:13000,res:25000,rel:4.5,cln:3.5,leg2:39.4,leg3:33.5,cargo:20.2,
  url:"https://www.carvana.com/cars/lexus-tx",lt:"Browse listings"},
 {n:"Lexus TX 350 AWD",y:"2026 \u00b7 base trim \u00b7 $60,539",cat:"suv",cond:"new",seats:7,sticker:60539,row2:"ask",term:48,cash:0,apr:.0349,offer:"SOLD 4 Dec 2026 \u2014 was Lexus of Lakeway, 47 mi \u2014 3.49% / 48 mo; nearest Premium is Houston, $66,777",
  awd:"AWD standard on this build",mpg:23,mpgLab:"23",ins:13500,res:36000,rel:4.5,cln:3.5,leg2:39.4,leg3:33.5,cargo:20.2,
  url:"https://www.cars.com/vehicledetail/2eabda2e-05f9-4bd7-817f-5a7579a7617d/",lt:"View this listing"},
 {n:"Volvo XC90 B6 Inscription",y:"2022 \u00b7 ~58k mi \u00b7 6 seats",cat:"suv",cond:"used",seats:6,sticker:36590,ship:1290,cash:0,apr:.0449,offer:"Small third row, big bills",
  awd:"AWD standard on this build",mpg:23,mpgLab:"23",ins:13000,res:14000,rel:2.5,cln:3.5,leg2:37.0,leg3:31.9,cargo:15.8,
  url:"https://www.carvana.com/cars/volvo-xc90",lt:"Browse listings"},
 {n:"BMW X7 xDrive40i",y:"2022 \u00b7 ~62k mi \u00b7 6 seats",cat:"suv",cond:"used",seats:6,sticker:48590,cash:0,apr:.0449,offer:"12.8 cu ft behind row three",
  awd:"AWD standard on this build",mpg:23,mpgLab:"23",ins:15000,res:18000,rel:2.5,cln:3.0,leg2:37.6,leg3:33.3,cargo:12.8,
  url:"https://www.carvana.com/cars/bmw-x7",lt:"Browse listings"},
 {n:"Mercedes GLS 450 4Matic",y:"2022 \u00b7 ~60k mi \u00b7 buckets optional",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:52590,cash:0,apr:.0449,offer:"Check for the buckets",
  awd:"AWD standard on this build",mpg:21,mpgLab:"21",ins:15000,res:20000,rel:2.5,cln:3.0,leg2:41.9,leg3:34.6,cargo:17.4,
  url:"https://www.carvana.com/cars/mercedes-benz-gls",lt:"Browse listings"},
// The three-row electrics. Like the EV9, Rivian and Model X already here, every
// one of them seats six once you fit captain's chairs.
 {n:"Hyundai Ioniq 9 SE AWD",y:"2026 \u00b7 6,808-mi loaner \u00b7 $57,000",cat:"suv",cond:"new",seats:7,sticker:57000,row2:"ask",cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Principle Hyundai Boerne \u2014 service loaner; no Calligraphy within 75 mi",
  awd:"AWD standard on this build",mpgLab:"88 MPGe",kwh100:38,mpgBar:38,ev:true,charger:true,ins:13500,res:28500,rel:2.5,cln:4.0,leg2:42.8,leg3:32.0,cargo:21.9,
  url:"https://www.cars.com/vehicledetail/46de5b44-aea3-4391-8195-d642d5dcd3ba/",lt:"View this listing"},
 {n:"Cadillac Vistiq Luxury",y:"2027 \u00b7 7 seats, AWD \u00b7 $74,449",cat:"suv",cond:"new",seats:7,sticker:74449,row2:"ask",term:72,cash:0,apr:.009,offer:"SOLD 4 Dec 2026 \u2014 was Covert Cadillac Bee Cave, 43 mi \u2014 0.9% / 72 mo through 2 Nov",
  awd:"AWD standard on this build",mpgLab:"80 MPGe",kwh100:43,mpgBar:36,ev:true,charger:true,ins:15000,res:38000,rel:2.0,cln:3.5,leg2:40.2,leg3:30.6,cargo:15.2,
  url:"https://www.cars.com/vehicledetail/23263aac-a185-4089-82d1-bf25c2b269bc/",lt:"View this listing"},
 {n:"Volvo EX90 Twin Motor Plus",y:"2025 \u00b7 ~24k mi \u00b7 6 seats",cat:"suv",cond:"used",seats:6,sticker:54590,cash:0,apr:.0449,offer:"Smallest boot of the electrics",
  awd:"AWD standard on this build",mpgLab:"79 MPGe",kwh100:43,mpgBar:35,ev:true,charger:true,ins:14500,res:20000,rel:1.5,cln:3.5,leg2:36.5,leg3:31.9,cargo:12.9,
  url:"https://www.carvana.com/cars/volvo-ex90",lt:"Browse listings"},
// ---------------------------------------------------------------------------
// Kia Carnival sweep, 8 Sep 2026. Every Carnival offered between Austin, New
// Braunfels and San Antonio, new and used. LX and LXS are bench-only, so the
// list starts at EX. 2025–2026 EX and SX are sliding eight-passenger seats, not
// captain's chairs. SX Prestige in those years is VIP lounge captains. The 2026
// V6 Prestige at World Car New Braunfels and the Carvana Hybrid Prestige are
// both lounge. The 2027 Round Rock Hybrid SX is confirmed regular captains.
// Every one is front-wheel drive; Kia has never built an
// AWD Carnival. New prices are MSRP less the dealer discounts advertised in
// the corridor (KFA Dealer Choice $1,500-$2,000) and Kia's $750 Sticker Sales
// Event bonus cash. The 2026 Carnival Hybrid KFA rate (1.90% / 48 on 4 Dec 2026;
// 2.99% / 60 and 3.99% / 72 also ran to 30 Sep) keeps the dealer discount — Kia's own
// disclosure allows dealer contribution — but not the $750 bonus cash or
// military $500. Fine print: offers may not be combined except where specified.
// The Kia payment estimator's 4.49% "sell rate" is the ordinary KFA rate, not
// the cheap APR, and that is why Military appears as a separate tick. The
// cheap V6 rate (2.99% / 72 in the autumn, 1.90% / 48 on 4 Dec 2026) cannot be combined with discounts, so it is priced as its
// own card at full MSRP. New 2027 Carnival Hybrids carry Kia's 2.90% for 48
// months (qualified) at the listed price. Used cars are Carvana San Antonio
// stock; mileage is from the listing, the exact VIN was not opened, so the
// link is the search page.
// ---------------------------------------------------------------------------
 {n:"Kia Carnival EX",y:"2026 \u00b7 $2,187 off + $1,500 \u00b7 $40,273",cat:"van",cond:"new",seats:7,row2:"bench",sticker:40273,cash:0,apr:.0449,offer:"World Car Kia, New Braunfels \u2014 16 Oct 2026",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:12000,res:20500,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.worldcarkiaonline.com/search/new-kia-carnival/?tp=new&md=10821",lt:"Browse New Braunfels stock"},
 {n:"Kia Carnival EX",y:"2026 \u00b7 1.90% / 48 mo \u00b7 $41,190",cat:"van",cond:"new",seats:7,row2:"bench",sticker:41190,cash:0,apr:.019,term:48,offer:"Cheap rate, no discounts stack \u2014 1.90% / 48 on kia.com, 4 Dec 2026",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:12000,res:20500,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.worldcarkianorth.com/search/new-kia-carnival-san-antonio-tx/?cy=78201&md=10821&tp=new",lt:"Browse New Braunfels / SA stock"},
 {n:"Kia Carnival Hybrid EX",y:"2026 \u00b7 $1,500 off \u00b7 KFA \u00b7 $42,090",cat:"van",cond:"new",seats:7,row2:"bench",sticker:42090,cash:0,apr:.0299,aprByTerm:KFA_CARNIVAL_HYBRID_2026,offer:"KFA 1.90% / 48 + dealer off, no Kia cash \u00b7 World Car",
  awd:"No AWD offered",mpg:33,mpgLab:"33",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:12500,res:23000,rel:4.5,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.kiaworldcar.com/search/new-kia-carnival-hybrid-san-antonio-tx/?cy=78201&md=22648&tp=new",lt:"Browse hybrid stock"},
 {n:"Kia Carnival Hybrid SX",y:"2026 \u00b7 $2,000 off \u00b7 KFA \u00b7 $46,490",cat:"van",cond:"new",seats:7,row2:"bench",sticker:46490,cash:0,apr:.0299,aprByTerm:KFA_CARNIVAL_HYBRID_2026,offer:"KFA 1.90% / 48 + dealer off, no Kia cash \u00b7 World Car South",
  awd:"No AWD offered",mpg:33,mpgLab:"33",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:12500,res:25500,rel:4.5,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.kiaworldcar.com/search/new-kia-carnival-hybrid-san-antonio-tx/?cy=78201&md=22648&tp=new",lt:"Browse hybrid stock"},
 {n:"Kia Carnival SX Prestige",y:"2026 \u00b7 V6, lounge 2nd \u00b7 $52,631",cat:"van",cond:"new",seats:7,row2:"lounge",sticker:52631,cash:0,apr:.0449,offer:"SOLD or moved by 16 Oct 2026 \u2014 was World Car Kia New Braunfels",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:13000,res:29000,rel:3.0,cln:3.5,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.worldcarkiaonline.com/auto/new-2026-kia-carnival-mpv-sx-prestige-new-braunfels-tx/120474272/",lt:"View this listing"},
 // Listing price only; 2026 SX Prestige is VIP lounge on every car, sticker not opened.
 {n:"Kia Carnival SX Prestige",y:"2026 \u00b7 V6, lounge 2nd \u00b7 $2,500 Kia cash \u00b7 $48,357",cat:"van",cond:"new",seats:7,row2:"lounge",sticker:48357,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was World Car Kia New Braunfels \u2014 $2,823 off + $2,500 Kia cash",
  awd:"No AWD offered",mpg:21,mpgLab:"21",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:13000,res:27500,rel:3.0,cln:3.5,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.worldcarkiaonline.com/auto/new-2026-kia-carnival-sx-prestige/125023254/",lt:"View this listing"},
 {n:"Kia Carnival Hybrid EX",y:"2027 \u00b7 2.90% / 48 mo \u00b7 $43,690",cat:"van",cond:"new",seats:7,row2:"ask",sticker:43690,cash:0,apr:.029,aprByTerm:KFA_CARNIVAL_2027,offer:"Base MSRP, before the $1,545 freight \u00b7 Kia of North Austin, \u224865 mi",
  awd:"No AWD offered",mpg:32,mpgLab:"32",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:12500,res:23500,rel:4.5,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.kianorthaustin.com/new-kia/carnival-north-austin-tx.htm",lt:"Browse Austin stock"},
 {n:"Kia Carnival Hybrid SX",y:"2027 \u00b7 captains \u00b7 $2,203 off \u00b7 $50,352",cat:"van",cond:"new",seats:7,row2:"captains",sticker:50352,cash:0,apr:.029,aprByTerm:KFA_CARNIVAL_2027,offer:"SOLD 4 Dec 2026 \u2014 was 2.90% / 48 mo \u00b7 Kia of Round Rock, \u224860 mi",
  awd:"No AWD offered",mpg:32,mpgLab:"32",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:13000,res:27000,rel:4.5,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.kiaofroundrock.com/new/KNDNE5KA3V6190973.htm",lt:"View this listing"},
 {n:"Kia Carnival Hybrid EX",y:"2027 \u00b7 6 mi \u00b7 captains \u00b7 $636 off \u00b7 $46,224",cat:"van",cond:"new",seats:7,row2:"captains",sticker:46224,cash:0,apr:.029,aprByTerm:KFA_CARNIVAL_2027,offer:"SOLD 4 Dec 2026 \u2014 was World Car Kia New Braunfels \u2014 captains + Dark Edition on the sticker",
  awd:"No AWD offered",mpg:32,mpgLab:"32",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:12500,res:24500,rel:4.5,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-carnival-hybrid-ex-new-braunfels-tx/124889385/",lt:"View this listing"},
 {n:"Kia Carnival Hybrid SX Prestige",y:"2027 \u00b7 lounge 2nd \u00b7 rear screens \u00b7 $58,920",cat:"van",cond:"new",seats:7,row2:"lounge",sticker:58920,cash:0,apr:.029,aprByTerm:KFA_CARNIVAL_2027,offer:"SOLD or moved by 16 Oct 2026 \u2014 was World Car Kia New Braunfels, Astra Blue",
  awd:"No AWD offered",mpg:32,mpgLab:"32",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:13000,res:31500,rel:4.5,cln:3.5,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-carnival-hybrid-sx-prestige-new-braunfels-tx/124186035/",lt:"View this listing"},
 {n:"Kia Carnival Hybrid SX Prestige",y:"2027 \u00b7 6 mi \u00b7 lounge 2nd \u00b7 $596 off \u00b7 $55,524",cat:"van",cond:"new",seats:7,row2:"lounge",sticker:55524,cash:0,apr:.029,aprByTerm:KFA_CARNIVAL_2027,offer:"SOLD 4 Dec 2026 \u2014 was World Car Kia New Braunfels \u2014 Iceberg Green; Ivory Silver with rear screens is $58,310",
  awd:"No AWD offered",mpg:32,mpgLab:"32",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:13000,res:30000,rel:4.5,cln:3.5,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-carnival-hybrid-sx-prestige/126521577/",lt:"View this listing"},
 // 2027 V6 SX with the Captain's Chairs Package on the sticker, 16 Oct 2026.
 {n:"Kia Carnival SX",y:"2027 \u00b7 V6 \u00b7 captains \u00b7 Aurora Black \u00b7 $50,370",cat:"van",cond:"new",seats:7,row2:"captains",sticker:50370,cash:0,apr:.029,aprByTerm:KFA_CARNIVAL_2027,offer:"World Car Kia New Braunfels \u2014 2.90% / 48 at $50,370, or $49,620 with $750 Kia cash at RBFCU (4 Dec)",
  awd:"No AWD offered",mpg:21,mpgLab:"21",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:12500,res:24500,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  vin:"KNDNE5K37V6662626", url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-carnival-sx/125148963/",lt:"View this listing"},
 // 2027 V6 EX, 4 Dec 2026: the window sticker says "8-Passenger Seating w/
 // 2nd Row Child-Minding Seat" with sliding, removable second-row seats, so
 // the middle seat comes out and leaves two captain-style seats. MSRP $44,570
 // less $750 Kia cash plus the $225 doc fee is the dealer's $44,045 sale price.
 {n:"Kia Carnival EX",y:"2027 \u00b7 V6 \u00b7 8 seats \u00b7 Snow White \u00b7 $44,045",cat:"van",cond:"new",seats:8,row2:"flex",sticker:44045,cash:0,apr:.0449,offer:"World Car Kia New Braunfels \u2014 $750 Kia cash in the price, at RBFCU; or 2.90% / 48 at $44,795 (4 Dec)",
  awd:"No AWD offered",mpg:21,mpgLab:"21",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:12000,res:21500,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  vin:"KNDNC5K36V6668181", url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-carnival-ex/126364647/",lt:"View this listing"},
 // The one 2027 Hybrid SX at World Car NB (VIN KNDNE5KA2V6216267, Astra Blue):
 // 8-passenger on its Kia sticker, no Captain's Chairs Package. Seen in person
 // 16 Oct 2026: the second-row middle seat comes out, leaving a walkway. The
 // dealer's addendum adds $898 of AVIA ceramic window tint: $51,435 MSRP +
 // $898 = $52,333 asking, + $225 doc = $52,558. The website's $51,660 left
 // the tint out. Scored as "flex" (8 seats, middle out) from 16 Oct 2026.
 {n:"Kia Carnival Hybrid SX",y:"2027 \u00b7 8 seats, middle comes out \u00b7 $52,558",cat:"van",cond:"new",seats:8,row2:"flex",sticker:52558,cash:0,apr:.029,aprByTerm:KFA_CARNIVAL_2027,offer:"SOLD 4 Dec 2026 \u2014 was World Car Kia New Braunfels \u2014 $898 tint on the addendum, no discount",
  awd:"No AWD offered",mpg:32,mpgLab:"32",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:13000,res:26500,rel:4.5,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.worldcarkiaonline.com/auto/new-2027-kia-carnival-hybrid-sx/126071178/",lt:"View this listing"},
 {n:"Kia Carnival SX",y:"2023 \u00b7 28k mi \u00b7 $38,590",cat:"van",cond:"used",seats:7,row2:"bench",sticker:38590,cash:0,apr:.0449,offer:"Carvana San Antonio",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:11500,res:16000,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/cars/kia-carnival-in-san-antonio-tx",lt:"Browse San Antonio listings"},
 {n:"Kia Carnival EX",y:"2024 \u00b7 56k mi \u00b7 $33,590",cat:"van",cond:"used",seats:7,row2:"bench",sticker:33590,cash:0,apr:.0449,offer:"Cheapest EX in the corridor",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:11000,res:13500,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/cars/kia-carnival-in-san-antonio-tx",lt:"Browse San Antonio listings"},
 {n:"Kia Carnival SX",y:"2024 \u00b7 61k mi \u00b7 $37,990",cat:"van",cond:"used",seats:7,row2:"bench",sticker:37990,cash:0,apr:.0449,offer:"Carvana San Antonio",
  awd:"No AWD offered",mpg:22,mpgLab:"22",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",
  ins:11500,res:14000,rel:3.0,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/cars/kia-carnival-in-san-antonio-tx",lt:"Browse San Antonio listings"},
 // Carvana vehicle 4666668, opened 16 Oct 2026: 7,790 miles, 8 seats, free shipping.
 {n:"Kia Carnival Hybrid EX",y:"2025 \u00b7 7.8k mi \u00b7 8 seats \u00b7 $42,990",cat:"van",cond:"used",seats:8,row2:"flex",sticker:42990,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Carvana \u2014 free shipping",
  awd:"No AWD offered",mpg:33,mpgLab:"33",aw:"#1 minivan, J.D. Power 2026 quality",awUrl:"https://www.kiamedia.com/us/en/media/sitesection/3461/awards",ins:12500,res:21000,rel:4.5,cln:4.0,leg2:40.5,leg3:35.6,cargo:40.2,
  url:"https://www.carvana.com/vehicle/4666668",lt:"View this listing"},
// --- Corridor listings, cars.com sweep 9 Sep 2026 (zip 78130, 75 mi).
// Second-row captain’s chairs confirmed in each seller’s own listing text;
// the confirming phrase is noted beside each. Specs, insurance, reliability
// and cleanability are inherited from the matching model already on the list;
// resale is that model’s figure scaled to this car’s price.
 // Ford Explorer XLT — “ActiveX Captain's Chairs”
 {n:"Ford Explorer XLT",y:"2022 \u00b7 87k mi \u00b7 $20,964",cat:"suv",cond:"used",seats:7,sticker:20964,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Austin, 39 mi \u00b7 captains confirmed",
  awd:"RWD on this listing",mpg:22,mpgLab:"22",ins:11500,res:9000,rel:2.5,cln:3.5,
  leg2:39,leg3:32.2,cargo:18.2,url:"https://www.cars.com/vehicledetail/8b390f02-f52b-48b7-8fbe-460da3715d80/",lt:"View this listing"},
 // Nissan Armada SL — “Captain's Chairs Package”
 {n:"Nissan Armada SL",y:"2023 \u00b7 50k mi \u00b7 $36,145",cat:"suv",cond:"used",seats:7,sticker:36145,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Boerne, 39 mi \u00b7 captains confirmed",
  awd:"RWD on this listing",mpg:15,mpgLab:"15",ins:12500,res:15000,rel:2.5,cln:3,
  leg2:41,leg3:28.4,cargo:16.5,url:"https://www.cars.com/vehicledetail/18b505ca-33f4-4815-ab35-e2275420620e/",lt:"View this listing"},
 // Subaru Ascent Touring — “Second Row Captain's Chairs”
 {n:"Subaru Ascent Touring",y:"2024 \u00b7 39k mi \u00b7 $33,868",cat:"suv",cond:"used",seats:7,sticker:33868,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Austin, 51 mi \u00b7 captains confirmed",
  awd:"AWD standard",mpg:22,mpgLab:"22",ins:12000,res:18000,rel:3.5,cln:3.5,
  leg2:38.6,leg3:31.7,cargo:17.6,url:"https://www.cars.com/vehicledetail/912a0020-ac50-416b-84f4-2ed39ee70558/",lt:"View this listing"},
 // Navigator L Black Label — “Htd/Ventilated Captain's Chairs (B)”
 {n:"Navigator L Black Label",y:"2021 \u00b7 57k mi \u00b7 $46,725",cat:"suv",cond:"used",seats:7,sticker:46725,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was San Antonio, 29 mi \u00b7 captains confirmed",
  awd:"4WD on this listing",mpg:18,mpgLab:"18",ins:14500,res:18500,rel:2.5,cln:3,
  leg2:41.5,leg3:36.1,cargo:34.3,url:"https://www.cars.com/vehicledetail/345d5ba9-7463-4015-83d6-fffa77529777/",lt:"View this listing"},
 // BMW X7 xDrive40i — “Second-Row Captain's Chairs”
 {n:"BMW X7 xDrive40i",y:"2019 \u00b7 89k mi \u00b7 $27,478",cat:"suv",cond:"used",seats:6,sticker:27478,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Lakeway, 47 mi \u00b7 captains confirmed",
  awd:"AWD standard",mpg:23,mpgLab:"23",ins:15000,res:10000,rel:2.5,cln:3,
  leg2:37.6,leg3:33.3,cargo:12.8,url:"https://www.cars.com/vehicledetail/f25563dc-bb43-47c1-9210-e6010e77c7ca/",lt:"View this listing"},
 // BMW X7 xDrive40i — “2nd-row captain's chairs”
 {n:"BMW X7 xDrive40i",y:"2024 \u00b7 19k mi \u00b7 $61,215",cat:"suv",cond:"used",seats:6,sticker:61215,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Austin, 55 mi \u00b7 captains confirmed",
  awd:"AWD standard",mpg:23,mpgLab:"23",ins:15000,res:22500,rel:2.5,cln:3,
  leg2:37.6,leg3:33.3,cargo:12.8,url:"https://www.cars.com/vehicledetail/e7f97a86-a88b-4d41-9a19-3c6983b685a4/",lt:"View this listing"},
 // Lexus TX 350 Luxury — “heated & ventilated 2nd row captain's chairs”
 {n:"Lexus TX 350 Luxury",y:"2026 \u00b7 3k mi \u00b7 $69,215",cat:"suv",cond:"used",seats:6,sticker:69215,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Austin, 55 mi \u00b7 captains confirmed",
  awd:"AWD on this listing",mpg:23,mpgLab:"23",ins:13000,res:34000,rel:4.5,cln:3.5,
  leg2:39.4,leg3:33.5,cargo:20.2,url:"https://www.cars.com/vehicledetail/f1e1cf84-2e58-4b80-96b9-426e10295bc7/",lt:"View this listing"},
 // Kia Carnival Hybrid SX Prestige — “2nd Row Power VIP Lounge Seats”. Carried as
 // a V6 until 4 Dec 2026; the listing and VIN (KNDNE5KA2V6191578) say hybrid.
 {n:"Kia Carnival Hybrid SX Prestige",y:"2027 \u00b7 59 mi \u00b7 $52,323",cat:"van",cond:"used",seats:7,row2:"lounge",sticker:52323,cash:0,apr:.0449,offer:"Austin, 55 mi \u00b7 captains confirmed",
  awd:"No AWD offered",mpg:32,mpgLab:"32",ins:13000,res:30500,rel:4.5,cln:3.5,
  leg2:40.5,leg3:35.6,cargo:40.2,vin:"KNDNE5KA2V6191578", url:"https://www.cars.com/vehicledetail/c380ad5e-2a17-4f6f-b793-084cfd07f6cd/",lt:"View this listing"},
 // Dodge Grand Caravan SE — “2nd Row Stow 'N Go Bucket Seats”
 {n:"Dodge Grand Caravan SE",y:"2019 \u00b7 21k mi \u00b7 $19,109",cat:"van",cond:"used",seats:7,sticker:19109,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was San Antonio, 34 mi \u00b7 captains confirmed",
  awd:"No AWD offered",mpg:20,mpgLab:"20",ins:8500,res:6000,rel:2,cln:3.5,
  leg2:36.5,leg3:32.7,cargo:33,url:"https://www.cars.com/vehicledetail/91f81586-5885-44d0-a541-54895d26db11/",lt:"View this listing"},
 // GMC Yukon Denali — “Power Release 2nd Row Bucket Seats”
 {n:"GMC Yukon Denali",y:"2023 \u00b7 76k mi \u00b7 $48,523",cat:"suv",cond:"used",seats:7,sticker:48523,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Austin, 54 mi \u00b7 captains confirmed",
  awd:"RWD on this listing",mpg:16,mpgLab:"16",ins:13500,res:23000,rel:2.5,cln:3,
  leg2:42,leg3:34.9,cargo:25.5,url:"https://www.cars.com/vehicledetail/70264cc3-cd36-41e3-a4c0-9076b68af616/",lt:"View this listing"},
 // GMC Yukon XL Denali — “Power Release 2nd Row Bucket Seats”
 {n:"GMC Yukon XL Denali",y:"2019 \u00b7 97k mi \u00b7 $31,741",cat:"suv",cond:"used",seats:7,sticker:31741,cash:0,apr:.0449,offer:"SOLD 4 Dec 2026 \u2014 was Austin, 43 mi \u00b7 captains confirmed",
  awd:"4WD on this listing",mpg:17,mpgLab:"17",ins:12500,res:14000,rel:2.5,cln:3,
  leg2:42,leg3:36.7,cargo:41.5,url:"https://www.cars.com/vehicledetail/5a9739f9-5b6d-4115-89dd-3207e0e24961/",lt:"View this listing"},
// ---------------------------------------------------------------------------
// Corridor sweep, 4 Dec 2026: Toyota, Honda, Hyundai, Chevrolet, GMC, Buick and
// Nissan dealers from Austin to San Antonio on cars.com (75 miles of 78130,
// dealers in the corridor's towns only). 2,161 listings for 17 nameplates were
// read. A car qualifies when the seller's own listing text says second-row
// captain's / bucket seats or 7 passengers in a layout that means captains
// (not a 2-3-2 older Acadia or Pathfinder), or it is a 2021+ Sienna or 2018+
// Odyssey, whose second-row middle seat comes out. 535 qualified; per Cody,
// only the cheapest qualifying car in each of the newest six model years of
// each nameplate is listed here (77 cars). Prices are as listed, without the
// dealer's doc fee unless the listing included it. Resale (res) is estimated
// from age and brand, not from a matching card. None of these makers' window
// stickers can be fetched (see scripts/stickers.mjs).
// ---------------------------------------------------------------------------
 {n:"Toyota Grand Highlander XLE",y:"2026 \u00b7 26k mi \u00b7 captains \u00b7 $45,254",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:45254,cash:0,apr:.0449,offer:"Group 1 Toyota North Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cRear Air, Power Liftgate, Alloy Wheels, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:24,mpgLab:"24",ins:12000,res:28000,rel:4,cln:3.5,leg2:39.5,leg3:33.5,cargo:20.6,
  vin:"5TDAAAA51TS041840", url:"https://www.cars.com/vehicledetail/d4faf196-e118-4137-a032-a2a00803a27d/",lt:"View this listing"},
 {n:"Toyota Sienna LE",y:"2026 \u00b7 2k mi \u00b7 8 seats \u00b7 $40,766",cat:"van",cond:"used",seats:8,row2:"flex",sticker:40766,cash:0,apr:.0449,offer:"AutoNation Toyota South Austin, Austin \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:36,mpgLab:"36",ins:12000,res:25500,rel:4,cln:3,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDKRKEC0TS329215", url:"https://www.cars.com/vehicledetail/ce2ee498-cc6a-4e9a-a636-887b81b4983f/",lt:"View this listing"},
 {n:"Toyota Sienna LE",y:"2025 \u00b7 30k mi \u00b7 8 seats \u00b7 $38,998",cat:"van",cond:"used",seats:8,row2:"flex",sticker:38998,cash:0,apr:.0449,offer:"CarMax Live Oak, San Antonio \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"No AWD listed, ask the dealer",mpg:36,mpgLab:"36",ins:12000,res:23000,rel:4,cln:3,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDKRKEC7SS245746", url:"https://www.cars.com/vehicledetail/6cb9d9b8-86a7-45b6-8d65-941088a83b92/",lt:"View this listing"},
 {n:"Toyota Sienna XLE",y:"2024 \u00b7 79k mi \u00b7 8 seats \u00b7 $33,720",cat:"van",cond:"used",seats:8,row2:"flex",sticker:33720,cash:0,apr:.0449,offer:"Hill Country Honda, San Antonio \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:36,mpgLab:"36",ins:12000,res:19000,rel:4,cln:3,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDYRKEC0RS193249", url:"https://www.cars.com/vehicledetail/2f62c8f1-04ac-4601-9f0b-44d6aee28ba5/",lt:"View this listing"},
 {n:"Toyota Sienna LE",y:"2023 \u00b7 56k mi \u00b7 8 seats \u00b7 $33,445",cat:"van",cond:"used",seats:8,row2:"flex",sticker:33445,cash:0,apr:.0449,offer:"Henna Chevrolet, Austin \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:36,mpgLab:"36",ins:12000,res:17000,rel:4,cln:3,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDKRKEC8PS144223", url:"https://www.cars.com/vehicledetail/8b9842d6-84b4-43cb-9fdc-eac6468ee4c4/",lt:"View this listing"},
 {n:"Toyota Sienna XLE",y:"2022 \u00b7 83k mi \u00b7 8 seats \u00b7 $33,736",cat:"van",cond:"used",seats:8,row2:"flex",sticker:33736,cash:0,apr:.0449,offer:"Group 1 Toyota North Austin, Austin \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:36,mpgLab:"36",ins:12000,res:16000,rel:4,cln:3,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDYRKEC3NS106454", url:"https://www.cars.com/vehicledetail/aacc2ac8-2361-4165-8b76-1a86496cc182/",lt:"View this listing"},
 {n:"Toyota Sienna LE",y:"2021 \u00b7 45k mi \u00b7 8 seats \u00b7 $33,820",cat:"van",cond:"used",seats:8,row2:"flex",sticker:33820,cash:0,apr:.0449,offer:"Hill Country Honda, San Antonio \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:36,mpgLab:"36",ins:12000,res:15000,rel:4,cln:3,leg2:39.9,leg3:38.7,cargo:33.5,
  vin:"5TDKRKEC2MS051600", url:"https://www.cars.com/vehicledetail/3a094c4f-650b-403d-a390-24f6e38afb3a/",lt:"View this listing"},
 {n:"Toyota Highlander Hybrid XLE AWD",y:"2025 \u00b7 27k mi \u00b7 captains \u00b7 $49,200",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:49200,cash:0,apr:.0449,offer:"Group 1 Ford of South Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cThird Row Seat, Aluminum Wheels, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"AWD on this car",mpg:35,mpgLab:"35",ins:12000,res:29000,rel:4.5,cln:3.5,leg2:41,leg3:27.7,cargo:16,
  vin:"5TDKBRCHXSS653590", url:"https://www.cars.com/vehicledetail/28b1ee0f-3bea-4f09-91a1-ea00c7968f6a/",lt:"View this listing"},
 {n:"Toyota Highlander XLE AWD",y:"2026 \u00b7 21k mi \u00b7 captains \u00b7 $47,126",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:47126,cash:0,apr:.0449,offer:"Group 1 Toyota North Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cAll Wheel Drive, Aluminum Wheels, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"AWD on this car",mpg:24,mpgLab:"24",ins:11500,res:29000,rel:4.5,cln:3.5,leg2:41,leg3:27.7,cargo:16,
  vin:"5TDKDRBH4TS601465", url:"https://www.cars.com/vehicledetail/c79f76f5-f47b-4a78-8a0b-48752f516e20/",lt:"View this listing"},
 {n:"Toyota Highlander XSE",y:"2024 \u00b7 32k mi \u00b7 captains \u00b7 $38,565",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:38565,cash:0,apr:.0449,offer:"San Marcos Toyota, San Marcos \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond-Row Captain's Chair\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:24,mpgLab:"24",ins:11500,res:21500,rel:4.5,cln:3.5,leg2:41,leg3:27.7,cargo:16,
  vin:"5TDKDRAH7RS544043", url:"https://www.cars.com/vehicledetail/2ba438c8-8642-4040-b2aa-fa90d6701ba8/",lt:"View this listing"},
 {n:"Toyota Highlander XLE",y:"2023 \u00b7 42k mi \u00b7 captains \u00b7 $38,193",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:38193,cash:0,apr:.0449,offer:"INFINITI of Boerne, Boerne \u2014 cars.com sweep 4 Dec 2026; listing says \u201csecond-row captain's chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:24,mpgLab:"24",ins:11500,res:19500,rel:4.5,cln:3.5,leg2:41,leg3:27.7,cargo:16,
  vin:"5TDKDRAH8PS515583", url:"https://www.cars.com/vehicledetail/06f51c6f-ab76-41b2-af0d-be479957ccbe/",lt:"View this listing"},
 {n:"Toyota Highlander XLE",y:"2022 \u00b7 55k mi \u00b7 captains \u00b7 $32,159",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:32159,cash:0,apr:.0449,offer:"Group 1 Toyota North Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201c3rd Row Seat, Alloy Wheels, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:23,mpgLab:"23",ins:11500,res:15000,rel:4.5,cln:3.5,leg2:41,leg3:27.7,cargo:16,
  vin:"5TDGZRAH0NS550333", url:"https://www.cars.com/vehicledetail/20d8c95b-e6f0-4535-9c4a-47319f67811f/",lt:"View this listing"},
 {n:"Toyota Highlander XLE",y:"2021 \u00b7 85k mi \u00b7 captains \u00b7 $27,329",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:27329,cash:0,apr:.0449,offer:"Group 1 Toyota North Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cThird Row Seat, Aluminum Wheels, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:23,mpgLab:"23",ins:11500,res:12000,rel:4.5,cln:3.5,leg2:41,leg3:27.7,cargo:16,
  vin:"5TDGZRAH2MS516053", url:"https://www.cars.com/vehicledetail/c8ee371a-a41f-4262-80a8-e9318888a329/",lt:"View this listing"},
 {n:"Toyota Sequoia Limited 4WD",y:"2026 \u00b7 23k mi \u00b7 captains \u00b7 $63,087",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:63087,cash:0,apr:.0449,offer:"Principle Volvo Cars San Antonio, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond row bucket seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:21,mpgLab:"21",ins:13500,res:39500,rel:3.5,cln:3,leg2:39.2,leg3:33.7,cargo:11.5,
  vin:"7SVAAABA9TX073933", url:"https://www.cars.com/vehicledetail/f0e3cbcd-4afe-4f4b-8530-12bf92cd75cd/",lt:"View this listing"},
 {n:"Toyota Sequoia TRD Pro 4WD",y:"2022 \u00b7 98k mi \u00b7 captains \u00b7 $47,981",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:47981,cash:0,apr:.0449,offer:"Red McCombs Hyundai Northwest, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201c7-Passenger Seating\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:15,mpgLab:"15",ins:13500,res:22500,rel:3.5,cln:3,leg2:40.9,leg3:35.3,cargo:18.9,
  vin:"5TDEY5B11NS189747", url:"https://www.cars.com/vehicledetail/9d40b593-0c70-4d5a-a5b6-2fd7d8cccfdf/",lt:"View this listing"},
 {n:"Honda Odyssey EX-L",y:"2027 \u00b7 new \u00b7 8 seats \u00b7 $42,438",cat:"van",cond:"new",seats:8,row2:"flex",sticker:42438,cash:0,apr:.0449,offer:"Hill Country Honda, San Antonio \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11000,res:24500,rel:3,cln:4,leg2:40.9,leg3:38.1,cargo:32.8,
  vin:"5FNRL6H60VB023376", url:"https://www.cars.com/vehicledetail/42e59a12-bff4-4252-9a88-3016f00d04e0/",lt:"View this listing"},
 {n:"Honda Odyssey Sport-L",y:"2026 \u00b7 23k mi \u00b7 8 seats \u00b7 $34,922",cat:"van",cond:"used",seats:8,row2:"flex",sticker:34922,cash:0,apr:.0449,offer:"EchoPark Automotive New Braunfels, New Braunfels \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11000,res:20500,rel:3,cln:4,leg2:40.9,leg3:38.1,cargo:32.8,
  vin:"5FNRL6H76TB014395", url:"https://www.cars.com/vehicledetail/34dfe66c-4b2d-4479-9efa-9b95ae3e0c98/",lt:"View this listing"},
 {n:"Honda Odyssey EX-L",y:"2025 \u00b7 47k mi \u00b7 8 seats \u00b7 $28,822",cat:"van",cond:"used",seats:8,row2:"flex",sticker:28822,cash:0,apr:.0449,offer:"EchoPark Automotive New Braunfels, New Braunfels \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11000,res:16000,rel:3,cln:4,leg2:40.9,leg3:38.1,cargo:32.8,
  vin:"5FNRL6H61SB071965", url:"https://www.cars.com/vehicledetail/f60055aa-b421-45b9-9263-eb6f571b0db1/",lt:"View this listing"},
 {n:"Honda Odyssey EX-L",y:"2024 \u00b7 14k mi \u00b7 8 seats \u00b7 $29,600",cat:"van",cond:"used",seats:8,row2:"flex",sticker:29600,cash:0,apr:.0449,offer:"AutoSavvy Austin, Austin \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11000,res:15500,rel:3,cln:4,leg2:40.9,leg3:38.1,cargo:32.8,
  vin:"5FNRL6H62RB068146", url:"https://www.cars.com/vehicledetail/9ee0acb0-5fe6-4dba-8b6e-167d63c0e792/",lt:"View this listing"},
 {n:"Honda Odyssey Touring",y:"2023 \u00b7 39k mi \u00b7 8 seats \u00b7 $26,400",cat:"van",cond:"used",seats:8,row2:"flex",sticker:26400,cash:0,apr:.0449,offer:"AutoSavvy San Antonio, San Antonio \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11000,res:12500,rel:3,cln:4,leg2:40.9,leg3:38.1,cargo:32.8,
  vin:"5FNRL6H8XPB009411", url:"https://www.cars.com/vehicledetail/3e802654-9580-4288-8838-a1780a24f327/",lt:"View this listing"},
 {n:"Honda Odyssey Touring",y:"2021 \u00b7 71k mi \u00b7 8 seats \u00b7 $26,724",cat:"van",cond:"used",seats:8,row2:"flex",sticker:26724,cash:0,apr:.0449,offer:"Toyota of Cedar Park, Cedar Park \u2014 cars.com sweep 4 Dec 2026; every Sienna and 2018+ Odyssey has a removable second-row middle seat; listed price, ask about doc fee",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:11000,res:10500,rel:3,cln:4,leg2:40.9,leg3:38.1,cargo:32.8,
  vin:"5FNRL6H80MB006397", url:"https://www.cars.com/vehicledetail/8d438a0e-9bb1-4b43-949c-e024a784a0d8/",lt:"View this listing"},
 {n:"Honda Pilot TrailSport AWD",y:"2025 \u00b7 39k mi \u00b7 captains \u00b7 $40,196",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:40196,cash:0,apr:.0449,offer:"Group 1 Honda South San Antonio, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPanoramic Roof, Moonroof, Alloy Wheels, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"AWD on this car",mpg:21,mpgLab:"21",ins:11500,res:22000,rel:4,cln:3.5,leg2:40.8,leg3:32.5,cargo:18.6,
  vin:"5FNYG1H62SB050609", url:"https://www.cars.com/vehicledetail/099aafff-75b7-48e6-be3c-8a1999e2c81d/",lt:"View this listing"},
 {n:"Honda Pilot EX-L 7-Passenger",y:"2024 \u00b7 20k mi \u00b7 captains \u00b7 $29,475",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:29475,cash:0,apr:.0449,offer:"AutoSavvy San Antonio Bandera, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201c2024 Honda Pilot EX-L 7-Passenger\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:11500,res:15500,rel:4,cln:3.5,leg2:40.8,leg3:32.5,cargo:18.6,
  vin:"5FNYG2H56RB003283", url:"https://www.cars.com/vehicledetail/24a21617-953f-4282-9912-5fa684a24359/",lt:"View this listing"},
 {n:"Honda Pilot EX-L 7-Passenger",y:"2023 \u00b7 50k mi \u00b7 captains \u00b7 $30,820",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:30820,cash:0,apr:.0449,offer:"Hill Country Honda, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201c2023 Honda Pilot EX-L 7-Passenger\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:11500,res:14500,rel:4,cln:3.5,leg2:40.8,leg3:32.5,cargo:18.6,
  vin:"5FNYG2H56PB010375", url:"https://www.cars.com/vehicledetail/ac58bb41-5ce4-47aa-89c8-b8391a3fecf6/",lt:"View this listing"},
 {n:"Honda Pilot Touring 7-Passenger",y:"2022 \u00b7 76k mi \u00b7 captains \u00b7 $26,161",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:26161,cash:0,apr:.0449,offer:"Round Rock Hyundai, Round Rock \u2014 cars.com sweep 4 Dec 2026; listing says \u201c2022 Honda Pilot Touring 7-Passenger\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:22,mpgLab:"22",ins:11500,res:11000,rel:4,cln:3.5,leg2:38.4,leg3:31.9,cargo:16.5,
  vin:"5FNYF5H60NB018742", url:"https://www.cars.com/vehicledetail/adfc30de-f9f6-4ca2-80e7-fbbcb9b40752/",lt:"View this listing"},
 {n:"Honda Pilot Touring 7-Passenger AWD",y:"2021 \u00b7 96k mi \u00b7 captains \u00b7 $22,895",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:22895,cash:0,apr:.0449,offer:"Hill Country Honda, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201c2021 Honda Pilot Touring 7-Passenger\u201d; listed price, ask about doc fee",
  awd:"AWD on this car",mpg:22,mpgLab:"22",ins:11500,res:9000,rel:4,cln:3.5,leg2:38.4,leg3:31.9,cargo:16.5,
  vin:"5FNYF6H61MB005809", url:"https://www.cars.com/vehicledetail/6cbfaf6c-b0ff-46ce-aec0-c4a4dfe27443/",lt:"View this listing"},
 {n:"Hyundai Palisade SEL",y:"2027 \u00b7 new \u00b7 captains \u00b7 $43,530",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:43530,cash:0,apr:.0449,offer:"Round Rock Hyundai, Round Rock \u2014 cars.com sweep 4 Dec 2026; listing says \u201cThe 2027 Hyundai Palisade SEL 7 Passenger\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:12000,res:24000,rel:3.5,cln:3.5,leg2:43,leg3:32.1,cargo:19.1,
  vin:"KM8RL5S22VU147250", url:"https://www.cars.com/vehicledetail/41c5e063-5a6f-481d-8dae-009902e7bbb9/",lt:"View this listing"},
 {n:"Hyundai Palisade SEL",y:"2026 \u00b7 12k mi \u00b7 captains \u00b7 $36,223",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36223,cash:0,apr:.0449,offer:"Covert Chrysler Dodge Jeep & Ram, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cThe 2026 Hyundai Palisade SEL 7 Passenger\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:12000,res:20000,rel:3.5,cln:3.5,leg2:43,leg3:32.1,cargo:19.1,
  vin:"KM8RL5S20TU098952", url:"https://www.cars.com/vehicledetail/d8b0c370-3086-4058-b1bb-ddae41674035/",lt:"View this listing"},
 {n:"Hyundai Palisade SEL",y:"2025 \u00b7 32k mi \u00b7 captains \u00b7 $28,991",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:28991,cash:0,apr:.0449,offer:"AutoNation USA San Antonio, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cThe 7-passenger seating\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:22,mpgLab:"22",ins:12000,res:15000,rel:3.5,cln:3.5,leg2:42.4,leg3:31.4,cargo:18,
  vin:"KM8R24GE9SU833426", url:"https://www.cars.com/vehicledetail/19e2fd21-b431-4ac4-ae09-8977ca384363/",lt:"View this listing"},
 {n:"Hyundai Palisade SEL AWD",y:"2024 \u00b7 58k mi \u00b7 captains \u00b7 $27,923",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:27923,cash:0,apr:.0449,offer:"Covert Chrysler Dodge Jeep & Ram, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201c2024 Hyundai Palisade SEL 7 Passenger\u201d; listed price, ask about doc fee",
  awd:"AWD on this car",mpg:22,mpgLab:"22",ins:12000,res:13500,rel:3.5,cln:3.5,leg2:42.4,leg3:31.4,cargo:18,
  vin:"KM8R2DGE3RU737141", url:"https://www.cars.com/vehicledetail/36f8398c-f697-45cc-a128-5500610de2cf/",lt:"View this listing"},
 {n:"Hyundai Palisade SEL AWD",y:"2021 \u00b7 81k mi \u00b7 captains \u00b7 $21,078",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:21078,cash:0,apr:.0449,offer:"San Marcos Toyota, San Marcos \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond-Row Captain's Chairs\u201d; listed price, ask about doc fee",
  awd:"AWD on this car",mpg:22,mpgLab:"22",ins:12000,res:8000,rel:3.5,cln:3.5,leg2:42.4,leg3:31.4,cargo:18,
  vin:"KM8R4DHE3MU205437", url:"https://www.cars.com/vehicledetail/fe3ac346-d27a-45a2-b8f0-b6346345c10c/",lt:"View this listing"},
 {n:"Hyundai Palisade Limited",y:"2020 \u00b7 88k mi \u00b7 captains \u00b7 $19,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:19990,cash:0,apr:.0449,offer:"SA Auto Credit, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond-row captain's chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:22,mpgLab:"22",ins:12000,res:7000,rel:3.5,cln:3.5,leg2:42.4,leg3:31.4,cargo:18,
  vin:"KM8R54HEXLU044290", url:"https://www.cars.com/vehicledetail/09e27fd1-568b-40c6-9caa-e37f63c6727d/",lt:"View this listing"},
 {n:"Chevy Tahoe LT",y:"2027 \u00b7 new \u00b7 captains \u00b7 $69,995",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:69995,cash:0,apr:.0449,offer:"Henna Chevrolet, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release 2nd Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:39000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNS5NKD5VR100323", url:"https://www.cars.com/vehicledetail/7cbac4e3-c65d-48a0-b637-79b0aa5acb92/",lt:"View this listing"},
 {n:"Chevy Tahoe LT",y:"2026 \u00b7 new \u00b7 captains \u00b7 $65,575",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:65575,cash:0,apr:.0449,offer:"Chuck Nash Chevrolet, Buick, GMC, San Marcos \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release Second Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:37500,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNS5NKD9TR469991", url:"https://www.cars.com/vehicledetail/1f148362-8b4f-43d3-a5a2-05a03413b9c0/",lt:"View this listing"},
 {n:"Chevy Tahoe Premier",y:"2025 \u00b7 46k mi \u00b7 captains \u00b7 $56,644",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:56644,cash:0,apr:.0449,offer:"Covert Hutto, Hutto \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond-row captains chairs\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:30000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNS5SRD6SR279911", url:"https://www.cars.com/vehicledetail/baa8e557-92b9-42e8-9ca3-068e399df2d4/",lt:"View this listing"},
 {n:"Chevy Tahoe RST 4WD",y:"2024 \u00b7 62k mi \u00b7 captains \u00b7 $51,129",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:51129,cash:0,apr:.0449,offer:"Covert Hutto, Hutto \u2014 cars.com sweep 4 Dec 2026; listing says \u201cheated second-row bucket seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:25500,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSKRKDXRR164654", url:"https://www.cars.com/vehicledetail/ef245110-57e5-429d-90b7-21ecbd662df6/",lt:"View this listing"},
 {n:"Chevy Tahoe Premier",y:"2023 \u00b7 89k mi \u00b7 captains \u00b7 $33,724",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:33724,cash:0,apr:.0449,offer:"Ford of Boerne, Boerne \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release 2nd Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:15000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSCSKD9PR556459", url:"https://www.cars.com/vehicledetail/552695d7-056e-410e-a50b-e67eda327f56/",lt:"View this listing"},
 {n:"Chevy Tahoe Z71 4WD",y:"2022 \u00b7 96k mi \u00b7 captains \u00b7 $36,672",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36672,cash:0,apr:.0449,offer:"Nissan of Boerne, Boerne \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond row bucket seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:15000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSKPKD6NR312880", url:"https://www.cars.com/vehicledetail/dc4a7fa0-85a0-43c1-917c-26f42eedee16/",lt:"View this listing"},
 {n:"Chevy Suburban LT",y:"2027 \u00b7 new \u00b7 captains \u00b7 $71,390",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:71390,cash:0,apr:.0449,aprByTerm:{36:0},offer:"GM 0% / 36 mo through 4 Jan 2027 (U.S. News, 8 Dec), else RBFCU \u2014 AutoNation Chevrolet West Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSeats; Second Row Bucket\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:40000,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNS5CKD4VR106229", url:"https://www.cars.com/vehicledetail/16cf5aad-4625-409b-bc87-ccb8de95ad0b/",lt:"View this listing"},
 {n:"Chevy Suburban RST 4WD",y:"2026 \u00b7 13k mi \u00b7 captains \u00b7 $69,719",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:69719,cash:0,apr:.0449,offer:"Group 1 Chevrolet Northwest, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSEATS, SECOND ROW BUCKET\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:39500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNS6EK80TR162600", url:"https://www.cars.com/vehicledetail/a04d2879-1c54-418b-9031-8d00cea1658d/",lt:"View this listing"},
 {n:"Chevy Suburban Z71 4WD",y:"2024 \u00b7 43k mi \u00b7 captains \u00b7 $56,819",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:56819,cash:0,apr:.0449,offer:"Cavender Toyota, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release 2nd Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:28500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNSKDKD8RR204927", url:"https://www.cars.com/vehicledetail/1857f186-2c63-494b-a01f-721b19f9207c/",lt:"View this listing"},
 {n:"Chevy Suburban Z71 4WD",y:"2023 \u00b7 54k mi \u00b7 captains \u00b7 $52,723",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:52723,cash:0,apr:.0449,offer:"Covert Chrysler Dodge Jeep & Ram, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond Row Bucket Seats with Power Release\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:24500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNSKDKDXPR481673", url:"https://www.cars.com/vehicledetail/0db983c5-1982-43aa-be82-083de2493bb3/",lt:"View this listing"},
 {n:"GMC Yukon Elevation",y:"2027 \u00b7 new \u00b7 captains \u00b7 $74,125",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:74125,cash:0,apr:.0449,offer:"Chuck Nash Chevrolet, Buick, GMC, San Marcos \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release 2nd Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:41500,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GKS1BKD8VR167523", url:"https://www.cars.com/vehicledetail/c5cf5bba-756f-493a-9dc6-1542edd76cf5/",lt:"View this listing"},
 {n:"GMC Yukon AT4 4WD",y:"2024 \u00b7 53k mi \u00b7 captains \u00b7 $56,009",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:56009,cash:0,apr:.0449,offer:"Covert CDJR Bee Cave, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release Second Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:28000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GKS2CKL0RR249195", url:"https://www.cars.com/vehicledetail/a719638c-cf13-4bcc-be9d-e70cc7f5479b/",lt:"View this listing"},
 {n:"GMC Yukon SLT 4WD",y:"2023 \u00b7 76k mi \u00b7 captains \u00b7 $39,490",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:39490,cash:0,apr:.0449,offer:"Land Rover Boerne, Boerne \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSEATS, SECOND ROW BUCKET\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:18000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GKS2BKD4PR220198", url:"https://www.cars.com/vehicledetail/3edb65bb-6fd6-47f3-b57a-03e5d8fe88af/",lt:"View this listing"},
 {n:"GMC Yukon SLT",y:"2022 \u00b7 92k mi \u00b7 captains \u00b7 $36,629",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36629,cash:0,apr:.0449,offer:"Covert Hutto, Hutto \u2014 cars.com sweep 4 Dec 2026; listing says \u201cpower-release second-row bucket seats\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:15000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GKS1BKDXNR283418", url:"https://www.cars.com/vehicledetail/2d5e9fb3-b6fa-427a-9a9b-f4a4e7c79555/",lt:"View this listing"},
 {n:"GMC Yukon AT4 4WD",y:"2021 \u00b7 75k mi \u00b7 captains \u00b7 $42,023",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:42023,cash:0,apr:.0449,offer:"Covert Chrysler Dodge Jeep & Ram, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond-row bucket seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:16000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GKS2CKD1MR331017", url:"https://www.cars.com/vehicledetail/7eff341f-76bc-460b-8fd4-8b9cf500be6b/",lt:"View this listing"},
 {n:"GMC Yukon Denali",y:"2019 \u00b7 94k mi \u00b7 captains \u00b7 $25,668",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:25668,cash:0,apr:.0449,offer:"SOLD 9 Dec 2026 \u2014 was Mercedes-Benz of Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release 2nd Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:8500,rel:3,cln:3,leg2:39.7,leg3:24.8,cargo:15.3,
  vin:"1GKS1CKJ3KR160129", url:"https://www.cars.com/vehicledetail/13ec60fe-e56e-44c6-a79d-cd0ba3dec53b/",lt:"View this listing"},
 {n:"GMC Yukon XL Denali 4WD",y:"2026 \u00b7 13k mi \u00b7 captains \u00b7 $79,808",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:79808,cash:0,apr:.0449,offer:"Covert Buick GMC Bee Cave, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release 2nd Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:44500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GKS2JKL5TR194979", url:"https://www.cars.com/vehicledetail/fba2fd27-2eed-4189-88ca-8d29f9d4866e/",lt:"View this listing"},
 {n:"GMC Yukon XL SLT 4WD",y:"2024 \u00b7 62k mi \u00b7 captains \u00b7 $50,222",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:50222,cash:0,apr:.0449,offer:"Kia of North Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower-folding third-row and second-row bucket seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:25000,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,roof:"yes",
  vin:"1GKS2GKD8RR184693", url:"https://www.cars.com/vehicledetail/72a7151a-e8d1-4d0a-ad91-34fece0e40f2/",lt:"View this listing"},
 {n:"GMC Yukon XL SLT 4WD",y:"2023 \u00b7 97k mi \u00b7 captains \u00b7 $38,454",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:38454,cash:0,apr:.0449,offer:"Group 1 Toyota North Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSEATS, SECOND ROW BUCKET\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:17500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GKS2GKD5PR103047", url:"https://www.cars.com/vehicledetail/510e9e9f-ce09-470e-b22b-aa2b7e0ec3ea/",lt:"View this listing"},
 {n:"GMC Yukon XL SLT",y:"2022 \u00b7 87k mi \u00b7 captains \u00b7 $36,823",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36823,cash:0,apr:.0449,offer:"AutoNation USA Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSeats; Second Row Bucket\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:15000,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GKS1GKD4NR109311", url:"https://www.cars.com/vehicledetail/57a663d5-868e-4885-819f-2972c83450a2/",lt:"View this listing"},
 {n:"GMC Yukon XL Denali 4WD",y:"2021 \u00b7 81k mi \u00b7 captains \u00b7 $42,900",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:42900,cash:0,apr:.0449,offer:"INFINITI of San Antonio, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPower Release 2nd Row Bucket Seats\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:16500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GKS2JKL2MR334374", url:"https://www.cars.com/vehicledetail/97dc1c61-1001-46c1-81e8-7f853349e4de/",lt:"View this listing"},
 {n:"GMC Yukon XL Denali",y:"2020 \u00b7 70k mi \u00b7 captains \u00b7 $30,129",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:30129,cash:0,apr:.0449,offer:"Covert Hutto, Hutto \u2014 cars.com sweep 4 Dec 2026; listing says \u201cheated second-row bucket seats\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:11000,rel:3,cln:3,leg2:39.7,leg3:34.6,cargo:39.3,
  vin:"1GKS1HKJ6LR210911", url:"https://www.cars.com/vehicledetail/4c5abae8-c105-4edc-bafa-a25e4e817ddf/",lt:"View this listing"},
 {n:"Chevy Traverse RS",y:"2027 \u00b7 new \u00b7 captains \u00b7 $61,644",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:61644,cash:0,apr:.0449,offer:"Group 1 Chevrolet Northwest, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cTurbo Charged, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:11000,res:34500,rel:3,cln:3.5,leg2:38.4,leg3:33.5,cargo:22.9,
  vin:"1GNERLKS4VJ179759", url:"https://www.cars.com/vehicledetail/fc6e9340-74e2-429d-b189-72a9924858f4/",lt:"View this listing"},
 {n:"Chevy Traverse LT Leather",y:"2021 \u00b7 96k mi \u00b7 captains \u00b7 $19,722",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:19722,cash:0,apr:.0449,offer:"EchoPark Automotive San Antonio, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSEATING, 7-PASSENGER (2-2-3)\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:11000,res:7500,rel:3,cln:3.5,leg2:38.4,leg3:33.5,cargo:22.9,
  vin:"1GNERHKW8MJ263243", url:"https://www.cars.com/vehicledetail/3523f951-3a1b-488c-840e-ddcefe6ecefa/",lt:"View this listing"},
 {n:"Chevy Traverse LT Cloth",y:"2020 \u00b7 71k mi \u00b7 captains \u00b7 $18,424",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:18424,cash:0,apr:.0449,offer:"World Car Hyundai South, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond Row Captain's Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:11000,res:6500,rel:3,cln:3.5,leg2:38.4,leg3:33.5,cargo:22.9,
  vin:"1GNERGKW0LJ154090", url:"https://www.cars.com/vehicledetail/47fc4999-a1fe-44b8-b159-d94caf79d305/",lt:"View this listing"},
 {n:"GMC Acadia Elevation",y:"2027 \u00b7 new \u00b7 captains \u00b7 $48,835",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:48835,cash:0,apr:.0449,offer:"Covert Buick GMC Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201c7-Passenger Seating\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:22,mpgLab:"22",ins:11500,res:27500,rel:3,cln:3.5,leg2:41.5,leg3:32.1,cargo:23,
  vin:"1GKENKKS8VJ165690", url:"https://www.cars.com/vehicledetail/fa0bee53-48c4-4ded-b359-3474a053c268/",lt:"View this listing"},
 {n:"GMC Acadia Elevation",y:"2026 \u00b7 24k mi \u00b7 captains \u00b7 $33,500",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:33500,cash:0,apr:.0449,offer:"Seguin Chevrolet, Seguin \u2014 cars.com sweep 4 Dec 2026; listing says \u201c7-Passenger Seating\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:22,mpgLab:"22",ins:11500,res:19000,rel:3,cln:3.5,leg2:41.5,leg3:32.1,cargo:23,
  vin:"1GKENKKS3TJ173466", url:"https://www.cars.com/vehicledetail/97381a87-4981-4b77-9438-103d41feaeaf/",lt:"View this listing"},
 {n:"GMC Acadia Elevation",y:"2025 \u00b7 27k mi \u00b7 captains \u00b7 $32,575",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:32575,cash:0,apr:.0449,offer:"Nissan of Boerne, Boerne \u2014 cars.com sweep 4 Dec 2026; listing says \u201c7-Passenger seating with 3rd row split-bench\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:22,mpgLab:"22",ins:11500,res:17500,rel:3,cln:3.5,leg2:41.5,leg3:32.1,cargo:23,
  vin:"1GKENKRS3SJ167848", url:"https://www.cars.com/vehicledetail/37ec0f34-b295-4ed7-b8a4-c990c46e8769/",lt:"View this listing"},
 {n:"GMC Acadia SLT AWD",y:"2023 \u00b7 61k mi \u00b7 captains \u00b7 $26,883",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:26883,cash:0,apr:.0449,offer:"Group 1 Honda South San Antonio, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cAll Wheel Drive, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"AWD on this car",mpg:23,mpgLab:"23",ins:11500,res:12000,rel:3,cln:3.5,leg2:40.9,leg3:31.7,cargo:12.8,
  vin:"1GKKNUL45PZ220406", url:"https://www.cars.com/vehicledetail/777a34ac-e438-4706-bafe-79dcb25e155b/",lt:"View this listing"},
 {n:"Buick Enclave Sport Touring",y:"2027 \u00b7 new \u00b7 captains \u00b7 $49,079",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:49079,cash:0,apr:.0449,offer:"South San Antonio Buick GMC, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cThis model accommodates 7 passengers\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:12000,res:27000,rel:3,cln:3.5,leg2:41.5,leg3:32.1,cargo:22.9,
  vin:"5GAERBKS3VJ101008", url:"https://www.cars.com/vehicledetail/0d0b8e4e-e27b-4cf0-90dc-933be5624d25/",lt:"View this listing"},
 {n:"Buick Enclave Preferred",y:"2026 \u00b7 24k mi \u00b7 captains \u00b7 $33,916",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:33916,cash:0,apr:.0449,offer:"Group 1 Chevrolet Northwest, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cTrailer Hitch, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:12000,res:18500,rel:3,cln:3.5,leg2:41.5,leg3:32.1,cargo:22.9,
  vin:"5GAERAKS6TJ324599", url:"https://www.cars.com/vehicledetail/f8277ce5-ab41-4320-84d3-2fd21b888a64/",lt:"View this listing"},
 {n:"Buick Enclave Avenir",y:"2024 \u00b7 44k mi \u00b7 captains \u00b7 $34,702",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:34702,cash:0,apr:.0449,offer:"Covert Buick GMC Bee Cave, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201c7-Passenger seating\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:12000,res:17000,rel:3,cln:3.5,leg2:41.5,leg3:32.1,cargo:22.9,
  vin:"5GAERDKW8RJ102336", url:"https://www.cars.com/vehicledetail/5e88741b-573d-406c-adc7-b283b58c610f/",lt:"View this listing"},
 {n:"Buick Enclave Avenir",y:"2020 \u00b7 93k mi \u00b7 captains \u00b7 $19,499",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:19499,cash:0,apr:.0449,offer:"SA Auto Credit, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond-row captain's chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:12000,res:7000,rel:3,cln:3.5,leg2:41.5,leg3:32.1,cargo:22.9,
  vin:"5GAERDKW9LJ293336", url:"https://www.cars.com/vehicledetail/b3031af3-c67a-48aa-b7d9-4c7ae87425f0/",lt:"View this listing"},
 {n:"Buick Enclave Essence",y:"2019 \u00b7 69k mi \u00b7 captains \u00b7 $16,967",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:16967,cash:0,apr:.0449,offer:"San Marcos Toyota, San Marcos \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond-Row Captain's Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:21,mpgLab:"21",ins:12000,res:5500,rel:3,cln:3.5,leg2:41.5,leg3:32.1,cargo:22.9,
  vin:"5GAERBKW4KJ303483", url:"https://www.cars.com/vehicledetail/1487949c-093b-4ee3-a2b9-4da8e8fea19d/",lt:"View this listing"},
 {n:"Nissan Armada SL",y:"2026 \u00b7 24k mi \u00b7 captains \u00b7 $51,074",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:51074,cash:0,apr:.0449,offer:"SOLD 9 Dec 2026 \u2014 was Cavender Nissan of San Marcos, San Marcos \u2014 cars.com sweep 4 Dec 2026; listing says \u201c2nd Row Outboard Captain's Chairs\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:27000,rel:2.5,cln:3,leg2:39.2,leg3:32.9,cargo:20.4,
  vin:"JN8AY3BA0T9016532", url:"https://www.cars.com/vehicledetail/bdc36972-6cc2-4131-9309-ecdf70e5d0ca/",lt:"View this listing"},
 {n:"Nissan Armada SL",y:"2025 \u00b7 22k mi \u00b7 captains \u00b7 $52,696",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:52696,cash:0,apr:.0449,offer:"Mercedes-Benz of South Austin, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cCaptains Chair Seat Package\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:26500,rel:2.5,cln:3,leg2:39.2,leg3:32.9,cargo:20.4,
  vin:"JN8AY3BA6S9001094", url:"https://www.cars.com/vehicledetail/1d2ccf17-3827-439a-af32-442a172965d6/",lt:"View this listing"},
 {n:"Nissan Armada SL",y:"2023 \u00b7 53k mi \u00b7 captains \u00b7 $31,390",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:31390,cash:0,apr:.0449,offer:"Apple Lease Returns, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cupgraded Captain's Chairs Package\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:15,mpgLab:"15",ins:12500,res:13000,rel:2.5,cln:3,leg2:41,leg3:28.4,cargo:16.5,
  vin:"JN8AY2BC5P9180702", url:"https://www.cars.com/vehicledetail/e3c48b23-be59-4d88-95d3-d9f5d9f49559/",lt:"View this listing"},
 {n:"Nissan Armada SL",y:"2022 \u00b7 84k mi \u00b7 captains \u00b7 $23,014",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:23014,cash:0,apr:.0449,offer:"Audi Selma, Selma \u2014 cars.com sweep 4 Dec 2026; listing says \u201cCaptain's chairs package for the second row\u201d; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:15,mpgLab:"15",ins:12500,res:8500,rel:2.5,cln:3,leg2:41,leg3:28.4,cargo:16.5,
  vin:"JN8AY2BA5N9391121", url:"https://www.cars.com/vehicledetail/497725d8-28cf-4b6c-9975-0c0077a4530e/",lt:"View this listing"},
 {n:"Nissan Armada Platinum 4WD",y:"2021 \u00b7 79k mi \u00b7 captains \u00b7 $28,425",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:28425,cash:0,apr:.0449,offer:"CAG - Austin INFINITI, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cCaptain's Chairs Package\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:15,mpgLab:"15",ins:12500,res:10000,rel:2.5,cln:3,leg2:41,leg3:28.4,cargo:16.5,
  vin:"JN8AY2DB0M9792676", url:"https://www.cars.com/vehicledetail/b1b0edc7-1c80-4d51-86b6-7cfe557882e6/",lt:"View this listing"},
 {n:"Nissan Armada SL 4WD",y:"2020 \u00b7 98k mi \u00b7 captains \u00b7 $19,655",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:19655,cash:0,apr:.0449,offer:"Howdy Honda, Austin \u2014 cars.com sweep 4 Dec 2026; listing says \u201cPremium Package, Captains chairs\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:15,mpgLab:"15",ins:12500,res:6500,rel:2.5,cln:3,leg2:41,leg3:28.4,cargo:16.5,
  vin:"JN8AY2NC1L9620209", url:"https://www.cars.com/vehicledetail/3b073f82-5118-4e67-8b22-a5516fd044b0/",lt:"View this listing"},
 {n:"Nissan Pathfinder SL",y:"2026 \u00b7 new \u00b7 captains \u00b7 $36,503",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:36503,cash:0,apr:.0449,offer:"Nissan of Boerne, Boerne \u2014 cars.com sweep 4 Dec 2026; listing says \u201cCaptain's chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:23,mpgLab:"23",ins:11000,res:19500,rel:3,cln:3.5,leg2:35.5,leg3:28,cargo:16.6,
  vin:"5N1DR3CU7TC308823", url:"https://www.cars.com/vehicledetail/6a885a24-43be-4da2-841c-e4305ac6f6c4/",lt:"View this listing"},
 {n:"Nissan Pathfinder SV",y:"2025 \u00b7 25k mi \u00b7 captains \u00b7 $27,998",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:27998,cash:0,apr:.0449,offer:"World Car Hyundai North, San Antonio \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSecond Row Captain's Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:23,mpgLab:"23",ins:11000,res:14000,rel:3,cln:3.5,leg2:35.5,leg3:28,cargo:16.6,
  vin:"5N1DR3BB7SC310523", url:"https://www.cars.com/vehicledetail/301c736f-c156-42e7-9fc3-87c9e459a8da/",lt:"View this listing"},
 {n:"Nissan Pathfinder SV",y:"2024 \u00b7 45k mi \u00b7 captains \u00b7 $24,128",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:24128,cash:0,apr:.0449,offer:"Group 1 Nissan Round Rock, Round Rock \u2014 cars.com sweep 4 Dec 2026; listing says \u201cSV Premium Package, Captains Chairs\u201d; listed price, ask about doc fee",
  awd:"FWD on this car",mpg:23,mpgLab:"23",ins:11000,res:11500,rel:3,cln:3.5,leg2:35.5,leg3:28,cargo:16.6,
  vin:"5N1DR3BB7RC270129", url:"https://www.cars.com/vehicledetail/adcee9ec-0bf9-402d-9169-d6522a292f60/",lt:"View this listing"},
 {n:"Nissan Pathfinder Rock Creek 4WD",y:"2023 \u00b7 52k mi \u00b7 captains \u00b7 $28,456",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:28456,cash:0,apr:.0449,offer:"Group 1 Nissan Round Rock, Round Rock \u2014 cars.com sweep 4 Dec 2026; listing says \u201cCaptains Chairs\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:23,mpgLab:"23",ins:11000,res:12000,rel:3,cln:3.5,leg2:35.5,leg3:28,cargo:16.6,
  vin:"5N1DR3BD6PC216917", url:"https://www.cars.com/vehicledetail/78a06d8c-de18-489b-9c6e-3a03d8291615/",lt:"View this listing"},
 {n:"Nissan Pathfinder Platinum 4WD",y:"2022 \u00b7 98k mi \u00b7 captains \u00b7 $24,795",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:24795,cash:0,apr:.0449,offer:"Toyota of Cedar Park, Cedar Park \u2014 cars.com sweep 4 Dec 2026; listing says \u201cCaptain's chairs\u201d; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:23,mpgLab:"23",ins:11000,res:9500,rel:3,cln:3.5,leg2:35.5,leg3:28,cargo:16.6,
  vin:"5N1DR3DKXNC208005", url:"https://www.cars.com/vehicledetail/d592d56e-3fee-4635-9ffc-ccf60f27bc35/",lt:"View this listing"},
 // Subaru Ascent and Pacifica Hybrid, cars.com sweep 4 Dec 2026: the cheapest
 // captain's-chair car per model year within the Austin–San Antonio corridor.
 {n:"Subaru Ascent Premium",y:"2027 \u00b7 new \u00b7 captains \u00b7 AWD \u00b7 $40,365",cat:"suv",cond:"new",seats:7,row2:"captains",sticker:40365,cash:0,apr:.0449,offer:"Austin Subaru, Austin \u2014 cars.com sweep 4 Dec 2026; listing lists the \u201c2nd Row Captain\u2019s Chairs\u201d option; listed price, ask about doc fee",
  awd:"AWD standard",mpg:21,mpgLab:"21",ins:12000,res:23000,rel:3.5,cln:3.5,leg2:38.6,leg3:31.7,cargo:17.6,
  vin:"4S4WMABDXV3404882", url:"https://www.cars.com/vehicledetail/8b988f11-c58c-4590-8af1-d1ec968189fe/",lt:"View this listing"},
 {n:"Subaru Ascent Premium 7-Passenger",y:"2026 \u00b7 5k mi \u00b7 captains \u00b7 AWD \u00b7 $34,799",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:34799,cash:0,apr:.0449,offer:"Gillman Subaru, Selma \u2014 cars.com sweep 4 Dec 2026; 7-Passenger trim, captains; listed price, ask about doc fee",
  awd:"AWD standard",mpg:21,mpgLab:"21",ins:12000,res:20000,rel:3.5,cln:3.5,leg2:38.6,leg3:31.7,cargo:17.6,
  vin:"4S4WMABD9T3423078", url:"https://www.cars.com/vehicledetail/16687033-c41a-4cb6-8497-2940b70386dc/",lt:"View this listing"},
 {n:"Subaru Ascent Premium 7-Passenger",y:"2025 \u00b7 12k mi \u00b7 captains \u00b7 AWD \u00b7 $29,222",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:29222,cash:0,apr:.0449,offer:"EchoPark, New Braunfels \u2014 cars.com sweep 4 Dec 2026; 7-Passenger trim, captains; listed price, ask about doc fee",
  awd:"AWD standard",mpg:21,mpgLab:"21",ins:12000,res:16000,rel:3.5,cln:3.5,leg2:38.6,leg3:31.7,cargo:17.6,
  vin:"4S4WMADD1S3422678", url:"https://www.cars.com/vehicledetail/bace1d9e-3989-4edd-818e-b65e3608e7d5/",lt:"View this listing"},
 {n:"Subaru Ascent Onyx Edition Limited 7-Passenger",y:"2024 \u00b7 19k mi \u00b7 captains \u00b7 AWD \u00b7 $26,700",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:26700,cash:0,apr:.0449,offer:"AutoSavvy, San Antonio \u2014 cars.com sweep 4 Dec 2026; 7-Passenger trim, captains; listed price, ask about doc fee",
  awd:"AWD standard",mpg:21,mpgLab:"21",ins:12000,res:13500,rel:3.5,cln:3.5,leg2:38.6,leg3:31.7,cargo:17.6,
  vin:"4S4WMAKD0R3451666", url:"https://www.cars.com/vehicledetail/a177add3-d507-4781-b9bd-c0f2451174a1/",lt:"View this listing"},
 {n:"Subaru Ascent Touring 7-Passenger",y:"2023 \u00b7 65k mi \u00b7 captains \u00b7 AWD \u00b7 $25,744",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:25744,cash:0,apr:.0449,offer:"Mac Haik Ford, Georgetown \u2014 cars.com sweep 4 Dec 2026; 7-Passenger trim, captains; listed price, ask about doc fee",
  awd:"AWD standard",mpg:21,mpgLab:"21",ins:12000,res:12000,rel:3.5,cln:3.5,leg2:38.6,leg3:31.7,cargo:17.6,
  vin:"4S4WMAWD3P3422654", url:"https://www.cars.com/vehicledetail/10512576-6fd5-46d1-9237-bad52726e74e/",lt:"View this listing"},
 {n:"Subaru Ascent Touring 7-Passenger",y:"2022 \u00b7 65k mi \u00b7 captains \u00b7 AWD \u00b7 $24,220",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:24220,cash:0,apr:.0449,offer:"Cavender Cadillac, San Antonio \u2014 cars.com sweep 4 Dec 2026; 7-Passenger trim, captains; listed price, ask about doc fee",
  awd:"AWD standard",mpg:21,mpgLab:"21",ins:12000,res:10000,rel:3.5,cln:3.5,leg2:38.6,leg3:31.7,cargo:17.6,
  vin:"4S4WMARD5N3447743", url:"https://www.cars.com/vehicledetail/7bf5534c-0e3c-4076-b378-d1a4009e5d47/",lt:"View this listing"},
 {n:"Pacifica Hybrid Pinnacle",y:"2025 \u00b7 17k mi \u00b7 captains \u00b7 $41,998",cat:"van",cond:"used",seats:7,row2:"captains",sticker:41998,cash:0,apr:.0449,offer:"CarMax Austin North, Austin \u2014 cars.com sweep 4 Dec 2026; plug-in hybrid, captains on every Pacifica Hybrid; listed price, ask about doc fee",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,ins:11500,res:20500,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,vin:"2C4RC1N79SR540031", url:"https://www.cars.com/vehicledetail/aecf7f8c-b11f-4911-8ef2-d40b1c4c5d7e/",lt:"View this listing"},
 {n:"Pacifica Hybrid Select",y:"2024 \u00b7 65k mi \u00b7 captains \u00b7 $21,114",cat:"van",cond:"used",seats:7,row2:"captains",sticker:21114,cash:0,apr:.0449,offer:"Covert Chrysler Dodge Jeep, Austin \u2014 cars.com sweep 4 Dec 2026; plug-in hybrid, captains on every Pacifica Hybrid; listed price, ask about doc fee",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,ins:11500,res:9500,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,vin:"2C4RC1S77RR178943", url:"https://www.cars.com/vehicledetail/91c68f40-9432-4795-9951-44d9ae6f7f12/",lt:"View this listing"},
 {n:"Pacifica Hybrid Limited",y:"2023 \u00b7 75k mi \u00b7 captains \u00b7 $17,020",cat:"van",cond:"used",seats:7,row2:"captains",sticker:17020,cash:0,apr:.0449,offer:"Hill Country Honda, San Antonio \u2014 cars.com sweep 4 Dec 2026; plug-in hybrid, captains on every Pacifica Hybrid; listed price, ask about doc fee",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,ins:11500,res:7000,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,vin:"2C4RC1S79PR626757", url:"https://www.cars.com/vehicledetail/02266f20-52b5-4fc6-a233-b8dea5c48a5a/",lt:"View this listing"},
 {n:"Pacifica Hybrid Limited",y:"2022 \u00b7 60k mi \u00b7 captains \u00b7 $20,766",cat:"van",cond:"used",seats:7,row2:"captains",sticker:20766,cash:0,apr:.0449,offer:"AutoNation Toyota South Austin, Austin \u2014 cars.com sweep 4 Dec 2026; plug-in hybrid, captains on every Pacifica Hybrid; listed price, ask about doc fee",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,ins:11500,res:7500,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,vin:"2C4RC1S76NR234543", url:"https://www.cars.com/vehicledetail/3b8aafe4-93dd-4dbc-88df-9e799c4c685e/",lt:"View this listing"},
 {n:"Pacifica Hybrid Touring L",y:"2021 \u00b7 53k mi \u00b7 captains \u00b7 $20,380",cat:"van",cond:"used",seats:7,row2:"captains",sticker:20380,cash:0,apr:.0449,offer:"AutoNation USA, San Antonio \u2014 cars.com sweep 4 Dec 2026; plug-in hybrid, captains on every Pacifica Hybrid; listed price, ask about doc fee",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,ins:11500,res:7000,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,vin:"2C4RC1L79MR536292", url:"https://www.cars.com/vehicledetail/d74605fa-36d1-49cb-96a1-51b93d765349/",lt:"View this listing"},
 {n:"Pacifica Hybrid Limited",y:"2018 \u00b7 94k mi \u00b7 captains \u00b7 $14,728",cat:"van",cond:"used",seats:7,row2:"captains",sticker:14728,cash:0,apr:.0449,offer:"Covert Buick GMC Bee Cave, Austin \u2014 cars.com sweep 4 Dec 2026; plug-in hybrid, captains on every Pacifica Hybrid; listed price, ask about doc fee",
  awd:"FWD only on hybrid",mpg:30,mpgLab:"82 MPGe",mpgBar:40,kwh100:41,phev:true,charger:true,ins:11500,res:4000,rel:1.5,cln:4.0,
  leg2:39.0,leg3:36.5,cargo:32.3,vin:"2C4RC1N79JR111891", url:"https://www.cars.com/vehicledetail/d2341640-37a1-46cd-82c3-76a93797b214/",lt:"View this listing"},

 // Full-size SUVs under 50k miles and $50k, cars.com sweep 4 Dec 2026 (Austin–San
 // Antonio). Branded-title cars (AutoSavvy) and 8-seat benches were left out.
 {n:"Expedition MAX XLT",y:"2024 \u00b7 45k mi \u00b7 captains \u00b7 RWD \u00b7 $43,216",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:43216,cash:0,apr:.0449,offer:"SOLD 9 Dec 2026 \u2014 was Audi Dominion, San Antonio \u2014 cars.com sweep 4 Dec 2026, under 50k miles and $50k; listing lists \u201c2nd Row Power-Folding Captain\u2019s Chairs\u201d; clean title, no accidents, 1 owner; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:18,mpgLab:"18",ins:13000,res:21000,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:36.0,
  vin:"1FMJK1H84REA81868", url:"https://www.cars.com/vehicledetail/67872cf1-2f49-4bad-8a9f-0ea626b8e8ca/",lt:"View this listing"},
 {n:"GMC Yukon XL SLT",y:"2023 \u00b7 43k mi \u00b7 ask 2nd row \u00b7 2WD \u00b7 $47,946",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:47946,cash:0,apr:.0449,offer:"North Park Toyota, San Antonio \u2014 cars.com sweep 4 Dec 2026, under 50k miles and $50k; clean title, no accidents, 1 owner; listing does not say captains or bench, ask; listed price, ask about doc fee",
  awd:"2WD on this car \u2014 4WD was optional",mpg:17,mpgLab:"17",ins:12500,res:22000,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GKS1GKD3PR465817", url:"https://www.cars.com/vehicledetail/67f6edec-3c17-4fac-9592-f6e511b3cbcc/",lt:"View this listing"},
 {n:"Chevy Suburban LT 4WD",y:"2023 \u00b7 40k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $49,998",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:49998,cash:0,apr:.0449,offer:"CarMax Austin North, Austin \u2014 cars.com sweep 4 Dec 2026, under 50k miles and $50k; CarMax; seating not listed, ask; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:22500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNSKCKD1PR466957", url:"https://www.cars.com/vehicledetail/30b2aa68-410d-4144-bd49-7b6627651ae7/",lt:"View this listing"},
 {n:"Expedition MAX Limited 4WD",y:"2023 \u00b7 49k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $44,475",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:44475,cash:0,apr:.0449,offer:"Elder Mitsubishi, Cedar Park \u2014 cars.com sweep 4 Dec 2026, under 50k miles and $50k; clean title, 1 owner, but an accident is reported; seating not listed; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:18500,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:36.0,
  vin:"1FMJK2A8XPEA38732", url:"https://www.cars.com/vehicledetail/dd9b634c-bf71-43e0-b3e4-e3952c4897de/",lt:"View this listing"},
 {n:"Ford Expedition XLT",y:"2021 \u00b7 31k mi \u00b7 ask 2nd row \u00b7 RWD \u00b7 $34,220",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:34220,cash:0,apr:.0449,offer:"Henna Chevrolet, Austin \u2014 cars.com sweep 4 Dec 2026, under 50k miles and $50k; clean title, no accidents, 1 owner; XLTs often have the 2nd-row bench, ask; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:19,mpgLab:"19",ins:12000,res:13500,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1HT4MEA56069", url:"https://www.cars.com/vehicledetail/2333c27f-4acd-4cc9-8e39-a22f35a7cb7e/",lt:"View this listing"},
 {n:"Jeep Wagoneer Series II 4x4",y:"2023 \u00b7 35k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $42,045",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:42045,cash:0,apr:.0449,offer:"SOLD 9 Dec 2026 \u2014 was San Antonio Dodge Chrysler Jeep Ram, San Antonio \u2014 cars.com sweep 4 Dec 2026, under 50k miles and $50k; clean title, no accidents, 1 owner; seating not listed, ask; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:14000,res:16000,rel:2.0,cln:2.5,leg2:42.7,leg3:36.6,cargo:27.4,
  vin:"1C4SJVBP2PS552367", url:"https://www.cars.com/vehicledetail/b9145cab-c0fc-4d8c-9c67-322a9eba1ab2/",lt:"View this listing"},
 // Facebook Marketplace sweep, 9 Dec 2026 (60 miles of 78130; Suburban, Yukon XL,
 // Expedition MAX and Timberline searched, under 100k miles and $50k). Each is the
 // cheapest qualifier for its model year and beats the card already listed. The
 // 2023 Yukon XL SLT at $43,125 (seating and title not stated) was left out: the
 // $38,454 2023 SLT above has captains confirmed. Expeditions: the 3.5L EcoBoost
 // has a cam-phaser and 10-speed history, so ask for service records.
 {n:"Expedition MAX Limited",y:"2021 · 95k mi · captains · $22,998",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:22998,cash:0,apr:.0449,offer:"SOLD 11 Dec 2026 (marked sold on Facebook) — was Facebook Marketplace, New Braunfels — sweep 9 Dec 2026; captain’s chairs in the photos; clean title; drivetrain not stated, ask; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated — ask",mpg:18,mpgLab:"18",ins:12000,res:8000,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:36.0,
  url:"https://www.facebook.com/marketplace/item/957741920723056/",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 · 73k mi · ask 2nd row · RWD · $39,344",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:39344,cash:0,apr:.0449,offer:"San Antonio dealer on Facebook Marketplace — sweep 9 Dec 2026, still listed at $39,344 on 11 Dec; SEATING DISPUTED: the Facebook description says captain’s chairs, but Autotrader’s equipment list for the same VIN (1FMJK1K88REA48610, Boerne dealer, $39,199, 72,556 mi, 11 Dec 2026) says Equipment Group 301A with a 2nd-row power-folding 40/20/40 leather bench, so check the photos; Carfax 1-owner, clean title; listed price, ask about doc fee; ask for service records: cam phaser and 10-speed history",
  awd:"RWD on this car",mpg:18,mpgLab:"18",ins:13000,res:17800,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:36.0,
  url:"https://www.facebook.com/marketplace/item/1186817727116648/",lt:"View this listing"},
 {n:"Ford Expedition Timberline 4WD",y:"2023 · 86k mi · captains · $42,912",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:42912,cash:0,apr:.0449,offer:"North Austin Nissan on Facebook Marketplace — sweep 9 Dec 2026; captain’s chairs on the dealer’s photo card; clean title; listed price, ask about doc fee; ask for service records: cam phaser and 10-speed history",
  awd:"4WD standard",mpg:17,mpgLab:"17",ins:12500,res:17800,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:20.9,
  url:"https://www.facebook.com/marketplace/item/902759129553125/",lt:"View this listing"},
 {n:"GMC Yukon XL SLT 4WD",y:"2022 · 96k mi · captains · $36,690",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36690,cash:0,apr:.0449,offer:"Facebook Marketplace, New Braunfels — sweep 9 Dec 2026; captain’s chairs in the photos; clean title; engine not stated (SLT came with the 5.3L), confirm it is not the recalled 6.2L",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:14900,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  url:"https://www.facebook.com/marketplace/item/1137131925491013/",lt:"View this listing"},
 {n:"Chevy Suburban Z71 4WD",y:"2023 · 86k mi · ask 2nd row · 5.3L · $43,884",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:43884,cash:0,apr:.0449,offer:"Covert Chevrolet Bastrop on Facebook Marketplace — sweep 9 Dec 2026; 5.3L; seating not stated, ask; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:17500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNSKDKD9PR523640", url:"https://www.facebook.com/marketplace/item/1596738997982083/",lt:"View this listing"},
 {n:"Chevy Suburban RST",y:"2024 · 42k mi · captains · 5.3L · 2WD · $49,926",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:49926,cash:0,apr:.0449,offer:"Covert Chevrolet, Hutto (about 70 mi from New Braunfels), on Facebook Marketplace — sweep 9 Dec 2026; the same truck was on cars.com 4 Dec at $49,629 with an ACCIDENT REPORTED, ask for the report; clean title, 1 owner; listing says “second row bucket”; 5.3L by VIN; $49,926 is the current price (cut from $57,148 on 7 Dec; the $56,126 in the text is out of date); 2WD per the cars.com listing; listed price, ask about doc fee",
  awd:"2WD on this car",mpg:17,mpgLab:"17",ins:12500,res:23600,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNSCEKD1RR102808", url:"https://www.facebook.com/marketplace/item/933728726063524/",lt:"View this listing"},
 {n:"Chevy Suburban LT",y:"2024 · 44k mi · captains · pano roof · 5.3L · RWD · $46,777",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:46777,cash:0,apr:.0449,offer:"EchoPark North Houston (about 180 mi; ask EchoPark New Braunfels about moving it there) — echopark.com 11 Dec 2026; $46,557 + $220 fees; 43,625 mi; options list says second-row power-release buckets and power panoramic dual-pane sunroof; Luxury Package (360 camera, heated 2nd row, power-fold 2nd and 3rd rows, memory, heated wheel) and Driver Alert Package; CARFAX: 1 owner, personal, Texas, dealer oil changes, four new tires Nov 2026, MINOR DAMAGE reported 6/11/2024 (cosmetic per CARFAX), basic warranty expired, powertrain 5 yr/60k runs to about Feb 2029; buying here lets the $8,000 EchoPark Pathfinder offer count as a trade-in, about $500 less sales tax",
  awd:"RWD",mpg:17,mpgLab:"17",ins:12500,res:23600,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNSCCKD2RR159801", url:"https://www.echopark.com/car/1GNSCCKD2RR159801",lt:"View this listing"},

 // Facebook Marketplace sweep, part 2, 9 Dec 2026 (60 miles of 78130): Tahoe,
 // Yukon, regular Expedition, Escalade ESV, Navigator L, plus the bench cars
 // part 1 skipped (benches are allowed now, scored down). Cheapest captains and
 // cheapest bench car per model and year, unless a cheaper one was already
 // listed; seating not shown counts as ask. No real Sequoias under $50k.
 {n:"Chevy Tahoe Z71 4WD",y:"2021 \u00b7 93k mi \u00b7 captains \u00b7 5.3L \u00b7 4WD \u00b7 $36,176",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36176,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Bastrop \u2014 sweep 9 Dec 2026; listing says \u201csecond-row bucket\u201d; title not stated; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:13700,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSKPKD3MR441710", url:"https://www.facebook.com/marketplace/item/1629753378662345/",lt:"View this listing"},
 {n:"Chevy Tahoe LS",y:"2021 \u00b7 94k mi \u00b7 bench 2nd row \u00b7 $29,995",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:29995,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, San Antonio \u2014 sweep 9 Dec 2026; bench in the photos; paid off; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:12500,res:11400,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/2778505725866247/",lt:"View this listing"},
 {n:"Chevy Tahoe LT",y:"2021 \u00b7 97k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 RWD \u00b7 $31,785",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:31785,cash:0,apr:.0449,offer:"Facebook Marketplace, Bluebonnet CDJR dealer, New Braunfels \u2014 sweep 9 Dec 2026; seating not shown, ask; title not stated; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:12100,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/1603624588196749/",lt:"View this listing"},
 {n:"Chevy Tahoe Premier",y:"2023 \u00b7 96k mi \u00b7 captains \u00b7 5.3L \u00b7 2WD \u00b7 $33,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:33990,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Austin \u2014 sweep 9 Dec 2026; captains in the photos; paid off; listed price, ask about doc fee",
  awd:"2WD on this car",mpg:17,mpgLab:"17",ins:12500,res:15300,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSCSKD2PR100979", url:"https://www.facebook.com/marketplace/item/1645623696491229/",lt:"View this listing"},
 {n:"Chevy Tahoe LS",y:"2023 \u00b7 64k mi \u00b7 bench 2nd row \u00b7 5.3L \u00b7 $34,224",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:34224,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Austin \u2014 sweep 9 Dec 2026; bench in the photos; clean title; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:12500,res:15400,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/2497554080741230/",lt:"View this listing"},
 {n:"Chevy Tahoe LT 4WD",y:"2024 \u00b7 65k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $42,526",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:42526,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Castroville \u2014 sweep 9 Dec 2026; seating not shown, ask; title not stated; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:20400,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/1706059447852691/",lt:"View this listing"},
 {n:"Chevy Tahoe LS",y:"2024 \u00b7 19k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 RWD \u00b7 $47,288",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:47288,cash:0,apr:.0449,offer:"Facebook Marketplace, Bluebonnet CDJR dealer, New Braunfels \u2014 sweep 9 Dec 2026; seating not shown, ask (LS is usually a bench); title not stated; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:22700,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSCMKD2RR363990", url:"https://www.facebook.com/marketplace/item/4194942870815155/",lt:"View this listing"},
 {n:"Chevy Tahoe LT",y:"2025 \u00b7 72k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 RWD \u00b7 $43,292",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:43292,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Buda \u2014 sweep 9 Dec 2026; seating not shown, ask; title not stated; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:21600,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNS5NRD2SR211543", url:"https://www.facebook.com/marketplace/item/2263583744570666/",lt:"View this listing"},
 {n:"Chevy Tahoe LT",y:"2025 \u00b7 58k mi \u00b7 bench 2nd row \u00b7 $44,599",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:44599,cash:0,apr:.0449,offer:"Facebook Marketplace, private seller, Boerne \u2014 sweep 9 Dec 2026; bench in the photos; clean title",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:12500,res:22300,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/1513986097289833/",lt:"View this listing"},
 {n:"GMC Yukon AT4 4WD",y:"2021 \u00b7 83k mi \u00b7 captains \u00b7 5.3L \u00b7 4WD \u00b7 $39,967",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:39967,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer-style seller, San Antonio \u2014 sweep 9 Dec 2026; captains in the photos; paid off; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:15200,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/3464215267091467/",lt:"View this listing"},
 {n:"GMC Yukon SLE",y:"2022 \u00b7 93k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 $33,348",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:33348,cash:0,apr:.0449,offer:"Facebook Marketplace, Mac Haik CDJR dealer, Georgetown \u2014 sweep 9 Dec 2026; seating not shown, ask (SLE is usually a bench); title not stated; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:12500,res:13700,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GKS1AKD4NR223788", url:"https://www.facebook.com/marketplace/item/2498359333961618/",lt:"View this listing"},
 {n:"GMC Yukon Denali",y:"2023 \u00b7 34k mi \u00b7 ask 2nd row \u00b7 6.2L \u00b7 RWD \u00b7 $42,995",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:42995,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Austin \u2014 sweep 9 Dec 2026; seating not shown, ask; paid off; 6.2L: get the VIN and check the L87 engine recall at nhtsa.gov/recalls; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:16,mpgLab:"16",ins:12500,res:19300,rel:2.5,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/910803375391973/",lt:"View this listing"},
 {n:"GMC Yukon SLT",y:"2024 \u00b7 88k mi \u00b7 bench 2nd row \u00b7 5.3L \u00b7 $36,621",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:36621,cash:0,apr:.0449,offer:"Facebook Marketplace, private seller, Austin \u2014 sweep 9 Dec 2026; bench in the photos; title not stated",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:12500,res:17600,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/40522294270717527/",lt:"View this listing"},
 {n:"Ford Expedition XLT",y:"2021 \u00b7 72k mi \u00b7 captains \u00b7 $24,900",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:24900,cash:0,apr:.0449,offer:"Facebook Marketplace, private seller, Austin (cash only) \u2014 sweep 9 Dec 2026; captains in the photos (photo looks retouched); paid off \u2014 seller says he repaired accident damage himself: check the title and get an inspection; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:19,mpgLab:"19",ins:12000,res:9500,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  url:"https://www.facebook.com/marketplace/item/1961109355338514/",lt:"View this listing"},
 {n:"Ford Expedition XLT",y:"2022 \u00b7 94k mi \u00b7 bench 2nd row \u00b7 $29,574",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:29574,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Georgetown \u2014 sweep 9 Dec 2026; listing text says bench; title not stated; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:19,mpgLab:"19",ins:12000,res:12100,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1HT9NEA48776", url:"https://www.facebook.com/marketplace/item/29446082705083778/",lt:"View this listing"},
 {n:"Ford Expedition Platinum",y:"2022 \u00b7 80k mi \u00b7 ask 2nd row \u00b7 $36,265",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:36265,cash:0,apr:.0449,offer:"Facebook Marketplace, Mac Haik CDJR dealer, Georgetown \u2014 sweep 9 Dec 2026; seating not shown, ask; title not stated; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:19,mpgLab:"19",ins:12000,res:14900,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1LT4NEA16941", url:"https://www.facebook.com/marketplace/item/2119433038681479/",lt:"View this listing"},
 {n:"Ford Expedition XLT",y:"2023 \u00b7 92k mi \u00b7 ask 2nd row \u00b7 $32,451",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:32451,cash:0,apr:.0449,offer:"Facebook Marketplace, Leif Johnson Ford dealer, Manor \u2014 sweep 9 Dec 2026; seating not shown, ask; title not stated; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:19,mpgLab:"19",ins:12000,res:14600,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1H80PEA26518", url:"https://www.facebook.com/marketplace/item/1145579224899128/",lt:"View this listing"},
 {n:"Ford Expedition XLT",y:"2024 \u00b7 91k mi \u00b7 captains \u00b7 $31,918",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:31918,cash:0,apr:.0449,offer:"Facebook Marketplace, Cecil dealer, Hondo \u2014 sweep 9 Dec 2026; dealer photo caption \u201c2nd Row Buckets\u201d; title not stated; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:19,mpgLab:"19",ins:12000,res:15300,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  url:"https://www.facebook.com/marketplace/item/1669231008049880/",lt:"View this listing"},
 {n:"Escalade ESV Premium Luxury",y:"2021 \u00b7 74k mi \u00b7 captains \u00b7 6.2L \u00b7 RWD \u00b7 $48,393",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:48393,cash:0,apr:.0449,offer:"Facebook Marketplace, Chaparral dealer, Castroville \u2014 sweep 9 Dec 2026; captains with a walkway in the photos; title not stated; 6.2L: get the VIN and check the L87 engine recall at nhtsa.gov/recalls; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:16,mpgLab:"16",ins:15000,res:18400,rel:2.5,cln:3,leg2:41.7,leg3:34.9,cargo:41.5,
  url:"https://www.facebook.com/marketplace/item/3069048213442205/",lt:"View this listing"},
 {n:"Navigator L Reserve",y:"2021 \u00b7 83k mi \u00b7 ask 2nd row \u00b7 $36,393",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:36393,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Austin \u2014 sweep 9 Dec 2026; seating not shown, ask; clean title; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:14500,res:13800,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:34.3,
  url:"https://www.facebook.com/marketplace/item/1640493191114017/",lt:"View this listing"},
 {n:"Navigator L Reserve",y:"2022 \u00b7 81k mi \u00b7 captains \u00b7 $42,745",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:42745,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Austin \u2014 sweep 9 Dec 2026; listing says \u201cup to seven passengers\u201d; clean title; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:14500,res:17500,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:34.3,
  url:"https://www.facebook.com/marketplace/item/4547338262220675/",lt:"View this listing"},
 {n:"Navigator L Reserve",y:"2023 \u00b7 63k mi \u00b7 captains \u00b7 $45,523",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:45523,cash:0,apr:.0449,offer:"Facebook Marketplace, private seller, Lytle \u2014 sweep 9 Dec 2026; captains with a console in the photos; title not stated; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:14500,res:20500,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:34.3,
  url:"https://www.facebook.com/marketplace/item/29068310876193876/",lt:"View this listing"},
 {n:"Chevy Suburban LS",y:"2023 \u00b7 97k mi \u00b7 bench 2nd row \u00b7 5.3L \u00b7 2WD \u00b7 $30,242",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:30242,cash:0,apr:.0449,offer:"SOLD 9 Dec 2026 \u2014 was Facebook Marketplace, private seller, Austin (a dealer also posts it at $33,058) \u2014 sweep 9 Dec 2026; bench in the photos; title not stated; listed price, ask about doc fee",
  awd:"2WD on this car",mpg:17,mpgLab:"17",ins:12500,res:13600,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  url:"https://www.facebook.com/marketplace/item/1396026395947331/",lt:"View this listing"},
 {n:"Chevy Suburban",y:"2024 \u00b7 81k mi \u00b7 bench 2nd row \u00b7 5.3L \u00b7 RWD \u00b7 $39,520",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:39520,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Austin \u2014 sweep 9 Dec 2026; listing says \u201cup to 8\u201d; clean title; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:19000,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  url:"https://www.facebook.com/marketplace/item/1828302414842381/",lt:"View this listing"},
 {n:"Chevy Suburban LT",y:"2025 \u00b7 60k mi \u00b7 bench 2nd row \u00b7 $47,223",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:47223,cash:0,apr:.0449,offer:"Facebook Marketplace, Camden dealer, San Antonio \u2014 sweep 9 Dec 2026; bench in the photos; clean title; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:12500,res:23600,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  url:"https://www.facebook.com/marketplace/item/2138163313739826/",lt:"View this listing"},
 {n:"GMC Yukon XL SLT diesel",y:"2021 \u00b7 86k mi \u00b7 bench 2nd row \u00b7 3.0L diesel \u00b7 2WD \u00b7 $39,990",cat:"suv",diesel:true,cond:"used",seats:8,row2:"bench",sticker:39990,cash:0,apr:.0449,offer:"Facebook Marketplace, dealer, Austin \u2014 sweep 9 Dec 2026; photo caption says bench; title not stated; listed price, ask about doc fee",
  awd:"2WD on this car",mpg:22,mpgLab:"22",ins:12500,res:15200,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  url:"https://www.facebook.com/marketplace/item/2014614519227353/",lt:"View this listing"},
 {n:"Expedition MAX XLT",y:"2024 \u00b7 76k mi \u00b7 bench 2nd row \u00b7 $34,950",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:34950,cash:0,apr:.0449,offer:"Facebook Marketplace, private seller, Lytle \u2014 sweep 9 Dec 2026; listing says \u201cup to eight\u201d; title not stated; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:13000,res:16800,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36.0,
  url:"https://www.facebook.com/marketplace/item/2745183455900699/",lt:"View this listing"},

 // cars.com and Carvana sweep, 9 Dec 2026 (evening): used full-size SUVs within
 // 50 driving miles of 78130, 2021+, under 50k miles (Carvana: its captain’s-chair
 // filter, any miles) and under $60k. Cheapest new car per model and year;
 // seating counts as captains only when the listing says so plainly.
 {n:"Chevy Suburban Z71 4WD",y:"2023 \u00b7 45k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $46,700",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:46700,cash:0,apr:.0449,offer:"San Antonio dealer on cars.com \u2014 sweep 9 Dec 2026; seating not clear on the listing, ask; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:21000,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNSKDKL0PR293882", url:"https://www.cars.com/vehicledetail/c181894f-c50c-4d2e-911a-ac626ad56d98/",lt:"View this listing"},
 {n:"Chevy Suburban Z71 4WD",y:"2024 \u00b7 39k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 4WD \u00b7 $54,725",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:54725,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; listing mentions both buckets and a bench, ask; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:26300,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNSKDKD5RR167187", url:"https://www.cars.com/vehicledetail/fc538e45-4b44-46f3-82f4-596b85298109/",lt:"View this listing"},
 {n:"Chevy Suburban LS",y:"2025 \u00b7 33k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 $51,995",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:51995,cash:0,apr:.0449,offer:"New Braunfels dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed; LS is usually a bench, ask; listed price, ask about doc fee",
  awd:"RWD on this car \u2014 NHTSA decodes the VIN as 4x2",mpg:17,mpgLab:"17",ins:13000,res:26000,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNS5BRDXSR149484", url:"https://www.cars.com/vehicledetail/472d448d-11d9-4fe1-961d-7fb3067c3f15/",lt:"View this listing"},
 {n:"Chevy Suburban LT Duramax",y:"2025 \u00b7 26k mi \u00b7 captains \u00b7 3.0L diesel \u00b7 RWD \u00b7 $55,220",cat:"suv",diesel:true,cond:"used",seats:7,row2:"captains",sticker:55220,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; GM window sticker (MSRP $72,985): Comfort Package (heated 2nd-row captain\u2019s chairs, power-fold 3rd row, 10-speaker Bose surround, heated wheel, memory seat), panoramic sunroof, Max Trailering, Radiant Red; 23 mpg; diesel engine warranty 5 yr/100k (the transmission stays at 5 yr/60k); listed price, ask about doc fee",
  awd:"RWD on this car",mpg:23,mpgLab:"23",ins:13000,res:27600,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,roof:"dual",
  vin:"1GNS5CR83SR261634", url:"https://www.cars.com/vehicledetail/0ec5bc77-8dba-4d6f-8bd2-295db154bec9/",lt:"View this listing"},
 {n:"Chevy Suburban LS",y:"2026 \u00b7 38k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 RWD \u00b7 $55,675",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:55675,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed; LS is usually a bench, ask; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:13500,res:30600,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GNS5BKD9TR210500", url:"https://www.cars.com/vehicledetail/98ac0a4d-4faa-4907-8a76-5f3954e8f554/",lt:"View this listing"},
 {n:"Chevy Tahoe LS",y:"2023 \u00b7 43k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 $39,998",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:39998,cash:0,apr:.0449,offer:"San Antonio dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed; LS is usually a bench, ask; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:12500,res:18000,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSCMKDXPR527810", url:"https://www.cars.com/vehicledetail/b792a2b0-0441-4a48-af85-4e123cbf1bf8/",lt:"View this listing"},
 {n:"Chevy Tahoe Z71 4WD",y:"2023 \u00b7 46k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 4WD \u00b7 $50,125",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:50125,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; listing mentions both buckets and a bench, ask; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:22600,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSKPKD4PR503149", url:"https://www.cars.com/vehicledetail/2f988ef1-dc77-4f55-9ac8-6b3aa6b62e38/",lt:"View this listing"},
 {n:"Chevy Tahoe LT",y:"2024 \u00b7 40k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 RWD \u00b7 $44,766",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:44766,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed, ask; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:21500,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSCNKD5RR193470", url:"https://www.cars.com/vehicledetail/4b23f844-6014-4e50-8a83-d0f6e4b92947/",lt:"View this listing"},
 {n:"Chevy Tahoe Premier",y:"2025 \u00b7 48k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 RWD \u00b7 $48,770",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:48770,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed; Premier usually has captains, ask; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:13000,res:24400,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNS5SRDXSR214169", url:"https://www.cars.com/vehicledetail/d0531164-0082-46b7-ab97-457df69adcbc/",lt:"View this listing"},
 {n:"GMC Yukon SLE",y:"2023 \u00b7 35k mi \u00b7 ask 2nd row \u00b7 RWD \u00b7 $43,998",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:43998,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed; SLE is usually a bench, ask; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:19800,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GKS1AKD5PR509801", url:"https://www.cars.com/vehicledetail/4e8cdd8c-2c9c-4355-b796-2ce1d71f3f46/",lt:"View this listing"},
 {n:"GMC Yukon Denali 4WD",y:"2023 \u00b7 47k mi \u00b7 captains \u00b7 6.2L \u00b7 4WD \u00b7 $54,996",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:54996,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; listing says captain\u2019s chairs / buckets; 6.2L: check the L87 engine recall by VIN at nhtsa.gov/recalls; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:16,mpgLab:"16",ins:12500,res:24700,rel:2.5,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GKS2DKL8PR247729", url:"https://www.cars.com/vehicledetail/877334ec-6b54-4745-baf3-3706b5a46644/",lt:"View this listing"},
 {n:"GMC Yukon XL AT4 4WD",y:"2024 \u00b7 46k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 4WD \u00b7 $57,995",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:57995,cash:0,apr:.0449,offer:"New Braunfels dealer on cars.com \u2014 sweep 9 Dec 2026; listing mentions both buckets and a bench, ask; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:17,mpgLab:"17",ins:12500,res:27800,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  vin:"1GKS2HKDXRR285045", url:"https://www.cars.com/vehicledetail/f8b75f8a-9ff9-4e3b-a754-012fd0b6c77f/",lt:"View this listing"},
 {n:"Ford Expedition XLT 4WD",y:"2021 \u00b7 39k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $38,998",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:38998,cash:0,apr:.0449,offer:"San Antonio dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed, ask; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:19,mpgLab:"19",ins:12000,res:14800,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1JT9MEA05872", url:"https://www.cars.com/vehicledetail/272dbd02-36f7-4a6c-a9dd-8e301d61ef6d/",lt:"View this listing"},
 {n:"Ford Expedition Timberline 4WD",y:"2022 \u00b7 29k mi \u00b7 captains \u00b7 4WD \u00b7 $48,500",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:48500,cash:0,apr:.0449,offer:"Seguin dealer on cars.com \u2014 sweep 9 Dec 2026; listing says captain\u2019s chairs / buckets; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:19,mpgLab:"19",ins:12000,res:19900,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1RT0NEA28737", url:"https://www.cars.com/vehicledetail/5d41de4c-8f38-47e5-ab87-1ec1e5024ea9/",lt:"View this listing"},
 {n:"Ford Expedition XLT 4WD",y:"2023 \u00b7 49k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $35,275",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:35275,cash:0,apr:.0449,offer:"San Antonio dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed, ask; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:19,mpgLab:"19",ins:12000,res:15900,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1J83PEA01042", url:"https://www.cars.com/vehicledetail/d3f82543-0823-46ea-9553-0b4b4fdeb14c/",lt:"View this listing"},
 {n:"Ford Expedition Limited",y:"2024 \u00b7 3k mi \u00b7 ask 2nd row \u00b7 RWD \u00b7 $45,000",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:45000,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; only 3,245 miles; seating not listed, ask; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:19,mpgLab:"19",ins:12000,res:21600,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1K88REB17807", url:"https://www.cars.com/vehicledetail/871a6d68-18e1-40c3-a62c-a9ccbabf5110/",lt:"View this listing"},
 {n:"Ford Expedition Active 4WD",y:"2025 \u00b7 46k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $50,218",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:50218,cash:0,apr:.0449,offer:"Boerne dealer on cars.com \u2014 sweep 9 Dec 2026; listing mentions both buckets and a bench, ask; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:19,mpgLab:"19",ins:12000,res:25100,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:21.6,
  vin:"1FMJU1J84SEA44068", url:"https://www.cars.com/vehicledetail/46dc81c4-08e2-4964-949c-48185d27b287/",lt:"View this listing"},
 {n:"Ford Expedition Active",y:"2026 \u00b7 26k mi \u00b7 captains \u00b7 RWD \u00b7 $56,896",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:56896,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; listing says captain\u2019s chairs / buckets; redesigned 2025 body; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:19,mpgLab:"19",ins:12000,res:31300,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:21.6,
  vin:"1FMJU1H85TEA24239", url:"https://www.cars.com/vehicledetail/3ebd49e4-bc98-4954-8958-2fc54ea878b3/",lt:"View this listing"},
 {n:"Expedition MAX Limited 4WD",y:"2023 \u00b7 44k mi \u00b7 captains \u00b7 4WD \u00b7 $40,000",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:40000,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; listing says captain\u2019s chairs / buckets; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:18000,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  vin:"1FMJK2A86PEA66303", url:"https://www.cars.com/vehicledetail/b8669e2b-a98a-42d3-825c-5bcdd3232690/",lt:"View this listing"},
 {n:"Expedition MAX Platinum (branded title)",y:"2024 \u00b7 40k mi \u00b7 totaled, branded title \u00b7 ask 2nd row \u00b7 4WD \u00b7 $49,608",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:49608,cash:0,apr:.0449,offer:"AutoSavvy, Austin \u2014 no-haggle; $233 dealer fees included. BRANDED TITLE: AutoSavvy\u2019s own page says the price reflects a branded title (checked 9 Dec 2026). Ask what happened and for the repair records, get it inspected, check your insurer will give full coverage. Panoramic roof per AutoSavvy; 2nd-row seating not stated; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:19000,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK1M80REA24217", url:"https://www.autosavvy.com/inventory/1fmjk1m80rea24217/",lt:"View this listing"},
 {n:"Toyota Sequoia Platinum 4WD",y:"2023 \u00b7 45k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $58,998",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:58998,cash:0,apr:.0449,offer:"San Antonio dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed; Platinum usually has captains, ask; 2023+ Sequoia has a small cargo area behind row three; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:21,mpgLab:"21",ins:14000,res:26500,rel:3.5,cln:3,leg2:39.2,leg3:33.7,cargo:11.5,
  vin:"7SVAAABA7PX012778", url:"https://www.cars.com/vehicledetail/9e3f5c93-79d2-4d34-915b-858b55d210b5/",lt:"View this listing"},
 {n:"Nissan Armada SV",y:"2022 \u00b7 21k mi \u00b7 ask 2nd row \u00b7 5.6L V8 \u00b7 RWD \u00b7 $32,749",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:32749,cash:0,apr:.0449,offer:"Boerne dealer on cars.com \u2014 sweep 9 Dec 2026; listing mentions both buckets and a bench, ask; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:15,mpgLab:"15",ins:12500,res:13400,rel:2.5,cln:3,leg2:41,leg3:28.4,cargo:16.5,
  vin:"JN8AY2ACXN9161691", url:"https://www.cars.com/vehicledetail/c55fad01-63d5-4d90-9c5e-d5931b48d8c1/",lt:"View this listing"},
 {n:"Nissan Armada SV",y:"2026 \u00b7 19k mi \u00b7 bench 2nd row \u00b7 RWD \u00b7 $45,082",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:45082,cash:0,apr:.0449,offer:"San Antonio dealer on cars.com \u2014 sweep 9 Dec 2026; listing says bench / 8 seats; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:18,mpgLab:"18",ins:13000,res:24800,rel:2.5,cln:3,leg2:39.2,leg3:32.9,cargo:20.4,
  vin:"JN8AY3AD4T9321060", url:"https://www.cars.com/vehicledetail/f690359c-fff9-42aa-9dfa-993459d850f8/",lt:"View this listing"},
 {n:"Escalade ESV Luxury",y:"2022 \u00b7 44k mi \u00b7 ask 2nd row \u00b7 6.2L \u00b7 RWD \u00b7 $54,944",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:54944,cash:0,apr:.0449,offer:"San Antonio dealer on cars.com \u2014 sweep 9 Dec 2026; seating not listed, ask; 6.2L: check the L87 engine recall by VIN at nhtsa.gov/recalls; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:16,mpgLab:"16",ins:15000,res:22500,rel:2.5,cln:3,leg2:41.7,leg3:34.9,cargo:41.5,
  vin:"1GYS3JKL5NR343980", url:"https://www.cars.com/vehicledetail/9ec18afc-a32c-4f60-8748-be5edd41f205/",lt:"View this listing"},
 {n:"Lincoln Navigator Reserve",y:"2023 \u00b7 44k mi \u00b7 ask 2nd row \u00b7 RWD \u00b7 $48,989",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:48989,cash:0,apr:.0449,offer:"San Antonio dealer on cars.com \u2014 sweep 9 Dec 2026; regular length; seating not listed, ask; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:18,mpgLab:"18",ins:14500,res:22000,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:19.3,
  vin:"5LMJJ2KGXPEL03851", url:"https://www.cars.com/vehicledetail/a5cbfed3-1b86-44ea-93ca-eda40150bf15/",lt:"View this listing"},
 {n:"Lincoln Navigator Reserve 4x4",y:"2024 \u00b7 41k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $55,448",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:55448,cash:0,apr:.0449,offer:"Austin dealer on cars.com \u2014 sweep 9 Dec 2026; regular length; seating not listed, ask; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:14500,res:26600,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:19.3,
  vin:"5LMJJ2LG6REL08319", url:"https://www.cars.com/vehicledetail/7a282754-9234-4e2d-8568-4b9b772e88eb/",lt:"View this listing"},
 {n:"Nissan Armada Platinum",y:"2023 \u00b7 62k mi \u00b7 captains \u00b7 $36,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36590,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; Carvana\u2019s captain\u2019s-chair filter; free shipping",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:15,mpgLab:"15",ins:12500,res:16500,rel:2.5,cln:3,leg2:41,leg3:28.4,cargo:16.5,
  url:"https://www.carvana.com/vehicle/4809264",lt:"View this listing"},
 {n:"GMC Yukon XL Denali",y:"2022 \u00b7 38k mi \u00b7 captains \u00b7 6.2L \u00b7 $49,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:49990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; Carvana\u2019s captain\u2019s-chair filter; free shipping; 6.2L: check the L87 engine recall by VIN at nhtsa.gov/recalls",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:16,mpgLab:"16",ins:12500,res:20500,rel:2.5,cln:3,leg2:42,leg3:36.7,cargo:41.5,
  url:"https://www.carvana.com/vehicle/4902782",lt:"View this listing"},
 {n:"Nissan Armada SL",y:"2024 \u00b7 42k mi \u00b7 captains \u00b7 $35,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:35990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; Carvana\u2019s captain\u2019s-chair filter; free shipping",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:15,mpgLab:"15",ins:12500,res:17300,rel:2.5,cln:3,leg2:41,leg3:28.4,cargo:16.5,
  url:"https://www.carvana.com/vehicle/4984276",lt:"View this listing"},
 {n:"Ford Expedition Limited",y:"2024 \u00b7 80k mi \u00b7 captains \u00b7 $36,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; Carvana\u2019s captain\u2019s-chair filter; free shipping; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:19,mpgLab:"19",ins:12000,res:17800,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  url:"https://www.carvana.com/vehicle/4807273",lt:"View this listing"},
 {n:"Chevy Tahoe High Country",y:"2021 \u00b7 53k mi \u00b7 captains \u00b7 6.2L \u00b7 $47,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:47990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; Carvana\u2019s captain\u2019s-chair filter; free shipping; 6.2L: check the L87 engine recall by VIN at nhtsa.gov/recalls",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:16,mpgLab:"16",ins:12500,res:18200,rel:2.5,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.carvana.com/vehicle/4975632",lt:"View this listing"},
 {n:"Nissan Armada Platinum",y:"2024 \u00b7 67k mi \u00b7 captains \u00b7 $36,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:36990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; Carvana\u2019s captain\u2019s-chair filter; free shipping",
  awd:"RWD on this car \u2014 NHTSA decodes the VIN as 4x2",mpg:15,mpgLab:"15",ins:12500,res:17800,rel:2.5,cln:3,leg2:41,leg3:28.4,cargo:16.5,
  vin:"JN8AY2DA4R9416397", url:"https://www.carvana.com/vehicle/4980988",lt:"View this listing"},
 {n:"Ford Expedition Platinum",y:"2022 \u00b7 91k mi \u00b7 captains \u00b7 $35,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:35990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; Carvana\u2019s captain\u2019s-chair filter; free shipping; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:19,mpgLab:"19",ins:12000,res:14800,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  url:"https://www.carvana.com/vehicle/4928262",lt:"View this listing"},

 // Facebook sweep 4 (scraper), 9 Dec 2026: 2024+, under 50k miles, up to $60k,
 // listed in the last 7 days. Hutto cars left out (too far, Cody 9 Dec).
 {n:"Ford Expedition Active",y:"2026 \u00b7 300 mi \u00b7 ask 2nd row \u00b7 $59,003",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:59003,cash:0,apr:.0449,offer:"Facebook Marketplace, Bluebonnet Ford Lincoln, New Braunfels \u2014 sweep 9 Dec 2026; 300 miles, near-new; seating not stated, ask; clean title; listed price, ask about doc fee",
  awd:"RWD on this car \u2014 NHTSA decodes the VIN as 4x2",mpg:19,mpgLab:"19",ins:12000,res:32500,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:21.6,
  vin:"1FMJU1H80TEA36489", url:"https://www.facebook.com/marketplace/item/1850644659539562/",lt:"View this listing"},
 {n:"Expedition MAX Platinum",y:"2024 \u00b7 26k mi \u00b7 ask 2nd row \u00b7 $56,875",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:56875,cash:0,apr:.0449,offer:"Johnson Sewell Ford, Marble Falls \u2014 Ford Blue Certified, CARFAX one-owner, dealer fees included, $499 theft protection added (Autotrader, 9 Dec 2026); power moonroof; 2nd-row seating not stated, ask; clean title; same truck as the $57,599 Austin post of 7 Dec; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"RWD on this car",mpg:18,mpgLab:"18",ins:13000,res:27300,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"yes",
  vin:"1FMJK1L83REA72599", url:"https://www.facebook.com/marketplace/item/1160690259941716/",lt:"View this listing"},
 {n:"Chevy Tahoe LS",y:"2024 \u00b7 41k mi \u00b7 ask 2nd row \u00b7 5.3L \u00b7 $43,472",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:43472,cash:0,apr:.0449,offer:"Facebook Marketplace, Leif Johnson Ford, Manor \u2014 sweep 9 Dec 2026; seating not stated; LS is usually a bench, ask; title not stated; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:12500,res:20900,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  vin:"1GNSCMKD0RR250720", url:"https://www.facebook.com/marketplace/item/1345511454327877/",lt:"View this listing"},
 {n:"Chevy Tahoe LS",y:"2025 \u00b7 11k mi \u00b7 bench 2nd row \u00b7 5.3L \u00b7 $50,157",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:50157,cash:0,apr:.0449,offer:"Facebook Marketplace, Zane Thrash dealer, Bastrop \u2014 sweep 9 Dec 2026; listing says seating for up to eight (bench); clean title; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:17,mpgLab:"17",ins:13000,res:25100,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,
  url:"https://www.facebook.com/marketplace/item/3774462072701370/",lt:"View this listing"},
 {n:"Lincoln Navigator Reserve",y:"2024 \u00b7 28k mi \u00b7 captains \u00b7 $60,000",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:60000,cash:0,apr:.0449,offer:"Facebook Marketplace, private seller, San Antonio \u2014 sweep 9 Dec 2026; listing says captain seats; not stated whether it is the long L, ask; ask for service records: cam phaser and 10-speed history; listed price, ask about doc fee",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:14500,res:28800,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:19.3,
  url:"https://www.facebook.com/marketplace/item/1459838865712772/",lt:"View this listing"},
 {n:"Lincoln Navigator Reserve 4x4",y:"2024 \u00b7 46k mi \u00b7 captains \u00b7 4WD \u00b7 $55,298",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:55298,cash:0,apr:.0449,offer:"Bluebonnet Ford Lincoln, New Braunfels \u2014 dealer site 9 Dec 2026; regular length (not the L); captain\u2019s chairs and sunroof per listing; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:14500,res:26500,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:19.3,roof:"yes",
  vin:"5LMJJ2LG9REL01574", url:"https://www.bbmotors.com/used-New+Braunfels-2024-Lincoln-Navigator-Reserve-5LMJJ2LG9REL01574",lt:"View this listing"},
 // Autotrader, used 2024+ Expedition MAX within 100 mi of 78130, 9 Dec 2026 (late).
 {n:"Expedition MAX Active",y:"2025 \u00b7 21k mi \u00b7 captains \u00b7 sunroof \u00b7 RWD \u00b7 $55,210",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:55210,cash:0,apr:.0449,offer:"Northside Ford, San Antonio (stock 164780A; also on Northside Chevrolet\u2019s site; not certified; the salesperson says it was the dealership manager\u2019s family\u2019s truck, serviced at the dealership, so ask for the service history, 9 Dec 2026) \u2014 $54,985 + $225 doc fee, dealer site 9 Dec 2026; listing says 2nd-row power-folding captain\u2019s chairs, 7 seats, panoramic Vista Roof; no accidents, one owner; Equipment Group 202A Touring per Ford\u2019s order guide: ActiveX front and 2nd rows, heated front seats (2nd row not heated), vinyl 3rd row, 6 speakers (no B&O on Active), BlueCruise hardware with a 90-day trial; Ford has not released this VIN\u2019s window sticker; redesigned 2025 generation; space from Ford\u2019s 2025 spec sheet; dealer fees included",
  awd:"RWD on this car",mpg:19,mpgLab:"19",ins:13000,res:27600,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:36.1,roof:"dual",
  vin:"1FMJK1H82SEA14269", url:"https://www.nsford.com/inventory/used-2025-ford-expedition-max-active-rwd-4d-sport-utility-1fmjk1h82sea14269/",lt:"View this listing"},
 {n:"Expedition MAX Platinum",y:"2026 \u00b7 31k mi \u00b7 captains \u00b7 sunroof \u00b7 $62,125",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:62125,cash:0,apr:.0449,offer:"San Antonio dealer (78223) \u2014 Autotrader 9 Dec 2026; listing says 2nd-row captain\u2019s chairs and Vista Roof; one owner, no accidents; four more 2026 MAX Platinums from the same seller at $63,125\u2014$65,125 with 19\u201426k mi, likely ex-fleet, ask; redesigned 2025 generation; space from Ford\u2019s 2025 spec sheet",
  awd:"4WD on this car \u2014 NHTSA decodes the VIN as 4x4",mpg:18,mpgLab:"18",ins:13000,res:34200,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:36.1,roof:"dual",
  vin:"1FMJK1M87TEA22665", url:"https://www.autotrader.com/cars-for-sale/vehicle/798127321",lt:"View this listing"},
 {n:"Expedition MAX King Ranch",y:"2024 \u00b7 61k mi \u00b7 ask 2nd row \u00b7 sunroof \u00b7 $54,104",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:54104,cash:0,apr:.0449,offer:"Leif Johnson Ford, Austin \u2014 Autotrader 9 Dec 2026; Ford Blue Certified, one owner, no accidents; 1st and 2nd row sunroof; 2nd-row seating not stated, ask; dealer fees included; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car \u2014 NHTSA decodes the VIN as 4x4",mpg:18,mpgLab:"18",ins:13000,res:24800,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK1P81REA77066", url:"https://www.autotrader.com/cars-for-sale/vehicle/792813984",lt:"View this listing"},
 {n:"Expedition MAX Limited 4WD",y:"2024 \u00b7 66k mi \u00b7 bench 2nd row \u00b7 sunroof \u00b7 4WD \u00b7 $45,867",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:45867,cash:0,apr:.0449,offer:"Devine dealer \u2014 Autotrader 9 Dec 2026; Ford Blue Certified, one owner, no accidents; panoramic Vista Roof; listing says 2nd-row 40/20/40 bench; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:21000,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK2A8XREA63455", url:"https://www.autotrader.com/cars-for-sale/vehicle/797387159",lt:"View this listing"},
 {n:"Expedition MAX XLT",y:"2024 \u00b7 76k mi \u00b7 ask 2nd row \u00b7 $34,950",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:34950,cash:0,apr:.0449,offer:"Devine dealer \u2014 Autotrader 9 Dec 2026; Ford Blue Certified; listing names both captain\u2019s chairs and a bench, ask; no sunroof listed; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:13000,res:16000,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  vin:"1FMJK1H80REA43554", url:"https://www.autotrader.com/cars-for-sale/vehicle/797684991",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 \u00b7 68k mi \u00b7 bench 2nd row \u00b7 sunroof \u00b7 RWD \u00b7 $36,114",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:36114,cash:0,apr:.0449,offer:"Killeen Ford, Killeen \u2014 Autotrader 9 Dec 2026; Ford Blue Certified, one owner, no accidents; power moonroof; listing says 2nd-row 40/20/40 leather bench; dealer fees included; ask for service records: cam phaser and 10-speed history",
  awd:"RWD on this car",mpg:18,mpgLab:"18",ins:13000,res:16500,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"yes",
  vin:"1FMJK1K8XREA50276", url:"https://www.autotrader.com/cars-for-sale/vehicle/795337451",lt:"View this listing"},
 {n:"Expedition MAX XLT",y:"2024 \u00b7 60k mi \u00b7 ask 2nd row \u00b7 $35,275",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:35275,cash:0,apr:.0449,offer:"San Antonio dealer \u2014 Autotrader 9 Dec 2026; ACCIDENT OR DAMAGE REPORTED; one owner; listing names both captain\u2019s chairs and a bench, ask; no sunroof listed; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car \u2014 NHTSA decodes the VIN as 4x4",mpg:18,mpgLab:"18",ins:13000,res:16100,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  vin:"1FMJK1J85REA78178", url:"https://www.autotrader.com/cars-for-sale/vehicle/792569308",lt:"View this listing"},
 // Local dealer sweep (New Braunfels, San Marcos, Seguin, San Antonio), 9 Dec 2026.
 {n:"GMC Yukon SLT",y:"2024 \u00b7 27k mi \u00b7 captains \u00b7 RWD \u00b7 $51,995",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:51995,cash:0,apr:.0449,offer:"Seguin dealer \u2014 Autotrader 9 Dec 2026; SLT Premium Package; captain\u2019s chairs and sunroof per listing; regular length, not XL",
  awd:"RWD on this car",mpg:17,mpgLab:"17",ins:12500,res:23400,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,roof:"yes",
  vin:"1GKS1BKD0RR348847", url:"https://www.autotrader.com/cars-for-sale/vehicle/797984271",lt:"View this listing"},
 {n:"Toyota Sequoia Platinum",y:"2024 \u00b7 miles not listed \u00b7 captains \u00b7 $59,943",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:59943,cash:0,apr:.0449,offer:"San Marcos Toyota, San Marcos \u2014 dealer site 9 Dec 2026; $59,718 + $225 doc; Platinum has captain\u2019s chairs and a panoramic roof; miles hidden on their site, ask; not on Autotrader",
  awd:"4WD on this car (VIN)",mpg:21,mpgLab:"21",ins:13500,res:36000,rel:3.5,cln:3,leg2:39.2,leg3:33.7,cargo:11.5,roof:"yes",
  vin:"7SVAAABA0RX029635", url:"https://www.sanmarcostoyota.com/auto/used-2024-toyota-sequoia-platinum/126982322/",lt:"View this listing"},
 {n:"Toyota Sequoia Platinum",y:"2024 \u00b7 20k mi \u00b7 captains \u00b7 RWD \u00b7 $62,220",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:62220,cash:0,apr:.0449,offer:"San Antonio dealer (American Auto Brokers) \u2014 Autotrader 9 Dec 2026",
  awd:"RWD on this car",mpg:21,mpgLab:"21",ins:13500,res:37300,rel:3.5,cln:3,leg2:39.2,leg3:33.7,cargo:11.5,roof:"yes",
  vin:"7SVAAAAA6RX002702", url:"https://www.autotrader.com/cars-for-sale/vehicle/791256943",lt:"View this listing"},
 {n:"Toyota Sequoia Capstone",y:"2024 \u00b7 36k mi \u00b7 captains \u00b7 RWD \u00b7 $64,241",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:64241,cash:0,apr:.0449,offer:"North Park Lexus, San Antonio \u2014 Autotrader 9 Dec 2026; top trim",
  awd:"RWD on this car",mpg:21,mpgLab:"21",ins:13500,res:38500,rel:3.5,cln:3,leg2:39.2,leg3:33.7,cargo:11.5,roof:"yes",
  vin:"7SVAAAAA7RX002577", url:"https://www.autotrader.com/cars-for-sale/vehicle/791611538",lt:"View this listing"},
 {n:"Toyota Sequoia Limited",y:"2024 \u00b7 36k mi \u00b7 ask 2nd row \u00b7 RWD \u00b7 $60,990",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:60990,cash:0,apr:.0449,offer:"Shottenkirk Toyota San Antonio \u2014 Autotrader 9 Dec 2026; Toyota certified; sunroof per listing; seating not stated",
  awd:"RWD on this car",mpg:21,mpgLab:"21",ins:13500,res:36600,rel:3.5,cln:3,leg2:39.2,leg3:33.7,cargo:11.5,roof:"yes",
  vin:"7SVAAAAA8RX002488", url:"https://www.autotrader.com/cars-for-sale/vehicle/794226251",lt:"View this listing"},
 {n:"Expedition MAX XLT",y:"2024 \u00b7 67k mi \u00b7 bench 2nd row \u00b7 cloth \u00b7 $39,776",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:39776,cash:0,apr:.0449,offer:"Bluebonnet Ford, New Braunfels \u2014 dealer site 9 Dec 2026; 8-passenger cloth; twin moonroof per the earlier private listing; price includes their $499 Care Package; the same truck was a private Facebook listing at $39,500 (1 owner, no accidents per seller, twin moonroof)",
  awd:"RWD on this car \u2014 NHTSA decodes the VIN as 4x2",mpg:19,mpgLab:"19",ins:12500,res:19900,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK1H8XREA07970", url:"https://www.bbmotors.com/used-New+Braunfels-2024-Ford-Expedition+Max-XLT-1FMJK1H8XREA07970",lt:"View this listing"},
 // Northside Chevrolet, San Antonio (mynschevy.com), 9 Dec 2026: every used
 // full-size SUV 2024 or newer on its site (21 used full-size in all; the 2019-23
 // ones were left out). The Z71 was seen in person; its equipment is from GM's
 // window sticker. Prices include the $225 doc fee.
 {n:"Chevy Suburban Z71 4WD",y:"2024 \u00b7 40k mi \u00b7 captains \u00b7 certified \u00b7 5.3L \u00b7 4WD \u00b7 $56,602",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:56602,cash:0,apr:.0449,offer:"ACCIDENT on its history report (Cody, at the dealer, 9 Dec 2026), passed on. Northside Chevrolet, San Antonio (stock 288287A; website says GM certified, the window card does not, ask for the paperwork; seen in person 9 Dec 2026) \u2014 $56,377 + $225 doc fee; GM window sticker (MSRP $76,380): Luxury Package (heated 2nd-row captain\u2019s chairs, power-fold 3rd row, 360 camera, memory, heated wheel), Driver Alert Package, panoramic sunroof, Max Trailering, Bose 9-speaker, 10.2in screen; no adaptive cruise; 16 mpg; gas powertrain warranty 5 yr/60k, ask what certification adds",
  awd:"4WD on this car",mpg:16,mpgLab:"16",ins:12500,res:25500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,roof:"dual",
  vin:"1GNSKDKDXRR222345", url:"https://www.mynschevy.com/inventory/certified-used-2024-chevrolet-suburban-z71-four-wheel-drive-suv-1gnskdkdxrr222345/",lt:"View this listing"},
 {n:"GMC Yukon XL AT4 4WD",y:"2024 \u00b7 26k mi \u00b7 captains \u00b7 5.3L \u00b7 4WD \u00b7 $62,075",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:62075,cash:0,apr:.0449,offer:"Northside Chevrolet, San Antonio \u2014 $61,850 + $225 doc fee, dealer site 9 Dec 2026; listing says second-row power bucket seats with power release, dual-pane panoramic sunroof, Bose 9-speaker, perforated leather; Summit White",
  awd:"4WD on this car",mpg:16,mpgLab:"16",ins:12500,res:30000,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,roof:"dual",
  vin:"1GKS2HKD3RR300467", url:"https://www.mynschevy.com/inventory/used-2024-gmc-yukon-xl-at4-four-wheel-drive-suv-1gks2hkd3rr300467/",lt:"View this listing"},
 {n:"Chevy Suburban Premier",y:"2025 \u00b7 32k mi \u00b7 captains \u00b7 certified \u00b7 6.2L \u00b7 RWD \u00b7 $69,223",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:69223,cash:0,apr:.0449,offer:"Northside Chevrolet, San Antonio (GM certified) \u2014 $68,998 + $225 doc fee, dealer site 9 Dec 2026; listing says power-release 2nd-row bucket seats, sunroof, Bose 10-speaker CenterPoint, perforated leather; 6.2L: check the L87 engine recall by VIN at nhtsa.gov/recalls",
  awd:"RWD on this car",mpg:16,mpgLab:"16",ins:13000,res:29500,rel:3,cln:3,leg2:42,leg3:36.7,cargo:41.5,roof:"dual",
  vin:"1GNS5FRLXSR178658", url:"https://www.mynschevy.com/inventory/certified-used-2025-chevrolet-suburban-premier-rear-wheel-drive-suv-1gns5frlxsr178658/",lt:"View this listing"},
 {n:"Chevy Tahoe High Country Duramax",y:"2024 \u00b7 72k mi \u00b7 captains \u00b7 3.0L diesel \u00b7 4WD \u00b7 $52,424",cat:"suv",diesel:true,cond:"used",seats:7,row2:"captains",sticker:52424,cash:0,apr:.0449,offer:"Northside Chevrolet, San Antonio \u2014 $52,199 + $225 doc fee, dealer site 9 Dec 2026; listing says rear bucket seats, sunroof, perforated leather; over 70k miles and regular length",
  awd:"4WD on this car",mpg:22,mpgLab:"22",ins:12500,res:20500,rel:3,cln:3,leg2:42,leg3:34.9,cargo:25.5,roof:"yes",
  vin:"1GNSKTKT6RR302095", url:"https://www.mynschevy.com/inventory/used-2024-chevrolet-tahoe-high-country-four-wheel-drive-suv-1gnsktkt6rr302095/",lt:"View this listing"},
 {n:"Cadillac Escalade Premium Luxury",y:"2024 \u00b7 35k mi \u00b7 captains \u00b7 6.2L \u00b7 RWD \u00b7 standard length \u00b7 $69,092",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:69092,cash:0,apr:.0449,offer:"Northside Chevrolet, San Antonio \u2014 $68,867 + $225 doc fee, dealer site 9 Dec 2026; listing says second-row bucket seats with power release, sunroof; standard length, not the ESV; 6.2L: check the L87 engine recall by VIN at nhtsa.gov/recalls",
  awd:"RWD on this car",mpg:16,mpgLab:"16",ins:15000,res:31000,rel:2.5,cln:3,leg2:41.7,leg3:34.9,cargo:25.5,roof:"yes",
  vin:"1GYS3CKL8RR319187", url:"https://www.mynschevy.com/inventory/used-2024-cadillac-escalade-rwd-premium-luxury-rear-wheel-drive-suv-1gys3ckl8rr319187/",lt:"View this listing"},
 // 2025-26 MAX Active comparisons for the Northside offer page, Autotrader 9 Dec 2026.
 {n:"Expedition MAX Active",y:"2025 \u00b7 53k mi \u00b7 ask 2nd row \u00b7 RWD \u00b7 $50,233",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:50233,cash:0,apr:.0449,offer:"Pleasanton dealer \u2014 Autotrader 9 Dec 2026; one owner, no accidents; seating and sunroof not checked",
  awd:"RWD on this car",mpg:19,mpgLab:"19",ins:13000,res:25100,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:36.1,
  vin:"1FMJK1H80SEA36089", url:"https://www.autotrader.com/cars-for-sale/vehicle/797177048",lt:"View this listing"},
 {n:"Expedition MAX Active",y:"2025 \u00b7 32k mi \u00b7 ask 2nd row \u00b7 RWD \u00b7 $51,113",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:51113,cash:0,apr:.0449,offer:"Conroe dealer (Houston area) \u2014 Autotrader 9 Dec 2026; one owner, no accidents; seating and sunroof not checked",
  awd:"RWD on this car",mpg:19,mpgLab:"19",ins:13000,res:25600,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:36.1,
  vin:"1FMJK1H85SEA29462", url:"https://www.autotrader.com/cars-for-sale/vehicle/786469346",lt:"View this listing"},
 {n:"Expedition MAX Active",y:"2025 \u00b7 22k mi \u00b7 ask 2nd row \u00b7 4WD \u00b7 $55,218",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:55218,cash:0,apr:.0449,offer:"Houston dealer \u2014 Autotrader 9 Dec 2026; one owner, no accidents; seating and sunroof not checked",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:27600,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:36.1,
  vin:"1FMJK1J82SEA38968", url:"https://www.autotrader.com/cars-for-sale/vehicle/793684244",lt:"View this listing"},
 {n:"Expedition MAX Active",y:"2025 \u00b7 14k mi \u00b7 ask 2nd row \u00b7 RWD \u00b7 $54,777",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:54777,cash:0,apr:.0449,offer:"Plano dealer \u2014 Autotrader 9 Dec 2026; one owner, no accidents; seating and sunroof not checked",
  awd:"RWD on this car",mpg:19,mpgLab:"19",ins:13000,res:27400,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:36.1,
  vin:"1FMJK1H81SEA56416", url:"https://www.autotrader.com/cars-for-sale/vehicle/796562919",lt:"View this listing"},
 {n:"Expedition MAX Active",y:"2026 \u00b7 2k mi \u00b7 ask 2nd row \u00b7 $64,308",cat:"suv",cond:"used",seats:8,row2:"ask",sticker:64308,cash:0,apr:.0449,offer:"Dealer about 99 mi away \u2014 Autotrader 9 Dec 2026; nearly new; seating and sunroof not checked",
  awd:"RWD on this car \u2014 the listing says rear-wheel drive",mpg:18,mpgLab:"18",ins:13000,res:35400,rel:2.5,cln:3,leg2:41.1,leg3:36.5,cargo:36.1,
  vin:"1FMJK1H81TEA20002", url:"https://www.autotrader.com/cars-for-sale/vehicle/770735687",lt:"View this listing"},
 // Carvana 2024 Expedition sweep (captain’s-chair filter) and Autotrader dealer search
 // within 75 mi of 78130, 9 Dec 2026 (evening).
 {n:"Expedition MAX Limited",y:"2024 \u00b7 55k mi \u00b7 captains \u00b7 sunroof \u00b7 RWD \u00b7 $41,990 \u00b7 +$1,590 shipping",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:41990,ship:1590,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof confirmed in Carvana\u2019s photos; fixed price, 7-day return; ask for service records: cam phaser and 10-speed history",
  awd:"RWD on this car",mpg:18,mpgLab:"18",ins:13000,res:19200,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK1K81REA67287", url:"https://www.carvana.com/vehicle/4804196",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 \u00b7 52k mi \u00b7 captains \u00b7 sunroof \u00b7 RWD \u00b7 $43,590 \u00b7 +$1,290 shipping",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:43590,ship:1290,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof confirmed in Carvana\u2019s photos; fixed price, 7-day return; ask for service records: cam phaser and 10-speed history",
  awd:"RWD on this car",mpg:18,mpgLab:"18",ins:13000,res:19900,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK1K84REA26636", url:"https://www.carvana.com/vehicle/4935449",lt:"View this listing"},
 {n:"Expedition MAX Limited 4WD",y:"2024 \u00b7 57k mi \u00b7 captains \u00b7 sunroof \u00b7 4WD \u00b7 $44,990 \u00b7 +$690 shipping",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:44990,ship:690,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof confirmed in Carvana\u2019s photos; fixed price, 7-day return; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:20600,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK2A82REA67774", url:"https://www.carvana.com/vehicle/4896187",lt:"View this listing"},
 {n:"Expedition MAX Limited 4WD",y:"2024 \u00b7 54k mi \u00b7 captains \u00b7 sunroof \u00b7 4WD \u00b7 $47,990 \u00b7 +$990 shipping",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:47990,ship:990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof confirmed in Carvana\u2019s photos; fixed price, 7-day return; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:22000,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK2A84REA45355", url:"https://www.carvana.com/vehicle/4921537",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 \u00b7 63k mi \u00b7 captains \u00b7 $43,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:43990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof listed but not checked in photos; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car \u2014 NHTSA decodes the VIN as 4x4",mpg:18,mpgLab:"18",ins:13000,res:20100,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  vin:"1FMJK2A84REA31682", url:"https://www.carvana.com/vehicle/4884378",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 \u00b7 61k mi \u00b7 captains \u00b7 $40,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:40590,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof listed but not checked in photos; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"RWD on this car \u2014 NHTSA decodes the VIN as 4x2",mpg:18,mpgLab:"18",ins:13000,res:18600,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  vin:"1FMJK1K84REA66215", url:"https://www.carvana.com/vehicle/4846282",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 \u00b7 75k mi \u00b7 captains \u00b7 $40,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:40590,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof listed but not checked in photos; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:13000,res:18600,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  url:"https://www.carvana.com/vehicle/4915842",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 \u00b7 81k mi \u00b7 captains \u00b7 $39,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:39990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof listed but not checked in photos; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:13000,res:18300,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  url:"https://www.carvana.com/vehicle/4967776",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 \u00b7 72k mi \u00b7 captains \u00b7 $41,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:41990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof listed but not checked in photos; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:13000,res:19200,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  url:"https://www.carvana.com/vehicle/4972465",lt:"View this listing"},
 {n:"Expedition MAX Limited",y:"2024 \u00b7 74k mi \u00b7 captains \u00b7 $41,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:41990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof listed but not checked in photos; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD or RWD, not stated \u2014 ask",mpg:18,mpgLab:"18",ins:13000,res:19200,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  url:"https://www.carvana.com/vehicle/4973280",lt:"View this listing"},
 {n:"Expedition MAX Limited 4WD",y:"2024 \u00b7 75k mi \u00b7 captains \u00b7 4WD \u00b7 $41,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:41590,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; sunroof listed but not checked in photos; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:19000,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  vin:"1FMJK2A85REA62486", url:"https://www.carvana.com/vehicle/4917449",lt:"View this listing"},
 {n:"Expedition MAX Platinum 4WD",y:"2024 \u00b7 83k mi \u00b7 captains \u00b7 4WD \u00b7 $48,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:48590,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; captain\u2019s chairs per Carvana\u2019s filter and feature list; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:22200,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,
  vin:"1FMJK1M89REA01034", url:"https://www.carvana.com/vehicle/4837791",lt:"View this listing"},
 {n:"Expedition MAX Platinum 4WD",y:"2024 \u00b7 36k mi \u00b7 captains \u00b7 sunroof \u00b7 4WD \u00b7 $56,923",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:56923,cash:0,apr:.0449,offer:"Covert Ford, Hutto \u2014 Autotrader 9 Dec 2026; listing says second-row captain\u2019s chairs and panoramic roof; no accidents, one owner per the listing; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car",mpg:18,mpgLab:"18",ins:13000,res:26000,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:36,roof:"dual",
  vin:"1FMJK1M8XREA18165", url:"https://www.autotrader.com/cars-for-sale/vehicle/795786794",lt:"View this listing"},
 {n:"Ford Expedition Limited",y:"2024 \u00b7 30k mi \u00b7 captains \u00b7 $50,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:50990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; regular length, not a MAX; captain\u2019s chairs per Carvana\u2019s filter and feature list; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car \u2014 NHTSA decodes the VIN as 4x4",mpg:19,mpgLab:"19",ins:12500,res:22100,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU2A83REA65302", url:"https://www.carvana.com/vehicle/4884426",lt:"View this listing"},
 {n:"Ford Expedition Limited",y:"2024 \u00b7 28k mi \u00b7 captains \u00b7 $50,590",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:50590,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; regular length, not a MAX; captain\u2019s chairs per Carvana\u2019s filter and feature list; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"4WD on this car \u2014 NHTSA decodes the VIN as 4x4",mpg:19,mpgLab:"19",ins:12500,res:21900,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU2A81REA56713", url:"https://www.carvana.com/vehicle/4854677",lt:"View this listing"},
 {n:"Ford Expedition Limited",y:"2024 \u00b7 67k mi \u00b7 captains \u00b7 $38,990",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:38990,cash:0,apr:.0449,offer:"Carvana \u2014 sweep 9 Dec 2026; regular length, not a MAX; captain\u2019s chairs per Carvana\u2019s filter and feature list; shipping not checked; ask for service records: cam phaser and 10-speed history",
  awd:"RWD on this car \u2014 NHTSA decodes the VIN as 4x2",mpg:19,mpgLab:"19",ins:12500,res:16900,rel:2.5,cln:3,leg2:41.5,leg3:36.1,cargo:20.9,
  vin:"1FMJU1K83REA35502", url:"https://www.carvana.com/vehicle/4904601",lt:"View this listing"},

 // Facebook Marketplace, sent by Cody as screenshots 7 Dec 2026. No listing links
 // came with them, so the links are Marketplace searches; message the seller.
 {n:"Expedition MAX XLT",y:"2024 \u00b7 66k mi \u00b7 1 owner \u00b7 bench 2nd row \u00b7 RWD \u00b7 private seller \u00b7 $39,500 OBO",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:39500,cash:0,apr:.0449,offer:"SOLD 9 Dec 2026 \u2014 now on Bluebonnet Ford\u2019s lot at $39,776 (same VIN) \u2014 was Facebook Marketplace, New Braunfels, private seller \u2014 cut from $41,500, or best offer; seller lists a clean title, 1 owner and paid off (no lien, so the title is in hand), verify by VIN; seller says (7 Dec 2026) bought new at 3 miles, no accidents, no CARFAX in hand; CARFAX plate search (TX TNB6691, 7 Dec 2026) confirms a 2024 Expedition MAX XLT with 14 history records and puts similar vehicles at $32,640\u2013$40,070, so the asking price is near the top; report not bought; black leather, heated and cooled front seats, sunroof, ceramic tint, new Toyo Open Country tyres; seller says the 60k service is done (transmission, coolant, brake and differential fluids), ask for the receipts; 2nd row is the bench (8 seats), confirmed 7 Dec 2026; VIN 1FMJK1H8XREA07970 decodes (NHTSA vPIC) as a 4x2 MAX XLT, 3.5 EcoBoost, built at Kentucky Truck; a FAXVIN decode lists 8 seats and about $63,140 original MSRP (Ford has not released the window sticker for this VIN); factory 5-year/60,000-mile powertrain cover has run out on miles; seller's interior photos 7 Dec 2026: 12-inch screen and digital cluster (an upper XLT package), glass roof reaching over the 2nd row, leather in all three rows, rubber floor and cargo liners; wear on the steering wheel and driver's floor fits 66k miles; NHTSA VIN check 7 Dec 2026: 1 unrepaired recall, 26V368 (centre-console chrome can peel to a sharp edge; remedy expected Q1 2027, free at a Ford dealer); the engine cup-plug (24V851, 25V198) and brake-line (25V314) recalls are not open on this VIN; private sale, so Texas taxes the higher of the price or 80% of standard presumptive value",
  awd:"RWD on this car \u2014 NHTSA decodes the VIN as 4x2",mpg:18,mpgLab:"18",ins:13000,res:18000,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:36.0,roof:"dual",
  vin:"1FMJK1H8XREA07970", url:"https://www.facebook.com/share/1JEtLTRSxF/",lt:"View this listing"},
 {n:"Rivian R1S Adventure",y:"2023 \u00b7 51,658 mi \u00b7 Quad-Motor, Large pack \u00b7 $52,792",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:52792,cash:0,apr:.0449,offer:"City Limits Subaru, Buda \u2014 via Facebook Marketplace, listed 5 days before 7 Dec 2026; seven seats means the 2nd-row bench, like every R1S before 2027; Green over Black; listed price, ask about doc fee",
  awd:"AWD standard",kwh100:49,mpgLab:"69 MPGe",mpgBar:34,ev:true,charger:true,ins:16000,res:16500,rel:2.0,cln:4.0,
  leg2:37.6,leg3:32.8,cargo:17.7,vin:"7PDSGABA1PN009280",
  url:"https://www.facebook.com/marketplace/search/?query=2023%20Rivian%20R1S%20Adventure%20Buda",lt:"Find on Marketplace"},

 // Widened 5 Dec 2026: benches are welcome now, and so is any age, as long as
 // the odometer is under 100,000. Every one of these is a market estimate on a
 // brand search page, not a VIN: re-price on a real listing before driving out.
 // Captain's-chair nameplates that were simply missing:
 {n:"Lincoln Aviator Reserve AWD",y:"2022 \u00b7 ~48k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:36590,cash:0,apr:.0449,offer:"Captains optional on Reserve, check the car; CR rates its reliability among the worst here",
  awd:"AWD standard on this build",mpg:20,mpgLab:"20",ins:12500,res:15000,rel:1.5,cln:3.0,leg2:39.0,leg3:29.2,cargo:18.3,roof:"dual",
  url:"https://www.carvana.com/cars/lincoln-aviator",lt:"Browse listings"},
 {n:"Cadillac XT6 Premium Luxury AWD",y:"2022 \u00b7 ~45k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:32590,cash:0,apr:.0449,offer:"IIHS TSP+; captains optional, check the car; 12.6 cu ft behind row three",
  awd:"AWD standard on this build",mpg:20,mpgLab:"20",ins:12000,res:13000,rel:3.0,cln:3.0,leg2:39.1,leg3:29.5,cargo:12.6,roof:"ask",
  url:"https://www.carvana.com/cars/cadillac-xt6",lt:"Browse listings"},
 {n:"Cadillac Escalade Premium Luxury 4WD",y:"2021 \u00b7 ~62k mi \u00b7 standard length",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:56590,cash:0,apr:.0449,offer:"The short Escalade: same 34.9in third row as the ESV, 16 cu ft less boot",
  awd:"4WD standard on this build",mpg:16,mpgLab:"16",ins:15000,res:24000,rel:2.5,cln:3.0,leg2:41.7,leg3:34.9,cargo:25.5,roof:"yes",
  url:"https://www.carvana.com/cars/cadillac-escalade",lt:"Browse listings"},
 {n:"Lincoln Navigator Reserve 4x4",y:"2021 \u00b7 ~60k mi \u00b7 standard length",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:44590,cash:0,apr:.0449,offer:"The short Navigator; 8-seat bench was optional, check the car",
  awd:"4WD standard on this build",mpg:18,mpgLab:"18",ins:14500,res:18500,rel:2.5,cln:3.0,leg2:41.5,leg3:36.1,cargo:19.3,roof:"dual",
  url:"https://www.carvana.com/cars/lincoln-navigator",lt:"Browse listings"},
 {n:"Lexus RX 350L AWD",y:"2021 \u00b7 ~50k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:36590,cash:0,apr:.0449,offer:"Lexus reliability, a 23.5in third row and 6 cu ft of boot; captains optional",
  awd:"AWD standard on this build",mpg:21,mpgLab:"21",ins:11500,res:19000,rel:4.5,cln:3.5,leg2:38.0,leg3:23.5,cargo:6.0,roof:"yes",
  url:"https://www.carvana.com/cars/lexus-rx",lt:"Browse listings"},
 {n:"Santa Fe XL Limited Ultimate AWD",y:"2019 \u00b7 ~78k mi \u00b7 market estimate",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:19590,cash:0,apr:.0449,offer:"Palisade's predecessor; captains on some Limited Ultimates, check; auto braking only with the Tech package",
  awd:"AWD standard on this build",mpg:20,mpgLab:"20",ins:9000,res:7000,rel:3.5,cln:3.5,leg2:41.3,leg3:31.5,cargo:13.5,roof:"dual",
  url:"https://www.carvana.com/cars/hyundai-santa-fe-xl",lt:"Browse listings"},
 // Bench-only nameplates, ruled out until now for having no captain's chairs:
 {n:"Mitsubishi Outlander SEL S-AWC",y:"2023 \u00b7 ~35k mi \u00b7 bench 2nd row",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:24590,cash:0,apr:.0449,offer:"The one you asked about: 18.7in third row, kids only; 10yr/100k powertrain is first-owner only",
  awd:"AWD standard on this build",mpg:26,mpgLab:"26",ins:9000,res:11500,rel:3.5,cln:3.5,leg2:37.3,leg3:18.7,cargo:11.7,roof:"ask",
  url:"https://www.carvana.com/cars/mitsubishi-outlander",lt:"Browse listings"},
 {n:"Mitsubishi Outlander PHEV SEL",y:"2023 \u00b7 ~30k mi \u00b7 bench 2nd row",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:27590,cash:0,apr:.0449,offer:"38 miles on the battery, then 26 mpg; the third row is the same 19in shelf",
  awd:"AWD standard on this build",mpg:26,mpgLab:"64 MPGe",mpgBar:38,kwh100:52,phev:true,charger:true,ins:9500,res:11000,rel:3.0,cln:3.5,leg2:37.3,leg3:19.1,cargo:11.7,roof:"ask",
  url:"https://www.carvana.com/cars/mitsubishi-outlander",lt:"Browse listings"},
 {n:"Audi Q7 45 TFSI Premium Plus",y:"2022 \u00b7 ~45k mi \u00b7 bench 2nd row",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:33590,cash:0,apr:.0449,offer:"Fixed three-place bench; third row is knees-to-chin; dealer-priced repairs",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:12500,res:13500,rel:2.5,cln:3.0,leg2:38.8,leg3:29.9,cargo:14.2,roof:"dual",
  url:"https://www.carvana.com/cars/audi-q7",lt:"Browse listings"},
 {n:"Land Rover Discovery P300 HSE",y:"2021 \u00b7 ~45k mi \u00b7 bench 2nd row",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:33590,cash:0,apr:.0449,offer:"11.1in on air suspension, best for the beach here; worst reliability record here, check it has the third row",
  awd:"AWD standard on this build",mpg:21,mpgLab:"21",ins:13500,res:11500,rel:1.5,cln:3.0,leg2:37.4,leg3:33.5,cargo:9.1,roof:"dual",
  url:"https://www.carvana.com/cars/land-rover-discovery",lt:"Browse listings"},
 {n:"Genesis GV80 3.5T Advanced AWD",y:"2022 \u00b7 ~40k mi \u00b7 bench 2nd row",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:43590,cash:0,apr:.0449,offer:"Third row only on the 3.5T Advanced and up, check the car; the US never got the six-seat version",
  awd:"AWD standard on this build",mpg:20,mpgLab:"20",ins:13000,res:20000,rel:3.0,cln:3.5,leg2:38.6,leg3:30.3,cargo:11.6,roof:"dual",
  url:"https://www.carvana.com/cars/genesis-gv80",lt:"Browse listings"},
 // The bench Hondas. Every Honda already here has captains or a lift-out middle
 // seat; these are the cheaper eight-seaters that the old rule kept off.
 {n:"Honda Pilot Sport AWD",y:"2023 \u00b7 ~45k mi \u00b7 8 seats",cat:"suv",cond:"used",seats:8,row2:"flex",sticker:32590,cash:0,apr:.0449,offer:"Market estimate; the 2023-on Pilot's middle seat lifts out and stows under the boot floor; no sunroof on Sport",
  awd:"AWD standard on this build",mpg:21,mpgLab:"21",ins:10500,res:17000,rel:4.0,cln:3.5,leg2:40.8,leg3:32.5,cargo:18.6,roof:"no",
  url:"https://www.carvana.com/cars/honda-pilot",lt:"Browse listings"},
 {n:"Honda Pilot EX-L AWD",y:"2019 \u00b7 ~72k mi \u00b7 bench 2nd row \u00b7 8 seats",cat:"suv",cond:"used",seats:8,row2:"bench",sticker:22590,cash:0,apr:.0449,offer:"Market estimate; the common eight-seat Pilot, a fixed bench; six-speed on EX-L, not the troubled nine-speed",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:9500,res:9500,rel:3.5,cln:3.5,leg2:38.4,leg3:31.9,cargo:16.5,roof:"yes",
  url:"https://www.carvana.com/cars/honda-pilot",lt:"Browse listings"},
 {n:"Honda Odyssey EX",y:"2015 \u00b7 ~95k mi \u00b7 old body style \u00b7 8 seats",cat:"van",cond:"used",seats:8,row2:"flex",sticker:15590,cash:0,apr:.0449,offer:"Market estimate; under 100k miles is rare at this age; middle seat lifts out on this generation, check it is in the van; no automatic braking",
  awd:"No AWD offered",mpg:22,mpgLab:"22",ins:8000,res:5000,rel:3.0,cln:3.5,leg2:40.9,leg3:38.1,cargo:38.4,roof:"no",
  url:"https://www.carvana.com/cars/honda-odyssey",lt:"Browse listings"},
 // Older generations, now in because benches and small third rows are, or
 // because a low-mileage one turns up under the 100,000 cap:
 {n:"Chrysler Town & Country Touring",y:"2016 \u00b7 ~85k mi \u00b7 Stow 'n Go buckets",cat:"van",cond:"used",seats:7,row2:"captains",sticker:13590,cash:0,apr:.0449,offer:"The Grand Caravan's twin, better trimmed; no automatic braking at all",
  awd:"No AWD offered",mpg:20,mpgLab:"20",ins:8000,res:4000,rel:2.0,cln:4.0,leg2:36.5,leg3:32.7,cargo:33.0,roof:"ask",
  url:"https://www.carvana.com/cars/chrysler-town-and-country",lt:"Browse listings"},
 {n:"Kia Sedona EX",y:"2017 \u00b7 ~80k mi \u00b7 market estimate",cat:"van",cond:"used",seats:7,row2:"ask",sticker:15590,cash:0,apr:.0449,offer:"Older Sedona; 7- or 8-seat depending on the car, check",
  awd:"No AWD offered",mpg:21,mpgLab:"21",ins:8000,res:5500,rel:3.0,cln:3.5,leg2:40.4,leg3:31.5,cargo:33.9,roof:"ask",
  url:"https://www.carvana.com/cars/kia-sedona",lt:"Browse listings"},
 {n:"Toyota Highlander XLE AWD",y:"2019 \u00b7 ~60k mi \u00b7 old body style",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:26590,cash:0,apr:.0449,offer:"Captains standard on XLE; 27.7in third row; the V6 before the eight-speed trouble",
  awd:"AWD standard on this build",mpg:22,mpgLab:"22",ins:9500,res:13000,rel:4.5,cln:3.5,leg2:38.4,leg3:27.7,cargo:13.8,roof:"yes",
  url:"https://www.carvana.com/cars/toyota-highlander",lt:"Browse listings"},
 {n:"Ford Explorer XLT 4WD",y:"2019 \u00b7 ~65k mi \u00b7 old body style",cat:"suv",cond:"used",seats:7,row2:"ask",sticker:20590,cash:0,apr:.0449,offer:"Cheap and roomy for its age; internal water pump on the 3.5 V6, and no standard auto braking",
  awd:"4WD standard on this build",mpg:19,mpgLab:"19",ins:9500,res:8000,rel:2.5,cln:3.0,leg2:39.5,leg3:32.0,cargo:21.0,roof:"ask",
  url:"https://www.carvana.com/cars/ford-explorer",lt:"Browse listings"},
 {n:"Kia Sorento SXL V6 AWD",y:"2019 \u00b7 ~60k mi \u00b7 bench 2nd row",cat:"suv",cond:"used",seats:7,row2:"bench",sticker:21590,cash:0,apr:.0449,offer:"Older Sorento; 31.7in third row per Kia, more than the newer one claims",
  awd:"AWD standard on this build",mpg:20,mpgLab:"20",ins:9500,res:8500,rel:3.5,cln:3.5,leg2:39.4,leg3:31.7,cargo:11.3,roof:"dual",
  url:"https://www.carvana.com/cars/kia-sorento",lt:"Browse listings"},
 {n:"GMC Acadia SLT AWD",y:"2021 \u00b7 ~55k mi \u00b7 old body style",cat:"suv",cond:"used",seats:7,row2:"captains",sticker:25590,cash:0,apr:.0449,offer:"The smaller Acadia before 2024; captains standard on SLT",
  awd:"AWD standard on this build",mpg:24,mpgLab:"24",ins:10000,res:10500,rel:2.5,cln:3.5,leg2:39.0,leg3:29.5,cargo:12.8,roof:"ask",
  url:"https://www.carvana.com/cars/gmc-acadia",lt:"Browse listings"},

];

export const MATRIX=[
 ["van","Toyota Sienna",78.6,33.5,36,71],
 ["van","Honda Odyssey",79.0,32.8,22,60],
 ["van","Kia Carnival",76.1,40.2,22,55],
 ["van","Pacifica Hybrid",75.5,32.3,82,45],
 ["suv","Grand Highlander Hyb",73.0,20.6,36,62],
 ["suv","Toyota Sequoia",72.9,11.5,21,58],
 ["suv","Chevy Tahoe / Yukon",76.9,25.5,17,57],
 ["suv","Telluride Hyb (2027)",75.1,21.3,35,55],
 ["suv","Suburban / Yukon XL",78.7,41.5,17,55],
 ["suv","Kia Telluride (2024)",73.8,21.0,22,55],
 ["suv","Palisade Hybrid (2026)",75.1,19.1,34,57],
 ["suv","Honda Pilot TrailSport",73.3,18.6,21,55],
 ["suv","Subaru Ascent Onyx",70.3,17.6,22,52],
 ["suv","Mazda CX-90 PHEV",69.8,14.9,56,45],
 ["suv","Highlander Hybrid",68.7,16.0,35,58],
 ["suv","Ford Expedition",77.6,20.9,19,48],
 ["suv","Land Rover Defender 130",71.1,15.7,17,45],
 ["suv","Jeep Wagoneer",79.3,27.4,20,42],
 ["suv","Nissan Armada 2021-24",69.4,16.5,16,42],
 ["suv","Nissan Armada (2025+)",72.1,20.4,17,45],
 ["suv","Rivian R1S",70.4,17.7,null,40],
 ["suv","Tesla Model X",70.7,15.0,null,38],
 ["suv","Kia EV9",74.8,20.2,null,37],
 ["van","Pacifica AWD (petrol)",75.5,32.3,20,45],
 ["van","Chrysler Voyager",75.5,32.3,22,40],
 ["van","Odyssey 2011-2017",79.0,38.4,22,32],
 ["van","Dodge Grand Caravan",69.2,33.0,20,30],
 ["van","VW ID. Buzz",82.3,18.6,null,40],
 ["suv","Expedition MAX (2025)",78.0,37.4,18,50],
 ["suv","Cadillac Escalade ESV",76.6,41.5,16,48],
 ["suv","Lincoln Navigator L",77.6,34.3,18,42],
 ["suv","GMC Yukon XL",78.7,41.5,17,56],
 ["suv","Grand Wagoneer",79.3,27.4,15,38],
 ["suv","Sequoia 2008-2022",76.2,18.9,15,50],
 ["suv","Mercedes GLS",76.5,17.4,21,42],
 ["suv","Ford Flex",77.6,20.0,19,35],
 ["suv","Hyundai Ioniq 9",74.8,21.9,null,40],
 ["suv","GMC Acadia (2024)",73.6,23.0,22,50],
 ["suv","Buick Enclave (2024)",73.6,22.9,22,48],
 ["suv","Lexus TX",72.9,20.2,23,58],
 ["suv","Grand Highlander (petrol)",73.0,20.6,24,60],
 ["suv","Dodge Durango",72.1,17.2,17,44],
 ["suv","Chevy Traverse",71.9,22.9,21,52],
 ["suv","Hyundai Santa Fe",71.7,14.6,22,52],
 ["suv","VW Atlas",71.3,20.6,22,45],
 ["suv","Kia Sorento",71.3,12.6,24,50],
 ["suv","Ford Explorer",71.2,18.2,22,47],
 ["suv","BMW X7",70.9,12.8,23,42],
 ["suv","Cadillac Vistiq",70.8,15.2,null,38],
 ["suv","Infiniti QX80",69.5,16.6,15,40],
 ["suv","Mazda CX-9",69.1,14.4,23,46],
 ["suv","Volvo XC90",68.9,15.8,23,40],
 ["suv","Grand Cherokee L",68.8,17.2,21,45],
 ["suv","Highlander (petrol)",68.7,16.0,24,58],
 ["suv","Volvo EX90",68.4,12.9,null,35],
 ["suv","Acura MDX",67.6,16.3,22,50],
 ["suv","Infiniti QX60",66.5,14.5,22,45],
 ["suv","Tahoe 2015-2020",64.5,15.3,17,45],
 ["van","Kia Sedona",71.9,33.9,21,35],
 ["suv","Honda Pilot 2016-2022",70.3,16.5,22,48],
 ["suv","Lincoln Aviator",68.2,18.3,20,40],
 ["suv","Cadillac XT6",68.6,12.6,20,38],
 ["suv","Cadillac Escalade",76.6,25.5,16,48],
 ["suv","Lincoln Navigator",77.6,19.3,18,42],
 ["suv","Lexus RX 350L",61.5,6.0,21,55],
 ["suv","Hyundai Santa Fe XL",72.8,13.5,20,40],
 ["suv","Mitsubishi Outlander",56.0,11.7,26,45],
 ["suv","Outlander PHEV",56.4,11.7,38,40],
 ["suv","Audi Q7",68.7,14.2,22,40],
 ["suv","Land Rover Discovery",70.9,9.1,21,35],
 ["suv","Genesis GV80",68.9,11.6,20,45],
 ["van","Chrysler Town & Country",69.2,33.0,20,30],
 ["suv","Highlander 2017-2019",66.1,13.8,22,55],
 ["suv","Ford Explorer 2016-2019",71.5,21.0,19,40],
 ["suv","Kia Sorento 2016-2020",71.1,11.3,20,42],
 ["suv","GMC Acadia 2017-2023",68.5,12.8,24,42]
];

export const SPECS=[
 ["van","Toyota Sienna",7,39.9,38.7,33.5,"36",0],
 ["van","Honda Odyssey",7,40.9,38.1,32.8,"22",0],
 ["van","Pacifica Hybrid",7,39.0,36.5,32.3,"82e",0],
 ["van","Kia Carnival",7,40.5,35.6,40.2,"22",0],
 ["suv","Chevy Suburban",7,42.0,36.7,41.5,"17",0],
 ["suv","GMC Yukon XL",7,42.0,36.7,41.5,"17",0],
 ["suv","Jeep Wagoneer",7,42.7,36.6,27.4,"20",0],
 ["suv","Ford Expedition",7,41.5,36.1,20.9,"19",0],
 ["suv","GMC Yukon",7,42.0,34.9,25.5,"17",0],
 ["suv","Chevy Tahoe",7,42.0,34.9,25.5,"17",0],
 ["suv","Toyota Sequoia",7,39.2,33.7,11.5,"21",0],
 ["suv","Grand Highlander",7,39.5,33.5,20.6,"36",0],
 ["suv","Palisade Hybrid 2026",7,43.0,32.1,19.1,"34",0],
 ["suv","Telluride Hybrid 2027",7,43.0,32.1,21.3,"35",0],
 ["suv","Kia Telluride 2024",7,42.4,31.4,21.0,"22",0],
 ["suv","Kia EV9",6,42.8,32.0,20.2,"88e",3.2],
 ["suv","Rivian R1S",6,37.6,32.8,17.7,"69e",11.1],
 ["suv","Tesla Model X",6,38.5,32.2,15.0,"100e",6.5],
 ["suv","Defender 130 (bench)",8,39.1,32.0,15.7,"17",0],
 ["suv","Nissan Armada (2025+)",7,39.2,32.9,20.4,"17",0],
 ["suv","Nissan Armada 2021-24",7,41.0,28.4,16.5,"16",0],
 ["suv","Nissan Pathfinder 2024",7,35.5,28.0,16.6,"23",0],
 ["suv","Honda Pilot TrailSport",7,40.8,32.5,18.6,"21",0],
 ["suv","Subaru Ascent Onyx",7,38.6,31.7,17.6,"22",0],
 ["suv","Mazda CX-90 PHEV",7,39.4,30.4,14.9,"56e",0],
 ["suv","Highlander Hybrid",7,41.0,27.7,16.0,"35",0],
 ["van","Pacifica AWD (petrol)",7,39.0,36.5,32.3,"20",0],
 ["van","Chrysler Voyager",7,39.0,36.5,32.3,"22",0],
 ["van","Odyssey 2011-2017",7,40.9,38.1,38.4,"22",0],
 ["van","Dodge Grand Caravan",7,36.5,32.7,33.0,"20",0],
 ["van","VW ID. Buzz",6,39.9,42.4,18.6,"80e",0],
 ["suv","Expedition MAX (2025)",7,41.5,36.5,37.4,"18",0],
 ["suv","Expedition MAX (2018-24)",7,41.5,36.1,36.0,"18",0],
 ["suv","Cadillac Escalade ESV",7,41.7,34.9,41.5,"16",0],
 ["suv","Lincoln Navigator L",7,41.5,36.1,34.3,"18",0],
 ["suv","Grand Wagoneer",7,42.7,36.6,27.4,"15",0],
 ["suv","Sequoia 2008-2022",7,40.9,35.3,18.9,"15",0],
 ["suv","Mercedes GLS",7,41.9,34.6,17.4,"21",0],
 ["suv","Ford Flex",7,44.3,33.3,20.0,"19",0],
 ["suv","Lexus TX",6,39.4,33.5,20.2,"23",0],
 ["suv","Grand Highlander (petrol)",7,39.5,33.5,20.6,"24",0],
 ["suv","Chevy Traverse",7,38.4,33.5,22.9,"21",0],
 ["suv","VW Atlas",7,37.6,33.7,20.6,"22",0],
 ["suv","Dodge Durango",7,38.6,33.5,17.2,"17",0],
 ["suv","BMW X7",6,37.6,33.3,12.8,"23",0],
 ["suv","GMC Acadia (2024)",7,41.5,32.1,23.0,"22",0],
 ["suv","Buick Enclave (2024)",7,41.5,32.1,22.9,"22",0],
 ["suv","Ford Explorer",7,39.0,32.2,18.2,"22",0],
 ["suv","Hyundai Ioniq 9",6,42.8,32.0,21.9,"85e",0],
 ["suv","Volvo XC90",6,37.0,31.9,15.8,"23",0],
 ["suv","Cadillac Vistiq",6,40.2,30.6,15.2,"80e",0],
 ["suv","Volvo EX90",6,36.5,31.9,12.9,"79e",0],
 ["suv","Grand Cherokee L",7,38.5,30.3,17.2,"21",0],
 ["suv","Hyundai Santa Fe",7,41.7,30.0,14.6,"22",0],
 ["suv","Mazda CX-9",7,39.4,29.7,14.4,"23",0],
 ["suv","Kia Sorento",7,41.7,29.6,12.6,"24",0],
 ["suv","Acura MDX",7,38.5,29.1,16.3,"22",0],
 ["suv","Infiniti QX80",7,41.0,28.5,16.6,"15",0],
 ["suv","Infiniti QX60",7,38.7,27.8,14.5,"22",0],
 ["suv","Tahoe 2015-2020",7,39.7,24.8,15.3,"17",0],
 ["van","Kia Sedona",7,40.4,31.5,33.9,"21",0],
 ["suv","Honda Pilot 2016-2022",7,38.4,31.9,16.5,"22",0],
 ["suv","Lincoln Aviator",7,39.0,29.2,18.3,"20",0],
 ["suv","Cadillac XT6",7,39.1,29.5,12.6,"20",0],
 ["suv","Cadillac Escalade",7,41.7,34.9,25.5,"16",0],
 ["suv","Lincoln Navigator",7,41.5,36.1,19.3,"18",0],
 ["suv","Lexus RX 350L",7,38.0,23.5,6.0,"21",0],
 ["suv","Hyundai Santa Fe XL",7,41.3,31.5,13.5,"20",0],
 ["suv","Mitsubishi Outlander",7,37.3,18.7,11.7,"26",0],
 ["suv","Outlander PHEV",7,37.3,19.1,11.7,"64e",0],
 ["suv","Audi Q7",7,38.8,29.9,14.2,"22",0],
 ["suv","Land Rover Discovery",7,37.4,33.5,9.1,"21",0],
 ["suv","Genesis GV80",7,38.6,30.3,11.6,"20",0],
 ["van","Chrysler Town & Country",7,36.5,32.7,33.0,"20",0],
 ["suv","Highlander 2017-2019",7,38.4,27.7,13.8,"22",0],
 ["suv","Ford Explorer 2016-2019",7,39.5,32.0,21.0,"19",0],
 ["suv","Kia Sorento 2016-2020",7,39.4,31.7,11.3,"20",0],
 ["suv","GMC Acadia 2017-2023",7,39.0,29.5,12.8,"24",0],
 ["suv","Nissan Pathfinder 2017",7,41.7,30.7,16.0,"20",0]
];

export const GC=[[/Expedition Timberline/,10.6],[/Woodland/,6.9],[/Sienna/,6.3],[/Odyssey/,4.9],[/Pacifica/,5.1],[/Carnival/,6.8],
 [/Pacifica.*AWD/,6.5],[/Voyager/,5.1],[/Grand Caravan/,5.0],[/ID\. Buzz/,6.4],
 [/Telluride X-Line/,8.4],[/Telluride Hybrid/,8.0],[/Telluride/,8.4],[/Palisade/,7.9],
 [/Grand Highlander/,8.0],[/Pilot TrailSport/,8.3],[/Ascent/,8.7],[/CX-90/,8.0],
 [/Highlander Hybrid/,8.0],[/EV9/,7.8],[/R1S/,9.9],[/Model X/,5.4],[/Defender/,8.5],
 [/Grand Wagoneer/,8.3],[/Wagoneer/,8.3],[/Yukon AT4/,9.0],[/Tahoe|Suburban|Yukon/,8.0],[/Sequoia/,8.6],[/Expedition/,8.6],[/Pathfinder/,7.0],
 [/CX-9/,8.8],[/Traverse/,7.6],[/Acadia/,8.0],[/Enclave/,7.6],[/Atlas/,8.0],[/Explorer/,8.2],
 [/Grand Cherokee/,8.5],[/Durango/,8.1],[/Armada PRO-4X/,9.6],[/Armada/,9.2],[/Santa Fe/,8.2],[/Sorento/,8.2],[/Flex/,5.9],
 [/Escalade/,8.0],[/Navigator/,9.0],[/QX80/,9.2],[/QX60/,7.0],[/MDX/,7.3],[/Lexus TX/,8.0],
 [/XC90/,8.5],[/X7/,8.7],[/GLS/,8.1],[/Ioniq 9/,6.5],[/Vistiq/,7.0],[/EX90/,8.0],
 [/Pilot/,7.3],[/Highlander/,8.0],[/Sedona/,6.9],
 [/Outlander/,8.4],[/Discovery/,11.1],[/XT6/,7.5],[/Town & Country/,5.0]];
// Documented big-ticket failures, matched on nameplate and model-year range.
// These are named patterns rather than bad luck: a certified class action, a
// manufacturer special-coverage extension, a TSB, or an NHTSA complaint
// cluster. The smooth RepairPal curve in `maintenanceFor` cannot express "this
// drivetrain has a $4,000 failure with a known odometer window", so these sit
// alongside it.
//
//   c    the component, as it appears on the card
//   at   odometer band the failure tends to land in, thousands of miles
//   usd  Texas independent-shop price, parts and labour
//   p    share of these cars that ever need it
//   pt   true if factory powertrain coverage would pay for it
//   cov  optional [years, miles]: this component has its own coverage window,
//        longer than the powertrain warranty (a hybrid pack, for instance)
//   eng  optional: only applies where this matches the name and year blob,
//        for a failure tied to one engine or trim rather than the whole
//        nameplate
//   not  optional: never applies where this matches, for the same reason
//   src  what makes it a pattern and not an anecdote
//
// `p` is a judgement calibrated to complaint volume — the same kind of call as
// the `rel` score, not a measurement. A well-kept example may never need one.
// The cost model charges only the slice of each band you will actually drive
// through, so buying at 97,000 miles is not billed for a 70,000-mile failure.
// It cannot know whether a used car has already had the work done; a service
// record showing the repair is a genuine reason to discount these.
//
// Every entry a listing matches contributes its items, so a nameplate-wide
// pattern and a year- or engine-specific one can both apply.
//
// A recall is deliberately not priced here. The remedy is free, so its cost is
// zero and its weight belongs in the `rel` score instead. What does get priced
// is a failure that lands after the free remedy — see the L87 entry.
export const KNOWN=[
 // --- GM full-size: Tahoe / Suburban / Yukon ---
 {m:/Tahoe|Suburban|Yukon/,y:[2015,2020],items:[
  {c:"8L90 torque converter",at:[60,150],usd:4200,p:.40,pt:true,
   src:"Certified class action over 8L45/8L90 shudder and hard shifts, naming 2015\u20132019 Yukon, Yukon XL and Yukon Denali XL"},
  {c:"AFM lifter and camshaft",at:[90,180],usd:4500,p:.20,pt:true,
   src:"Cylinder deactivation on the 5.3 and 6.2 L8x collapses lifters; about $3,000 at a dealer, $7,000 and up once the camshaft is scored"},
  {c:"A/C condenser",at:[50,120],usd:1200,p:.45,pt:false,
   src:"GM Special Coverage 17336 \u2014 thermal cycling cracks the condenser at the bracket weld"},
 ]},
 // The 3.0L Duramax diesel (9 Dec 2026). Matched on the name, so a diesel card
 // must say Duramax or diesel in it.
 // The SUVs kept the LM2 through 2024 and got the LZ0 for 2025 (pickups changed
 // in 2023).
 {m:/Tahoe|Suburban|Yukon|Escalade/,y:[2020,2024],items:[
  {c:"Oil pump belt (scheduled)",at:[140,160],usd:3000,p:1,pt:false,eng:/Duramax|diesel/i,
   src:"The LM2's oil pump runs off a belt at the back of the engine, replaced at 150,000 miles; the belt is cheap but the transmission has to come out, about $1,500\u20133,500"},
 ]},
 {m:/Tahoe|Suburban|Yukon|Escalade/,y:[2025,2026],items:[
  {c:"Oil pump belt (scheduled)",at:[190,210],usd:3000,p:1,pt:false,eng:/Duramax|diesel/i,
   src:"The LZ0 (2025 on in the SUVs) stretches the oil pump belt interval to 200,000 miles; same transmission-out job, about $1,500\u20133,500. Inside a ten-year hold at 15,000 miles a year only if you buy past 50,000"},
 ]},
 {m:/Tahoe|Suburban|Yukon|Escalade/,y:[2020,2026],items:[
  {c:"Diesel emissions parts (DEF, SCR, DPF)",at:[60,200],usd:2000,p:.45,pt:false,eng:/Duramax|diesel/i,
   src:"DEF heaters, pumps and NOx sensors are the 3.0L Duramax's most reported repair across all years, and a clogged particulate filter needs a cleaning or a new one; a sensor or pump runs $500\u20131,500, a filter $3,000 and up. Owner reports and repair guides, not a GM bulletin; check what GM's emissions warranty still covers"},
  {c:"Coolant control valve",at:[30,150],usd:1100,p:.25,pt:false,eng:/Duramax|diesel/i,
   src:"GM bulletin 25-NA-185 (version 4, Oct 2026) covers 2021\u20132027 LM2 and LZ0 SUVs: the valve fails, sets P1098 and runs the fans after shutdown. GM's special coverage is for certain pickups, so on an SUV past 36,000 miles it is yours; 3.5 hours' labour plus the valve and an ECM update, about $1,100 (my estimate)"},
 ]},
 {m:/Tahoe|Suburban|Yukon/,y:[2021,2026],items:[
  {c:"L87 6.2L engine, second failure",at:[30,150],usd:13000,p:.015,pt:true,eng:/6\.2|Denali|AT4|High Country/i,
   src:"Recall 25V274 re-oils or replaces L87s built Mar 2021 \u2013 May 2024 free; NHTSA opened EA26005 on 20 Aug 2026 over 499 complaints of engines failing again after that remedy. Priced here is the second failure, not the first \u2014 GM pays for the first"},
  {c:"DFM lifter and camshaft",at:[60,160],usd:4500,p:.15,pt:true,not:/Duramax|diesel/i,
   src:"Cylinder deactivation carried over to the L84 5.3 and L87 6.2; the same collapsed-lifter pattern as the previous generation"},
  {c:"A/C condenser",at:[50,130],usd:1300,p:.30,pt:false,
   src:"Condenser leaks continue on the 2019\u20132025 platform with TSBs but no special-coverage extension, so this one is yours to pay"},
 ]},

 // --- Chrysler minivans: Pacifica / Voyager ---
 {m:/Pacifica|Voyager/,y:[2017,2026],items:[
  {c:"948TE nine-speed transmission",at:[60,150],usd:5500,p:.16,pt:true,
   src:"Repeated software updates do not fix the underlying hardware, and owners report full replacements from the 60,000-mile mark; 2017\u20132023 vans also carry a defective internal transmission wiring harness that can shut the engine down while driving"},
 ]},
 {m:/Pacifica Hybrid/,y:[2017,2026],items:[
  {c:"High-voltage battery pack",at:[80,200],usd:17000,p:.06,pt:true,cov:[10,100000],
   src:"RepairPal puts the pack at roughly $17,000, and owners report battery and power-control-module failures from 22,000 miles up; Chrysler's 10-year / 100,000-mile hybrid warranty is what stands between you and that bill, and at 25,000 miles a year you pass the mileage half of it in four years"},
 ]},

 // --- Honda ---
 {m:/Odyssey/,y:[2011,2026],items:[
  {c:"Power sliding door motor",at:[60,160],usd:1400,p:.40,pt:false,
   src:"RepairPal puts a single door motor at $1,127\u20131,669 and it is the Odyssey's signature out-of-warranty repair; there are two doors"},
 ]},
 {m:/Odyssey/,y:[2018,2019],items:[
  {c:"ZF nine-speed transmission",at:[50,140],usd:6500,p:.15,pt:true,
   src:"Class action over the ZF 9HP in 2018\u20132019 Odyssey for harsh and delayed shifting; one documented internal gear failure at 71,000 miles cost $7,619 out of pocket"},
 ]},
 {m:/Pilot/,y:[2016,2022],items:[
  {c:"ZF nine-speed transmission",at:[50,140],usd:6500,p:.15,pt:true,eng:/Touring|Elite/i,
   src:"Same ZF 9HP class action covers 2016\u20132022 Pilot, but only the Touring and Elite trims carried the nine-speed \u2014 EX and EX-L used the six-speed, so no Pilot currently on this list is exposed"},
 ]},

 // --- Ford ---
 {m:/Expedition/,y:[2018,2024],items:[
  {c:"10R80 clutch drum bushing",at:[70,170],usd:6500,p:.15,pt:true,
   src:"A P2705 on a 2018\u20132023 Expedition is normally the CDF clutch drum bushing, which means a rebuild or replacement at $5,000\u20139,500; documented in Ford TSBs and the subject of several class actions"},
 ]},
 {m:/Expedition/,y:[2018,2020],items:[
  {c:"3.5 EcoBoost cam phasers",at:[60,150],usd:3000,p:.30,pt:true,
   src:"Second-generation 3.5 EcoBoost VCT units rattle on cold start and all four get replaced; Ford's Customer Satisfaction Program 21N03 covered this and expired on 1 January 2023, so it is now out of pocket"},
 ]},
 {m:/Explorer/,y:[2020,2025],items:[
  {c:"10R80 clutch drum bushing",at:[70,170],usd:6500,p:.13,pt:true,
   src:"Same 10R80 gearbox and the same harsh-shift and internal-failure TSBs and class actions as the Expedition"},
 ]},
 {m:/Explorer/,y:[2016,2019],items:[
  {c:"Internal water pump",at:[80,180],usd:4000,p:.3,pt:true,not:/Sport|Platinum|EcoBoost/i,
   src:"Same 3.5 Duratec as the Flex, with the water pump inside the engine on the timing chain; $3,000\u20135,000, more if coolant has reached the oil"},
 ]},
 {m:/Flex/,y:[2009,2019],items:[
  {c:"Internal water pump",at:[80,180],usd:4000,p:.35,pt:true,
   src:"The 3.5 Duratec's water pump sits inside the engine driven off a chain, so replacing it means opening the engine: $3,000\u20135,000, and a great deal more if the failure has already put coolant into the oil. Ford was sued over it, with failures across the Duratec V6 estimated near 100,000 units"},
 ]},

 // --- Nissan ---
 {m:/Armada/,y:[2017,2024],items:[
  {c:"Radiator coolant into the gearbox",at:[70,160],usd:5000,p:.14,pt:true,
   src:"The factory radiator lets coolant into the transmission cooler circuit on the RE5R05A / RE7R01A, which takes out the valve body and often the whole gearbox; replacement runs $4,500\u20139,500"},
 ]},

 // --- Toyota ---
 {m:/Toyota Highlander/,y:[2020,2024],items:[
  {c:"UA80 eight-speed transmission",at:[60,150],usd:8000,p:.08,pt:true,not:/Hybrid/i,
   src:"NHTSA complaints of complete transmission failure at highway speed on the 2020\u20132024 V6, with replacements quoted at $8,000\u201312,000. The hybrids use an eCVT instead and are not exposed"},
 ]},
];

// Nameplates checked for the same kind of documented pattern and found not to
// have one that belongs in the cost model, so an empty Known issues panel on
// these means "looked at", not "not looked at yet". Anything matching neither
// KNOWN nor CLEAR simply has not been reviewed, and the card says so rather
// than implying a clean bill of health.
export const CLEAR=[
 {m:/Carnival|Sedona/,note:"Recalls only \u2014 fuel pipe, roof moulding, sliding-door auto-reverse, tow-hitch harness \u2014 and every one of them is a free fix checkable by VIN. Owner complaints cluster on electrical and trim, not on a big-ticket mechanical failure."},
 {m:/Sienna|Woodland/,note:"No named big-ticket pattern. The 2021-on vans are hybrid-only with an eCVT, which has a strong record; the earlier V6 has scattered transmission complaints but nothing that reads as a defect population."},
 {m:/Sequoia/,note:"No named big-ticket pattern found on either the old 5.7 or the 2023-on i-Force Max."},
 {m:/Pathfinder/,note:"The CVT that gives the Pathfinder its reputation was dropped after 2021. The 2022-on cars use a conventional nine-speed and are not exposed to it."},
 {m:/Pilot/,note:"The ZF nine-speed class action only reaches 2016\u20132022 Touring and Elite trims; the EX-L here is the six-speed, and the 2023-on cars are a new ten-speed."},
 {m:/Grand Highlander|Highlander Hybrid/,note:"The 2020\u20132024 eight-speed failures are a V6 problem. These are hybrids on an eCVT, and the Grand Highlander's own complaints are shift quality rather than failure."},
 {m:/Telluride|Palisade/,note:"The 3.8 V6 does consume oil, carbon on the piston rings, and there is a transmission-cooler coolant leak on 2020\u20132022 Palisades under TSB 23-EM-003H. Neither has a repair cost or failure rate I could source well enough to price, and the 2023\u20132024 oil-pump recall is free. Worth an oil-consumption check on a test drive."},
 {m:/EV9/,note:"The ICCU failure is real and will strand the car, but Kia service campaign SC327Y covers it and the pack carries 10 years / 100,000 miles, so the expected bill is close to zero."},
 {m:/Traverse|Acadia|Enclave/,note:"The 3.6's timing-chain stretch belongs to the 2007\u20132012 engines, well before any of these."},
];

export const OWN=[[/Woodland|Sienna/,4.4,600],[/Odyssey/,4.3,550],[/Pacifica/,3.8,690],[/Carnival Hybrid/,4.5,520],
 [/Carnival/,4.3,520],[/Telluride/,4.1,520],[/Palisade/,4.2,550],[/Grand Highlander/,4.5,510],
 [/Highlander Hybrid/,4.4,490],[/Pilot/,4.4,540],[/Ascent/,4.2,590],[/CX-90/,3.9,640],
 [/EV9/,4.6,450],[/R1S/,4.3,900],[/Model X/,4.0,950],[/Defender/,3.6,1250],
 [/Grand Wagoneer/,2.9,1200],[/Wagoneer/,2.7,1150],[/Tahoe|Suburban|Yukon/,3.4,744],[/Sequoia/,4.2,650],
 [/Expedition/,3.7,861],[/Pathfinder/,3.9,542],
 [/Voyager/,3.7,690],[/Grand Caravan/,3.9,670],[/ID\. Buzz/,4.2,700],
 [/CX-9/,4.4,553],[/Traverse/,4.2,656],[/Acadia/,4.1,734],[/Enclave/,4.3,720],[/Atlas/,4.0,700],
 [/Explorer/,4.1,732],[/Grand Cherokee/,4.2,666],[/Durango/,4.3,675],[/Armada/,4.2,731],
 [/Santa Fe/,4.3,515],[/Sorento/,4.2,533],[/Flex/,4.5,716],
 [/Escalade/,4.2,1000],[/Navigator/,4.4,1089],[/QX80/,4.3,819],[/QX60/,4.2,640],[/MDX/,4.4,571],
 [/Lexus TX/,4.5,550],[/XC90/,4.1,851],[/X7/,4.4,1150],[/GLS/,4.3,1100],
 [/Ioniq 9/,4.5,450],[/Vistiq/,4.3,650],[/EX90/,3.8,900],
 [/Highlander/,4.4,500],[/Sedona/,4.2,570],
 [/Aviator/,3.9,850],[/XT6/,4.2,780],[/RX 350L/,4.6,551],[/Outlander PHEV/,4.2,560],[/Outlander/,4.3,518],
 [/Q7/,4.1,1144],[/Discovery/,3.5,1250],[/GV80/,4.4,700],[/Town & Country/,4.0,640]];

export const PRESETS=[
 ["Honda Pilot 2016-2022",38.4,31.9,16.5,22],
 ["Toyota Highlander 2020-2024",41.0,27.7,16.0,24],
 ["Chevy Traverse 2018-2023",38.4,33.5,23.0,21],
 ["Ford Explorer 2020-2025",39.0,32.2,18.2,24],
 ["Kia Sorento 2021-2025",41.7,29.6,12.6,26]
];

// Static tables. These were literal markup in the standalone file; here they are
// data so the JSX below stays readable.
export const OWNER_GROUPS = [
  {
    g: 'Cheapest to keep running',
    rows: [
      ['Kia EV9', '4.6', '$450', 'No oil, no belts, no exhaust'],
      ['Highlander Hybrid', '4.4', '$490', 'Toyota hybrid, simple'],
      ['Grand Highlander', '4.5', '$510', 'Owners rate it highly'],
      ['Kia Carnival', '4.3', '$520', '10yr powertrain warranty'],
      ['Kia Telluride', '4.1', '$520', 'Same warranty'],
      ['Honda Pilot', '4.4', '$540', 'Parts everywhere'],
      ['Nissan Pathfinder', '3.9', '$542', 'Your car; CVT is the risk'],
      ['Honda Odyssey', '4.3', '$550', 'Sliding door motors fail'],
      ['Hyundai Palisade', '4.2', '$550', 'Mixed early reviews'],
      ['Toyota Sienna', '4.4', '$600', '$6,500–7,500 over 10 yrs'],
    ],
  },
  {
    g: 'Gets expensive',
    rows: [
      ['Toyota Sequoia', '4.2', '$650', 'Big parts, big tyres'],
      ['Pacifica Hybrid', '3.8', '$690', 'Powertrain + electronics'],
      ['Tahoe / Yukon / Suburban', '3.4', '$744', 'Severe when it goes'],
      ['Ford Expedition', '3.7', '$861', 'EcoBoost turbos'],
      ['Rivian R1S', '4.3', '$900', 'Loved, but few shops'],
      ['Tesla Model X', '4.0', '$950', 'Falcon doors, air suspension'],
      ['Jeep Wagoneer', '2.7', '$1,150', 'Worst owner score here'],
      ['Land Rover Defender', '3.6', '$1,250', 'Dealer-only work'],
    ],
  },
];

export const RELIABILITY_GROUPS = [
  {
    g: 'Minivans',
    rows: [
      ['Toyota Sienna', '4.0', '3.0', '71%', "2nd row won't come out"],
      ['Honda Odyssey', '3.0', '4.0', '60%', 'Best minivan resale'],
      ['Kia Carnival', '3.0', '4.0', '55%', 'SynTex vinyl, seats stow'],
      ['Carnival Hybrid', '4.5', '4.0', '55%', "CR's top minivan, 2025+"],
      ['Pacifica Hybrid', '1.5', '4.0', '45%', 'Last in class, CR'],
    ],
  },
  {
    g: 'SUVs',
    rows: [
      ['Grand Highlander Hyb', '4.5', '3.5', '62%', 'Toyota hybrid, SofTex'],
      ['Tahoe / Yukon / Suburban', '3.0', '3.0', '57%', 'Solid, thirsty'],
      ['Kia Telluride', '3.5', '3.5', '55%', 'Small third row'],
      ['Ford Expedition', '2.5', '3.0', '48%', 'Big 3rd row, small boot'],
      ['Jeep Wagoneer', '2.0', '2.5', '42%', 'Carpet, weak record'],
      ['Kia EV9', '1.5', '4.0', '37%', "Kia's least reliable", true],
    ],
  },
];

export const FINANCE_OFFERS = [
  ['Kia EV9', '0% / 60 mo + $5,000', 'Or $10,000 cash. Do not stack.'],
  ['Nissan Armada', '0.9% / 36 mo (2026)', 'Through 4 Jan 2027 (U.S. News, 8 Dec 2026). 2027: 1.9% / 36, 2.9% / 60, or $3,000 holiday cash. Longer terms at RBFCU.'],
  ['Carnival 2026, hybrid and V6', '1.90% / 48 mo', 'KFA, on kia.com 4 Dec 2026. Or $1,500 cash ($2,000 on SX Prestige) + $750 bonus, at RBFCU.'],
  ['Carnival 2027, hybrid and V6', '2.90% / 48 mo', 'KFA, on kia.com 4 Dec 2026; the 60 and 72 month rungs are gone. Or $750 cash, at RBFCU.'],
  ['Telluride Hybrid 2027', '3.99% / 48 mo', 'KFA, on kia.com 4 Dec 2026. Ask about the $750 Competitive Bonus for non-Kia owners.'],
  ['Carnival, discount path', '$1,500–$2,000 off + $750', 'KFA Dealer Choice + bonus cash. Bank / KFA 4.49% sell rate.'],
  ['Grand Highlander', '4.99% / 60 mo', 'Also at 72 months.'],
  ['Chevy / GMC full-size', '0% / 36 mo', 'Through 4 Jan 2027, GM Financial. Suburban 2026–27, Yukon XL 2026–27, Yukon 2026. Tahoe 2026: sources disagree (0% / 36 or 5.9% / 60), ask. 2027 Tahoe: none. $500 first-responder / military cash. Longer terms at RBFCU.'],
  ['Toyota Sienna', 'No APR special', 'Lease offer only — so RBFCU 4.49%.'],
  ['Used, any brand', 'RBFCU 4.49%', 'Same rate new or used, 60 mo or less.'],
];

// The same offers as numbers: due-at-signing plus 36 payments, and the
// per-mile overage each brand charges past its 10,000-a-year allowance. The
// Notes compute the "your miles" column from these at the default mileage.
export const LEASE_RATES = [
  ['Sienna LE, $319/mo', 15483, 0.15],
  ['Grand Highlander XLE, $439/mo', 19803, 0.15],
  ['Carnival Hybrid LXS, $459/mo', 20523, 0.25],
  ['Kia EV9 Light LR, $439/mo', 19803, 0.25],
  ['Armada SV 4x2, $819/mo', 35703, 0.2],
];

export const LEASES = [
  ['Sienna LE, $319/mo', '$15,483', '$22,233'],
  ['Grand Highlander XLE, $439/mo', '$19,803', '$26,553'],
  ['Carnival Hybrid LXS, $459/mo', '$20,523', '$31,773'],
  ['Kia EV9 Light LR, $439/mo', '$19,803', '$31,053'],
  ['Armada SV 4x2, $819/mo', '$35,703', '$44,703'],
];

// The pre-purchase checklist, grouped as it is on the page.
export const CHECKS = [
  {
    g: 'Answer these first — they move the decision most',
    items: [
      'Check a year of odometer, or the last two oil-change stickers. The Pathfinder has averaged about 11,000 miles a year since 2022; the page assumes 15,000. If it is really 25,000, efficient cars pull well ahead and old cars fall back.',
      'Decide how long you will keep it. Five years sells the car; fifteen runs it into the ground. The two views rank the list differently, and your history says fifteen.',
      'Get three real insurance quotes, with the 15-year-old on the policy. The type-based estimate here is for two adults and could be off by $4,000 over five years, which is more than the gap between your top three.',
      'Does the Pathfinder’s CVT shudder, hesitate or whine? That is the difference between $8,000 of car and $2,000 of car, and it is most of the down payment.',
    ],
  },
  {
    g: 'On any used listing',
    items: [
      'Drivetrain: front-wheel or all-wheel? Do not trust the trim name.',
      'Second row: captain’s chairs or a bench? Especially Wagoneer Series II, Carnival LX and LXS, 2025–2026 Carnival EX and SX, and any Tahoe, Suburban or Yukon below Premier / Denali — GM sells buckets as an option, not a trim.',
      'Accident history, number of owners, and how much factory warranty remains.',
      'Tyre and brake life — a set of tyres on any of these runs $900–$1,400.',
      'Open recalls, free to check by VIN at nhtsa.gov. On the 2022 Yukon AT4 there are two that matter: 25V274, the 6.2L L87 engine, and 26V085, the ten-speed transmission. Ask the seller for proof both were done.',
      'Is automatic emergency braking standard on this model year? It arrived on the Odyssey and Sienna for 2018, on GM full-size later. With a new driver in the house this is worth more than a sunroof.',
      '2020–2022 is a COVID-year build: factory shutdowns, then the chip shortage. Cars left without modules, and QC dipped. Best overall demotes those years; 2023 is a lighter hit. Prefer 2019 and earlier, or 2024+.',
    ],
  },
  {
    g: 'On a lifted or modified car',
    items: [
      'Ask for the invoice for the lift. Who fitted it, when, and at what mileage.',
      'Was the speedometer recalibrated for the taller tyres? If not the odometer under-reads by about 6%, and the car has more miles on it than the clock says.',
      'Tell your insurer about the modification before you buy, not after. Undeclared aftermarket parts are a common reason a claim gets reduced.',
      'Check ball joints, wheel bearings, CV boots and tyre wear pattern. A lift loads all four harder, and uneven wear on a $1,600 set of tyres is the tell.',
      'Ask what remains of the factory powertrain warranty, and whether the dealer has ever pushed back on a claim because of the lift.',
    ],
  },
  {
    g: 'At a dealer',
    items: [
      'Ask for the out-the-door price in writing by email before visiting. Refuse to discuss monthly payment.',
      'Ask what add-ons are on the car. Paint protection, VIN etching and market adjustments are where $2,000–$4,000 hides.',
      'Ask whether taking the promotional APR forfeits a cash rebate. On the EV9, the Armada and the Carnival V6 you must choose one. On the 2027 Carnival the KFA rate is 2.90% at 48 months only (4 Dec 2026); Kia bonus cash and military $500 are not counted unless the contract shows them.',
      'On a new car, read the Final Assembly Point line on the window sticker. It decides whether your loan interest is deductible, and it varies by trim and model year — check the actual car, not the model name.',
      'On a Sienna, ask whether the eight-seat version’s middle seat comes out. If it does you get a bench for three teenagers and captain’s chairs in the same van.',
      'Walk in with a credit union pre-approval. It costs nothing and it is the only leverage that reliably works.',
    ],
  },
  {
    g: 'On the test drive — bring all three kids',
    items: [
      'Put the fifteen-year-old in the third row for twenty minutes. Then swap. This is the most useful thing you will learn all day.',
      'Can three tall kids get in and out through a sliding door in a tight school car park without the middle seats moving?',
      'Does the luggage for a Port Aransas weekend fit behind the third row with every seat up?',
      'Sit in the third row yourself for five minutes.',
      'Have the teenager drive it, if they hold a permit. It is their car too within a year.',
    ],
  },
];

export const SOURCE_ROWS = [
  ['Used prices and links', 'Carvana listings, 30 Aug 2026; three VINs added 3 Sep', 'Actual cars'],
  ['New prices and links', 'Dealer inventory, San Antonio to Bryan', 'Actual cars'],
  ['2026 Armada SV / EV9 offers', 'Nissan USA zip 78253 and Kia zip 78130, 3 Sep 2026', 'Manufacturer specials'],
  ['Tahoe / Suburban / Yukon', '2026 MSRP by trim; used are market estimates', 'Trim-level, not a VIN'],
  ['2022 Yukon AT4', 'The Facebook Marketplace listing, as posted', 'One actual car'],
  ['Recalls 25V274, 26V085', 'NHTSA recall API, by make/model/year', 'Federal record'],
  ['Legroom, cargo, clearance', 'Manufacturer specs', 'Published'],
  ['MPG and MPGe', 'EPA combined ratings', 'Published'],
  ['Finance offers', 'Kia, Nissan, Toyota, GM, September 2026', 'EV9 and Armada checked 3 Sep'],
  ['Loan rate on every card', 'RBFCU 4.49%/60 mo, new and used alike', 'Advertised, not a pre-approval'],
  ['Carnival prices and offers', 'Kia MSRP, corridor dealer listings, 8 Sep 2026', 'Trim-level, not a VIN'],
  ['Used Carnival listings', 'Carvana San Antonio search page, 8 Sep 2026', 'Listed cars, VIN not opened'],
  ['2026 Carnival Hybrid SX Prestige', 'Carvana vehicle 4725390, 8 Sep 2026', 'Actual car; 16,631 mi, $50,990 + $1,290 ship'],
  ['2026 Carnival SX Prestige V6', 'World Car Kia New Braunfels, VIN KNDNE5K30T6641260, 8 Sep 2026', 'Gone by 16 Oct; was $52,631, lounge 2nd'],
  ['2027 Carnival Hybrid SX captains', 'Kia of Round Rock VDP + Kia window sticker, 9 Sep 2026', 'Actual car; VIN KNDNE5KA3V6190973, $50,352 on 16 Oct 2026 (was $50,864)'],
  ['2027 Carnival Hybrid EX, New Braunfels', 'World Car VDP + Kia window sticker, VIN KNDNC5KA4V6205955, re-checked 16 Oct 2026', 'Actual car; sale $46,224 (was $45,528), captains on the sticker'],
  ['2027 Carnival Hybrid SX Prestige, New Braunfels', 'World Car VDP + Kia window sticker, VIN KNDNE5KA6V6191566, 9 Sep 2026', 'Gone by 16 Oct; was $58,920, lounge 2nd'],
  ['World Car Kia New Braunfels re-check', 'Every new Carnival, Telluride Hybrid and EV9 listed, stickers read by VIN, 16 Oct 2026', 'Actual cars; seating from the sticker, not the listing'],
  ['2027 Telluride Hybrid MPG', 'Kia window stickers, 16 Oct 2026', 'AWD EX and X-Line SX 31 combined; FWD EX 35'],
  ['2027 Carnival V6 MPG', 'Kia window stickers, 16 Oct 2026', '21 combined, 18 city / 25 hwy'],
  ['2027 Carnival Hybrid MPG', 'Kia window stickers for both VINs above', '32 combined, 34 city / 31 hwy; not the 33 on fueleconomy.gov'],
  ['2016 Sequoia SR5 2WD', 'Third Coast New Braunfels VDP, 8 Sep 2026', 'Actual car; $20,900 from dealer data'],
  ['2016 Sequoia SR5 4x4', 'Facebook Marketplace SA, 8 Sep 2026', 'Actual car; 140,908 mi, $22,114'],
  ['Carnival vs Sienna depreciation', 'iSeeCars: 50.1% vs 38.6% over five years', 'Model average'],
  ['Final assembly points', 'Kia Gwangmyeong (Carnival); Kia West Point, Georgia (Telluride, EV9); Toyota Indiana, Princeton', 'Window sticker'],
  ['Auto-loan interest deduction', 'OBBBA, tax years 2025–2028', 'Statute, not tax advice'],
  ['Electricity rate', 'Your GVEC bill, Aug 2026', 'Your actual rate'],
  ['Charger rebate', 'GVEC EV charger programme', 'Published'],
  ['EV road fee, sales tax', 'Texas SB 505, Comptroller', 'Statute'],
  ['Depreciation', 'iSeeCars 5-year study', 'Model average'],
  ['Repairs per year', 'RepairPal-style averages', 'Model average, formula input'],
  ['Five-year maintenance', 'Wear items by miles + repairs by age, odometer, warranty', 'Formula, not a quote'],
  ['Owner ratings', 'KBB, Edmunds, CarGurus', 'Model average'],
  ['Reliability score', 'Consumer Reports + recalls', 'My judgement'],
  ['Crash safety', 'IIHS ratings pages, NHTSA overall stars, manufacturer standard-equipment lists', 'Per nameplate generation; confidence marked on each card'],
  ['Cleanability score', 'Interior features', 'My judgement'],
  ['Insurance', 'Type-based estimate', 'Estimate, not a quote'],
  ['Resale dollars', 'Depreciation + mileage discount', 'Estimate'],
];


// "Why this number" copy, shown when a figure is tapped.
export const WHY = {
  leg2:
    'Manufacturer second-row legroom, measured with the seat all the way back. Green is the gain over your comparison car, red a loss. Bar is scaled against the roomiest here, the 44.3-inch Ford Flex, with the 43-inch Telluride and Palisade just behind it.',
  leg3:
    "Third-row legroom. This is the figure that separates a usable back seat from a jump seat. Under about 31 inches is children only. The VW ID. Buzz's published 42.4 is the most on this page and the one figure here worth measuring yourself, since its second row slides a long way; the Sienna's 38.7 is the best of the conventional vans.",
  cargo:
    'Cubic feet behind the third row with all seats up. Frunks are not counted here; the EV9, Rivian and Model X add 3.2 to 11.1 cu ft up front, shown in the comparison chart above. The newer electrics have little or no front boot.',
  mpg:
    'EPA combined rating. MPGe for electrics and plug-ins is not comparable to petrol mpg, so the fuel cost in the bar above uses your actual electricity and petrol prices instead.',
  res:
    'Starts from iSeeCars five-year depreciation for the model, then discounts about 11% per extra 25,000 miles over the 15,000 a year those figures assume. On the 15-year view it loses a further 11% a year after year five, with a $1,000 floor, which is what is left of a 300,000-mile van. Percentage is against what you pay, so used cars look better than new ones on this line.',
  years:
    'Every card shows all three; this picks which one ranks the list. Five years sells the car at the published resale figure. Ten years sells it for that figure aged another five years (about 11% a year). Fifteen years is running it into the ground: no sale beyond a token value, insurance easing as the car ages, and repairs climbing on the same age-and-odometer curve every card already uses. A car that passes 250,000 miles inside the window is flagged with the year it happens; the model keeps charging repairs rather than buying a replacement, so read that flag as "you would probably be shopping again here".',
  safe:
    'IIHS award for a representative model year of this generation, the IIHS updated moderate-overlap front test with a dummy in the rear seat (the one that matters when the passengers are your kids), the NHTSA overall star rating, and whether automatic emergency braking is standard. Scored 0 to 1 for Best overall. Awards earned before the 2024 criteria are discounted, because until then a Top Safety Pick did not have to pass the rear-seat test; a car never run through that test gets a middling 0.4 there, not credit from the older badge. A car nobody has looked up scores 0.4 overall rather than zero. Ratings are for the model year shown on the IIHS page and may differ by trim and headlight package.',
  rel:
    'My score from Consumer Reports predicted reliability plus recall history. 4.5 means CR rates it above average; 1.5 means bottom of its class. This is a judgement, not a measurement.',
  cln:
    'Weighs wipeable synthetic leather over cloth, seats that fold into the floor or come out, a low flat load floor, a built-in vacuum, and standard all-weather mats. The Sienna loses points because its second row cannot be removed and there is carpet underneath.',
  row2:
    "Whether this listing has second-row captain’s chairs. Captains and lounge both put two in the middle with a walkthrough; lounge seats on Carnival Prestige, Sedona SX and the EV9 VIP do not fold or come out. Bench is a confirmed three-across second row. Ask means the trim can go either way and this car was not verified — GM LT / Elevation, 2027 Carnival EX, Wagoneer Series II.",
  covid:
    '2020–2022 factory years: shutdowns, then the chip shortage, cars shipped without modules, and a documented QC dip. 2021–2022 score worst. 2023 is a lighter hangover. 2019 and earlier, and 2024+, are treated as normal builds. This is a Best overall demotion, not a ban.',
  own:
    'Averaged consumer scores from Kelley Blue Book, Edmunds and CarGurus. Owners rate how much they enjoy the car, which is why the EV9 scores 4.6 despite poor reliability data.',
  repairs:
    'RepairPal-style annual average for the nameplate, used as the unscheduled-repair input to the five-year maintenance formula. It is not the maintenance line on the card. Longer bar is cheaper.',
  dep:
    'Asking price plus 6.25% Texas sales tax and $400 of title and registration fees, minus what the car should be worth at the end of your horizon. Usually the biggest single number on this page.',
  interest:
    "Total interest over the loan term at the APR shown on each card. Every card here is capped at RBFCU's 4.49% for 60 months, which they quote for used cars as well as new; a manufacturer promo is only used where it beats that. The 2026 Carnival Hybrid follows the KFA ladder (1.90% at 48, 2.99% at 60, 3.99% at 72) on the dealer-discounted price, without the $750 Kia cash. The 2027 Hybrid is 2.90% locked to 48 months. Kia's 4.49% sell rate is the ordinary KFA rate — same as RBFCU — and is why the payment estimator still shows a Military checkbox. The 0% EV9 and the 2.99%/72 Carnival V6 keep their advertised terms. Two caveats: 4.49% is the well-qualified rate at 60 months or less, and the oldest, highest-mileage cars on this page may be tiered higher or declined, so treat those totals as optimistic until you have the pre-approval in writing.",
  fuel:
    'Your miles per year times five, at the petrol or electricity price you set in Assumptions. Plug-ins blend the two using the battery-share slider.',
  ins:
    'Estimate scaled by vehicle type and value, not a quote; years past five are charged at 75% of the annual rate as collision and comprehensive shrink with the car. Texas rates run above the national average, and EVs and large SUVs cost more to insure.',
  mnt:
    'Total over your horizon of two pieces. Wear items (oil, tires, brakes) scale with the miles slider and with tire size — a Sequoia costs more per mile than a Sienna, and a 6-inch lift on 35s costs more still. Unscheduled repairs start from the RepairPal annual for the model, then rise with age and odometer and fall while bumper or powertrain coverage is still in force. A new Kia still has 10/100 powertrain; a used one typically does not. Drag miles down and this number drops.',
  chg:
    "One-time Level 2 charger installation, charged only to the electrics and the plug-in Pacifica. Default is a typical $1,600 job less GVEC's $600 rebate.",
  evfee:
    'Texas Senate Bill 505 charges battery EVs $200 a year in road-use fees, $1,000 over five years and $3,000 over fifteen. Hybrids and plug-in hybrids are exempt.',
  biz:
    'Bought and used 100% for the business until 31 Dec 2026, then the family car. A full-size SUV (over 6,000 lb) writes off its whole price in 2026; mid-size SUVs and minivans are capped. Most of it is taxed back in 2027 at the lower rate, and the five-year cost keeps the difference. New and used are treated the same. Confirm with your accountant.',
  down:
    'Cash you put in on day one. It reduces the loan and therefore the interest, but not the total cost of the car. Your Pathfinder sale should fund most of this.',
  miles:
    'Drives fuel cost, the resale discount, and maintenance. The Pathfinder has averaged about 11,000 a year since 2022; 15,000 is that with headroom. Drag it to 25,000 and efficient cars pull ahead, and an old car finishing past 200,000 miles is charged for that wear.',
  gas:
    'Price per gallon of regular. Diesel is calculated at 22% above this. Texas averages below the national figure.',
  kwh:
    'Your GVEC marginal rate from the August bill: $0.085 generation plus $0.0238 distribution, then the 2% franchise fee and 1.5% city tax. The $25 service charge is fixed so it is excluded.',
  elec:
    'Applies to the Pacifica and CX-90 plug-in hybrids only. With 26-32 miles of electric range, this is the share of your driving that never touches petrol. Drag it to zero to see them as ordinary hybrids.',
  charger:
    "Level 2 install runs $1,200-1,800 typically, or $3,000-6,000 if your panel needs upgrading. GVEC rebates 50% up to $600. The federal 30C credit expired 30 June 2026.",
  awdFilter:
    'AWD is optional here. Turn it on and the recommendation above recalculates, and tells you what you would have picked without it. Note this matches cars where AWD is available, not necessarily fitted — check each used listing.',
};
