// Match the existing Cloudflare RUM exclusion (EEA, GB and CH).
const excluded = new Set(
  "AT BE BG HR CY CZ DK EE FI FR DE GR HU IS IE IT LV LI LT LU MT NL NO PL PT RO SK SI ES SE GB CH".split(" ")
);

export function mayMeasure(country: string | null) {
  // Cloudflare reports XX for unknown locations and T1 for Tor.
  return !!country && /^[A-Z]{2}$/.test(country) && country !== "XX" && !excluded.has(country);
}
