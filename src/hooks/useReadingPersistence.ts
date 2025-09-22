
import { useState } from 'react';
import { useAuth } from '@/hooks/useAuthContext';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';
import { supabase } from '@/integrations/supabase/client';

export const useReadingPersistence = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isSaving, setIsSaving] = useState(false);
  
  const saveCurrentReading = async (
    hexagramId: number | null,
    question: string,
    changingLines: number[],
    transformedHexagramId: number | null,
    notes: string,
    tags: string[] = []
  ) => {
    if (!hexagramId || !user) return;
    
    setIsSaving(true);
    
    try {
      // First, try to save to Supabase if user is authenticated
      if (user) {
        const { error } = await supabase.from('saved_readings').insert({
          user_id: user.id,
          hexagram: hexagramId,
          question: question,
          changing_lines: changingLines,
          transformed_hexagram: transformedHexagramId,
          notes: notes,
          tags: tags
        });

        if (error) {
          throw error;
        }
      } else {
        // Fallback to local storage if no user
        const reading = {
          id: uuidv4(),
          question,
          hexagram: hexagramId,
          changingLines,
          transformedHexagram: transformedHexagramId || undefined,
          date: new Date().toISOString(),
          notes,
          tags
        };
        
        // Retrieve existing readings from localStorage
        const existingReadingsString = localStorage.getItem('ichingReadings');
        const existingReadings = existingReadingsString 
          ? JSON.parse(existingReadingsString) 
          : [];
        
        // Add new reading and save back to localStorage
        const updatedReadings = [...existingReadings, reading];
        localStorage.setItem('ichingReadings', JSON.stringify(updatedReadings));
      }
      
      toast({
        title: "Reading Saved",
        description: "Your reading has been saved successfully."
      });
    } catch (error) {
      console.error('Error saving reading:', error);
      toast({
        title: "Save Failed",
        description: "There was an error saving your reading.",
        variant: "destructive"
      });
    } finally {
      setIsSaving(false);
    }
  };
  
  return {
    isAuthenticated: !!user,
    isSaving,
    saveCurrentReading
  };
};
