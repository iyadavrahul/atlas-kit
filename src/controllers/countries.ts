export type Country = {
  code: string; // ISO2 code: IN, US, etc.
  name: string;
  phoneCode?: string;
};

export const countries: Country[] = [
  { code: "IN", name: "India", phoneCode: "+91" },
  { code: "US", name: "United States", phoneCode: "+1" },
  { code: "CA", name: "Canada", phoneCode: "+1" },
  { code: "GB", name: "United Kingdom", phoneCode: "+44" },
  { code: "AU", name: "Australia", phoneCode: "+61" },
];
