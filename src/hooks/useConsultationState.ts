
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { castHexagram, getTransformedHexagram } from '@/utils/ichingData';

export const useConsultationState = () => {
  const [question, setQuestion] = useState('');
  const [castingMethod, setCastingMethod] = useState<'virtual' | 'manual'>('virtual');
  const [lineIndex, setLineIndex] = useState(0);
  const [linesValue, setLinesValue] = useState<number[]>([]);
  const [hexagramId, setHexagramId] = useState<number | null>(null);
  const [transformedHexagramId, setTransformedHexagramId] = useState<number | null>(null);
  const [changingLines, setChangingLines] = useState<number[]>([]);
  const [isConsulting, setIsConsulting] = useState(false);
  const [notes, setNotes] = useState('');
  
  const { toast } = useToast();
  
  const handleCoinToss = (value: number) => {
    const newLinesValue = [...linesValue, value];
    setLinesValue(newLinesValue);
    
    if (value === 2 || value === 3) {
      setChangingLines([...changingLines, lineIndex]);
    }
    
    setLineIndex(lineIndex + 1);
    
    if (newLinesValue.length === 6) {
      const hexId = castHexagram(newLinesValue);
      setHexagramId(hexId);
      
      if (changingLines.length > 0 || value === 2 || value === 3) {
        const transformedHexId = getTransformedHexagram(newLinesValue);
        setTransformedHexagramId(transformedHexId);
      }
      
      setIsConsulting(false);
    }
  };
  
  const handleManualLineToggle = (index: number, value: number) => {
    const newLinesValue = [...linesValue];
    newLinesValue[index] = value;
    setLinesValue(newLinesValue);
    
    if (value === 2 || value === 3) {
      if (!changingLines.includes(index)) {
        setChangingLines([...changingLines, index]);
      }
    } else {
      setChangingLines(changingLines.filter(line => line !== index));
    }
  };
  
  const handleManualCast = () => {
    if (linesValue.length !== 6 || linesValue.some(line => line === undefined)) {
      toast({
        title: "Incomplete Hexagram",
        description: "Please select values for all six lines.",
        variant: "destructive"
      });
      return;
    }
    
    const hexId = castHexagram(linesValue);
    setHexagramId(hexId);
    
    if (changingLines.length > 0) {
      const transformedHexId = getTransformedHexagram(linesValue);
      setTransformedHexagramId(transformedHexId);
    }
    
    setIsConsulting(false);
  };
  
  const startConsultation = () => {
    // Removing the question validation check - question is now optional
    
    setLineIndex(0);
    setLinesValue([]);
    setHexagramId(null);
    setTransformedHexagramId(null);
    setChangingLines([]);
    setIsConsulting(true);
    setNotes('');
  };
  
  const resetConsultation = () => {
    setQuestion('');
    setLineIndex(0);
    setLinesValue([]);
    setHexagramId(null);
    setTransformedHexagramId(null);
    setChangingLines([]);
    setIsConsulting(false);
    setNotes('');
  };
  
  return {
    question,
    setQuestion,
    castingMethod,
    setCastingMethod,
    lineIndex,
    linesValue,
    hexagramId,
    transformedHexagramId,
    changingLines,
    isConsulting,
    notes,
    setNotes,
    handleCoinToss,
    handleManualLineToggle,
    handleManualCast,
    startConsultation,
    resetConsultation
  };
};
