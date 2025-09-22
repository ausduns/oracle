
import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ArrowRight } from 'lucide-react';

interface QuestionInputProps {
  question: string;
  onQuestionChange: (value: string) => void;
  onStartConsultation: () => void;
}

const QuestionInput = ({ question, onQuestionChange, onStartConsultation }: QuestionInputProps) => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="question" className="block text-lg font-medium">
          What is your question for the I Ching? <span className="text-muted-foreground text-sm">(optional)</span>
        </label>
        <Textarea
          id="question"
          placeholder="Enter your question here... (optional)"
          value={question}
          onChange={(e) => onQuestionChange(e.target.value)}
          className="min-h-[100px]"
        />
      </div>
      
      <div className="flex justify-center">
        <Button 
          onClick={onStartConsultation}
          className="bg-accent hover:bg-accent/90 text-white"
          size="lg"
        >
          Begin Consultation <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
};

export default QuestionInput;
