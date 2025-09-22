
import React from 'react';
import { Toggle } from '@/components/ui/toggle';
import { Button } from '@/components/ui/button';

interface ManualLineSelectionProps {
  linesValue: number[];
  onLineToggle: (index: number, value: number) => void;
  onCastHexagram: () => void;
}

const ManualLineSelection = ({ linesValue, onLineToggle, onCastHexagram }: ManualLineSelectionProps) => {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {[...Array(6)].map((_, idx) => (
          <div key={idx} className="space-y-2 p-2 border rounded-md">
            <p className="text-center font-medium">Line {idx + 1}</p>
            <div className="grid grid-cols-2 gap-2">
              <Toggle
                pressed={linesValue[idx] === 0}
                onClick={() => onLineToggle(idx, 0)}
                className="flex flex-col items-center justify-center h-14 data-[state=on]:bg-secondary"
              >
                <div className="yin-line h-1 w-8 mb-1"></div>
                <span className="text-xs">Yin</span>
              </Toggle>
              <Toggle
                pressed={linesValue[idx] === 1}
                onClick={() => onLineToggle(idx, 1)}
                className="flex flex-col items-center justify-center h-14 data-[state=on]:bg-secondary"
              >
                <div className="yang-line h-1 w-8 mb-1"></div>
                <span className="text-xs">Yang</span>
              </Toggle>
              <Toggle
                pressed={linesValue[idx] === 2}
                onClick={() => onLineToggle(idx, 2)}
                className="flex flex-col items-center justify-center h-14 data-[state=on]:bg-secondary"
              >
                <div className="yin-line h-1 w-8 mb-1 relative">
                  <span className="absolute -right-3 -top-1 text-xs">*</span>
                </div>
                <span className="text-xs">Old Yin</span>
              </Toggle>
              <Toggle
                pressed={linesValue[idx] === 3}
                onClick={() => onLineToggle(idx, 3)}
                className="flex flex-col items-center justify-center h-14 data-[state=on]:bg-secondary"
              >
                <div className="yang-line h-1 w-8 mb-1 relative">
                  <span className="absolute -right-3 -top-1 text-xs">*</span>
                </div>
                <span className="text-xs">Old Yang</span>
              </Toggle>
            </div>
          </div>
        ))}
      </div>
      
      <div className="flex justify-center mt-4">
        <Button 
          onClick={onCastHexagram}
          className="bg-accent hover:bg-accent/90 text-white"
        >
          Cast Hexagram
        </Button>
      </div>
    </div>
  );
};

export default ManualLineSelection;
