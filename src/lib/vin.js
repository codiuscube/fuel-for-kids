// A card's VIN: its own `vin` field, or the 17-character VIN in its listing
// link (dealer pages usually carry it). Kept free of imports so the Node
// scripts can share it with the app.
const VIN = /\b[1-5JKLSWYZ][A-HJ-NPR-Z0-9]{16}\b/i;

export const vinOf = (o) => {
  const v = o.vin || (o.url && o.url.match(VIN)?.[0]);
  return v ? v.toUpperCase() : null;
};
