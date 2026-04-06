export interface Country {
  name: { common: string; official: string };
  capital?: string[]; // optional because some countries have no capital
  population: number;
  region: string;
  flags: { png: string; svg: string };
  currencies?: { [key: string]: { name: string; symbol: string } }; // optional
}