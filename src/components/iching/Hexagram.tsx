
import React from 'react';
import { Hexagram as HexagramType } from '@/utils/ichingData';

interface HexagramProps {
  hexagram: HexagramType;
  className?: string;
  showName?: boolean;
  showNumber?: boolean;
  size?: 'sm' | 'md' | 'lg';
  changingLines?: number[];
}

const Hexagram = ({ 
  hexagram, 
  className = '', 
  showName = true, 
  showNumber = true,
  size = 'md',
  changingLines = []
}: HexagramProps) => {
  const lineHeight = size === 'lg' ? 'h-3' : size === 'md' ? 'h-2' : 'h-1';
  const lineSpacing = size === 'lg' ? 'mb-3' : size === 'md' ? 'mb-2' : 'mb-1';
  const containerWidth = size === 'lg' ? 'w-24' : size === 'md' ? 'w-16' : 'w-12';
  const fontSize = size === 'lg' ? 'text-lg' : size === 'md' ? 'text-md' : 'text-xs';
  
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className={`${containerWidth} mb-2`}>
        {hexagram.structure.map((line, index) => {
          const isChanging = changingLines.includes(index);
          let lineClass;
          
          if (line === 1) {
            lineClass = isChanging 
              ? `${lineHeight} ${lineSpacing} bg-current relative`
              : `yang-line ${lineHeight} ${lineSpacing}`;
          } else {
            lineClass = isChanging 
              ? `yin-line ${lineHeight} ${lineSpacing} relative`
              : `yin-line ${lineHeight} ${lineSpacing}`;
          }
          
          return (
            <div key={index} className={lineClass}>
              {isChanging && (
                <span className="absolute -right-6 text-xs opacity-50">*</span>
              )}
            </div>
          );
        })}
      </div>
      
      {showNumber && (
        <div className={`text-center font-medium mb-1 ${fontSize}`}>
          {hexagram.id}
        </div>
      )}
      
      {showName && (
        <div className={`text-center ${fontSize}`}>
          {hexagram.name}
        </div>
      )}
    </div>
  );
};

export default Hexagram;
