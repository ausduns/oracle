
import { Hexagram } from '@/types/iching';
import { heavenHexagrams } from './hexagrams/heaven';
import { lakeHexagrams } from './hexagrams/lake';
import { fireHexagrams } from './hexagrams/fire';
import { thunderHexagrams } from './hexagrams/thunder';
import { windHexagrams } from './hexagrams/wind';
import { waterHexagrams } from './hexagrams/water';
import { mountainHexagrams } from './hexagrams/mountain';
import { earthHexagrams } from './hexagrams/earth';

export const hexagrams: Hexagram[] = [
  ...heavenHexagrams,
  ...lakeHexagrams,
  ...fireHexagrams,
  ...thunderHexagrams,
  ...windHexagrams,
  ...waterHexagrams,
  ...mountainHexagrams,
  ...earthHexagrams,
].sort((a, b) => a.id - b.id);

