
import React from 'react';

interface CastLineDisplayProps {
  linesValue: number[];
}

const CastLineDisplay = ({ linesValue }: CastLineDisplayProps) => {
  return (
    <div className="mt-8">
      <h3 className="text-lg font-medium mb-3">Lines Cast:</h3>
      <div className="flex justify-center space-x-4">
        {[...Array(6)].map((_, idx) => {
          if (idx < linesValue.length) {
            const value = linesValue[idx];
            let lineType = '';
            switch (value) {
              case 0: lineType = 'Stable Yin (⚋)'; break;
              case 1: lineType = 'Stable Yang (⚊)'; break;
              case 2: lineType = 'Changing Yin (⚍)'; break;
              case 3: lineType = 'Changing Yang (⚎)'; break;
            }
            
            return (
              <div key={idx} className="text-center">
                <div className="h-6 w-10 mb-1">
                  {value % 2 === 0 ? (
                    <div className="yin-line h-2 mb-0"></div>
                  ) : (
                    <div className="yang-line h-2 mb-0"></div>
                  )}
                </div>
                <div className="text-xs text-muted-foreground">
                  Line {idx + 1}
                </div>
              </div>
            );
          }
          return (
            <div key={idx} className="h-6 w-10 border border-dashed border-muted rounded-sm opacity-50"></div>
          );
        })}
      </div>
    </div>
  );
};

export default CastLineDisplay;
