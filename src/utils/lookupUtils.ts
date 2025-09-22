
import { hexagrams } from '@/data/hexagramData';
import { trigrams } from '@/data/trigramData';
import { zodiacSigns } from '@/data/zodiacData';
import type { Hexagram, Trigram, ZodiacSign } from '@/types/iching';

export const getHexagramById = (id: number): Hexagram | undefined => {
  return hexagrams.find(h => h.id === id);
};

export const getTrigramById = (id: number): Trigram | undefined => {
  return trigrams.find(t => t.id === id);
};

export const calculateZodiacSign = (birthYear: number): ZodiacSign => {
  const animalIndex = (birthYear - 1900) % 12;
  const sign = zodiacSigns.find((_sign, index) => index === animalIndex);
  return sign || zodiacSigns[0];
};
