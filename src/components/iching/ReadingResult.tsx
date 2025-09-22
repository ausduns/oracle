
import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import HexagramDetails from './HexagramDetails';
import { Hexagram } from '@/utils/ichingData';

interface ReadingResultProps {
  hexagram: Hexagram;
  transformedHexagram: Hexagram | null;
  changingLines: number[];
  notes: string;
  onNotesChange: (value: string) => void;
  onNewConsultation: () => void;
  onSaveReading: () => void;
  isAuthenticated: boolean;
}

const ReadingResult = ({
  hexagram,
  transformedHexagram,
  changingLines,
  notes,
  onNotesChange,
  onNewConsultation,
  onSaveReading,
  isAuthenticated,
}: ReadingResultProps) => {
  return (
    <div className="space-y-6">
      <HexagramDetails 
        hexagram={hexagram}
        transformedHexagram={transformedHexagram}
        changingLines={changingLines}
      />
      
      <Separator className="my-8" />
      
      <div className="space-y-4">
        <h3 className="text-xl font-serif">Notes</h3>
        <Textarea
          placeholder="Add your personal notes about this reading..."
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          className="min-h-[100px]"
        />
      </div>
      
      <div className="flex flex-wrap gap-4 justify-end">
        <Button
          variant="outline"
          onClick={onNewConsultation}
        >
          New Consultation
        </Button>
        
        <Button
          onClick={onSaveReading}
          className="bg-accent hover:bg-accent/90 text-white"
        >
          {isAuthenticated ? 'Save Reading' : 'Save Reading (Local Only)'}
        </Button>
      </div>
    </div>
  );
};

export default ReadingResult;
