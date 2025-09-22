
import React from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Reading } from '@/types/iching';

interface ReadingEditDialogProps {
  reading: Reading | null;
  editedNotes: string;
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  onNotesChange: (notes: string) => void;
}

const ReadingEditDialog = ({
  reading,
  editedNotes,
  isOpen,
  onClose,
  onSave,
  onNotesChange
}: ReadingEditDialogProps) => {
  if (!reading) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Edit Reading Notes</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="font-medium">{reading.question}</div>
          <Textarea
            value={editedNotes}
            onChange={(e) => onNotesChange(e.target.value)}
            placeholder="Add your notes here..."
            className="min-h-[150px]"
          />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={onSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ReadingEditDialog;
