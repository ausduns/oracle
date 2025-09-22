
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowRight } from 'lucide-react';

const HowToUse = () => {
  return (
    <div className="page-container">
      <h1 className="page-header">How to Use the I Ching Oracle</h1>
      
      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardContent className="pt-6">
            <p className="text-lg mb-6">
              The I Ching Oracle is designed to provide insight and guidance through the ancient wisdom of the I Ching. Follow these steps to perform a consultation and interpret your reading.
            </p>
          </CardContent>
        </Card>
        
        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <span className="flex items-center justify-center rounded-full bg-accent text-accent-foreground w-8 h-8 mr-3">1</span>
                Formulate Your Question
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Begin by focusing your mind and formulating a clear question. The I Ching works best with questions that:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Are open-ended rather than yes/no</li>
                <li>Focus on understanding a situation rather than predicting specific outcomes</li>
                <li>Seek guidance on how to approach challenges</li>
                <li>Explore your role or attitude in a situation</li>
              </ul>
              <p className="mt-4 text-muted-foreground">
                For example, instead of asking "Will I get the job?", try "How should I approach this job opportunity?" or "What do I need to understand about this career path?"
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <span className="flex items-center justify-center rounded-full bg-accent text-accent-foreground w-8 h-8 mr-3">2</span>
                Cast Your Hexagram
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Our I Ching Oracle offers two methods for generating your hexagram:
              </p>
              
              <h3 className="text-lg font-medium mb-2">Virtual Coin Method</h3>
              <p className="text-muted-foreground mb-4">
                The traditional coin method involves tossing three coins six times to build your hexagram from bottom to top:
              </p>
              <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Click the "Toss Coins" button</li>
                <li>The system will toss three virtual coins</li>
                <li>Based on the coin results, a line will be added to your hexagram</li>
                <li>Repeat the process until all six lines are generated</li>
              </ol>
              
              <div className="flex items-center mb-4">
                <div className="w-full h-px bg-border"></div>
                <span className="px-4 text-muted-foreground">OR</span>
                <div className="w-full h-px bg-border"></div>
              </div>
              
              <h3 className="text-lg font-medium mb-2">Manual Selection Method</h3>
              <p className="text-muted-foreground mb-4">
                If you prefer to manually select each line or are using physical coins:
              </p>
              <ol className="list-decimal pl-6 space-y-2 text-muted-foreground">
                <li>Select the "Manual Line Selection" tab</li>
                <li>For each line position, choose one of the four possible line types:
                  <ul className="list-disc pl-6 mt-2">
                    <li>Yin (broken line) — stable</li>
                    <li>Yang (solid line) — stable</li>
                    <li>Old Yin (broken line with asterisk) — changing to Yang</li>
                    <li>Old Yang (solid line with asterisk) — changing to Yin</li>
                  </ul>
                </li>
                <li>Click "Cast Hexagram" when all six lines are selected</li>
              </ol>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <span className="flex items-center justify-center rounded-full bg-accent text-accent-foreground w-8 h-8 mr-3">3</span>
                Interpret Your Reading
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Once your hexagram is cast, you'll receive a detailed reading with several components:
              </p>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-medium mb-2">Cast Hexagram</h3>
                  <p className="text-muted-foreground">
                    This is your primary hexagram, representing the current situation. The reading includes the hexagram's name, description, judgment text (guidance), and image text (symbolic meaning).
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-2">Changing Lines</h3>
                  <p className="text-muted-foreground">
                    If any of your lines were "old" or changing lines, specific text for these lines offers additional insights that are particularly relevant to your situation.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-2">Transformed Hexagram</h3>
                  <p className="text-muted-foreground">
                    If you had changing lines, a second hexagram is created by transforming those lines. This represents where the situation is heading or what it might become.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-medium mb-2">Trigram Symbols</h3>
                  <p className="text-muted-foreground">
                    Each hexagram consists of two trigrams (three-line symbols). Understanding the relationship between these trigrams can add depth to your interpretation.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <span className="flex items-center justify-center rounded-full bg-accent text-accent-foreground w-8 h-8 mr-3">4</span>
                Reflect and Save Your Reading
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Take time to reflect on how the reading relates to your question:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                <li>Consider the hexagram text in relation to your specific situation</li>
                <li>Reflect on the qualities of the trigrams and their interaction</li>
                <li>Pay special attention to changing lines, which highlight key aspects</li>
                <li>Add your own notes and insights to deepen understanding</li>
              </ul>
              
              <p className="text-muted-foreground mb-4">
                When you're finished reflecting, you can save your reading to reference later. All saved readings are available in the "My Readings" section, where you can:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                <li>Review past consultations</li>
                <li>Add or edit notes as your understanding evolves</li>
                <li>Search for patterns across readings</li>
                <li>Download your reading history</li>
              </ul>
            </CardContent>
          </Card>
        </div>
        
        <Separator />
        
        <div className="p-6 border rounded-lg bg-card text-center">
          <h2 className="text-2xl font-sans mb-3">Ready to Begin?</h2>
          <p className="text-muted-foreground mb-6">
            Center yourself, formulate your question, and let the ancient wisdom of the I Ching guide you.
          </p>
          <a 
            href="/" 
            className="inline-flex items-center justify-center rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground hover:bg-accent/90"
          >
            Start a Consultation <ArrowRight size={16} className="ml-2" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default HowToUse;
