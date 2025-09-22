
import React, { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuthContext';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, PlusCircle, Pencil, Trash, Check, X } from 'lucide-react';
import PremiumGuard from '@/components/auth/PremiumGuard';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

interface SavedQuestion {
  id: string;
  question: string;
  created_at: string;
  updated_at: string;
  user_id: string;
}

const SavedQuestions = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [savedQuestions, setSavedQuestions] = useState<SavedQuestion[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [newQuestion, setNewQuestion] = useState('');
  const [editingQuestionId, setEditingQuestionId] = useState<string | null>(null);
  const [editingQuestionText, setEditingQuestionText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchSavedQuestions();
  }, [user]);

  const fetchSavedQuestions = async () => {
    if (!user) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('saved_questions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSavedQuestions(data || []);
    } catch (error: any) {
      console.error('Error fetching saved questions:', error);
      toast({
        title: 'Error',
        description: 'Failed to load your saved questions. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user || !newQuestion.trim()) return;
    
    try {
      setIsSubmitting(true);
      
      const { data, error } = await supabase
        .from('saved_questions')
        .insert({
          question: newQuestion.trim(),
          user_id: user.id
        })
        .select();
        
      if (error) throw error;
      
      setSavedQuestions(prev => [data[0], ...prev]);
      setNewQuestion('');
      
      toast({
        title: 'Question saved',
        description: 'Your question has been saved for future use.'
      });
    } catch (error: any) {
      console.error('Error adding question:', error);
      toast({
        title: 'Error',
        description: 'Failed to save your question. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const startEditing = (question: SavedQuestion) => {
    setEditingQuestionId(question.id);
    setEditingQuestionText(question.question);
  };

  const cancelEditing = () => {
    setEditingQuestionId(null);
    setEditingQuestionText('');
  };

  const saveEdit = async (id: string) => {
    if (!editingQuestionText.trim()) return;
    
    try {
      setIsSubmitting(true);
      
      const { error } = await supabase
        .from('saved_questions')
        .update({ 
          question: editingQuestionText.trim(),
          updated_at: new Date().toISOString()
        })
        .eq('id', id);
        
      if (error) throw error;
      
      setSavedQuestions(prev => 
        prev.map(q => q.id === id ? { ...q, question: editingQuestionText.trim() } : q)
      );
      
      setEditingQuestionId(null);
      
      toast({
        title: 'Question updated',
        description: 'Your question has been updated successfully.'
      });
    } catch (error: any) {
      console.error('Error updating question:', error);
      toast({
        title: 'Error',
        description: 'Failed to update your question. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteQuestion = async (id: string) => {
    try {
      setIsSubmitting(true);
      
      const { error } = await supabase
        .from('saved_questions')
        .delete()
        .eq('id', id);
        
      if (error) throw error;
      
      setSavedQuestions(prev => prev.filter(q => q.id !== id));
      
      toast({
        title: 'Question deleted',
        description: 'Your question has been deleted.'
      });
    } catch (error: any) {
      console.error('Error deleting question:', error);
      toast({
        title: 'Error',
        description: 'Failed to delete your question. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PremiumGuard>
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <h1 className="text-3xl font-serif mb-8">Saved Questions</h1>
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-xl">Add New Question</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddQuestion} className="flex items-center gap-4">
              <div className="flex-1">
                <Input
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Enter a question you'd like to save for future consultations..."
                  maxLength={255}
                  className="w-full"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  {newQuestion.length}/255 characters
                </p>
              </div>
              <Button 
                type="submit" 
                className="shrink-0"
                disabled={!newQuestion.trim() || isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <PlusCircle className="mr-2 h-4 w-4" />
                )}
                Save Question
              </Button>
            </form>
          </CardContent>
        </Card>
        
        {isLoading ? (
          <div className="flex justify-center p-12">
            <Loader2 className="h-8 w-8 animate-spin text-accent" />
          </div>
        ) : savedQuestions.length > 0 ? (
          <div className="space-y-4">
            {savedQuestions.map(question => (
              <Card key={question.id} className="w-full">
                <CardContent className="pt-6">
                  {editingQuestionId === question.id ? (
                    <div className="flex flex-col gap-2">
                      <Input
                        value={editingQuestionText}
                        onChange={(e) => setEditingQuestionText(e.target.value)}
                        maxLength={255}
                        className="w-full"
                      />
                      <p className="text-xs text-muted-foreground">
                        {editingQuestionText.length}/255 characters
                      </p>
                      <div className="flex justify-end gap-2 mt-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={cancelEditing}
                          disabled={isSubmitting}
                        >
                          <X className="mr-1 h-4 w-4" /> Cancel
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => saveEdit(question.id)}
                          disabled={!editingQuestionText.trim() || isSubmitting}
                        >
                          {isSubmitting ? (
                            <Loader2 className="mr-1 h-4 w-4 animate-spin" />
                          ) : (
                            <Check className="mr-1 h-4 w-4" />
                          )}
                          Save
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex justify-between items-start">
                      <p className="text-lg flex-1">{question.question}</p>
                      <div className="flex gap-2 ml-4 shrink-0">
                        <Button 
                          size="sm" 
                          variant="ghost"
                          onClick={() => startEditing(question)}
                          disabled={isSubmitting}
                        >
                          <Pencil className="h-4 w-4" />
                          <span className="sr-only">Edit</span>
                        </Button>
                        <Button 
                          size="sm" 
                          variant="ghost"
                          className="text-destructive hover:text-destructive"
                          onClick={() => deleteQuestion(question.id)}
                          disabled={isSubmitting}
                        >
                          <Trash className="h-4 w-4" />
                          <span className="sr-only">Delete</span>
                        </Button>
                      </div>
                    </div>
                  )}
                  
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-xs text-muted-foreground">
                      Created {new Date(question.created_at).toLocaleDateString()}
                    </p>
                    <Button 
                      variant="secondary" 
                      size="sm"
                      onClick={() => {
                        window.location.href = `/consult?q=${encodeURIComponent(question.question)}`;
                      }}
                    >
                      Use This Question
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 border border-dashed rounded-lg">
            <p className="text-lg text-muted-foreground mb-4">You haven't saved any questions yet.</p>
            <p className="text-muted-foreground">
              Save your frequently asked questions to reuse them in future consultations.
            </p>
          </div>
        )}
      </div>
    </PremiumGuard>
  );
};

export default SavedQuestions;
