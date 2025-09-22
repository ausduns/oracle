
import { supabase } from '@/integrations/supabase/client';
import { hexagrams, trigrams } from './ichingData';

export const migrateIChingData = async () => {
  try {
    // Migrate trigrams
    for (const trigram of trigrams) {
      const { error: trigramError } = await supabase
        .from('trigrams')
        .upsert({
          id: trigram.id,
          name: trigram.name,
          symbol: trigram.symbol,
          structure: trigram.structure,
          nature: trigram.nature,
          image: trigram.image,
          family: trigram.family,
          attribute: trigram.attribute
        });

      if (trigramError) throw trigramError;
    }

    // Migrate hexagrams
    for (const hexagram of hexagrams) {
      const { error: hexagramError } = await supabase
        .from('hexagrams')
        .upsert({
          id: hexagram.id,
          name: hexagram.name,
          name_character: hexagram.nameCharacter,
          structure: hexagram.structure,
          upper_trigram: hexagram.upperTrigram,
          lower_trigram: hexagram.lowerTrigram,
          judgment: hexagram.judgment,
          image: hexagram.image,
          description: hexagram.description,
          lines: hexagram.lines
        });

      if (hexagramError) throw hexagramError;
    }

    return { success: true };
  } catch (error) {
    console.error('Error migrating I Ching data:', error);
    return { success: false, error };
  }
};
