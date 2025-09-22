
import React from 'react';
import { Button } from '@/components/ui/button';
import { getHexagramById } from '@/utils/ichingData';
import { Reading } from '@/types/iching';

interface HexagramFilterProps {
  readings: Reading[];
  selectedHexagramFilter: number | null;
  onHexagramSelect: (hexagramId: number | null) => void;
  onClearFilters: () => void;
}

const HexagramFilter = ({
  readings,
  selectedHexagramFilter,
  onHexagramSelect,
  onClearFilters
}: HexagramFilterProps) => {
  const uniqueHexagrams = Array.from(new Set(readings.map(reading => reading.hexagram)))
    .map(hexId => getHexagramById(hexId))
    .filter(hex => hex !== undefined);

  return (
    <div className="mb-6 p-4 border rounded-lg bg-card">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium">Filter by Hexagram</h3>
        <Button variant="ghost" size="sm" onClick={onClearFilters}>
          Clear Filters
        </Button>
      </div>
      <div className="flex gap-3 flex-wrap">
        {uniqueHexagrams.map(hexagram => hexagram && (
          <Button
            key={hexagram.id}
            variant={selectedHexagramFilter === hexagram.id ? "secondary" : "outline"}
            size="sm"
            className="flex items-center"
            onClick={() => onHexagramSelect(
              selectedHexagramFilter === hexagram.id ? null : hexagram.id
            )}
          >
            <span className="mr-2">{hexagram.id}. {hexagram.name}</span>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default HexagramFilter;
