
import { hexagrams } from '@/data/hexagramData';

export const castHexagram = (linesValue: number[]): number => {
  const structure = linesValue.map(line => line % 2);
  const hexagram = hexagrams.find(h => 
    h.structure.every((line, index) => line === structure[index])
  );
  return hexagram?.id || 1;
};

export const getTransformedHexagram = (linesValue: number[]): number => {
  const transformedStructure = linesValue.map(line => {
    if (line === 2) return 1;
    if (line === 3) return 0;
    return line % 2;
  });
  
  const hexagram = hexagrams.find(h => 
    h.structure.every((line, index) => line === transformedStructure[index])
  );
  
  return hexagram?.id || 1;
};

export const performCoinToss = (): number => {
  const coins = [
    Math.random() < 0.5 ? 2 : 3,
    Math.random() < 0.5 ? 2 : 3,
    Math.random() < 0.5 ? 2 : 3
  ];
  
  const sum = coins.reduce((a, b) => a + b, 0);
  
  switch (sum) {
    case 6: return 2;
    case 7: return 1;
    case 8: return 0;
    case 9: return 3;
    default: return 0;
  }
};
