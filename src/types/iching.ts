
export interface Trigram {
  id: number;
  name: string;
  symbol: string;
  structure: number[];
  nature: string;
  image: string;
  family: string;
  attribute: string;
}

export interface Hexagram {
  id: number;
  name: string;
  nameCharacter: string;
  structure: number[];
  upperTrigram: number;
  lowerTrigram: number;
  judgment: string;
  image: string;
  description: string;
  lines: string[];
}

export interface Reading {
  id: string;
  question: string;
  hexagram: number;
  changingLines: number[];
  transformedHexagram?: number;
  date: string;
  notes: string;
}

export interface ZodiacSign {
  animal: string;
  element: string;
  personality: string;
  years: number[];
  compatibility: string[];
  incompatibility: string[];
  luckyNumbers: number[];
  luckyColors: string[];
}
