
import React from 'react';
import { getHexagramById } from '@/utils/ichingData';
import { useConsultationState } from '@/hooks/useConsultationState';
import { useReadingPersistence } from '@/hooks/useReadingPersistence';
import QuestionInput from './QuestionInput';
import CoinToss from './CoinToss';
import ManualLineSelection from './ManualLineSelection';
import CastLineDisplay from './CastLineDisplay';
import HexagramDetails from './HexagramDetails';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';

const ConsultationForm = () => {
  const {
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
  } = useConsultationState();
  
  const { isAuthenticated, saveCurrentReading } = useReadingPersistence();
  
  const hexagram = hexagramId ? getHexagramById(hexagramId) : null;
  const transformedHexagram = transformedHexagramId ? getHexagramById(transformedHexagramId) : null;
  
  const handleSaveReading = () => {
    saveCurrentReading(
      hexagramId,
      question,
      changingLines,
      transformedHexagramId,
      notes
    );
  };
  
  return (
    <div className="w-full max-w-4xl mx-auto">
      {!isConsulting && !hexagramId ? (
        <QuestionInput
          question={question}
          onQuestionChange={setQuestion}
          onStartConsultation={startConsultation}
        />
      ) : (
        <div>
          <p className="text-xl font-serif text-center mb-6">{question}</p>
          
          {isConsulting ? (
            <div className="space-y-8">
              <Tabs value={castingMethod} onValueChange={(v) => setCastingMethod(v as 'virtual' | 'manual')}>
                <TabsList className="grid w-full grid-cols-2 mb-6">
                  <TabsTrigger value="virtual">Virtual Coin Cast</TabsTrigger>
                  <TabsTrigger value="manual">Manual Line Selection</TabsTrigger>
                </TabsList>
                
                <TabsContent value="virtual" className="space-y-6">
                  <div className="text-center">
                    <p className="mb-4">
                      {lineIndex < 6 
                        ? `Casting line ${lineIndex + 1} of 6...`
                        : 'All lines cast! Calculating your reading...'}
                    </p>
                    
                    {lineIndex < 6 && (
                      <CoinToss onTossComplete={handleCoinToss} />
                    )}
                    
                    {linesValue.length > 0 && (
                      <CastLineDisplay linesValue={linesValue} />
                    )}
                  </div>
                </TabsContent>
                
                <TabsContent value="manual" className="space-y-6">
                  <ManualLineSelection
                    linesValue={linesValue}
                    onLineToggle={handleManualLineToggle}
                    onCastHexagram={handleManualCast}
                  />
                </TabsContent>
              </Tabs>
            </div>
          ) : hexagram ? (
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
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-[100px]"
                />
              </div>
              
              <div className="flex flex-wrap gap-4 justify-end">
                <Button
                  variant="outline"
                  onClick={resetConsultation}
                >
                  New Consultation
                </Button>
                
                <Button
                  onClick={handleSaveReading}
                  className="bg-accent hover:bg-accent/90 text-white"
                >
                  {isAuthenticated ? 'Save Reading' : 'Save Reading (Local Only)'}
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default ConsultationForm;
