// How far each car is from home (New Braunfels, 78130), from the town named in
// its listing. Driving miles, rounded, from a map (Cody, 9 Dec 2026). Carvana
// delivers, so its cars have no distance; market estimates have no place.
export const HOME = 'New Braunfels';

export const CITY_MILES = {
  'New Braunfels': 0,
  Cibolo: 12,
  Schertz: 14,
  Seguin: 16,
  Selma: 17,
  'Universal City': 17,
  'Canyon Lake': 18,
  'Live Oak': 18,
  'San Marcos': 19,
  Converse: 22,
  Kyle: 30,
  'San Antonio': 32,
  'Alamo Heights': 32,
  Buda: 36,
  Lockhart: 38,
  Boerne: 45,
  Helotes: 45,
  Austin: 48,
  Lytle: 56,
  Castroville: 57,
  'Bee Cave': 60,
  Bastrop: 62,
  Manor: 62,
  Pflugerville: 62,
  'Round Rock': 66,
  'Cedar Park': 68,
  Hondo: 70,
  Hutto: 74,
  Leander: 75,
  Georgetown: 76,
  'Marble Falls': 85,
  Devine: 60,
  Killeen: 110,
  Pleasanton: 52,
  Conroe: 165,
  Plano: 245,
  Houston: 175,
};

// Dealer names that stand for a town when the listing gives no town.
const ALIASES = [
  [/World Car/, 'San Antonio'],
  [/Private seller SA\b/, 'San Antonio'],
];

const NAMES = Object.keys(CITY_MILES);

// The town named first in the card's offer text wins: later mentions are
// notes ("about 70 mi from New Braunfels"), not where the car is.
export const distanceOf = (o) => {
  if (/carvana\.com/.test(o.url || '')) return { mi: null, label: 'Carvana delivers' };
  const t = o.offer || '';
  let best = null;
  for (const c of NAMES) {
    const i = t.indexOf(c);
    if (i >= 0 && (!best || i < best.i)) best = { i, c };
  }
  if (!best) {
    const a = ALIASES.find(([re]) => re.test(t));
    if (a) best = { c: a[1] };
  }
  if (!best) return { mi: null, label: 'Place not stated' };
  const mi = CITY_MILES[best.c];
  return { mi, city: best.c, label: mi === 0 ? best.c : `~${mi} mi · ${best.c}` };
};

// The slider's ceiling; at this value the distance filter is off.
export const DIST_MAX = 150;
