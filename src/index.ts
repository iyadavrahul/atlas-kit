export { countries, Country } from "./controllers/countries.js";
export { states, State } from "./controllers/states.js";
export { cities, City } from "./controllers/cities.js";

import { countries as _countries } from "./controllers/countries.js";
import { states as _states } from "./controllers/states.js";
import { cities as _cities } from "./controllers/cities.js";

// Indexes for fast lookups
const countryMap = new Map(
  _countries.map((c: any) => [c.code.toUpperCase(), c])
);
const stateMap = new Map(_states.map((c: any) => [c.code.toUpperCase(), c]));
const statesByCountry = new Map<string, typeof _states>();
const citiesByState = new Map<string, typeof _cities>();

for (const s of _states) {
  const arr = statesByCountry.get(s.countryCode.toUpperCase()) ?? [];
  arr.push(s);
  statesByCountry.set(s.countryCode.toUpperCase(), arr);
}

for (const c of _cities) {
  const arr = citiesByState.get(c.stateCode.toUpperCase()) ?? [];
  arr.push(c);
  citiesByState.set(c.stateCode.toUpperCase(), arr);
}

// API FUNCTIONS
export function getCountries() {
  return [..._countries];
}

export function getStates(countryCode: string) {
  return statesByCountry.get(countryCode.toUpperCase()) ?? [];
}

export function getCities(stateCode: string) {
  return citiesByState.get(stateCode.toUpperCase()) ?? [];
}

export function findCountry(code: string) {
  return countryMap.get(code.toUpperCase()) ?? null;
}

export function findState(code: string) {
  return stateMap.get(code.toUpperCase()) ?? null;
}

export function searchCities(query: string, limit = 50) {
  const q = query.toLowerCase();
  const out = [];
  for (const c of _cities) {
    if (c.name.toLowerCase().includes(q)) {
      out.push(c);
      if (out.length >= limit) break;
    }
  }
  return out;
}
