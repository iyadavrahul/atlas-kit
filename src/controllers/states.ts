export type State = {
  code: string; // Unique code: MH, US-CA, CA-ON
  name: string;
  countryCode: string;
};

export const states: State[] = [
  { code: "MH", name: "Maharashtra", countryCode: "IN" },
  { code: "DL", name: "Delhi", countryCode: "IN" },
  { code: "US-CA", name: "California", countryCode: "US" },
  { code: "US-NY", name: "New York", countryCode: "US" },
  { code: "CA-ON", name: "Ontario", countryCode: "CA" },
];
