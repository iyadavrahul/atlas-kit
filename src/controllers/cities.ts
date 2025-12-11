export type City = {
  id: string;
  name: string;
  stateCode: string;
  countryCode: string;
  lat?: number;
  lon?: number;
};

export const cities: City[] = [
  {
    id: "mumbai",
    name: "Mumbai",
    stateCode: "MH",
    countryCode: "IN",
    lat: 19.07,
    lon: 72.87,
  },
  {
    id: "pune",
    name: "Pune",
    stateCode: "MH",
    countryCode: "IN",
    lat: 18.52,
    lon: 73.85,
  },
  {
    id: "losangeles",
    name: "Los Angeles",
    stateCode: "US-CA",
    countryCode: "US",
    lat: 34.05,
    lon: -118.24,
  },
  {
    id: "newyorkcity",
    name: "New York City",
    stateCode: "US-NY",
    countryCode: "US",
    lat: 40.71,
    lon: -74.0,
  },
  {
    id: "toronto",
    name: "Toronto",
    stateCode: "CA-ON",
    countryCode: "CA",
    lat: 43.65,
    lon: -79.38,
  },
];
