
export type { Trigram, Hexagram, Reading, ZodiacSign } from '@/types/iching';
export { trigrams } from '@/data/trigramData';
export { hexagrams } from '@/data/hexagramData';
export { zodiacSigns } from '@/data/zodiacData';
export { 
  castHexagram,
  getTransformedHexagram,
  performCoinToss 
} from '@/utils/castingUtils';
export {
  getHexagramById,
  getTrigramById,
  calculateZodiacSign
} from '@/utils/lookupUtils';
export {
  saveReading,
  getReadings,
  deleteReading,
  updateReading
} from '@/utils/localStorageUtils';
