export interface Country {
  name: {
    common: string;
    official: string;
  };
  cca2: string;
  cca3: string;
  flags: {
    svg: string;
    png: string;
  };
  capital: string[];
  region: string;
  subregion?: string;
  population: number;
  area: number;
  latlng: [number, number];
  borders?: string[];
  languages?: Record<string, string>;
  currencies?: Record<string, { name: string; symbol: string }>;
  timezones?: string[];
  continents?: string[];
  independent?: boolean;
  unMember?: boolean;
}

export interface CountryListItem {
  name: string;
  cca2: string;
  flag: string;
  region: string;
  population: number;
  area: number;
  latlng: [number, number];
}
